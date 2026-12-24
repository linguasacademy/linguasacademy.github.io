/**
 * Auditoría P0-03 / SEG-01 · matriz de permisos por rol (emulador helpers/rtdb-rules.mjs).
 * Roles: profe dueño aprobado, otro profe aprobado, profe al que se le retiró el acceso
 * (rechazado), administración, estudiante con cuenta unida, estudiante anónimo y sin sesión.
 * Regla de fondo: nadie consulta ni modifica datos de estudiantes, profes o salas ajenas, y un
 * profe sin acceso aprobado deja de leer los datos de sus estudiantes (puede seguir borrándolos).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import { RtdbRulesEvaluator } from './helpers/rtdb-rules.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const rules = RtdbRulesEvaluator.fromRepo(REPO);
const AHORA = 1763460000000;
const reloj = Date.now;
test.beforeEach(() => { Date.now = () => AHORA; });
test.afterEach(() => { Date.now = reloj; });

const DUENO = { uid: 'profe1', isAnonymous: false, provider: 'google.com' };
const OTRO = { uid: 'profe2', isAnonymous: false, provider: 'google.com' };
const RETIRADO = { uid: 'profe9', isAnonymous: false, provider: 'google.com' };
const ADMIN = { uid: 'admin1', isAnonymous: false, provider: 'google.com' };
const CUENTA = { uid: 'g_est', isAnonymous: false, provider: 'google.com' };
const ANON = { uid: 'anon1', isAnonymous: true, provider: 'anonymous' };
const NADIE = null;
const COD = 'k3x9a0b7zq', COD9 = 'r3t1r4d0zz', SALA = 'abcde23456', SALA9 = 'zzzzz23456';
const AUDIO = { d: 'data:audio/webm;base64,AAAA', fecha: AHORA - 10 };

const db = () => ({
  admins: { admin1: true },
  profes: {
    profe1: { nombre: 'Ana', correo: 'a@x.co', estado: 'aprobado' },
    profe2: { nombre: 'Bea', correo: 'b@x.co', estado: 'aprobado' },
    profe9: { nombre: 'Rita', correo: 'r@x.co', estado: 'rechazado' }
  },
  alumnos: {
    profe1: { m000000001: { nombre: 'Valentina', unido: AHORA - 9, manual: true, cuenta: 'g_est' } },
    profe9: { m000000009: { nombre: 'Leo', unido: AHORA - 9, manual: true } }
  },
  cuentaEn: { g_est: { profe1: 'm000000001' } },
  tareas: {
    [COD]: { dueno: 'profe1', tablero: 'a1-en-el-cafe', creada: AHORA - 9, para: 'm000000001', entregas: { anon1: { nombre: 'Valentina', fecha: AHORA - 5, puntaje: { aciertos: 1, total: 2 }, lengua: 'es' } } },
    [COD9]: { dueno: 'profe9', tablero: 'a1-en-el-cafe', creada: AHORA - 9, para: 'm000000009' }
  },
  tareasPorProfe: { profe1: { [COD]: true }, profe9: { [COD9]: true } },
  audios: { [COD]: { anon1: AUDIO }, [COD9]: { anon2: AUDIO } },
  notas: { profe1: { m000000001: 'nota privada' }, profe9: { m000000009: 'nota' } },
  grupos: { profe9: { g000000001: { nombre: 'Martes' } } },
  clases: { profe9: { c000000001: { inicio: 1, zona: 'America/Bogota', tablero: 'x', estudiantes: { m000000009: true } } } },
  salas: { [SALA]: { dueno: 'profe1' }, [SALA9]: { dueno: 'profe9' } }
});

const lee = (ruta, quien) => rules.canRead(ruta, quien, db()).allowed;
const escribe = (ruta, valor, quien) => rules.canWrite(ruta, valor, quien, db()).allowed;

test('Permisos · datos de estudiantes: solo su profe aprobado y su propia cuenta', () => {
  assert.equal(lee('alumnos/profe1', DUENO), true, 'el profe ve su lista');
  assert.equal(lee('alumnos/profe1/m000000001', CUENTA), true, 'la cuenta unida ve su ficha');
  for (const [quien, nombre] of [[OTRO, 'otro profe'], [ADMIN, 'administración'], [ANON, 'anónimo'], [NADIE, 'sin sesión']]) {
    assert.equal(lee('alumnos/profe1', quien), false, `${nombre} no lista estudiantes ajenos`);
    assert.equal(lee('alumnos/profe1/m000000001', quien), false, `${nombre} no lee una ficha ajena`);
    assert.equal(lee('notas/profe1', quien), false, `${nombre} no lee notas privadas`);
  }
  assert.equal(lee('notas/profe1', CUENTA), false, 'el estudiante no lee las notas privadas de su profe');
  assert.equal(escribe('alumnos/profe1/m000000001/nombre', 'X', OTRO), false, 'otro profe no edita');
  assert.equal(escribe('alumnos/profe1/m000000001', null, OTRO), false, 'ni borra');
});

test('Permisos · tareas, entregas y grabaciones: solo el dueño aprobado y el estudiante destinatario', () => {
  assert.equal(lee(`tareas/${COD}`, DUENO), true);
  assert.equal(lee(`tareas/${COD}`, CUENTA), true, 'la cuenta del destinatario ve su tarea');
  assert.equal(lee(`audios/${COD}`, DUENO), true);
  assert.equal(lee(`audios/${COD}/anon1`, ANON), true, 'cada quien su grabación');
  for (const [quien, nombre] of [[OTRO, 'otro profe'], [ADMIN, 'administración'], [NADIE, 'sin sesión']]) {
    assert.equal(lee(`tareas/${COD}`, quien), false, `${nombre} no lee la tarea`);
    assert.equal(lee(`audios/${COD}`, quien), false, `${nombre} no oye las grabaciones`);
    assert.equal(lee('tareasPorProfe/profe1', quien), false, `${nombre} no ve el índice`);
  }
  assert.equal(lee(`audios/${COD}/anon1`, CUENTA), false, 'una grabación ajena no se oye');
  assert.equal(escribe(`tareas/${COD}/comentario`, { escrito: 'x', fecha: AHORA }, OTRO), false, 'otro profe no corrige');
});

test('Permisos · profe con el acceso retirado: deja de leer y publicar, pero puede borrar', () => {
  assert.equal(lee('alumnos/profe9', RETIRADO), false, 'no lista estudiantes');
  assert.equal(lee('alumnos/profe9/m000000009', RETIRADO), false, 'no lee fichas');
  assert.equal(lee(`tareas/${COD9}`, RETIRADO), false, 'no lee tareas');
  assert.equal(lee(`audios/${COD9}`, RETIRADO), false, 'no oye grabaciones');
  assert.equal(lee('tareasPorProfe/profe9', RETIRADO), false);
  assert.equal(lee('notas/profe9', RETIRADO), false);
  assert.equal(lee('grupos/profe9', RETIRADO), false);
  assert.equal(lee('clases/profe9', RETIRADO), false);
  assert.equal(escribe('alumnos/profe9/m000000009/nombre', 'Otro', RETIRADO), false, 'no edita fichas');
  assert.equal(escribe('notas/profe9/m000000009', 'nueva', RETIRADO), false, 'no escribe notas');
  assert.equal(escribe(`tareas/${COD9}/comentario`, { escrito: 'x', fecha: AHORA }, RETIRADO), false, 'no corrige');
  assert.equal(escribe(`salas/${SALA9}/clave`, 'x'.repeat(44), RETIRADO), false, 'no comparte claves en su sala');
  assert.equal(escribe(`salas/${SALA9}/d/a`, { j: '{}', t: 1 }, RETIRADO), false, 'no publica en su sala');
  /* sus datos sí los puede borrar (derecho de supresión) */
  assert.equal(escribe('alumnos/profe9/m000000009', null, RETIRADO), true, 'borra una ficha');
  assert.equal(escribe(`tareas/${COD9}`, null, RETIRADO), true, 'borra una tarea');
  assert.equal(escribe(`audios/${COD9}`, null, RETIRADO), true, 'borra sus grabaciones');
  assert.equal(escribe('notas/profe9/m000000009', null, RETIRADO), true, 'borra sus notas');
  assert.equal(escribe(`salas/${SALA9}/clave`, null, RETIRADO), true, 'retira la clave de su sala');
  assert.equal(rules.canRead('claves/a1-en-el-cafe', RETIRADO, { ...db(), claves: { 'a1-en-el-cafe': 'x'.repeat(44) } }).allowed, false, 'no abre tableros');
});

