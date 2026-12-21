/* Auditoría integral 2 (§12.2, §14.2): assets/practica-audio.js guarda cada grabación pendiente con su tarea y su entrega. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function almacen(tope = Infinity) {
  const m = new Map();
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem(k, v) { if (String(v).length > tope) throw new Error('QuotaExceededError'); m.set(k, String(v)); },
    removeItem: k => { m.delete(k); },
    claves: () => [...m.keys()]
  };
}
function cargar(sessionStorage) {
  const window = { sessionStorage };
  vm.runInNewContext(fs.readFileSync(path.join(REPO, 'assets/practica-audio.js'), 'utf8'), { window, JSON, Date });
  return window.LA_AUDIO;
}
const A = 'abcdefgh12', B = 'bcdefghi23';

test('audio pendiente · la tarea B no sustituye ni borra la grabación de la tarea A', () => {
  const st = almacen(), au = cargar(st);
  assert.equal(au.guardar(A, 'uidA', 'data:audio/webm;base64,AAAA'), true);
  assert.equal(au.guardar(B, 'uidB', 'data:audio/webm;base64,BBBB'), true);
  assert.equal(au.leer(A, 'uidA').d, 'data:audio/webm;base64,AAAA');
  assert.equal(au.leer(B, 'uidB').d, 'data:audio/webm;base64,BBBB');
  au.borrar(B);                                   // se confirmó la entrega del audio de B
  assert.equal(au.leer(B, 'uidB'), null);
  assert.equal(au.leer(A, 'uidA').d, 'data:audio/webm;base64,AAAA', 'la de A sigue pendiente');
  au.borrar(A);
  assert.deepEqual(st.claves(), []);
});

test('audio pendiente · solo se devuelve a su tarea y a su entrega', () => {
  const au = cargar(almacen());
  au.guardar(A, 'uidA', 'data:audio/mp4;base64,AAAA');
  assert.equal(au.leer(B, 'uidA'), null, 'otra tarea no la ve');
  assert.equal(au.leer(A, 'otraCuenta'), null, 'otra entrega (otra cuenta) no la ve');
  assert.ok(au.leer(A), 'sin uid se devuelve la de la tarea');
});

test('audio pendiente · las claves empiezan por «la-practica:» (auth.js las borra al salir o cambiar de cuenta)', () => {
  const st = almacen(), au = cargar(st);
  au.guardar(A, 'uidA', 'x');
  assert.deepEqual(st.claves(), ['la-practica:audio:' + A]);
  const auth = fs.readFileSync(path.join(REPO, 'assets/auth.js'), 'utf8');
  assert.match(auth, /PREFIJOS_PERSONALES = \[[^\]]*'la-practica:'/);
});

test('audio pendiente · sin espacio o sin almacenamiento no rompe: avisa con false y no daña lo guardado', () => {
  const st = almacen(200), au = cargar(st);
  assert.equal(au.guardar(A, 'uidA', 'corta'), true);
  assert.equal(au.guardar(B, 'uidB', 'x'.repeat(500)), false, 'no cabe: queda en memoria de la página');
  assert.equal(au.leer(A, 'uidA').d, 'corta');
  const sin = cargar(undefined);
  assert.equal(sin.guardar(A, 'u', 'x'), false);
  assert.equal(sin.leer(A, 'u'), null);
  sin.borrar(A);
});

test('audio pendiente · el tope es el mismo en el cliente, en tareas.js y en las reglas', () => {
  const au = cargar(almacen());
  assert.equal(au.MAX_MS, 60000);
  const tareas = fs.readFileSync(path.join(REPO, 'assets/tareas.js'), 'utf8');
  const reglas = fs.readFileSync(path.join(REPO, 'database.rules.json'), 'utf8');
  assert.ok(tareas.includes('datos.length > ' + au.MAX_DATOS), 'tareas.js');
  assert.ok(reglas.includes('length <= ' + au.MAX_DATOS), 'database.rules.json');
  const practica = fs.readFileSync(path.join(REPO, 'assets/practica.js'), 'utf8');
  assert.ok(!/la-practica:audio'/.test(practica), 'practica.js ya no usa la clave única');
  assert.ok(fs.readFileSync(path.join(REPO, 'estudiantes.html'), 'utf8').includes('assets/practica-audio.js'), 'estudiantes.html carga el módulo');
});
