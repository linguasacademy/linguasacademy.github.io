/* entrar.js · Lingua's Academy — la página de entrada (entrar.html). Antes iba dentro de la página.
   Se carga después de site.js, fb.js y auth.js. */
(() => {
  'use strict';
  /* Textos del script: claves de assets/i18n.js (entrar.msg.*, auth.err.*), con respaldo en español */
  const T = (k, es) => (window.LAi18n ? LAi18n.t(k) : null) || es;
  const tipo = e => {
    const c = (e && e.code) || (e && e.message) || '';
    return /invalid-credential|wrong-password|user-not-found|invalid-login/.test(c) ? 'credenciales'
      : /email-already-in-use/.test(c) ? 'en_uso'
      : /weak-password/.test(c) ? 'clave_debil'
      : /invalid-email/.test(c) ? 'correo'
      : /too-many-requests/.test(c) ? 'intentos'
      : /popup-blocked/.test(c) ? 'bloqueada'
      : /popup-closed-by-user|cancelled-popup-request|user-cancelled/.test(c) ? 'popup'
      : /account-exists-with-different-credential/.test(c) ? 'otra_credencial'
      : /unauthorized-domain/.test(c) ? 'dominio'
      : /operation-not-allowed/.test(c) ? 'no_activado'
      : /permission[_-]denied|PERMISSION_DENIED/i.test(c) ? 'permiso'
      : /red|tiempo|network/.test(c) ? 'red' : 'otro';
  };
  const motivo = e => T('auth.err.' + tipo(e), LA.motivo(e));
  /* Botón en espera: deshabilitado y con el indicador de carga (aria-busy) */
  const ocupar = (b, si) => { b.disabled = si; if (si) b.setAttribute('aria-busy', 'true'); else b.removeAttribute('aria-busy'); };
  /* Un error del servidor va bajo su campo si tiene uno; si no, en el estado del formulario */
  const CAMPO = { credenciales: 'clave', correo: 'correo' };
  const fallo = (form, err) => {
    const c = CAMPO[tipo(err)];
    if (c && form.elements[c]) { Forma.error(form, c, motivo(err)); Forma.enfocarPrimero(form); Forma.estado(form, ''); }
    else Forma.estado(form, motivo(err), 'error');
  };
  /* Al corregir un campo marcado, su error se borra */
  document.querySelectorAll('.login form').forEach(f => f.addEventListener('input', e => {
    const el = e.target.name === 'idiomas' ? f.querySelector('input[name="idiomas"]') : e.target;
    if (el.getAttribute('aria-invalid') !== 'true') return;
    el.removeAttribute('aria-invalid');
    const err = document.getElementById((el.name === 'idiomas' ? 'p-idiomas' : el.id) + '-error'); if (err) err.textContent = '';
  }));
  const revisa = n => n === 1 ? T('entrar.msg.revisa_uno', 'Revisa el campo marcado.') : T('entrar.msg.revisa_varios', 'Revisa los {n} campos marcados.').replace('{n}', n);
  const q = new URLSearchParams(location.search);
  const volver = /^[a-z0-9-]+\.html(\?[a-z0-9=&-]*)?$/i.test(q.get('volver') || '') ? q.get('volver') : 'panel.html#inicio';
  /* el visitante ya usó su tablero de prueba (abrir.js): el subtítulo lo explica */
  if (q.get('motivo') === 'prueba') {
    const lead = document.querySelector('[data-modo="entrar"] .lead');
    lead.hidden = false;
  }

  const modos = [...document.querySelectorAll('[data-modo]')];
  const ir = (m, foco = true) => {
    document.querySelector('[data-espera]').hidden = true;
    modos.forEach(x => x.classList.toggle('on', x.dataset.modo === m));
    const crear = m === 'crear';
    if (crear !== (location.hash === '#crear')) history.replaceState(null, '', location.pathname + location.search + (crear ? '#crear' : ''));
    const t = document.querySelector('[data-modo="' + m + '"] h1'); t.tabIndex = -1;
    /* el panel nuevo aparece con una transición: el foco se pone cuando ya se ve (si no, se perdía en <body>) */
    const perdido = () => !document.activeElement || document.activeElement === document.body;
    const enfoca = (n = 0) => { if (n && !perdido()) return; t.focus(); if (document.activeElement !== t && n < 12) setTimeout(() => enfoca(n + 1), 50); };
    if (foco) enfoca();
  };
  document.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => {
    /* El correo ya escrito en Entrar pasa a recuperar la contraseña */
    if (b.dataset.ir === 'clave') { const c = document.getElementById('c-correo'); c.value = c.value || document.getElementById('e-correo').value.trim(); }
    ir(b.dataset.ir);
  }));
  /* La primera pantalla se decide ya, pero se muestra cuando se sabe si hay sesión (abajo): #crear, el selector de
     profe o estudiante si no hay destino (ni volver, ni motivo, ni ?rol=profe) o el formulario del profe. */
  const inicial = location.hash === '#crear' ? 'crear' : !q.get('volver') && !q.get('motivo') && q.get('rol') !== 'profe' ? 'rol' : 'entrar';
  let resuelto = false;
  const abrirInicial = fallo => {
    if (resuelto) return; resuelto = true;
    if (!modos.some(x => x.classList.contains('on'))) ir(inicial, false);
    document.querySelector('[data-espera-aviso]').hidden = !fallo;
  };
  document.querySelector('[data-rol="profe"]').addEventListener('click', () => ir('entrar'));
  addEventListener('hashchange', () => ir(location.hash === '#crear' ? 'crear' : 'entrar'));

  /* Confirmación final: tras entrar desde un formulario, «Hola, <nombre>» antes de pasar al catálogo */
  function mostrar(perfil, aviso) {
    if (!perfil) return false;
    const nombre = (perfil.nombre || perfil.nombreGoogle || '').trim(), correo = (perfil.correo || '').trim();
    if (perfil.estado === 'aprobado' || perfil.admin) {
      const seguir = () => location.replace(window.LAi18n ? LAi18n.enlace(volver) : volver);
      const quien = nombre || correo;
      if (!aviso || !quien) { seguir(); return true; }
      aviso(T('entrar.msg.hola', 'Hola, {nombre}. Ya estás dentro.').replace('{nombre}', quien));
      setTimeout(seguir, 900);
      return true;
    }
    /* venía a suscribirse: con la ficha creada vuelve a elegir su plan, sin esperar la aprobación */
    const paga = perfil.estado === 'pendiente' && !!(window.LA_SUSCRIPCION || {}).servicio;
    if (paga && /^suscripcion\.html/.test(volver)) { location.replace(window.LAi18n ? LAi18n.enlace(volver) : volver); return true; }
    if (perfil.estado === 'sin-solicitud') {
      /* Una cuenta de estudiante (estudiantes/<uid>) va a su perfil, nunca al registro de profe */
      if (esEstudiante === true) { location.replace(window.LAi18n ? LAi18n.enlace('estudiantes.html?perfil=1') : 'estudiantes.html?perfil=1'); return true; }
      document.getElementById('p-nombre').value = perfil.nombreGoogle || (perfil.correo || '').split('@')[0];
      ir('confirmar');
      return true;
    }
    /* «pendiente»: la solicitud espera a la administración; cualquier otro estado: sin acceso */
    /* quien pidió acceso antes y no ha usado su prueba la empieza con un botón */
    const cual = perfil.estado !== 'pendiente' ? 'rechazado' : perfil.sus ? 'pendiente' : 'prueba';
    [['titulo', 'Esta cuenta no tiene acceso al catálogo'], ['texto', 'Si crees que es un error, escríbele a la administración de Lingua’s Academy.']].forEach(([k, porDefecto]) => {
      const e = document.querySelector('[data-estado-' + k + ']');
      e.dataset.i18n = 'estado.' + cual + '_' + k;
      e.textContent = T('estado.' + cual + '_' + k, porDefecto);
    });
    /* mientras se revisa su cuenta puede abrir la clase de muestra (abrir.js) */
    document.querySelector('[data-estado-probar]').hidden = cual === 'rechazado';
    document.querySelector('[data-estado-pagar]').hidden = !paga;
    document.querySelector('[data-estado-empezar]').hidden = cual !== 'prueba';
    document.querySelector('[data-estado-nombre]').textContent = nombre || correo;
    document.querySelector('[data-estado-correo]').textContent = nombre && correo ? ' (' + correo + ')' : '';
    document.querySelector('[data-estado-linea]').hidden = !(nombre || correo);
    ir('estado');
    return true;
  }

  /* ¿Es una cuenta de estudiante? Solo se pregunta si la cuenta no es de profe. Un error de lectura no decide nada. */
  let esEstudiante = null;
  async function antes(p) {
    if (p && p.estado === 'sin-solicitud' && !p.admin) {
      try { const F = await LA.app(); esEstudiante = (await F.db.ref('estudiantes/' + p.uid + '/creado').once('value')).exists(); }
      catch (e) { esEstudiante = null; }
    }
    return p;
  }
  /* ¿Ya hay una sesión abierta? Cada uno va a su espacio */
  LA.estado().then(({ perfil }) => antes(perfil)).then(p => { if (!mostrar(p)) abrirInicial(false); else resuelto = true; })
    .catch(e => { console.warn(e); abrirInicial(true); });
  /* Si la comprobación tarda (red lenta), no se deja la página en espera: se abre la primera pantalla */
  setTimeout(() => abrirInicial(false), 4000);

  const fe = document.getElementById('f-entrar');
  fe.addEventListener('submit', async e => {
    e.preventDefault(); Forma.limpiar(fe);
    const d = Object.fromEntries(new FormData(fe));
    if (!Forma.correoValido(d.correo)) Forma.error(fe, 'correo', T('entrar.msg.correo', 'Escribe tu correo con @ y dominio.'));
    if (!d.clave) Forma.error(fe, 'clave', T('entrar.msg.clave', 'Escribe tu contraseña.'));
    const n = Forma.enfocarPrimero(fe);
    if (n) { Forma.estado(fe, revisa(n), 'error'); return; }
    const b = fe.querySelector('button[type="submit"]'); ocupar(b, true);
    const t = setTimeout(() => Forma.estado(fe, T('entrar.msg.entrando', 'Entrando…')), 300);
    try {
      const p = await antes(await LA.entrar(d.correo, d.clave));
      clearTimeout(t); Forma.estado(fe, '');
      mostrar(p, m => Forma.estado(fe, m, 'ok'));
    } catch (err) {
      clearTimeout(t); console.warn(err);
      fallo(fe, err);
    }
    ocupar(b, false);
  });

  const fp = document.getElementById('f-confirmar');
  fp.addEventListener('submit', async e => {
    e.preventDefault(); Forma.limpiar(fp);
    const nombre = fp.elements.nombre.value.trim();
    const idiomas = [...fp.querySelectorAll('input[name="idiomas"]:checked')].map(x => x.value);
    if (!nombre) Forma.error(fp, 'nombre', T('ficha.msg.nombre', 'Escribe tu nombre.'));
    if (!idiomas.length) {
      fp.querySelector('input[name="idiomas"]').setAttribute('aria-invalid', 'true');
      document.getElementById('p-idiomas-error').textContent = T('ficha.msg.idiomas', 'Marca al menos un idioma.');
    }
    const n = Forma.enfocarPrimero(fp);
    if (n) { Forma.estado(fp, revisa(n), 'error'); return; }
    const b = fp.querySelector('button[type="submit"]'); ocupar(b, true);
    const t = setTimeout(() => Forma.estado(fp, T('ficha.msg.guardando', 'Guardando…')), 300);
    try {
      const p = await LA.crearFicha({ nombre, idiomas });
      clearTimeout(t); Forma.estado(fp, '');
      mostrar(p, m => Forma.estado(fp, m, 'ok'));
    } catch (err) {
      clearTimeout(t); console.warn(err);
      Forma.estado(fp, motivo(err), 'error');
    }
    ocupar(b, false);
  });

  document.querySelector('[data-estado-empezar]').addEventListener('click', async e => {
    const b = e.currentTarget, s = document.querySelector('[data-estado-aviso]'); ocupar(b, true); s.textContent = '';
    try { mostrar(await LA.empezarPrueba()); } catch (err) { console.warn(err); s.textContent = motivo(err); ocupar(b, false); }
  });

  const fc = document.getElementById('f-clave');
  fc.addEventListener('submit', async e => {
    e.preventDefault(); Forma.limpiar(fc);
    const d = Object.fromEntries(new FormData(fc));
    if (!Forma.correoValido(d.correo)) { Forma.error(fc, 'correo', T('entrar.msg.correo', 'Escribe tu correo con @ y dominio.')); Forma.enfocarPrimero(fc); Forma.estado(fc, revisa(1), 'error'); return; }
    const b = fc.querySelector('button[type="submit"]'); ocupar(b, true);
    const t = setTimeout(() => Forma.estado(fc, T('entrar.msg.enviando', 'Enviando…')), 300);
    try {
      await LA.restablecer(d.correo);
      clearTimeout(t);
      Forma.estado(fc, T('entrar.msg.enviado', 'Listo: si {correo} tiene cuenta, te llegará el enlace en unos minutos. Revisa también el correo no deseado.').replace('{correo}', d.correo.trim()), 'ok');
    } catch (err) { clearTimeout(t); console.warn(err); fallo(fc, err); }
    ocupar(b, false);
  });

  /* Entrar con Google */
  document.querySelectorAll('[data-google]').forEach(bg => bg.addEventListener('click', async () => {
    const sg = bg.closest('.google-box').querySelector('[data-google-status]');
    ocupar(bg, true); sg.textContent = ''; delete sg.dataset.tone;
    try {
      const p = await antes(await LA.conGoogle());
      if (p) mostrar(p, m => { sg.textContent = m; sg.dataset.tone = 'ok'; });
    } catch (err) {
      console.warn(err);
      sg.textContent = motivo(err); sg.dataset.tone = 'error';
    }
    ocupar(bg, false);
  }));

  document.querySelectorAll('[data-salir]').forEach(x => x.addEventListener('click', async () => { await LA.salir().catch(() => {}); location.reload(); }));
})();
