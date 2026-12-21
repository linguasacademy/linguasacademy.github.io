/**
 * Salas en vivo · caducidad (auditoría de acceso y clases en vivo, 21-dic-2026, punto 5.2).
 * Las reglas dejan usar una sala 12 h desde «creada»; las salas sin «creada» solo hasta el corte
 * (1797984000000 = 23-dic-2026 00:00 UTC = 22-dic 7:00 p. m. en Colombia).
 * Antes, abrirClase (espacio.js) creaba salas SIN «creada»: después del corte el estudiante no podía leer su clave.
 * Ahora las dos entradas (vivo.js y espacio.js) crean con LA_FB.sala.crear (fb.js). Aquí se prueba con el reloj
 * puesto DESPUÉS del corte, con las reglas reales.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { crearFalso, cargarEspacio } from './helpers/espacio-falso.mjs';
import { RtdbRulesEvaluator } from './helpers/rtdb-rules.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const reglas = RtdbRulesEvaluator.fromRepo(REPO);
const CORTE = 1797984000000;
const DESPUES = CORTE + 5 * 3600000;          /* 23-dic, 0:00 a. m. en Colombia */
const PROFE = { uid: 'profe1', email: 'p@x.co', displayName: 'Ana' };
const ALUMNO = { uid: 'anon1', isAnonymous: true, provider: 'anonymous' };
const CLAVE = 'k'.repeat(43);

/* corre f con Date.now() fijo en `t` (lo usan las reglas al leer y fb.js al decidir si reutiliza la sala) */
async function conReloj(t, f) { const r0 = Date.now; Date.now = () => t; try { return await f(); } finally { Date.now = r0; } }
const inicial = extra => ({
  profes: { profe1: { nombre: 'Ana', correo: 'p@x.co', estado: 'aprobado' } },
  claves: { 'a1-mucho-gusto': CLAVE },
  clases: { profe1: { c000000001: { inicio: DESPUES, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { est1: true }, ...extra } } },
});
const alumnoLee = (fb, ruta) => reglas.canRead(ruta, ALUMNO, fb.arbol).allowed;
function laFb() {
  const ctx = { window: {}, crypto: globalThis.crypto, Date, Promise, setTimeout, clearTimeout };
  vm.runInNewContext(fs.readFileSync(path.join(REPO, 'assets/fb.js'), 'utf8'), ctx);
  return ctx.window.LA_FB;
}

test('el corte es el mismo en las reglas, fb.js y vivo.js: 22-dic-2026 7:00 p. m. en Colombia', () => {
  const hora = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Bogota', dateStyle: 'short', timeStyle: 'medium' }).format(new Date(CORTE));
  assert.equal(hora, '22/12/2026, 19:00:00');
  assert.ok(fs.readFileSync(path.join(REPO, 'database.rules.json'), 'utf8').includes(String(CORTE)), 'reglas');
  assert.equal(laFb().sala.CORTE, CORTE, 'fb.js');
  const vivo = fs.readFileSync(path.join(REPO, 'vivo.js'), 'utf8');
  assert.ok(vivo.includes('SALA_FB.crear('), 'vivo.js crea con la función común');
});

test('después del corte, una sala sin «creada» (como las de la abrirClase vieja) ya no deja leer la clave', async () => {
  const fb = crearFalso({ salas: { vieja00001: { dueno: 'profe1', clave: CLAVE } } });
  await conReloj(DESPUES, async () => {
    assert.equal(alumnoLee(fb, 'salas/vieja00001/clave'), false);
    assert.equal(alumnoLee(fb, 'salas/vieja00001/d'), false);
  });
  await conReloj(CORTE - 3600000, async () => assert.equal(alumnoLee(fb, 'salas/vieja00001/clave'), true, 'antes del corte sí'));
});

