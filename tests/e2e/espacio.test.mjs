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
