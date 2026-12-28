/**
 * Espacio del profe y perfil del estudiante · reglas de Realtime Database (emulador helpers/rtdb-rules.mjs).
 * Rutas: invitaciones, invitacionDe, estudiantes, alumnos, grupos, clases, clasesDe, notas, prueba,
 * más claves (lectura con prueba gratis) y tareas/$c/para.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { RtdbRulesEvaluator } from './helpers/rtdb-rules.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const rules = RtdbRulesEvaluator.fromRepo(REPO);

const AHORA = 1763460000000;
const reloj = Date.now;
test.beforeEach(() => { Date.now = () => AHORA; });
test.afterEach(() => { Date.now = reloj; });

const PROFE = { uid: 'profe1', isAnonymous: false, provider: 'password' };
const PROFE_G = { uid: 'profeg', isAnonymous: false, provider: 'google.com' };
const OTRO_PROFE = { uid: 'profe2', isAnonymous: false, provider: 'password' };
const RECHAZADO = { uid: 'profe4', isAnonymous: false, provider: 'google.com' };
const EST = { uid: 'est1', isAnonymous: false, provider: 'google.com' };
const EST2 = { uid: 'est2', isAnonymous: false, provider: 'google.com' };
const ANON = { uid: 'anon1', isAnonymous: true, provider: 'anonymous' };

const COD = 'abc123def456';      // invitación vigente de PROFE
const VIEJO = 'old000old000';    // invitación anterior de PROFE
const COD2 = 'zzz999zzz999';     // invitación de OTRO_PROFE
const CLAVE = 'k'.repeat(44);

const base = (extra = {}) => ({
  admins: { admin1: true },
  profes: {
    profe1: { nombre: 'Ana', correo: 'a@x.co', estado: 'aprobado' },
    profeg: { nombre: 'Gabi', correo: 'g@x.co', estado: 'aprobado' },
    profe2: { nombre: 'Bea', correo: 'b@x.co', estado: 'aprobado' },
    profe4: { nombre: 'Rita', correo: 'r@x.co', estado: 'rechazado' }
  },
  claves: { 'a1-mucho-gusto': CLAVE, 'a2-me-lo-llevo': CLAVE },
  invitaciones: {
    [COD]: { profe: 'profe1', nombreProfe: 'Ana', creada: AHORA - 1000 },
    [VIEJO]: { profe: 'profe1', nombreProfe: 'Ana', creada: AHORA - 9000 },
    [COD2]: { profe: 'profe2', nombreProfe: 'Bea', creada: AHORA - 1000 }
  },
  invitacionDe: { profe1: COD, profe2: COD2 },
  ...extra
});
const inv = (extra = {}) => ({ profe: 'profe1', nombreProfe: 'Ana', creada: AHORA, ...extra });
const est = (extra = {}) => ({ nombre: 'Valentina', creado: AHORA, invitacion: COD, ...extra });
const alumno = (extra = {}) => ({ nombre: 'Valentina', unido: AHORA, ...extra });
/* EST ya escribió su ficha con el código vigente (primera escritura de unirse) */
const conFicha = (invitacion = COD) => base({ estudiantes: { est1: est({ invitacion }) } });
/* EST ya unido a PROFE y a OTRO_PROFE */
const unido = (extra = {}) => base({
  estudiantes: { est1: est({ profes: { profe1: true, profe2: true } }) },
  alumnos: {
    profe1: { est1: alumno({ idioma: 'en', nivel: 'A2' }) },
    profe2: { est1: alumno() }
  },
  ...extra
});
const ok = r => r.allowed;

/* ------------------------------------------------------------ invitación */

test('Invitación · el profe aprobado crea la suya y la apunta en invitacionDe; nadie más la crea ni la borra', () => {
  const db = base();
  const nuevo = 'new111new111';
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv(), PROFE, db)), true, 'PROFE crea');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv({ profe: 'profeg', nombreProfe: 'Gabi' }), PROFE_G, db)), true, 'profe con Google crea');
  assert.equal(ok(rules.canWrite('invitacionDe/profe1', nuevo, PROFE, db)), true, 'apunta la suya');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv(), OTRO_PROFE, db)), false, 'a nombre de otro');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv({ profe: 'est1' }), EST, db)), false, 'no es profe');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv({ profe: 'anon1' }), ANON, db)), false, 'anónimo');
  assert.equal(ok(rules.canWrite(`invitaciones/${COD}`, inv({ nombreProfe: 'Otra' }), PROFE, db)), false, 'no se pisa');
  assert.equal(ok(rules.canWrite(`invitaciones/${COD}`, null, OTRO_PROFE, db)), false, 'otro no la borra');
  assert.equal(ok(rules.canWrite(`invitaciones/${VIEJO}`, null, PROFE, db)), true, 'el dueño borra la vieja');
  assert.equal(ok(rules.canWrite('invitacionDe/profe1', nuevo, OTRO_PROFE, db)), false, 'invitacionDe ajeno');
  assert.equal(ok(rules.canWrite('invitacionDe/est1', nuevo, EST, db)), false, 'invitacionDe sin ser profe');
  /* forma */
  assert.equal(ok(rules.canWrite('invitaciones/CORTO', inv(), PROFE, db)), false, 'código de 12 [0-9a-z]');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv({ nombreProfe: 'x'.repeat(81) }), PROFE, db)), false, 'nombre ≤ 80');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv({ nombreProfe: 'x'.repeat(80) }), PROFE, db)), true, 'nombre = 80');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv({ nombreProfe: '' }), PROFE, db)), false, 'nombre vacío');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv({ creada: AHORA - 1 }), PROFE, db)), false, 'creada = now');
  assert.equal(ok(rules.canWrite(`invitaciones/${nuevo}`, inv({ extra: 1 }), PROFE, db)), false, 'sin campos extra');
  assert.equal(ok(rules.canWrite('invitacionDe/profe1', 'CORTO', PROFE, db)), false, 'invitacionDe con código válido');
});

test('Invitación · cualquiera con el código lee invitaciones/<codigo> (también sin sesión); nadie lista invitaciones/', () => {
  const db = base();
  for (const u of [EST, ANON, OTRO_PROFE]) {
    assert.equal(ok(rules.canRead(`invitaciones/${COD}`, u, db)), true, u.uid);
  }
  assert.equal(ok(rules.canRead(`invitaciones/${COD}`, null, db)), true, 'sin sesión: la página de la invitación muestra el nombre del profe');
  assert.equal(ok(rules.canRead('invitaciones', null, db)), false, 'sin sesión no lista');
  assert.equal(ok(rules.canRead('invitaciones', PROFE, db)), false, 'nadie lista');
  assert.equal(ok(rules.canRead('invitacionDe/profe1', PROFE, db)), true, 'el profe lee su invitacionDe');
  assert.equal(ok(rules.canRead('invitacionDe/profe1', EST, db)), false, 'el estudiante no');
});

/* ----------------------------------------------------------------- unirse */

test('Unirse · EST escribe estudiantes/EST y alumnos/PROFE/EST con un código vigente de PROFE', () => {
  assert.equal(ok(rules.canWrite('estudiantes/est1', est(), EST, base())), true, 'primera escritura: su ficha');
  const db = conFicha();
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', alumno(), EST, db)), true, 'segunda: en la lista del profe');
  const db2 = base({ estudiantes: { est1: est() }, alumnos: { profe1: { est1: alumno() } } });
  assert.equal(ok(rules.canWrite('estudiantes/est1/profes/profe1', true, EST, db2)), true, 'marca al profe en su ficha');
  assert.equal(ok(rules.canWrite('estudiantes/est1/profes/profe1', 'Ana', EST, db2)), true, 'o con su nombre, para mostrarlo en el perfil');
  assert.equal(ok(rules.canWrite('estudiantes/est1/profes/profe1', 'x'.repeat(81), EST, db2)), false, 'nombre ≤ 80');
  assert.equal(ok(rules.canWrite('estudiantes/est1/profes/profe1', 7, EST, db2)), false, 'ni números');
});

