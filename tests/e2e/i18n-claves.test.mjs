// Auditoría I18N-03: toda clave de la interfaz existe en español, inglés y portugués, y ninguna queda vacía.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createBrowserEnv } from './helpers/dom-env.mjs';

test('I18N · las tres lenguas tienen exactamente las mismas claves, sin textos vacíos', () => {
  const env = createBrowserEnv({ url: 'https://linguasacademy.github.io/index.html' });
  if (typeof env.window.addEventListener !== 'function') env.window.addEventListener = () => {};
  env.runFile('assets/i18n.js');
  const D = env.window.I18N;
  assert.ok(D && D.es && D.en && D.pt, 'i18n.js expone window.I18N con es, en y pt');
  const es = Object.keys(D.es);
  assert.ok(es.length > 500, 'hay diccionario');
  for (const l of ['en', 'pt']) {
    const k = new Set(Object.keys(D[l]));
    const faltan = es.filter(x => !k.has(x));
    const sobran = [...k].filter(x => !(x in D.es));
    assert.deepEqual(faltan, [], `faltan en ${l}`);
    assert.deepEqual(sobran, [], `sobran en ${l} (no existen en es)`);
  }
  /* vacías a propósito: el saludo sin nombre no se muestra */
  const VACIAS_OK = new Set(['cat.saludo']);
  for (const l of ['es', 'en', 'pt']) {
    const vacias = Object.entries(D[l]).filter(([k, v]) => typeof v === 'string' && !v.trim() && !VACIAS_OK.has(k)).map(([k]) => k);
    assert.deepEqual(vacias, [], `textos vacíos en ${l}`);
  }
});
