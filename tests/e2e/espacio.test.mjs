/**
 * assets/espacio.js (window.LA_ESPACIO) contra un Firebase falso que aplica database.rules.json.
 * Crece con cada tarea del plan del espacio del profe.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { crearFalso, cargarEspacio } from './helpers/espacio-falso.mjs';

const PROFE = { uid: 'profe1', isAnonymous: false, provider: 'google.com', displayName: 'Ana Gómez' };
const OTRO_PROFE = { uid: 'profe2', isAnonymous: false, provider: 'google.com', displayName: 'Bea' };
const EST = { uid: 'est1', isAnonymous: false, provider: 'google.com', displayName: 'Valentina Ríos' };
const EST2 = { uid: 'est2', isAnonymous: false, provider: 'google.com', displayName: 'Bruno' };

const base = (extra = {}) => ({
  profes: {
    profe1: { nombre: 'Ana Gómez', correo: 'a@x.co', estado: 'aprobado' },
    profe2: { nombre: 'Bea', correo: 'b@x.co', estado: 'aprobado' }
  },
  ...extra
});
const CODIGO_RE = /^[0-9a-z]{12}$/;
/* espacio.js corre en otro contexto (vm): sus objetos se comparan ya planos */
const plano = x => JSON.parse(JSON.stringify(x));

/* ------------------------------------------------------------ Tarea 3 */

test('invitacion() crea una la primera vez y devuelve la misma si ya existe', async () => {
  const fb = crearFalso(base());
  const E = cargarEspacio(fb, PROFE);
  const a = await E.invitacion();
  assert.match(a.codigo, CODIGO_RE);
  assert.equal(a.enlace, 'https://linguasacademy.github.io/estudiantes.html?invita=' + a.codigo);
  assert.deepEqual(fb.leer('invitaciones/' + a.codigo), { profe: 'profe1', nombreProfe: 'Ana Gómez', creada: fb.leer('invitaciones/' + a.codigo).creada });
  assert.equal(fb.leer('invitacionDe/profe1'), a.codigo);
  const b = await E.invitacion();
  assert.equal(b.codigo, a.codigo);
});

test('nuevaInvitacion() deja la vieja sin servir', async () => {
  const fb = crearFalso(base());
  const E = cargarEspacio(fb, PROFE);
  const vieja = await E.invitacion();
  const nueva = await E.nuevaInvitacion();
  assert.notEqual(nueva.codigo, vieja.codigo);
  assert.equal(fb.leer('invitacionDe/profe1'), nueva.codigo);
  assert.equal(fb.leer('invitaciones/' + vieja.codigo), null, 'la vieja se borra');
  assert.ok(fb.leer('invitaciones/' + nueva.codigo));
});

test('alumnos() ordena por nombre con acentos (Ángela antes que Bruno)', async () => {
  const fb = crearFalso(base({ alumnos: { profe1: {
    est2: { nombre: 'Bruno', unido: 3 },
    est3: { nombre: 'ángela', unido: 2, idioma: 'en', nivel: 'B1' },
    est1: { nombre: 'Valentina Ríos', unido: 1 }
  } } }));
  const E = cargarEspacio(fb, PROFE);
  const l = await E.alumnos();
  assert.deepEqual(l.map(a => a.nombre), ['ángela', 'Bruno', 'Valentina Ríos']);
  assert.deepEqual(plano(l[0]), { uid: 'est3', nombre: 'ángela', unido: 2, idioma: 'en', nivel: 'B1' });
  assert.deepEqual(plano(await cargarEspacio(crearFalso(base()), PROFE).alumnos()), [], 'profe sin estudiantes');
});

test('actualizarAlumno() cambia idioma y nivel; quitarAlumno() lo saca de la lista y de su índice de clases', async () => {
  const fb = crearFalso(base({
    alumnos: { profe1: { est1: { nombre: 'Valentina', unido: 1 } } },
    clasesDe: { est1: { profe1: { c000000001: true }, profe2: { c000000002: true } } }
  }));
  const E = cargarEspacio(fb, PROFE);
  await E.actualizarAlumno('est1', { idioma: 'pt', nivel: 'A2' });
  assert.equal(fb.leer('alumnos/profe1/est1/nivel'), 'A2');
  assert.equal(fb.leer('alumnos/profe1/est1/idioma'), 'pt');
  await E.actualizarAlumno('est1', { nivel: null });
  assert.equal(fb.leer('alumnos/profe1/est1/nivel'), null, 'quitar el nivel');
  await E.quitarAlumno('est1');
  assert.equal(fb.leer('alumnos/profe1/est1'), null);
  assert.equal(fb.leer('clasesDe/est1/profe1'), null, 'deja de ver las clases de este profe');
  assert.deepEqual(fb.leer('clasesDe/est1/profe2'), { c000000002: true }, 'las del otro profe siguen');
});

