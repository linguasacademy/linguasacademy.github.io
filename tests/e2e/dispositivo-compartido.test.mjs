/**
 * Auditoría P0-04 · dispositivos compartidos: si entra otra cuenta en el mismo navegador,
 * no hereda el progreso, los borradores ni la caché de la cuenta anterior.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createBrowserEnv, createFirebaseMock } from './helpers/dom-env.mjs';

const personales = { 'la-perfil': '{"uid":"cuentaA"}', 'la-practica': '{"p":{"a1":1}}', 'la-com:k3x9a0b7zq': 'borrador', 'la-nota:est1:dificultades': 'nota privada', 'la-panel': '{}', 'la-clave:a1-en-el-cafe': 'k', 'la-lang': 'pt' };

/* §12.2/§15: grabaciones pendientes, una clave por tarea, en sessionStorage */
const audios = { 'la-practica:audio:abcdefgh12': '{"d":"x"}', 'la-practica:audio:bcdefghi23': '{"d":"y"}' };

function arrancar(uid, cuentaAnterior) {
  const fb = createFirebaseMock({ currentUser: { uid, isAnonymous: false, provider: 'google.com' }, dbData: {} });
  const env = createBrowserEnv({
    url: 'https://linguasacademy.github.io/estudiantes.html', firebaseMock: fb, preloadFirebase: true,
    localStorageData: { ...personales, ...(cuentaAnterior ? { 'la-cuenta': cuentaAnterior } : {}) },
    sessionStorageData: { ...audios }
  });
  env.runFile('assets/fb.js');
  env.runFile('assets/auth.js');
  return env;
}

test('Dispositivo compartido · otra cuenta entra: lo personal de la anterior se borra y el idioma queda', async () => {
  const env = arrancar('cuentaB', 'cuentaA');
  await env.window.LA.usuario();
  for (const k of ['la-perfil', 'la-practica', 'la-com:k3x9a0b7zq', 'la-nota:est1:dificultades', 'la-panel', 'la-clave:a1-en-el-cafe']) assert.equal(env.localStorage.getItem(k), null, `se borra ${k}`);
  for (const k of Object.keys(audios)) assert.equal(env.sessionStorage.getItem(k), null, `se borra la grabación pendiente ${k}`);
  assert.equal(env.localStorage.getItem('la-lang'), 'pt');
  assert.equal(env.localStorage.getItem('la-cuenta'), 'cuentaB');
});

test('Dispositivo compartido · la misma cuenta vuelve: no se borra nada', async () => {
  const env = arrancar('cuentaA', 'cuentaA');
  await env.window.LA.usuario();
  assert.equal(env.localStorage.getItem('la-practica'), personales['la-practica']);
  assert.equal(env.localStorage.getItem('la-com:k3x9a0b7zq'), 'borrador');
  for (const k of Object.keys(audios)) assert.equal(env.sessionStorage.getItem(k), audios[k], `la misma cuenta conserva ${k}`);
});

test('Dispositivo compartido · primera cuenta en el navegador: se apunta sin borrar', async () => {
  const env = arrancar('cuentaA', null);
  await env.window.LA.usuario();
  assert.equal(env.localStorage.getItem('la-cuenta'), 'cuentaA');
  assert.equal(env.localStorage.getItem('la-practica'), personales['la-practica']);
});

test('Dispositivo compartido · cerrar sesión borra las grabaciones pendientes de todas las tareas', async () => {
  const env = arrancar('cuentaA', 'cuentaA');
  await env.window.LA.usuario();
  await env.window.LA.salir();
  for (const k of Object.keys(audios)) assert.equal(env.sessionStorage.getItem(k), null, `al salir se borra ${k}`);
  for (const k of ['la-practica', 'la-nota:est1:dificultades', 'la-cuenta']) assert.equal(env.localStorage.getItem(k), null, `al salir se borra ${k}`);
  assert.equal(env.localStorage.getItem('la-lang'), 'pt');
});
