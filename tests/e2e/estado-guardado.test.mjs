/* Sexta auditoría (9.5): assets/estado-guardado.js da los mismos estados a todo guardado en Firebase. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const REPO = path.resolve(import.meta.dirname, '..', '..');

function entorno(enLinea = true) {
  const relojes = [];
  const nodo = (tag) => ({ tag, hijos: [], attrs: {}, dataset: {}, oyentes: {}, _t: '',
    setAttribute(k, v) { this.attrs[k] = v; }, appendChild(n) { this.hijos.push(n); },
    addEventListener(t, f) { this.oyentes[t] = f; },
    set textContent(v) { this._t = v; this.hijos = []; }, get textContent() { return this._t + this.hijos.map((h) => h.textContent || h.data || '').join(''); } });
  const W = { navigator: { onLine: enLinea }, console: { warn() {} },
    document: { documentElement: { lang: 'es' }, createElement: nodo, createTextNode: (d) => ({ data: d }) },
    setTimeout: (f, ms) => { relojes.push({ f, ms }); return relojes.length; }, clearTimeout: (i) => { if (relojes[i - 1]) relojes[i - 1].f = null; } };
  vm.runInNewContext(fs.readFileSync(path.join(REPO, 'assets/estado-guardado.js'), 'utf8'), { window: W, Promise, Date, Object });
  const tic = () => relojes.splice(0).forEach((r) => r.f && r.f());
  return { W, el: nodo('p'), tic };
}

test('guardado: Guardando… → Guardado a las HH:MM, con role=status', async () => {
  const { W, el } = entorno();
  const est = W.LA_estadoGuardado(el);
  const p = est.guardar(() => Promise.resolve());
  assert.equal(el.dataset.estado, 'va');
  assert.equal(el.textContent, 'Guardando…');
  assert.equal(el.attrs.role, 'status');
  assert.equal(el.attrs['aria-live'], 'polite');
  assert.equal(await p, true);
  assert.equal(el.dataset.estado, 'ok');
  assert.match(el.textContent, /^Guardado a las /);
});

test('error: No se pudo guardar + Reintentar, que vuelve a intentar la misma escritura', async () => {
  const { W, el } = entorno();
  const est = W.LA_estadoGuardado(el);
  let veces = 0;
  const ok = await est.guardar(() => { veces++; return veces === 1 ? Promise.reject(new Error('x')) : Promise.resolve(); });
  assert.equal(ok, false);
  assert.equal(el.dataset.estado, 'mal');
  assert.match(el.textContent, /No se pudo guardar Reintentar/);
  const btn = el.hijos.find((h) => h.tag === 'button');
  btn.oyentes.click();
  await new Promise((r) => setImmediate(r));
  assert.equal(veces, 2);
  assert.equal(el.dataset.estado, 'ok');
});

test('sin red o lento: Pendiente de conexión (no es error) y luego Guardado', async () => {
  const { W, el, tic } = entorno(false);
  const est = W.LA_estadoGuardado(el);
  let soltar; const p = est.guardar(() => new Promise((r) => { soltar = r; }));
  tic();
  assert.equal(el.dataset.estado, 'cola');
  assert.match(el.textContent, /^Pendiente de conexión/);
  soltar(); await p;
  assert.equal(el.dataset.estado, 'ok');
});

test('respuesta tardía: no pisa el estado de una escritura más nueva', async () => {
  const { W, el } = entorno();
  const est = W.LA_estadoGuardado(el);
  let fallarVieja; const vieja = est.guardar(() => new Promise((_, no) => { fallarVieja = no; }));
  await est.guardar(() => Promise.resolve());
  fallarVieja(new Error('tarde')); await vieja;
  assert.equal(el.dataset.estado, 'ok');
  est.sinCambios();
  assert.equal(el.textContent, 'Sin cambios');
});

test('i18n.js tiene las claves guardar.* en es, en y pt', () => {
  const src = fs.readFileSync(path.join(REPO, 'assets/i18n.js'), 'utf8');
  for (const k of ['guardar.sin', 'guardar.va', 'guardar.ok', 'guardar.okHora', 'guardar.cola', 'guardar.mal', 'guardar.reintentar']) {
    assert.equal(src.split(`"${k}":`).length - 1, 3, k);
  }
});