test('Unirse · falla con código viejo, con código de otro profe, siendo anónimo, o escribiendo idioma/nivel', () => {
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', alumno(), EST, conFicha(VIEJO))), false, 'código viejo');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', alumno(), EST, conFicha(COD2))), false, 'código de otro profe');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', alumno(), EST, base())), false, 'sin ficha');
  assert.equal(ok(rules.canWrite('estudiantes/anon1', est(), ANON, base())), false, 'anónimo: ficha');
  const anonFicha = base({ estudiantes: { anon1: est() } });
  assert.equal(ok(rules.canWrite('alumnos/profe1/anon1', alumno(), ANON, anonFicha)), false, 'anónimo: lista');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', alumno({ idioma: 'en' }), EST, conFicha())), false, 'idioma');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', alumno({ nivel: 'B1' }), EST, conFicha())), false, 'nivel');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est2', alumno(), EST, conFicha())), false, 'a nombre de otro');
  assert.equal(ok(rules.canWrite('estudiantes/est1/profes/profe1', true, EST, conFicha())), false, 'marcar profe sin estar en su lista');
  assert.equal(ok(rules.canWrite('estudiantes/est2', est(), EST, base())), false, 'ficha ajena');
  assert.equal(ok(rules.canWrite('estudiantes/est1', est({ nombre: 'x'.repeat(81) }), EST, base())), false, 'nombre ≤ 80');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', alumno({ nombre: 'x'.repeat(81) }), EST, conFicha())), false, 'nombre en lista ≤ 80');
});

/* ---------------------------------------------------------------- alumnos */

test('Alumnos · lo leen PROFE y EST; EST2 y OTRO_PROFE no; PROFE edita idioma y nivel; EST no', () => {
  const db = unido();
  assert.equal(ok(rules.canRead('alumnos/profe1', PROFE, db)), true, 'el profe lista los suyos');
  assert.equal(ok(rules.canRead('alumnos/profe1/est1', EST, db)), true, 'EST lee su fila');
  assert.equal(ok(rules.canRead('alumnos/profe1/est1', EST2, db)), false, 'EST2');
  assert.equal(ok(rules.canRead('alumnos/profe1', OTRO_PROFE, db)), false, 'OTRO_PROFE');
  assert.equal(ok(rules.canRead('alumnos/profe1', EST, db)), false, 'EST no lista');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/idioma', 'pt', PROFE, db)), true, 'idioma');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/nivel', 'C2', PROFE, db)), true, 'nivel');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/nivel', 'D1', PROFE, db)), false, 'nivel inventado');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/idioma', 'fr', PROFE, db)), false, 'idioma inventado');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/nivel', 'C2', EST, db)), false, 'EST no cambia su nivel');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/nivel', 'C2', OTRO_PROFE, db)), false, 'otro profe');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est9', alumno(), PROFE, db)), false, 'el profe no inventa estudiantes');
});

test('Quitar · PROFE borra alumnos/PROFE/EST; EST borra alumnos/PROFE/EST y estudiantes/EST/profes/PROFE', () => {
  const db = unido();
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', null, PROFE, db)), true, 'el profe lo quita');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', null, EST, db)), true, 'el estudiante se va');
  assert.equal(ok(rules.canWrite('estudiantes/est1/profes/profe1', null, EST, db)), true, 'y lo borra de su ficha');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', null, EST2, db)), false, 'EST2 no');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1', null, OTRO_PROFE, db)), false, 'OTRO_PROFE no');
  /* un estudiante con dos profes: quitarlo de uno no lo quita del otro */
  const tras = unido({ alumnos: { profe2: { est1: alumno() } } });
  assert.equal(ok(rules.canRead('alumnos/profe2/est1', EST, tras)), true, 'sigue con el otro profe');
  assert.equal(ok(rules.canRead('alumnos/profe2/est1', OTRO_PROFE, tras)), true, 'y el otro profe lo sigue viendo');
});

/* ----------------------------------------------------------------- grupos */

test('Grupos · solo su profe lee y escribe; nombre ≤ 60', () => {
  const db = unido();
  const g = { nombre: 'Martes 6 pm', estudiantes: { est1: true } };
  assert.equal(ok(rules.canWrite('grupos/profe1/g000000001', g, PROFE, db)), true, 'crea');
  assert.equal(ok(rules.canWrite('grupos/profe1/g000000001', { nombre: 'Vacío' }, PROFE, db)), true, 'grupo sin estudiantes');
  assert.equal(ok(rules.canWrite('grupos/profe1/g000000001', { ...g, nombre: 'x'.repeat(61) }, PROFE, db)), false, '≤ 60');
  assert.equal(ok(rules.canWrite('grupos/profe1/g000000001', { ...g, nombre: 'x'.repeat(60) }, PROFE, db)), true, '= 60');
  assert.equal(ok(rules.canWrite('grupos/profe1/CORTO', g, PROFE, db)), false, 'id de 10');
  assert.equal(ok(rules.canWrite('grupos/profe1/g000000001', g, OTRO_PROFE, db)), false, 'otro profe');
  assert.equal(ok(rules.canWrite('grupos/profe1/g000000001', g, EST, db)), false, 'estudiante');
  const conG = unido({ grupos: { profe1: { g000000001: g } } });
  assert.equal(ok(rules.canRead('grupos/profe1', PROFE, conG)), true, 'lee');
  assert.equal(ok(rules.canRead('grupos/profe1', EST, conG)), false, 'EST no');
  assert.equal(ok(rules.canRead('grupos/profe1', OTRO_PROFE, conG)), false, 'OTRO_PROFE no');
});

/* ----------------------------------------------------------------- clases */

const clase = (extra = {}) => ({ inicio: AHORA + 86400000, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { est1: true }, ...extra });

test('Clases · solo el profe escribe; la leen el profe y cada estudiante de estudiantes; EST2 no', () => {
  const db = unido();
  const ID = 'c000000001';
  assert.equal(ok(rules.canWrite(`clases/profe1/${ID}`, clase(), PROFE, db)), true, 'crea');
  assert.equal(ok(rules.canWrite(`clases/profe1/${ID}`, clase({ grupo: 'g000000001', sala: 'sala-123', hecha: true }), PROFE, db)), true, 'con todo');
  assert.equal(ok(rules.canWrite(`clases/profe1/${ID}`, clase(), EST, db)), false, 'EST no');
  assert.equal(ok(rules.canWrite(`clases/profe1/${ID}`, clase(), OTRO_PROFE, db)), false, 'OTRO_PROFE no');
  const conC = unido({ clases: { profe1: { [ID]: clase() } } });
  assert.equal(ok(rules.canRead(`clases/profe1/${ID}`, PROFE, conC)), true, 'profe');
  assert.equal(ok(rules.canRead(`clases/profe1/${ID}`, EST, conC)), true, 'EST está en la clase');
  assert.equal(ok(rules.canRead(`clases/profe1/${ID}`, EST2, conC)), false, 'EST2 no');
  assert.equal(ok(rules.canRead('clases/profe1', EST, conC)), false, 'EST no lista');
  assert.equal(ok(rules.canRead(`clases/profe1/${ID}`, null, conC)), false, 'sin sesión');
});

test('Clases · inicio número, zona ≤ 60, tablero ≤ 80, sala ≤ 40', () => {
  const db = unido();
  const P = 'clases/profe1/c000000001';
  assert.equal(ok(rules.canWrite(P, clase({ inicio: 'mañana' }), PROFE, db)), false, 'inicio número');
  assert.equal(ok(rules.canWrite(P, clase({ zona: 'x'.repeat(61) }), PROFE, db)), false, 'zona ≤ 60');
  assert.equal(ok(rules.canWrite(P, clase({ tablero: 'x'.repeat(81) }), PROFE, db)), false, 'tablero ≤ 80');
  assert.equal(ok(rules.canWrite(P, clase({ tablero: 'javascript:alert(1)//' }), PROFE, db)), false, 'el tablero es un nombre, no una dirección');
  assert.equal(ok(rules.canWrite(P, clase({ sala: 'x'.repeat(41) }), PROFE, db)), false, 'sala ≤ 40');
  assert.equal(ok(rules.canWrite(P, clase({ hecha: false }), PROFE, db)), false, 'hecha solo true');
  assert.equal(ok(rules.canWrite(P, clase({ otro: 1 }), PROFE, db)), false, 'sin campos extra');
  const { estudiantes, ...sinEst } = clase();
  assert.equal(ok(rules.canWrite(P, sinEst, PROFE, db)), false, 'con estudiantes');
});

