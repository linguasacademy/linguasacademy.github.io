/* tableros.js · Lingua's Academy — el catálogo de tableros (tableros.html). Antes iba dentro de la página.
   Se carga después de catalogo.js, practica/indice.js, site.js, fb.js, auth.js y tareas.js, y antes de fila-profe.js. */
(() => {
  'use strict';
  const C = window.CATALOGO || [];
  /* Textos de interfaz: window.I18N_UI[lang][clave], con respaldo en español. lang = <html lang>. */
  const lang = () => (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
  const tr = (clave, es) => {
    const v = window.I18N_UI && window.I18N_UI[lang()] && window.I18N_UI[lang()][clave];
    return v == null ? es : v;
  };
  const fmt = (s, vars) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const NIVELES = {
    A1: ['Acceso', 'Presentarse, la rutina, los gustos, comprar.'],
    A2: ['Plataforma', 'El pasado y los planes, viajes, comparar.'],
    B1: ['Umbral', 'Narrar, opinar, aconsejar e hipótesis sencillas.'],
    B2: ['Avanzado', 'Argumentar, matizar y discrepar con cortesía.'],
    C1: ['Dominio operativo', 'Registro, ironía y atenuación.'],
    C2: ['Maestría', 'Precisión y estilo en cualquier contexto.']
  };
  const nivelNombre = n => tr('cat.nivel.' + n + '.nombre', NIVELES[n][0]);
  const nivelDesc = n => tr('cat.nivel.' + n + '.desc', NIVELES[n][1]);
  const IDIOMA_ES = { es: 'español', en: 'inglés', pt: 'portugués' };
  const idiomaNombre = i => tr('cat.idioma.' + i, IDIOMA_ES[i]);
  const VACIO = {
    es: { img: 'assets/img/londres', alt: ['cat.vacio.alt.es', 'Tableros en preparación'] },
    en: { img: 'assets/img/londres', alt: ['cat.vacio.alt.en', 'El río Támesis atraviesa Londres, visto desde el aire'] },
    pt: { img: 'assets/img/lisboa', alt: ['cat.vacio.alt.pt', 'Un tranvía amarillo sube por una calle de Lisboa'] }
  };
  const $ = s => document.querySelector(s);
  const sinTildes = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const nTableros = n => n === 1 ? tr('cat.unTablero', '1 tablero') : fmt(tr('cat.nTableros', '{n} tableros'), { n });

  /* ---------- acceso ---------- */
  document.querySelectorAll('[data-salir]').forEach(b => b.addEventListener('click', async () => { await LA.salir().catch(() => {}); location.replace('./'); }));
  const enlace = h => (window.LAi18n ? LAi18n.enlace(h) : h);

  /* modo: 'profe' (con sesión: «Abrir») o 'publico' (visitantes: «Probar este tablero», un tablero gratis).
     En los dos, «Tarea» copia el enlace de práctica del estudiante si el tablero la tiene. */
  let mostrado = false, nombrePila = '', modo = null, haySesion = false;
  const hashInicial = location.hash;   /* guardarUrl() reescribe la URL sin el #: se guarda antes */
  let nTarjeta = 0;   /* tarjetas pintadas: las 3 primeras fotos cargan sin «lazy» (declarado antes del primer pintar()) */
  function saludar() {
    const s = $('[data-saludo]');
    if (modo === 'publico') s.textContent = tr('cat.publico.saludo', 'Prueba un tablero completo, gratis y sin cuenta. Para abrir todos, crea tu cuenta de profesor con Google; una vez aprobada, podrás acceder al catálogo completo.');
    else s.textContent = nombrePila ? fmt(tr('cat.saludoNombre', 'Hola, {nombre}.'), { nombre: nombrePila }) : tr('cat.saludo', '');
    s.hidden = !s.textContent;
  }
  function ponerModo(m) {
    const cambia = m !== modo;
    modo = m;
    document.querySelectorAll('[data-solo-publico]').forEach(el => { el.hidden = m !== 'publico'; });
    document.querySelectorAll('[data-solo-profe]').forEach(el => { el.hidden = m !== 'profe'; });
    document.querySelectorAll('[data-salir]').forEach(el => { el.hidden = !(m === 'profe' || haySesion); });
    document.querySelectorAll('[data-entrar]').forEach(el => { el.hidden = m === 'profe' || haySesion; });
    if (m === 'publico') { document.querySelectorAll('[data-solo-admin]').forEach(el => { el.hidden = true; }); }
    saludar();
    if (!mostrado) { mostrado = true; $('[data-cargando]').hidden = true; $('[data-contenido]').hidden = false; pintar(); volverAlSitio(); }
    else if (cambia) pintar();
  }
  /* UX-03/UX-04: al llegar desde una muestra de la portada se va a ESA tarjeta y se resalta;
     al volver atrás desde un tablero se recupera la posición donde estaba el profe */
  function volverAlSitio() {
    const destino = hashInicial && document.getElementById(decodeURIComponent(hashInicial.slice(1)));
    const art = destino && destino.closest('article');
    if (art) {
      art.classList.add('t--destacada');
      art.scrollIntoView({ block: 'center' });
      setTimeout(() => art.classList.remove('t--destacada'), 2600);
      return;
    }
    let y = 0;
    try {
      const nav = performance.getEntriesByType('navigation')[0];
      const g = JSON.parse(sessionStorage.getItem('la-catalogo-y') || 'null');
      if (nav && nav.type === 'back_forward' && g && g.q === location.search) y = g.y;
    } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    if (y > 0) requestAnimationFrame(() => scrollTo(0, y));
  }
  if (typeof addEventListener === 'function') addEventListener('pagehide', () => {
    try { sessionStorage.setItem('la-catalogo-y', JSON.stringify({ y: Math.round(scrollY), q: location.search })); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
  });
  function mostrar(perfil, usuario) {
    const nombre = (perfil.nombre || (usuario && (usuario.displayName || usuario.email)) || perfil.correo || '').trim();
    nombrePila = nombre ? nombre.split(' ')[0] : '';
    if (usuario) haySesion = true;
    ponerModo('profe');
    document.querySelectorAll('[data-solo-admin]').forEach(el => { el.hidden = !perfil.admin; });
  }
  const conAcceso = p => !!p && (p.estado === 'aprobado' || p.admin === true);
  /* Favoritos del profe (revisión 20-dic-2026, paso 8): favoritos/<uid>/<tablero> = true, en su cuenta */
  let favs = new Set(), favUid = null;
  async function cargarFavoritos(uid) {
    if (!uid || favUid === uid) return;
    favUid = uid;
    try {
      const F = await LA.app();
      const snap = await F.db.ref('favoritos/' + uid).once('value');
      favs = new Set(Object.keys(snap.val() || {}));
      if (mostrado) pintar();
    } catch (e) { console.warn(e); }
  }
  async function alternarFavorito(nombre, btn) {
    if (!favUid) return;
    const poner = !favs.has(nombre);
    poner ? favs.add(nombre) : favs.delete(nombre);
    ponerFav(btn, poner);
    try {
      const F = await LA.app();
      await F.db.ref('favoritos/' + favUid + '/' + nombre).set(poner ? true : null);
    } catch (e) {
      console.warn(e);
      poner ? favs.delete(nombre) : favs.add(nombre);
      ponerFav(btn, !poner);
    }
  }
  function ponerFav(btn, on) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.title = on ? tr('cat.fav.quitar', 'Quitar de favoritos') : tr('cat.fav.poner', 'Guardar en favoritos');
  }
  /* Si este navegador ya entró antes, el catálogo completo se pinta de una vez y la sesión se confirma por detrás;
     si no, se pinta enseguida el catálogo público (no hace falta esperar a Firebase) */
  Promise.resolve().then(() => {
    let c = null; try { c = JSON.parse(localStorage.getItem('la-perfil') || 'null'); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    if (conAcceso(c)) mostrar(c, null); else ponerModo('publico');
  });
  function comprobar() {
    LA.estado().then(({ usuario, perfil }) => {
      haySesion = !!(usuario && !usuario.isAnonymous);
      if (!usuario || !conAcceso(perfil)) return ponerModo('publico');
      mostrar(perfil, usuario);
      cargarFavoritos(usuario.uid);
    }).catch(err => {
      console.warn(err);
      if (!mostrado) ponerModo('publico');
    });
  }
  comprobar();

  /* ---------- estado de la vista ---------- */
  let rawSearch = location.search;
  if (!rawSearch) {
    try {
      const saved = sessionStorage.getItem('la-catalogo') || '';
      const qIdx = saved.indexOf('?');
      if (qIdx !== -1) rawSearch = saved.slice(qIdx);
    } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
  }
  const url = new URLSearchParams(rawSearch);
  let idioma = ['es', 'en', 'pt'].includes(url.get('idioma')) ? url.get('idioma') : 'es';
  const form = $('[data-filtros]');
  ['nivel', 'habilidad', 'publico', 'texto'].forEach(k => { if (url.get(k)) form.elements[k].value = url.get(k); });
  if (url.get('vivo') === '1') form.elements.vivo.checked = true;
  if (url.get('fav') === '1' && form.elements.fav) form.elements.fav.checked = true;

  /* Rango de cada idioma: siempre A1–C2; los niveles que aún no tienen tableros se marcan «pronto».
     No se muestran cantidades de tableros: solo «En preparación» cuando un idioma aún no tiene ninguno. */
  const NIV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const listaNiveles = arr => {
    try { return new Intl.ListFormat(lang(), { style: 'long', type: 'conjunction' }).format(arr); }
    catch (e) { return arr.join(', '); }
  };
  function cuentas() {
    ['es', 'en', 'pt'].forEach(i => {
      const deI = C.filter(t => t.idioma === i);
      const cuenta = $('[data-cuenta-idioma="' + i + '"]');
      cuenta.textContent = deI.length ? '' : tr('cat.enPreparacion', 'Próximamente');
      cuenta.hidden = !!deI.length;
      $('[data-idioma="' + i + '"]').toggleAttribute('data-vacio', !deI.length);
      if (cuenta.previousSibling && cuenta.previousSibling.nodeType === 3) cuenta.previousSibling.textContent = deI.length ? '' : ' · ';
      const faltan = deI.length ? NIV.filter(n => !deI.some(t => t.nivel === n)) : [];
      $('[data-rango-idioma="' + i + '"]').textContent = tr('cat.rango', 'A1–C2') +
        (faltan.length ? ' (' + fmt(tr('cat.rangoPronto', '{niveles}, pronto'), { niveles: listaNiveles(faltan) }) + ')' : '');
    });
  }
  cuentas();

  const tabs = [...document.querySelectorAll('.idiomas [role="tab"]')];
  tabs.forEach((t, n) => {
    t.addEventListener('click', () => { idioma = t.dataset.idioma; pintar(); });
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return; e.preventDefault();
      const s = tabs[(n + d + tabs.length) % tabs.length]; idioma = s.dataset.idioma; pintar(); s.focus();
    });
  });
  /* Auditoría integral 21-dic (3.4): en celular, habilidad, público y casillas van plegados bajo «Más filtros» */
  const btnMas = $('[data-mas-filtros]');
  btnMas.addEventListener('click', () => {
    const abrir = btnMas.getAttribute('aria-expanded') !== 'true'; masAbierto = true;
    btnMas.setAttribute('aria-expanded', abrir); form.classList.toggle('filtros--abiertos', abrir);
  });
  /* Nueva revisión 21-dic (4.2): al volver de un tablero con filtros extra puestos, «Más filtros» llega abierto */
  let masAbierto = false;
  function contarMas(f) {
    const n = [f.habilidad, f.publico, f.vivo, f.fav].filter(Boolean).length;
    $('[data-mas-n]').textContent = n ? '(' + n + ')' : '';
    if (!masAbierto && n) { masAbierto = true; btnMas.setAttribute('aria-expanded', 'true'); form.classList.add('filtros--abiertos'); }
  }
  /* AUD3-14: el último filtro que se tocó es el primer sospechoso de dejar la lista en cero */
  let ultimoFiltro = '';
  form.addEventListener('input', e => { ultimoFiltro = (e && e.target && e.target.name) || ''; pintar(); });
  $('[data-limpiar]').addEventListener('click', () => { form.reset(); pintar(); form.elements.texto.focus(); });

  /* Si otra parte de la web cambia <html lang>, se repintan los textos generados aquí */
  new MutationObserver(() => { cuentas(); if (modo) saludar(); if (mostrado) pintar(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  function guardarUrl(f) {
    const p = new URLSearchParams();
    if (idioma !== 'es') p.set('idioma', idioma);
    const ql = new URLSearchParams(location.search).get('lang');
    for (const k of ['nivel', 'habilidad', 'publico', 'texto']) if (f[k]) p.set(k, f[k]);
    if (f.vivo) p.set('vivo', '1');
    if (f.fav) p.set('fav', '1');
    if (ql) p.set('lang', ql);
    const qs = p.toString() ? '?' + p : '';
    history.replaceState(null, '', location.pathname + qs);
    try { sessionStorage.setItem('la-catalogo', 'tableros.html' + qs); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
  }

  /* Lucide (ISC): headphones, mic, messages-square, book-open, pencil · una por habilidad (12 dic. 2026) */
  const ICON_HABILIDAD = {
    'comprension-oral': '<svg class="tag__ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
    'expresion-oral': '<svg class="tag__ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg>',
    'interaccion-oral': '<svg class="tag__ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"/></svg>',
    'comprension-lectora': '<svg class="tag__ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/></svg>',
    'expresion-escrita': '<svg class="tag__ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>'
  };
  const NOMBRE_HABILIDAD = {"comprension-oral": "Comprensión oral", "expresion-oral": "Expresión oral", "interaccion-oral": "Interacción oral", "comprension-lectora": "Comprensión lectora", "expresion-escrita": "Expresión escrita"};
  const ICON_PUBLICO = {
    ninos: '<svg class="tag__ico" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6z"></path></svg>',
    adultos: '<svg class="tag__ico" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="5" r="3"></circle><path d="M2.5 14c.6-2.6 2.8-4 5.5-4s4.9 1.4 5.5 4"></path></svg>'
  };
  /* Lucide (ISC): arrow-right, eye, clipboard-copy y check */
  const ICO_ABRIR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  const ICO_VISTA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
  /* Lucide (ISC): star */
  const ICO_FAV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>';
  const ICO_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  /* tableros con práctica para el estudiante (practica/indice.js); sin ese archivo, ninguna tarjeta ofrece «Tarea» */
  const URL_TAREA = n => 'https://linguasacademy.github.io/estudiantes.html?t=' + encodeURIComponent(n);

  /* «Enlace copiado»: un aviso breve abajo, que también lee el lector de pantalla */
  let tAviso = 0;
  function avisar(texto, ok) {
    const a = $('[data-aviso]');
    if (!a) return;
    a.innerHTML = ok ? ICO_OK : '';
    a.appendChild(document.createTextNode(texto));
    a.setAttribute('data-on', '');
    clearTimeout(tAviso);
    tAviso = setTimeout(() => a.removeAttribute('data-on'), ok ? 2000 : 6000);
  }
  function copiar(texto) {
    if (navigator.clipboard && window.isSecureContext !== false) return navigator.clipboard.writeText(texto);
    return new Promise((ok, mal) => {
      const ta = document.createElement('textarea');
      ta.value = texto; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let hecho = false; try { hecho = document.execCommand('copy'); } catch (e) { /* el navegador no lo admite: no es imprescindible */ }
      ta.remove(); hecho ? ok() : mal(new Error('copiar'));
    });
  }

  /* «Tarea» del profe: diálogo con etiqueta opcional → crea tareas/<código> y copia el enlace con &tarea= */
  const dlg = document.getElementById('dlg-tarea');
  const dlgForm = dlg.querySelector('[data-form-tarea]');
  const dlgCrear = dlg.querySelector('[data-crear]');
  const dlgUrl = dlg.querySelector('[data-tarea-url]');
  let dlgTablero = null, dlgOrigen = null, dlgOcupado = false, dlgHecha = null;
  function rotuloCrear(clave, es) { dlgCrear.querySelector('span').textContent = tr(clave, es); }
  /* Nadie llama ya a esta ventana (crear la tarea desde la tarjeta): las tareas se crean en el panel. Queda señalada
     en el informe del 23-dic; quitarla con su diálogo es decisión aparte. */
  // eslint-disable-next-line no-unused-vars
  function abrirTarea(t, origen) {
    dlgTablero = t; dlgOrigen = origen; dlgHecha = null;
    dlg.querySelector('[data-dlg-titulo]').textContent = t.titulo;
    dlgForm.elements.etiqueta.value = '';
    dlgForm.elements.etiqueta.closest('.field').hidden = false;
    dlgUrl.hidden = true;
    rotuloCrear('cat.tarea.crear', 'Copiar enlace de la tarea');
    dlgCrear.disabled = false;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    dlgForm.elements.etiqueta.focus();
  }
  function cerrarTarea() {
    if (dlg.open) { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); }
  }
  dlg.addEventListener('close', () => { dlgOcupado = false; if (dlgOrigen && document.contains(dlgOrigen)) dlgOrigen.focus(); });
  dlg.addEventListener('click', e => { if (e.target === dlg && !dlgOcupado) cerrarTarea(); });
  dlg.addEventListener('cancel', e => { if (dlgOcupado) e.preventDefault(); });
  dlg.querySelector('[data-cancelar]').addEventListener('click', () => { if (!dlgOcupado) cerrarTarea(); });
  dlgForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (dlgOcupado || !dlgTablero) return;
    const nombre = dlgTablero.archivo.replace(/\.html$/, '');
    /* ya creada pero sin copiar (el navegador no dejó): este toque copia */
    if (dlgHecha) {
      return copiar(dlgHecha).then(() => { cerrarTarea(); avisar(tr('cat.tarea.copiada', 'Enlace de la tarea copiado'), true); }, () => {
        const i = dlgUrl.querySelector('input'); i.focus(); i.select();
      });
    }
    dlgOcupado = true; dlgCrear.disabled = true; rotuloCrear('cat.tarea.creando', 'Creando…');
    let hecha = null, fallo = null;
    try { hecha = await LA_TAREAS.crear(nombre, dlgForm.elements.etiqueta.value); } catch (err) { fallo = err; console.warn(err); }
    dlgOcupado = false; dlgCrear.disabled = false;
    if (!hecha) {
      const url = URL_TAREA(nombre);
      const sinSesion = fallo && /sin-sesion/.test(fallo.message || '');
      cerrarTarea();
      return copiar(url).then(() => avisar(sinSesion ? tr('cat.tarea.sinSesion', 'Enlace copiado. Entra con tu cuenta para recibir las entregas en Tareas.')
        : tr('cat.tarea.fallo', 'No se pudo crear la tarea: se copió el enlace sin entregas.'), false))
        .catch(() => avisar(fmt(tr('cat.copiarFallo', 'Copia este enlace: {url}'), { url }), false));
    }
    try {
      await copiar(hecha.url);
      cerrarTarea();
      avisar(tr('cat.tarea.copiada', 'Enlace de la tarea copiado'), true);
    } catch (err) {
      /* creada, pero el portapapeles no respondió: se muestra el enlace y el botón copia con un toque nuevo */
      dlgHecha = hecha.url;
      dlgForm.elements.etiqueta.closest('.field').hidden = true;
      dlgUrl.hidden = false;
      const i = dlgUrl.querySelector('input'); i.value = hecha.url; i.focus(); i.select();
      rotuloCrear('cat.tarea.crear', 'Copiar enlace de la tarea');
    }
  });

  /* tablero de la prueba gratis de este navegador (lo guarda abrir.js; la verdad está en Firebase) */
  const PRUEBA = (() => { try { return localStorage.getItem('la-prueba') || ''; } catch (e) { return ''; } })();
  const MUESTRA = 'a1-en-el-cafe';   /* la misma de abrir.js y de las reglas (claves, prueba) */

  const notaDe = t => (lang() === 'en' && t.notaEn) || (lang() === 'pt' && t.notaPt) || t.nota || '';
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const sinFoto = portada => portada.classList.add('t__portada--sin');

  /* estado amable de un nivel que todavía no tiene tableros */
  function pronto(n) {
    const box = el('div', 'pronto');
    box.appendChild(el('p', 'mano', tr('cat.pronto', 'pronto')));
    box.appendChild(el('p', null, fmt(tr('cat.pronto.texto', 'Estamos preparando los tableros de {nivel}. ¿Quieres que te avisemos?'), { nivel: n })));
    const a = el('a', 'link', tr('cat.pronto.avisar', 'Avísame cuando estén listos'));
    a.href = enlace('entrar.html');
    box.appendChild(a);
    return box;
  }

  function preparar(t) {
    const fuentes = (Array.isArray(t.fuentes) ? t.fuentes : []).filter(f => f && f.texto);
    if (!t.objetivo && !t.paraProfe && !fuentes.length) return null;
    const d = el('details', 't__prep');
    d.appendChild(el('summary', null, tr('cat.prep.titulo', 'Para preparar la clase')));
    const fila = (k, d0, v) => { const p = el('p', null); p.append(el('b', null, tr(k, d0) + ': ')); p.append(v); return p; };
    if (t.objetivo) d.appendChild(fila('cat.prep.objetivo', 'Al terminar puede', t.objetivo));
    if (t.paraProfe) d.appendChild(fila('cat.prep.profe', 'Notas para ti', t.paraProfe));
    if (fuentes.length) {
      d.appendChild(el('b', 't__prep-h', tr('cat.prep.fuentes', 'Fuentes')));
      const ul = el('ul', null);
      fuentes.forEach(f => {
        const li = el('li', null);
        if (f.url && /^https:\/\//.test(f.url)) { const a = el('a', null, f.texto); a.href = f.url; a.target = '_blank'; a.rel = 'noopener'; li.appendChild(a); }
        else li.append(f.texto);
        if (f.fecha) li.append(' (' + f.fecha + ')');
        ul.appendChild(li);
      });
      d.appendChild(ul);
    }
    return d;
  }

  function tarjeta(t) {
    const id = 't-' + t.archivo.replace(/\.html$/, '');
    const art = el('article', 't');
    art.dataset.lang = t.idioma; art.dataset.nivel = t.nivel;
    art.setAttribute('aria-labelledby', id);

    /* portada */
    const portada = el('div', 't__portada');
    if (t.foto) {
      const img = new Image();
      img.addEventListener('error', () => sinFoto(portada), { once: true });
      const base = t.foto.split('?')[0];
      const q = w => base + '?auto=format&fit=crop&w=' + w + '&q=70';
      img.src = q(800);
      img.srcset = q(480) + ' 480w, ' + q(800) + ' 800w';
      img.sizes = '(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 400px';
      img.width = 800; img.height = 500;
      img.alt = t.fotoAlt || '';
      img.decoding = 'async';
      if (nTarjeta >= 3) img.loading = 'lazy';
      portada.appendChild(img);
    } else {
      sinFoto(portada);
    }
    nTarjeta++;
    const resp = el('span', 't__respaldo', t.titulo); resp.setAttribute('aria-hidden', 'true');
    portada.appendChild(resp);
    const sello = el('span', 't__sello');
    sello.innerHTML = '<span class="visually-hidden"></span>';
    sello.firstChild.textContent = tr('cat.nivel', 'Nivel') + ' ';
    sello.append(t.nivel);
    portada.appendChild(sello);
    if (t.vivo) portada.appendChild(el('span', 'tag tag--live', tr('cat.enVivo', 'En vivo')));
    art.appendChild(portada);

    /* texto */
    const body = el('div', 't__body');
    const h = el('h3', null, t.titulo); h.id = id;
    /* Auditoría 2 (AUD-17): el rótulo «Lo que practica» va en la lengua de la página; las formas que siguen son español */
    /* AUD4-26: los códigos internos del mapa (S3, G14 ·) y «(estilo libro)» no se muestran al público */
    const limpio = String(t.desc || '').replace(/\b[SG]\d{1,2}\b\s*(?:·\s*)?/g, '').replace(/\s*\(estilo libro\)/g, '').replace(/^\s+/, '');
    const descV = limpio.charAt(0).toUpperCase() + limpio.slice(1);
    const desc = el('p', 't__desc'); desc.title = descV;
    const formas = descV.replace(/^Lo que practica:\s*/, '');
    if (formas !== descV) { desc.append(el('b', '', tr('cat.practica', 'Lo que practica') + ': ')); const f = el('span', '', formas); f.lang = 'es'; desc.append(f); }
    else { desc.textContent = descV; desc.lang = 'es'; }
    body.append(h, desc);
    const nota = notaDe(t);
    if (nota) body.appendChild(el('p', 'mano t__nota', nota));
    art.appendChild(body);

    /* etiquetas */
    const m = el('div', 't__meta');
    if (t.habilidad && ICON_HABILIDAD[t.habilidad]) {
      const hTag = el('span', 'tag tag--ico tag--habilidad');
      hTag.innerHTML = ICON_HABILIDAD[t.habilidad] + '<span></span>';
      hTag.querySelector('span').textContent = tr('hab.' + t.habilidad, NOMBRE_HABILIDAD[t.habilidad]);
      m.appendChild(hTag);
    }
    const pKey = t.publico === 'ninos' ? 'ninos' : 'adultos';
    const pTag = el('span', 'tag tag--ico');
    pTag.innerHTML = ICON_PUBLICO[pKey] + '<span></span>';
    pTag.querySelector('span').textContent = pKey === 'ninos' ? tr('cat.ninos', 'Niños') : tr('cat.adultos', 'Adultos');
    m.appendChild(pTag);
    if (t.prueba) m.appendChild(el('span', 'tag tag--prueba', tr('cat.clasePrueba', 'Clase de prueba')));
    art.appendChild(m);

    /* Solo para el profe (Arley, 20-dic-2026, auditoría PED-01/09/12): objetivo, notas y fuentes de la clase.
       Nunca van en el tablero; aquí se ven plegadas en «Para preparar la clase». */
    if (modo === 'profe') { const prep = preparar(t); if (prep) art.appendChild(prep); }

    /* acciones */
    const acc = el('div', 't__acciones');
    const nombreT = t.archivo.replace(/\.html$/, '');
    const accion = (tag, cls, ico, texto, final) => {
      const a = el(tag, 't__accion ' + cls);
      a.innerHTML = (final ? '' : ico) + '<span></span><span class="visually-hidden"></span>' + (final ? ico : '');
      a.querySelector('span').textContent = texto;
      a.querySelector('.visually-hidden').textContent = ': ' + t.titulo;
      return a;
    };
    if (modo === 'profe') {
      const abrir = accion('a', 't__accion--abrir', ICO_ABRIR, tr('cat.abrir', 'Abrir'), true);
      abrir.href = t.archivo;
      acc.append(abrir);
      if (favUid) {
        const fav = el('button', 't__fav');
        fav.type = 'button';
        fav.innerHTML = ICO_FAV + '<span class="visually-hidden"></span>';
        fav.querySelector('span').textContent = tr('cat.fav.aria', 'Favorito') + ': ' + t.titulo;
        ponerFav(fav, favs.has(nombreT));
        fav.addEventListener('click', () => alternarFavorito(nombreT, fav));
        acc.append(fav);
      }
    } else if (nombreT === MUESTRA) {
      /* visitante: la clase de muestra es el único tablero que se abre sin cuenta (abrir.js apunta prueba/<uid>) */
      const probar = PRUEBA ? accion('a', 't__accion--abrir', ICO_ABRIR, tr('cat.abrir', 'Abrir'), true)
        : accion('a', 't__accion--abrir t__accion--probar', ICO_VISTA, tr('cat.probar', 'Probar este tablero'));
      probar.href = t.archivo + '?probar=1';
      acc.append(probar);
    } else {
      const entrar = accion('a', 't__accion--entrar', '', tr('cat.entrarAbrir', 'Entrar para abrir'));
      entrar.href = enlace('entrar.html?volver=' + t.archivo + (PRUEBA ? '&motivo=prueba' : ''));
      acc.append(entrar);
    }
    /* Las tareas se crean en un solo sitio: panel.html#tareas (Arley 19-dic-2026, sin botones repetidos) */
    art.appendChild(acc);
    return art;
  }

  function pintar() {
    tabs.forEach(t => { const on = t.dataset.idioma === idioma; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    $('#resultados').setAttribute('aria-labelledby', 'i-' + idioma);
    const f = Object.fromEntries(new FormData(form));
    f.vivo = form.elements.vivo.checked;
    f.fav = modo === 'profe' && form.elements.fav.checked;
    guardarUrl(f);

    const delIdioma = C.filter(t => t.idioma === idioma);
    /* Auditoría 2 (AUD-05/AUD-18): una habilidad sin ningún tablero no se ofrece como filtro (salvo si ya está elegida) */
    for (const o of $('#b-habilidad').querySelectorAll('option')) if (o.value) o.hidden = o.disabled = o.value !== f.habilidad && !delIdioma.some(t => t.habilidad === o.value);
    /* Auditoría integral 21-dic (3.2): «Para» tampoco ofrece categorías vacías (p. ej. «Clase de prueba» sin tableros marcados) */
    const dePublico = (t, v) => v === 'prueba' ? !!t.prueba : t.publico === v;
    for (const o of $('#b-publico').querySelectorAll('option')) if (o.value) o.hidden = o.disabled = o.value !== f.publico && !delIdioma.some(t => dePublico(t, o.value));
    /* (3.3) «Solo en vivo» solo aparece si hay tableros con y sin sala; si no, no reduce nada */
    const chkVivo = form.elements.vivo.closest('.chk');
    chkVivo.hidden = !f.vivo && (delIdioma.every(t => t.vivo) || !delIdioma.some(t => t.vivo));
    contarMas(f);
    document.querySelectorAll('[data-pronto]').forEach(p => {
      p.hidden = delIdioma.some(t => t.nivel === p.dataset.pronto);
      p.textContent = tr('cat.pronto', 'pronto');
    });
    const lista = $('[data-lista]');
    lista.textContent = '';
    nTarjeta = 0;
    form.hidden = !delIdioma.length;

    if (!delIdioma.length) {
      const v = document.getElementById('tpl-vacio').content.cloneNode(true);
      const img = v.querySelector('img'), cfg = VACIO[idioma];
      img.src = cfg.img + '-1100.jpg'; img.srcset = cfg.img + '-600.jpg 600w, ' + cfg.img + '-1100.jpg 1100w'; img.sizes = '(max-width: 1023px) 100vw, 48vw'; img.alt = tr(cfg.alt[0], cfg.alt[1]);
      v.querySelector('h2').textContent = fmt(tr('cat.vacio.titulo', 'Tableros de {idioma} en preparación'), { idioma: idiomaNombre(idioma) });
      v.querySelector('.lead').textContent = fmt(tr('cat.vacio.texto', 'Aparecerán aquí, ordenados por nivel, en cuanto estén listos. Mientras tanto, hay tableros de español con las consignas en {idioma}.'),
        { idioma: idiomaNombre(idioma) });
      const ir = v.querySelector('[data-a-espanol]');
      ir.textContent = fmt(tr('cat.vacio.boton', 'Ver los de español con consignas en {idioma}'), { idioma: idiomaNombre(idioma) });
      ir.addEventListener('click', () => { idioma = 'es'; form.reset(); pintar(); $('#i-es').focus(); });
      lista.appendChild(v);
      $('[data-resumen]').textContent = fmt(tr('cat.vacio.resumen', 'Todavía no hay tableros de {idioma}.'), { idioma: idiomaNombre(idioma) });
      $('[data-limpiar]').hidden = true;
      return;
    }

    const txt = sinTildes(f.texto || '').trim();
    const pasa = (t, g, q) =>
      (!g.nivel || t.nivel === g.nivel) &&
      (!g.habilidad || t.habilidad === g.habilidad) &&
      (!g.consignas || t.consignas === g.consignas) &&
      (!g.publico || (g.publico === 'prueba' ? t.prueba : t.publico === g.publico)) &&
      (!g.vivo || t.vivo) &&
      (!g.fav || favs.has(t.archivo.replace(/\.html$/, ''))) &&
      (!q || sinTildes(t.titulo + ' ' + t.desc + ' ' + notaDe(t)).includes(q));
    const hay = delIdioma.filter(t => pasa(t, f, txt));
    /* AUD4-26: al buscar, primero los tableros cuyo título contiene lo buscado */
    if (txt) hay.sort((a, b) => (sinTildes(b.titulo).includes(txt) ? 1 : 0) - (sinTildes(a.titulo).includes(txt) ? 1 : 0));
    const filtrando = !!(f.nivel || f.habilidad || f.consignas || f.publico || f.vivo || f.fav || txt);
    $('[data-limpiar]').hidden = !filtrando;
    /* el número solo aparece como resultado de una búsqueda o un filtro */
    $('[data-resumen]').textContent = !filtrando ? '' : hay.length === 1 ? nTableros(1)
      : fmt(tr('cat.nConFiltros', '{n} tableros con estos filtros'), { n: hay.length });

    const soloOtros = !!(f.habilidad || f.consignas || f.publico || f.vivo || f.fav || txt);
    const nivelVacio = f.nivel && !delIdioma.some(t => t.nivel === f.nivel);
    if (nivelVacio) $('[data-resumen]').textContent = fmt(tr('cat.pronto.resumen', 'Los tableros de {nivel} llegan pronto.'), { nivel: f.nivel });
    if (!hay.length && !nivelVacio) {
      if (f.fav && !favs.size) { lista.appendChild(el('p', 'lead', tr('cat.fav.vacio', 'Aún no tienes favoritos. Toca la estrella de un tablero para guardarlo aquí.'))); return; }
      /* Auditoría 2 (AUD-18): decir qué filtro deja la lista vacía y ofrecer quitarlo de un toque */
      /* Auditoría 3 (AUD3-14): se busca el filtro que deja la lista en cero (el que, quitado solo, más tableros
         devuelve) y el mensaje habla de ese filtro, con un botón que quita solo ese. */
      const activos = [['texto', !!txt], ['nivel', !!f.nivel], ['habilidad', !!f.habilidad], ['publico', !!f.publico], ['vivo', !!f.vivo], ['fav', !!f.fav]]
        .filter(a => a[1]).map(a => a[0]);
      let culpa = '', nCulpa = 0;
      for (const k of activos) {
        const g = Object.assign({}, f); g[k] = (k === 'vivo' || k === 'fav') ? false : '';
        const n = delIdioma.filter(t => pasa(t, g, k === 'texto' ? '' : txt)).length;
        if (n > nCulpa) { culpa = k; nCulpa = n; }
        if (n > 0 && k === ultimoFiltro) { culpa = k; nCulpa = n; break; }
      }
      const elegido = nombre => { const s = form.elements[nombre]; return s && s.selectedOptions && s.selectedOptions[0] ? s.selectedOptions[0].textContent.trim() : ''; };
      const datos = { q: (f.texto || '').trim(), nivel: f.nivel, hab: elegido('habilidad'), para: elegido('publico'), tableros: nTableros(nCulpa) };
      const MSG = {
        texto: ['cat.sin.texto', 'Ningún tablero coincide con «{q}» con estos filtros. Sin la búsqueda hay {tableros}.', 'cat.sin.b.texto', 'Borrar la búsqueda'],
        nivel: ['cat.sin.nivel', 'En {nivel} no hay tableros con estos filtros. En los otros niveles hay {tableros}.', 'cat.sin.b.nivel', 'Ver todos los niveles'],
        habilidad: ['cat.sin.habilidad', 'No hay tableros de {hab} con estos filtros. Sin esa habilidad hay {tableros}.', 'cat.sin.b.habilidad', 'Ver todas las habilidades'],
        publico: ['cat.sin.publico', 'No hay tableros para «{para}» con estos filtros. Sin ese filtro hay {tableros}.', 'cat.sin.b.publico', 'Ver para todos'],
        vivo: ['cat.sin.vivo', 'Ninguno de estos tableros tiene sala en vivo. Sin ese filtro hay {tableros}.', 'cat.sin.b.vivo', 'Quitar «Solo en vivo»'],
        fav: ['cat.sin.fav', 'Ninguno de tus favoritos coincide. Fuera de tus favoritos hay {tableros}.', 'cat.sin.b.fav', 'Ver todos, no solo favoritos']
      };
      const vacio = el('div', 'cat-sin');
      const m = culpa && MSG[culpa];
      vacio.appendChild(el('p', 'lead', m ? fmt(tr(m[0], m[1]), datos) : tr('cat.sinResultados', 'Ningún tablero coincide con estos filtros. Prueba con otro nivel o quita la búsqueda.')));
      if (m) vacio.firstChild.setAttribute('data-sin', culpa);
      const fila = el('div', 'btn-row');
      if (m) {
        const uno = el('button', 'btn btn--secondary', tr(m[2], m[3]));
        uno.type = 'button'; uno.setAttribute('data-quitar-uno', culpa);
        uno.addEventListener('click', () => {
          const e = form.elements[culpa];
          if (culpa === 'nivel') form.querySelector('input[name="nivel"][value=""]').checked = true;
          else if (culpa === 'vivo' || culpa === 'fav') e.checked = false;
          else e.value = '';
          pintar();
          const foco = culpa === 'nivel' ? form.querySelector('input[name="nivel"][value=""]') : e;
          if (foco && foco.focus) foco.focus();
        });
        fila.appendChild(uno);
      }
      if (!m || activos.length > 1) {
        const quitar = el('button', 'btn ' + (m ? 'btn--ghost' : 'btn--secondary'), tr('cat.f.quitar', 'Quitar los filtros'));
        quitar.type = 'button';
        quitar.addEventListener('click', () => $('[data-limpiar]').click());
        fila.appendChild(quitar);
      }
      vacio.appendChild(fila);
      lista.appendChild(vacio);
      /* AUD4-26: un solo botón para limpiar: el del aviso; el de la línea de resumen se esconde */
      $('[data-limpiar]').hidden = true;
      return;
    }
    for (const n of Object.keys(NIVELES)) {
      const deN = hay.filter(t => t.nivel === n);
      const vacioNivel = !delIdioma.some(t => t.nivel === n);
      /* los niveles todavía sin tableros se ven siempre, salvo que se busque o se elija otro nivel */
      const verPronto = vacioNivel && (f.nivel === n || (!f.nivel && !soloOtros));
      if (!deN.length && !verPronto) continue;
      const s = document.createElement('section'); s.className = 'nivel'; s.dataset.nivel = n; s.setAttribute('aria-labelledby', 'n-' + n);
      s.innerHTML = '<header class="nivel__head"><b aria-hidden="true">' + n + '</b><div><h2 id="n-' + n + '"></h2><p></p></div><span class="label"></span></header><div class="lista"></div>';
      s.querySelector('h2').innerHTML = '<span class="visually-hidden">' + n + ', </span>';
      s.querySelector('h2').append(nivelNombre(n));
      s.querySelector('p').textContent = nivelDesc(n);
      if (vacioNivel) {
        s.querySelector('.label').textContent = tr('cat.pronto', 'pronto');
        s.querySelector('.lista').replaceWith(pronto(n));
      } else {
        const l = s.querySelector('.lista'); deN.forEach(t => l.appendChild(tarjeta(t)));
      }
      lista.appendChild(s);
    }
  }
})();
