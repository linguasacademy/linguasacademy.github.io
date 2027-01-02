/* =====================================================================
   vivo.js · Lingua's Academy
   Sala en vivo SIN CUENTA para los tableros de clase.

   Los tableros (plantilla v6 en adelante) piden a window.claude.use()
   tres capacidades: 'user', 'db' y 'room'. Fuera de claude.ai no existen,
   así que este archivo las imita con Firebase (Realtime Database +
   acceso anónimo). El estudiante no ve ningún inicio de sesión.

   - Sin ?sala= en la dirección → el tablero funciona solo (modo local).
     Si hay un profe con acceso aprobado (entrar.html) aparece el botón
     «Abrir sala en vivo»; si no, un enlace para entrar.
   - Con ?sala=XXXX → quien creó la sala es el PROFE (conduce y guarda);
     cualquier otra persona es el ESTUDIANTE (sigue y resuelve ejercicios).

   Datos de una sala (salas/<sala>/…, reglas en database.rules.json):
     dueno               uid del profe que la abrió (no se puede cambiar)
     clave               clave del tablero cifrado (se borra al cerrar)
     cerrada             true cuando el profe cierra la sala (no se deshace)
     creada              hora del servidor al crearla; a las 12 h se cierra sola (Arley, 21-dic-2026)
     ajustes/menuOculto  menú lateral del estudiante oculto (por defecto, sí)
     d/…  pres/…  ev/…   estado guardado, presencia y mensajes
   ===================================================================== */
