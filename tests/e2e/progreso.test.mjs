/**
 * Panel «Mi progreso» del estudiante · cálculos puros de assets/progreso.js (plan 2026-12-08, Tasks 5 y 6).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(REPO, 'assets/progreso.js'), 'utf8'), ctx);
const P = ctx.window.LA_PROGRESO;

const CAT = [
  { archivo: 'a1-uno.html', idioma: 'es', nivel: 'A1', titulo: 'Uno' },
  { archivo: 'a1-dos.html', idioma: 'es', nivel: 'A1', titulo: 'Dos' },
  { archivo: 'a1-tres.html', idioma: 'es', nivel: 'A1', titulo: 'Tres' },
  { archivo: 'a2-cuatro.html', idioma: 'es', nivel: 'A2', titulo: 'Cuatro' },
  { archivo: 'en-a1-one.html', idioma: 'en', nivel: 'A1', titulo: 'One' }
];
const AHORA = 1765200000000;
const clase = (tablero, dias, hecha) => ({ tablero, inicio: AHORA + dias * 86400000, zona: 'America/Bogota', hecha: !!hecha });
const tarea = (tablero, a, b, fecha, extra = {}) => Object.assign({ tarea: 't' + tablero, tablero, creada: fecha - 1000, entregada: b != null },
  b != null ? { aciertos: a, total: b, fecha } : {}, extra);
const plano = o => JSON.parse(JSON.stringify(o));

test('calcular · sin datos: todo en cero, listas vacías y sin siguiente', () => {
  const r = plano(P.calcular({ agenda: [], tareas: [], catalogo: CAT, ahora: AHORA }));
  assert.deepEqual(r.cifras, { clases: 0, temas: 0, tareasHechas: 0, tareasTotal: 0, aciertos: null });
  assert.deepEqual(r.porHacer, []);
  assert.deepEqual(r.hechas, []);
  assert.deepEqual(r.vistosPorNivel, {});
  assert.equal(r.siguiente, null);
  assert.equal(r.proxima, null);
});

test('calcular · 2 clases hechas, una tarea 6/8 y una pendiente', () => {
  const r = plano(P.calcular({
    agenda: [clase('a1-uno', -3, true), clase('a1-dos', -1, true), clase('a2-cuatro', 2, false)],
    tareas: [tarea('a1-uno', 6, 8, AHORA - 5000), tarea('a1-tres', null, null, AHORA - 100)],
    catalogo: CAT, ahora: AHORA
  }));
  assert.deepEqual(r.cifras, { clases: 2, temas: 2, tareasHechas: 1, tareasTotal: 2, aciertos: 75 });
  assert.deepEqual(r.porHacer.map(x => x.tablero), ['a1-tres']);
  assert.deepEqual(r.hechas.map(x => x.tablero), ['a1-uno']);
  assert.deepEqual(r.vistosPorNivel, { A1: { vistos: ['a1-dos', 'a1-uno'], total: 3 } });
  assert.equal(r.siguiente, 'a1-tres');
  assert.equal(r.proxima.tablero, 'a2-cuatro');
});

test('calcular · un tablero fuera del catálogo cuenta como clase pero no rompe los niveles', () => {
  const r = plano(P.calcular({ agenda: [clase('b2-viejo', -2, true), clase('a1-uno', -1, true)], tareas: [], catalogo: CAT, ahora: AHORA }));
  assert.equal(r.cifras.clases, 2);
  assert.equal(r.cifras.temas, 2);
  assert.deepEqual(r.vistosPorNivel, { A1: { vistos: ['a1-uno'], total: 3 } });
});

test('manejas · frases de los tableros vistos; primero las dominadas (tarea con 80 % o más); máximo 12', () => {
  const practica = {
    'a1-uno': { repaso: [{ es: 'Hola, me llamo Ana.' }, { es: 'Soy de Brasil.' }] },
    'a1-dos': { repaso: Array.from({ length: 14 }, (_, i) => ({ es: 'Frase ' + i })) }
  };
  const tareas = [tarea('a1-dos', 9, 10, AHORA)];
  const r = plano(P.manejas(['a1-uno', 'a1-dos'], practica, tareas, CAT));
  assert.equal(r.length, 12);
  assert.equal(r[0].tablero, 'a1-dos');
  assert.equal(r[0].dominada, true);
  assert.ok(r.some(x => x.frase === 'Hola, me llamo Ana.' && x.dominada === false) || r.filter(x => x.dominada).length === 12);
  assert.deepEqual(plano(P.manejas(['a1-tres'], practica, [], CAT)), []);
});

test('mejorar · los 5 errores más recientes y el tipo de ejercicio que más cuesta (< 80 %)', () => {
  const err = n => Array.from({ length: n }, (_, i) => ({ p: 'p' + i, escrito: 'mal' + i, correcto: 'bien' + i }));
  const tareas = [
    tarea('a1-uno', 3, 6, AHORA - 9000, { errores: err(3), ejercicios: [{ tipo: 'completa', aciertos: 1, total: 4 }, { tipo: 'elige', aciertos: 2, total: 2 }] }),
    tarea('a1-dos', 4, 8, AHORA - 1000, { errores: err(4).map(e => ({ ...e, escrito: 'nuevo-' + e.escrito })), ejercicios: [{ tipo: 'completa', aciertos: 1, total: 0 }] })
  ];
  const r = plano(P.mejorar(tareas));
  assert.equal(r.errores.length, 5);
  assert.equal(r.errores[0].tablero, 'a1-dos');
  assert.ok(r.errores[0].escrito.startsWith('nuevo-'));
  assert.deepEqual(r.tipo, { tipo: 'completa', pct: 25 });
  assert.deepEqual(plano(P.mejorar([tarea('a1-uno', 8, 8, AHORA, { ejercicios: [{ tipo: 'elige', aciertos: 8, total: 8 }] })])), { errores: [], tipo: null });
});

test('serie · puntaje de cada tarea entregada, por fecha', () => {
  const r = plano(P.serie([tarea('a1-dos', 4, 8, AHORA), tarea('a1-uno', 6, 8, AHORA - 9000), tarea('a1-tres', null, null, AHORA)]));
  assert.deepEqual(r, [{ fecha: AHORA - 9000, pct: 75, tablero: 'a1-uno' }, { fecha: AHORA, pct: 50, tablero: 'a1-dos' }]);
});

test('calcular · el siguiente tema es del mismo público (adultos o niños) que lo que ya vio', () => {
  const cat = [
    { archivo: 'a1-ninos.html', idioma: 'es', nivel: 'A1', publico: 'ninos' },
    { archivo: 'a1-visto.html', idioma: 'es', nivel: 'A1', publico: 'adultos' },
    { archivo: 'a1-adultos.html', idioma: 'es', nivel: 'A1', publico: 'adultos' }
  ];
  const r = P.calcular({ agenda: [clase('a1-visto', -1, true)], tareas: [], catalogo: cat, ahora: AHORA });
  assert.equal(r.siguiente, 'a1-adultos');
});

test('estados · presentado, practicado, en consolidación y consolidado según la evidencia (sin umbral del 80 %)', () => {
  const vs = ['a1-uno', 'a1-dos', 'a1-tres', 'a2-cuatro', 'en-a1-one'];
  const err = [{ p: 'x', escrito: 'a', correcto: 'b' }];
  const tareas = [
    tarea('a1-dos', 5, 8, AHORA, { errores: err }),                       // practicado: errores sin repasar
    tarea('a1-tres', 8, 8, AHORA, { errores: [] }),                        // en consolidación: sin errores
    tarea('a2-cuatro', 4, 8, AHORA, { errores: err }),                     // consolidado: errores acertados 3 días
    tarea('en-a1-one', 2, 8, AHORA, { errores: err, comentario: { consolida: true, rubrica: { e: { claro: 3, gram: 3 } } } })   // validado por el profe (casilla explícita)
  ];
  const tj = [{ tablero: 'a1-dos', n: 0 }, { tablero: 'a2-cuatro', n: 3 }];
  const e = plano(P.estados(vs, tareas, tj));
  assert.deepEqual(e, { 'a1-uno': 'presentado', 'a1-dos': 'practicado', 'a1-tres': 'consolidacion', 'a2-cuatro': 'consolidado', 'en-a1-one': 'consolidado' });
  assert.equal(P.estados(['a1-dos'], tareas, [{ tablero: 'a1-dos', n: 1 }])['a1-dos'], 'consolidacion', 'un acierto en el repaso');
  assert.equal(P.estados(['en-a1-one'], [tarea('en-a1-one', 2, 8, AHORA, { comentario: { rubrica: { e: { claro: 3, gram: 2 } } } })], [])['en-a1-one'], 'practicado', 'rúbrica sin todo en 3');
  /* AUD-02 (segunda auditoría): 2 de 8 y un solo criterio en «Logrado» NO es consolidado; la rúbrica parcial sigue parcial */
  const err2 = [{ p: 'x', escrito: 'a', correcto: 'b' }];
  assert.equal(P.estados(['en-a1-one'], [tarea('en-a1-one', 2, 8, AHORA, { errores: err2, comentario: { rubrica: { e: { claro: 3 } } } })], [])['en-a1-one'], 'practicado', 'un solo criterio en Logrado no consolida');
  assert.equal(P.estados(['en-a1-one'], [tarea('en-a1-one', 2, 8, AHORA, { errores: err2, comentario: { rubrica: { e: { claro: 3, gram: 3, voc: 3 } } } })], [])['en-a1-one'], 'consolidacion', 'rúbrica completa sin evidencia propia: en consolidación');
  assert.equal(P.estados(['en-a1-one'], [tarea('en-a1-one', 2, 8, AHORA, { errores: err2, comentario: { rubrica: { e: { claro: 3, gram: 3, voc: 3 } } } })], [{ tablero: 'en-a1-one', n: 1 }])['en-a1-one'], 'consolidado', 'rúbrica completa + acierto en el repaso');
  assert.equal(P.estados(['en-a1-one'], [tarea('en-a1-one', 8, 8, AHORA, { errores: [], comentario: { rubrica: { e: { claro: 3, gram: 3, voc: 3 }, o: { fluidez: 3 } } } })], [])['en-a1-one'], 'consolidacion', 'oral parcial impide consolidar');
  /* rúbrica de la misión: completa y en «Logrado» cuenta como la anterior; con un criterio sin valorar sigue siendo parcial */
  assert.equal(P.estados(['en-a1-one'], [tarea('en-a1-one', 8, 8, AHORA, { errores: [], comentario: { rubrica: { m: { enc: 3, her: 3, ent: 3, imp: 3 } } } })], [])['en-a1-one'], 'consolidado', 'misión completa en Logrado + tarea sin errores');
  assert.equal(P.estados(['en-a1-one'], [tarea('en-a1-one', 2, 8, AHORA, { errores: err2, comentario: { rubrica: { m: { enc: 3, her: 3, ent: 3 } } } })], [])['en-a1-one'], 'practicado', 'misión con un criterio sin valorar: parcial');
  const CATH = CAT.map(c => Object.assign({}, c, { habilidad: c.nivel === 'A2' ? 'expresion-oral' : 'interaccion-oral' }));
  const d = plano(P.destrezas(e, CATH));
  assert.deepEqual(d['expresion-oral'], { temas: 1, presentado: 0, practicado: 0, consolidacion: 0, consolidado: 1 });
  assert.equal(d['interaccion-oral'].temas, 4);
  assert.equal(P.manejas(['a1-tres'], { 'a1-tres': { repaso: ['Hola.'] } }, tareas, CAT, e)[0].dominada, true);
});

