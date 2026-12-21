/**
 * Quinta auditoría · AUD5-24 · una semana simulada de registros contra las reglas reales.
 *
 * Entorno: en memoria, sin Firebase (helpers/rtdb-rules.mjs evalúa database.rules.json del repo).
 * Cada escritura pasa por las reglas con la identidad de quien la hace en la plataforma
 * (profe dueño o estudiante con sesión anónima) y con el reloj de ese momento; solo si las
 * reglas la aceptan se guarda. Al final se compara lo esperado con lo guardado.
 *
 * Volumen: 10 profes, 100 estudiantes, 50 clases, 500 tareas, 500 entregas, 500 escrituras de
 * avance y comentarios del profe en la mitad de las entregas, repartidos en 7 días.
 * Además, cada día se intentan escrituras y lecturas cruzadas que deben ser rechazadas.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { RtdbRulesEvaluator } from './helpers/rtdb-rules.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const rules = RtdbRulesEvaluator.fromRepo(REPO);
const DIA = 86400000;
const INICIO = Date.UTC(2026, 11, 14, 12, 0, 0);
const TABLEROS = ['a1-donde-esta-el-gato', 'a2-me-lo-prestas', 'b1-para-donde-va', 'b2-se-estima-que', 'c1-estaba-perdida', 'c2-diez-dias-en-el-mar'];

/* Generador determinista: la misma semana en cada corrida. */
function azar(semilla) {
  let s = semilla >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const id10 = (pref, n) => pref + n.toString(36).padStart(9, '0');
const enRuta = (obj, ruta) => ruta.split('/').reduce((o, k) => (o == null ? undefined : o[k]), obj);
function poner(obj, ruta, valor) {
  const s = ruta.split('/');
  let o = obj;
  for (let i = 0; i < s.length - 1; i++) o = (o[s[i]] = o[s[i]] && typeof o[s[i]] === 'object' ? o[s[i]] : {});
  if (valor === null) delete o[s.at(-1)]; else o[s.at(-1)] = structuredClone(valor);
}

test('AUD5-24 · semana simulada: lo guardado coincide con lo esperado y nada se cruza', () => {
  const reloj = Date.now;
  const r = azar(20261221);
  let ahora = INICIO;
  Date.now = () => ahora;
  const db = { profes: {}, admins: {} };
  const esperado = {};
  const rechazadasLegitimas = [];
  const cruzadas = { intentos: 0, aceptadas: [] };
  let escrituras = 0;
  const jornadas = [];

  /* Escritura legítima: debe pasar las reglas; se guarda en db y en lo esperado por separado. */
  const escribe = (ruta, valor, quien) => {
    escrituras++;
    const v = rules.canWrite(ruta, valor, quien, db);
    if (!v.allowed) { rechazadasLegitimas.push(ruta + ' · ' + v.reason); return false; }
    poner(db, ruta, valor);
    poner(esperado, ruta, valor);
    return true;
  };
  /* Intento ajeno o con datos falsos: debe ser rechazado; nunca se guarda. */
  const intentaEscribir = (ruta, valor, quien) => {
    cruzadas.intentos++;
    if (rules.canWrite(ruta, valor, quien, db).allowed) cruzadas.aceptadas.push('escritura ' + ruta + ' por ' + (quien && quien.uid));
  };
  const intentaLeer = (ruta, quien) => {
    cruzadas.intentos++;
    if (rules.canRead(ruta, quien, db).allowed) cruzadas.aceptadas.push('lectura ' + ruta + ' por ' + (quien && quien.uid));
  };

  /* Los 10 profes ya están aprobados (el alta del profe la revisa el hilo de perfiles). */
  const profes = Array.from({ length: 10 }, (_, i) => ({ uid: 'profe' + i, isAnonymous: false, provider: 'google.com' }));
  for (const p of profes) db.profes[p.uid] = { nombre: 'Profe ' + p.uid, correo: p.uid + '@prueba.test', estado: 'aprobado' };

  /* 100 estudiantes: 10 por profe; cada uno entrega desde su sesión anónima. */
  const estudiantes = [];
  for (let i = 0; i < 100; i++) {
    estudiantes.push({ m: id10('m', i + 1), profe: profes[i % 10], anon: { uid: 'anon' + i, isAnonymous: true, provider: 'anonymous' }, nombre: 'Estudiante ' + (i + 1) });
  }

  const tareas = [];
  let nClase = 0, nTarea = 0, nEntrega = 0, nAvance = 0, nComentario = 0;
  for (let dia = 0; dia < 7; dia++) {
    ahora = INICIO + dia * DIA;
    const paso = () => { ahora += 1000 + Math.floor(r() * 4000); };

    /* Día 1: cada profe agrega a sus 10 estudiantes. */
    if (dia === 0) for (const e of estudiantes) { paso(); escribe(`alumnos/${e.profe.uid}/${e.m}`, { nombre: e.nombre, unido: ahora, manual: true }, e.profe); }

    /* Clases: 50 en la semana, cada una con un estudiante del profe. */
    const clasesHoy = dia < 6 ? 7 : 50 - nClase;
    for (let k = 0; k < clasesHoy; k++, nClase++) {
      const e = estudiantes[(nClase * 7) % 100];
      paso();
      escribe(`clases/${e.profe.uid}/${id10('c', nClase + 1)}`, { inicio: ahora, zona: 'America/Bogota', tablero: TABLEROS[nClase % 6], estudiantes: { [e.m]: true } }, e.profe);
    }

    /* Tareas: 500 en la semana; tarea + índice del profe + índice del estudiante, en ese orden. */
    const tareasHoy = dia < 6 ? 71 : 500 - nTarea;
    for (let k = 0; k < tareasHoy; k++, nTarea++) {
      const e = estudiantes[nTarea % 100];
      const cod = id10('t', nTarea + 1);
      const tablero = TABLEROS[(nTarea + dia) % 6];
      paso();
      escribe(`tareas/${cod}`, { dueno: e.profe.uid, tablero, creada: ahora, para: e.m }, e.profe);
      escribe(`tareasPorProfe/${e.profe.uid}/${cod}`, true, e.profe);
      escribe(`tareasPara/${e.profe.uid}/${e.m}/${cod}`, true, e.profe);
      tareas.push({ cod, e, tablero, dia });
    }

    /* Entregas: cada estudiante resuelve lo que le llegó antes de hoy (el último día, todo). */
    for (const t of tareas) {
      if (t.entregada || t.dia > dia || (t.dia === dia && dia < 6)) continue;
      const total = 8 + Math.floor(r() * 12);
      const aciertos = Math.floor(r() * (total + 1));
      const entrega = {
        nombre: t.e.nombre, fecha: 0, lengua: ['es', 'en', 'pt'][nEntrega % 3],
        puntaje: { aciertos, total },
        ejercicios: { 0: { tipo: 'mezcla', aciertos: Math.min(aciertos, 10), total: Math.min(total, 10) } }
      };
      if (aciertos < total) entrega.errores = { 0: { p: 'Completa la frase.', escrito: 'yo va', correcto: 'yo voy', dif: 'segundo' } };
      paso();
      entrega.fecha = ahora;
      t.puntaje = entrega.puntaje;
      if (escribe(`tareas/${t.cod}/entregas/${t.e.anon.uid}`, entrega, t.e.anon)) { t.entregada = true; nEntrega++; }

      /* El profe comenta la mitad de las entregas, con rúbrica. */
      if (nEntrega % 2 === 0) {
        paso();
        if (escribe(`tareas/${t.cod}/comentario`, { fecha: ahora, escrito: 'Bien. Revisa la concordancia.', rubrica: { e: { claro: 2, gram: 2, voc: 3 } } }, t.e.profe)) nComentario++;
      }

      /* Avance del tablero de esa tarea a nombre del estudiante (se sobrescribe al volver al mismo tablero). */
      paso();
      if (escribe(`avance/${t.e.profe.uid}/${t.e.m}/${t.tablero}`, { t: ahora, titulo: t.tablero, paso: 1 + (nAvance % 9), de: 10 }, t.e.profe)) nAvance++;
    }

    /* Intentos cruzados del día: otro profe, otro estudiante, sin sesión, datos falsos. */
    for (let k = 0; k < 20; k++) {
      const t = tareas[Math.floor(r() * tareas.length)];
      const otroProfe = profes[(profes.indexOf(t.e.profe) + 1 + Math.floor(r() * 9)) % 10];
      const otroEst = estudiantes[(estudiantes.indexOf(t.e) + 1 + Math.floor(r() * 99)) % 100];
      paso();
      intentaLeer(`alumnos/${t.e.profe.uid}`, otroProfe);
      intentaLeer(`tareas/${t.cod}`, otroProfe);
      intentaLeer(`tareas/${t.cod}`, otroEst.anon);
      intentaLeer(`tareas/${t.cod}/entregas/${t.e.anon.uid}`, otroEst.anon);
      intentaLeer(`avance/${t.e.profe.uid}`, otroProfe);
      intentaLeer(`clases/${t.e.profe.uid}`, otroProfe);
      intentaLeer(`tareasPorProfe/${t.e.profe.uid}`, otroProfe);
      intentaLeer(`tareas/${t.cod}`, null);
      intentaEscribir(`tareas/${t.cod}/entregas/${t.e.anon.uid}`, { nombre: 'Intruso', fecha: ahora, puntaje: { aciertos: 1, total: 1 }, lengua: 'es' }, otroEst.anon);
      intentaEscribir(`tareas/${t.cod}/comentario`, { fecha: ahora, escrito: 'ajeno' }, otroProfe);
      intentaEscribir(`tareas/${t.cod}/comentario`, { fecha: ahora, escrito: 'ajeno' }, t.e.anon);
      intentaEscribir(`alumnos/${t.e.profe.uid}/${t.e.m}`, null, otroProfe);
      intentaEscribir(`avance/${t.e.profe.uid}/${t.e.m}/${t.tablero}`, { t: ahora }, otroProfe);
      intentaEscribir(`tareasPara/${t.e.profe.uid}/${t.e.m}/${t.cod}`, true, otroProfe);
      intentaEscribir(`tareas/${t.cod}`, null, otroProfe);
      intentaEscribir(`tareas/${t.cod}/entregas/${t.e.anon.uid}`, { nombre: t.e.nombre, fecha: ahora - 60000, puntaje: { aciertos: 1, total: 1 }, lengua: 'es' }, t.e.anon);
      intentaEscribir(`tareas/${t.cod}/entregas/${t.e.anon.uid}`, { nombre: t.e.nombre, fecha: ahora, puntaje: { aciertos: 9, total: 3 }, lengua: 'es' }, t.e.anon);
      intentaEscribir(`tareas/${t.cod}/entregas/${t.e.anon.uid}`, { nombre: t.e.nombre, fecha: ahora, puntaje: { aciertos: 1, total: 1 }, lengua: 'es', nota: 5 }, t.e.anon);
    }

    /* Cierre de la jornada: lo guardado es lo esperado, y pendientes/completadas cuadran. */
    for (const raiz of ['alumnos', 'clases', 'tareas', 'tareasPorProfe', 'tareasPara', 'avance']) {
      assert.equal(JSON.stringify(db[raiz]), JSON.stringify(esperado[raiz]), `día ${dia + 1}: difiere ${raiz}`);
    }
    const pendientes = Object.values(db.tareas).filter((t) => !t.entregas).length;
    const completadas = Object.values(db.tareas).filter((t) => t.entregas).length;
    assert.equal(pendientes, tareas.filter((t) => !t.entregada).length, `día ${dia + 1}: pendientes`);
    assert.equal(completadas, nEntrega, `día ${dia + 1}: completadas`);
    jornadas.push({ dia: dia + 1, tareas: nTarea, completadas, pendientes, comentarios: nComentario });
  }
  Date.now = reloj;

  /* 1. Ninguna escritura legítima fue rechazada. */
  assert.deepEqual(rechazadasLegitimas, [], 'escrituras legítimas rechazadas');
  /* 2. Volumen pedido. */
  const cuenta = (o) => Object.keys(o || {}).length;
  const sum = (o, f) => Object.values(o || {}).reduce((a, v) => a + f(v), 0);
  assert.equal(cuenta(db.profes), 10);
  assert.equal(sum(db.alumnos, cuenta), 100);
  assert.equal(sum(db.clases, cuenta), 50);
  assert.equal(cuenta(db.tareas), 500);
  assert.equal(sum(db.tareas, (t) => cuenta(t.entregas)), 500);
  assert.equal(nEntrega, 500);
  assert.equal(nAvance, 500);
  assert.equal(nComentario, 250);
  const avanceDistinto = new Set(tareas.map((t) => t.e.profe.uid + '/' + t.e.m + '/' + t.tablero)).size;
  assert.equal(sum(db.avance, (p) => sum(p, cuenta)), avanceDistinto, 'un registro de avance por estudiante y tablero');
  /* 3. Lo guardado es exactamente lo esperado (comparación completa del árbol). */
  for (const raiz of ['alumnos', 'clases', 'tareas', 'tareasPorProfe', 'tareasPara', 'avance']) {
    assert.equal(JSON.stringify(db[raiz]), JSON.stringify(esperado[raiz]), 'difiere: ' + raiz);
  }
  /* 4. Índices coherentes con los datos: ningún índice apunta a una tarea ajena o inexistente. */
  for (const [p, cods] of Object.entries(db.tareasPorProfe)) for (const c of Object.keys(cods)) assert.equal(db.tareas[c].dueno, p);
  for (const [p, es] of Object.entries(db.tareasPara)) for (const [m, cods] of Object.entries(es)) for (const c of Object.keys(cods)) {
    assert.equal(db.tareas[c].dueno, p); assert.equal(db.tareas[c].para, m); assert.ok(db.alumnos[p][m]);
  }
  /* 5. Cada entrega es solo del estudiante a quien se asignó la tarea, con el puntaje que obtuvo. */
  for (const t of tareas) {
    const ent = enRuta(db, `tareas/${t.cod}/entregas`);
    assert.deepEqual(Object.keys(ent), [t.e.anon.uid]);
    assert.equal(ent[t.e.anon.uid].nombre, t.e.nombre);
    assert.deepEqual(ent[t.e.anon.uid].puntaje, t.puntaje);
  }
  /* 6. Ningún intento cruzado o falso pasó. */
  assert.deepEqual(cruzadas.aceptadas, [], 'intentos ajenos aceptados');
  assert.ok(cruzadas.intentos >= 7 * 20 * 18);
  console.log('AUD5-24 ' + JSON.stringify({ escrituras, entregas: nEntrega, avance: nAvance, avanceDistinto, comentarios: nComentario, clases: nClase, tareas: nTarea, intentosCruzados: cruzadas.intentos, jornadas }));
});