test('ClasesDe · solo el profe de esa rama escribe; lo lee el estudiante', () => {
  const db = unido();
  assert.equal(ok(rules.canWrite('clasesDe/est1/profe1/c000000001', true, PROFE, db)), true, 'profe');
  assert.equal(ok(rules.canWrite('clasesDe/est1/profe1/c000000001', true, OTRO_PROFE, db)), false, 'rama ajena');
  assert.equal(ok(rules.canWrite('clasesDe/est1/profe1/c000000001', true, EST, db)), false, 'el estudiante no');
  assert.equal(ok(rules.canWrite('clasesDe/est1/profe1/CORTO', true, PROFE, db)), false, 'id de 10');
  const conCD = unido({ clasesDe: { est1: { profe1: { c000000001: true }, profe2: { c000000002: true } } } });
  assert.equal(ok(rules.canRead('clasesDe/est1', EST, conCD)), true, 'EST ve las de sus dos profes');
  assert.equal(ok(rules.canRead('clasesDe/est1', EST2, conCD)), false, 'EST2 no');
  assert.equal(ok(rules.canRead('clasesDe/est1', PROFE, conCD)), false, 'el profe no lee todo el índice del estudiante');
});

/* ------------------------------------------------------------------ notas */

test('Notas · solo su profe lee y escribe; EST no las lee', () => {
  const db = unido({ notas: { profe1: { est1: 'Le cuesta el pretérito.' } } });
  assert.equal(ok(rules.canRead('notas/profe1/est1', PROFE, db)), true, 'profe');
  assert.equal(ok(rules.canRead('notas/profe1/est1', EST, db)), false, 'EST no');
  assert.equal(ok(rules.canRead('notas/profe1/est1', OTRO_PROFE, db)), false, 'otro profe no');
  assert.equal(ok(rules.canWrite('notas/profe1/est1', 'Mejora.', PROFE, db)), true, 'escribe');
  assert.equal(ok(rules.canWrite('notas/profe1/est1', 'x'.repeat(4001), PROFE, db)), false, '≤ 4000');
  assert.equal(ok(rules.canWrite('notas/profe1/est1', 'x'.repeat(4000), PROFE, db)), true, '= 4000');
  assert.equal(ok(rules.canWrite('notas/profe1/est1', 'Hola', EST, db)), false, 'EST no escribe');
});

/* ------------------------------------------------------------ prueba gratis */

/* Solo la clase de muestra (a1-en-el-cafe) se abre sin cuenta: antes valía cualquier tablero y, con una sesión
   anónima nueva por tablero, un visitante podía llevarse el catálogo entero (21-dic-2026). */
const CON_MUESTRA = extra => { const d = base(extra); d.claves = Object.assign({}, d.claves, { 'a1-en-el-cafe': 'k'.repeat(43) }); return d; };

test('Prueba · ANON escribe prueba/ANON una vez y solo con la clase de muestra; no otro tablero, no otro uid', () => {
  const db = CON_MUESTRA();
  assert.equal(ok(rules.canWrite('prueba/anon1', 'a1-en-el-cafe', ANON, db)), true, 'primera vez, la muestra');
  assert.equal(ok(rules.canWrite('prueba/anon1', 'a1-mucho-gusto', ANON, db)), false, 'otro tablero con clave no vale');
  const usada = CON_MUESTRA({ prueba: { anon1: 'a1-en-el-cafe' } });
  assert.equal(ok(rules.canWrite('prueba/anon1', 'a1-en-el-cafe', ANON, usada)), false, 'segunda vez');
  assert.equal(ok(rules.canWrite('prueba/anon1', null, ANON, usada)), false, 'no la borra para empezar otra');
  assert.equal(ok(rules.canWrite('prueba/anon2', 'a1-en-el-cafe', ANON, db)), false, 'otro uid');
  assert.equal(ok(rules.canWrite('prueba/anon1', 'tablero-inventado', ANON, db)), false, 'tablero inventado');
  assert.equal(ok(rules.canWrite('prueba/anon1', 'a1-en-el-cafe', null, db)), false, 'sin sesión');
  assert.equal(ok(rules.canRead('prueba/anon1', ANON, usada)), true, 'lee la suya');
  assert.equal(ok(rules.canRead('prueba/anon1', EST, usada)), false, 'nadie más');
});

test('Claves · ANON con prueba lee solo la clave de la muestra; una prueba vieja de otro tablero ya no abre ese tablero', () => {
  const db = CON_MUESTRA({ prueba: { anon1: 'a1-en-el-cafe' } });
  assert.equal(ok(rules.canRead('claves/a1-en-el-cafe', ANON, db)), true, 'la muestra');
  assert.equal(ok(rules.canRead('claves/a2-me-lo-llevo', ANON, db)), false, 'otro tablero');
  assert.equal(ok(rules.canRead('claves/a1-en-el-cafe', ANON, CON_MUESTRA())), false, 'sin prueba');
  const vieja = CON_MUESTRA({ prueba: { anon1: 'a1-mucho-gusto' } });
  assert.equal(ok(rules.canRead('claves/a1-mucho-gusto', ANON, vieja)), false, 'la prueba vieja de otro tablero ya no da su clave');
  assert.equal(ok(rules.canRead('claves/a1-en-el-cafe', ANON, vieja)), true, 'pero sí la de la muestra');
  assert.equal(ok(rules.canRead('claves/a2-me-lo-llevo', PROFE, db)), true, 'el profe aprobado sigue leyendo todas');
});

/* ----------------------------------------------------------------- tareas */

test('Tareas · el campo para es opcional y ≤ 128', () => {
  const db = base();
  const T = 'tareas/k3x9a0b7zq';
  const t = { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: AHORA };
  assert.equal(ok(rules.canWrite(T, t, PROFE, db)), true, 'sin para');
  assert.equal(ok(rules.canWrite(T, { ...t, para: 'est1' }, PROFE, db)), true, 'para un estudiante');
  assert.equal(ok(rules.canWrite(T, { ...t, para: 'x'.repeat(129) }, PROFE, db)), false, '≤ 128');
  assert.equal(ok(rules.canWrite(T, { ...t, para: 7 }, PROFE, db)), false, 'texto');
});

/* -------------------------------------------------------------- rechazado */

test('Rechazado · un profe rechazado no puede ponerse aprobado', () => {
  const db = base();
  assert.equal(ok(rules.canWrite('profes/profe4/estado', 'aprobado', RECHAZADO, db)), false, 'estado');
  assert.equal(ok(rules.canWrite('profes/profe4', { nombre: 'Rita', correo: 'r@x.co', estado: 'aprobado' }, RECHAZADO, db)), false, 'ficha entera');
  assert.equal(ok(rules.canWrite('invitaciones/new111new111', inv({ profe: 'profe4', nombreProfe: 'Rita' }), RECHAZADO, db)), false, 'ni invita');
});

/* --------------------------------------------- entregas: por la cuenta (decisión de Arley, 29 nov.) */

test('Entregas · se reconocen por la cuenta: cada uno entrega en su propia ruta, sin lista de nombres', () => {
  const C = 'k3x9a0b7zq';
  const db = unido({ tareas: { [C]: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: AHORA - 5, para: 'est1' } } });
  const e = { nombre: 'Vale', fecha: AHORA, puntaje: { aciertos: 3, total: 4 }, lengua: 'es' };
  assert.equal(ok(rules.canWrite(`tareas/${C}/entregas/est1`, e, EST, db)), true, 'estudiante unido');
  assert.equal(ok(rules.canWrite(`tareas/${C}/entregas/anon1`, e, ANON, db)), true, 'también sin cuenta (anónimo), como antes de main');
  assert.equal(ok(rules.canWrite(`tareas/${C}/entregas/est1`, e, EST2, db)), false, 'nunca en la ruta de otro');
  assert.equal(ok(rules.canWrite(`tareas/${C}/entregas/est1`, { ...e, clave: 'vale' }, EST, db)), false, 'la clave de nombre de main ya no existe');
  assert.equal(ok(rules.canWrite('estudiantesPorProfe/profe1/vale', { nombre: 'Vale', creado: 1 }, PROFE, db)), false, 'ni la lista de nombres');
});

