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
    clasesDe: { est1: { profe1: { c000000001: true }, profe2: { c000000002: true } } },
    grupos: { profe1: { g000000001: { nombre: 'Martes', estudiantes: { est1: true, est9: true } } } }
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
  assert.deepEqual(fb.leer('grupos/profe1/g000000001/estudiantes'), { est9: true }, 'sale de sus grupos');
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
  assert.deepEqual(perfil, { nombre: 'Valentina Ríos', sobre: '', correo: EST.email || '', profes: [{ uid: 'profe1', nombre: 'Ana Gómez', idiomas: [], sobre: '', ficha: 'est1' }] });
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

/* ------------------------------------------------------------ Tarea 5 */

const CLAVE = 'k'.repeat(44);
const conAlumnos = () => crearFalso(base({
  claves: { 'a1-mucho-gusto': CLAVE },
  alumnos: { profe1: { est1: { nombre: 'Valentina', unido: 1 }, est2: { nombre: 'Bruno', unido: 2 }, est3: { nombre: 'Ángela', unido: 3 } } }
}));
const INICIO = Date.UTC(2026, 10, 24, 23, 0);
const clase = (extra = {}) => ({ inicio: INICIO, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', ...extra });

test('grupos: guardar, listar por nombre y borrar', async () => {
  const fb = conAlumnos();
  const E = cargarEspacio(fb, PROFE);
  const g1 = await E.guardarGrupo(null, { nombre: 'Martes B1', estudiantes: ['est1', 'est2'] });
  assert.match(g1, /^[0-9a-z]{10}$/);
  await E.guardarGrupo(null, { nombre: 'Adultos A1', estudiantes: [] });
  assert.deepEqual(plano(await E.grupos()).map(g => g.nombre), ['Adultos A1', 'Martes B1']);
  assert.deepEqual(plano((await E.grupos())[1].estudiantes).sort(), ['est1', 'est2']);
  await E.guardarGrupo(g1, { nombre: 'Martes B1', estudiantes: ['est3'] });
  assert.deepEqual(fb.leer('grupos/profe1/' + g1 + '/estudiantes'), { est3: true });
  await E.borrarGrupo(g1);
  assert.equal(fb.leer('grupos/profe1/' + g1), null);
});

test('guardarClase de grupo copia sus estudiantes en ese momento', async () => {
  const fb = conAlumnos();
  const E = cargarEspacio(fb, PROFE);
  const g = await E.guardarGrupo(null, { nombre: 'Martes', estudiantes: ['est1', 'est2'] });
  const id = await E.guardarClase(null, clase({ grupo: g }));
  assert.deepEqual(fb.leer('clases/profe1/' + id + '/estudiantes'), { est1: true, est2: true });
  assert.equal(fb.leer('clases/profe1/' + id + '/grupo'), g);
  await E.guardarGrupo(g, { nombre: 'Martes', estudiantes: ['est3'] });
  assert.deepEqual(fb.leer('clases/profe1/' + id + '/estudiantes'), { est1: true, est2: true }, 'cambiar el grupo después no cambia la clase');
});

test('guardarClase · al cambiar de tablero suelta la sala anterior; con el mismo tablero la conserva (auditoría integral §7.1)', async () => {
  const fb = conAlumnos();
  const E = cargarEspacio(fb, PROFE);
  const id = await E.guardarClase(null, clase({ estudiantes: ['est1'] }));
  const antes = fb.leer('clases/profe1/' + id);
  fb.arbol.clases.profe1[id].sala = 'salavieja01';
  await E.guardarClase(id, clase({ estudiantes: ['est1'], inicio: INICIO + 60000 }));
  assert.equal(fb.leer('clases/profe1/' + id).sala, 'salavieja01', 'mismo tablero: la sala sigue');
  await E.guardarClase(id, clase({ estudiantes: ['est1'], tablero: antes.tablero === 'a2-en-el-medico' ? 'a1-en-el-cafe' : 'a2-en-el-medico' }));
  const c = fb.leer('clases/profe1/' + id);
  assert.equal(c.sala, undefined, 'otro tablero: la sala anterior ya no queda unida a la clase');
  assert.equal(fb.leer(`clasesDe/est1/profe1/${id}`), true);
});

test('guardarClase escribe y limpia clasesDe', async () => {
  const fb = conAlumnos();
  const E = cargarEspacio(fb, PROFE);
  const id = await E.guardarClase(null, clase({ estudiantes: ['est1', 'est2'] }));
  assert.equal(fb.leer(`clasesDe/est1/profe1/${id}`), true);
  assert.equal(fb.leer(`clasesDe/est2/profe1/${id}`), true);
  await E.marcarHecha(id, 'Bien con los saludos.');
  await E.guardarClase(id, clase({ estudiantes: ['est2', 'est3'], inicio: INICIO + 3600000 }));
  assert.equal(fb.leer(`clasesDe/est1/profe1/${id}`), null, 'el que salió ya no la ve');
  assert.equal(fb.leer(`clasesDe/est3/profe1/${id}`), true);
  const c = fb.leer('clases/profe1/' + id);
  assert.equal(c.inicio, INICIO + 3600000);
  assert.equal(c.hecha, true, 'editar no borra lo que ya tenía');
  assert.equal(c.nota, undefined, 'la nota no vive en la clase (la leen los asistentes)');
  assert.equal(fb.leer('notasClase/profe1/' + id), 'Bien con los saludos.');
  assert.equal(plano(await E.clases()).find(x => x.id === id).nota, 'Bien con los saludos.', 'clases() la trae para el profe');
  await E.borrarClase(id);
  assert.equal(fb.leer('clases/profe1/' + id), null);
  assert.equal(fb.leer('clasesDe/est2'), null);
  assert.equal(fb.leer('clasesDe/est3'), null);
  assert.equal(fb.leer('notasClase/profe1/' + id), null, 'borrar la clase borra su nota');
});

test('clases() ordena por inicio y filtra con desde', async () => {
  const fb = conAlumnos();
  const E = cargarEspacio(fb, PROFE);
  const b = await E.guardarClase(null, clase({ estudiantes: ['est1'], inicio: INICIO + 2 * 86400000 }));
  const a = await E.guardarClase(null, clase({ estudiantes: ['est2'], inicio: INICIO }));
  const l = plano(await E.clases());
  assert.deepEqual(l.map(c => c.id), [a, b]);
  assert.deepEqual(l[0].estudiantes, ['est2']);
  assert.deepEqual(plano(await E.clases({ desde: INICIO + 1 })).map(c => c.id), [b]);
});

test('abrirClase abre la sala del tablero y la guarda en la clase', async () => {
  const fb = conAlumnos();
  fb.reloj = Date.now();   /* la hora del servidor de hoy: la sala dura 12 h desde «creada» */
  const E = cargarEspacio(fb, PROFE);
  const id = await E.guardarClase(null, clase({ estudiantes: ['est1'] }));
  const url = await E.abrirClase(id);
  const sala = fb.leer('clases/profe1/' + id + '/sala');
  assert.match(sala, /^[0-9a-z]{10}$/);
  assert.equal(url, 'https://linguasacademy.github.io/a1-mucho-gusto.html?sala=' + sala);
  assert.equal(fb.leer('salas/' + sala + '/dueno'), 'profe1');
  assert.equal(fb.leer('salas/' + sala + '/clave'), CLAVE);
  assert.equal(typeof fb.leer('salas/' + sala + '/creada'), 'number', 'con la hora de creación del servidor');
  assert.equal(await E.abrirClase(id), url, 'la misma sala si sigue abierta');
});

test('fechaLocal muestra la hora de quien mira: 18:00 en Bogotá son 20:00 en São Paulo', () => {
  const E = cargarEspacio(crearFalso(), PROFE);
  assert.match(E.fechaLocal(INICIO, 'America/Bogota', 'America/Sao_Paulo'), /20:00/);
  assert.match(E.fechaLocal(INICIO, 'America/Sao_Paulo', 'America/Bogota'), /18:00/);
});

/* ------------------------------------------------------------ Tarea 6 */

const entrega = (aciertos, total, fecha) => ({ nombre: 'x', clave: 'x', fecha, puntaje: { aciertos, total }, lengua: 'es' });
const conFicha = () => crearFalso(base({
  alumnos: { profe1: { est1: { nombre: 'Valentina', unido: 1, nivel: 'A2' }, est2: { nombre: 'Bruno', unido: 2 } } },
  clases: { profe1: {
    c000000001: { inicio: INICIO, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { est1: true }, hecha: true },
    c000000002: { inicio: INICIO + 86400000, zona: 'America/Bogota', tablero: 'a2-me-lo-llevo', estudiantes: { est1: true, est2: true } },
    c000000003: { inicio: INICIO, zona: 'America/Bogota', tablero: 'b1-yo-que-tu', estudiantes: { est2: true }, hecha: true }
  } },
  notasClase: { profe1: { c000000001: 'Bien' } },
  tareasPorProfe: { profe1: { t000000001: true, t000000002: true } },
  tareas: {
    t000000001: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: 5, entregas: { est1: entrega(7, 8, 100), est2: entrega(3, 8, 101) } },
    t000000002: { dueno: 'profe1', tablero: 'a2-me-lo-llevo', creada: 6, para: 'est1' },
    t000000009: { dueno: 'profe2', tablero: 'a2-me-lo-llevo', creada: 6, entregas: { est1: entrega(1, 1, 102) } }
  }
}));

test('ficha junta clases hechas y entregas del estudiante y no las de otro', async () => {
  const fb = conFicha();
  const f = plano(await cargarEspacio(fb, PROFE).ficha('est1'));
  assert.equal(f.alumno.nombre, 'Valentina');
  assert.equal(f.alumno.nivel, 'A2');
  assert.deepEqual(f.proximas.map(c => c.id), ['c000000002']);
  assert.deepEqual(f.hechas.map(c => c.id), ['c000000001']);
  assert.deepEqual(f.entregas, [{ tarea: 't000000001', tablero: 'a1-mucho-gusto', fecha: 100, aciertos: 7, total: 8 }]);
  const g = plano(await cargarEspacio(fb, PROFE).ficha('est2'));
  assert.deepEqual(g.hechas.map(c => c.id), ['c000000003']);
  assert.deepEqual(g.entregas.map(e => e.aciertos), [3]);
});

test('guardarNota de 4000 caracteres pasa y 4001 no; nota() la lee', async () => {
  const fb = conFicha();
  const E = cargarEspacio(fb, PROFE);
  assert.equal(await E.nota('est1'), '');
  await E.guardarNota('est1', 'x'.repeat(4000));
  assert.equal((await E.nota('est1')).length, 4000);
  await assert.rejects(E.guardarNota('est1', 'x'.repeat(4001)));
  await E.guardarNota('est1', '');
  assert.equal(fb.leer('notas/profe1/est1'), null, 'vacía se borra');
});

/* ------------------------------------------------------------ Tarea 7 */

const dosProfes = () => crearFalso(base({
  alumnos: { profe1: { est1: { nombre: 'Valentina', unido: 1 } }, profe2: { est1: { nombre: 'Valentina', unido: 1 } } },
  estudiantes: { est1: { nombre: 'Valentina', creado: 1, profes: { profe1: 'Ana Gómez', profe2: 'Bea' } } },
  clases: {
    profe1: { c000000001: { inicio: INICIO + 2000, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { est1: true }, sala: 'sala000001' },
              c000000003: { inicio: INICIO - 5000, zona: 'America/Bogota', tablero: 'a2-me-lo-llevo', estudiantes: { est1: true }, hecha: true } },
    profe2: { c000000002: { inicio: INICIO + 1000, zona: 'America/Sao_Paulo', tablero: 'b1-yo-que-tu', estudiantes: { est1: true } } }
  },
  clasesDe: { est1: { profe1: { c000000001: true, c000000003: true }, profe2: { c000000002: true } } },
  tareas: {
    t000000001: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: 5, para: 'est1' },
    t000000002: { dueno: 'profe2', tablero: 'a2-me-lo-llevo', creada: 6, para: 'est1', entregas: { est1: entrega(5, 6, 200) } }
  },
  tareasDe: { est1: { t000000001: true, t000000002: true } }
}));