test('ruta · tableros del nivel en orden pedagógico (presente antes que los pasados), con dónde va y cuál sigue', () => {
  const cat = [
    { archivo: 'a2-en-el-medico.html', idioma: 'es', nivel: 'A2', publico: 'adultos' },
    { archivo: 'a2-los-juegos-de-antes.html', idioma: 'es', nivel: 'A2', publico: 'adultos' },
    { archivo: 'a2-este-bus-me-sirve.html', idioma: 'es', nivel: 'A2', publico: 'adultos' },
    { archivo: 'a2-nuevo-sin-codigo.html', idioma: 'es', nivel: 'A2', publico: 'adultos' },
    { archivo: 'a1-en-el-cafe.html', idioma: 'es', nivel: 'A1', publico: 'adultos' }
  ];
  const r = plano(P.ruta({ catalogo: cat, nivel: 'A2', idioma: 'es', publico: 'adultos', est: { 'a2-en-el-medico': 'consolidado' }, enCurso: ['a2-este-bus-me-sirve'] }));
  assert.deepEqual(r.map(x => x.tablero), ['a2-en-el-medico', 'a2-este-bus-me-sirve', 'a2-los-juegos-de-antes', 'a2-nuevo-sin-codigo']);
  assert.deepEqual(r.map(x => x.estado), ['consolidado', 'encurso', 'siguiente', 'pendiente']);
  assert.equal(r[2].herramienta, 'G14');
});

