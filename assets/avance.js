/* =====================================================================
   avance.js · Lingua's Academy (8 dic. 2026)
   El avance de cada tablero, a nombre del estudiante, para seguir otro día.
   Solo para el profe: abrir.js lo carga antes que el tablero.

   window.LA_AVANCE.db()   base con la forma de claude.use('db'), en memoria.
                           Con ?con=<ficha> arranca con lo guardado en
                           avance/<profe>/<ficha>/<tablero>/d.
   window.LA_AVANCE.espejo(ruta, datos)
                           en la sala en vivo, cada cambio del profe pasa por aquí.
   window.LA_AVANCE.todo() los documentos actuales, para sembrar la sala.
   Con estudiantes elegidos (evento la:estudiantes) cada cambio se copia a
   avance/<profe>/<ficha>/<tablero>, agrupado cada 600 ms.
   ===================================================================== */
(() => {
  'use strict';
  if (window.LA_AVANCE) return;
  const NOMBRE = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  const ficha = v => String(v || '').replace(/[^0-9A-Za-z]/g, '').slice(0, 128);
  const CON = ficha(new URLSearchParams(location.search).get('con'));
  /* mismas claves y mismo formato que salas/<sala>/d en vivo.js */
  const clave = p => String(p).replace(/[.#$\[\]\/]/g, '~');
  const MAX = 65536;

  const app = () => window.firebase && firebase.apps.find(a => a.name === '[DEFAULT]');
  const uid = () => { const a = app(), u = a && a.auth().currentUser; return u ? u.uid : null; };
  const base = f => 'avance/' + uid() + '/' + f + '/' + NOMBRE;

  const mem = new Map();        /* clave → texto JSON */
  const oyentes = new Map();    /* clave → Set de funciones */
  const sucios = new Set();
  let fichas = CON ? [CON] : [];
  let reloj = null, carga = null;

  const foto = k => ({
    exists: mem.has(k),
    data: () => { if (!mem.has(k)) return undefined; try { return JSON.parse(mem.get(k)); } catch (e) { return undefined; } },
    metadata: { hasPendingWrites: false }
  });

  function volcar() {
    clearTimeout(reloj); reloj = null;
    if (!fichas.length || !sucios.size || !uid()) return Promise.resolve();
    const t = Date.now(), upd = {}, titulo = String(document.title || NOMBRE).slice(0, 200);
    for (const f of fichas) {
      upd[base(f) + '/t'] = t;
      upd[base(f) + '/titulo'] = titulo;
      for (const k of sucios) upd[base(f) + '/d/' + k] = { j: mem.get(k), t };
    }
    sucios.clear();
    return app().database().ref().update(upd).catch(e => console.warn('[avance] no se guardó:', e));
  }
  const programar = () => { if (!reloj) reloj = setTimeout(volcar, 600); };
  if (typeof window.addEventListener === 'function') window.addEventListener('pagehide', () => { volcar(); });

  function poner(k, datos) {
    const j = JSON.stringify(datos === undefined ? null : datos);
    if (j.length > MAX) return false;
    mem.set(k, j); sucios.add(k); programar();
    return true;
  }

  function cargar() {
    if (carga) return carga;
    carga = (async () => {
      if (!CON || !uid()) return;
      try {
        const v = (await app().database().ref(base(CON) + '/d').once('value')).val() || {};
        for (const k in v) if (v[k] && typeof v[k].j === 'string' && !mem.has(k)) mem.set(k, v[k].j);
      } catch (e) { console.warn('[avance] no se pudo leer:', e); }
    })();
    return carga;
  }

  const db = {
    doc(ruta) {
      const k = clave(ruta);
      return {
        set: datos => {
          if (poner(k, datos)) (oyentes.get(k) || []).forEach(f => { try { f(foto(k)); } catch (e) { console.error(e); } });
          return Promise.resolve();
        },
        get: () => Promise.resolve(foto(k)),
        onSnapshot(cb) {
          if (!oyentes.has(k)) oyentes.set(k, new Set());
          oyentes.get(k).add(cb);
          Promise.resolve().then(() => { if (oyentes.get(k).has(cb)) cb(foto(k)); });
          return () => oyentes.get(k).delete(cb);
        }
      };
    }
  };

  /* el estudiante elegido: se guarda lo que ya lleva el tablero y la dirección queda para continuar */
  document.addEventListener('la:estudiantes', e => {
    const nuevos = (e.detail || []).map(x => ficha(x && x.id)).filter(Boolean);
    if (!nuevos.length) return;
    fichas = nuevos;
    mem.forEach((_, k) => sucios.add(k));
    volcar();
    if (nuevos.length === 1) {
      const q = new URLSearchParams(location.search);
      if (q.get('con') !== nuevos[0]) {
        q.set('con', nuevos[0]);
        try { history.replaceState(history.state, '', location.pathname + '?' + q.toString() + location.hash); } catch (err) {}
      }
    }
  });

  window.LA_AVANCE = {
    con: CON,
    db: async () => { await cargar(); return db; },
    espejo: (ruta, datos) => { poner(clave(ruta), datos); },
    todo: async () => { await cargar(); return new Map(mem); }
  };
})();
