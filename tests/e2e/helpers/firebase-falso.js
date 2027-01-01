/* SDK compat de Firebase falso para las pruebas de navegador (tareas_navegador.py).
   Se sirve en lugar de firebase-app-compat.js; auth y database van incluidos.
   La base de datos vive en helpers/rtdb-servidor.mjs (mismo origen), que aplica las reglas.
   Usuario: sessionStorage «__fb_usuario» (lo pone la prueba para el profe); si no hay,
   signInAnonymously crea uno y lo guarda en localStorage «__fb_anon» (como la persistencia LOCAL). */
(function () {
  'use strict';
  if (window.firebase && window.firebase.__falso) return;
  var API = location.origin + '/__rtdb/';
  /* Firefox y WebKit rechazan los fetch que quedan a medias cuando la página navega (Chromium no):
     ese rechazo es del falso, no del sitio, así que al salir la promesa queda pendiente en vez de fallar. */
  var saliendo = false;
  addEventListener('pagehide', function () { saliendo = true; });
  addEventListener('beforeunload', function () { saliendo = true; });
  addEventListener('pageshow', function () { saliendo = false; });
  function post(p, b) {
    return fetch(API + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })
      .then(function (r) { return r.json(); }, function (e) { if (saliendo) return new Promise(function () {}); throw e; });
  }
  function leerJSON(st, k) { try { return JSON.parse(st.getItem(k) || 'null'); } catch (e) { return null; } }
  var usuario = leerJSON(sessionStorage, '__fb_usuario') || leerJSON(localStorage, '__fb_anon');
  var oyentesAuth = [];
  /* Como el SDK real: al cargar, currentUser vale null hasta que se restaura la sesión guardada */
  var restaurada = false;
  setTimeout(function () { restaurada = true; }, 40);
  function authReglas() { return usuario ? { uid: usuario.uid, isAnonymous: !!usuario.isAnonymous, provider: usuario.isAnonymous ? 'anonymous' : (usuario.provider || 'password'),
    /* como el token real: Google entrega el correo ya comprobado */
    token: { email: usuario.email || null, email_verified: !!usuario.email && (usuario.provider || 'password') === 'google.com' } } : null; }
  function objUsuario() {
    if (!usuario) return null;
    return { getIdToken: function () { return Promise.resolve(usuario.uid); }, uid: usuario.uid, isAnonymous: !!usuario.isAnonymous, email: usuario.email || null, displayName: usuario.displayName || null,
      updateProfile: function () { return Promise.resolve(); }, 
      /* como el SDK real: exige haber confirmado la cuenta hace poco; la prueba puede cortar el borrado con __fb_borrarFalla */
      reauthenticateWithPopup: function () {
        var g = leerJSON(sessionStorage, '__fb_google'), e;
        if (!g) { e = new Error('popup'); e.code = 'auth/popup-closed-by-user'; return Promise.reject(e); }
        if (g.uid !== usuario.uid) { e = new Error('otra'); e.code = 'auth/user-mismatch'; return Promise.reject(e); }
        usuario.confirmado = true; return Promise.resolve({ user: objUsuario() });
      },
      delete: function () {
        var e;
        if (sessionStorage.getItem('__fb_borrarFalla')) { e = new Error('red'); e.code = 'auth/network-request-failed'; return Promise.reject(e); }
        if (!usuario.isAnonymous && !usuario.confirmado) { e = new Error('reciente'); e.code = 'auth/requires-recent-login'; return Promise.reject(e); }
        localStorage.setItem('__fb_borrada', usuario.uid);
        return auth.signOut();
      } };
  }
  function avisarAuth() { oyentesAuth.slice().forEach(function (f) { f(objUsuario()); }); }
  var auth = {
    get currentUser() { return restaurada ? objUsuario() : null; },
    onAuthStateChanged: function (f) { setTimeout(function () { restaurada = true; f(objUsuario()); }, 40); oyentesAuth.push(f); return function () { var i = oyentesAuth.indexOf(f); if (i >= 0) oyentesAuth.splice(i, 1); }; },
    signInAnonymously: function () {
      usuario = { uid: 'anon' + Math.random().toString(36).slice(2, 12), isAnonymous: true };
      localStorage.setItem('__fb_anon', JSON.stringify(usuario));
      avisarAuth();
      return Promise.resolve({ user: objUsuario() });
    },
    /* «Entrar con Google»: la cuenta la pone la prueba en sessionStorage «__fb_google»; sin ella, se cerró la ventana */
    signInWithPopup: function () {
      var g = leerJSON(sessionStorage, '__fb_google');
      if (!g) { var e = new Error('popup'); e.code = 'auth/popup-closed-by-user'; return Promise.reject(e); }
      usuario = Object.assign({ provider: 'google.com', isAnonymous: false }, g);
      sessionStorage.setItem('__fb_usuario', JSON.stringify(usuario));
      localStorage.removeItem('__fb_anon');
      avisarAuth();
      return Promise.resolve({ user: objUsuario() });
    },
    signOut: function () { usuario = null; sessionStorage.removeItem('__fb_usuario'); localStorage.removeItem('__fb_anon'); avisarAuth(); return Promise.resolve(); },
    setPersistence: function () { return Promise.resolve(); }
  };

  function denegado() { var e = new Error('PERMISSION_DENIED: Permission denied'); e.code = 'PERMISSION_DENIED'; return e; }
  function norm(r) { return String(r || '').split('/').filter(Boolean).join('/'); }
  function copia(v) { return v == null ? null : JSON.parse(JSON.stringify(v)); }
  function snap(ruta, val) {
    var ps = ruta.split('/').filter(Boolean);
    return {
      key: ps.length ? ps[ps.length - 1] : null,
      val: function () { return copia(val); },
      exists: function () { return val != null; },
      child: function (c) { return snap(ruta + '/' + c, val && typeof val === 'object' ? val[c] : null); },
      forEach: function (f) { if (val && typeof val === 'object') { var ks = Object.keys(val); for (var i = 0; i < ks.length; i++) if (f(snap(ruta + '/' + ks[i], val[ks[i]])) === true) return true; } return false; }
    };
  }
  var oyentes = [];
  function refrescar(o) {
    return post('leer', { ruta: o.ruta, auth: authReglas() }).then(function (r) {
      if (oyentes.indexOf(o) < 0) return;
      if (!r.ok) { oyentes.splice(oyentes.indexOf(o), 1); if (o.fnErr) o.fnErr(denegado()); return; }
      var j = JSON.stringify(r.val == null ? null : r.val);
      if (o.ev === 'child_added' || o.ev === 'child_changed') {
        /* como el SDK real: un aviso por hijo nuevo (child_added, también los que ya estaban) o cambiado (child_changed) */
        if (j === o.ultimo) return; o.ultimo = j;
        var v = r.val && typeof r.val === 'object' ? r.val : {}, antes = o.hijos, ahora = {};
        Object.keys(v).forEach(function (k) { ahora[k] = JSON.stringify(v[k]); });
        o.hijos = ahora;
        Object.keys(ahora).forEach(function (k) {
          if (o.ev === 'child_added' ? !(antes && k in antes) : (antes && k in antes && antes[k] !== ahora[k])) o.fn(snap(o.ruta + '/' + k, v[k]));
        });
        return;
      }
      if (j !== o.ultimo) { o.ultimo = j; o.fn(snap(o.ruta, r.val)); }
    });
  }
  /* .info/connected: conectado salvo que la prueba lo corte con window.__fbRed(false); sin conexión, las
     escrituras esperan (como en el SDK real) y se envían al volver */
  var conectado = true, lento = false, oyentesCon = [], enEspera = [];
  /* conectado pero sin confirmar escrituras (para probar «Cambios pendientes») */
  window.__fbLento = function (on) { lento = !!on; if (!lento && conectado) { var l = enEspera; enEspera = []; l.forEach(function (f) { f(); }); } };
  window.__fbRed = function (on) {
    conectado = !!on;
    oyentesCon.slice().forEach(function (f) { f(snap('.info/connected', conectado)); });
    if (conectado && !lento) { var l = enEspera; enEspera = []; l.forEach(function (f) { f(); }); }
    if (conectado) oyentes.slice().forEach(refrescar);   /* al volver, los oyentes reciben el estado actual */
  };
  function escribir(ops) {
    if (!conectado || lento) return new Promise(function (ok) { enEspera.push(ok); }).then(function () { return escribir(ops); });
    return post('escribir', { ops: ops, auth: authReglas() }).then(function (r) { if (!r.ok) throw denegado(); });
  }
  function ref(ruta) {
    ruta = norm(ruta);
    return {
      key: ruta ? ruta.split('/').pop() : null,
      child: function (c) { return ref(ruta + '/' + c); },
      once: function (ev, fn) {
        return post('leer', { ruta: ruta, auth: authReglas() }).then(function (r) { if (!r.ok) throw denegado(); var s = snap(ruta, r.val); if (fn) fn(s); return s; });
      },
      on: function (ev, fn, fnErr) {
        if (ruta === '.info/connected') { oyentesCon.push(fn); setTimeout(function () { if (oyentesCon.indexOf(fn) >= 0) fn(snap(ruta, conectado)); }, 0); return fn; }
        var o = { ruta: ruta, ev: ev, fn: fn, fnErr: fnErr, ultimo: undefined }; oyentes.push(o); refrescar(o); return fn; },
      off: function (ev, fn) { if (ruta === '.info/connected') { var k = oyentesCon.indexOf(fn); if (k >= 0) oyentesCon.splice(k, 1); return; } for (var i = oyentes.length - 1; i >= 0; i--) if (oyentes[i].ruta === ruta && (!fn || oyentes[i].fn === fn)) oyentes.splice(i, 1); },
      set: function (v) { return escribir([{ ruta: ruta, val: v }]); },
      remove: function () { return escribir([{ ruta: ruta, val: null }]); },
      update: function (o) { return escribir(Object.keys(o).map(function (k) { return { ruta: norm(ruta + '/' + k), val: o[k] }; })); },
      onDisconnect: function () { var nada = function () { return Promise.resolve(); }; return { remove: nada, set: nada, cancel: nada }; }
    };
  }
  var es = new EventSource(API + 'eventos');
  /* sin conexión no llegan cambios (como en el SDK real): auditoría de acceso 6.1/6.2 */
  es.onmessage = function () { if (conectado) oyentes.slice().forEach(refrescar); };

  var db = { ref: ref, goOnline: function () {}, goOffline: function () {} };
  function App(nombre) { this.name = nombre || '[DEFAULT]'; this.options = {}; }
  App.prototype.auth = function () { return auth; };
  App.prototype.database = function () { return db; };
  var fb = {
    __falso: true,
    apps: [],
    initializeApp: function (cfg, nombre) { var a = new App(nombre); fb.apps.push(a); return a; },
    auth: Object.assign(function () { return auth; }, {
      GoogleAuthProvider: function () { this.setCustomParameters = function () {}; },
      Auth: { Persistence: { LOCAL: 'local', SESSION: 'session', NONE: 'none' } }
    }),
    database: Object.assign(function () { return db; }, { ServerValue: { TIMESTAMP: { '.sv': 'timestamp' } } })
  };
  window.firebase = fb;
})();
