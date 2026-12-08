// Fase 6 del rediseño: todos los tableros cargan assets/tokens.css del sitio,
// antes que su propio CSS, para que un cambio de color llegue a todos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { createBrowserEnv, createFirebaseMock } from './helpers/dom-env.mjs';

const flush = (ms = 60) => new Promise(r => setTimeout(r, ms));

async function cifrar(plano) {
  const crudo = webcrypto.getRandomValues(new Uint8Array(32));
  const k = await webcrypto.subtle.importKey('raw', crudo, 'AES-GCM', false, ['encrypt']);
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await webcrypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(plano)));
  const bin = new Uint8Array(12 + c.length);
  bin.set(iv); bin.set(c, 12);
  const b64u = Buffer.from(crudo).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return { bin, b64u };
}

test('un tablero abierto carga tokens.css antes que su propio estilo', async () => {
  const tablero = '<!doctype html><html lang="es"><head><title>T</title><style id="propio">body{color:red}</style></head><body><h1>T</h1></body></html>';
  const { bin, b64u } = await cifrar(tablero);
  const fb = createFirebaseMock({
    currentUser: { uid: 'profe1', isAnonymous: false, provider: 'password' },
    dbData: { claves: { 'a1-mucho-gusto': b64u } }
  });
  const env = createBrowserEnv({
    url: 'https://linguasacademy.github.io/a1-mucho-gusto.html',
    firebaseMock: fb,
    preloadFirebase: true,
    fetchHandler: async () => ({ ok: true, async arrayBuffer() { return bin.buffer; } })
  });
  // El DOM de prueba no trae MutationObserver; lo usan los ajustes que abrir.js inyecta.
  env.window.MutationObserver = class { observe() {} disconnect() {} };
  env.runFile('assets/fb.js');
  env.runFile('assets/abrir.js');
  await flush();
  const hijos = env.document.head.children;
  const iTokens = hijos.findIndex(n => n.tagName === 'LINK' && n.getAttribute('rel') === 'stylesheet'
    && (n.getAttribute('href') || '').startsWith('assets/tokens.css'));
  const iPropio = hijos.findIndex(n => n.getAttribute('id') === 'propio');
  assert.ok(iTokens >= 0, 'falta <link rel="stylesheet" href="assets/tokens.css"> en el tablero');
  assert.ok(iPropio >= 0, 'el estilo del tablero debe seguir ahí');
  assert.ok(iTokens < iPropio, 'tokens.css debe ir antes que el CSS del tablero');
});