/* --------------------------------------------- tareas dirigidas (perfil del estudiante) */

test('TareasDe · el dueño de la tarea apunta su tarea dirigida en tareasDe/<est>; el estudiante la lee y lee esa tarea', () => {
  const C = 'k3x9a0b7zq';
  const db = unido({ tareas: { [C]: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: AHORA - 5, para: 'est1' },
    m000000000: { dueno: 'profe2', tablero: 'a1-mucho-gusto', creada: AHORA - 5 } } });
  assert.equal(ok(rules.canWrite(`tareasDe/est1/${C}`, true, PROFE, db)), true, 'su dueño');
  assert.equal(ok(rules.canWrite(`tareasDe/est1/${C}`, true, OTRO_PROFE, db)), false, 'otro profe');
  assert.equal(ok(rules.canWrite(`tareasDe/est1/${C}`, true, EST, db)), false, 'el estudiante no');
  assert.equal(ok(rules.canWrite('tareasDe/est1/m000000000', true, PROFE, db)), false, 'tarea ajena');
  assert.equal(ok(rules.canWrite('tareasDe/est1/noexiste00', true, PROFE, db)), false, 'tarea que no existe');
  assert.equal(ok(rules.canWrite(`tareasDe/est1/${C}`, 'si', PROFE, db)), false, 'solo true');
  const con = unido({ tareas: db.tareas, tareasDe: { est1: { [C]: true } } });
  assert.equal(ok(rules.canRead('tareasDe/est1', EST, con)), true, 'el estudiante lee su índice');
  assert.equal(ok(rules.canRead('tareasDe/est1', EST2, con)), false, 'otro no');
  assert.equal(ok(rules.canRead(`tareas/${C}`, EST, con)), true, 'lee la tarea dirigida a él');
  assert.equal(ok(rules.canRead(`tareas/${C}`, EST2, con)), false, 'otro estudiante no');
  assert.equal(ok(rules.canRead('tareas/m000000000', EST, con)), false, 'ni una que no es para él');
  assert.equal(ok(rules.canWrite(`tareasDe/est1/${C}`, null, PROFE, con)), true, 'el dueño la quita');
});

/* --------------------------------------------- revisión de código (30 nov.) */

test('NotasClase · la nota de «Marcar como hecha» solo la ve el profe; la clase ya no guarda nota', () => {
  const ID = 'c000000001';
  const db = unido({ clases: { profe1: { [ID]: { inicio: AHORA, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { est1: true }, hecha: true } } },
    notasClase: { profe1: { [ID]: 'Ana no hizo la tarea' } } });
  assert.equal(ok(rules.canRead(`notasClase/profe1/${ID}`, PROFE, db)), true, 'el profe');
  assert.equal(ok(rules.canRead(`notasClase/profe1/${ID}`, EST, db)), false, 'el asistente no');
  assert.equal(ok(rules.canWrite(`notasClase/profe1/${ID}`, 'Bien', PROFE, db)), true);
  assert.equal(ok(rules.canWrite(`notasClase/profe1/${ID}`, 'x'.repeat(601), PROFE, db)), false, '≤ 600');
  assert.equal(ok(rules.canWrite(`notasClase/profe1/${ID}`, 'Bien', EST, db)), false);
  assert.equal(ok(rules.canWrite(`clases/profe1/${ID}/nota`, 'Bien', PROFE, db)), false, 'la clase ya no tiene nota (la leen los asistentes)');
});

test('ClasesDe y TareasDe · solo para estudiantes propios; el estudiante limpia su índice', () => {
  const C = 'k3x9a0b7zq';
  const db = unido({ tareas: { [C]: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: AHORA - 5, para: 'est1' },
    m000000000: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: AHORA - 5, para: 'est2' } } });
  const ajeno = { uid: 'profe9', isAnonymous: false, provider: 'google.com' };
  const db9 = { ...db, profes: { ...db.profes, profe9: { nombre: 'Z', correo: 'z@x.co', estado: 'aprobado' } } };
  assert.equal(ok(rules.canWrite('clasesDe/est1/profe9/c000000001', true, ajeno, db9)), false, 'un profe sin relación no escribe en su índice');
  assert.equal(ok(rules.canWrite('clasesDe/est2/profe1/c000000001', true, PROFE, db)), false, 'ni a quien no está en su lista');
  assert.equal(ok(rules.canWrite('clasesDe/est1/profe1/c000000001', true, PROFE, db)), true, 'su estudiante sí');
  assert.equal(ok(rules.canWrite('tareasDe/est2/m000000000', true, PROFE, db)), false, 'tareasDe: est2 no es su estudiante');
  assert.equal(ok(rules.canWrite(`tareasDe/est2/${C}`, true, PROFE, db)), false, 'tareasDe: la tarea no es para él');
  const con = unido({ tareas: db.tareas, clasesDe: { est1: { profe1: { c000000001: true } } }, tareasDe: { est1: { [C]: true } } });
  assert.equal(ok(rules.canWrite('clasesDe/est1/profe1', null, EST, con)), true, 'el estudiante borra el índice de un profe');
  assert.equal(ok(rules.canWrite(`tareasDe/est1/${C}`, null, EST, con)), true, 'y sus tareas dirigidas');
  assert.equal(ok(rules.canWrite('clasesDe/est1/profe1/c000000009', true, EST, con)), false, 'pero no escribe');
  /* borrar una tarea dirigida: el dueño borra la tarea y su índice en la misma operación (root = antes) */
  assert.equal(ok(rules.canWrite(`tareasDe/est1/${C}`, null, PROFE, con)), true);
});

/* ---------- estudiantes sin cuenta (8 dic. 2026): el profe escribe su nombre al abrir un tablero ---------- */
const MANUAL = 'm0a1b2c3d4';
const sinCuenta = (extra = {}) => ({ nombre: 'Julián Pérez', unido: AHORA, manual: true, ...extra });

test('Sin cuenta · PROFE aprobado crea alumnos/PROFE/m… con manual: true; nadie más, ni con otra forma de id', () => {
  const db = base();
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}`, sinCuenta(), PROFE, db)), true, 'PROFE crea');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}`, sinCuenta(), OTRO_PROFE, db)), false, 'otro profe');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}`, sinCuenta(), EST, db)), false, 'un estudiante');
  assert.equal(ok(rules.canWrite(`alumnos/profe4/${MANUAL}`, sinCuenta(), RECHAZADO, db)), false, 'profe no aprobado');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est9', sinCuenta(), PROFE, db)), false, 'id que no es de estudiante sin cuenta');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}`, sinCuenta({ manual: null }), PROFE, db)), false, 'sin manual: true');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}`, sinCuenta({ nombre: '' }), PROFE, db)), false, 'nombre vacío');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}`, sinCuenta({ nombre: 'x'.repeat(81) }), PROFE, db)), false, 'nombre > 80');
  const conEl = base({ alumnos: { profe1: { [MANUAL]: sinCuenta() } } });
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/nivel`, 'A2', PROFE, conEl)), true, 'PROFE le pone nivel');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}`, null, PROFE, conEl)), true, 'PROFE lo quita');
});

test('Sin cuenta · PROFE guarda una clase hecha con él y lo apunta en clasesDe', () => {
  const db = base({ alumnos: { profe1: { [MANUAL]: sinCuenta() } } });
  const hoy = { inicio: AHORA, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { [MANUAL]: true }, hecha: true };
  assert.equal(ok(rules.canWrite('clases/profe1/c000000009', hoy, PROFE, db)), true, 'la clase');
  assert.equal(ok(rules.canWrite(`clasesDe/${MANUAL}/profe1/c000000009`, true, PROFE, db)), true, 'clasesDe');
});

