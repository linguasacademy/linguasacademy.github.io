/* =====================================================================
   panel-espacio.js · Lingua's Academy
   Pestañas del espacio del profe (panel.html): Estudiantes y Tareas.
   Datos con window.LA_ESPACIO (assets/espacio.js); utilidades y acceso
   con window.LA_PANEL (assets/panel.js). Iconos: Lucide (ISC).
   ===================================================================== */
(() => {
  'use strict';

  const P = window.LA_PANEL, E = window.LA_ESPACIO;
  const { T, h, boton, avisar, copiar, confirmar, fecha } = P;
  Object.assign(P.ICO, {
    'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'user-minus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" x2="16" y1="11" y2="11"/>'
  });
  const $ = s => document.querySelector(s);
  const fallo = e => { console.warn(e); avisar(T('panel.error'), false); };
  const may = s => s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s;
  const IDIOMAS = ['es', 'en', 'pt'];
  const NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  /* ---------- pestañas (role=tablist; flechas, Inicio y Fin) ---------- */
  const tabs = [...document.querySelectorAll('[data-pestanas] [role="tab"]')];
  const deHash = () => {
    const x = location.hash || '';
    if (/^#(t=|tareas$)/.test(x)) return 'tareas';
    const m = /^#([a-z]+)/.exec(x);
    return m && tabs.some(t => t.dataset.tab === m[1]) ? m[1] : null;
  };
  function mostrar(nombre, foco) {
    tabs.forEach(t => {
      const on = t.dataset.tab === nombre;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && foco) t.focus();
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      mostrar(t.dataset.tab);
      try { history.replaceState(history.state, '', location.pathname + location.search + '#' + t.dataset.tab); } catch (e) {}
    });
    t.addEventListener('keydown', e => {
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (j == null) return;
      e.preventDefault();
      const d = tabs[(j + tabs.length) % tabs.length];
      d.click(); d.focus();
    });
  });
  addEventListener('hashchange', () => { const n = deHash(); if (n) mostrar(n); });
  mostrar(deHash() || 'estudiantes');

  /* ---------- Estudiantes ---------- */
  const caja = $('[data-esp-estudiantes]');
  const estado = $('[data-esp-estado]');
  let inv = null, lista = [];

  async function cargar() {
    [inv, lista] = await Promise.all([E.invitacion(), E.alumnos()]);
    estado.hidden = true; caja.hidden = false;
    pintar();
  }

  function selector(a, campo, opciones, etiqueta) {
    const id = 'al-' + campo + '-' + a.uid.replace(/[^A-Za-z0-9_-]/g, '');
    const sel = h('select', { id, 'data-foco': id },
      h('option', { value: '', text: T('esp.al.sin') }),
      opciones.map(([v, txt]) => h('option', { value: v, text: txt })));
    sel.value = a[campo] || '';
    sel.addEventListener('change', () => {
      a[campo] = sel.value || undefined;
      E.actualizarAlumno(a.uid, { [campo]: sel.value || null }).then(() => avisar(T('esp.guardado'), true), fallo);
    });
    return h('div.field.al__campo', null, h('label', { for: id, text: etiqueta }), sel);
  }

  function fila(a) {
    return h('li.al__fila', { 'data-alumno': a.uid },
      h('div.al__quien', null,
        h('span.al__nombre', { text: a.nombre || '—' }),
        a.unido ? h('span.al__meta', { text: T('esp.al.unido', { fecha: fecha(a.unido) }) }) : null),
      selector(a, 'idioma', IDIOMAS.map(l => [l, may(T('cat.idioma.' + l))]), T('esp.al.idioma')),
      selector(a, 'nivel', NIVELES.map(n => [n, n]), T('esp.al.nivel')),
      boton('btn--ghost btn--sm btn--peligro-t al__quitar', 'user-minus', T('esp.al.quitar'),
        { 'aria-label': T('esp.al.quitar_aria', { nombre: a.nombre || '' }), 'data-foco': 'quitar-' + a.uid, onclick: () => quitar(a) }));
  }

  function pintar() {
    if (!inv) return;
    caja.textContent = '';
    const url = inv.enlace;
    caja.append(
      h('div.inv', null,
        h('div.inv__txt', null,
          h('h2.esp__h', { text: T('esp.inv.titulo') }),
          h('p.esp__lead', { text: T('esp.inv.texto') })),
        h('div.inv__fila', null,
          h('span.inv__url', { title: url, 'data-inv-url': '' }, h('span.visually-hidden', { text: T('esp.inv.enlace') + ': ' }), url.replace(/^https:\/\//, '')),
          boton('btn--primary btn--sm', 'copy', T('esp.inv.copiar'), { 'data-foco': 'inv-copiar', onclick: () => copiarInv() })),
        boton('btn--ghost btn--sm inv__nuevo', 'refresh-cw', T('esp.inv.nuevo'), { 'data-foco': 'inv-nuevo', onclick: () => nueva() })),
      h('div.al-cab', null,
        h('h2.esp__h', null, T('esp.tab.estudiantes'), ' ', h('span.cuenta' + (lista.length ? '.cuenta--hay' : ''), { text: String(lista.length) }))),
      lista.length
        ? h('ul.al', { 'aria-label': T('esp.tab.estudiantes') }, lista.map(fila))
        : h('div.pv.al__vacio', { 'data-al-vacio': '' }, h('p', { text: T('esp.al.vacio') })));
  }

  function copiarInv() {
    copiar(inv.enlace).then(() => avisar(T('panel.copiado'), true), () => avisar(T('panel.copiarFallo', { url: inv.enlace }), false));
  }
  async function nueva() {
    if (!await confirmar(T('esp.inv.nuevo.titulo'), T('esp.inv.nuevo.texto'), T('esp.inv.nuevo.si'))) return;
    try { inv = await E.nuevaInvitacion(); pintar(); avisar(T('esp.inv.nuevo.ok'), true); } catch (e) { fallo(e); }
  }
  async function quitar(a) {
    const nombre = a.nombre || '';
    if (!await confirmar(T('esp.al.quitar.titulo', { nombre }), T('esp.al.quitar.texto'), T('esp.al.quitar'))) return;
    try {
      await E.quitarAlumno(a.uid);
      lista = lista.filter(x => x.uid !== a.uid);
      pintar();
      avisar(T('esp.al.quitado', { nombre }), true);
      const cab = caja.querySelector('.al-cab h2');
      cab.tabIndex = -1; cab.focus();
    } catch (e) { fallo(e); }
  }

  document.addEventListener('la:idioma', pintar);
  P.listo.then(() => cargar().catch(e => { console.warn(e); estado.removeAttribute('data-i18n'); estado.textContent = T('panel.errorCarga'); }));
})();