test('id10() cumple /^[0-9a-z]{10}$/ y no se repite', () => {
  const E = cargarEspacio(crearFalso(), PROFE);
  const vistos = new Set();
  for (let i = 0; i < 200; i++) { const x = E.id10(); assert.match(x, /^[0-9a-z]{10}$/); vistos.add(x); }
  assert.equal(vistos.size, 200);
});

/* ------------------------------------------------------------ Tarea 4 */

async function conInvitacion() {
  const fb = crearFalso(base());
  const P = cargarEspacio(fb, PROFE);
  const inv = await P.invitacion();
  return { fb, P, inv };
}

test('unirse con código vigente une al estudiante y guarda su nombre de Google', async () => {
  const { fb, inv } = await conInvitacion();
  const S = cargarEspacio(fb, null, { google: EST });   // sin sesión: entra con Google al unirse
  const r = await S.unirse(inv.codigo);
  assert.deepEqual(plano(r), { profe: 'profe1', nombreProfe: 'Ana Gómez' });
  assert.equal(fb.conGoogle, 1, 'pidió entrar con Google');
  assert.equal(fb.leer('alumnos/profe1/est1/nombre'), 'Valentina Ríos');
  assert.equal(fb.leer('estudiantes/est1/nombre'), 'Valentina Ríos');
  assert.equal(fb.leer('estudiantes/est1/invitacion'), inv.codigo);
  assert.equal(fb.leer('estudiantes/est1/profes/profe1'), 'Ana Gómez');
  const perfil = plano(await S.miPerfil());
  assert.deepEqual(perfil, { nombre: 'Valentina Ríos', profes: [{ uid: 'profe1', nombre: 'Ana Gómez' }] });
});

test('unirse con código viejo lanza invitacion-vencida', async () => {
  const { fb, P, inv } = await conInvitacion();
  await P.nuevaInvitacion();
  const S = cargarEspacio(fb, EST);
  await assert.rejects(S.unirse(inv.codigo), e => e.message === 'invitacion-vencida');
  await assert.rejects(S.unirse('noexiste1234'), e => e.message === 'invitacion-vencida');
  await assert.rejects(S.unirse('MAL'), e => e.message === 'invitacion-vencida');
  assert.equal(fb.leer('alumnos/profe1/est1'), null);
});

test('unirse dos veces no duplica ni cambia la fecha', async () => {
  const { fb, inv } = await conInvitacion();
  const S = cargarEspacio(fb, EST);
  await S.unirse(inv.codigo);
  const antes = fb.leer('alumnos/profe1/est1');
  await S.unirse(inv.codigo);
  assert.deepEqual(fb.leer('alumnos/profe1'), { est1: antes });
});

test('un estudiante con dos profes; dejar a uno no lo quita del otro; si un profe lo quita, ya no aparece', async () => {
  const fb = crearFalso(base());
  const inv1 = await cargarEspacio(fb, PROFE).invitacion();
  const inv2 = await cargarEspacio(fb, OTRO_PROFE).invitacion();
  const S = cargarEspacio(fb, EST);
  await S.unirse(inv1.codigo);
  await S.unirse(inv2.codigo);
  assert.deepEqual(plano(await S.miPerfil()).profes.map(p => p.nombre), ['Ana Gómez', 'Bea']);
  await S.dejarProfe('profe2');
  assert.equal(fb.leer('alumnos/profe2/est1'), null);
  assert.equal(fb.leer('estudiantes/est1/profes/profe2'), null);
  assert.deepEqual(plano(await S.miPerfil()).profes.map(p => p.uid), ['profe1']);
  await cargarEspacio(fb, PROFE).quitarAlumno('est1');
  assert.deepEqual(plano(await S.miPerfil()).profes, [], 'el profe lo quitó');
});

test('miPerfil() de quien no es estudiante devuelve null', async () => {
  const S = cargarEspacio(crearFalso(base()), EST2);
  assert.equal(await S.miPerfil(), null);
});
