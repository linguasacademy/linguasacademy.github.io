/* =====================================================================
   panel.js · Lingua's Academy
   Base del espacio del profe (panel.html): acceso, avisos, portapapeles,
   confirmación propia e iconos que usa assets/panel-espacio.js (window.LA_PANEL).
   Iconos: Lucide (ISC).
   ===================================================================== */
(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const T = (k, vars) => {
    const v = window.LAi18n ? LAi18n.t(k) : k;
    return vars ? String(v).replace(/\{(\w+)\}/g, (m, p) => (p in vars ? vars[p] : m)) : String(v);
  };
  const lang = () => document.documentElement.lang || 'es';
  const enlace = h => (window.LAi18n ? LAi18n.enlace(h) : h);
  const conAcceso = p => !!p && (p.estado === 'aprobado' || p.admin === true);
  const CAT = {};
  (window.CATALOGO || []).forEach(c => { CAT[String(c.archivo || '').replace(/\.html$/, '')] = c; });

  /* ---------- iconos (Lucide, ISC) ---------- */
  const ICO = {
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    'archive-restore': '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',
    'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };
  function icono(n) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'ico'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2');
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ICO[n] || '';
    return s;
  }
  /* h('div.clase', {attr}, ...hijos): el texto siempre como textContent */
  function h(tag, attrs, ...hijos) {
    const [nombre, ...clases] = tag.split('.');
    const e = document.createElement(nombre);
    if (clases.length) e.className = clases.join(' ');
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'text') e.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : String(v));
    }
    for (const c of hijos.flat()) if (c != null && c !== false) e.append(typeof c === 'string' || typeof c === 'number' ? String(c) : c);
    return e;
  }
  const boton = (clase, ico, texto, attrs) => h('button.btn.' + clase.split(' ').join('.'), Object.assign({ type: 'button' }, attrs), ico ? icono(ico) : null, h('span', { text: texto }));

  /* ---------- formato ---------- */
  function fecha(ms, conHora) {
    if (!ms) return '';
    const d = new Date(ms), mismoAnio = d.getFullYear() === new Date().getFullYear();
    const o = { day: 'numeric', month: 'short' };
    if (!mismoAnio) o.year = 'numeric';
    if (conHora) { o.hour = '2-digit'; o.minute = '2-digit'; }
    try { return new Intl.DateTimeFormat(lang(), o).format(d); } catch (e) { return d.toISOString().slice(0, 10); }
  }
  /* ---------- aviso, portapapeles y confirmación propia ---------- */
  let tAviso = 0;
  function avisar(texto, ok) {
    const a = $('[data-aviso]');
    a.textContent = '';
    if (ok) a.append(icono('check'));
    a.append(texto);
    a.setAttribute('data-on', '');
    clearTimeout(tAviso);
    tAviso = setTimeout(() => a.removeAttribute('data-on'), ok ? 2200 : 6000);
  }
  function copiar(texto) {
    if (navigator.clipboard && window.isSecureContext !== false) return navigator.clipboard.writeText(texto);
    return new Promise((ok, mal) => {
      const ta = h('textarea', { readonly: true }); ta.value = texto; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.append(ta); ta.select();
      let hecho = false; try { hecho = document.execCommand('copy'); } catch (e) { /* el navegador no lo admite: no es imprescindible */ }
      ta.remove(); hecho ? ok() : mal(new Error('copiar'));
    });
  }
  const dlg = $('#dlg-confirmar');
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close('no'); });
  function confirmar(titulo, texto, si) {
    return new Promise(ok => {
      dlg.querySelector('#dlg-confirmar-t').textContent = titulo;
      dlg.querySelector('#dlg-confirmar-d').textContent = texto;
      dlg.querySelector('[data-si]').textContent = si;
      const antes = document.activeElement;
      dlg.returnValue = '';
      dlg.addEventListener('close', () => {
        ok(dlg.returnValue === 'si');
        if (antes && document.contains(antes)) antes.focus();
      }, { once: true });
      dlg.showModal();
      dlg.querySelector('[data-no]').focus();
    });
  }

  /* ---------- estado ---------- */
  /* La lista de entregas por tarea (#t=<código>) salió del panel el 9-dic-2026; su código se quitó el 20-dic-2026
     (revisión de los perfiles, paso 9): la corrección vive en panel-espacio.js, pestaña Tareas. */
  function ponerEstado(texto, aviso) {
    /* [data-esp-estado] y no [data-estado]: ese atributo también lo llevan las filas de la lista de estudiantes, y el
       aviso de conexión reemplazaba el nombre del primer estudiante (hallado en la quinta auditoría, AUD5-03). */
    const e = $('[data-esp-estado]');
    if (!e) return;
    e.removeAttribute('data-i18n');
    e.textContent = texto; e.hidden = !texto;
    e.classList.toggle('panel__estado--error', !!texto);
    e.classList.toggle('panel__estado--aviso', !!texto && aviso === true);
  }

  /* utilidades y acceso compartidos con assets/panel-espacio.js (pestañas Estudiantes y Agenda) */
  let listo; const LISTO = new Promise(ok => { listo = ok; });
  window.LA_PANEL = { T, h, icono, ICO, boton, avisar, copiar, confirmar, fecha, enlace, CAT, listo: LISTO };
  document.querySelectorAll('[data-salir]').forEach(b => b.addEventListener('click', async () => { await LA.salir().catch(() => {}); location.replace('./'); }));
  /* Quinta auditoría AUD5-03: si no se puede conectar, el mensaje dice qué se está viendo (lo guardado en este equipo,
     si lo hay) y se vuelve a intentar solo al recuperar la conexión o a los 20 s; nunca queda «cargando» para siempre. */
  let reintento = null, fallado = false;
  /* tras un fallo, el estado vuelve a «Cargando…» (o se quita el aviso si ya hay datos guardados a la vista) */
  function volverACargar() {
    const e = $('[data-esp-estado]'); if (!e) return;
    e.classList.remove('panel__estado--error', 'panel__estado--aviso');
    if (e.classList.contains('con-datos')) { e.hidden = true; return; }
    e.textContent = T('panel.cargandoEsp'); e.hidden = false;
  }
  function fallo(e) {
    console.warn(e); fallado = true;
    let guardado = false;
    try { guardado = !!JSON.parse(localStorage.getItem('la-panel') || 'null'); } catch (x) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    ponerEstado(T(guardado ? 'panel.sinConexionGuardado' : navigator.onLine === false ? 'panel.sinConexion' : 'panel.errorCarga'), guardado);
    if (reintento) return;
    const otraVez = () => { clearTimeout(reintento.t); window.removeEventListener('online', otraVez); reintento = null; iniciar(); };
    reintento = { t: setTimeout(otraVez, 20000) };
    window.addEventListener('online', otraVez);
  }
  async function iniciar() {
    let r;
    try { r = await LA.estado(); } catch (e) { fallo(e); return; }
    if (fallado) { fallado = false; volverACargar(); }
    if (!r.usuario || !conAcceso(r.perfil)) { location.replace(enlace('entrar.html?volver=panel.html')); return; }
    document.querySelectorAll('[data-salir]').forEach(el => { el.hidden = false; });
    document.querySelectorAll('[data-solo-admin]').forEach(el => { el.hidden = !r.perfil.admin; });
    try { await LA.app(); } catch (e) { fallo(e); return; }
    listo(r);
  }
  iniciar();
})();