test('miAgenda junta clases de dos profes ordenadas por inicio', async () => {
  const fb = dosProfes();
  const l = plano(await cargarEspacio(fb, EST).miAgenda());
  assert.deepEqual(l.map(c => [c.id, c.profe, c.nombreProfe]), [
    ['c000000003', 'profe1', 'Ana Gómez'], ['c000000002', 'profe2', 'Bea'], ['c000000001', 'profe1', 'Ana Gómez']]);
  assert.equal(l[2].sala, 'sala000001');
});

test('miAgenda no incluye clases de un profe que lo quitó', async () => {
  const fb = dosProfes();
  await cargarEspacio(fb, OTRO_PROFE).quitarAlumno('est1');
  assert.deepEqual(plano(await cargarEspacio(fb, EST).miAgenda()).map(c => c.profe), ['profe1', 'profe1']);
  /* aunque quede un índice viejo (el estudiante dejó al profe: clasesDe no lo borra él) */
  const fb2 = dosProfes();
  await cargarEspacio(fb2, EST).dejarProfe('profe2');
  assert.deepEqual(plano(await cargarEspacio(fb2, EST).miAgenda()).map(c => c.profe), ['profe1', 'profe1']);
});

test('misTareas lista las tareas dirigidas, pendientes y hechas, con su profe', async () => {
  const l = plano(await cargarEspacio(dosProfes(), EST).misTareas());
  assert.deepEqual(l, [
    { profe: 'profe2', nombreProfe: 'Bea', tarea: 't000000002', tablero: 'a2-me-lo-llevo', creada: 6, entregada: true, aciertos: 5, total: 6, fecha: 200, errores: [], ejercicios: [] },
    { profe: 'profe1', nombreProfe: 'Ana Gómez', tarea: 't000000001', tablero: 'a1-mucho-gusto', creada: 5, entregada: false }
  ]);
});