/* ---------- enlace personal y cuenta unida (8 dic. 2026, plan 2026-12-08 · Task 1, corregido tras la revisión) ----------
   Toda lectura de la cuenta unida pasa por alumnos/<profe>/<ficha>/cuenta: solo ese profe crea la ficha. */
const ENL = 'enlace0000000001';
const ENL2 = 'enlace0000000002';
const enlace = (extra = {}) => ({ profe: 'profe1', alumno: MANUAL, nombre: 'Julián Pérez', nombreProfe: 'Ana', creado: AHORA, ...extra });
const conManual = (extra = {}) => base({
  alumnos: { profe1: { [MANUAL]: sinCuenta({ enlace: ENL }) } },
  enlaces: { [ENL]: enlace({ creado: AHORA - 1000 }) },
  clases: { profe1: { c000000009: { inicio: AHORA, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { [MANUAL]: true }, hecha: true } } },
  clasesDe: { [MANUAL]: { profe1: { c000000009: true } } },
  tareas: { t000000009: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: AHORA - 5, para: MANUAL } },
  tareasDe: { [MANUAL]: { t000000009: true } },
  tareasPara: { profe1: { [MANUAL]: { t000000009: true } } },
  ...extra
});
/* EST ya escribió su ficha con el enlace (primer paso de unirse con enlace) */
const conEnlace = (extra = {}) => conManual({ estudiantes: { est1: est({ enlace: ENL }) }, ...extra });
const paso = (db, ruta, valor) => {
  const copia = JSON.parse(JSON.stringify(db));
  const partes = ruta.split('/'); let n = copia;
  partes.slice(0, -1).forEach(p => { n = n[p] = n[p] || {}; });
  if (valor === null) delete n[partes[partes.length - 1]]; else n[partes[partes.length - 1]] = valor;
  return copia;
};
const unidoM = () => paso(paso(conEnlace(), `alumnos/profe1/${MANUAL}/cuenta`, 'est1'), 'cuentaEn/est1/profe1', MANUAL);

test('Enlace · PROFE crea enlaces/ENL para una ficha suya; OTRO_PROFE y EST no; código de 16 [0-9a-z]; PROFE lo borra', () => {
  const db = conManual();
  assert.equal(ok(rules.canWrite(`enlaces/${ENL2}`, enlace(), PROFE, db)), true, 'PROFE crea');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/enlace`, ENL2, PROFE, db)), true, 'lo apunta en la ficha');
  assert.equal(ok(rules.canWrite(`enlaces/${ENL2}`, enlace({ profe: 'profe2' }), OTRO_PROFE, db)), false, 'ficha que no es suya');
  assert.equal(ok(rules.canWrite(`enlaces/${ENL2}`, enlace(), OTRO_PROFE, db)), false, 'a nombre de otro');
  assert.equal(ok(rules.canWrite(`enlaces/${ENL2}`, enlace({ profe: 'est1' }), EST, db)), false, 'un estudiante');
  assert.equal(ok(rules.canWrite('enlaces/corto', enlace(), PROFE, db)), false, 'código de 16');
  assert.equal(ok(rules.canWrite(`enlaces/${ENL}`, enlace({ nombre: 'Otro' }), PROFE, db)), false, 'no se pisa');
  assert.equal(ok(rules.canWrite(`enlaces/${ENL}`, null, PROFE, db)), true, 'PROFE lo borra');
  assert.equal(ok(rules.canWrite(`enlaces/${ENL}`, null, OTRO_PROFE, db)), false, 'otro no lo borra');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/enlace`, 'corto', PROFE, db)), false, 'enlace de 16 en la ficha');
});

test('Enlace · cualquiera con sesión lee enlaces/ENL; nadie lista enlaces/', () => {
  const db = conManual();
  assert.equal(ok(rules.canRead(`enlaces/${ENL}`, EST, db)), true, 'con sesión');
  assert.equal(ok(rules.canRead(`enlaces/${ENL}`, ANON, db)), true, 'anónimo (para el saludo)');
  assert.equal(ok(rules.canRead(`enlaces/${ENL}`, null, db)), false, 'sin sesión');
  assert.equal(ok(rules.canRead('enlaces', EST, db)), false, 'no se lista');
});