test('ruta · «siguiente» respeta los prerrequisitos y todo tablero publicado tiene su lugar en ORDEN', () => {
  const cat = ['b2-fue-de-chiripa', 'b2-redes-a-debate', 'b2-la-resena'].map(n => ({ archivo: n + '.html', idioma: 'es', nivel: 'B2', publico: 'adultos' }));
  const r = plano(P.ruta({ catalogo: cat, nivel: 'B2', idioma: 'es', publico: 'adultos', est: { 'b2-la-resena': 'presentado' } }));
  assert.deepEqual(r.map(x => x.tablero), ['b2-redes-a-debate', 'b2-la-resena', 'b2-fue-de-chiripa']);
  assert.deepEqual(r.map(x => x.estado), ['siguiente', 'presentado', 'pendiente']);
  assert.deepEqual(r[2].requiere, []);
  const r2 = plano(P.ruta({ catalogo: cat, nivel: 'B2', idioma: 'es', publico: 'adultos', est: {} }));
  assert.deepEqual(r2[1].requiere, ['b2-redes-a-debate']);
  Object.keys(P.PRERREQ).forEach(n => P.PRERREQ[n].forEach(r => assert.ok(P.ORDEN.indexOf(r) < P.ORDEN.indexOf(n), r + ' antes que ' + n)));
  Object.keys(P.HERRAMIENTA).forEach(n => assert.ok(P.ORDEN.indexOf(n) >= 0, n + ' en ORDEN'));
});