test('Una tarea por hacer de cada tablero, y la que crea el tablero solo al terminarlo (27-dic-2026)', async () => {
  const auto = (tablero, creada, mas = {}) => ({ dueno: 'profe1', tablero, creada, para: 'est1', etiqueta: 'Desde el tablero · Vale', ...mas });
  const hecha = { entregas: { est1: entrega(1, 2, 50) } };
  const T = { a000000001: auto('x-terminado', 10), b000000001: auto('x-terminado', 20), c000000001: auto('x-a-medias', 10),
    d000000001: auto('x-sin-empezar', 10), e000000001: auto('x-a-medias', 5, { etiqueta: '' }), f000000001: auto('x-hecha', 10, hecha),
    g000000001: auto('x-hecha', 60), h000000001: auto('x-otra-vez', 10, hecha), i000000001: auto('x-otra-vez', 60, { etiqueta: '' }) };
  const si = Object.fromEntries(Object.keys(T).map(k => [k, true]));
  const fin = { t: 1, paso: 9, de: 9 };
  const fb = crearFalso(base({
    alumnos: { profe1: { est1: { nombre: 'Valentina', unido: 1 } } },
    estudiantes: { est1: { nombre: 'Valentina', creado: 1, profes: { profe1: 'Ana Gómez' } } },
    tareas: T, tareasDe: { est1: si }, tareasPorProfe: { profe1: si },
    avance: { profe1: { est1: { 'x-terminado': fin, 'x-a-medias': { t: 1, paso: 3, de: 9 }, 'x-hecha': fin, 'x-otra-vez': fin } } }
  }));
  const quedan = l => plano(l).map(x => x.tarea[0]).sort().join('');
  assert.equal(quedan(await cargarEspacio(fb, EST).misTareas()), 'befhi', 'estudiante');
  assert.equal(quedan((await cargarEspacio(fb, PROFE).tareasPorEstudiante())[0].tareas), 'befhi', 'el profe ve lo mismo');
});