test('Unir · EST con estudiantes/est1/enlace = ENL escribe cuenta, cuentaNombre, cuentaEn y profes/profe1, en ese orden', () => {
  let db = conEnlace();
  assert.equal(ok(rules.canWrite('estudiantes/est1', est({ enlace: ENL }), EST, base())), true, 'su ficha con el enlace');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, 'est1', EST, db)), true, 'cuenta');
  db = paso(db, `alumnos/profe1/${MANUAL}/cuenta`, 'est1');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuentaNombre`, 'Julián Pérez', EST, db)), true, 'cuentaNombre');
  assert.equal(ok(rules.canWrite('cuentaEn/est1/profe1', MANUAL, EST, db)), true, 'cuentaEn');
  db = paso(db, 'cuentaEn/est1/profe1', MANUAL);
  assert.equal(ok(rules.canWrite('estudiantes/est1/profes/profe1', 'Ana', EST, db)), true, 'profes/profe1 sin alumnos/profe1/est1');
});

test('Unir · no se une con la cuenta ya tomada, otro enlace, anónimo, otra ficha del mismo profe o el uid de otro', () => {
  const tomada = paso(conEnlace({ estudiantes: { est1: est({ enlace: ENL }), est2: est({ enlace: ENL }) } }), `alumnos/profe1/${MANUAL}/cuenta`, 'est1');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, 'est2', EST2, tomada)), false, 'ya se usó');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, 'est1', EST, conManual({ estudiantes: { est1: est({ enlace: ENL2 }) } }))), false, 'otro enlace');
  const anon = conManual({ estudiantes: { anon1: est({ enlace: ENL }) } });
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, 'anon1', ANON, anon)), false, 'anónimo');
  const otraFicha = paso(conEnlace(), 'cuentaEn/est1/profe1', 'm9z9z9z9z9');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, 'est1', EST, otraFicha)), false, 'ya unido a otra ficha de PROFE');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, 'est2', EST, conEnlace())), false, 'uid de otro');
  assert.equal(ok(rules.canWrite('cuentaEn/est1/profe1', MANUAL, EST, conEnlace())), false, 'cuentaEn sin cuenta');
});

test('Leer como la ficha · EST unido lee la ficha, sus clases y sus tareas dirigidas; EST2 no', () => {
  const db = unidoM();
  for (const ruta of [`alumnos/profe1/${MANUAL}`, `clasesDe/${MANUAL}/profe1`, 'clases/profe1/c000000009', `tareasPara/profe1/${MANUAL}`, 'tareas/t000000009', 'cuentaEn/est1']) {
    assert.equal(ok(rules.canRead(ruta, EST, db)), true, 'EST lee ' + ruta);
    assert.equal(ok(rules.canRead(ruta.replace('cuentaEn/est1', 'cuentaEn/est2'), EST2, db)), ruta === 'cuentaEn/est1', 'EST2 ' + ruta);
  }
  assert.equal(ok(rules.canRead(`tareasDe/${MANUAL}`, EST, db)), false, 'tareasDe/<ficha> no: va por tareasPara/<profe>');
  assert.equal(ok(rules.canRead('cuentaDe', EST, db)), false, 'ya no existe cuentaDe');
});

test('tareasPara · solo PROFE lo escribe, para una tarea suya dirigida a esa ficha de su lista', () => {
  const db = conManual({ tareas: { t000000009: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: AHORA - 5, para: MANUAL },
                                   t000000008: { dueno: 'profe2', tablero: 'a1-mucho-gusto', creada: AHORA - 5, para: MANUAL } } });
  assert.equal(ok(rules.canWrite(`tareasPara/profe1/${MANUAL}/t000000009`, true, PROFE, db)), true, 'PROFE');
  assert.equal(ok(rules.canWrite(`tareasPara/profe1/${MANUAL}/t000000008`, true, PROFE, db)), false, 'tarea de otro');
  assert.equal(ok(rules.canWrite(`tareasPara/profe2/${MANUAL}/t000000008`, true, OTRO_PROFE, db)), false, 'ficha que no está en su lista');
  assert.equal(ok(rules.canWrite(`tareasPara/profe1/${MANUAL}/t000000009`, true, EST, db)), false, 'un estudiante');
});

test('Ataque · otra cuenta que se hace profe y copia el id de la ficha no lee nada del profe dueño', () => {
  /* X se da de alta como profe aprobado, crea alumnos/X/MANUAL (mismo id), se une a su propia copia */
  const X = { uid: 'xx1', isAnonymous: false, provider: 'google.com' };
  let db = unidoM();
  db = paso(db, 'profes/xx1', { nombre: 'X', correo: 'x@x.co', estado: 'aprobado' });
  db = paso(db, `alumnos/xx1/${MANUAL}`, sinCuenta({ enlace: ENL2, cuenta: 'xx1' }));
  db = paso(db, `enlaces/${ENL2}`, enlace({ profe: 'xx1' }));
  db = paso(db, 'estudiantes/xx1', est({ enlace: ENL2 }));
  db = paso(db, 'cuentaEn/xx1/xx1', MANUAL);
  for (const ruta of [`clasesDe/${MANUAL}/profe1`, `tareasPara/profe1/${MANUAL}`, 'tareas/t000000009', 'clases/profe1/c000000009', `alumnos/profe1/${MANUAL}`]) {
    assert.equal(ok(rules.canRead(ruta, X, db)), false, 'X no lee ' + ruta);
    assert.equal(ok(rules.canRead(ruta, EST, db)), true, 'EST sigue leyendo ' + ruta);
  }
  assert.equal(ok(rules.canWrite('cuentaEn/xx1/profe1', MANUAL, X, db)), false, 'X no se apunta a la ficha de PROFE');
});

test('Ataque · un profe que comparte estudiante no lee lo del otro profe aunque marque su ficha como unida', () => {
  /* est1 es alumno de profe1 y de profe2; profe1 pone cuenta = profe1 en SU ficha de est1 */
  let db = unido({ tareas: { t000000007: { dueno: 'profe2', tablero: 'a1-mucho-gusto', creada: AHORA - 5, para: 'est1' } },
                   clases: { profe2: { c000000007: { inicio: AHORA, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { est1: true } } } },
                   clasesDe: { est1: { profe2: { c000000007: true } } } });
  db = paso(db, 'alumnos/profe1/est1/cuenta', 'profe1');
  db = paso(db, 'cuentaEn/profe1/profe1', 'est1');
  assert.equal(ok(rules.canRead('tareas/t000000007', PROFE, db)), false, 'tarea de profe2');
  assert.equal(ok(rules.canRead('clasesDe/est1/profe2', PROFE, db)), false, 'clases con profe2');
  assert.equal(ok(rules.canRead('clases/profe2/c000000007', PROFE, db)), false, 'clase de profe2');
  assert.equal(ok(rules.canWrite('cuentaEn/profe1/profe2', 'est1', PROFE, db)), false, 'no se apunta a profe2');
});

test('Cambiar enlace o quitar de la lista · PROFE borra cuenta y cuentaEn; después EST ya no lee lo de la ficha', () => {
  const db = unidoM();
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, null, PROFE, db)), true, 'cuenta');
  assert.equal(ok(rules.canWrite('cuentaEn/est1/profe1', null, PROFE, db)), true, 'cuentaEn');
  assert.equal(ok(rules.canWrite('cuentaEn/est1/profe1', null, OTRO_PROFE, db)), false, 'otro profe no');
  const sin = paso(db, `alumnos/profe1/${MANUAL}/cuenta`, null);
  for (const ruta of [`clasesDe/${MANUAL}/profe1`, 'tareas/t000000009', 'clases/profe1/c000000009', `tareasPara/profe1/${MANUAL}`])
    assert.equal(ok(rules.canRead(ruta, EST, sin)), false, 'cambiado: ' + ruta);
  /* quitado de la lista: la ficha ya no existe, aunque quede cuentaEn */
  const quitado = paso(db, `alumnos/profe1/${MANUAL}`, null);
  for (const ruta of [`clasesDe/${MANUAL}/profe1`, 'tareas/t000000009', 'clases/profe1/c000000009', `tareasPara/profe1/${MANUAL}`])
    assert.equal(ok(rules.canRead(ruta, EST, quitado)), false, 'quitado: ' + ruta);
});

test('Tareas · para solo acepta ids [A-Za-z0-9]', () => {
  const t = { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: AHORA, para: 'a/b' };
  assert.equal(ok(rules.canWrite('tareas/t000000006', t, PROFE, base())), false, 'para con /');
});

/* ------------------------------------------------------------ avance de los tableros (8 dic. 2026) */
test('Avance · el profe guarda y lee el avance de un tablero a nombre de su estudiante; nadie más', () => {
  const db = unido();
  const ind = { t: AHORA, titulo: 'Mucho gusto' };
  const doc = { j: '{"pantalla":3}', t: AHORA };
  assert.equal(ok(rules.canWrite('avance/profe1/est1/a1-mucho-gusto', ind, PROFE, db)), true, 'índice');
  assert.equal(ok(rules.canWrite('avanceD/profe1/est1/a1-mucho-gusto/sesion~estado', doc, PROFE, db)), true, 'documento');
  const con = paso(paso(db, 'avance/profe1/est1/a1-mucho-gusto', ind), 'avanceD/profe1/est1/a1-mucho-gusto/sesion~estado', doc);
  assert.equal(ok(rules.canRead('avance/profe1', PROFE, con)), true, 'PROFE lee su índice');
  assert.equal(ok(rules.canRead('avanceD/profe1/est1/a1-mucho-gusto', PROFE, con)), true, 'PROFE lee los documentos');
  assert.equal(ok(rules.canWrite('avance/profe1/est1/a1-mucho-gusto', null, PROFE, con)), true, 'quita un tablero');
  assert.equal(ok(rules.canWrite('avance/profe1/est1', null, PROFE, con)), true, 'quita todo lo del estudiante');
  assert.equal(ok(rules.canWrite('avanceD/profe1/est1', null, PROFE, con)), true, 'quita todos sus documentos');
  /* la ficha ya borrada: se puede limpiar, no escribir */
  const sinFicha = paso(con, 'alumnos/profe1/est1', null);
  assert.equal(ok(rules.canWrite('avance/profe1/est1', null, PROFE, sinFicha)), true, 'limpiar sin ficha');
  assert.equal(ok(rules.canWrite('avanceD/profe1/est1/a1-mucho-gusto/x', doc, PROFE, sinFicha)), false, 'escribir sin ficha');
  assert.equal(ok(rules.canWrite('avance/profe1/est1', {}, PROFE, con)), false, 'en $e solo se borra');
  for (const [quien, a] of [['otro profe', OTRO_PROFE], ['estudiante', EST], ['anónimo', ANON]]) {
    assert.equal(ok(rules.canRead('avance/profe1', a, con)), false, quien + ' no lee el índice');
    assert.equal(ok(rules.canRead('avanceD/profe1/est1/a1-mucho-gusto', a, con)), false, quien + ' no lee documentos');
    assert.equal(ok(rules.canWrite('avance/profe1/est1/a1-mucho-gusto', ind, a, db)), false, quien + ' no escribe');
    assert.equal(ok(rules.canWrite('avanceD/profe1/est1/a1-mucho-gusto/x', doc, a, db)), false, quien + ' no escribe documentos');
    assert.equal(ok(rules.canWrite('avance/profe1/est1', null, a, con)), false, quien + ' no borra');
  }
  /* 20-dic-2026: el estudiante cuya ficha es su propia cuenta lee su avance («Continúa aprendiendo» en su Inicio) */
  assert.equal(ok(rules.canRead('avance/profe1/est1', EST, con)), true, 'el estudiante lee su propio avance');
  assert.equal(ok(rules.canRead('avance/profe1/est1', { ...EST, uid: 'est2' }, con)), false, 'otro estudiante no lo lee');
  assert.equal(ok(rules.canWrite('avance/profe4/est1/a1-mucho-gusto', ind, RECHAZADO, db)), false, 'profe rechazado');
  assert.equal(ok(rules.canWrite('avance/profe1/nadie/a1-mucho-gusto', ind, PROFE, db)), false, 'ficha que no existe');
  assert.equal(ok(rules.canWrite('avance/profe1/est1/A1_Raro', ind, PROFE, db)), false, 'nombre de tablero raro');
  assert.equal(ok(rules.canWrite('avanceD/profe1/est1/A1_Raro/x', doc, PROFE, db)), false, 'documento de tablero raro');
  assert.equal(ok(rules.canWrite('avance/profe1/est1/a1-mucho-gusto', { ...ind, d: {} }, PROFE, db)), false, 'campo de más');
  assert.equal(ok(rules.canWrite('avanceD/profe1/est1/a1-mucho-gusto/x', { j: 'x'.repeat(65537), t: AHORA }, PROFE, db)), false, 'documento enorme');
  assert.equal(ok(rules.canWrite('avance/profe1/est1/a1-mucho-gusto', { ...ind, titulo: 'x'.repeat(201) }, PROFE, db)), false, 'título largo');
});

/* ------------------------------------------------------------ auditoría del 8 dic. 2026 */
test('Dejar al profe · la cuenta unida por enlace se quita de la ficha y ya no lee nada de ella', () => {
  const db = paso(unidoM(), `alumnos/profe1/${MANUAL}/cuentaNombre`, 'Valentina');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuentaNombre`, null, EST, db)), true, 'quita su nombre');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, null, EST, db)), true, 'quita su cuenta');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, null, EST2, db)), false, 'otra cuenta no');
  assert.equal(ok(rules.canWrite(`alumnos/profe1/${MANUAL}/cuenta`, 'est2', EST, db)), false, 'no la cambia por otra');
  const sin = paso(db, `alumnos/profe1/${MANUAL}/cuenta`, null);
  assert.equal(ok(rules.canRead(`alumnos/profe1/${MANUAL}`, EST, sin)), false, 'ya no lee la ficha');
  assert.equal(ok(rules.canRead(`clasesDe/${MANUAL}/profe1`, EST, sin)), false, 'ni sus clases');
});