test('Permisos · salas en vivo: solo el dueño aprobado publica; nadie toma una sala ajena', () => {
  assert.equal(escribe(`salas/${SALA}/clave`, 'x'.repeat(44), DUENO), true);
  assert.equal(escribe(`salas/${SALA}/d/a`, { j: '{}', t: 1 }, DUENO), true);
  for (const [quien, nombre] of [[OTRO, 'otro profe'], [ANON, 'estudiante'], [ADMIN, 'administración']]) {
    assert.equal(escribe(`salas/${SALA}/clave`, 'x'.repeat(44), quien), false, `${nombre} no publica la clave`);
    assert.equal(escribe(`salas/${SALA}/d/a`, { j: '{}', t: 1 }, quien), false, `${nombre} no cambia el tablero`);
    assert.equal(escribe(`salas/${SALA}/dueno`, quien && quien.uid, quien), false, `${nombre} no se adueña`);
    assert.equal(escribe(`salas/${SALA}/cerrada`, true, quien), false, `${nombre} no la cierra`);
  }
  assert.equal(escribe(`salas/${SALA}/pres/anon1`, { j: '{}', t: 1 }, ANON), true, 'el estudiante marca su presencia');
  assert.equal(escribe(`salas/${SALA}/pres/otro`, { j: '{}', t: 1 }, ANON), false, 'pero no la de otro');
  assert.equal(lee(`salas/${SALA}/clave`, NADIE), false, 'sin sesión no hay clave');
});