/* ===== recomendar · el tablero que le conviene según su desempeño (22-dic-2026) ===== */
const CATR = ['a2-en-el-medico', 'a2-me-encanta-esa-cancion', 'a2-este-bus-me-sirve', 'a2-me-lo-prestas', 'b1-asi-se-prepara', 'b1-para-donde-va']
  .map(n => ({ archivo: n + '.html', idioma: 'es', nivel: n.slice(0, 2).toUpperCase(), publico: 'adultos', titulo: n }));
const DIA = 86400000;
const visto = (tablero, dias) => ({ tablero, t: AHORA + dias * DIA, completo: true });
const rec = o => plano(P.recomendar(Object.assign({ catalogo: CATR, idioma: 'es', publico: 'adultos', nivel: 'A2', vistos: [], tareas: [] }, o)));

test('recomendar · estudiante nuevo: el primero de la ruta de su nivel, y dice que no hay datos', () => {
  const r = rec({});
  assert.equal(r.tablero, 'a2-en-el-medico');
  assert.equal(r.motivo, 'ruta');
  assert.equal(r.tono, 'nuevo');
  assert.equal(r.n, 0);
});

test('recomendar · con menos de 3 tareas sigue la ruta y avisa que hay pocos datos (aunque el puntaje sea alto)', () => {
  const r = rec({ vistos: [visto('a2-en-el-medico', -5)], tareas: [tarea('a2-en-el-medico', 10, 10, AHORA - 4 * DIA)] });
  assert.equal(r.tablero, 'a2-me-encanta-esa-cancion');
  assert.equal(r.motivo, 'ruta');
  assert.equal(r.tono, 'pocos');
  assert.equal(r.n, 1);
});

test('recomendar · tarea reciente por debajo del 60 % y sin evidencia posterior: retomar ese tablero antes de avanzar', () => {
  const r = rec({ vistos: [visto('a2-me-encanta-esa-cancion', -3), visto('a2-en-el-medico', -9)],
    tareas: [tarea('a2-en-el-medico', 9, 10, AHORA - 8 * DIA), tarea('a2-me-encanta-esa-cancion', 4, 10, AHORA - 2 * DIA, { errores: [{ escrito: 'me gusta', correcto: 'me gustan' }] })] });
  assert.equal(r.tablero, 'a2-me-encanta-esa-cancion');
  assert.equal(r.motivo, 'retomar');
  assert.equal(r.p, 40);
});

test('recomendar · si ya volvió a trabajar ese tablero después de la tarea, o ya acertó en el repaso, no se insiste', () => {
  const tareas = [tarea('a2-en-el-medico', 4, 10, AHORA - 6 * DIA, { errores: [{ escrito: 'a', correcto: 'b' }] })];
  const otraVez = rec({ vistos: [visto('a2-en-el-medico', -1)], tareas });
  assert.equal(otraVez.tablero, 'a2-me-encanta-esa-cancion');
  const repaso = rec({ vistos: [visto('a2-en-el-medico', -9)], tareas, tarjetas: [{ tablero: 'a2-en-el-medico', n: 1 }] });
  assert.equal(repaso.tablero, 'a2-me-encanta-esa-cancion');
});

test('recomendar · la rúbrica del profe con un criterio en «todavía no» también pide retomar', () => {
  const r = rec({ vistos: [visto('a2-en-el-medico', -9)],
    tareas: [tarea('a2-en-el-medico', 8, 10, AHORA - 2 * DIA, { errores: [{ escrito: 'a', correcto: 'b' }], comentario: { rubrica: { o: { fluidez: 1, gram: 2, pron: 3 } } } })] });
  assert.equal(r.tablero, 'a2-en-el-medico');
  assert.equal(r.motivo, 'retomarRub');
});