/* ------------------------------------------------------------ Tarea 6b */

const CATALOGO = [
  { archivo: 'a1-mucho-gusto.html', idioma: 'es', nivel: 'A1', titulo: 'Mucho gusto' },
  { archivo: 'a1-un-cafe-por-favor.html', idioma: 'es', nivel: 'A1', titulo: 'Un café' },
  { archivo: 'a2-me-lo-llevo.html', idioma: 'es', nivel: 'A2', titulo: 'Me lo llevo' },
  { archivo: 'a2-mesa-para-dos.html', idioma: 'es', nivel: 'A2', titulo: 'Mesa para dos' },
  { archivo: 'b1-yo-que-tu.html', idioma: 'es', nivel: 'B1', titulo: 'Yo que tú' },
  { archivo: 'en-a1-hello.html', idioma: 'en', nivel: 'A1', titulo: 'Hello' }
];
const ej = (tipo, aciertos, total) => ({ tipo, aciertos, total });
const conAvance = () => crearFalso(base({
  alumnos: { profe1: { est1: { nombre: 'Valentina', unido: 1 }, est2: { nombre: 'Bruno', unido: 2 } } },
  clases: { profe1: { c000000001: { inicio: INICIO, zona: 'America/Bogota', tablero: 'a1-mucho-gusto', estudiantes: { est1: true }, hecha: true } } },
  tareasPorProfe: { profe1: { t000000001: true, t000000002: true } },
  tareas: {
    t000000001: { dueno: 'profe1', tablero: 'a2-me-lo-llevo', creada: 5, entregas: {
      est1: Object.assign(entrega(6, 8, 300), { ejercicios: { 0: ej('elige', 4, 4), 1: ej('completa', 2, 4) } }),
      est2: Object.assign(entrega(1, 8, 250), { ejercicios: { 0: ej('elige', 0, 4) } }) } },
    t000000002: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: 6, entregas: {
      est1: Object.assign(entrega(3, 4, 100), { ejercicios: { 0: ej('completa', 1, 2), 1: ej('ordena', 2, 2) } }) } }
  }
}));