test('Avance · la barra (paso, de) y la cuenta unida a la ficha lee su índice, no los documentos ni lo de otros', () => {
  const db = unidoM();
  const ind = { t: AHORA, titulo: 'Mucho gusto', paso: 3, de: 8 };
  assert.equal(ok(rules.canWrite(`avance/profe1/${MANUAL}/a1-mucho-gusto`, ind, PROFE, db)), true, 'con paso y de');
  assert.equal(ok(rules.canWrite(`avance/profe1/${MANUAL}/a1-mucho-gusto`, { ...ind, paso: 0 }, PROFE, db)), false, 'paso 0');
  assert.equal(ok(rules.canWrite(`avance/profe1/${MANUAL}/a1-mucho-gusto`, { ...ind, de: 'ocho' }, PROFE, db)), false, 'de no numérico');
  const con = paso(db, `avance/profe1/${MANUAL}/a1-mucho-gusto`, ind);
  assert.equal(ok(rules.canRead(`avance/profe1/${MANUAL}`, EST, con)), true, 'la cuenta unida lee su índice');
  assert.equal(ok(rules.canRead(`avanceD/profe1/${MANUAL}`, EST, con)), false, 'no los documentos');
  assert.equal(ok(rules.canRead('avance/profe1', EST, con)), false, 'no todo el índice del profe');
  assert.equal(ok(rules.canRead(`avance/profe1/${MANUAL}`, EST2, con)), false, 'otra cuenta no');
  assert.equal(ok(rules.canRead(`avance/profe1/${MANUAL}`, ANON, con)), false, 'anónimo no');
  assert.equal(ok(rules.canWrite(`avance/profe1/${MANUAL}/a1-mucho-gusto`, ind, EST, con)), false, 'la cuenta unida no escribe');
  assert.equal(ok(rules.canWrite(`avance/profe1/${MANUAL}`, null, EST, con)), false, 'ni borra');
});

/* ------------------------------------------------------------ repaso de sus errores (20 dic. 2026) */
test('Repaso · el estudiante guarda y lee estudiantes/<uid>/repaso; nadie más; solo n (0–50) y t', () => {
  const db = paso(base(), 'estudiantes/est1', est());
  const r = { n: 1, t: AHORA };
  assert.equal(ok(rules.canWrite('estudiantes/est1/repaso/abc123', r, EST, db)), true, 'guarda uno');
  const con = paso(db, 'estudiantes/est1/repaso/abc123', r);
  assert.equal(ok(rules.canRead('estudiantes/est1/repaso', EST, con)), true, 'lo lee');
  assert.equal(ok(rules.canWrite('estudiantes/est1/repaso/abc123', { n: 2, t: AHORA }, EST, con)), true, 'lo sube');
  assert.equal(ok(rules.canRead('estudiantes/est1/repaso', EST2, con)), false, 'otro estudiante no lo lee');
  assert.equal(ok(rules.canRead('estudiantes/est1/repaso', PROFE, con)), false, 'el profe no lo lee');
  assert.equal(ok(rules.canWrite('estudiantes/est1/repaso/abc123', r, EST2, db)), false, 'otro no escribe');
  assert.equal(ok(rules.canWrite('estudiantes/est1/repaso/abc123', r, ANON, db)), false, 'anónimo no escribe');
  assert.equal(ok(rules.canWrite('estudiantes/est1/repaso/ABC', r, EST, db)), false, 'clave rara');
  assert.equal(ok(rules.canWrite('estudiantes/est1/repaso/abc123', { n: 51, t: AHORA }, EST, db)), false, 'n > 50');
  assert.equal(ok(rules.canWrite('estudiantes/est1/repaso/abc123', { n: 1, t: AHORA + 99999 }, EST, db)), false, 't en el futuro');
  assert.equal(ok(rules.canWrite('estudiantes/est1/repaso/abc123', { ...r, x: 1 }, EST, db)), false, 'campo de más');
});

test('Favoritos · el profe aprobado marca y lee favoritos/<uid>/<tablero>; nadie más', () => {
  const db = base();
  assert.equal(ok(rules.canWrite('favoritos/profe1/a2-en-el-medico', true, PROFE, db)), true, 'marca uno');
  const con = paso(db, 'favoritos/profe1/a2-en-el-medico', true);
  assert.equal(ok(rules.canRead('favoritos/profe1', PROFE, con)), true, 'los lee');
  assert.equal(ok(rules.canWrite('favoritos/profe1/a2-en-el-medico', null, PROFE, con)), true, 'lo quita');
  assert.equal(ok(rules.canRead('favoritos/profe1', OTRO_PROFE, con)), false, 'otro profe no los lee');
  assert.equal(ok(rules.canWrite('favoritos/profe1/a2-en-el-medico', true, OTRO_PROFE, db)), false, 'otro profe no escribe');
  assert.equal(ok(rules.canWrite('favoritos/profe4/a2-en-el-medico', true, RECHAZADO, db)), false, 'rechazado no');
  assert.equal(ok(rules.canWrite('favoritos/est1/a2-en-el-medico', true, EST, db)), false, 'estudiante no');
  assert.equal(ok(rules.canWrite('favoritos/anon1/a2-en-el-medico', true, ANON, db)), false, 'anónimo no');
  assert.equal(ok(rules.canWrite('favoritos/profe1/Hola', true, PROFE, db)), false, 'clave rara');
  assert.equal(ok(rules.canWrite('favoritos/profe1/a2-en-el-medico', 'si', PROFE, db)), false, 'solo true');
});