test('recomendar · para reforzar prefiere otro tablero sin ver con la misma herramienta (otro tema)', () => {
  P.HERRAMIENTA['a2-otro-tema'] = P.HERRAMIENTA['a2-en-el-medico'];
  const cat = CATR.concat([{ archivo: 'a2-otro-tema.html', idioma: 'es', nivel: 'A2', publico: 'adultos', titulo: 'Otro' }]);
  const r = rec({ catalogo: cat, vistos: [visto('a2-en-el-medico', -9)], tareas: [tarea('a2-en-el-medico', 3, 10, AHORA - 2 * DIA, { errores: [{ escrito: 'a', correcto: 'b' }] })] });
  delete P.HERRAMIENTA['a2-otro-tema'];
  assert.equal(r.tablero, 'a2-otro-tema');
  assert.equal(r.motivo, 'otroTema');
  assert.equal(r.de, 'a2-en-el-medico');
});

test('recomendar · sube de nivel con 3 tareas recientes en 80 % o más y la mitad de la ruta vista; si falta ruta, sigue en su nivel', () => {
  const ts = ['a2-en-el-medico', 'a2-me-encanta-esa-cancion', 'a2-este-bus-me-sirve'].map((n, i) => tarea(n, 9, 10, AHORA - (9 - i) * DIA));
  const sube = rec({ vistos: [visto('a2-este-bus-me-sirve', -7), visto('a2-me-encanta-esa-cancion', -8), visto('a2-en-el-medico', -10)], tareas: ts });
  assert.equal(sube.tablero, 'b1-asi-se-prepara');
  assert.equal(sube.motivo, 'subir');
  assert.equal(sube.p, 90);
  const cat = CATR.concat(['a2-has-acampado', 'a2-el-dia-del-trasteo', 'a2-los-juegos-de-antes', 'a2-se-fue-la-luz']
    .map(n => ({ archivo: n + '.html', idioma: 'es', nivel: 'A2', publico: 'adultos', titulo: n })));
  const sigue = rec({ catalogo: cat, vistos: [visto('a2-este-bus-me-sirve', -7), visto('a2-me-encanta-esa-cancion', -8), visto('a2-en-el-medico', -10)], tareas: ts });
  assert.equal(sigue.tablero, 'a2-me-lo-prestas');
  assert.equal(sigue.motivo, 'ruta');
  assert.equal(sigue.tono, 'bien');
});

test('recomendar · con las últimas tareas por debajo del 60 % no sube y lo dice; cuenta lo reciente, no el promedio histórico', () => {
  const vs = [visto('a2-este-bus-me-sirve', -1), visto('a2-me-encanta-esa-cancion', -1), visto('a2-en-el-medico', -1)];
  const ts = [tarea('a2-en-el-medico', 5, 10, AHORA - 9 * DIA), tarea('a2-me-encanta-esa-cancion', 5, 10, AHORA - 8 * DIA), tarea('a2-este-bus-me-sirve', 5, 10, AHORA - 7 * DIA)];
  const r = rec({ vistos: vs, tareas: ts });
  assert.equal(r.tablero, 'a2-me-lo-prestas');
  assert.equal(r.tono, 'flojo');
  const viejas = [tarea('a2-x', 0, 30, AHORA - 90 * DIA)].concat(ts.map(t => Object.assign({}, t, { aciertos: 9 })));
  assert.equal(rec({ vistos: vs, tareas: viejas }).p, 90);
});

test('recomendar · sin tableros libres en su nivel pasa al siguiente; sin ninguno, lo dice', () => {
  const vs = CATR.filter(c => c.nivel === 'A2').map(c => visto(c.archivo.replace('.html', ''), -3));
  const r = rec({ vistos: vs });
  assert.equal(r.tablero, 'b1-asi-se-prepara');
  assert.equal(r.motivo, 'subirFin');
  const nada = rec({ vistos: CATR.map(c => visto(c.archivo.replace('.html', ''), -3)) });
  assert.equal(nada.tablero, null);
  assert.equal(nada.motivo, 'nada');
});

test('recomendar · nunca sugiere otro idioma, otro público ni una clase de prueba', () => {
  const cat = [{ archivo: 'en-a2-x.html', idioma: 'en', nivel: 'A2', titulo: 'x' }, { archivo: 'a2-ninos.html', idioma: 'es', nivel: 'A2', publico: 'ninos', titulo: 'n' },
    { archivo: 'a2-prueba.html', idioma: 'es', nivel: 'A2', publico: 'adultos', prueba: true, titulo: 'p' }].concat(CATR);
  assert.equal(rec({ catalogo: cat }).tablero, 'a2-en-el-medico');
});