test('avance ordena la serie por fecha y no mezcla a otro estudiante', async () => {
  const E = cargarEspacio(conAvance(), PROFE, { window: { CATALOGO } });
  const a = plano(await E.avance('est1'));
  assert.deepEqual(a.serie, [{ fecha: 100, pct: 75, tablero: 'a1-mucho-gusto' }, { fecha: 300, pct: 75, tablero: 'a2-me-lo-llevo' }]);
  assert.deepEqual(a.porTipo, [{ tipo: 'completa', a: 3, b: 6 }, { tipo: 'elige', a: 4, b: 4 }, { tipo: 'ordena', a: 2, b: 2 }], 'lo que más le cuesta, primero');
  assert.deepEqual(plano(await E.avance('est2')).serie.map(x => x.pct), [13]);
});

test('porNivel separa vistos y faltan según el catálogo (en el idioma de lo que ve)', async () => {
  const E = cargarEspacio(conAvance(), PROFE, { window: { CATALOGO } });
  const { porNivel } = plano(await E.avance('est1'));
  assert.deepEqual(porNivel, {
    A1: { vistos: ['a1-mucho-gusto'], faltan: ['a1-un-cafe-por-favor'] },
    A2: { vistos: ['a2-me-lo-llevo'], faltan: ['a2-mesa-para-dos'] }
  });
  const { porNivel: vacio, serie } = plano(await E.avance('est2'));
  assert.deepEqual(Object.keys(vacio), ['A2']);
  assert.equal(serie.length, 1);
});

/* ------------------------------------------------------------ revisión de código */

test('quitarAlumno lo saca de las clases futuras (y borra la que se queda sin nadie); las hechas no cambian', async () => {
  const fb = crearFalso(base({
    alumnos: { profe1: { est1: { nombre: 'V', unido: 1 }, est2: { nombre: 'B', unido: 2 } } },
    clases: { profe1: {
      c000000001: { inicio: 4102444800000, zona: 'UTC', tablero: 'a1-mucho-gusto', estudiantes: { est1: true, est2: true } },
      c000000002: { inicio: 4102444800000, zona: 'UTC', tablero: 'a1-mucho-gusto', estudiantes: { est1: true } },
      c000000003: { inicio: 1000, zona: 'UTC', tablero: 'a1-mucho-gusto', estudiantes: { est1: true }, hecha: true } } },
    clasesDe: { est1: { profe1: { c000000001: true, c000000002: true, c000000003: true } }, est2: { profe1: { c000000001: true } } }
  }));
  await cargarEspacio(fb, PROFE).quitarAlumno('est1');
  assert.deepEqual(fb.leer('clases/profe1/c000000001/estudiantes'), { est2: true });
  assert.equal(fb.leer('clases/profe1/c000000002'), null, 'sin nadie: se borra');
  assert.deepEqual(fb.leer('clases/profe1/c000000003/estudiantes'), { est1: true }, 'el historial se queda');
});