test('Notas por apartados · fichaNotas/<profe>/<est>: solo el profe aprobado; campos, observaciones con fecha y errores 1/2', () => {
  const db = base();
  const ruta = 'fichaNotas/profe1/est1';
  assert.equal(ok(rules.canWrite(ruta + '/objetivo', 'Viajar a Colombia', PROFE, db)), true, 'objetivo');
  assert.equal(ok(rules.canWrite(ruta + '/mod', AHORA, PROFE, db)), true, 'mod = now');
  assert.equal(ok(rules.canWrite(ruta + '/mod', AHORA - 5, PROFE, db)), false, 'mod viejo');
  assert.equal(ok(rules.canWrite(ruta + '/obs/abcdefghij', { t: AHORA, x: 'Buena clase' }, PROFE, db)), true, 'observación');
  assert.equal(ok(rules.canWrite(ruta + '/obs/abcdefghij', { t: AHORA, x: 'Buena', y: 1 }, PROFE, db)), false, 'campo de más');
  assert.equal(ok(rules.canWrite(ruta + '/obs/ABC', { t: AHORA, x: 'Buena' }, PROFE, db)), false, 'id raro');
  assert.equal(ok(rules.canWrite(ruta + '/err/abc123', 2, PROFE, db)), true, 'error para la próxima clase');
  assert.equal(ok(rules.canWrite(ruta + '/err/abc123', 3, PROFE, db)), false, 'solo 1 o 2');
  assert.equal(ok(rules.canWrite(ruta + '/otra', 'x', PROFE, db)), false, 'campo desconocido');
  /* AUD-13: preparar la próxima clase */
  assert.equal(ok(rules.canWrite(ruta + '/prep', { tablero: 'a2-en-el-medico', objetivo: 'Explicar síntomas', actividad: 'Simulación', nota: 'x', t: AHORA }, PROFE, db)), true, 'clase preparada');
  assert.equal(ok(rules.canWrite(ruta + '/prep', { objetivo: 'sin tablero', t: AHORA }, PROFE, db)), false, 'sin tablero no');
  assert.equal(ok(rules.canWrite(ruta + '/prep', { tablero: 'a2-en-el-medico', otra: 1, t: AHORA }, PROFE, db)), false, 'campo de más');
  assert.equal(ok(rules.canWrite(ruta + '/prep', { tablero: 'a2-en-el-medico', t: AHORA }, OTRO_PROFE, db)), false, 'otro profe no prepara');
  assert.equal(ok(rules.canWrite(ruta + '/objetivo', 'x'.repeat(1501), PROFE, db)), false, 'muy largo');
  const con = paso(db, ruta + '/objetivo', 'Viajar');
  assert.equal(ok(rules.canRead('fichaNotas/profe1', PROFE, con)), true, 'el profe lee');
  assert.equal(ok(rules.canRead('fichaNotas/profe1', EST, con)), false, 'el estudiante no lee');
  assert.equal(ok(rules.canRead('fichaNotas/profe1', OTRO_PROFE, con)), false, 'otro profe no lee');
  assert.equal(ok(rules.canWrite(ruta + '/objetivo', 'x', OTRO_PROFE, db)), false, 'otro profe no escribe');
  assert.equal(ok(rules.canWrite(ruta + '/objetivo', 'x', RECHAZADO, db)), false, 'rechazado no');
});

test('Ficha · el profe guarda la lengua materna (lm) del estudiante, texto corto', () => {
  const db = unido();
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/lm', 'inglés', PROFE, db)), true, 'guarda');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/lm', 'x'.repeat(41), PROFE, db)), false, 'muy larga');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/lm', 'inglés', OTRO_PROFE, db)), false, 'otro profe');
  assert.equal(ok(rules.canWrite('alumnos/profe1/est1/nombre', 'Valentina Ruiz', PROFE, db)), true, 'cambia el nombre');
});

/* ---------- Mi cuenta (27-dic-2026) ---------- */
const ENLACE = 'a'.repeat(16);
const conCuenta = () => base({
  estudiantes: { est1: est({ sobre: 'Vivo lejos', profes: { profe1: 'Ana' } }), est2: est({ nombre: 'Leo', profes: { profe1: 'Ana' } }) },
  cuentaEn: { est1: { profe1: 'fic1' } },
  alumnos: { profe1: { fic1: alumno({ manual: true, cuenta: 'est1', enlace: ENLACE }), est2: alumno({ nombre: 'Leo' }) } },
  enlaces: { [ENLACE]: { profe: 'profe1', alumno: 'fic1', nombre: 'Valentina', nombreProfe: 'Ana', creado: 1 } },
  tareas: {
    taaaaaaaaa: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: 1, para: 'fic1' },
    tbbbbbbbbb: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: 1, para: 'est2' },
    tccccccccc: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: 1 }
  },
  tareasPorProfe: { profe1: { taaaaaaaaa: true, tbbbbbbbbb: true, tccccccccc: true } },
  avance: { profe1: { fic1: { t: { paso: 1 } }, est2: { t: { paso: 1 } } } },
  notas: { profe1: { fic1: 'n' } }, fichaNotas: { profe1: { fic1: { proxima: 'x' } } }
});
const borrado = () => ({
  'estudiantes/est1': null, 'cuentaEn/est1/profe1': null, 'alumnos/profe1/fic1': null, 'avance/profe1/fic1': null,
  'notas/profe1/fic1': null, 'fichaNotas/profe1/fic1': null, ['enlaces/' + ENLACE]: null,
  'tareas/taaaaaaaaa': null, 'tareasPorProfe/profe1/taaaaaaaaa': null,
  'bajas/profe1/fic1': { cuenta: 'est1', nombre: 'Valentina', fecha: AHORA }
});

test('Mi cuenta · el estudiante borra todo lo suyo solo si en la misma escritura desaparece su cuenta', () => {
  const db = conCuenta(), puede = (o, quien = EST) => ok(rules.canUpdate(o, quien, db));
  assert.equal(puede(borrado()), true, 'borrado completo');
  const sinCuenta = borrado();
  delete sinCuenta['estudiantes/est1'];
  assert.equal(puede(sinCuenta), false, 'sin borrar su cuenta');
  for (const r of ['avance/profe1/fic1', 'notas/profe1/fic1', 'fichaNotas/profe1/fic1', 'tareas/taaaaaaaaa', 'bajas/profe1/fic1'])
    assert.equal(puede({ [r]: borrado()[r] }), false, 'suelto: ' + r);
  assert.equal(puede(borrado(), EST2), false, 'otro estudiante');
  assert.equal(puede(borrado(), { ...EST, isAnonymous: true, provider: 'anonymous' }), false, 'sesión anónima');
  assert.equal(puede({ ...borrado(), 'tareas/tbbbbbbbbb': null }), false, 'la tarea de otro');
  assert.equal(puede({ ...borrado(), 'tareas/tccccccccc': null }), false, 'una tarea general');
  assert.equal(puede({ ...borrado(), 'avance/profe1/est2': null }), false, 'el avance de otro');
  assert.equal(puede({ ...borrado(), 'bajas/profe1/est2': { cuenta: 'est1', nombre: 'Leo', fecha: AHORA } }), false, 'una baja falsa');
});

test('Mi cuenta · «Sobre mí» y el nombre los lee solo quien corresponde', () => {
  const db = conCuenta(), lee = (r, q) => ok(rules.canRead(r, q, db)), escribe = (r, v, q) => ok(rules.canWrite(r, v, q, db));
  assert.equal(lee('estudiantes/est1/sobre', PROFE), true, 'su profe');
  assert.equal(lee('estudiantes/est1/sobre', OTRO_PROFE), false, 'otro profe');
  assert.equal(lee('estudiantes/est1/sobre', EST2), false, 'otro estudiante');
  assert.equal(lee('estudiantes/est1', PROFE), false, 'el profe no lee la cuenta entera');
  assert.equal(lee('profes/profe1/sobre', EST), true, 'unido por su ficha');
  assert.equal(lee('profes/profe1/sobre', EST2), true, 'unido por invitación');
  assert.equal(lee('profes/profe1/correo', EST), false, 'el correo del profe no');
  assert.equal(lee('profes/profe2/sobre', EST), false, 'un profe ajeno');
  assert.equal(escribe('profes/profe1/nombre', 'Ana María', PROFE), true, 'el profe cambia su nombre');
  assert.equal(escribe('profes/profe1/sobre', 'x'.repeat(301), PROFE), false, 'más de 300');
  assert.equal(escribe('profes/profe1/nombre', 'X', OTRO_PROFE), false, 'el nombre de otro profe');
  assert.equal(escribe('profes/profe4/estado', 'aprobado', RECHAZADO), false, 'no se aprueba solo');
});
