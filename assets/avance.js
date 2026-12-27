/* =====================================================================
   avance.js · Lingua's Academy (8 dic. 2026)
   El avance de cada tablero, a nombre del estudiante, para seguir otro día.
   Solo para el profe: abrir.js lo carga antes que el tablero.

   window.LA_AVANCE.db()   base con la forma de claude.use('db'), en memoria.
                           Con ?con=<ficha> arranca con lo guardado en
                           avanceD/<profe>/<ficha>/<tablero>.
   window.LA_AVANCE.espejo(ruta, datos)
                           en la sala en vivo, cada cambio del profe pasa por aquí.
   window.LA_AVANCE.todo() los documentos actuales, para sembrar la sala.
   window.LA_AVANCE.sembrar(clave, json)  vivo.js pasa lo que la sala ya tenía.
   window.LA_AVANCE.sinLeer  true si no se pudo leer lo guardado (no se guarda encima ni se abre sala).
   window.LA_AVANCE.aSala  la pone vivo.js en la sala: (clave, json) → escribe en salas/<sala>/d.
   Con estudiantes elegidos (evento la:estudiantes) cada cambio se copia,
   agrupado cada 600 ms, a avanceD/<profe>/<ficha>/<tablero>/<doc> = {j, t},
   y avance/<profe>/<ficha>/<tablero> = {t, titulo} queda como índice.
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
  /* índice ligero (lo lista Mi espacio) y documentos aparte (solo los lee el tablero) */
  const indice = f => 'avance/' + uid() + '/' + f + '/' + NOMBRE;
  const docs = f => 'avanceD/' + uid() + '/' + f + '/' + NOMBRE;
  /* una red lenta no deja al tablero esperando: a los 8 s sigue sin lo guardado */
  const leer = ruta => Promise.race([
    app().database().ref(ruta).once('value').then(x => x.val()),
    new Promise((_, ko) => setTimeout(() => ko(new Error('tiempo')), 8000))
  ]);

  const mem = new Map();        /* clave → texto JSON */
  const oyentes = new Map();    /* clave → Set de funciones */
  const sucios = new Set();
  let fichas = CON ? [CON] : [];
  let reloj = null, carga = null, esperando = null;
  /* si no se pudo leer lo guardado, no se guarda encima: se avisa y el profe recarga */
  let sinLeer = false;
  const fallo = e => {
    console.warn('[avance] no se pudo leer:', e);
    sinLeer = true;
    document.dispatchEvent(new CustomEvent('la:avance-fallo'));
  };

  const foto = k => ({
    exists: mem.has(k),
    data: () => { if (!mem.has(k)) return undefined; try { return JSON.parse(mem.get(k)); } catch (e) { return undefined; } },
    metadata: { hasPendingWrites: false }
  });
  const avisarOyentes = k => (oyentes.get(k) || []).forEach(f => { try { f(foto(k)); } catch (e) { console.error(e); } });

  /* Por dónde va el tablero, para la barra de Mi espacio: { paso, de }. El paso sale de lo que el tablero
     guarda (un documento con «pantalla» o parecido); el total, de su índice. Si el tablero no lo deja ver,
     no se inventa: el índice queda sin esos campos y la lista muestra solo la fecha. */
  function progreso() {
    let paso = null;
    /* primero el documento de la sesión (plantilla de los tableros); después, cualquier otro */
    const orden = [...mem.keys()].sort((a, b) => (b === 'sesion~estado') - (a === 'sesion~estado'));
    for (const k0 of orden) {
      const j = mem.get(k0);
      let o; try { o = JSON.parse(j); } catch (e) { continue; }
      if (!o || typeof o !== 'object') continue;
      /* los tableros de libro (libro.js) guardan la doble página en «p»; solo se lee en su documento de sesión */
      const claves = k0 === 'sesion~estado' ? ['p', 'pantalla', 'seccion', 'paso', 'pagina', 'slide', 'actual'] : ['pantalla', 'seccion', 'paso', 'pagina', 'slide', 'actual'];
      for (const k of claves) {
        if (Number.isInteger(o[k]) && o[k] >= 0 && o[k] < 1000) { paso = o[k] + 1; break; }
      }
      if (paso) break;
    }
    if (!paso) return {};
    let de = 0;
    for (const sel of ['#mesa > section.doble', '#indice button', '#contenido > section', '[data-seccion]']) {
      try { de = document.querySelectorAll(sel).length; } catch (e) { de = 0; }
      if (de > 1) break;
    }
    return de > 1 && de <= 1000 && paso <= de ? { paso, de } : { paso };
  }

  /* Tablero terminado = llegó a la última página. Volver atrás a repasar no lo deja otra vez a medias: la tarea que ya le
     apareció al estudiante no se le esconde (27-dic-2026). Se recuerda por ficha; lo de otros días se lee del índice. */
  const terminado = {}, leido = {};
  const llego = x => !!(x && x.paso && x.de && x.paso >= x.de);
  async function terminadoYa(f) {
    if (!leido[f]) { leido[f] = true; try { if (llego(await leer(indice(f)))) terminado[f] = true; } catch (e) { leido[f] = false; } }
    return !!terminado[f];
  }

  /* cada ficha por separado: si una falla, las demás se guardan; lo que falló se reintenta en el próximo cambio */
  async function volcar() {
    clearTimeout(reloj); reloj = null;
    if (esperando) await esperando;
    if (sinLeer || !fichas.length || !sucios.size || !uid()) return;
    if (fichas.some(f => !leido[f])) await Promise.all(fichas.map(terminadoYa));
    const claves = [...sucios].filter(k => mem.has(k) && mem.get(k).length <= MAX);
    sucios.clear();
    const t = Date.now(), titulo = String(document.title || NOMBRE).slice(0, 200);
    const ind = Object.assign({ t, titulo }, progreso());
    if (llego(ind)) fichas.forEach(f => { terminado[f] = true; });
    await Promise.all(fichas.map(f => {
      const suyo = terminado[f] && ind.de ? Object.assign({}, ind, { paso: ind.de }) : ind;
      const upd = { [indice(f)]: suyo };
      claves.forEach(k => { upd[docs(f) + '/' + k] = { j: mem.get(k), t }; });
      return app().database().ref().update(upd).catch(e => {
        console.warn('[avance] no se guardó:', e);
        claves.forEach(k => sucios.add(k));
        /* rechazado (no es un corte de red, que Firebase reintenta solo): el profe tiene que saberlo */
        if (/permission/i.test((e && (e.code || e.message)) || '')) document.dispatchEvent(new CustomEvent('la:avance-fallo'));
      });
    }));
  }
  const programar = () => { if (!reloj) reloj = setTimeout(volcar, 600); };
  if (typeof window.addEventListener === 'function') window.addEventListener('pagehide', () => { volcar(); });

  /* un documento de más de 64 KB sigue funcionando en esta pantalla, pero no se guarda */
  function poner(k, datos) {
    mem.set(k, JSON.stringify(datos === undefined ? null : datos));
    sucios.add(k); programar();
  }
  async function lo(f) {
    const v = (await leer(docs(f))) || {};
    const out = new Map();
    for (const k in v) if (v[k] && typeof v[k].j === 'string') out.set(k, v[k].j);
    return out;
  }

  function cargar() {
    if (carga) return carga;
    carga = (async () => {
      if (!CON || !uid()) return;
      try { (await lo(CON)).forEach((j, k) => { if (!mem.has(k)) mem.set(k, j); }); }
      catch (e) { fallo(e); }
    })();
    return carga;
  }

  const db = {
    doc(ruta) {
      const k = clave(ruta);
      return {
        set: datos => { poner(k, datos); avisarOyentes(k); return Promise.resolve(); },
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

  /* El estudiante elegido. Si ya tenía avance en este tablero, el tablero sigue desde ahí (no se pisa
     lo de la semana pasada); si no, se guarda lo que ya lleva. Con varios estudiantes (clase en grupo)
     el tablero es uno solo y se guarda igual para todos. */
  document.addEventListener('la:estudiantes', e => {
    const nuevos = (e.detail || []).map(x => ficha(x && x.id)).filter(Boolean);
    if (!nuevos.length) return;
    const antes = fichas;
    const primera = !antes.length && nuevos.length === 1;
    esperando = (async () => {
      if (primera && uid()) {
        try {
          const guardado = await lo(nuevos[0]);
          if (guardado.size) {
            /* en la sala en vivo el tablero lee de la sala: lo guardado se escribe allí (vivo.js deja aSala) */
            const aSala = window.LA_AVANCE.aSala;
            guardado.forEach((j, k) => { mem.set(k, j); if (aSala) aSala(k, j); else avisarOyentes(k); });
            sucios.clear();
            document.dispatchEvent(new CustomEvent('la:avance-restaurado'));
          }
        } catch (err) { fallo(err); return; }
      }
      fichas = nuevos;
      mem.forEach((_, k) => sucios.add(k));
      /* quien se suma a una clase en grupo recibe el avance del grupo entero: el que tuviera aparte en
         este tablero se reemplaza (no se mezclan documentos de dos avances distintos) */
      if (!primera && uid() && !sinLeer) {
        const t = Date.now(), todo = {};
        mem.forEach((j, k) => { if (j.length <= MAX) todo[k] = { j, t }; });
        await Promise.all(nuevos.filter(f => !antes.includes(f)).map(f =>
          app().database().ref(docs(f)).set(todo).catch(err => console.warn('[avance] no se guardó:', err))));
      }
    })();
    esperando.then(() => { esperando = null; volcar(); });
    if (nuevos.length === 1) {
      const q = new URLSearchParams(location.search);
      if (q.get('con') !== nuevos[0]) {
        q.set('con', nuevos[0]);
        try { history.replaceState(history.state, '', location.pathname + '?' + q.toString() + location.hash); } catch (err) { /* el navegador no lo admite: no es imprescindible */ }
      }
    }
  });

  window.LA_AVANCE = {
    con: CON,
    db: async () => { await cargar(); return db; },
    espejo: (ruta, datos) => { poner(clave(ruta), datos); },
    /* lo que la sala ya tenía cuando el profe entró: así, al elegir estudiante en la sala, se guarda todo */
    sembrar: (k, j) => { if (typeof j === 'string' && !mem.has(k)) { mem.set(k, j); sucios.add(k); } },
    get sinLeer() { return sinLeer; },
    todo: async () => { await cargar(); if (esperando) await esperando; return new Map(mem); },
    volcar
  };
})();
