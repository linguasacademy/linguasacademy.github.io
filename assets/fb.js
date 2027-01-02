/* =====================================================================
   fb.js · Lingua's Academy
   Configuración y utilidades compartidas de Firebase (auth.js, abrir.js
   y vivo.js).
   ===================================================================== */
(() => {
  'use strict';

  const CFG = {
    apiKey: 'AIzaSyAGz-__ICvH7XJyxJ7co0evyuCEIUBKH4k',
    authDomain: 'linguas-tableros.firebaseapp.com',
    databaseURL: 'https://linguas-tableros-default-rtdb.firebaseio.com',
    projectId: 'linguas-tableros',
    storageBucket: 'linguas-tableros.firebasestorage.app',
    messagingSenderId: '992339561971',
    appId: '1:992339561971:web:37615c68f465fadb565686'
  };
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

  const yaEsta = src => !!window.firebase && (
    /app-compat/.test(src) ||
    (/auth-compat/.test(src) && !!firebase.auth) ||
    (/database-compat/.test(src) && !!firebase.database)
  );

  const _cargando = Object.create(null);
  function carga(src) {
    if (yaEsta(src)) return Promise.resolve();
    if (_cargando[src]) return _cargando[src];
    const existente = document.querySelector('script[src="' + src + '"]');
    if (existente) {
      if (existente.dataset && existente.dataset.laCargado === '1') return Promise.resolve();
      _cargando[src] = new Promise((ok, ko) => {
        const limpiar = () => {
          existente.removeEventListener('load', onLoad);
          existente.removeEventListener('error', onErr);
        };
        const onLoad = () => { limpiar(); if (existente.dataset) existente.dataset.laCargado = '1'; delete _cargando[src]; ok(); };
        const onErr = () => { limpiar(); delete _cargando[src]; ko(new Error('red')); };
        existente.addEventListener('load', onLoad);
        existente.addEventListener('error', onErr);
      });
      return _cargando[src];
    }
    _cargando[src] = new Promise((ok, ko) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => { if (s.dataset) s.dataset.laCargado = '1'; delete _cargando[src]; ok(); };
      s.onerror = () => { delete _cargando[src]; s.remove(); ko(new Error('red')); };
      document.head.appendChild(s);
    });
    return _cargando[src];
  }

  const conTiempo = (p, ms) => Promise.race([
    p,
    new Promise((_, ko) => setTimeout(() => ko(new Error('tiempo')), ms))
  ]);

  /* Lectura que espera a la conexión (get() falla a los 3 s con internet lento) y reintenta una vez */
  const leer = (ref, ms) => new Promise((ok, ko) => {
    let fin = false;
    const t = setTimeout(() => { if (!fin) { fin = true; ko(new Error('tiempo')); } }, ms || 12000);
    ref.once('value').then(
      s => { if (!fin) { fin = true; clearTimeout(t); ok(s.val()); } },
      e => { if (!fin) { fin = true; clearTimeout(t); ko(e); } }
    );
  });

  const denegado = e => /permission/i.test(typeof e === 'string' ? e : (e && (e.code || e.message)) || '');

  const leer2 = async ref => {
    try { return await leer(ref); }
    catch (e) { if (denegado(e)) throw e; return leer(ref, 20000); }
  };

  /* ---------- Salas en vivo: una sola forma de crearlas y de saber si siguen abiertas ----------
     La usan vivo.js («Abrir sala en vivo» en el tablero) y espacio.js (abrirClase, desde la clase del panel).
     Una sala dura 12 h desde «creada» (hora del servidor; Arley, 21-dic-2026). Las salas sin «creada»
     (de antes de esa regla) solo sirven hasta CORTE, que repiten las reglas (database.rules.json). */
  const VIDA_SALA = 12 * 3600000, CORTE_VIEJAS = 1797984000000;   /* 23-dic-2026 00:00 UTC = 22-dic 7:00 p. m. en Colombia */
  const idSala = () => { const A = 'abcdefghjkmnpqrstuvwxyz23456789'; return [...crypto.getRandomValues(new Uint8Array(10))].map(x => A[x % A.length]).join(''); };
  const sala = {
    VIDA: VIDA_SALA, CORTE: CORTE_VIEJAS,
    vence: creada => typeof creada === 'number' ? creada + VIDA_SALA : CORTE_VIEJAS,
    /* ¿Se puede seguir usando? Cerrada, vencida o sin dueño: no. margen: lo que debe durar todavía (una clase) */
    async abierta(db, id, margen, ahora) {
      if (!id) return false;
      const lee = r => db.ref('salas/' + id + '/' + r).once('value').then(x => x.val());
      const [dueno, cerrada, creada] = await Promise.all([lee('dueno'), lee('cerrada'), lee('creada')]);
      if (!dueno || cerrada === true) return false;
      return (ahora == null ? Date.now() : ahora) + (margen || 0) < sala.vence(creada);
    },
    /* Crea la sala: dueño, hora de creación del servidor y, si hay, la clave del tablero y el avance (d).
       El orden importa: las reglas piden el dueño antes que «creada», y «creada» antes que la clave. */
    async crear(db, uid, TS, extra) {
      const e = extra || {}, id = /^[a-z0-9]{10}$/.test(e.id || '') ? e.id : idSala();   /* e.id: vivo.js ya copió el enlace con ese código */
      await db.ref('salas/' + id + '/dueno').set(uid);
      await db.ref('salas/' + id + '/creada').set(TS);
      if (e.clave) await db.ref('salas/' + id + '/clave').set(e.clave);
      if (e.d) await db.ref('salas/' + id + '/d').set(e.d);
      return id;
    }
  };

  /* ---------- Una espera que tarda (auditoría del 1-ene-2027, UX-03) ----------
     La pantalla de carga es la misma en todo el sitio; si a los 8 s sigue ahí, lo dice y ofrece volver a cargar.
     el: la pantalla de carga; clase: la del botón en esa página. Si entretanto se quitó, se ocultó o mostró un error, nada. */
  const TARDA = {
    es: ['Está tardando más de lo normal.', 'Volver a cargar'],
    en: ['This is taking longer than usual.', 'Reload'],
    pt: ['Está demorando mais que o normal.', 'Recarregar']
  };
  function botonRecargar(clase, lengua) {
    const b = document.createElement(clase ? 'button' : 'a');   /* los tableros no traen botones en su página de carga: un enlace */
    if (clase) { b.type = 'button'; b.className = clase; } else b.href = '';
    b.dataset.recargar = '';
    b.textContent = (TARDA[(lengua || document.documentElement.lang || 'es').slice(0, 2)] || TARDA.es)[1];
    b.addEventListener('click', ev => { ev.preventDefault(); location.reload(); });
    return b;
  }
  function tarda(el, clase, lengua) {
    if (!el) return;
    const de = el.textContent;
    setTimeout(() => {
      if (!el.isConnected || !el.getClientRects().length || el.querySelector('[data-tarda]') || el.matches('.panel__estado--error') || (lengua && el.textContent !== de)) return;
      const s = document.createElement('span');
      s.dataset.tarda = '';
      s.textContent = (TARDA[(lengua || document.documentElement.lang || 'es').slice(0, 2)] || TARDA.es)[0];
      el.append(s, botonRecargar(clase, lengua));
    }, 8000);
  }
  if (typeof document !== 'undefined') document.querySelectorAll('[data-esp-estado]').forEach(el => tarda(el, 'btn btn--secondary btn--sm'));

  window.LA_FB = { CFG, SDK, carga, conTiempo, leer, denegado, leer2, sala, tarda, botonRecargar };
})();
