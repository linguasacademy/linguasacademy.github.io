/* =====================================================================
   auth.js · Lingua's Academy
   Acceso solo para profesores, con el mismo proyecto de Firebase que
   usan las salas en vivo (vivo.js).

   Datos en Realtime Database:
     profes/<uid>  { nombre, correo, idioma, idiomas, sobre, mensaje, estado, creado }
                   idiomas: { es, en, pt: true } (los que enseña); idioma: el único o "varios"
                   estado: "pendiente" | "aprobado" | "rechazado"
     admins/<uid>  true   (quien aprueba, quita o devuelve el acceso, en admin.html)

   Quien crea la cuenta confirma su nombre y sus idiomas (crearFicha) y la
   ficha nace "pendiente": entra al catálogo cuando la administración la
   aprueba (8 dic. 2026), con 15 días gratis desde ese momento (1 ene. 2027). Los estudiantes no pasan por aquí: entran con el
   enlace personal que les da su profe (espacio.js).

   Las reglas que protegen estos datos están en database.rules.json.
   ===================================================================== */
(() => {
  'use strict';

  const { CFG, SDK, carga, conTiempo, leer2 } = window.LA_FB;

  let _app = null;
  function app() {
    if (_app) return _app;
    _app = conTiempo((async () => {
      await carga(SDK + 'firebase-app-compat.js');
      await Promise.all([carga(SDK + 'firebase-auth-compat.js'), carga(SDK + 'firebase-database-compat.js')]);
      const a = firebase.apps[0] || firebase.initializeApp(CFG);
      return { auth: a.auth(), db: a.database(), TS: firebase.database.ServerValue.TIMESTAMP };
    })(), 15000);
    _app.catch(() => { _app = null; });
    return _app;
  }

  /* El usuario actual, sin crear ninguna sesión anónima */
  async function usuario() {
    const F = await app();
    const u = await new Promise(ok => { let fin; let ya = false; fin = F.auth.onAuthStateChanged(u => { if (ya) return; ya = true; if (fin) fin(); ok(u); }); if (ya && fin) fin(); });
    cambioDeCuenta(u);
    return u;
  }
  /* Dispositivo compartido: si entra una cuenta distinta de la última, lo personal de la anterior se borra */
  function cambioDeCuenta(u) {
    if (!u || u.isAnonymous) return;
    try {
      const antes = localStorage.getItem('la-cuenta');
      if (antes && antes !== u.uid) limpiarPersonales(localStorage, PERSONALES_LOCAL), limpiarPersonales(sessionStorage, PERSONALES_SESION);
      if (antes !== u.uid) localStorage.setItem('la-cuenta', u.uid);
    } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
  }


  /* El perfil se guarda en este navegador: las páginas abren al instante y se confirma por detrás */
  const CK = 'la-perfil';
  const conAcceso = p => !!p && (p.estado === 'aprobado' || p.admin === true);
  const marcarSesion = on => document.documentElement.toggleAttribute('data-sesion', on);
  function guardado(uid) { try { const c = JSON.parse(localStorage.getItem(CK) || 'null'); return c && c.uid === uid ? c : null; } catch (e) { return null; } }
  let saliendo = false;
  async function perfilRed(u) {
    const F = await app();
    const [p, adm, sus] = await Promise.all([leer2(F.db.ref('profes/' + u.uid)), leer2(F.db.ref('admins/' + u.uid)).then(v => v === true),
      leer2(F.db.ref('suscripciones/' + u.uid)).catch(e => { console.warn(e); return null; })]);
    const r = Object.assign({ uid: u.uid, correo: u.email, estado: 'sin-solicitud', nombre: '', nombreGoogle: u.displayName || '' }, p || {}, { admin: adm, sus: sus || null });
    /* Si la sesión se cerró mientras llegaba la respuesta, no se vuelve a guardar nada de esa persona en este navegador */
    if (saliendo || !F.auth.currentUser || F.auth.currentUser.uid !== u.uid) return r;
    try { localStorage.setItem(CK, JSON.stringify(r)); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    marcarSesion(true);
    return r;
  }
  /* Primera entrada: el profe confirma su nombre y los idiomas que enseña ('es', 'en', 'pt') */
  async function crearFicha({ nombre, idiomas }) {
    const F = await app();
    const u = F.auth.currentUser;
    const l = ['es', 'en', 'pt'].filter(x => (idiomas || []).includes(x));
    const ficha = {
      nombre: (nombre || '').trim().slice(0, 80), correo: (u.email || '').toLowerCase(),
      idioma: l.length === 1 ? l[0] : 'varios', idiomas: Object.fromEntries(l.map(x => [x, true])),
      mensaje: '', estado: 'pendiente', creado: F.TS
    };
    await F.db.ref('profes/' + u.uid).set(ficha);
    return perfil(u, true);
  }
  /* Prueba gratis (Arley, 1-ene-2027): 15 días con todos los tableros, sin tarjeta, desde que la administración aprueba.
     suscripciones/<uid> guarda hasta cuándo; aprobado sin ese registro: acceso sin vencimiento. Hora del servidor. */
  const DIAS_PRUEBA = 15;
  async function prueba(F) {
    const corre = await Promise.race([leer2(F.db.ref('.info/serverTimeOffset')).catch(() => 0), new Promise(ok => setTimeout(ok, 3000, 0))]);
    return { plan: 'prueba', estado: 'prueba', hasta: Math.round(Date.now() + (+corre || 0)) + DIAS_PRUEBA * 86400000, actualizado: F.TS };
  }
  async function perfil(u, fresco) {
    if (!u || u.isAnonymous) return null;
    const c = guardado(u.uid);
    if (c && !fresco && conAcceso(c)) {
      perfilRed(u).then(n => { if (!conAcceso(n)) location.reload(); }).catch(() => {});
      return c;
    }
    try { return await perfilRed(u); } catch (e) { if (c) return c; throw e; }
  }

  /* Estado completo para una página: { usuario, perfil } */
  async function estado() {
    /* Si volvió de la redirección de Google (ventana bloqueada), se completa aquí */
    try { const F = await app(); await F.auth.getRedirectResult(); } catch (e) { console.warn(e); }
    const u = await usuario();
    marcarSesion(!!u && !u.isAnonymous);
    return { usuario: u && !u.isAnonymous ? u : null, perfil: await perfil(u) };
  }

  async function entrar(correo, clave) {
    const F = await app();
    const r = await F.auth.signInWithEmailAndPassword(correo.trim(), clave);
    return perfil(r.user, true);
  }

  async function solicitar({ nombre, correo, clave, idioma, mensaje }) {
    const F = await app();
    const actual = F.auth.currentUser;
    if (actual && actual.isAnonymous) await F.auth.signOut();
    const n = (nombre || '').trim().slice(0, 80);
    const r = await F.auth.createUserWithEmailAndPassword(correo.trim(), clave);
    await r.user.updateProfile({ displayName: n }).catch(() => {});
    try {
      await F.db.ref('profes/' + r.user.uid).set({
        nombre: n, correo: correo.trim().toLowerCase(), idioma: idioma || 'es', mensaje: (mensaje || '').trim().slice(0, 600),
        estado: 'pendiente', creado: F.TS
      });
    } catch (e) {
      if (typeof r.user.delete === 'function') await r.user.delete().catch(() => {});
      throw e;
    }
    return r.user;
  }

  /* Entrar o crear la cuenta con Google (auditoría de acceso 4.2, 21-dic).
     El sitio (github.io) y el dominio de acceso de Firebase (firebaseapp.com) son distintos: en Safari (Mac, iPad, iPhone,
     y todos los navegadores de iOS) y en Firefox, que aíslan el almacenamiento entre sitios, la redirección de Google puede
     volver SIN sesión (guía de Firebase «Best practices for using signInWithRedirect on browsers that block third-party
     storage access»). Por eso: siempre la ventana de Google (signInWithPopup, la opción 2 de esa guía), abierta en cuanto
     se pulsa, sin esperas antes (Safari bloquea la ventana si pasa tiempo desde el clic). Si se bloquea en esos navegadores,
     se pide pulsar otra vez (error auth/popup-blocked, con su mensaje), nunca una redirección que fallaría en silencio.
     La redirección queda solo para Chrome/Edge/Android cuando la ventana no es posible. Una sesión anónima se reemplaza sola. */
  const AISLADO = (() => {
    const ua = navigator.userAgent || '';
    const ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const safari = /Safari\//.test(ua) && !/Chrome\/|Chromium\/|CriOS|Android|Edg\//.test(ua);
    return ios || safari || /Firefox\/|FxiOS/.test(ua);
  })();
  async function conGoogle() {
    const F = _app ? await _app : await app();
    const p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    try {
      const r = await F.auth.signInWithPopup(p);
      return perfil(r.user, true);
    } catch (e) {
      const c = (e && e.code) || '';
      if (!AISLADO && /popup-blocked|operation-not-supported-in-this-environment|web-storage-unsupported/.test(c)) {
        await F.auth.signInWithRedirect(p);
        return null;
      }
      throw e;
    }
  }

  /* Confirmar con Google que quien está es el dueño de la cuenta (antes de eliminarla). Se llama directo desde el clic. */
  async function confirmarIdentidad() {
    const F = _app ? await _app : await app();
    const p = new firebase.auth.GoogleAuthProvider();
    const u = F.auth.currentUser;
    if (!u || u.isAnonymous) throw new Error('sin-sesion');
    p.setCustomParameters(u.email ? { login_hint: u.email } : { prompt: 'select_account' });
    await u.reauthenticateWithPopup(p);
  }
  /* Quita la cuenta de acceso (sus datos ya se borraron con LA_ESPACIO.borrarMisDatos) */
  async function eliminarAcceso() {
    const F = await app();
    await F.auth.currentUser.delete();
    await salir().catch(() => {});
  }
  /* Lo que el profe cambia en «Mi cuenta»: { nombre } , { idiomas: ['es', …] } o { sobre } (vacío = se borra) */
  async function guardarMiFicha(c) {
    const F = await app(), u = F.auth.currentUser, o = {};
    if ('nombre' in c) { o.nombre = String(c.nombre || '').replace(/\s+/g, ' ').trim().slice(0, 80); if (!o.nombre) throw new Error('sin-nombre'); }
    if ('sobre' in c) o.sobre = String(c.sobre || '').trim().slice(0, 300) || null;
    if ('idiomas' in c) {
      const l = ['es', 'en', 'pt'].filter(x => c.idiomas.includes(x)); if (!l.length) throw new Error('sin-idioma');
      o.idiomas = Object.fromEntries(l.map(x => [x, true])); o.idioma = l.length === 1 ? l[0] : 'varios';
    }
    const ref = F.db.ref('profes/' + u.uid);
    /* la administración puede no tener ficha de profe: se crea con lo mínimo que piden las reglas */
    if (!(await leer2(ref))) await ref.set(Object.assign({ nombre: u.displayName || 'Profe', correo: (u.email || '').toLowerCase(), estado: 'aprobado', creado: F.TS }, Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null))));
    else await ref.update(o);
    return perfilRed(u);
  }
  const miFicha = async () => { const F = await app(); return perfilRed(F.auth.currentUser); };

  /* Al cerrar sesión no queda nada personal en este navegador (auditoría P0-04: dispositivos compartidos).
     Se borran: perfil y caché del panel, claves de tableros, progreso y borradores de la práctica,
     borradores de corrección del profe, la pista del estudiante, la prueba gratis y la clase en curso.
     Se conservan solo preferencias sin datos personales (idioma, vista del libro, consignas, catálogo). */
  const PERSONALES_LOCAL = [CK, 'la-panel', 'la-practica', 'la-estudiante', 'la-prueba', 'la-cuenta', 'la-nombre'];
  /* 1-ene-2027 (SEG-01): también los borradores de las notas privadas de cada ficha (la-nota:), lo que el estudiante dejó
     sin enviar en una sala (la-vivo-pend:) y las búsquedas del panel, que pueden llevar el nombre de un estudiante. */
  const PREFIJOS_PERSONALES = ['la-clave:', 'la-clave-profe:', 'la-com:', 'la-nota:', 'la-clase-hoy:', 'la-practica:', 'la-vivo-pend:'];
  const PERSONALES_SESION = ['la-union-pendiente', 'la-panel-filtros', 'la-sel-filtros', 'la-panel-lista-y'];
  function limpiarPersonales(st, exactas) {
    const borrar = [];
    for (let i = 0; i < st.length; i++) {
      const k = st.key(i);
      if (k && (exactas.includes(k) || PREFIJOS_PERSONALES.some(p => k.indexOf(p) === 0))) borrar.push(k);
    }
    borrar.forEach(k => st.removeItem(k));
  }
  const esPersonal = k => PERSONALES_LOCAL.includes(k) || PERSONALES_SESION.includes(k) || PREFIJOS_PERSONALES.some(p => String(k).indexOf(p) === 0);
  /* desde que se sale, esta página ya no guarda nada personal en el navegador: una lectura que termina después, o el
     cierre de la práctica, lo volvía a escribir. Dura hasta que la página se abre de nuevo (salir siempre lleva a otra). */
  function dejarDeGuardar() {
    saliendo = true;
    try {
      const poner = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) { if (!esPersonal(k)) poner.call(this, k, v); };
    } catch (e) { /* sin almacenamiento del navegador */ }
  }
  async function salir() {
    dejarDeGuardar();
    /* «la-cuenta» se quita al final, con la sesión ya cerrada: es lo que avisa a las otras pestañas (abajo) */
    try { limpiarPersonales(localStorage, PERSONALES_LOCAL.filter(k => k !== 'la-cuenta')); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    marcarSesion(false);
    try { limpiarPersonales(sessionStorage, PERSONALES_SESION); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    try { const F = await app(); await F.auth.signOut(); } finally {
      try { limpiarPersonales(localStorage, PERSONALES_LOCAL); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
      saliendo = false;
    }
  }

  /* 1-ene-2027 (SEG-01): otra pestaña cerró la sesión o entró con otra cuenta («la-cuenta» cambió). Esta página aún tiene
     en pantalla y en memoria lo de la persona anterior: deja de guardar y se abre de nuevo, sin esa
     sesión. Los tableros no cargan este archivo: una clase no se toca. */
  if (window.addEventListener) window.addEventListener('storage', e => {
    if (e.key !== 'la-cuenta' || !e.oldValue || e.newValue === e.oldValue) return;
    dejarDeGuardar();
    try { limpiarPersonales(sessionStorage, PERSONALES_SESION); } catch (x) { /* sin almacenamiento del navegador */ }
    location.reload();
  });

  async function restablecer(correo) { const F = await app(); await F.auth.sendPasswordResetEmail(correo.trim()); }

  async function solicitudes() {
    const F = await app();
    const s = await F.db.ref('profes').once('value');
    const l = []; s.forEach(c => { l.push(Object.assign({ uid: c.key }, c.val())); });
    return l.sort((a, b) => (b.creado || 0) - (a.creado || 0));
  }

  async function decidir(uid, nuevo, conPrueba) {
    const F = await app();
    /* la prueba se da una sola vez: si ya hay registro (prueba o suscripción), se conserva */
    const sus = nuevo === 'aprobado' && conPrueba && !(await leer2(F.db.ref('suscripciones/' + uid))) ? await prueba(F) : null;
    await F.db.ref().update(Object.assign({ ['profes/' + uid + '/estado']: nuevo }, sus && { ['suscripciones/' + uid]: sus }));
    return sus;
  }
  /* administración: lo que pasó desde la última visita a admin.html en este navegador. Una prueba que termina con
     suscripción ya no es «prueba» en la base: por eso cada profe sale una sola vez, con lo último que le pasó. */
  function novedades(profes, sus, visto, ahora = Date.now()) {
    const desde = visto || ahora - 7 * 86400000;   /* primera vez en este navegador: la última semana */
    return profes.map(p => {
      const s = sus[p.uid];
      if (s && s.sub && s.desde > desde) return { uid: p.uid, nombre: p.nombre, que: 'suscrito', cuando: s.desde, plan: s.plan };
      if (s && s.plan === 'prueba' && s.hasta <= ahora && s.hasta > desde) return { uid: p.uid, nombre: p.nombre, que: 'termino', cuando: s.hasta };
      if (p.creado > desde && p.estado !== 'rechazado') return { uid: p.uid, nombre: p.nombre, que: p.estado === 'pendiente' ? 'pide' : 'nuevo', cuando: p.creado };
      return null;
    }).filter(Boolean).sort((a, b) => b.cuando - a.cuando);
  }
  /* administración: hasta cuándo tiene acceso cada profe, y dejarlo sin vencimiento */
  async function suscripciones() { const F = await app(); return (await leer2(F.db.ref('suscripciones'))) || {}; }
  async function sinVencimiento(uid) { const F = await app(); await F.db.ref('suscripciones/' + uid).remove(); }

  /* Mensajes de error de Firebase en palabras de la página */
  function motivo(e) {
    const c = (e && e.code) || (e && e.message) || '';
    if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return 'El correo o la contraseña no coinciden. Revísalos e inténtalo otra vez.';
    if (/email-already-in-use/.test(c)) return 'Ya hay una solicitud con este correo. Entra con tu contraseña o pide una nueva desde Entrar.';
    if (/weak-password/.test(c)) return 'La contraseña necesita al menos 8 caracteres.';
    if (/invalid-email/.test(c)) return 'Escribe un correo válido, con @ y dominio.';
    if (/too-many-requests/.test(c)) return 'Demasiados intentos seguidos. Espera unos minutos e inténtalo otra vez.';
    if (/popup-closed-by-user|cancelled-popup-request|user-cancelled/.test(c)) return 'Cerraste la ventana de Google antes de terminar. Inténtalo otra vez.';
    if (/account-exists-with-different-credential/.test(c)) return 'Ese correo ya tiene cuenta con contraseña. Entra con tu correo y tu contraseña.';
    if (/popup-blocked/.test(c)) return 'Tu navegador bloqueó la ventana de Google. Pulsa otra vez «Entrar con Google»; si vuelve a pasar, permite las ventanas emergentes para esta página.';
    if (/web-storage-unsupported|disallowed_useragent|operation-not-supported/.test(c)) return 'Este navegador no deja entrar con Google (suele pasar dentro de WhatsApp, Instagram o en modo privado). Abre el enlace en Chrome o Safari.';
    if (/network-request-failed/.test(c)) return 'No hay conexión con Google. Revisa tu internet o desactiva el bloqueador de anuncios e inténtalo otra vez.';
    if (/unauthorized-domain/.test(c)) return 'El acceso con Google aún no está activado para esta página. Avísale a la administración.';
    if (/operation-not-allowed/.test(c)) return 'Ese tipo de acceso todavía no está activado. Avísale a la administración.';
    if (/permission[_-]denied|PERMISSION_DENIED/i.test(c)) return 'No tienes permiso para esta acción.';
    if (/red|tiempo|network/.test(c)) return 'No hay conexión con el servidor. Revisa tu internet e inténtalo otra vez.';
    return 'Algo falló. Inténtalo otra vez en un momento.';
  }

  window.LA = { app, usuario, estado, entrar, conGoogle, crearFicha, confirmarIdentidad, eliminarAcceso, guardarMiFicha, miFicha, solicitar, salir, limpiarPersonales: () => { try { limpiarPersonales(localStorage, PERSONALES_LOCAL); limpiarPersonales(sessionStorage, PERSONALES_SESION); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } }, restablecer, solicitudes, decidir, suscripciones, novedades, sinVencimiento, motivo };
})();