test('dejarProfe borra su índice de clases de ese profe; misTareas no muestra las archivadas', async () => {
  const fb = dosProfes();
  const S = cargarEspacio(fb, EST);
  await S.dejarProfe('profe2');
  assert.equal(fb.leer('clasesDe/est1/profe2'), null);
  const fb2 = dosProfes();
  fb2.arbol.tareas.t000000001.archivada = true;
  assert.deepEqual(plano(await cargarEspacio(fb2, EST).misTareas()).map(t => t.tarea), ['t000000002']);
});

/* ------------------------------------------------------------ Mi cuenta (27-dic-2026) */
const conCuenta = (extra = {}) => base({
  estudiantes: { est1: { nombre: 'Valentina Ríos', creado: 1, profes: { profe1: 'Ana' } } },
  cuentaEn: { est1: { profe1: 'fic1' } },
  alumnos: { profe1: { fic1: { nombre: 'Vale', unido: 1, manual: true, cuenta: 'est1' }, est2: { nombre: 'Bruno', unido: 2 } } },
  tareas: {
    taaaaaaaaa: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: 1, para: 'fic1' },
    tccccccccc: { dueno: 'profe1', tablero: 'a1-mucho-gusto', creada: 1, entregas: { est1: { nombre: 'Vale', fecha: 1, puntaje: { aciertos: 1, total: 2 }, lengua: 'es' }, est2: { nombre: 'Bruno', fecha: 1, puntaje: { aciertos: 1, total: 2 }, lengua: 'es' } } }
  },
  tareasPorProfe: { profe1: { taaaaaaaaa: true, tccccccccc: true } },
  tareasPara: { profe1: { fic1: { taaaaaaaaa: true } } },
  grupos: { profe1: { g000000001: { nombre: 'Martes', estudiantes: { fic1: true, est2: true } } } },
  ...extra
});

test('guardarMiCuenta() limpia los espacios, exige nombre, recorta a 300 y no toca la ficha del profe', async () => {
  const fb = crearFalso(conCuenta()), E = cargarEspacio(fb, EST);
  await E.guardarMiCuenta({ nombre: '  Valentina   Luna ' });
  assert.equal(fb.leer('estudiantes/est1/nombre'), 'Valentina Luna');
  assert.equal(fb.leer('alumnos/profe1/fic1/nombre'), 'Vale');
  await assert.rejects(() => E.guardarMiCuenta({ nombre: '   ' }), /sin-nombre/);
  await E.guardarMiCuenta({ sobre: 'x'.repeat(400) });
  assert.equal(fb.leer('estudiantes/est1/sobre').length, 300);
  await E.guardarMiCuenta({ sobre: ' ' });
  assert.equal(fb.leer('estudiantes/est1/sobre'), null);
});

test('borrarMisDatos() borra lo suyo y limpiarBajas() termina en el panel del profe', async () => {
  const fb = crearFalso(conCuenta());
  assert.equal(await cargarEspacio(fb, EST).borrarMisDatos(), true);
  for (const r of ['estudiantes/est1', 'cuentaEn/est1', 'alumnos/profe1/fic1', 'tareas/taaaaaaaaa', 'tareasPara/profe1/fic1']) assert.equal(fb.leer(r), null, r);
  assert.equal(fb.leer('bajas/profe1/fic1/nombre'), 'Vale');
  assert.equal(await cargarEspacio(fb, EST).borrarMisDatos(), false, 'repetirlo no falla');
  assert.deepEqual(plano(await cargarEspacio(fb, PROFE).limpiarBajas()), ['Vale']);
  assert.equal(fb.leer('bajas'), null);
  assert.deepEqual(Object.keys(fb.leer('tareas/tccccccccc/entregas')), ['est2'], 'la entrega del otro queda');
  assert.deepEqual(Object.keys(fb.leer('grupos/profe1/g000000001/estudiantes')), ['est2']);
});

test('borrarMisDatos() no deja a quien también enseña', async () => {
  const b = conCuenta();
  b.profes.est1 = { nombre: 'Valentina', correo: 'v@x.co', estado: 'aprobado' };
  const fb = crearFalso(b);
  await assert.rejects(() => cargarEspacio(fb, EST).borrarMisDatos(), /es-profe/);
  assert.ok(fb.leer('estudiantes/est1'));
});
