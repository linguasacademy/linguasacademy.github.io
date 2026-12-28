/**
 * Firebase falso en memoria para probar assets/espacio.js en node, con las reglas de verdad
 * (database.rules.json vía rtdb-rules.mjs). Un update es atómico: cada ruta se evalúa
 * contra el árbol de antes y el de después de toda la escritura, como en Realtime Database.
 *
 *   const fb = crearFalso(arbol);           // arbol inicial
 *   const E = cargarEspacio(fb, PROFE);     // window.LA_ESPACIO con sesión de PROFE
 *   fb.arbol                                // estado actual
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { RtdbRulesEvaluator } from './rtdb-rules.mjs';

const RAIZ = path.resolve(import.meta.dirname, '..', '..', '..');
const reglas = RtdbRulesEvaluator.fromRepo(RAIZ);
const partes = r => String(r || '').split('/').filter(Boolean);
const TS = { '.sv': 'timestamp' };

function leerEn(o, ps) { for (const p of ps) { if (o && typeof o === 'object' && p in o) o = o[p]; else return null; } return o === undefined ? null : o; }
function poner(obj, ps, v) {
  const c = structuredClone(obj || {});
  if (!ps.length) return v == null ? {} : structuredClone(v);
  let o = c;
  for (const p of ps.slice(0, -1)) { if (!o[p] || typeof o[p] !== 'object') o[p] = {}; o = o[p]; }
  if (v == null) delete o[ps.at(-1)]; else o[ps.at(-1)] = structuredClone(v);
  const podar = n => { if (!n || typeof n !== 'object') return n; for (const k of Object.keys(n)) { n[k] = podar(n[k]); if (n[k] == null || (typeof n[k] === 'object' && !Object.keys(n[k]).length)) delete n[k]; } return n; };
  return podar(c);
}
function normalizar(v, ahora) {
  if (v && typeof v === 'object') {
    if (v['.sv'] === 'timestamp') return ahora;
    const o = {}; for (const [k, x] of Object.entries(v)) { const n = normalizar(x, ahora); if (n != null) o[k] = n; }
    return Object.keys(o).length ? o : null;
  }
  return v === undefined ? null : v;
}
const denegado = ruta => Object.assign(new Error('PERMISSION_DENIED: ' + ruta), { code: 'PERMISSION_DENIED' });

export function crearFalso(inicial = {}) {
  const fb = { arbol: structuredClone(inicial), reloj: 1763460000000, usuario: null };
  const authReglas = () => fb.usuario ? { uid: fb.usuario.uid, isAnonymous: !!fb.usuario.isAnonymous, provider: fb.usuario.provider || 'google.com', token: { email: fb.usuario.email || null, email_verified: !!fb.usuario.email } } : null;
  function escribir(ops) {
    const ahora = ++fb.reloj;
    let nuevo = fb.arbol;
    const lista = ops.map(({ ruta, val }) => ({ ruta, val: normalizar(val, ahora) }));
    const r0 = Date.now; Date.now = () => ahora;
    let r; try { r = reglas.canUpdate(lista, authReglas(), fb.arbol); } finally { Date.now = r0; }
    if (!r.allowed) return Promise.reject(denegado(r.ruta + ' · ' + r.reason));
    for (const { ruta, val } of lista) nuevo = poner(nuevo, partes(ruta), val);
    fb.arbol = nuevo;
    return Promise.resolve();
  }
  function snap(ruta, val) {
    return { key: partes(ruta).at(-1) || null, val: () => structuredClone(val ?? null), exists: () => val != null,
      forEach(f) { if (val && typeof val === 'object') for (const k of Object.keys(val)) if (f(snap(ruta + '/' + k, val[k])) === true) return true; return false; } };
  }
  function ref(ruta) {
    ruta = partes(ruta).join('/');
    return {
      key: partes(ruta).at(-1) || null,
      child: c => ref(ruta + '/' + c),
      once() {
        const r = reglas.canRead(ruta, authReglas(), fb.arbol);
        if (!r.allowed) return Promise.reject(denegado(ruta));
        return Promise.resolve(snap(ruta, leerEn(fb.arbol, partes(ruta))));
      },
      set: v => escribir([{ ruta, val: v }]),
      remove: () => escribir([{ ruta, val: null }]),
      update: o => escribir(Object.keys(o).map(k => ({ ruta: partes(ruta + '/' + k).join('/'), val: o[k] })))
    };
  }
  const auth = {
    get currentUser() { return fb.usuario ? { ...fb.usuario } : null; },
    onAuthStateChanged(f) { const u = fb.usuario ? { ...fb.usuario } : null; Promise.resolve().then(() => f(u)); return () => {}; }
  };
  fb.F = { auth, db: { ref }, TS };
  fb.leer = r => leerEn(fb.arbol, partes(r));
  return fb;
}

/* Carga assets/espacio.js en un contexto aislado; LA.app() devuelve el Firebase falso con la sesión de `usuario`
   (null = sin sesión). */
export function cargarEspacio(fb, usuario, extra = {}) {
  const codigo = fs.readFileSync(path.join(RAIZ, 'assets/espacio.js'), 'utf8');
  const window = Object.assign({}, extra.window);
  /* extra.google: la cuenta con la que «entra con Google» quien no tenía sesión (o era anónimo) */
  let actual = usuario;
  const LA = {
    app: async () => { fb.usuario = actual; return fb.F; },
    conGoogle: async () => { fb.conGoogle = (fb.conGoogle || 0) + 1; actual = extra.google || usuario; fb.usuario = actual; return null; },
    ...extra.LA
  };
  window.LA = LA;
  const ctx = { window, LA, location: { href: 'https://linguasacademy.github.io/panel.html', origin: 'https://linguasacademy.github.io' },
    crypto: globalThis.crypto, Intl, console, Date, Math, Promise, Object, Array, String, Number, JSON, Error, Set, Map, URL, URLSearchParams, setTimeout };
  /* fb.js y tareas.js primero, como en panel.html: espacio.js crea las salas con LA_FB.sala y limpia las bajas con LA_TAREAS */
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'assets/fb.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'assets/tareas.js'), 'utf8'), ctx);
  vm.runInContext(codigo, ctx);
  return window.LA_ESPACIO;
}