test('abrirClase después del corte: crea la sala con «creada» del servidor y el estudiante lee la clave 12 h', async () => {
  const fb = crearFalso(inicial());
  fb.reloj = DESPUES;
  const E = cargarEspacio(fb, PROFE);
  const url = await conReloj(DESPUES, () => E.abrirClase('c000000001'));
  const sala = fb.leer('clases/profe1/c000000001/sala');
  assert.ok(url.endsWith('a1-mucho-gusto.html?sala=' + sala));
  assert.ok(fb.leer('salas/' + sala + '/creada') > DESPUES, 'creada = hora del servidor');
  await conReloj(DESPUES + 60000, async () => assert.equal(alumnoLee(fb, 'salas/' + sala + '/clave'), true, 'la clave se lee'));
  await conReloj(DESPUES + 11 * 3600000, async () => assert.equal(alumnoLee(fb, 'salas/' + sala + '/clave'), true, 'a las 11 h sigue'));
  await conReloj(DESPUES + 13 * 3600000, async () => assert.equal(alumnoLee(fb, 'salas/' + sala + '/clave'), false, 'a las 13 h ya cerró'));
});

test('abrirClase no reutiliza una sala sin «creada», vencida, cerrada o a la que le queda menos de 1 h', async () => {
  for (const [nombre, datos] of [
    ['sin creada, después del corte', { dueno: 'profe1', clave: CLAVE }],
    ['vencida (13 h)', { dueno: 'profe1', clave: CLAVE, creada: DESPUES - 13 * 3600000 }],
    ['le quedan 30 min', { dueno: 'profe1', clave: CLAVE, creada: DESPUES - 11.5 * 3600000 }],
    ['cerrada', { dueno: 'profe1', clave: CLAVE, creada: DESPUES - 3600000, cerrada: true }],
  ]) {
    const fb = crearFalso({ ...inicial({ sala: 'vieja00001' }), salas: { vieja00001: datos } });
    fb.reloj = DESPUES;
    const E = cargarEspacio(fb, PROFE);
    await conReloj(DESPUES, () => E.abrirClase('c000000001'));
    const nueva = fb.leer('clases/profe1/c000000001/sala');
    assert.notEqual(nueva, 'vieja00001', nombre + ': sala nueva');
    await conReloj(DESPUES + 60000, async () => assert.equal(alumnoLee(fb, 'salas/' + nueva + '/clave'), true, nombre + ': la nueva se lee'));
  }
});

test('abrirClase reutiliza la sala de la clase si sigue abierta y le quedan horas', async () => {
  const fb = crearFalso({ ...inicial({ sala: 'buena00001' }), salas: { buena00001: { dueno: 'profe1', clave: CLAVE, creada: DESPUES - 3600000 } } });
  fb.reloj = DESPUES;
  const E = cargarEspacio(fb, PROFE);
  const url = await conReloj(DESPUES, () => E.abrirClase('c000000001'));
  assert.ok(url.endsWith('?sala=buena00001'));
});

test('LA_FB.sala.crear («Abrir sala en vivo» del tablero) deja dueño, creada, clave y avance legibles después del corte', async () => {
  const fb = crearFalso(inicial());
  fb.reloj = DESPUES; fb.usuario = PROFE;
  const S = laFb().sala;
  const d = { 'sesion~estado': { j: '{"p":3}', t: DESPUES } };
  const id = await conReloj(DESPUES, () => S.crear(fb.F.db, 'profe1', fb.F.TS, { clave: CLAVE, d }));
  assert.match(id, /^[a-z0-9]{10}$/);
  assert.ok(fb.leer('salas/' + id + '/creada') > DESPUES);
  await conReloj(DESPUES + 60000, async () => {
    assert.equal(alumnoLee(fb, 'salas/' + id + '/clave'), true);
    assert.equal(alumnoLee(fb, 'salas/' + id + '/d'), true);
    assert.equal(await S.abierta(fb.F.db, id, 3600000), true);
  });
  await conReloj(DESPUES + 12.5 * 3600000, async () => assert.equal(await S.abierta(fb.F.db, id, 0), false, 'a las 12,5 h ya no'));
});