test('Permisos · cuentas de profes y administración', () => {
  assert.equal(lee('profes', OTRO), false, 'un profe no lista a los demás');
  assert.equal(lee('profes', ADMIN), true, 'la administración sí');
  assert.equal(lee('profes/profe1', OTRO), false, 'ni lee la ficha de otro');
  assert.equal(escribe('profes/profe9/estado', 'aprobado', RETIRADO), false, 'nadie se aprueba a sí mismo');
  assert.equal(escribe('profes/profe9/estado', 'aprobado', ADMIN), true, 'la administración aprueba');
  assert.equal(escribe('admins/profe1', true, DUENO), false, 'nadie se hace administrador');
});

test('Rúbrica (PED-08) · el profe dueño guarda criterios conocidos con nivel 1–3; nada más entra', () => {
  const com = r => ({ escrito: 'Bien', fecha: AHORA, rubrica: r });
  assert.equal(escribe(`tareas/${COD}/comentario`, com({ e: { claro: 3, gram: 2, voc: 1 }, o: { fluidez: 2, gram: 3, pron: 1 } }), DUENO), true, 'rúbrica completa');
  assert.equal(escribe(`tareas/${COD}/comentario`, { fecha: AHORA, rubrica: { o: { pron: 2 } } }, DUENO), true, 'solo rúbrica, sin texto');
  assert.equal(escribe(`tareas/${COD}/comentario`, { fecha: AHORA, consolida: true }, DUENO), true, 'validación explícita del profe (AUD-02)');
  assert.equal(escribe(`tareas/${COD}/comentario`, { fecha: AHORA, consolida: 'si' }, DUENO), false, 'consolida solo true');
  assert.equal(escribe(`tareas/${COD}/comentario`, { fecha: AHORA, consolida: true }, OTRO), false, 'otro profe no valida');
  assert.equal(escribe(`tareas/${COD}/comentario`, com({ e: { claro: 4 } }), DUENO), false, 'nivel fuera de 1–3');
  assert.equal(escribe(`tareas/${COD}/comentario`, com({ e: { claro: '3' } }), DUENO), false, 'nivel en texto');
  assert.equal(escribe(`tareas/${COD}/comentario`, com({ e: { pron: 2 } }), DUENO), false, 'criterio de otra destreza');
  assert.equal(escribe(`tareas/${COD}/comentario`, com({ x: { claro: 2 } }), DUENO), false, 'destreza inventada');
  assert.equal(escribe(`tareas/${COD}/comentario`, com({ e: { claro: 2 } }), OTRO), false, 'otro profe no califica');
  assert.equal(escribe(`tareas/${COD}/comentario`, com({ e: { claro: 2 } }), CUENTA), false, 'el estudiante no se califica');
  /* rúbrica de la misión (24-dic-2026): cuatro criterios, hasta dos frases marcadas y un próximo paso */
  const mis = { fecha: AHORA, rubrica: { m: { enc: 3, her: 2, ent: 3, imp: 1 } }, frases: { 0: 'Ayer llamo al hotel.' }, paso: 'a' };
  assert.equal(escribe(`tareas/${COD}/comentario`, mis, DUENO), true, 'rúbrica de la misión con frase y paso');
  assert.equal(escribe(`tareas/${COD}/comentario`, { fecha: AHORA, rubrica: { m: { enc: 3 } }, paso: 'c' }, DUENO), true, 'un solo criterio');
  assert.equal(escribe(`tareas/${COD}/comentario`, { ...mis, rubrica: { m: { enc: 4 } } }, DUENO), false, 'nivel fuera de 1–3 en la misión');
  assert.equal(escribe(`tareas/${COD}/comentario`, { ...mis, rubrica: { m: { claro: 2 } } }, DUENO), false, 'criterio que no es de la misión');
  assert.equal(escribe(`tareas/${COD}/comentario`, { ...mis, paso: 'z' }, DUENO), false, 'paso inventado');
  assert.equal(escribe(`tareas/${COD}/comentario`, { ...mis, frases: { 0: 'a', 1: 'b', 2: 'c' } }, DUENO), false, 'más de dos frases');
  assert.equal(escribe(`tareas/${COD}/comentario`, { ...mis, frases: { 0: 'x'.repeat(401) } }, DUENO), false, 'frase demasiado larga');
  assert.equal(escribe(`tareas/${COD}/comentario`, { ...mis, frases: { 0: 7 } }, DUENO), false, 'frase que no es texto');
  assert.equal(escribe(`tareas/${COD}/comentario`, mis, CUENTA), false, 'el estudiante no se pone la rúbrica');
});