(() => {
  'use strict';
  if (window.claude && window.claude.use) return;   // dentro de claude.ai no se toca nada

  const FB = window.LA_FB || (() => {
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
    const yaEsta = src => !!window.firebase && (/app-compat/.test(src) || (/auth-compat/.test(src) && !!firebase.auth) || (/database-compat/.test(src) && !!firebase.database));
    const carga = src => new Promise((ok, ko) => {
      if (yaEsta(src)) return ok();
      const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('red')); document.head.appendChild(s);
    });
    const conTiempo = (p, ms) => Promise.race([p, new Promise((_, ko) => setTimeout(() => ko(new Error('tiempo')), ms))]);
    const leer = (ref, ms) => new Promise((ok, ko) => {
      let fin = false; const t = setTimeout(() => { if (!fin) { fin = true; ko(new Error('tiempo')); } }, ms || 12000);
      ref.once('value').then(s => { if (!fin) { fin = true; clearTimeout(t); ok(s.val()); } }, e => { if (!fin) { fin = true; clearTimeout(t); ko(e); } });
    });
    const denegado = e => /permission/i.test((e && (e.code || e.message)) || '');
    const leer2 = async ref => { try { return await leer(ref); } catch (e) { if (denegado(e)) throw e; return leer(ref, 20000); } };
    return { CFG, SDK, carga, conTiempo, leer, denegado, leer2 };
  })();
  const { CFG, SDK, carga, conTiempo, leer2 } = FB;

  const Q = new URLSearchParams(location.search);
  const SALA = (Q.get('sala') || '').replace(/[^a-z0-9]/gi, '').slice(0, 24);
  const COMO_ALUMNO = Q.get('como') === 'estudiante';
  const NOMBRE = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  const enlaceAlumno = id => location.origin + location.pathname + '?sala=' + id;
  /* ?con=<ficha>: el estudiante cuyo avance se guarda (avance.js); se conserva al abrir o cerrar la sala */
  const conAvance = () => (new URLSearchParams(location.search).get('con') || '').replace(/[^0-9A-Za-z]/g, '').slice(0, 128);
  const sinSala = () => location.pathname + (conAvance() ? '?con=' + conAvance() : '');
  /* Fluidez (22-dic-2026): abrir o cerrar la sala vuelve a abrir el tablero. Para que no se vea como un reinicio
     (tablero → «Abriendo el tablero…» → «Preparando tu clase…» → tablero), la pantalla de carga se pone ya aquí,
     con su texto, y abrir.js sigue con ese mismo texto (sessionStorage la-carga-txt): una sola pantalla seguida. */
  function irCon(url, texto) {
    try { sessionStorage.setItem('la-carga-txt', texto); } catch (e) {}
    try {
      if (!document.getElementById('laCarga')) {
        const d = document.createElement('div');
        d.id = 'laCarga'; d.setAttribute('role', 'status');
        d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;align-content:center;gap:16px;background:#F2F7FC;color:#102A43;' +
          'font:400 16px/1.5 Arial,Helvetica,sans-serif;text-align:center;padding:24px;box-sizing:border-box';
        const i = document.createElement('img');
        i.alt = ''; i.src = 'assets/logo/logo-carga.svg?v=2';
        i.style.cssText = 'width:56px;height:56px;filter:drop-shadow(0 12px 5px rgba(16,42,67,.14))';
        const p = document.createElement('p'); p.style.margin = '0'; p.textContent = texto;
        d.append(i, p);
        document.body.appendChild(d);
      }
    } catch (e) {}
    location.href = url;
  }
  const ses = {
    get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del: k => { try { sessionStorage.removeItem(k); } catch (e) {} }
  };

  /* Textos que ve el ESTUDIANTE: en español y, además, en la lengua de la clase. Manda la lengua en que el profe
     tiene el tablero (ES/EN/PT, que el tablero deja en <html lang>); si el tablero está en español, la del
     navegador del estudiante, cuando es inglés o portugués (en A1–A2 las consignas van en su lengua: un aviso
     solo en español puede no entenderse). Los mandos del profe van siempre en español.
     25-dic-2026: antes solo contaba el navegador, y con el tablero en inglés el cierre de la clase y el
     indicador de conexión salían solo en español para quien tiene el navegador en otra lengua. */
  const LENGUA_NAV = (() => {
    let l = '';
    try { l = String((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase(); } catch (e) {}
    return l.startsWith('pt') ? 'pt' : l.startsWith('en') ? 'en' : '';
  })();
  const lenguaAviso = () => {
    let l = '';
    try { l = String(document.documentElement.lang || '').toLowerCase(); } catch (e) {}
    return l.startsWith('pt') ? 'pt' : l.startsWith('en') ? 'en' : LENGUA_NAV;
  };
  const TRAD = {
    'Tu profe cerró la clase. ¡Hasta la próxima!': ['Your teacher ended the class. See you next time!', 'Seu professor encerrou a aula. Até a próxima!'],
    'Ya puedes cerrar esta pestaña.': ['You can close this tab now.', 'Você já pode fechar esta aba.'],
    'Esta sala ya cerró.': ['This class has ended.', 'Esta aula já terminou.'],
    'Si quieres volver a entrar, pídele a tu profe un enlace nuevo.': ['To join again, ask your teacher for a new link.', 'Para entrar de novo, peça um link novo ao seu professor.'],
    'Tu profe tiene el menú cerrado durante la clase.': ['Your teacher keeps the menu closed during the class.', 'Seu professor deixou o menu fechado durante a aula.'],
    'Esta sala no existe o ya cerró. Pídele a tu profe un enlace nuevo.': ["This class doesn't exist or has ended. Ask your teacher for a new link.", 'Esta aula não existe ou já terminou. Peça um link novo ao seu professor.'],
    'No se pudo conectar con la sala. El tablero funciona solo en esta pantalla.': ["Couldn't connect to the class. The board only works on this screen.", 'Não foi possível conectar à aula. O quadro funciona só nesta tela.'],
    'Reintentar': ['Try again', 'Tentar de novo'],
    'Sin conexión con la sala. Reconectando…': ['No connection to the class. Reconnecting…', 'Sem conexão com a aula. Reconectando…'],
    'Conexión recuperada.': ['Connection restored.', 'Conexão restabelecida.'],
    'Sin conexión con la sala. Reintentar': ['No connection to the class. Try again', 'Sem conexão com a aula. Tentar de novo'],
    'Sincronizado': ['Synced', 'Sincronizado'],
    'Reconectando…': ['Reconnecting…', 'Reconectando…'],
    'Cambios pendientes': ['Changes pending', 'Alterações pendentes'],
    'Sin conexión': ['Offline', 'Sem conexão'],
    'Clase finalizada': ['Class ended', 'Aula encerrada'],
    'Conectado': ['Connected', 'Conectado'],
    'Sincronizando el tablero…': ['Syncing the board…', 'Sincronizando o quadro…'],
    'Guardando tus respuestas…': ['Saving your answers…', 'Salvando suas respostas…'],
    'La clase ha terminado': ['The class has ended', 'A aula terminou']
  };
  const trad = es => { const l = lenguaAviso(); return (l && TRAD[es] && TRAD[es][l === 'en' ? 0 : 1]) || ''; };
  const bi = es => { const t = trad(es); return t ? es + ' / ' + t : es; };

  /* Estado global de la sala en esta pestaña */
  let CERRADA = false;          // la sala se cerró: no se vuelve a tocar nada
  let MENU_BLOQ = false;        // el estudiante no puede abrir el menú lateral
  const escuchas = [];          // [ref, evento, función]: todo lo que se apaga al cerrar
  const escucha = (ref, evento, fn, err) => { ref.on(evento, fn, err); escuchas.push([ref, evento, fn]); return fn; };
  /* Auditoría 3 (AUD3-11): estado de la conexión, discreto, sin tocar el diseño del tablero.
     Sincronizado (punto verde, sin texto) · Reconectando… · Cambios pendientes · Sin conexión · Clase finalizada.
     El profe lo ve dentro de su barra (plegada: el color del punto del botón); el estudiante, un punto en la esquina. */
  /* Auditoría de acceso y clases en vivo (3.2): «Sincronizado» no se muestra antes de tener el tablero al día
     (estado «prep» hasta que libro.js avisa libro:listo); una caída de la conexión de menos de 2 s no cambia el
     aviso; el estudiante lee mensajes de estudiante («Conectado», «Guardando tus respuestas…», «La clase ha terminado»). */
  const RED = { activa: false, con: false, estuvo: false, caido: false, pend: 0, tPend: null, pendVisible: false, listo: false, cayoEn: 0, tReco: null };
  const TOLERA_RED = 2000;
  const RED_TXT = { prep: 'Sincronizando el tablero…', ok: 'Sincronizado', reco: 'Reconectando…', pend: 'Cambios pendientes', sin: 'Sin conexión', fin: 'Clase finalizada' };
  const RED_TXT_EST = { ok: 'Conectado', pend: 'Guardando tus respuestas…', fin: 'La clase ha terminado' };
  const tableroListo = () => RED.listo || window.LIBRO_LISTO === true || typeof document === 'undefined' || !document.querySelector || !document.querySelector('#mesa .doble');
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('libro:listo', () => { RED.listo = true; pintaRed(); });
  /* el profe cambió la lengua del tablero: el aviso de conexión del estudiante la sigue */
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('libro:pintado', () => pintaRed());
  function estadoRed() {
    if (CERRADA) return 'fin';
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (RED.caido || (offline && RED.estuvo)) return 'sin';
    if (RED.estuvo && !RED.con && Date.now() - RED.cayoEn < TOLERA_RED) return tableroListo() ? (RED.pendVisible ? 'pend' : 'ok') : 'prep';
    if (!RED.con) return 'reco';
    if (!tableroListo()) return 'prep';
    if (RED.pendVisible) return 'pend';
    return 'ok';
  }
  function pintaRed() {
    if (!RED.activa || typeof document === 'undefined' || !document.body) return;
    const e = estadoRed(), profe = window.LA_PROFE === true && !pareceAlumno();
    const texto = profe ? RED_TXT[e] : bi(RED_TXT_EST[e] || RED_TXT[e]);
    const chipEl = document.getElementById('vivoChip');
    [chipEl, document.getElementById('vivoEmpezar')].forEach(x => { if (x) ['prep', 'ok', 'reco', 'pend', 'sin', 'fin'].forEach(k => x.classList.toggle('red-' + k, k === e)); });
    document.querySelectorAll('[data-red]').forEach(el => {
      el.className = 'red red--' + e; el.setAttribute('data-estado', e);
      el.innerHTML = '<i aria-hidden="true"></i><span>' + texto.replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m])) + '</span>';
      el.setAttribute('title', texto);
    });
    let pill = document.getElementById('vivoRed');
    if (profe) { if (pill) pill.remove(); return; }
    if (!pill) {
      pill = document.createElement('div'); pill.id = 'vivoRed'; pill.setAttribute('data-red', '');
      pill.setAttribute('role', 'status'); pill.setAttribute('aria-live', 'polite');
      document.body.appendChild(pill); pintaRed(); return;
    }
  }
  /* una escritura a la sala: si tarda más de 1,5 s en confirmarse, se avisa «Cambios pendientes» */
  function seguirEscritura(pr) {
    if (!pr || typeof pr.then !== 'function') return pr;
    RED.pend++;
    if (!RED.tPend) RED.tPend = setTimeout(() => { RED.tPend = null; if (RED.pend > 0) { RED.pendVisible = true; pintaRed(); } }, 1500);
    const fin = () => { RED.pend = Math.max(0, RED.pend - 1); if (!RED.pend) { clearTimeout(RED.tPend); RED.tPend = null; if (RED.pendVisible) { RED.pendVisible = false; pintaRed(); } } };
    pr.then(fin, fin);
    return pr;
  }
  function apagarEscuchas() {
    while (escuchas.length) { const [ref, evento, fn] = escuchas.pop(); try { ref.off(evento, fn); } catch (e) {} }
  }

  /* ---------- carga de Firebase y acceso anónimo ---------- */
  /* SDK y app principal, sin abrir ninguna sesión */
  let _base = null;
  function baseLista() {
    if (_base) return _base;
    _base = conTiempo((async () => {
      await carga(SDK + 'firebase-app-compat.js');
      await Promise.all([carga(SDK + 'firebase-auth-compat.js'), carga(SDK + 'firebase-database-compat.js')]);
      return firebase.apps.find(a => a.name === '[DEFAULT]') || firebase.initializeApp(CFG);
    })(), 12000);
    _base.catch(() => { _base = null; });
    return _base;
  }

  /* ¿Hay un profe con acceso aprobado en este navegador? (entra en entrar.html)
     Si la red falla, vale el perfil guardado por auth.js; sin él, el error sube y se ofrece reintentar. */
  async function profeAprobado() {
    const app = await baseLista();
    const u = await new Promise(ok => { let fin; let ya = false; fin = app.auth().onAuthStateChanged(x => { if (ya) return; ya = true; if (fin) fin(); ok(x); }); if (ya && fin) fin(); });
    if (!u || u.isAnonymous) return false;
    const db = app.database();
    try {
      const [estado, admin] = await Promise.all([leer2(db.ref('profes/' + u.uid + '/estado')), leer2(db.ref('admins/' + u.uid)).then(v => v === true)]);
      return estado === 'aprobado' || admin;
    } catch (e) {
      let c = null; try { c = JSON.parse(localStorage.getItem('la-perfil') || 'null'); } catch (e2) {}
      if (c && c.uid === u.uid) return c.estado === 'aprobado' || c.admin === true;
      throw e;
    }
  }

  let _fb = null;
  function firebaseListo() {
    if (_fb) return _fb;
    _fb = conTiempo((async () => {
      await baseLista();
      /* ?como=estudiante: vista de prueba del estudiante en el mismo navegador del profe
         (otra identidad anónima que dura solo lo que dura la pestaña) */
      const app = COMO_ALUMNO ? (firebase.apps.find(a => a.name === 'vista-estudiante') || firebase.initializeApp(CFG, 'vista-estudiante')) : await baseLista();
      const auth = app.auth();
      if (COMO_ALUMNO) await auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
      const user = await new Promise((ok, ko) => {
        let fin;
        let ya = false;
        fin = auth.onAuthStateChanged(async u => {
          if (ya) return;
          ya = true;
          if (fin) fin();
          try { ok(u || (await auth.signInAnonymously()).user); } catch (e) { ko(e); }
        }, ko);
        if (ya && fin) fin();
      });
      return { uid: user.uid, db: app.database(), TS: firebase.database.ServerValue.TIMESTAMP };
    })(), 12000);
    _fb.catch(() => { _fb = null; });
    return _fb;
  }

  /* Una sala abandonada se cierra sola a las 12 h de creada (Arley, 21-dic-2026). Las reglas dejan de servir
     su clave y su contenido; aquí se avisa a tiempo. Las salas de antes, sin «creada», duran hasta el 23-dic-2026. */
  /* reglas de vida de la sala: las mismas de fb.js (LA_FB.sala); la copia es solo por si fb.js no cargó */
  const SALA_FB = FB.sala || {
    VIDA: 12 * 3600000, CORTE: 1797984000000,
    vence: creada => typeof creada === 'number' ? creada + 12 * 3600000 : 1797984000000,
    async crear(db, uid, TS, e) {
      const id = idNuevo(); e = e || {};
      await db.ref('salas/' + id + '/dueno').set(uid);
      await db.ref('salas/' + id + '/creada').set(TS);
      if (e.clave) await db.ref('salas/' + id + '/clave').set(e.clave);
      if (e.d) await db.ref('salas/' + id + '/d').set(e.d);
      return id;
    }
  };
  const VIDA_SALA = SALA_FB.VIDA, CORTE_VIEJAS = SALA_FB.CORTE;
  const venceSala = SALA_FB.vence;

  /* ---------- la sala: quién es quién ---------- */
  let _sala = null;
  function sala() {
    if (_sala) return _sala;
    _sala = (async () => {
      const F = await firebaseListo();
      const raiz = F.db.ref('salas/' + SALA);
      const [dueno, cerrada, creada] = await Promise.all([
        leer2(raiz.child('dueno')),
        leer2(raiz.child('cerrada')).catch(() => null),
        leer2(raiz.child('creada')).catch(() => null)
      ]);
      const vence = venceSala(creada), vencida = !!dueno && Date.now() >= vence;
      return Object.assign({ raiz, profe: !!dueno && dueno === F.uid, existe: !!dueno, cerrada: cerrada === true || vencida,
        marcada: cerrada === true, vencida, vence }, F);
    })();
    _sala.catch(() => { _sala = null; });
    return _sala;
  }

  /* Conexión compartida por todas las llamadas de claude.use(): un reintento corto
     antes de rendirse, y un solo aviso (con «Reintentar», que recarga la página
     para que el tablero vuelva a pedir la sala desde el principio). */
  let _conexion = null;
  function conectar() {
    if (_conexion) return _conexion;
    _conexion = (async () => {
      let S;
      try { S = await sala(); } catch (e) { S = await sala(); }   // un reintento inmediato
      vigilar(S);
      return S;
    })();
    _conexion.catch(e => {
      _conexion = null;
      if (CERRADA) return;
      bloquearMenu(false);   // sin sala nadie puede soltar el menú: se devuelve al estudiante
      console.warn('[vivo] sin conexión:', e);
      avisar(bi('No se pudo conectar con la sala. El tablero funciona solo en esta pantalla.'), 0, { texto: bi('Reintentar'), accion: () => location.reload() });
    });
    return _conexion;
  }

  /* Los datos se guardan como texto JSON: así las claves con «/», los arreglos vacíos
     y los valores raros llegan intactos, igual que con la base de datos de Claude. */
  const clave = p => String(p).replace(/[.#$\[\]\/]/g, '~');
  const foto = s => ({
    exists: s.exists(),
    data: () => { if (!s.exists()) return undefined; try { return JSON.parse(s.val().j); } catch (e) { return undefined; } },
    metadata: { hasPendingWrites: false }
  });

  function hacerDb(S) {
    /* elegir al estudiante con la sala ya abierta: su avance guardado entra a la sala (avance.js) */
    if (S.profe && window.LA_AVANCE) {
      window.LA_AVANCE.aSala = (k, j) => { if (!CERRADA) S.raiz.child('d').child(k).set({ j, t: S.TS }).catch(() => {}); };
      S.raiz.child('d').once('value').then(s => { s.forEach(c => { const v = c.val(); if (v) window.LA_AVANCE.sembrar(c.key, v.j); }); }).catch(() => {});
    }
    return {
      doc(ruta) {
        const r = S.raiz.child('d').child(clave(ruta));
        return {
          set: data => {
            if (CERRADA) return Promise.resolve();
            /* el avance del tablero a nombre del estudiante (avance.js) sigue al día también en la sala */
            if (S.profe && window.LA_AVANCE) window.LA_AVANCE.espejo(ruta, data);
            return seguirEscritura(r.set({ j: JSON.stringify(data === undefined ? null : data), t: S.TS }));
          },
          get: () => r.once('value').then(foto),
          onSnapshot(cb, err) {
            const h = s => { if (!CERRADA) cb(foto(s)); };
            escucha(r, 'value', h, e => { if (!CERRADA && err) err(e); });
            return () => r.off('value', h);
          }
        };
      }
    };
  }

  function hacerRoom(S) {
    const pres = S.raiz.child('pres'), ev = S.raiz.child('ev');
    const mia = S.profe ? 'P' : S.uid;
    const yo = pres.child(mia), miEv = ev.child(S.uid);
    let lista = [], cargado = false, previos = new Map(), actual = {}, ultimo = null, tEnvio = 0, pendiente = false, nEv = 0;
    const subs = [], presErrs = [], evErrs = [], oyentes = {};
    const empaqueta = () => ({ j: JSON.stringify(actual), t: S.TS });
    /* presencia acumulativa: cada llamada mezcla sus campos con los anteriores (null borra un campo) */
    function envia() {
      if (CERRADA) return Promise.resolve();
      const ahora = Date.now();
      if (ahora - tEnvio < 90) { if (!pendiente) { pendiente = true; setTimeout(() => { pendiente = false; envia().catch(() => {}); }, 95); } return Promise.resolve(); }
      tEnvio = ahora; ultimo = empaqueta(); return seguirEscritura(yo.set(ultimo));
    }
    escucha(pres, 'value', s => {
      if (CERRADA) return;
      const l = [];
      s.forEach(c => {
        const v = c.val() || {};
        let pr = {}; try { pr = JSON.parse(v.j); } catch (e) {}
        l.push({ peer: c.key, isMe: c.key === mia, kind: 'viewer', sameTab: false, presence: pr, updatedAt: v.t || Date.now() });
      });
      const ahora = new Map(l.map(x => [x.peer, x]));
      const ch = {
        peers: l,
        joined: l.filter(x => !previos.has(x.peer)),
        left: [...previos.values()].filter(x => !ahora.has(x.peer)),
        updated: l.filter(x => previos.has(x.peer) && previos.get(x.peer).updatedAt !== x.updatedAt)
      };
      lista = l; cargado = true; previos = ahora;
      subs.slice().forEach(f => { try { f(ch); } catch (e) { console.error(e); } });
    }, e => { if (!CERRADA) presErrs.slice().forEach(f => f(e)); });
    /* mensajes: cada quien escribe en su propio buzón; los demás lo escuchan */
    const oye = s => {
      if (CERRADA || s.key === S.uid) return;
      const v = s.val(); if (!v || !v.n) return;
      (oyentes[v.n] || []).slice().forEach(f => { try { f({ peer: v.de, kind: 'viewer', data: v.d, sentAt: v.t }); } catch (e) { console.error(e); } });
    };
    let listo = false;
    const onEvErr = e => { if (!CERRADA) evErrs.slice().forEach(f => f(e)); };
    escucha(ev, 'child_added', s => { if (listo) oye(s); }, onEvErr);
    escucha(ev, 'child_changed', oye, onEvErr);
    const evPr = ev.once('value', () => { listo = true; }, onEvErr);
    if (evPr && evPr.catch) evPr.catch(() => {});   /* el error ya lo atiende onEvErr (sala cerrada o vencida) */
    escucha(S.db.ref('.info/connected'), 'value', s => {
      if (!s.val() || CERRADA) return;
      /* 6.2: como recomienda Firebase, primero se deja preparada la salida y después se marca la presencia */
      const marca = () => { if (ultimo && !CERRADA) yo.set(empaqueta()).catch(() => {}); };
      miEv.onDisconnect().remove();
      Promise.resolve(yo.onDisconnect().remove()).then(marca, marca);
    });
    return {
      presence(d) {
        for (const k in (d || {})) { if (d[k] === null || d[k] === undefined) delete actual[k]; else actual[k] = d[k]; }
        return envia();
      },
      peers: () => lista,
      onPeers(cb, err) {
        subs.push(cb);
        if (err) presErrs.push(err);
        let activo = true;
        if (cargado) {
          Promise.resolve().then(() => {
            if (activo) {
              try { cb({ peers: lista, joined: lista, left: [], updated: [] }); } catch (e) { console.error(e); }
            }
          });
        }
        return () => {
          if (!activo) return;
          activo = false;
          const i = subs.indexOf(cb); if (i !== -1) subs.splice(i, 1);
          if (err) { const j = presErrs.indexOf(err); if (j !== -1) presErrs.splice(j, 1); }
        };
      },
      emit(nombre, data) {
        if (CERRADA) return Promise.resolve();
        return miEv.set({ n: String(nombre), d: data === undefined ? null : JSON.parse(JSON.stringify(data)), de: mia, k: ++nEv, t: S.TS });
      },
      on(nombre, cb, err) {
        const l = oyentes[nombre] = oyentes[nombre] || [];
        l.push(cb);
        if (err) evErrs.push(err);
        let activo = true;
        return () => {
          if (!activo) return;
          activo = false;
          const i = l.indexOf(cb); if (i !== -1) l.splice(i, 1);
          if (err) { const j = evErrs.indexOf(err); if (j !== -1) evErrs.splice(j, 1); }
        };
      }
    };
  }

  /* ---------- lo que el tablero ve como window.claude ---------- */
  let _db = null, _room = null;
  window.claude = {
    use: async nombre => {
      /* sin sala: el profe guarda el avance a nombre del estudiante (avance.js); los demás, modo local */
      if (!SALA && !CERRADA && window.LA_AVANCE) {
        if (nombre === 'db') return window.LA_AVANCE.db();
        if (nombre === 'user') return { canEdit: async () => true };
      }
      if (!SALA || CERRADA) return null;
      let S;
      try { S = await conectar(); } catch (e) { return null; }
      if (S.cerrada || CERRADA) return null;
      if (nombre === 'user') return { canEdit: async () => S.profe };
      if (nombre === 'db') return _db || (_db = hacerDb(S));
      if (nombre === 'room') return _room || (_room = hacerRoom(S));
      return null;
    }
  };

  /* ---------- iconos (Lucide, ISC) ---------- */
  const ICO = {
    radio: '<path d="M16.247 7.761a6 6 0 0 1 0 8.478"/><path d="M19.075 4.933a10 10 0 0 1 0 14.134"/><path d="M4.925 19.067a10 10 0 0 1 0-14.134"/><path d="M7.753 16.239a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    power: '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>',
    cerrarPanel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
    abajo: '<path d="m6 9 6 6 6-6"/>',
    abrirPanel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',
    casa: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    recargar: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'
  };
  const ico = (n, t = 18) => '<svg class="ico" aria-hidden="true" width="' + t + '" height="' + t + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICO[n] + '</svg>';

  /* ---------- estilos de la barra de la sala y de los avisos ---------- */
  const CSS = `
  #vivoChip{position:fixed;left:12px;bottom:12px;z-index:19;display:flex;align-items:center;gap:6px;flex-wrap:wrap;
    font:700 14px/1.2 system-ui,'Segoe UI',sans-serif;color:#fff;background:#12303Aee;border-radius:14px;padding:6px;box-shadow:0 6px 20px #0005;max-width:calc(100vw - 24px)}
  #vivoChip:empty{display:none}
  #vivoChip button{font:inherit;color:inherit;border:0;cursor:pointer;border-radius:10px;padding:8px 12px;background:#ffffff1f;display:inline-flex;align-items:center;gap:6px}
  #vivoChip button:hover{background:#ffffff33}
  #vivoChip button:disabled{opacity:.6;cursor:progress}
  #vivoChip a{color:inherit;text-decoration:none;border-radius:10px;padding:8px 12px;background:#ffffff1f}
  #vivoChip a.volver{white-space:nowrap}
  #vivoChip a:hover{background:#ffffff33}
  #vivoChip a:focus-visible{outline:3px solid #F4B51E;outline-offset:2px}
  #vivoChip button:focus-visible{outline:3px solid #F4B51E;outline-offset:2px}
  #vivoChip .rojo{background:#C0392B}#vivoChip .rojo:hover{background:#A93226}
  #vivoChip .ok{background:#157A43}
  #vivoChip .txt{padding:0 6px;opacity:.95;font-weight:600}
  #vivoChip .x{padding:8px 10px}
  /* la X de cerrar va en la esquina, al final de la barra (8 dic. 2026, Arley) */
  #vivoChip>.x{order:99;margin-left:auto}
  /* orden (8 dic. 2026, Arley): Catálogo · Estudiante · lo de la sala en vivo · X */
  #vivoChip>*{order:3}
  #vivoChip>.volver{order:0}
  #vivoChip>.la-est{order:1}
  #vivoChip>.la-quienes{order:2}
  #vivoChip>.x{order:99}
  #vivoChip .ico{flex:none}
  #vivoChip button[aria-pressed="true"]{background:#ffffff40}
  /* plegada (8 dic. 2026): solo un botón redondo y discreto en la esquina, para no tapar el tablero
     (antes quedaban Catálogo y Estudiante encima del botón «Reiniciar pestaña») */
  #vivoChip.plegado{padding:4px;border-radius:999px;gap:0;background:#12303Acc;box-shadow:0 3px 10px #0004;opacity:.72;transition:opacity .15s}
  #vivoChip.plegado:hover,#vivoChip.plegado:focus-within{opacity:1}
  #vivoChip.plegado>:not(.x){display:none!important}
  #vivoChip.plegado .x{position:relative;width:40px;height:40px;padding:0;justify-content:center;border-radius:999px;background:transparent}
  #vivoChip.plegado .x:hover{background:#ffffff26}
  #vivoChip.plegado.en-vivo .x::after{content:"";position:absolute;top:6px;right:6px;width:9px;height:9px;border-radius:50%;background:#3FCB7E;box-shadow:0 0 0 2px #12303A}
  body.con-sala.vivo-plegado #lado{padding-bottom:56px}
  /* en computador, plegada queda abajo a la izquierda, encima del tablero (no hace bajar la barra de arriba) */
  @media (hover:hover) and (pointer:fine){
    /* superpuesta al tablero, sin que el menú ni la lámina le hagan espacio (8 dic. 2026, Arley) */
    body.con-sala.vivo-plegado #lado,body.con-sala.vivo-abierta #lado{padding-bottom:0}
    #vivoChip.plegado{left:14px;bottom:10px;padding:2px}
    #vivoChip.plegado .x{width:36px;height:36px}
  }
  #vivoAviso{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:20;display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#12303A;color:#fff;font:600 15px system-ui,sans-serif;padding:10px 16px;border-radius:12px;box-shadow:0 6px 20px #0005;max-width:90vw}
  #vivoAviso[hidden]{display:none}
  /* con la barra de la sala abajo, el aviso sale arriba para no taparla */
  body.con-sala #vivoAviso{bottom:auto;top:56px}
  #vivoAviso button{font:inherit;color:#12303A;background:#F4B51E;border:0;border-radius:10px;padding:6px 12px;cursor:pointer}
  #vivoAviso button:focus-visible{outline:3px solid #fff;outline-offset:2px}
  /* el menú lateral deja sitio abajo para la barra de la sala */
  body.con-sala #lado{padding-bottom:72px}
  #vivoChip .ok.hecho{background:#F4B51E;color:#12303A}
  /* el profe ocultó el menú al estudiante */
  body.vivo-sin-menu #lado{display:none!important}
  body.vivo-sin-menu #bMenu{cursor:default}
  /* AUD3-11: indicador de conexión (punto + texto corto; sincronizado = solo el punto) */
  .red{display:inline-flex;align-items:center;gap:5px;font:600 12px/1 system-ui,'Segoe UI',sans-serif;vertical-align:middle}
  .red i{width:8px;height:8px;border-radius:50%;background:#3FCB7E;flex:none}
  .red--reco i,.red--pend i,.red--prep i{background:#F4B51E}.red--sin i{background:#E5533D}.red--fin i{background:#9AA3B2}
  #vivoChip .red{margin-left:6px;opacity:.9}
  #vivoChip .red--ok span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  #vivoChip.plegado.red-reco .x::after,#vivoChip.plegado.red-pend .x::after,#vivoChip.plegado.red-prep .x::after{background:#F4B51E}
  #vivoChip.plegado.red-sin .x::after{background:#E5533D}
  #vivoRed{position:fixed;left:10px;bottom:10px;z-index:18;background:#12303Acc;color:#fff;border-radius:999px;padding:5px 9px;box-shadow:0 2px 8px #0003;pointer-events:none}
  #vivoRed.red--ok{padding:5px;opacity:.75}
  #vivoRed.red--ok span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  /* ---- Casita y «Empezar clase» en la barra de arriba (Arley, 2-ene-2027) ----
     En los tableros estilo libro ya no hay botón abajo: con la clase abierta, el mismo botón dice «En clase» y
     despliega debajo #vivoChip.arriba (copiar el enlace, ver como estudiante, cerrar). */
  #barra .vb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:32px;padding:0 14px;border-radius:16px;border:1px solid #1769AA;
    background:#1769AA;color:#fff;font:bold 14px/1 Arial,Helvetica,sans-serif;text-decoration:none;white-space:nowrap;cursor:pointer}
  #barra .vb:hover{background:#12578E;border-color:#12578E}
  #barra .vb:focus-visible{outline:3px solid #F4B51E;outline-offset:2px}
  #barra .vb:disabled{opacity:.7;cursor:progress}
  #barra .vb[hidden]{display:none}
  #barra #vivoCasa{width:36px;padding:0;background:#fff;border-color:#B9C6D3;color:#102A43}
  #barra #vivoCasa:hover{background:#F2F7FC;border-color:#1769AA;color:#1769AA}
  #barra #vivoEmpezar.en{background:#fff;color:#102A43;border-color:#B9C6D3}
  #barra #vivoEmpezar.en:hover{border-color:#1769AA}
  #barra #vivoEmpezar i{width:9px;height:9px;border-radius:50%;background:#2E9E62;flex:none}
  #barra #vivoEmpezar:is(.red-reco,.red-pend,.red-prep) i{background:#F4B51E}
  #barra #vivoEmpezar.red-sin i{background:#E5533D}
  body.con-barra #barra>b{flex:1 1 0}
  #vivoChip.arriba{left:auto!important;bottom:auto;top:52px;right:12px;z-index:21;flex-direction:column;align-items:stretch;flex-wrap:nowrap!important;gap:4px;width:max-content;max-width:min(320px,calc(100vw - 24px))!important;
    padding:8px;border:1px solid #DCE5EE;border-radius:14px;background:#fff;color:#102A43;font:400 15px/1.35 Arial,Helvetica,sans-serif;box-shadow:0 18px 40px -16px rgba(16,42,67,.45);opacity:1}
  #vivoChip.arriba.plegado,#vivoChip.arriba[hidden]{display:none}
  #vivoChip.arriba button,#vivoChip.arriba a{min-height:40px;padding:8px 12px;gap:9px;background:transparent;color:inherit;text-align:left}
  #vivoChip.arriba button:hover,#vivoChip.arriba a:hover{background:#F2F7FC}
  #vivoChip.arriba .txt,#vivoChip.arriba .la-quienes{padding:6px 12px;font-weight:400;opacity:1;color:#526174}
  #vivoChip.arriba .txt b{color:#102A43}
  #vivoChip.arriba .la-quienes:empty{display:none}
  #vivoChip.arriba .red{margin-left:0;color:inherit;font-family:inherit}
  #vivoChip.arriba .sale{color:#A93226;border-top:1px solid #DCE5EE;border-radius:0 0 10px 10px}
  #vivoChip.arriba .rojo{background:#C0392B;color:#fff}#vivoChip.arriba .rojo:hover{background:#A93226}
  #vivoChip.arriba .ok.hecho{background:#E3F4E4;color:#102A43}
  /* celular o panel angosto: los dos botones quedan solo con su icono (el nombre sigue para el lector de pantalla) */
  @media (max-width:560px){
    #barra .vb{width:40px;height:34px;padding:0}
    #barra #vivoCasa{width:36px}
    #barra #vivoEmpezar span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
    #barra #vivoEmpezar.en{width:40px;gap:3px}
    body.con-barra #vivo{width:10px;overflow:hidden}
    body.con-barra #barra{gap:6px}body.con-barra #barra .der{gap:6px}
    /* sin sitio para el título (está en la portada del tablero): sigue para el lector de pantalla */
    body.con-barra #barra>b{position:absolute;width:1px;height:1px;flex:none;clip:rect(0 0 0 0)}
    body.con-barra #cuenta{flex:1 1 auto;text-align:left;min-width:30px}
  }
  @media (max-width:340px){body.con-barra #lenguas{gap:0}body.con-barra #lenguas button{width:36px}}
  @media print{#vivoChip,#vivoAviso,#vivoRed{display:none}}`;
  function estilos() {
    let st = document.getElementById('vivoStyle');
    if (!st) { st = document.createElement('style'); st.id = 'vivoStyle'; document.head.appendChild(st); }
    st.textContent = CSS;
  }

  /* Aviso flotante. ms = 0 lo deja fijo; boton = { texto, accion } añade un botón. */
  function avisar(t, ms = 4000, boton) {
    let a = document.getElementById('vivoAviso');
    if (!a) { a = document.createElement('div'); a.id = 'vivoAviso'; a.setAttribute('role', 'status'); a.setAttribute('aria-live', 'polite'); document.body.appendChild(a); }
    a.textContent = t;
    if (boton) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = boton.texto;
      b.onclick = () => { a.hidden = true; boton.accion(); };
      a.appendChild(b);
    }
    /* justo debajo de la barra de arriba, sin pisar sus botones (la barra crece con la pantalla) */
    const br = document.body.classList.contains('con-barra') && document.getElementById('barra');
    a.style.top = br ? Math.round(br.getBoundingClientRect().bottom + 12) + 'px' : ''; if (br) a.style.bottom = 'auto';
    a.hidden = false; clearTimeout(a._t);
    if (ms > 0) a._t = setTimeout(() => { a.hidden = true; }, ms);
  }
  const callarAviso = () => { const a = document.getElementById('vivoAviso'); if (a) { clearTimeout(a._t); a.hidden = true; } };
  const idNuevo = () => { const A = 'abcdefghjkmnpqrstuvwxyz23456789'; return [...crypto.getRandomValues(new Uint8Array(10))].map(x => A[x % A.length]).join(''); };
  async function copiar(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} ta.remove(); return ok;
    }
  }

  /* ---------- menú lateral del estudiante ---------- */
  /* Por defecto, oculto: el profe conduce la clase (pestañas, páginas, secciones) y
     el estudiante solo resuelve los ejercicios; además gana pantalla en el celular. */
  const MENU_DEFECTO_OCULTO = true;
  const menuOculto = () => MENU_DEFECTO_OCULTO;   // el menú del estudiante ya no se muestra (Arley, 20 dic. 2026)
  let _plegadoPorVivo = false;   // el menú estaba abierto y lo cerró vivo.js
  function plegarLado() {
    const app = document.getElementById('app');
    if (app && !app.classList.contains('plegado')) { app.classList.add('plegado'); _plegadoPorVivo = true; }
    const b = document.getElementById('bMenu');
    if (b && b.getAttribute('aria-expanded') === 'true') b.setAttribute('aria-expanded', 'false');
  }
  let _obs = null;
  function bloquearMenu(on, abrirAlSoltar) {
    const antes = MENU_BLOQ;
    MENU_BLOQ = !!on;
    if (!document.body) return;
    document.body.classList.toggle('vivo-sin-menu', MENU_BLOQ);
    const b = document.getElementById('bMenu');
    if (MENU_BLOQ) {
      plegarLado();
      if (b && b.getAttribute('aria-disabled') !== 'true') {
        b.setAttribute('aria-disabled', 'true');
        b.setAttribute('data-vivo-title', b.getAttribute('title') || '');
        b.setAttribute('title', bi('Tu profe tiene el menú cerrado durante la clase.'));
      }
      /* si el tablero intenta abrirlo por su cuenta (o lo sincroniza), se vuelve a plegar */
      if (!_obs && typeof MutationObserver === 'function') {
        _obs = new MutationObserver(() => {
          if (!MENU_BLOQ) return;
          if (document.body && !document.body.classList.contains('vivo-sin-menu')) document.body.classList.add('vivo-sin-menu');
          plegarLado();
        });
        _obs.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-expanded'] });
      }
    } else {
      if (_obs) { _obs.disconnect(); _obs = null; }
      if (b && b.getAttribute('aria-disabled') === 'true') {
        b.removeAttribute('aria-disabled');
        const t = b.getAttribute('data-vivo-title'); b.removeAttribute('data-vivo-title');
        if (t) b.setAttribute('title', t); else b.removeAttribute('title');
      }
      /* el profe acaba de mostrarlo: se abre una vez y el estudiante lo puede volver a cerrar.
         Al cargar, si vivo.js lo había cerrado por precaución, se deja como estaba. */
      const devolver = antes && (abrirAlSoltar || _plegadoPorVivo);
      _plegadoPorVivo = false;
      if (devolver) {
        const app = document.getElementById('app');
        if (app) app.classList.remove('plegado');
        if (b && b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', 'true');
      }
    }
  }
  /* Bloqueo del botón del logo (#bMenu) y de la tecla S, antes que el tablero los vea:
     escuchas en fase de captura sobre window, registradas antes que las del tablero. */
  const esCampo = t => !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ''));
  const frena = e => { e.preventDefault(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); e.stopPropagation(); };
  function vigilaMenuAlumno(e) {
    if (!MENU_BLOQ) return;
    const t = e.target;
    const el = t && t.closest ? t.closest('#bMenu, [aria-controls="lado"]') : null;
    if (!el) return;
    frena(e);
    if (e.type === 'click') avisar(bi('Tu profe tiene el menú cerrado durante la clase.'), 2500);
  }
  function teclaMenuAlumno(e) {
    if (!MENU_BLOQ || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key !== 's' && e.key !== 'S') return;
    if (esCampo(e.target)) return;
    frena(e);
  }
  if (SALA && typeof window.addEventListener === 'function') {
    window.addEventListener('click', vigilaMenuAlumno, true);
    window.addEventListener('keydown', teclaMenuAlumno, true);
  }
  /* El estudiante que llega por el cargador (window.LA_PROFE === false) o la vista de prueba
     empiezan con el menú cerrado, sin esperar a Firebase, para que no se vea un instante. */
  const pareceAlumno = () => !!SALA && (COMO_ALUMNO || window.LA_PROFE === false);

  /* ---------- fin de la clase en la pantalla del estudiante ---------- */
  const FIN_AHORA = 'Tu profe cerró la clase. ¡Hasta la próxima!';
  const FIN_YA = 'Esta sala ya cerró.';
  function cerrarPantalla(ahora) {
    if (CERRADA) return;
    CERRADA = true;
    MENU_BLOQ = false;
    if (_obs) { _obs.disconnect(); _obs = null; }
    apagarEscuchas();
    /* 25-dic-2026 (Arley): la clase no termina en un callejón. Si el tablero trae el botón de su práctica (el botón
       lima de la misión), la pantalla de cierre lo conserva, con su mismo texto en la lengua de la clase. Solo cuando
       el profe acaba de cerrar: quien llega con un enlace viejo no tiene tablero ni botón. */
    let practica = null;
    if (ahora) {
      try {
        const a = document.querySelector('main a[href*="estudiantes.html?t="]');
        const u = a && new URL(a.getAttribute('href'), location.href);
        const t = u ? (u.searchParams.get('t') || '').replace(/[^a-z0-9-]/gi, '') : '';
        if (t && /(^|\/)estudiantes\.html$/.test(u.pathname)) {
          const l = String(document.documentElement.lang || '').slice(0, 2).toLowerCase();
          practica = { href: 'estudiantes.html?t=' + t + (l === 'en' || l === 'pt' ? '&l=' + l : ''), texto: (a.textContent || '').trim().slice(0, 60) };
        }
      } catch (e) { /* sin botón de práctica: la pantalla queda como siempre */ }
    }
    /* la clave del tablero ya no sirve en esta pestaña */
    ses.del('la-clave:' + NOMBRE);
    window.LA_CLAVE = undefined;
    /* se borra el tablero descifrado: cuerpo entero y scripts/estilos de la cabeza */
    if (document.head) document.head.querySelectorAll('script, style, link, template, noscript').forEach(n => n.remove());
    Array.from(document.body.attributes || []).forEach(a => document.body.removeAttribute(a.name));
    document.body.replaceChildren();
    try { document.title = "Clase terminada · Lingua's Academy"; } catch (e) {}
    const st = document.createElement('style'); st.id = 'vivoStyle';
    /* diseño del sitio (opción B «Hoja de libro», Arley 21-dic): barra blanca, fondo azul muy claro, tarjeta blanca con línea amarilla, Arial */
    st.textContent = 'html,body{height:100%;margin:0}' +
      'body{display:grid;place-items:center;background:#F2F7FC;color:#1d1d1f;font:400 16px/1.55 Arial,Helvetica,sans-serif;padding:84px 20px 24px;box-sizing:border-box;' +
      'background-image:linear-gradient(#fff 0 60px,#DCE5EE 60px 61px,transparent 61px);background-repeat:no-repeat}' +
      '#vivoFin{width:min(100%,480px);box-sizing:border-box;text-align:center;display:grid;gap:12px;justify-items:center;background:#fff;border-radius:16px;border-top:6px solid #ffd93b;' +
      'box-shadow:0 24px 50px -24px rgba(0,0,0,.35),0 0 0 1px #e6e6e6;padding:32px 28px 28px}' +
      '#vivoBarra{position:fixed;top:0;left:0;right:0;height:60px;display:flex;align-items:center;gap:12px;padding:0 24px;color:#102A43;font:700 18px/1 Arial,Helvetica,sans-serif}#vivoBarra img{width:38px;height:38px}' +
      '#vivoFin .marca{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#d6ecf8;color:#1565b0;font:700 22px/1 Arial,sans-serif}#vivoFin h1{font:700 clamp(22px,3.4vw,26px)/1.25 Arial,Helvetica,sans-serif;margin:4px 0 0;color:#1d1d1f}' +
      '#vivoFin a.practica{display:inline-block;margin-top:6px;padding:10px 22px;border-radius:999px;background:#c6ef3c;color:#102A43;font:700 16px/1.3 Arial,Helvetica,sans-serif;text-decoration:none}' +
      '#vivoFin a.practica:hover{background:#b5e01f}#vivoFin a.practica:focus-visible{outline:3px solid #1565b0;outline-offset:3px}' +
      '#vivoFin p{margin:0;color:#5f6368}#vivoFin p[lang]{font-size:15px;color:#1565b0;border-top:1px solid #e6e6e6;padding-top:12px;margin-top:4px;width:100%}';
    document.head.appendChild(st);
    const fin = document.createElement('main');
    fin.id = 'vivoFin'; fin.setAttribute('role', 'alert');
    const barra = document.createElement('header'); barra.id = 'vivoBarra';
    const img = document.createElement('img'); img.setAttribute('src', 'logo.svg'); img.setAttribute('alt', '');
    barra.appendChild(img); barra.appendChild(document.createTextNode("Lingua's Academy"));
    document.body.appendChild(barra);
    const marca = document.createElement('span'); marca.className = 'marca'; marca.setAttribute('aria-hidden', 'true'); marca.textContent = '\u2713';
    const h = document.createElement('h1'); h.textContent = ahora ? FIN_AHORA : FIN_YA;
    const p = document.createElement('p');
    p.textContent = ahora ? 'Ya puedes cerrar esta pestaña.' : 'Si quieres volver a entrar, pídele a tu profe un enlace nuevo.';
    fin.appendChild(marca); fin.appendChild(h); fin.appendChild(p);
    const t1 = trad(h.textContent), t2 = trad(p.textContent);
    if (t1) {
      const pt = document.createElement('p');
      pt.setAttribute('lang', lenguaAviso() === 'pt' ? 'pt-BR' : 'en');
      pt.textContent = t1 + ' ' + t2;
      fin.appendChild(pt);
    }
    if (practica && practica.texto) {
      const a = document.createElement('a');
      a.className = 'practica'; a.setAttribute('href', practica.href); a.textContent = practica.texto;
      fin.appendChild(a);
    }
    document.body.appendChild(fin);
    /* Los scripts del tablero siguen vivos en memoria: sus escuchas de teclado y clic ya no deben
       tocar nada (fallarían sobre elementos borrados), y sus cronómetros se detienen. */
    if (typeof window.addEventListener === 'function') {
      const corta = e => { const t = e.target; if (!(t && t.closest && t.closest('#vivoFin'))) e.stopImmediatePropagation(); };
      ['keydown', 'keyup', 'keypress', 'click', 'input', 'pointerdown'].forEach(tipo => window.addEventListener(tipo, corta, true));
    }
    try {
      const tope = setTimeout(() => {}, 0);
      if (typeof tope === 'number') for (let i = tope; i > 0 && tope - i < 100000; i--) { clearTimeout(i); clearInterval(i); }
    } catch (e) {}
  }

  /* ---------- lo que se escucha de la sala: cierre, menú y conexión ---------- */
  let _vigilando = false;
  const alCambiarMenu = [];
  let MENU_OCULTO = MENU_DEFECTO_OCULTO;
  function vigilar(S) {
    if (_vigilando || CERRADA) return;
    _vigilando = true;
    if (S.profe) bloquearMenu(false);   // el menú del profe nunca se bloquea
    if (S.cerrada) { if (S.profe) return; cerrarPantalla(false); return; }
    if (!S.existe) { bloquearMenu(false); return; }
    /* 0 · a las 12 h la sala se cierra sola: el profe la marca cerrada (se borra todo) y el estudiante sale */
    const falta = S.vence - Date.now();
    if (falta < 2147483647) setTimeout(() => {
      if (CERRADA) return;
      if (S.profe) {
        CERRADA = true; apagarEscuchas();
        cerrarSalaEnFirebase(S).catch(() => {}).then(() => {
          ses.set('la-vivo-aviso', 'La sala se cerró sola: pasaron 12 horas desde que la abriste.');
          location.href = sinSala();
        });
      } else cerrarPantalla(true);
    }, Math.max(0, falta));
    /* 1 · cierre en tiempo real */
    escucha(S.raiz.child('cerrada'), 'value', s => {
      if (s.val() !== true || CERRADA) return;
      if (S.profe) {
        /* otra pestaña del profe cerró la sala: esta vuelve al tablero sin sala */
        CERRADA = true; apagarEscuchas();
        ses.set('la-vivo-aviso', 'La sala se cerró.');
        location.href = sinSala();
      } else {
        cerrarPantalla(true);
      }
    }, () => {});
    /* 2 · menú lateral del estudiante (el valor llega enseguida; mientras, vale el bloqueo previo) */
    let primera = true;
    escucha(S.raiz.child('ajustes').child('menuOculto'), 'value', s => {
      if (CERRADA) return;
      MENU_OCULTO = menuOculto(s.val());
      if (!S.profe) bloquearMenu(MENU_OCULTO, !primera);
      primera = false;
      alCambiarMenu.slice().forEach(f => { try { f(MENU_OCULTO); } catch (e) { console.error(e); } });
    }, () => {});
    /* 3 · conexión: aviso si se cae a mitad de clase y cuando vuelve */
    let estuvo = false, caido = false, tCaida = null;
    RED.activa = true; pintaRed();
    /* 6.2: al volver a la pestaña, despertar el equipo o recuperar la red, si la conexión quedó dormida se reactiva;
       si el navegador devuelve la página congelada (bfcache), se recarga: «Preparando tu clase…» evita el salto */
    const despierta = () => { if (!CERRADA && !RED.con) { try { S.db.goOnline(); } catch (e) {} } };
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('online', despierta);
      window.addEventListener('pageshow', e => { if (e.persisted && !CERRADA) location.reload(); });
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') despierta(); });
    }
    setTimeout(() => { if (!RED.listo) { RED.listo = true; pintaRed(); } }, 12000);   /* por si el tablero nunca avisa */
    if (typeof window.addEventListener === 'function') { window.addEventListener('online', pintaRed); window.addEventListener('offline', pintaRed); }
    escucha(S.db.ref('.info/connected'), 'value', s => {
      if (CERRADA) return;
      if (RED.con && !s.val()) { RED.cayoEn = Date.now(); clearTimeout(RED.tReco); RED.tReco = setTimeout(pintaRed, TOLERA_RED + 50); }
      RED.con = !!s.val();
      if (s.val()) {
        clearTimeout(tCaida); tCaida = null;
        if (caido) avisar(bi('Conexión recuperada.'), 3000);
        estuvo = true; caido = false;
      } else if (estuvo && !tCaida) {
        tCaida = setTimeout(() => { tCaida = null; caido = true; RED.caido = true; pintaRed(); if (!CERRADA) avisar(bi('Sin conexión con la sala. Reconectando…'), 0); }, 4000);
      }
      RED.estuvo = estuvo; RED.caido = caido;
      pintaRed();
    }, () => {});
  }

  /* El profe cierra la sala: un solo cambio atómico marca «cerrada» y borra la clave,
     el estado guardado, la presencia y los mensajes. Las reglas impiden reabrirla. */
  function cerrarSalaEnFirebase(S) {
    const borrar = ['clave', 'ajustes', 'd', 'pres', 'ev'];
    if (typeof S.raiz.update === 'function') {
      const cambios = { cerrada: true };
      borrar.forEach(k => { cambios[k] = null; });
      return S.raiz.update(cambios);
    }
    return S.raiz.child('cerrada').set(true)
      .then(() => Promise.all(borrar.map(k => S.raiz.child(k).remove().catch(() => {}))));
  }

  /* ---------- barra flotante del profe ---------- */
  function chip() {
    estilos();
    if (pareceAlumno()) bloquearMenu(MENU_DEFECTO_OCULTO);
    let c = document.getElementById('vivoChip');
    if (!c) { c = document.createElement('div'); c.id = 'vivoChip'; document.body.appendChild(c); }
    c.setAttribute('role', 'region');
    c.setAttribute('aria-label', 'Sala en vivo');
    document.body.classList.add('con-sala');
    const urlCat = (() => {
      if (window.LA_CATALOGO) return window.LA_CATALOGO;
      return ses.get('la-catalogo') || 'tableros.html';
    })();
    const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    /* Arley, 2-ene-2027: en los tableros con barra (estilo libro) la casita y «Empezar clase» van arriba y abajo no queda nada */
    const barra = document.getElementById('barra');
    const volverHtml = barra ? '' : '<a class="volver" href="' + esc(urlCat) + '" title="Volver al catálogo de tableros">← Catálogo</a>';
    const cerrarX = barra ? '' : '<button class="x" type="button" aria-label="Ocultar la barra de la sala" title="Ocultar">' + ico('x') + '</button>';
    let fija = false;   /* en la barra: el aviso que no se puede plegar (sala cerrada o sin conexión) */
    const alX = fn => { const x = c.querySelector('.x'); if (x) x.onclick = fn; };
    if (barra) { c.className = 'arriba plegado'; c.hidden = false; }
    let esProfeChip = window.LA_PROFE === true;
    /* Plegada: queda solo el botón redondo de la sala (lo demás, también el «Estudiante» de abrir.js,
       se esconde con CSS). Se recuerda en la pestaña, para que al recargar no vuelva a abrirse. */
    const PK = 'la-vivo-abierta';   /* '1' = el profe la dejó abierta; si no, arranca plegada */
    const marcaPlegado = si => {
      const e = barra && document.getElementById('vivoEmpezar');
      if (e && SALA) e.setAttribute('aria-expanded', String(!si));
      if (barra && !si) ubica();
      c.classList.toggle('plegado', si);
      c.classList.toggle('en-vivo', si && !!SALA);
      document.body.classList.toggle('vivo-plegado', si);
      document.body.classList.toggle('vivo-abierta', !si && c.isConnected);
    };
    const plegar = () => {
      if (barra) { marcaPlegado(true); ses.del(PK); return; }
      c.innerHTML = (esProfeChip ? volverHtml : '') + '<button class="x" type="button" title="Sala en vivo: mostrar los controles" aria-label="' + (SALA ? 'Sala en vivo abierta: mostrar los controles' : 'Mostrar la sala en vivo') + '" aria-expanded="false">' + ico('radio', 20) + '</button>';
      marcaPlegado(true);
      pintaRed();
      ses.del(PK);
      c.querySelector('.x').onclick = () => { ses.set(PK, '1'); marcaPlegado(false); pintar(); const p = c.querySelector('button,a'); if (p && p.focus) p.focus(); };
    };
    const quitaChip = () => {
      if (barra) { barra.querySelectorAll('.vb').forEach(b => b.remove()); document.body.classList.remove('con-barra'); }
      c.remove(); document.body.classList.remove('con-sala', 'vivo-abierta', 'vivo-plegado'); };
    /* el menú de la clase cuelga del botón «En clase», con la escala del tablero */
    function ubica() {
      const e = document.getElementById('vivoEmpezar');
      const r = (e && !e.hidden ? e : barra).getBoundingClientRect(), s = Number(getComputedStyle(document.documentElement).getPropertyValue('--esc')) || 1;
      const ancho = (c.offsetWidth || 300) * s;
      c.style.top = Math.round(r.bottom + 8) + 'px';
      c.style.right = Math.round(Math.max(8, Math.min(innerWidth - r.right, innerWidth - ancho - 8))) + 'px';
      c.style.transform = s === 1 ? '' : 'scale(' + s + ')'; c.style.transformOrigin = '100% 0';
    }
    /* Los dos botones de la barra. modo: 'profe' (empezar), 'clase' (sala abierta), 'visita' (sin cuenta de profe), 'nada' (solo la casita) */
    function arriba(modo) {
      if (!barra) return;
      document.body.classList.add('con-barra');
      let casa = document.getElementById('vivoCasa'), b = document.getElementById('vivoEmpezar');
      if (!casa) {
        casa = document.createElement('a'); casa.id = 'vivoCasa'; casa.className = 'vb'; casa.setAttribute('data-la-casa', '');
        casa.innerHTML = ico('casa', 20); barra.insertBefore(casa, barra.firstChild);
      }
      const l = String(document.documentElement.lang || '').slice(0, 2), visita = modo === 'visita';
      const T = (visita && { en: ['Go to the home page', 'Sign in as a teacher'], pt: ['Ir para a página inicial', 'Entrar como professor'] }[l]) || [visita ? 'Ir a la página de inicio' : 'Ir a mi inicio', 'Entrar como profe'];
      casa.setAttribute('href', visita ? './' : 'panel.html'); casa.title = T[0]; casa.setAttribute('aria-label', T[0]);
      if (b && (b.tagName === 'A') !== visita) { b.remove(); b = null; }
      if (!b) {
        b = document.createElement(visita ? 'a' : 'button'); b.id = 'vivoEmpezar';
        if (!visita) b.type = 'button';
        const der = barra.querySelector('.der');
        if (der && der.parentNode === barra) barra.insertBefore(b, der); else barra.appendChild(b);
      }
      b.className = 'vb' + (visita ? ' entra' : modo === 'clase' ? ' en' : ' abre'); b.hidden = modo === 'nada'; b.disabled = false;
      b.toggleAttribute('data-la-empezar', !visita);
      if (visita) {
        b.setAttribute('href', 'entrar.html?volver=' + encodeURIComponent(location.pathname.split('/').pop() || ''));
        b.title = T[1]; b.innerHTML = ico('radio') + '<span>' + T[1] + '</span>';
      } else if (modo === 'clase') {
        b.title = 'Clase en vivo abierta: copiar el enlace, ver como estudiante o cerrar';
        b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'vivoChip');
        b.innerHTML = '<i aria-hidden="true"></i><span>En clase</span>' + ico('abajo', 16);
        b.onclick = () => {
          if (c.getAttribute('role') === 'alertdialog') return;   /* la pregunta de cerrar se responde, no se esconde */
          if (!c.classList.contains('plegado')) { plegar(); return; }
          callarAviso(); marcaPlegado(false); const p = c.querySelector('button'); if (p) p.focus();
        };
      } else {
        b.title = 'Abre la clase en vivo y copia el enlace para tu estudiante';
        b.innerHTML = ico('radio') + '<span>Empezar clase</span>';
        b.onclick = empezar;
      }
    }
    const txtEmpezar = b => { b.disabled = false; b.innerHTML = ico('radio') + (barra ? '<span>Empezar clase</span>' : 'Abrir sala en vivo'); };
    async function empezar(e) {
      /* no se pudo leer el avance guardado del estudiante: la sala arrancaría en blanco y lo pisaría */
      if (window.LA_AVANCE && window.LA_AVANCE.sinLeer) { avisar('No se pudo leer el avance guardado. Recarga la página antes de ' + (barra ? 'empezar la clase.' : 'abrir la sala.'), 8000); return; }
      const b = e.currentTarget; b.disabled = true;
      /* el enlace se copia dentro del mismo clic (después de esperar a la base, el navegador ya no lo permite): el código de la sala se decide antes */
      const pedido = idNuevo(), copiando = barra ? copiar(enlaceAlumno(pedido)) : null;
      b.innerHTML = '<span>' + (barra ? 'Abriendo la clase…' : 'Creando la sala…') + '</span>';
      try {
        const F = await firebaseListo();
        /* tablero protegido: la sala recibe la clave para que el estudiante pueda abrirlo */
        const k = window.LA_CLAVE || ses.get('la-clave:' + NOMBRE);
        /* la sala arranca donde va el tablero (avance.js), no desde cero */
        let d = null;
        if (window.LA_AVANCE) {
          const docs = await window.LA_AVANCE.todo(), t = Date.now(); d = {};
          docs.forEach((j, clave) => { d[clave] = { j, t }; });
          if (!docs.size) d = null;
        }
        /* la misma creación que la clase del panel (LA_FB.sala, fb.js): dueño, «creada» del servidor, clave y avance */
        const id = await SALA_FB.crear(F.db, F.uid, F.TS, { id: pedido, clave: k, d });
        if (barra) {
          let ok = await copiando;
          if (id !== pedido) ok = await copiar(enlaceAlumno(id));   /* un fb.js anterior, en la caché, pone su propio código */
          ses.set('la-vivo-enlace', id + (ok ? ':si' : ':no'));
        } else ses.set(PK, '1');   /* la sala nueva se abre con los controles a la vista («Copiar enlace del estudiante») */
        irCon(location.pathname + '?sala=' + id + (conAvance() ? '&con=' + conAvance() : ''), 'Preparando tu clase…');
      } catch (err) {
        console.error(err); txtEmpezar(b);
        avisar(barra ? 'No se pudo abrir la clase y el enlace copiado no sirve. Revisa la conexión y toca otra vez «Empezar clase».' : 'No se pudo crear la sala. Revisa la conexión e inténtalo otra vez.', barra ? 8000 : 4000);
      }
    }
    if (barra) {
      /* tocar fuera o Escape cierra el menú de la clase; la pregunta de cerrar la sala no */
      const suelta = () => SALA && !c.classList.contains('plegado') && c.getAttribute('role') !== 'alertdialog' && !!c.querySelector('.sale');
      document.addEventListener('pointerdown', e => { if (suelta() && !e.target.closest('#vivoChip,#vivoEmpezar')) plegar(); }, true);
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && suelta()) { plegar(); const b = document.getElementById('vivoEmpezar'); if (b) b.focus(); } });
      window.addEventListener('resize', () => { if (!c.classList.contains('plegado')) setTimeout(ubica, 60); });
      document.addEventListener('la:avance-fallo', () => avisar('El avance no se está guardando. Recarga la página.', 8000));
      if (esProfeChip && !pareceAlumno()) arriba(SALA ? 'clase' : 'profe');
    }
    const pide = ses.get('la-vivo-aviso');
    if (pide) { ses.del('la-vivo-aviso'); avisar(pide, 5000); }

    async function pintar() {
      if (CERRADA) { quitaChip(); return; }
      if (!SALA) {
        /* solo un profe con acceso aprobado puede abrir una sala */
        let profe = false;
        try { profe = await profeAprobado(); } catch (e) {
          console.warn('[vivo] sin conexión:', e);
          if (barra) { if (esProfeChip) arriba('profe'); return; }   /* «Empezar clase» vuelve a intentarlo y avisa si no puede */
          c.innerHTML = (esProfeChip ? volverHtml : '') + '<button class="reint" type="button">' + ico('recargar') + 'Sala en vivo: sin conexión. Reintentar</button>' + cerrarX;
          c.querySelector('.reint').onclick = () => { c.querySelector('.reint').textContent = 'Conectando…'; pintar(); };
          c.querySelector('.x').onclick = plegar;
          return;
        }
        if (!profe) {
          esProfeChip = false;
          if (barra) {
            arriba('visita');
            if (!c.dataset.visita) { c.dataset.visita = '1'; document.addEventListener('libro:pintado', () => { if (!esProfeChip) arriba('visita'); }); }
            return;
          }
          const volver = encodeURIComponent(location.pathname.split('/').pop() || '');
          c.innerHTML = '<a class="entra" href="entrar.html?volver=' + volver + '">Entrar como profe para abrir una sala</a>' + cerrarX;
          c.querySelector('.x').onclick = plegar;
          /* auditoría 22-dic (§4.2): sin cuenta de profe (la clase gratuita) la barra se lee en la lengua del tablero */
          const visita = () => {
            const en = c.querySelector('.entra'), x = c.querySelector('.x');
            if (!en || !x || esProfeChip) return;
            const l = String(document.documentElement.lang || '').slice(0, 2);
            const T = { en: ['Sign in as a teacher to open a live class', 'Hide the class bar', 'Hide'], pt: ['Entrar como professor para abrir uma sala', 'Ocultar a barra da sala', 'Ocultar'] }[l]
              || ['Entrar como profe para abrir una sala', 'Ocultar la barra de la sala', 'Ocultar'];
            en.textContent = T[0]; x.setAttribute('aria-label', T[1]); x.title = T[2];
          };
          visita();
          if (!c.dataset.visita) { c.dataset.visita = '1'; document.addEventListener('libro:pintado', visita); }
          return;
        }
        esProfeChip = true;
        if (barra) { arriba('profe'); return; }
        c.innerHTML = volverHtml + '<button class="rojo abre" type="button">' + ico('radio') + 'Abrir sala en vivo</button>' + cerrarX;
        alX(plegar);
        c.querySelector('.abre').onclick = empezar;
        return;
      }
      let S; try { S = await sala(); } catch (e) {
        console.warn('[vivo] sala sin conexión:', e); _sala = null;
        if (!esProfeChip) bloquearMenu(false);
        /* si el tablero no logró conectarse, solo una recarga lo vuelve a enlazar con la sala */
        c.innerHTML = (esProfeChip ? volverHtml : '') + '<button class="reint" type="button">' + ico('recargar') + esc(esProfeChip ? 'Sin conexión con la sala. Reintentar' : bi('Sin conexión con la sala. Reintentar')) + '</button>';
        c.querySelector('.reint').onclick = () => location.reload();
        fija = true;   /* sin conexión: «Reintentar» queda a la vista */
        return;
      }
      if (!S.profe) {
        quitaChip();
        if (!S.existe) { bloquearMenu(false); avisar(bi('Esta sala no existe o ya cerró. Pídele a tu profe un enlace nuevo.'), 8000); }
        else vigilar(S);
        return;
      }
      esProfeChip = true;
      if (S.cerrada) {
        /* vencida y sin marcar: el profe la marca cerrada, así se borran su clave y su contenido */
        if (S.vencida && !S.marcada) cerrarSalaEnFirebase(S).catch(() => {});
        c.innerHTML = volverHtml + '<span class="txt">' + (S.vencida && !S.marcada ? 'Esta sala se cerró sola: pasaron 12 horas desde que la abriste.' : 'Esta sala ya cerró.') + '</span><button class="sinsala" type="button">Volver al tablero sin sala</button>';
        c.querySelector('.sinsala').onclick = () => { location.href = sinSala(); };
        if (barra) { arriba('nada'); fija = true; }   /* sala cerrada: se dice a la vista, con la salida */
        return;
      }
      vigilar(S);
      arriba('clase');
      pintaSala(S);
    }

    function pintaSala(S) {
      c.innerHTML = volverHtml +
        '<span class="txt">' + (barra ? 'Clase en vivo' : 'Sala <b>' + SALA + '</b>') + ' <span data-red role="status" aria-live="polite"></span></span>' +
        '<button class="ok cp" type="button">' + ico('copy') + 'Copiar enlace del estudiante</button>' +
        '<button class="prueba" type="button" title="Abre en otra pestaña lo que ve el estudiante">' + ico('eye') + 'Ver como estudiante</button>' +
        '<button class="sale" type="button" title="Termina la clase: el estudiante sale y el enlace deja de funcionar">' + (barra ? ico('power') + 'Terminar la clase' : 'Cerrar sala') + '</button>' +
        cerrarX;
      c.querySelector('.cp').onclick = async e => {
        const b = e.currentTarget || c.querySelector('.cp'), ok = await copiar(enlaceAlumno(SALA));
        if (ok) b.innerHTML = ico('check') + '¡Copiado!'; else b.textContent = enlaceAlumno(SALA);
        b.classList.toggle('hecho', ok);
        avisar(ok ? 'Enlace copiado. Pégalo en el chat de la clase.' : 'No se pudo copiar solo. Copia este enlace a mano: ' + enlaceAlumno(SALA), ok ? 3000 : 10000);
        clearTimeout(b._t); b._t = setTimeout(() => { b.innerHTML = ico('copy') + 'Copiar enlace del estudiante'; b.classList.remove('hecho'); }, 3000);
      };
      c.querySelector('.prueba').onclick = () => window.open(enlaceAlumno(SALA) + '&como=estudiante', '_blank');
      /* sin «Mostrar menú al estudiante» (Arley, 20 dic. 2026): su menú queda siempre oculto */
      c.querySelector('.sale').onclick = () => confirmaCierre(S);
      alX(plegar);
      pintaRed();
    }

    /* 25-dic-2026 (Arley): si lo de la clase no se está guardando a nombre de un estudiante, se dice antes de cerrar */
    const avisoSinGuardar = () => !conAvance() ? ' Esta clase no está a nombre de ningún estudiante: lo escrito no se guardará.'
      : !window.LA_AVANCE || window.LA_AVANCE.sinLeer ? ' El avance de esta clase no se está guardando.' : '';
    /* Confirmación propia (sin confirm() nativo): «Cancelar» tiene el foco y Escape cancela. */
    function confirmaCierre(S) {
      c.innerHTML = volverHtml +
        '<span class="txt" id="vivoPregunta">' + (barra ? '¿Terminar la clase? Tu estudiante saldrá' : '¿Cerrar la sala? Tu estudiante saldrá de la clase') + ' y el enlace dejará de funcionar.' +
        avisoSinGuardar() + '</span>' +
        '<button class="rojo si" type="button">' + ico('power') + (barra ? 'Sí, terminar' : 'Sí, cerrar la sala') + '</button>' +
        '<button class="no" type="button">Cancelar</button>';
      c.setAttribute('role', 'alertdialog');
      c.setAttribute('aria-describedby', 'vivoPregunta');
      const no = c.querySelector('.no'), si = c.querySelector('.si');
      const vuelve = () => {
        c.setAttribute('role', 'region'); c.removeAttribute('aria-describedby');
        c.removeEventListener('keydown', tecla);
        pintaSala(S);
        const b = c.querySelector('.sale'); if (b && b.focus) b.focus();
      };
      const tecla = e => { if (e.key === 'Escape') { e.preventDefault(); vuelve(); } };
      c.addEventListener('keydown', tecla);
      no.onclick = vuelve;
      if (no.focus) no.focus();
      si.onclick = async () => {
        c.removeEventListener('keydown', tecla);
        si.disabled = true; no.disabled = true;
        si.textContent = 'Cerrando la sala…';
        const cierre = cerrarSalaEnFirebase(S);
        let hecho = false;
        cierre.then(async () => {
          hecho = true;
          CERRADA = true; apagarEscuchas();
          ses.set('la-vivo-aviso', 'Sala cerrada. Tu estudiante ya salió de la clase.');
          /* el último cambio del avance se guarda antes de volver al tablero sin sala */
          if (window.LA_AVANCE) await window.LA_AVANCE.volcar().catch(() => {});
          irCon(sinSala(), 'Cerrando la sala…');
        }, err => {
          console.error(err);
          c.setAttribute('role', 'region'); c.removeAttribute('aria-describedby');
          pintaSala(S);
          avisar('No se pudo cerrar la sala. Revisa la conexión e inténtalo otra vez.', 8000);
        });
        /* sin conexión, el cambio espera en cola: la pestaña debe seguir abierta */
        setTimeout(() => {
          if (!hecho && !CERRADA) avisar('Sin conexión: la sala se cerrará en cuanto vuelva la conexión. No cierres esta pestaña.', 0);
        }, 8000);
      };
    }

    /* primero se pinta como siempre (ahí se decide si es el profe o el estudiante); solo el profe la ve plegada */
    pintar().then(() => {
      if (barra) { if (c.isConnected && !CERRADA) marcaPlegado(!fija); return; }
      /* plegada por defecto (8 dic. 2026, Arley): abierta solo si el profe la abrió o acaba de crear la sala */
      if (ses.get(PK) !== '1' && esProfeChip && c.isConnected && !CERRADA && !c.querySelector('.si')) plegar();
      else if (c.isConnected) marcaPlegado(false);
    }).catch(() => {});
    if (SALA) sala().then(S => {
      if (!S.profe || S.cerrada) return;
      if (!barra) { avisar('Sala abierta. Toca «Copiar enlace del estudiante» y pégalo en el chat de la clase.', 6000); return; }
      const recien = ses.get('la-vivo-enlace') || ''; ses.del('la-vivo-enlace');
      const copia = { texto: 'Copiar enlace', accion: async () => { const ok = await copiar(enlaceAlumno(SALA)); avisar(ok ? 'Enlace copiado. Pégalo en el chat de la clase.' : 'No se pudo copiar solo. Copia este enlace a mano: ' + enlaceAlumno(SALA), ok ? 3000 : 20000); } };
      if (recien === SALA + ':si') avisar('Clase abierta. El enlace ya está copiado: pégalo en el chat de la clase.', 7000);
      else if (recien === SALA + ':no') avisar('Clase abierta, pero el navegador no dejó copiar el enlace: ' + enlaceAlumno(SALA), 20000, copia);
      else avisar('Clase abierta. ¿Necesitas el enlace de tu estudiante?', 6000, copia);
    }).catch(() => {});
  }

  /* ---------- el estudiante no navega: solo el profe pasa de página ----------
     Defensa propia de vivo.js, además de la que trae el tablero: oculta Anterior, Inicio,
     Siguiente, Añadir y Vaciar, y frena las flechas ← → (salvo dentro de un campo de texto). */
  const NAV_ALUMNO = '#bAnt,#bSig,#bInicio,#bEditar,#bVaciar,.vaciar,#bHecha,.reini,.editbar,.herr';
  if (pareceAlumno() && typeof window.addEventListener === 'function') {
    const st = document.createElement('style');
    st.id = 'vivoAlumnoStyle';
    st.textContent = NAV_ALUMNO.split(',').map(x => 'body ' + x).join(',') + '{display:none!important}' +
      '.tabs button,.it,.flecha,.libro .nav button{pointer-events:none}' +
      /* 27-dic: en los tableros de niños .it es el renglón de un ejercicio, no una entrada del menú: ahí sí se toca */
      '.doble .it{pointer-events:auto}';
    (document.head || document.documentElement).appendChild(st);
    window.addEventListener('click', e => {
      if (CERRADA) return;
      const t = e.target;
      if (!t || !t.closest) return;
      const it = t.closest('.it');
      if (t.closest(NAV_ALUMNO + ',.tabs button') || (it && !it.closest('.doble'))) frena(e);
    }, true);
    window.addEventListener('keydown', e => {
      if (CERRADA || e.ctrlKey || e.metaKey || e.altKey || esCampo(e.target)) return;
      /* dentro de un juego (Lino) las flechas mueven al personaje: no se cortan */
      if ((e.target && e.target.closest && e.target.closest('.av-host, .juego-teclas')) || document.querySelector('#escena .av-esc, #lamina .av-esc, .doble.activa .av-esc')) return;
      if (/^(ArrowLeft|ArrowRight|PageUp|PageDown|Home|End)$/.test(e.key)) frena(e);
    }, true);
  }

  /* ---------- señalar en vivo: no se ve el puntero de nadie, solo lo que el profe señala ----------
     El PROFE selecciona con el ratón (arrastrando, doble clic en una palabra o triple clic en una
     línea) y el estudiante ve exactamente la misma selección, con el mismo color, en su pantalla.
     La selección viaja en la presencia de la sala como su primera y su última letra (ruta de nodos + posición)
     dentro de la lámina o de la ventana emergente, así coincide aunque las pantallas midan distinto. Se pinta
     texto por texto: pedir los recuadros de la selección entera devolvía también los de las cajas que abarca, y al
     subrayar varias frases el estudiante veía pintadas palabras que el profe no había tocado (25-dic-2026).
     Se borra cuando el profe hace clic en otro sitio o cambia de pestaña o de sección.
     Y con un CLIC en cualquier parte del tablero (25-dic-2026), un punto azul aparece un momento ahí, en las dos
     pantallas. Va atado a la letra o al lugar de la foto, no a la posición en la página: el texto se reacomoda en
     cada pantalla. Los botones, los campos y lo que solo ve el profe no llevan punto. */
  function punteros() {
    if (!SALA || typeof window.addEventListener !== 'function') return;
    const raiz = r => r === 'V' ? document.getElementById('popC') : (document.getElementById('lamina') || document.querySelector('.lamina') || document.getElementById('escena') || document.querySelector('main'));
    const COLOR = 'background-color:#7EBFE9;color:#1E3F2F';
    const st = document.createElement('style');
    st.id = 'vivoPunteroStyle';
    st.textContent = '::selection{' + COLOR + '}' +
      '.vivoSel{position:fixed;z-index:40;pointer-events:none;background:#7EBFE9;mix-blend-mode:multiply}' +
      '.vivoPunto{position:fixed;z-index:41;pointer-events:none;width:32px;height:32px;margin:-16px 0 0 -16px;box-sizing:border-box;border-radius:50%;border:2px solid #1565b0;background:rgba(21,101,176,.38);box-shadow:0 0 0 2px #fff;animation:vivoPunto .22s ease-out}' +
      '.vivoPunto.foto{border:5px solid #fff;background:#1565b0;box-shadow:0 0 0 4px #1565b0,0 2px 10px 4px rgba(0,0,0,.45)}' +
      '@keyframes vivoPunto{from{opacity:0;transform:scale(1.8)}}@media (prefers-reduced-motion:reduce){.vivoPunto{animation:none}}';
    (document.head || document.documentElement).appendChild(st);
    const capa = document.createElement('div');
    capa.setAttribute('aria-hidden', 'true');
    /* La ruta tiene que ser la misma en las dos pantallas: la capa de fondo que el tablero añade a la foto solo en
       pantallas estrechas (img.pz-fondo) no cuenta. Si contara, lo que el profe señala dentro de la foto le llegaba
       al estudiante corrido al elemento vecino (25-dic-2026; el mismo caso de los clics del 22-dic en libro.js). */
    const hijos = pa => [...pa.childNodes].filter(n => !(n.nodeType === 1 && n.classList && n.classList.contains('pz-fondo')));
    function ruta(el, root) { const a = []; while (el && el !== root) { const pa = el.parentNode; if (!pa) return null; const i = hijos(pa).indexOf(el); if (i < 0) return null; a.unshift(i); el = pa; } return el === root ? a : null; }
    function nodo(r, root) { let el = root; for (const i of r) { el = el && hijos(el)[i]; } return el || null; }
    /* los trozos de texto que abarca un rango, sin espacios sueltos ni lo que queda fuera de la raíz */
    function trozos(rg, root) {
      const l = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        if (!rg.intersectsNode(n)) continue;
        const i = n === rg.startContainer ? rg.startOffset : 0, f = n === rg.endContainer ? rg.endOffset : n.length;
        if (f > i && n.data.slice(i, f).trim()) l.push([n, i, f]);
      }
      return l;
    }
    const letras = l => l.map(t => t[0].data.slice(t[1], t[2])).join('').replace(/\s+/g, '');
    const huella = l => { const x = letras(l); return x.length + ':' + x.slice(0, 12) + x.slice(-12); };
    function codifica(sel) {
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
      const rg = sel.getRangeAt(0), base = rg.commonAncestorContainer;
      const el = base.nodeType === 1 ? base : base.parentElement;
      const r = el && el.closest('#popC') ? 'V' : 'L', root = raiz(r); if (!root) return null;
      const l = trozos(rg, root); if (!l.length) return null;
      const u = l[l.length - 1], a = ruta(l[0][0], root), b = ruta(u[0], root);
      return a && b ? { r, a: [a, l[0][1]], b: [b, u[2]], x: huella(l) } : null;
    }
    /* los mismos trozos en ESTA pantalla; null si aquí todavía no está el mismo texto (p. ej. está cambiando de lengua) */
    function decodifica(o) {
      const root = raiz(o.r); if (!root) return null;
      const na = nodo(o.a[0], root), nb = nodo(o.b[0], root); if (!na || !nb) return null;
      const lim = n => n.nodeType === 3 ? n.length : n.childNodes.length;
      try {
        const rg = document.createRange(); rg.setStart(na, Math.min(o.a[1], lim(na))); rg.setEnd(nb, Math.min(o.b[1], lim(nb)));
        const l = trozos(rg, root); return o.x && huella(l) !== o.x ? null : l;
      } catch (e) { return null; }
    }
    /* ----- el punto del clic ----- */
    /* sale en todo el tablero (Arley, 25-dic-2026), menos en lo que el estudiante no ve y en los mandos que cambian la página */
    const NO_PUNTO = '.solo-profe,.flecha,#lenguas,#reini';
    const MANDO = 'button,a,input,textarea,select,summary,video,audio,canvas,[role=button]';
    const visible = el => !!el && (!el.checkVisibility || el.checkVisibility({ visibilityProperty: true, opacityProperty: true }));
    /* la foto entera dentro de su caja: con object-fit cada pantalla puede recortarla distinto */
    function cajaFoto(im) {
      const c = im.getBoundingClientRect(), nw = im.naturalWidth, nh = im.naturalHeight, cs = getComputedStyle(im);
      let w = c.width, h = c.height;
      if (nw && nh && /cover|contain/.test(cs.objectFit)) { const k = Math[cs.objectFit === 'cover' ? 'max' : 'min'](c.width / nw, c.height / nh); w = nw * k; h = nh * k; }
      const pos = cs.objectPosition.split(' '), en = (v, libre) => /%$/.test(v || '50%') ? libre * parseFloat(v || '50%') / 100 : parseFloat(v);
      return { c, x: c.left + en(pos[0], c.width - w), y: c.top + en(pos[1], c.height - h), w, h };
    }
    const raizDe = el => el.closest('#popC') ? 'V' : 'L';
    function letraEn(x, y) {
      let n, i;
      if (document.caretPositionFromPoint) { const c = document.caretPositionFromPoint(x, y); n = c && c.offsetNode; i = c && c.offset; }
      else if (document.caretRangeFromPoint) { const c = document.caretRangeFromPoint(x, y); n = c && c.startContainer; i = c && c.startOffset; }
      if (!n || n.nodeType !== 3) return null;
      for (const k of [i, i - 1]) {   /* el cursor cae entre dos letras: vale la que está debajo del clic */
        if (k < 0 || k >= n.length || !n.data[k].trim()) continue;
        const b = cajaLetra(n, k);
        if (b && x >= b.left - 2 && x <= b.right + 2 && y >= b.top && y <= b.bottom) return { n, k };
      }
      return null;
    }
    function cajaLetra(n, k) { const g = document.createRange(); g.setStart(n, k); g.setEnd(n, k + 1); return [...g.getClientRects()].find(b => b.width > 0 && b.height > 0) || null; }
    function puntoEn(x, y) {
      const pila = document.elementsFromPoint(x, y), arriba = pila[0];
      if (!arriba || arriba.closest(NO_PUNTO)) return null;
      const r = raizDe(arriba), root = raiz(r); if (!root || !root.contains(arriba)) return null;
      const mando = arriba.closest(MANDO) || (arriba.closest('.av-host') ? arriba : null), enCaja = mando && root.contains(mando) && mando !== root ? caja(mando, x, y, root) : null;
      const l = letraEn(x, y);
      /* en un botón, además de la letra viaja su caja: si al pulsarlo cambia el texto, el punto sigue en el botón */
      if (l && arriba.contains(l.n)) { const a = ruta(l.n, root); return a && Object.assign({ r, a, i: l.k, c: l.n.data[l.k] }, enCaja && { b: enCaja }); }
      for (const el of pila) {
        if (!root.contains(el)) break;
        if (el.tagName === 'IMG' && !el.classList.contains('pz-fondo')) {
          const f = cajaFoto(el), a = ruta(el, root); if (!a || !f.w || !f.h) break;
          return { r, a, f: [+((x - f.x) / f.w).toFixed(4), +((y - f.y) / f.h).toFixed(4)] };
        }
        if (el === mando) break;
        /* una caja con fondo tapa la foto, salvo que sea su marco: ahí el clic cayó en el velo que oscurece la foto */
        if (el.tagName !== 'IMG' && !pila.some(q => q.tagName === 'IMG' && el.contains(q)) && !/^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(el).backgroundColor)) break;
      }
      return enCaja ? { r, b: enCaja } : cercano(x, y, r, root);
    }
    /* un lugar dentro de un botón o de un campo: la misma fracción de su caja */
    function caja(el, x, y, root) {
      const c = el.getBoundingClientRect(), a = ruta(el, root); if (!a || !c.width || !c.height) return null;
      return { a, t: el.tagName, f: [+((x - c.left) / c.width).toFixed(4), +((y - c.top) / c.height).toFixed(4)] };
    }
    /* cada pantalla muestra la página a su escala (libro.js, escalar): las distancias viajan sin ella */
    const escala = () => (window.LA_ESC && window.LA_ESC.s) || 1;
    /* un espacio vacío no es de nadie y cada pantalla lo reparte distinto: se ata a la letra más cercana y a cuánto quedó de ella */
    function cercano(x, y, r, root) {
      const lejos = b => Math.hypot(Math.max(b.left - x, 0, x - b.right), Math.max(b.top - y, 0, y - b.bottom));
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let m = null, d = Infinity;
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        const p = n.parentElement; if (!n.data.trim() || p.closest(NO_PUNTO) || !visible(p)) continue;
        const g = document.createRange(); g.selectNodeContents(n);
        for (const b of g.getClientRects()) if (b.width > 0 && lejos(b) < d) { d = lejos(b); m = n; }
      }
      if (!m) return null;
      let k = -1, q = null; d = Infinity;
      for (let i = 0; i < m.length; i++) { const b = m.data[i].trim() && cajaLetra(m, i); if (b && lejos(b) < d) { d = lejos(b); k = i; q = b; } }
      const a = q && ruta(m, root); if (!a) return null;
      return { r, a, i: k, c: m.data[k], d: [Math.round((x - q.left - q.width / 2) / escala()), Math.round((y - q.top - q.height / 2) / escala())] };
    }
    /* dónde queda en ESTA pantalla; null si aquí no se ve o no es lo mismo */
    function lugar(o) {
      const root = raiz(o.r); if (!root) return null;
      const n = o.a ? nodo(o.a, root) : null;
      const enCaja = () => {
        const el = o.b && nodo(o.b.a, root); if (!el || el.tagName !== o.b.t || !visible(el)) return null;
        const c = el.getBoundingClientRect(); return c.width ? { x: c.left + o.b.f[0] * c.width, y: c.top + o.b.f[1] * c.height } : null;
      };
      if (!n) return enCaja();
      let x, y;
      if (Array.isArray(o.f)) {
        if (n.tagName !== 'IMG') return null;
        const f = cajaFoto(n); x = f.x + o.f[0] * f.w; y = f.y + o.f[1] * f.h;
        if (!f.c.width || x < f.c.left || x > f.c.right || y < f.c.top || y > f.c.bottom) return null;
      } else {
        const b = n.nodeType === 3 && n.data[o.i] === o.c && visible(n.parentElement) && cajaLetra(n, o.i); if (!b) return enCaja();
        x = b.left + b.width / 2; y = b.top + b.height / 2;
        if (o.d) {   /* junto a esa letra; si aquí ese hueco no existe (hay otra palabra o se sale), en la letra misma */
          const vx = x + o.d[0] * escala(), vy = y + o.d[1] * escala(), m = root.getBoundingClientRect();
          if (vx > m.left && vx < m.right && vy > m.top && vy < m.bottom && !letraEn(vx, vy) && !document.elementsFromPoint(vx, vy).some(e => root.contains(e) && e.closest(MANDO))) { x = vx; y = vy; }
        }
      }
      const m = n.nodeType === 1 ? n : n.parentElement;
      return getComputedStyle(m).visibility === 'hidden' ? null : { x, y };
    }
    let puntoEl = null, tPunto = null;
    function quitaPunto() { clearTimeout(tPunto); if (puntoEl) puntoEl.remove(); puntoEl = null; }
    function ponPunto(o) {
      quitaPunto();
      if (!lugar(o)) return;
      /* sobre la letra, transparente para que se lea; sobre la foto, lleno para que se vea */
      const d = puntoEl = document.createElement('div'); d.className = 'vivoPunto' + (o.f ? ' foto' : ''); d.setAttribute('aria-hidden', 'true');
      document.body.appendChild(d);
      const sigue = () => {   /* si la página se mueve o cambia mientras se ve, el punto va con su palabra o se quita */
        if (puntoEl !== d) return;
        const l = CERRADA ? null : lugar(o); if (!l) { quitaPunto(); return; }
        d.style.left = l.x + 'px'; d.style.top = l.y + 'px'; requestAnimationFrame(sigue);
      };
      sigue(); tPunto = setTimeout(quitaPunto, 2500);
    }

    let actual = null, pintado = '';
    function pintar() {
      const l = !CERRADA && actual && decodifica(actual), cajas = [];
      (l || []).forEach(([n, i, f]) => {
        if (getComputedStyle(n.parentElement).visibility === 'hidden') return;
        const g = document.createRange(); g.setStart(n, i); g.setEnd(n, f);
        for (const c of g.getClientRects()) if (c.width > 1 && c.height > 1) cajas.push('left:' + c.left + 'px;top:' + c.top + 'px;width:' + c.width + 'px;height:' + c.height + 'px');
      });
      const f = cajas.join('|'); if (f === pintado) return;
      pintado = f; capa.innerHTML = '';
      if (!capa.isConnected && document.body) document.body.appendChild(capa);
      cajas.forEach(c => { const d = document.createElement('div'); d.className = 'vivoSel'; d.style.cssText = c; capa.appendChild(d); });
    }
    /* mientras hay algo señalado se revisa su sitio: la página puede llegar después que la señal, pasar a otra,
       cambiar de lengua o reacomodarse (una foto que carga, la tablet que gira) */
    setInterval(() => { if (actual || pintado) pintar(); }, 150);
    window.claude.use('room').then(room => {
      if (!room) return;
      let soyProfe = false, firma = '', tEnvio = null;
      room.onPeers(ch => {
        const yo = ch.peers.find(p => p.isMe); soyProfe = !!(yo && yo.peer === 'P');
        if (soyProfe) return;
        const pf = ch.peers.find(p => !p.isMe && (p.peer === 'P' || (p.presence && p.presence.rol === 'P')));
        const o = pf && pf.presence && pf.presence.sena;
        actual = o && typeof o === 'object' && Array.isArray(o.a) && Array.isArray(o.b) ? o : null;
        pintar();
      });
      window.addEventListener('resize', pintar);
      document.addEventListener('scroll', pintar, true);
      const manda = o => {
        const f = o ? JSON.stringify(o) : '';
        if (f === firma) return;
        firma = f;
        clearTimeout(tEnvio);
        tEnvio = setTimeout(() => room.presence({ sena: o || null }).catch(() => {}), 80);
      };
      document.addEventListener('selectionchange', () => { if (soyProfe && !CERRADA) manda(codifica(document.getSelection())); });
      /* si el texto cambia bajo la selección (otra lengua en el selector), el navegador no avisa: se vuelve a mandar */
      setInterval(() => { if (soyProfe && !CERRADA && firma) manda(codifica(document.getSelection())); }, 300);
      if (typeof room.emit === 'function') {
        /* e.detail es 0 cuando el clic viene del teclado o de un script: ahí no hay un lugar señalado */
        document.addEventListener('click', e => {
          if (!soyProfe || CERRADA || !e.isTrusted || !e.detail) return;
          const s = document.getSelection(); if (s && !s.isCollapsed) { quitaPunto(); return; }   /* arrastró o hizo doble clic: ya se ve la selección */
          const o = puntoEn(e.clientX, e.clientY); if (!o) return;
          ponPunto(o); room.emit('punto', o).catch(() => {});
        }, true);   /* antes que el botón: al pulsarlo su texto puede cambiar */
        room.on('punto', m => {
          const o = m && m.data; if (soyProfe || !m || m.peer !== 'P' || !o || !(o.a || o.b)) return;
          const l = v => v ? Object.values(v) : null;   /* la base puede devolver una lista como objeto */
          ponPunto(Object.assign({}, o, { a: l(o.a), f: l(o.f), d: l(o.d), b: o.b ? { a: l(o.b.a) || [], t: o.b.t, f: l(o.b.f) || [0.5, 0.5] } : null }));
        });
      }
      /* al cambiar de pestaña o de sección la lámina se vuelve a dibujar: la selección se borra */
      const obs = new MutationObserver(() => { if (soyProfe) manda(null); else pintar(); });
      const vigila = () => { const l = raiz('L'); if (l) obs.observe(l, { childList: true }); };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vigila); else vigila();
    }).catch(() => {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', punteros); else punteros();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chip); else chip();
})();