/* Auditoría 2 (sección 8): barrido. En CADA rama de la base que cuelga del uid de un profe, otro profe aprobado,
   un estudiante anónimo y alguien sin sesión no leen ni escriben lo del profe1. Una rama nueva entra sola en el barrido. */
test('Permisos · barrido: ninguna rama por profe se deja leer ni escribir por otro profe, un anónimo o nadie', () => {
  const todas = JSON.parse(fs.readFileSync(path.join(REPO, 'database.rules.json'), 'utf8')).rules;
  const porProfe = Object.keys(todas).filter(k => {
    const hijo = Object.keys(todas[k] || {}).find(x => x.startsWith('$'));
    return ['$p', '$uid'].includes(hijo) && !['admins', 'profes', 'prueba'].includes(k);
  });
  assert.ok(porProfe.length >= 12, 'ramas por profe: ' + porProfe.join(', '));
  const base = db();
  for (const k of porProfe) base[k] = Object.assign({}, base[k], { profe1: base[k] && base[k].profe1 ? base[k].profe1 : { x0000000001: 'dato' } });
  for (const k of porProfe) {
    for (const [quien, nombre] of [[OTRO, 'otro profe'], [ANON, 'anónimo'], [NADIE, 'sin sesión']]) {
      assert.equal(rules.canRead(k + '/profe1', quien, base).allowed, false, `${nombre} lee ${k}/profe1`);
      assert.equal(rules.canWrite(k + '/profe1/x0000000002', 'intruso', quien, base).allowed, false, `${nombre} escribe en ${k}/profe1`);
      assert.equal(rules.canWrite(k + '/profe1', null, quien, base).allowed, false, `${nombre} borra ${k}/profe1`);
    }
  }
});
