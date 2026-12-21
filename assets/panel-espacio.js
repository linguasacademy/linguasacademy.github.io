/* =====================================================================
   panel-espacio.js · Lingua's Academy
   Espacio del profe (panel.html). Reorganizado el 20-dic-2026 (revisión de los perfiles):
     Inicio       lo inmediato: continuar clases y entregas por corregir.
     Estudiantes  buscador y filtros (absorbe la antigua sección Avance) y la ficha de cada uno
                  en cuatro pestañas: Resumen · Historial · Progreso · Notas.
     Tareas       Por corregir · Pendientes · Revisadas · Crear tarea, con un solo bloque de
                  corrección que se abre desde aquí, el Inicio o la ficha.
   Movimiento: cambio de sección y de vista con fundido y desplazamiento corto
   (curva cubic-bezier(.32,.72,0,1)); con «reducir movimiento», solo fundido.
   Datos con window.LA_ESPACIO (assets/espacio.js); utilidades y acceso con
   window.LA_PANEL (assets/panel.js). Iconos: Lucide (ISC).
   ===================================================================== */
(() => {
  'use strict';

  const P = window.LA_PANEL, E = window.LA_ESPACIO;
  const { T, h, boton, avisar, copiar, confirmar, fecha } = P;
  Object.assign(P.ICO, {
    ellipsis: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"/>',
    'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'user-minus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" x2="16" y1="11" y2="11"/>',
    'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
    'calendar-plus': '<path d="M8 2v4"/><path d="M16 2v4"/><path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"/><path d="M3 10h18"/><path d="M16 19h6"/><path d="M19 16v6"/>',
    'calendar': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    'play': '<polygon points="6 3 20 12 6 21 6 3"/>',
    'send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'circle-dashed': '<path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0"/><path d="M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7"/><path d="M21.82 10.1a9.93 9.93 0 0 1 0 3.8"/><path d="M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69"/><path d="M13.9 21.82a9.94 9.94 0 0 1-3.8 0"/><path d="M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7"/><path d="M2.18 13.9a9.93 9.93 0 0 1 0-3.8"/><path d="M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"/>',
    'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'clipboard-check': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    'chart-line': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'sticky-note': '<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'
  });
  const ico = P.icono;
  const $ = s => document.querySelector(s);
  const fallo = e => { console.warn(e); avisar(T('panel.error'), false); };
  const may = s => s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s;
  const IDIOMAS = ['es', 'en', 'pt'];
  const NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const lenguaDe = n => { const c = P.CAT[n]; return c ? c.idioma : 'es'; };
  const nivelDe = n => { const c = P.CAT[n]; return c ? c.nivel : ''; };
  /* un tablero que ya no está en el catálogo se nombra por su archivo, sin nivel ni guiones («Que estas viendo») */
  const tituloDe = (n, guardado) => { const c = P.CAT[n]; if (c) return c.titulo; if (guardado) return guardado;
    const t = String(n || '').replace(/^[abc][12]-/i, '').replace(/-/g, ' '); return t ? t.charAt(0).toLocaleUpperCase() + t.slice(1) : n; };
  const tipoNombre = x => { const k = 'panel.tipo.' + x; const v = T(k); return v === k || v === 'undefined' ? T('panel.tipo.otro') : v; };
  const registrado = a => !!(a && (a.cuenta || !a.manual));
  const iniciales = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(p => p.charAt(0).toLocaleUpperCase()).join('') || '?';
  const focoEn = sel => requestAnimationFrame(() => { const e = typeof sel === 'string' ? document.querySelector(sel) : sel; if (e) e.focus({ preventScroll: true }); });
  const tituloTablero = (n, guardado, attrs) => h('span', Object.assign({ lang: lenguaDe(n), text: tituloDe(n, guardado) }, attrs || {}));
  const tono = p => p >= 80 ? 'alto' : p < 50 ? 'bajo' : 'medio';
  const tablerosN = (a, b) => b === 1 ? T('esp.al.tablerosUno', { a }) : T('esp.al.tablerosN', { a, b });
  /* lo que el profe tiene pendiente con cada estudiante: entregadas sin corregir y tareas sin entregar */
  /* Por corregir: TODA entrega sin corrección, sea o no la última (revisión del 20-dic: ninguna se oculta).
     Sin entregar: solo la última tarea; una anterior sin entregar quedó reemplazada por la nueva. */
  const porCorregir = uid => tareasDe(uid).filter(x => x.entregada && !hayComentario(x)).length;
  const sinEntregar = uid => [ultimaTarea(tareasDe(uid))].filter(x => x && !x.entregada).length;

  /* ---------- movimiento ---------- */
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const CURVA = 'cubic-bezier(.32,.72,0,1)';
  /* Entrada de una vista: fundido y un desplazamiento corto en la dirección del cambio */
  function entrar(el, dx, dy) {
    if (!el || !el.animate) return;
    const desde = quieto.matches ? { opacity: 0 } : { opacity: 0, transform: `translate(${dx || 0}px, ${dy == null ? 8 : dy}px)` };
    const hasta = quieto.matches ? { opacity: 1 } : { opacity: 1, transform: 'none' };
    el.animate([desde, hasta], { duration: quieto.matches ? 160 : 380, easing: CURVA });
  }
  /* Tarjetas que llegan juntas: una detrás de otra (30 ms), solo las primeras ocho */
  function cascada(lista) {
    if (quieto.matches || !lista) return;
    [...lista].slice(0, 8).forEach((el, i) => el.animate && el.animate(
      [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
      { duration: 360, delay: 40 + i * 30, easing: CURVA, fill: 'backwards' }));
  }
  function salir(el) {
    if (!el || !el.animate || el.hidden) return Promise.resolve();
    const a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: quieto.matches ? 90 : 130, easing: 'ease-out', fill: 'forwards' });
    return a.finished.then(() => a, () => a).then(x => { requestAnimationFrame(() => x.cancel()); });
  }

  /* ---------- pestañas (role=tablist; flechas, Inicio y Fin) ---------- */
  const tabs = [...document.querySelectorAll('[data-pestanas] [role="tab"]')];
  const pista = $('[data-pista]');
  const deHash = () => {
    const x = location.hash || '';
    if (/^#(t=|tareas$)/.test(x)) return 'tareas';
    if (/^#e=/.test(x)) return 'estudiantes';
    /* la antigua sección Avance vive ahora en Estudiantes, con el filtro de tableros sin terminar */
    if (x === '#agenda' || x === '#avance') { filtro.ver = 'curso'; return 'estudiantes'; }
    const m = /^#([a-z]+)/.exec(x);
    return m && tabs.some(t => t.dataset.tab === m[1]) ? m[1] : null;
  };
  /* La pastilla del segmento activo se desliza bajo la pestaña elegida */
  function moverPista(animar) {
    const t = tabs.find(x => x.getAttribute('aria-selected') === 'true');
    if (!pista || !t || !t.offsetWidth) return;
    if (!animar || quieto.matches) pista.style.transition = 'none';
    pista.style.width = t.offsetWidth + 'px';
    pista.style.transform = 'translateX(' + t.offsetLeft + 'px)';
    pista.dataset.lista = '';
    if (!animar || quieto.matches) requestAnimationFrame(() => requestAnimationFrame(() => { pista.style.transition = ''; }));
  }
  let actual = null, turno = 0;
  async function mostrar(nombre, foco) {
    const tab = tabs.find(t => t.dataset.tab === nombre);
    if (nombre === actual) { if (foco) tab.focus(); return; }
    const antes = actual, iA = tabs.findIndex(t => t.dataset.tab === antes), iN = tabs.indexOf(tab);
    actual = nombre;
    const mio = ++turno;
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && foco) t.focus();
    });
    moverPista(antes != null);
    const nuevo = document.getElementById('p-' + nombre);
    const viejo = antes ? document.getElementById('p-' + antes) : null;
    if (viejo && !viejo.hidden) { await salir(viejo); if (mio !== turno) return; }
    tabs.forEach(t => { const p = document.getElementById(t.getAttribute('aria-controls')); if (p !== nuevo) p.hidden = true; });
    nuevo.hidden = false;
    if (nombre === 'inicio') pintarInicio(true);
    if (nombre === 'tareas') pintarTareas(true);
    if (nombre === 'estudiantes' && !fichaDe && S.listo && focoTrasLista) { const f = focoTrasLista; focoTrasLista = null; focoEn(f); }
    if (antes != null) entrar(nuevo, iN > iA ? 18 : -18, 0);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      mostrar(t.dataset.tab);
      if (t.dataset.tab !== 'estudiantes' || !fichaDe) {
        try { history.replaceState(history.state, '', location.pathname + location.search + '#' + t.dataset.tab); } catch (e) {}
      }
    });
    t.addEventListener('keydown', e => {
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (j == null) return;
      e.preventDefault();
      const d = tabs[(j + tabs.length) % tabs.length];
      d.click(); d.focus();
    });
  });
  addEventListener('resize', () => moverPista(false));
  if (window.ResizeObserver) new ResizeObserver(() => moverPista(false)).observe(document.querySelector('[data-pestanas]'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moverPista(false));
  addEventListener('hashchange', () => {
    const n = deHash() || 'inicio';
    const tf = fichaTabDeHash();
    if (n === 'estudiantes' && fichaDe && fichaDe === fichaDeHash() && tf !== fichaTab) { irTabFicha(tf, false); return; }
    mostrar(n); verFicha(fichaDeHash(), false);
    if (n === 'tareas' && actual === 'tareas') pintarTareas(false);
    if (n === 'estudiantes' && !fichaDe && filtro.ver) pintarLista(false);
    ponerAlDia();
  });

  /* ---------- datos: se cargan juntos y todas las pestañas pintan del mismo estado ---------- */
  const caja = $('[data-esp-estudiantes]');
  const estado = $('[data-esp-estado]');
  const S = { lista: [], tareas: [], medias: [], clases: [], listo: false };
  const fichaDeHash = () => { const m = /^#e=([A-Za-z0-9_-]{1,128})(?:\/[a-z]+)?$/.exec(location.hash || ''); return m ? m[1] : null; };
  const fichaTabDeHash = () => { const m = /^#e=[A-Za-z0-9_-]{1,128}\/([a-z]+)$/.exec(location.hash || ''); return m && FT.includes(m[1]) ? m[1] : 'resumen'; };
  let fichaDe = fichaDeHash();

  async function cargarTodo() {
    const [lista, tareas, medias, clases, preps] = await Promise.all([
      E.alumnos(),
      E.tareasPorEstudiante().catch(e => { console.warn(e); return []; }),
      E.aMedias().catch(e => { console.warn(e); return []; }),
      E.clases().catch(e => { console.warn(e); return []; }),
      E.preps ? E.preps().catch(e => { console.warn(e); return null; }) : Promise.resolve(null)]);
    Object.assign(S, { lista, tareas, medias, clases, listo: true });
    /* si no se pudo leer, se conserva lo último leído (nunca se dan por borradas las asignaciones) */
    if (preps) Object.assign(S, { preps, prepsOk: true });
  }
  const alumno = uid => S.lista.find(a => a.uid === uid);
  const tareasDe = uid => (S.tareas.find(x => x.uid === uid) || { tareas: [] }).tareas;
  /* Solo la última tarea que se le dejó (Arley, 20 dic. 2026): las anteriores ya no se muestran,
     aunque siguen contando en sus números y en «Para retomar». */
  const ultimaTarea = ts => ts.reduce((u, x) => (!u || (x.creada || 0) > (u.creada || 0) ? x : u), null);
  /* Lo que se muestra de las tareas de un estudiante (revisión del 20-dic-2026): la última, más cualquier entrega
     anterior que todavía espera corrección. Las ya corregidas se archivan: no se ven, pero siguen contando. */
  const tareasVisibles = ts => {
    const u = ultimaTarea(ts);
    return ts.filter(x => x === u || (x.entregada && !hayComentario(x)))
      .sort((x, y) => (y.fecha || y.creada || 0) - (x.fecha || x.creada || 0));
  };

  /* Tableros de un estudiante: lo que guardó avance.js (paso de un total) y las clases hechas con él.
     Completado = llegó a la última pantalla. */
  function tablerosDe(uid) {
    const m = new Map();
    S.medias.filter(x => x.ficha === uid).forEach(x => m.set(x.tablero, { tablero: x.tablero, titulo: x.titulo, t: x.t, paso: x.paso, de: x.de, guardado: true }));
    S.clases.filter(c => c.hecha && c.estudiantes.includes(uid) && c.tablero).forEach(c => {
      const y = m.get(c.tablero);
      if (y) y.t = Math.max(y.t || 0, c.inicio || 0);
      else m.set(c.tablero, { tablero: c.tablero, titulo: '', t: c.inicio || 0, paso: 0, de: 0, guardado: false });
    });
    return [...m.values()].map(x => Object.assign(x, { completo: !!(x.paso && x.de && x.paso >= x.de) }))
      .sort((a, b) => (b.t || 0) - (a.t || 0));
  }
  function resumen(uid) {
    const ts = tareasDe(uid), hechas = ts.filter(x => x.entregada), con = hechas.filter(x => x.total > 0);
    const a = con.reduce((s, x) => s + x.aciertos, 0), b = con.reduce((s, x) => s + x.total, 0);
    const tb = tablerosDe(uid);
    return { tareas: ts.length, entregadas: hechas.length, promedio: b ? pct(a, b) : null,
      errores: hechas.reduce((s, x) => s + x.errores.length, 0), tableros: tb.length, completos: tb.filter(x => x.completo).length };
  }

  /* ---------- piezas comunes ---------- */
  const avatar = (nombre, grande) => h('span.avatar' + (grande ? '.avatar--xl' : ''), { 'aria-hidden': 'true', text: iniciales(nombre) });
  function chip(texto, t, icono) {
    return h('span.chip' + (t ? '.chip--' + t : ''), null, icono ? ico(icono) : null, h('span', { text: texto }));
  }
  function barra(v, t) {
    const i = h('i'); i.style.width = Math.max(0, Math.min(100, v)) + '%';
    return h('span.pbar', { 'aria-hidden': 'true', 'data-tono': t || null }, i);
  }
  function vacio(texto) { return h('div.vacio', null, h('p', { text: texto })); }
  function selector(a, campo, opciones, etiqueta) {
    const id = 'al-' + campo + '-' + a.uid.replace(/[^A-Za-z0-9_-]/g, '');
    const sel = h('select', { id },
      h('option', { value: '', text: T('esp.al.sin') }),
      opciones.map(([v, txt]) => h('option', { value: v, text: txt })));
    sel.value = a[campo] || '';
    sel.addEventListener('change', () => {
      a[campo] = sel.value || undefined;
      E.actualizarAlumno(a.uid, { [campo]: sel.value || null }).then(() => avisar(T('esp.guardado'), true), fallo);
      if (fichaDe === a.uid && ficha) { construirFicha(a); focoEn('#' + id); }
    });
    return h('div.field.campo-mini', null, h('label', { for: id, text: etiqueta }), sel);
  }
  const metaAlumno = a => [a.idioma ? may(T('cat.idioma.' + a.idioma)) : null, a.nivel || null].filter(Boolean).join(' · ');
  /* idioma en texto y el nivel en su etiqueta de color (revisión de UX: el color siempre con el nombre del nivel) */
  const metaNodo = a => metaAlumno(a) ? h('span.meta-al', null, a.idioma ? h('span', { text: may(T('cat.idioma.' + a.idioma)) }) : null,
    a.nivel ? h('span.nv-tag', { 'data-nv': a.nivel, text: a.nivel }) : null) : null;

  /* Una tarea con su puntaje y todos sus errores (pestaña Tareas y ficha) */
  function tareaItem(x, detalle) {
    const lengua = x.lengua || lenguaDe(x.tablero);
    const p = pct(x.aciertos, x.total);
    const cab = h('div.tk__cab', null,
      h('div.tk__que', null,
        tituloTablero(x.tablero, null, { class: 'tk__t' }),
        h('span.tk__meta', { text: x.entregada ? T('esp.te.entregada', { fecha: fecha(x.fecha) }) : T('esp.te.dejada', { fecha: fecha(x.creada) }) })),
      x.entregada
        ? h('div.tk__pt', null,
          h('b', { 'aria-hidden': 'true', text: x.total ? x.aciertos + '/' + x.total : '—' }),
          x.total ? barra(p, tono(p)) : null,
          h('span.visually-hidden', { text: T('esp.fi.puntaje', { a: x.aciertos, b: x.total }) }),
          detalle ? null : hayComentario(x) ? chip(T('esp.te.corregida'), 'ok', 'circle-check') : chip(T('esp.te.porCorregir'), 'corregir', 'clipboard-check'))
        : h('div.tk__pt', null, chip(T('esp.te.falta'), 'falta', 'circle-dashed'),
          boton('btn--ghost btn--sm', 'copy', T('esp.te.copiar'), { onclick: () => {
            const url = window.LA_TAREAS.url(x.tablero, x.tarea);
            copiar(url).then(() => avisar(T('panel.copiado'), true), () => avisar(T('panel.copiarFallo', { url }), false));
          } })));
    const li = h('li.tk' + (x.entregada ? '' : '.tk--falta'), { 'data-tarea': x.tarea }, cab);
    if (!x.entregada || !detalle) return li;
    const cuerpo = h('div.tk__cuerpo');
    if (x.errores.length) {
      cuerpo.append(h('ul.errs', { 'aria-label': T('panel.errores') }, x.errores.map(e => h('li', null,
        e.p ? h('p.errs__p', { lang: lengua, text: e.p }) : null,
        h('p.errs__fila', null,
          h('span.errs__mal', null, ico('x'), h('span.visually-hidden', { text: T('panel.escribio') + ': ' }), h('span', { lang: lengua, text: e.escrito || '—' })),
          h('span.errs__bien', null, ico('check'), h('span.visually-hidden', { text: T('panel.correcto') + ': ' }), h('span', { lang: lengua, text: e.correcto || '' })))))));
    } else cuerpo.append(h('p.tk__ok', null, ico('circle-check'), h('span', { text: T('panel.sinErrores') })));
    if (x.reto) cuerpo.append(h('div.tk__reto', null, h('span.tk__h', { text: T('panel.reto') }), h('p', { lang: lengua, text: x.reto })));
    li.append(cuerpo);
    return li;
  }

  /* Un tablero con su estado: completado o sin completar */
  function tableroItem(uid, x) {
    const titulo = tituloDe(x.tablero, x.titulo);
    const nombre = (alumno(uid) || {}).nombre || '';
    const va = x.paso && x.de ? T('esp.med.va', { a: Math.min(x.paso, x.de), b: x.de }) : null;
    return h('li.tb' + (x.completo ? '.tb--ok' : ''), { 'data-avance': uid + '/' + x.tablero, 'data-nivel': nivelDe(x.tablero) || null },
      h('span.tb__niv', { text: nivelDe(x.tablero) || '·', 'data-nv': nivelDe(x.tablero) || null, 'aria-hidden': 'true' }),
      h('div.tb__que', null,
        tituloTablero(x.tablero, x.titulo, { class: 'tb__t' }),
        h('span.tb__meta', { text: [va, x.t ? T('esp.med.cuando', { fecha: fecha(x.t) }) : null].filter(Boolean).join(' · ') }),
        x.paso && x.de ? barra(pct(Math.min(x.paso, x.de), x.de), x.completo ? 'alto' : 'medio') : null),
      x.completo ? chip(T('esp.av.completo'), 'ok', 'circle-check') : chip(T('esp.av.sinCompletar'), 'falta', 'circle-dashed'),
      h('div.tb__acc', null,
        h('a.btn.btn--secondary.btn--sm', { href: x.tablero + '.html?con=' + encodeURIComponent(uid),
          'aria-label': T('esp.med.continuar_aria', { tablero: titulo, nombre }) },
        ico('play'), h('span', { text: x.completo ? T('esp.av.repasar') : T('esp.med.continuar') })),
        x.guardado ? boton('btn--ghost btn--sm btn--peligro-t btn--solo', 'trash-2', '', {
          'aria-label': T('esp.med.quitar_aria', { tablero: titulo, nombre }), title: T('esp.med.quitar'),
          onclick: () => quitarMedia(uid, x.tablero, titulo, nombre) }) : null));
  }

  /* ========== Estudiantes (revisión del 20-dic-2026): buscador y filtros; aquí vive también lo que era «Avance» ========== */
  const FILTROS = 'la-panel-filtros';
  const filtro = (() => { try { return Object.assign({ q: '', idioma: '', nivel: '', ver: '' }, JSON.parse(sessionStorage.getItem(FILTROS) || '{}')); } catch (e) { return { q: '', idioma: '', nivel: '', ver: '' }; } })();
  const guardarFiltro = () => { try { sessionStorage.setItem(FILTROS, JSON.stringify(filtro)); } catch (e) {} };
  const DIAS14 = 14 * 864e5;
  /* el tablero que tiene a medias (para «Continuar») y lo último que hizo, tablero o tarea */
  const enCurso = uid => tablerosDe(uid).find(x => !x.completo && x.guardado && P.CAT[x.tablero]) || null;
  /* Tablero asignado (Arley, 21-dic: «cuando le doy asignar tablero, que efectivamente quede asignado a ese estudiante»).
     La clase preparada manda sobre el tablero sin terminar y sobre la sugerencia en la ficha y en la lista, hasta que ese
     tablero se termina después de asignarlo. Al cambiarla, el nuevo tablero reemplaza al anterior. */
  function asignadoDe(uid) {
    const p = S.prepsOk ? (S.preps || {})[uid] : ficha && ficha.uid === uid && ficha.notas ? ficha.notas.prep : null;
    if (!p || !p.tablero) return null;
    const hecho = tablerosDe(uid).some(x => x.tablero === p.tablero && x.completo && (x.t || 0) >= (p.t || 0));
    return hecho ? null : p;
  }

  const ultimaActividad = uid => Math.max(0, ...tablerosDe(uid).map(x => x.t || 0), ...tareasDe(uid).map(x => x.fecha || x.creada || 0));
  const VER = [['', 'esp2.f.todos'], ['corregir', 'esp2.f.corregir'], ['curso', 'esp2.f.curso'], ['reciente', 'esp2.f.reciente']];
  function pasaFiltro(a) {
    if (filtro.q && !E.norm(a.nombre).includes(E.norm(filtro.q))) return false;
    if (filtro.idioma && a.idioma !== filtro.idioma) return false;
    if (filtro.nivel && a.nivel !== filtro.nivel) return false;
    if (filtro.ver === 'corregir') return porCorregir(a.uid) > 0;
    if (filtro.ver === 'curso') return !!enCurso(a.uid);
    if (filtro.ver === 'reciente') return Date.now() - ultimaActividad(a.uid) < DIAS14;
    return true;
  }
  /* Lista de estudiantes (rediseño 20-dic-2026, §2): cabecera compacta (título y cantidad, buscador, idioma, nivel,
     estado y «Agregar estudiante») y filas con nivel, último tablero, avance, estado y la acción que toca.
     En el celular cada fila es una tarjeta. Los filtros y la posición se conservan al volver de una ficha. */
  const POS_LISTA = 'la-panel-lista-y';
  /* AUD-09: al ir a corregir desde la ficha se recuerda de qué estudiante y a qué altura venía, para volver ahí */
  let volverFicha = null;
  function estadoAlumno(uid) {
    const pc = porCorregir(uid), curso = enCurso(uid), se = sinEntregar(uid), ult = tablerosDe(uid)[0];
    if (pc) return { k: 'corregir', txt: T('esp.al.porCorregir', { n: pc }), tono: 'corregir', icono: 'clipboard-check' };
    if (curso) return { k: 'curso', txt: T('esp3.est.curso'), tono: 'curso', icono: 'play' };
    if (se) return { k: 'falta', txt: T('esp2.al.tareaPendiente'), tono: 'falta', icono: 'circle-dashed' };
    if (ult && ult.completo) return { k: 'ok', txt: T('esp.av.completo'), tono: 'ok', icono: 'circle-check' };
    if (tareasDe(uid).length || ult) return { k: 'ok', txt: T('esp2.al.alDia'), tono: 'ok', icono: 'circle-check' };
    return { k: 'nuevo', txt: T('esp3.est.nuevo'), tono: null, icono: null };
  }
  function pintarLista(animar) {
    caja.textContent = '';
    const campo = h('input', { id: 'al-nuevo', type: 'text', autocomplete: 'off', maxlength: 80, placeholder: T('esp.al.nuevoPh'), enterkeyhint: 'done' });
    const btn = boton('btn--primary btn--sm', 'user-plus', T('esp.al.agregar'), { type: 'submit' });
    const form = h('form.al-nuevo', { onsubmit: ev => { ev.preventDefault(); agregar(campo, btn); } },
      h('label.visually-hidden', { for: 'al-nuevo', text: T('esp.al.nuevo') }), campo, btn);
    const cajaForm = h('div.al-nuevo-caja', { id: 'al-nuevo-caja', hidden: S.lista.length ? '' : null }, form);
    const abrirForm = boton('btn--primary btn--sm', 'user-plus', T('esp3.al.agregarEst'), { 'aria-expanded': 'false', 'aria-controls': 'al-nuevo-caja',
      onclick: () => { const ab = cajaForm.hidden; cajaForm.hidden = !ab; abrirForm.setAttribute('aria-expanded', String(ab)); if (ab) campo.focus(); } });
    caja.append(h('div.sec-cab.al-cab', null,
      h('h2.esp__h', { tabindex: '-1' }, T('esp.tab.estudiantes'), S.lista.length ? h('span.al-cuenta', { text: T(S.lista.length === 1 ? 'esp3.al.cuenta1' : 'esp3.al.cuenta', { n: S.lista.length }) }) : null),
      S.lista.length ? abrirForm : null), cajaForm);
    if (!S.lista.length) { caja.append(h('div', { 'data-al-vacio': '' }, vacio(T('esp.al.vacioNuevo')))); return; }
    const q = h('input', { id: 'al-q', type: 'search', autocomplete: 'off', placeholder: T('esp2.f.buscar'), value: filtro.q });
    const opciones = (campoF, lista, todos, etiqueta) => {
      const id = 'al-f-' + campoF;
      const sel = h('select', { id }, h('option', { value: '', text: todos }), lista.map(([v, t]) => h('option', { value: v, text: t })));
      sel.value = filtro[campoF] || '';
      sel.addEventListener('change', () => { filtro[campoF] = sel.value; guardarFiltro(); pintarFilas(); });
      return h('div.field.campo-mini', null, h('label.visually-hidden', { for: id, text: etiqueta }), sel);
    };
    const selVer = opciones('ver', VER.filter(([v]) => v).map(([v, k]) => [v, T(k)]), T('esp3.f.estados'), T('esp3.f.estado'));
    q.addEventListener('input', () => { filtro.q = q.value; guardarFiltro(); pintarFilas(); });
    caja.append(h('div.al-filtros', { role: 'search' },
      h('div.field.al-filtros__q', null, h('label.visually-hidden', { for: 'al-q', text: T('esp2.f.buscar') }), ico('search'), q),
      opciones('idioma', IDIOMAS.filter(l => S.lista.some(a => a.idioma === l)).map(l => [l, may(T('cat.idioma.' + l))]), T('esp2.f.idiomas'), T('esp.al.idioma')),
      opciones('nivel', NIVELES.filter(n => S.lista.some(a => a.nivel === n)).map(n => [n, n]), T('esp2.f.niveles'), T('esp.al.nivel')),
      selVer));
    const cabFila = h('div.alr.alr--cab', { 'aria-hidden': 'true' },
      ['esp3.col.est', 'esp.al.nivel', 'esp3.col.ultimo', 'esp3.col.avance', 'esp3.col.estado', 'esp3.col.accion'].map(k => h('span', { text: T(k) })));
    const ul = h('ul.alrs', { 'aria-label': T('esp.tab.estudiantes') });
    const tabla = h('div.alr-tabla', null, cabFila, ul);
    const nada = h('div', { hidden: '' }, vacio(T('esp2.f.nada')));
    const resumenF = h('p.al-res', { role: 'status', 'aria-live': 'polite', hidden: '' });
    caja.append(resumenF, tabla, nada);
    function pintarFilas() {
      const sel = selVer.querySelector('select');
      [...sel.options].forEach(o => {
        if (!o.value) return;
        const guard = filtro.ver; filtro.ver = o.value;
        const n = S.lista.filter(pasaFiltro).length; filtro.ver = guard;
        o.textContent = T(VER.find(([v]) => v === o.value)[1]) + ' (' + n + ')';
      });
      const orden = S.lista.filter(pasaFiltro).map((a, i) => [a, i])
        .sort(([x, i], [y, j]) => (porCorregir(y.uid) > 0) - (porCorregir(x.uid) > 0) || ultimaActividad(y.uid) - ultimaActividad(x.uid) || i - j).map(([a]) => a);
      ul.textContent = '';
      ul.append(...orden.map(filaAlumno));
      tabla.hidden = !orden.length; nada.hidden = !!orden.length;
      const filtrando = filtro.q || filtro.idioma || filtro.nivel || filtro.ver;
      resumenF.textContent = filtrando ? T('esp3.al.mostrando', { n: orden.length, t: S.lista.length }) : '';
      resumenF.hidden = !filtrando;
    }
    pintarFilas();
    if (animar) cascada(ul.children);
  }
  function filaAlumno(a) {
    const curso = enCurso(a.uid), ult = tablerosDe(a.uid)[0], tb = curso || ult;
    const est = estadoAlumno(a.uid);
    const nombreA = a.nombre || '';
    const primeraPend = tareasDe(a.uid).filter(x => x.entregada && !hayComentario(x)).sort((x, y) => (x.fecha || 0) - (y.fecha || 0))[0];
    /* AUD4-02: el estado ya no es un segundo enlace a la misma entrega cuando la acción de la fila es «Revisar» */
    const estado = est.k === 'corregir' && primeraPend && enCurso(a.uid)
      ? h('a.chip.chip--corregir.chip--ir', { href: '#t=' + encodeURIComponent(primeraPend.tarea), 'aria-label': T('esp3.al.verPend_aria', { nombre: nombreA }) }, ico('clipboard-check'), h('span', { text: est.txt }))
      : chip(est.txt, est.tono, est.icono);
    let accion = null;
    const asig = asignadoDe(a.uid);
    if (asig) accion = h('a.btn.btn--primary.btn--sm', { href: asig.tablero + '.html?con=' + encodeURIComponent(a.uid), 'data-al-asignado': asig.tablero,
      'aria-label': T('esp3.prep.comenzar') + ': ' + tituloDe(asig.tablero) + ' · ' + nombreA }, ico('play'), h('span', { text: T('esp6.comenzarCorto') }));
    else if (curso) accion = h('a.btn.btn--primary.btn--sm', { href: curso.tablero + '.html?con=' + encodeURIComponent(a.uid),
      'aria-label': T('esp.med.continuar_aria', { tablero: tituloDe(curso.tablero, curso.titulo), nombre: nombreA }) }, ico('play'), h('span', { text: T('esp.med.continuar') }));
    else if (primeraPend) accion = h('a.btn.btn--secondary.btn--sm', { href: '#t=' + encodeURIComponent(primeraPend.tarea),
      'aria-label': T('esp3.al.verPend_aria', { nombre: nombreA }) }, h('span', { text: T('esp3.revisar') }));
    else {
      const sug = sugerir(a, {}, true).tablero;
      if (sug) accion = h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-al-preparar': sug, onclick: () => abrirSelector(a),
        'aria-label': T('esp3.al.preparar_aria', { tablero: tituloDe(sug), nombre: nombreA }) }, h('span', { text: T('esp3.preparar') }));
    }
    const va = tb && tb.paso && tb.de ? Math.min(tb.paso, tb.de) : 0;
    /* sin clase guardada, el último tablero es el de su última tarea (Arley: «Aún sin tableros» con una entrega era contradictorio) */
    const ultT = tb ? null : ultimaTarea(tareasDe(a.uid));
    return h('li.alr', { 'data-alumno': a.uid, 'data-estado': est.k },
      h('button.alr__quien', { type: 'button', 'data-foco': 'ficha-' + a.uid, 'aria-label': T('esp.fi.ver_aria', { nombre: nombreA }),
        onclick: () => { try { sessionStorage.setItem(POS_LISTA, String(Math.round(scrollY))); } catch (e) {} verFicha(a.uid, true); } },
      avatar(a.nombre), h('span.alr__nombre', { title: nombreA, text: nombreA || '—' })),
      h('span.alr__nivel', null, a.nivel ? h('span.nv-tag', { 'data-nv': a.nivel, text: a.nivel }) : h('span.muted', { text: T('esp3.sinNivel') }),
        a.idioma ? h('span.alr__idioma', { text: may(T('cat.idioma.' + a.idioma)) }) : null),
      h('span.alr__tab', null, tb ? h('span', { lang: lenguaDe(tb.tablero), text: tituloDe(tb.tablero, tb.titulo) })
        : ultT ? h('span', { lang: lenguaDe(ultT.tablero), text: tituloDe(ultT.tablero) }) : h('span.muted', { text: T('esp2.al.sinTableros') })),
      h('span.alr__av', null, tb && tb.de ? [h('span.alr__num', { text: va + '/' + tb.de }), barra(pct(va, tb.de), tb.completo ? 'alto' : 'medio'),
        h('span.visually-hidden', { text: T('esp2.act', { a: va, b: tb.de }) })]
        : tb && tb.t ? h('span.muted', { text: T('esp3.abiertoEl', { fecha: fecha(tb.t) }) })
        : ultT ? h('span.muted', { text: T('esp3.soloTarea') }) : h('span.muted', { text: '—' })),
      h('span.alr__est', null, estado),
      h('span.alr__acc', null, accion));
  }

  async function agregar(campo, btn) {
    const nombre = campo.value.replace(/\s+/g, ' ').trim();
    if (!nombre) { campo.focus(); avisar(T('esp.al.escribeNombre'), false); return; }
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    const hashAntes = location.hash;
    try {
      const r = await E.crearAlumno(nombre);
      S.lista = await E.alumnos();
      campo.value = '';
      /* AUD5-05: si mientras se guardaba el profe se fue a otra parte, se queda donde eligió (el aviso sí sale) */
      if (location.hash !== hashAntes) { avisar(T('esp.al.agregado', { nombre }), true); if (actual === 'estudiantes' && !fichaDe) pintarLista(false); return; }
      if (!r.nuevo) avisar(T('esp.al.yaEsta', { nombre }), true);
      else if (r.enlace) copiar(r.enlace.url).then(() => avisar(T('esp.al.agregadoCopiado', { nombre }), true), () => avisar(T('esp.al.agregado', { nombre }), true));
      else avisar(T('esp.al.agregado', { nombre }), true);
      verFicha(r.uid, true);
    } catch (e) { fallo(e); } finally { btn.removeAttribute('aria-busy'); btn.disabled = false; }
  }

  /* ---------- ficha ---------- */
  let ficha = null;   /* { uid, datos, nota, av, enlace } */
  function verFicha(uid, empujar) {
    if (uid === fichaDe) return;
    const de = fichaDe;
    fichaDe = uid;
    fichaTab = uid ? fichaTabDeHash() : 'resumen';
    if (empujar) { try { history.pushState(history.state, '', location.pathname + location.search + (uid ? '#e=' + uid : '#estudiantes')); } catch (e) {} }
    if (uid && actual !== 'estudiantes') mostrar('estudiantes');
    if (!S.listo) return;
    if (uid) { pintarFicha(true); ponerAlDia(); return; }
    salir(caja).then(() => {
      if (fichaDe) return;
      pintarLista(false);
      refrescarClics();
      entrar(caja, -18, 0);
      /* vuelve a la misma altura de la lista que tenía al abrir la ficha */
      let y = null; try { y = sessionStorage.getItem(POS_LISTA); } catch (e) {}
      if (y != null) window.scrollTo({ top: +y || 0, behavior: 'auto' });
      const f = caja.querySelector('[data-foco="ficha-' + CSS.escape(de || '') + '"]');
      if (f) f.focus({ preventScroll: y != null });
    });
  }
  async function pintarFicha(animar) {
    const uid = fichaDe;
    const a = alumno(uid);
    if (!a) { fichaDe = null; pintarLista(false); return; }
    if (animar) await salir(caja);
    /* si mientras se desvanecía se volvió a la lista (o se abrió otra ficha), esta ya no se pinta */
    if (fichaDe !== uid) return;
    if (!ficha || ficha.uid !== uid) {
      caja.textContent = '';
      caja.append(h('div.cargando', { role: 'status' }, h('span.giro', { 'aria-hidden': 'true' }), h('span', { text: T('panel.cargando') })));
      try {
        const [datos, nota, avc, enlace, notas] = await Promise.all([E.ficha(uid), E.nota(uid), E.avance(uid),
          registrado(a) ? Promise.resolve(null) : E.enlaceDe(uid).catch(() => null),
          E.notasFicha ? E.notasFicha(uid).catch(() => ({})) : Promise.resolve({})]);
        ficha = { uid, datos, nota, av: avc, enlace, notas: notas || {} };
      } catch (e) { return fallo(e); }
      if (fichaDe !== uid) return;
    }
    construirFicha(a);
    const vuelta = volverFicha && volverFicha.uid === uid ? volverFicha : null;
    if (vuelta) { volverFicha = null; if (animar) entrar(caja, 18, 0); requestAnimationFrame(() => window.scrollTo({ top: vuelta.y || 0, behavior: 'auto' })); }
    else if (animar) { entrar(caja, 18, 0); window.scrollTo({ top: 0, behavior: quieto.matches ? 'auto' : 'smooth' }); }
    const t2 = caja.querySelector('.fi__cab h2');
    if (animar || document.activeElement === document.body || !caja.contains(document.activeElement)) t2.focus({ preventScroll: true });
  }

  function seccion(clave, icono, titulo, ...cuerpo) {
    return h('section.fs', { ['data-fi-' + clave]: '', 'aria-labelledby': 'fs-' + clave },
      h('h3.fs__h', { id: 'fs-' + clave }, ico(icono), h('span', { text: titulo })), ...cuerpo);
  }

  /* Ficha con cuatro pestañas (revisión del 20-dic-2026): Resumen · Historial · Progreso · Notas.
     Ruta visible arriba: Estudiantes › nombre › pestaña. */
  const FT = ['resumen', 'historial', 'progreso', 'notas'];
  let fichaTab = 'resumen';
  /* errores para retomar: los que se repiten van primero (con cuántas veces), luego los más recientes */
  function erroresDe(uid) {
    const m = new Map();
    tareasDe(uid).filter(x => x.entregada).sort((x, y) => (y.fecha || 0) - (x.fecha || 0)).forEach(x => (x.errores || []).forEach(e => {
      if (!e.correcto) return;
      const k = String(e.correcto).trim().toLowerCase() + '|' + String(e.escrito || '').trim().toLowerCase();
      const y = m.get(k); if (y) y.n++; else m.set(k, { e, x, n: 1 });
    }));
    return [...m.values()].sort((a, b) => (b.n > 1) - (a.n > 1) || b.n - a.n);
  }
  function listaErrores(errs, max) {
    return h('ul.errs.errs--retomar', null, errs.slice(0, max).map(({ e, x, n }) => {
      const lengua = x.lengua || lenguaDe(x.tablero);
      return h('li', null,
        h('p.errs__p', null, h('span', { text: tituloDe(x.tablero) + (e.p ? ' · ' + e.p : '') }),
          n > 1 ? h('span.chip.chip--corregir.errs__n', { text: T('esp2.err.veces', { n }) }) : null),
        h('p.errs__fila', null,
          h('span.errs__mal', null, ico('x'), h('span.visually-hidden', { text: T('panel.escribio') + ': ' }), h('span', { lang: lengua, text: e.escrito || '—' })),
          h('span.errs__bien', null, ico('check'), h('span.visually-hidden', { text: T('panel.correcto') + ': ' }), h('span', { lang: lengua, text: e.correcto }))));
    }));
  }
  /* una tarea que espera al profe o al estudiante, en una línea, con la acción que toca */
  function pendienteItem(x, a) {
    const corregir = x.entregada && !hayComentario(x);
    return h('li.tk' + (x.entregada ? '' : '.tk--falta'), { 'data-pend': x.tarea },
      h('div.tk__cab', null,
        h('div.tk__que', null, tituloTablero(x.tablero, null, { class: 'tk__t' }),
          h('span.tk__meta', { text: x.entregada ? T('esp.te.entregada', { fecha: fecha(x.fecha) }) : T('esp.te.dejada', { fecha: fecha(x.creada) }) })),
        h('div.tk__pt', null, corregir
          ? h('a.btn.btn--primary.btn--sm', { href: '#t=' + encodeURIComponent(x.tarea), 'aria-label': T('esp2.corregir_aria', { tablero: tituloDe(x.tablero), nombre: a.nombre || '' }) }, ico('clipboard-check'), h('span', { text: T('esp2.corregir') }))
          : boton('btn--ghost btn--sm', 'copy', T('esp.te.copiar'), { onclick: () => copiarTarea(x) }))));
  }
  function copiarTarea(x) {
    const url = window.LA_TAREAS.url(x.tablero, x.tarea);
    copiar(url).then(() => avisar(T('panel.copiado'), true), () => avisar(T('panel.copiarFallo', { url }), false));
  }

  /* ===== Ficha del estudiante (rediseño 20-dic-2026, §3–§10) =====
     Cabecera compacta con la acción que toca y un menú ⋯ para lo ocasional; el contenido se arma en una cuadrícula
     de 12 columnas y cada bloque solo aparece si tiene algo que decir (los demás ocupan su sitio). */
  const DIAS30 = 30 * 864e5;
  const claveErr = k => { let x = 5381; for (const ch of k) x = ((x * 33) ^ ch.charCodeAt(0)) >>> 0; return 'e' + x.toString(36); };
  const notasF = () => (ficha && ficha.notas) || {};
  const estadoErr = k => (notasF().err || {})[claveErr(k)] || 0;
  /* fila de la cuadrícula: si solo queda un bloque, ocupa todo el ancho */
  function filaFx(...bloques) {
    const b = bloques.filter(Boolean);
    if (b.length === 1) b[0].dataset.w = '12';
    return b;
  }
  function tarjetaFx(clave, w, titulo, ...cuerpo) {
    return h('section.fx-c', { ['data-fi-' + clave]: '', 'data-w': String(w), 'aria-labelledby': 'fx-' + clave },
      h('h3.fx-h', { id: 'fx-' + clave, text: titulo }), ...cuerpo);
  }
  const enlaceFx = (texto, onclick, attrs) => h('button.enlace-btn', Object.assign({ type: 'button', onclick }, attrs || {}), h('span', { text: texto }), ico('chevron-right'));
  const lineaTablero = n => { const c = P.CAT[n]; return c ? [c.nivel, c.habilidad ? T('hab.' + c.habilidad) : null].filter(Boolean).join(' · ') : ''; };

  /* opciones para la próxima clase: la sugerida y, con «Otra opción», las demás libres de su nivel y del siguiente */
  const otraProx = new Map();
  function opcionesProx(a, d) {
    const prim = sugerir(a, d, true);
    const vs = vistosDe(a.uid, d), vistos = new Set(vs.map(v => v.tablero));
    const cat = P.CAT[(vs[0] || {}).tablero] || {};
    const idioma = IDIOMAS.includes(a.idioma) ? a.idioma : (cat.idioma || 'es');
    const nivel = NIV.includes(a.nivel) ? a.nivel : (cat.nivel || 'A1');
    const sig = NIV[NIV.indexOf(nivel) + 1];
    const libres = n => Object.entries(P.CAT).filter(([k, c]) => !vistos.has(k) && c.idioma === idioma && c.nivel === n && !c.prueba && k !== prim.tablero).map(([k]) => k);
    const l = prim.tablero ? [prim] : [];
    libres(nivel).forEach(k => l.push({ tablero: k, porque: T('esp.fi.sugSigue', { nivel }) }));
    if (sig) libres(sig).forEach(k => l.push({ tablero: k, porque: T('esp.fi.sugSubir2', { nivel: sig }) }));
    return { lista: l, nada: prim.porque };
  }

  /* menú ⋯ de la ficha: editar, enlace, objetivos, informe y, aparte, desvincular */
  function menuFicha(a) {
    const id = 'fi-menu-' + a.uid.replace(/[^A-Za-z0-9_-]/g, '');
    const items = [
      ['pencil', T('esp3.menu.editar'), () => editarAlumno(a)],
      !registrado(a) ? ['link', T('esp3.menu.enlace'), () => { if (ficha.enlace) copiarEnlace(); else avisar(T('panel.error'), false); }] : null,
      !registrado(a) ? ['refresh-cw', T('esp.fi.enlaceCambiar'), () => cambiarEnlace(a.uid)] : null,
      ['sticky-note', T('esp3.menu.objetivos'), () => { irTabFicha('notas', true); focoEn('#fn-objetivo'); }],
      ['printer', T('esp3.menu.informe'), () => imprimirInforme()],
      'sep',
      ['user-minus', T('esp3.menu.desvincular'), () => quitar(a), true]
    ].filter(Boolean);
    const lista = h('ul.fmenu__lista', { id, role: 'menu', hidden: '' });
    items.forEach(it => {
      if (it === 'sep') { lista.append(h('li.fmenu__sep', { role: 'separator' })); return; }
      const [icono, texto, fn, peligro] = it;
      lista.append(h('li', { role: 'none' }, h('button.fmenu__op' + (peligro ? '.fmenu__op--peligro' : ''), { type: 'button', role: 'menuitem', tabindex: '-1',
        onclick: () => { cerrar(); fn(); } }, ico(icono), h('span', { text: texto }))));
    });
    const btn = h('button.btn.btn--ghost.btn--sm.btn--solo.fmenu__btn', { type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'aria-controls': id,
      'aria-label': T('esp3.menu.aria', { nombre: a.nombre || '' }), title: T('esp3.menu.mas') }, ico('ellipsis'));
    const envoltura = h('div.fmenu', null, btn, lista);
    const ops = () => [...lista.querySelectorAll('[role="menuitem"]')];
    const fuera = ev => { if (!envoltura.contains(ev.target)) cerrar(); };
    function abrir() { lista.hidden = false; btn.setAttribute('aria-expanded', 'true'); ops()[0].focus(); document.addEventListener('pointerdown', fuera, true); }
    function cerrar(volver) { if (lista.hidden) return; lista.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', fuera, true); if (volver) btn.focus(); }
    btn.addEventListener('click', () => lista.hidden ? abrir() : cerrar());
    btn.addEventListener('keydown', ev => { if (ev.key === 'ArrowDown') { ev.preventDefault(); abrir(); } });
    lista.addEventListener('keydown', ev => {
      const o = ops(), i = o.indexOf(document.activeElement);
      if (ev.key === 'Escape' || ev.key === 'Tab') { if (ev.key === 'Escape') ev.preventDefault(); cerrar(ev.key === 'Escape'); return; }
      const j = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: o.length - 1 }[ev.key];
      if (j == null) return; ev.preventDefault(); o[(j + o.length) % o.length].focus();
    });
    return envoltura;
  }
  /* informe: la pestaña Progreso impresa (las notas privadas nunca se imprimen) */
  function imprimirInforme() {
    const abrir = () => { caja.querySelectorAll('[data-fx-stats]').forEach(x => { x.open = true; }); window.print(); };
    if (fichaTab !== 'progreso') { irTabFicha('progreso', true); setTimeout(abrir, 150); } else abrir();
  }
  /* editar estudiante: nombre, idioma, nivel y lengua materna, en una ventana */
  const LMS = ['español', 'inglés', 'portugués', 'francés', 'alemán', 'italiano', 'neerlandés', 'turco', 'ruso', 'polaco', 'árabe', 'chino', 'japonés', 'coreano'];
  /* Cerrar una ventana modal sin dejar la página «congelada» (Arley, 21-dic: al volver de editar un estudiante la lista
     quedaba sin responder hasta recargar). En Chrome, quitar el <dialog> en su propio evento close dejó a veces la página
     sin recibir clics hasta el siguiente recálculo de estilos. Se quita en el cuadro siguiente y se fuerza ese recálculo;
     lo que había que repintar mientras la ventana estaba abierta se repinta ahora. */
  let trasVentana = null;
  const ventanaAbierta = () => !!document.querySelector('dialog[open]');
  function refrescarClics() {
    const r = document.documentElement;
    r.classList.add('sin-modal'); void r.offsetHeight; r.classList.remove('sin-modal'); void r.offsetHeight;
  }
  function soltarVentana(dlg) {
    requestAnimationFrame(() => {
      dlg.remove();
      refrescarClics();
      if (trasVentana && !ventanaAbierta()) { const f = trasVentana; trasVentana = null; f(); }
    });
  }
  function editarAlumno(a) {
    const nom = h('input', { id: 'ed-nombre', type: 'text', maxlength: 80, required: '', autocomplete: 'off', value: a.nombre || '' });
    const idi = h('select', { id: 'ed-idioma' }, h('option', { value: '', text: T('esp.al.sin') }), IDIOMAS.map(l => h('option', { value: l, text: may(T('cat.idioma.' + l)) })));
    idi.value = a.idioma || '';
    const niv = h('select', { id: 'ed-nivel' }, h('option', { value: '', text: T('esp.al.sin') }), NIVELES.map(n => h('option', { value: n, text: n })));
    niv.value = a.nivel || '';
    const lm = h('input', { id: 'ed-lm', type: 'text', maxlength: 40, autocomplete: 'off', list: 'ed-lm-lista', value: a.lm || '' });
    const dlg = h('dialog.dlg', { 'aria-labelledby': 'ed-t' },
      h('form.dlg__caja', { method: 'dialog' },
        h('h2.dlg__t', { id: 'ed-t', text: T('esp3.menu.editar') }),
        h('div.field', null, h('label', { for: 'ed-nombre', text: T('esp3.ed.nombre') }), nom),
        h('div.ed-fila', null,
          h('div.field', null, h('label', { for: 'ed-idioma', text: T('esp.al.idioma') }), idi),
          h('div.field', null, h('label', { for: 'ed-nivel', text: T('esp.al.nivel') }), niv)),
        h('div.field', null, h('label', { for: 'ed-lm', text: T('esp3.ed.lm') }), lm, h('datalist', { id: 'ed-lm-lista' }, LMS.map(v => h('option', { value: v })))),
        h('div.dlg__acciones', null,
          h('button.btn.btn--secondary.btn--sm', { type: 'submit', value: 'no', formnovalidate: '', text: T('panel.cancelar') }),
          h('button.btn.btn--primary.btn--sm', { type: 'submit', value: 'si', text: T('esp3.ed.guardar') }))));
    document.body.append(dlg);
    const antes = document.activeElement;
    dlg.addEventListener('close', async () => {
      const si = dlg.returnValue === 'si';
      soltarVentana(dlg);
      if (antes && document.contains(antes)) antes.focus();
      if (!si) return;
      const cambios = { nombre: nom.value.replace(/\s+/g, ' ').trim() || a.nombre, idioma: idi.value || null, nivel: niv.value || null, lm: lm.value.trim() || null };
      try {
        await E.actualizarAlumno(a.uid, cambios);
        Object.assign(a, { nombre: cambios.nombre, idioma: cambios.idioma || undefined, nivel: cambios.nivel || undefined, lm: cambios.lm || undefined });
        avisar(T('esp.guardado'), true);
        if (fichaDe === a.uid && ficha) { construirFicha(a); focoEn('.fi__cab h2'); }
      } catch (e) { fallo(e); }
    }, { once: true });
    dlg.showModal();
    nom.focus();
  }

  function construirFicha(a) {
    const uid = a.uid, d = ficha.datos;
    if (!FT.includes(fichaTab)) fichaTab = 'resumen';
    const ruta = h('nav.ruta', { 'aria-label': T('esp2.ruta') },
      h('ol', null,
        h('li', null, h('a', { href: '#estudiantes', 'data-fi-volver': '', onclick: ev => { ev.preventDefault(); verFicha(null, true); } }, ico('arrow-left'), h('span', { text: T('esp.tab.estudiantes') }))),
        h('li', null, h('span', { text: a.nombre || '—' })),
        h('li', { 'aria-current': 'page' }, h('span', { text: T('esp2.ft.' + fichaTab) }))));
    /* acción principal según el momento: seguir la clase, revisar lo entregado o preparar la próxima.
       «Preparar clase» abre el tablero sugerido ya vinculado a este estudiante (?con=), que deja listo su enlace de tarea
       (Arley, 21-dic: antes llevaba al catálogo y había que elegir al estudiante otra vez). */
    const curso = enCurso(uid), pend = tareasDe(uid).filter(x => x.entregada && !hayComentario(x)).sort((x, y) => (x.fecha || 0) - (y.fecha || 0));
    const sug = sugerir(a, d, true);
    const asig = asignadoDe(uid);
    const principal = asig ? h('a.btn.btn--primary.btn--sm', { href: asig.tablero + '.html?con=' + encodeURIComponent(uid), 'data-fi-principal': 'preparada' }, ico('play'), h('span', { text: T('esp3.prep.comenzar') }))
      : curso ? h('a.btn.btn--primary.btn--sm', { href: curso.tablero + '.html?con=' + encodeURIComponent(uid), 'data-fi-principal': 'continuar' }, ico('play'), h('span', { text: T('esp2.continuarClase') }))
      : pend.length ? h('a.btn.btn--primary.btn--sm', { href: '#t=' + encodeURIComponent(pend[0].tarea), 'data-fi-principal': 'revisar' }, ico('clipboard-check'), h('span', { text: T('esp3.revisarEntregas') }))
        : sug.tablero ? h('button.btn.btn--primary.btn--sm', { type: 'button', 'data-fi-principal': 'preparar', onclick: () => abrirSelector(a) }, h('span', { text: T('esp3.prepararClase') })) : null;
    const ultAct = ultimaActividad(uid);
    const meta = [a.idioma ? may(T('cat.idioma.' + a.idioma)) : null, a.lm ? T('esp3.lm', { lm: a.lm }) : null].filter(Boolean);
    const cab = h('header.fi__cab', null,
      avatar(a.nombre, true),
      h('div.fi__quien', null,
        h('h2.esp__h', { tabindex: '-1', text: a.nombre || '—' }),
        a.nivel || meta.length ? h('p.fi__meta', null, a.nivel ? h('span.nv-tag', { 'data-nv': a.nivel, text: a.nivel }) : null, h('span', { text: meta.join(' · ') })) : null,
        h('p.fi__meta.fi__meta--2', null,
          h('span', { text: ultAct ? T('esp3.ultimaClase', { fecha: fecha(ultAct) }) : T('esp3.sinClases') }),
          registrado(a) ? null : h('span', { text: ' · ' + T('esp3.sinCuenta') }))),
      h('div.fi__acciones', null, principal, menuFicha(a)));
    const tabsF = h('div.ftabs', { role: 'tablist', 'aria-label': T('esp2.ft.aria') }, FT.map(k =>
      h('button.ftabs__tab', { type: 'button', role: 'tab', id: 'ft-' + k, 'aria-controls': 'fp-' + k, 'aria-selected': String(fichaTab === k), tabIndex: fichaTab === k ? 0 : -1,
        onclick: () => irTabFicha(k, true),
        onkeydown: ev => {
          const i = FT.indexOf(k), j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: FT.length - 1 }[ev.key];
          if (j == null) return; ev.preventDefault(); irTabFicha(FT[(j + FT.length) % FT.length], true, true);
        } }, h('span', { text: T('esp2.ft.' + k) }),
        k === 'resumen' && porCorregir(uid) ? h('span.seg__n', { text: String(porCorregir(uid)) }) : null)));
    const cuerpo = h('div.fpanel', { role: 'tabpanel', id: 'fp-' + fichaTab, 'aria-labelledby': 'ft-' + fichaTab });
    cuerpo.append(...({ resumen: resumenFicha, historial: historialFicha, progreso: progresoFicha, notas: notasFicha }[fichaTab])(a, d));
    caja.textContent = '';
    caja.append(h('div.fi', { 'data-ficha': uid, 'data-ftab': fichaTab }, ruta, cab, tabsF, cuerpo));
  }
  function irTabFicha(k, empujar, foco) {
    if (!fichaDe) return;
    fichaTab = k;
    if (empujar) { try { history.replaceState(history.state, '', location.pathname + location.search + '#e=' + fichaDe + (k === 'resumen' ? '' : '/' + k)); } catch (e) {} }
    const a = alumno(fichaDe); if (!a || !ficha) return;
    construirFicha(a);
    entrar(caja.querySelector('.fpanel'), 0, 6);
    if (foco) focoEn('#ft-' + k);
  }

  /* ---------- Resumen (§4 y §10) ---------- */
  function resumenFicha(a, d) {
    const uid = a.uid, tbs = tablerosDe(uid), ts = tareasDe(uid);
    if (!tbs.length && !ts.length && !vistosDe(uid, d).length) {
      /* estudiante nuevo: el tablero asignado para la primera clase se ve arriba (antes no aparecía y parecía no guardarse) */
      const asig = asignadoDe(uid);
      return [h('div.fx', null, asig ? tarjetaPrep(a, asig) : null, primerosPasos(a, d))];
    }
    const curso = enCurso(uid), clase = curso || tbs[0];
    const ultAct = ultimaActividad(uid), dormido = ultAct && Date.now() - ultAct > DIAS30;
    /* A. última clase: tablero, objetivo, fecha, actividad y avance (sin repetir «Continuar»: está arriba) */
    let ultima = null;
    /* AUD6-05: con un tablero asignado distinto del que quedó sin terminar, son dos tarjetas: la clase pendiente
       (Continuar la clase, recupera su progreso) y la próxima (Comenzar la clase). El profe decide cuál abrir. */
    const asigR = asignadoDe(uid), pendiente = !!(curso && asigR && curso.tablero !== asigR.tablero);
    if (clase) {
      const c = P.CAT[clase.tablero], va = clase.paso && clase.de ? Math.min(clase.paso, clase.de) : 0;
      ultima = tarjetaFx('ultima', 6, pendiente ? T('esp6.pendiente') : T('esp2.ultima'),
        h('p.fx-tit', null, h('span', { lang: lenguaDe(clase.tablero), text: tituloDe(clase.tablero, clase.titulo) + ' ' }), c ? h('span.nv-tag', { 'data-nv': c.nivel, text: c.nivel }) : null),
        clase.de ? h('div.fx-av', null, barra(pct(va, clase.de), clase.completo ? 'alto' : 'medio'), h('span', { text: clase.completo ? T('esp.av.completo') : T('esp3.actividades', { a: va, b: clase.de }) })) : null,
        h('p.fx-meta', { text: [clase.t ? fecha(clase.t) : null, !clase.completo && va ? T('esp3.ultimaAct', { n: va }) : null, !clase.completo && clase.de ? T('esp3.faltan', { n: clase.de - va }) : null].filter(Boolean).join(' · ') }),
        dormido ? h('p.fx-aviso', { 'data-fi-dormido': '' }, ico('calendar'), h('span', { text: T('esp3.dormido', { n: Math.floor((Date.now() - ultAct) / 864e5) }) })) : null,
        pendiente ? h('div.fx-acc', null, h('a.btn.btn--secondary.btn--sm', { href: curso.tablero + '.html?con=' + encodeURIComponent(uid), 'data-fi-continuar': curso.tablero }, ico('rotate-ccw'), h('span', { text: T('esp2.continuarClase') }))) : null);
      if (pendiente) ultima.setAttribute('data-fi-pendiente', '');
    }
    /* B. próxima clase recomendada (nunca el tablero que sigue abierto), con «Otra opción» */
    const op = opcionesProx(a, d);
    const idx = (otraProx.get(uid) || 0) % Math.max(1, op.lista.length);
    const prox = op.lista[idx];
    let proxima;
    if (dormido && clase) {
      proxima = tarjetaFx('proxima', 6, T('esp3.repasoRec'),
        h('p.fx-tit', null, h('span', { lang: lenguaDe(clase.tablero), text: tituloDe(clase.tablero, clase.titulo) })),
        h('p.fx-porque', { text: T('esp3.repasoPorque') }),
        h('div.fx-acc', null, h('a.btn.btn--secondary.btn--sm', { href: clase.tablero + '.html?con=' + encodeURIComponent(uid) }, ico('rotate-ccw'), h('span', { text: T('esp3.retomar') })),
          h('button.btn.btn--ghost.btn--sm', { type: 'button', 'data-prep-abrir': clase.tablero, onclick: () => abrirSelector(a) }, h('span', { text: T('esp3.prepararClase') })),
          prox ? h('a.enlace-btn', { href: 'tableros.html#t-' + prox.tablero }, h('span', { text: T('esp3.despues', { t: tituloDe(prox.tablero) }) }), ico('chevron-right')) : null));
    } else if (prox) {
      const c = P.CAT[prox.tablero] || {};
      proxima = tarjetaFx('proxima', 6, T('esp2.proxima'),
        h('p.fx-tit', { 'data-sugerido': prox.tablero }, h('span', { lang: lenguaDe(prox.tablero), text: tituloDe(prox.tablero) })),
        h('p.fx-meta', { text: lineaTablero(prox.tablero) }),
        c.objetivo ? h('p.fx-obj', { 'data-objetivo': '', text: c.objetivo }) : null,
        h('p.fx-porque', { text: prox.porque }),
        h('div.fx-acc', null,
          h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-prep-abrir': prox.tablero, onclick: () => abrirSelector(a, prox.tablero) }, h('span', { text: T('esp3.prepararClase') })),
          h('a.btn.btn--ghost.btn--sm', { href: 'tableros.html#t-' + prox.tablero }, h('span', { text: T('esp3.verTablero') })),
          (window.PRACTICA_INDICE || []).includes(prox.tablero) ? h('a.btn.btn--ghost.btn--sm', { href: '#tareas', 'data-sug-tarea': '',
            onclick: () => { enfocar = uid; tareaPre = prox.tablero; tareasVista = 'crear'; } }, ico('clipboard-check'), h('span', { text: T('esp.fi.sugTarea') })) : null,
          op.lista.length > 1 ? h('button.enlace-btn', { type: 'button', 'data-otra': '', onclick: () => { otraProx.set(uid, idx + 1); construirFicha(a); focoEn('[data-otra]'); } },
            ico('refresh-cw'), h('span', { text: T('esp3.otraOpcion') })) : null));
    } else proxima = tarjetaFx('proxima', 6, T('esp2.proxima'), h('p.fx-meta', { text: op.nada }),
      h('div.fx-acc', null, h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-prep-abrir': '', onclick: () => abrirSelector(a) }, h('span', { text: T('esp3.prepararClase') }))));
    /* AUD-13: si el profe ya preparó la próxima clase, eso manda sobre la sugerencia */
    const prep = asignadoDe(uid);
    if (prep && prep.tablero) proxima = tarjetaPrep(a, prep);
    /* pendientes: entregas por corregir (las más antiguas primero) y la última tarea sin entregar; hasta tres */
    const porCor = ts.filter(x => x.entregada && !hayComentario(x)).sort((x, y) => (x.fecha || 0) - (y.fecha || 0));
    const ult = ultimaTarea(ts), pend = porCor.concat(ult && !ult.entregada ? [ult] : []);
    /* AUD-09 (segunda auditoría): todo se ve aquí, sin salir de la ficha. Dos grupos (por corregir · sin entregar), el número
       de la cabecera es exactamente lo que hay debajo, y «Ver todas» despliega el resto en el mismo sitio. */
    const filaPend = x => h('li.fx-fila', { 'data-pend': x.tarea },
      h('span.fx-fila__t', { lang: lenguaDe(x.tablero), text: tituloDe(x.tablero) }),
      h('span.fx-fila__tipo', { text: x.entregada ? (x.reto ? T('esp3.tipo.escritura') : T('esp3.tipo.practica')) : T('esp.te.falta') }),
      h('span.fx-fila__f', { text: fecha(x.entregada ? x.fecha : x.creada) }),
      h('span.fx-fila__acc', null, x.entregada
        ? h('a.btn.btn--secondary.btn--sm', { href: '#t=' + encodeURIComponent(x.tarea), onclick: () => { volverFicha = { uid, tab: 'resumen', y: window.scrollY }; }, 'aria-label': T('esp2.corregir_aria', { tablero: tituloDe(x.tablero), nombre: a.nombre || '' }) }, h('span', { text: T('esp3.revisar') }))
        : boton('btn--ghost btn--sm', 'copy', T('esp.te.copiar'), { onclick: () => copiarTarea(x) })));
    const sinEnt = ult && !ult.entregada ? [ult] : [];
    const grupoPend = (clave, titulo, lista) => lista.length ? h('div.fx-grupo', { 'data-pend-grupo': clave },
      h('h4.fx-sub', null, h('span', { text: titulo }), h('span.fx-n', { text: String(lista.length) })),
      h('ul.fx-filas', null, lista.map((x, i) => { const li = filaPend(x); if (i >= 3) li.hidden = true; return li; }))) : null;
    const gCor = grupoPend('corregir', T('esp3.pend.porCorregir'), porCor), gSin = grupoPend('sinEntregar', T('esp3.pend.sinEntregar'), sinEnt);
    /* AUD4-03: con un solo grupo, su subtítulo repetía la cabecera (mismo número): fuera */
    [gCor, gSin].forEach(g => { if (g && !(gCor && gSin)) { const sub = g.querySelector('.fx-sub'); if (sub) sub.remove(); } });
    const ocultas = porCor.length > 3;
    const verTodas = ocultas ? h('button.enlace-btn', { type: 'button', 'data-pend-todas': '', 'aria-expanded': 'false',
      onclick: ev => { const bt = ev.currentTarget, abrir = bt.getAttribute('aria-expanded') !== 'true';
        bt.closest('.fx-c').querySelectorAll('[data-pend-grupo] li').forEach((li, i) => { if (li.closest('[data-pend-grupo="corregir"]')) li.hidden = !abrir && i >= 3; });
        bt.setAttribute('aria-expanded', abrir ? 'true' : 'false'); bt.querySelector('span').textContent = abrir ? T('esp3.pend.menos') : T('esp2.verTodos', { n: porCor.length }); } },
      h('span', { text: T('esp2.verTodos', { n: porCor.length }) }), ico('chevron-down')) : null;
    const pendientes = pend.length ? tarjetaFx('pendientes', 12, T('esp3.pendRev'), gCor, gSin, verTodas) : null;
    if (pendientes) pendientes.querySelector('.fx-h').append(h('span.fx-n', { text: String(pend.length) }));
    /* para retomar: tres dificultades, primero las marcadas para la próxima clase; sin las ya trabajadas */
    const errs = erroresVigentes(uid);
    const retomar = errs.length ? tarjetaFx('retomar', 7, T('esp.fi.retomar'),
      h('ul.fx-errs', null, errs.slice(0, 3).map(({ e, x, n, k }) => {
        const lengua = x.lengua || lenguaDe(x.tablero);
        return h('li', null, h('details.fx-err', null,
          h('summary', null,
            h('span.errs__mal', null, ico('x'), h('span.visually-hidden', { text: T('panel.escribio') + ': ' }), h('span', { lang: lengua, text: e.escrito || '—' })),
            h('span.errs__bien', null, ico('check'), h('span.visually-hidden', { text: T('panel.correcto') + ': ' }), h('span', { lang: lengua, text: e.correcto })),
            h('span.fx-err__n', { text: estadoErr(k) === 2 ? T('esp3.err.proxima') : n > 1 ? T('esp2.err.veces', { n }) : '' })),
          h('p.fx-meta', null, h('span', { text: tituloDe(x.tablero) + (e.p ? ' · ' : '') }), e.p ? h('span', { lang: lengua, text: e.p }) : null, h('span', { text: ' · ' + fecha(x.fecha) }))));
      })),
      enlaceFx(errs.length > 3 ? T('esp2.verTodos', { n: errs.length }) : T('esp3.verProgreso'), () => { irTabFicha('progreso', true); focoEn('#fx-errores'); })) : null;
    /* Tercera auditoría §10.3, jerarquía de la ficha: identificación y la acción principal arriba (cabecera); luego la clase
       preparada, destacada y a todo lo ancho; pendientes; dificultades para retomar; la ruta en una línea. El historial y las
       estadísticas detalladas quedan en sus pestañas, bajo demanda. Sin preparación, la última clase y la sugerencia van primero. */
    const rutaR = rutaResumen(a, d);
    if (prep && prep.tablero) proxima.classList.add('fx-c--prep');
    /* Cuarta auditoría AUD4-03: dos columnas que se apilan cada una por su cuenta (ninguna tarjeta toma la altura de otra ni
       deja media fila vacía). Izquierda, el trabajo: clase preparada o sugerida, pendientes, dificultades. Derecha, el
       contexto: última clase, nota, ruta. En pantallas angostas, una sola columna en el orden de la auditoría:
       preparada · última clase · pendientes · dificultades · nota · ruta (order en CSS). */
    const orden = (el, n) => { if (el) el.style.order = String(n); return el; };
    const izq = [orden(proxima, 1), orden(pendientes, 3), orden(retomar, 4)].filter(Boolean);
    const der = [orden(ultima, 2), orden(notaRapida(a), 5), orden(rutaR, 6)].filter(Boolean);
    return [h('div.fx2', null, h('div.fx2__col.fx2__col--main', null, ...izq), der.length ? h('div.fx2__col.fx2__col--lado', null, ...der) : null)];
  }
  /* estudiante nuevo: nivel, objetivo, primera clase e invitación (sin gráficos ni ceros) */
  function primerosPasos(a, d) {
    const sug = sugerir(a, d, true), obj = String(notasF().objetivo || '').trim();
    const filas = [
      !a.nivel || !a.idioma ? h('div.pp__fila', null, h('b', { text: T('esp3.pp.nivel') }),
        h('div.pp__campos', null,
          selector(a, 'idioma', IDIOMAS.map(l => [l, may(T('cat.idioma.' + l))]), T('esp.al.idioma')),
          selector(a, 'nivel', NIVELES.map(n => [n, n]), T('esp.al.nivel')))) : null,
      h('div.pp__fila', null, h('b', { text: T('esp3.notas.objetivo') }), obj ? h('p', { text: obj }) : null,
        enlaceFx(obj ? T('esp3.editar') : T('esp3.pp.objetivo'), () => { irTabFicha('notas', true); focoEn('#fn-objetivo'); })),
      sug.tablero && !asignadoDe(a.uid) ? h('div.pp__fila', { 'data-sugerido': sug.tablero }, h('b', { text: T('esp3.pp.primera') }),
        h('p', null, h('span', { lang: lenguaDe(sug.tablero), text: tituloDe(sug.tablero) + ' ' }), P.CAT[sug.tablero] ? h('span.nv-tag', { 'data-nv': P.CAT[sug.tablero].nivel, text: P.CAT[sug.tablero].nivel }) : null),
        P.CAT[sug.tablero] && P.CAT[sug.tablero].objetivo ? h('p.fx-obj', { text: P.CAT[sug.tablero].objetivo }) : null,
        h('p.fx-meta', { text: sug.porque }),
        asignadoDe(a.uid) ? null : h('div.fx-acc', null, h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-prep-abrir': sug.tablero,
          onclick: () => abrirSelector(a) }, h('span', { text: T('esp3.prepararClase') })))) : null,
      registrado(a) ? null : h('div.pp__fila', { 'data-fi-enlace': '', 'data-codigo': ficha.enlace ? ficha.enlace.codigo : '' }, h('b', { text: T('esp.fi.enlace') }),
        h('p.fx-meta', { 'data-fi-registro': '', text: T('esp.fi.enlaceTexto') }),
        h('div.fx-acc', null,
          boton('btn--secondary btn--sm', 'copy', T('esp.fi.enlaceCopiar'), { 'data-foco': 'fi-enlace-copiar', disabled: ficha.enlace ? null : '', onclick: () => copiarEnlace() }),
          boton('btn--ghost btn--sm', 'refresh-cw', T('esp.fi.enlaceCambiar'), { onclick: () => cambiarEnlace(a.uid) })))
    ];
    return tarjetaFx('primeros', 12, T('esp3.pp.titulo'), h('div.pp', null, filas));
  }
  const claveTexto = y => String(y.e.correcto).trim().toLowerCase() + '|' + String(y.e.escrito || '').trim().toLowerCase();
  /* errores para retomar sin los ya trabajados; los marcados «para la próxima clase» van primero */
  function erroresVigentes(uid) {
    return erroresDe(uid).map(y => Object.assign(y, { k: claveTexto(y) }))
      .filter(y => estadoErr(y.k) !== 1)
      .sort((p, q) => (estadoErr(q.k) === 2) - (estadoErr(p.k) === 2));
  }
  /* ---------- Próxima clase: asignar, cambiar y preparar (sexta auditoría, AUD6, 21-dic-2026) ----------
     Preparar clase → elegir tablero → Asignar tablero → Comenzar la clase. Con una asignación: Cambiar tablero → elegir otro
     → Confirmar cambio. La decisión del profe manda sobre la sugerencia hasta que ese tablero se termina (asignadoDe).
     «Ver tablero» no cambia nada. Asignar no abre sala, no crea tarea ni registra clase: eso pasa al abrir el tablero con
     «Comenzar la clase» (?con=), que solo identifica al estudiante; lo permanente es fichaNotas/<profe>/<est>/prep. */
  function tarjetaPrep(a, prep) {
    const uid = a.uid, c = P.CAT[prep.tablero] || {}, errs = erroresVigentes(uid).filter(y => estadoErr(y.k) === 2);
    const linea = [c.nivel, c.idioma ? may(T('cat.idioma.' + c.idioma)) : null, c.habilidad ? T('hab.' + c.habilidad) : null].filter(Boolean).join(' · ');
    const obj = String(prep.objetivo || c.objetivo || '').trim();
    const t = tarjetaFx('proxima', 6, T('esp6.proxima'),
      h('p.fx-tit', { 'data-prep': prep.tablero }, h('span', { lang: lenguaDe(prep.tablero), text: tituloDe(prep.tablero) })),
      linea ? h('p.fx-meta', { 'data-prep-linea': '', text: linea }) : null,
      obj ? h('p.fx-obj', { 'data-objetivo': '', text: obj }) : null,
      h('p.fx-asig', { 'data-asignado': '' }, h('span.fx-asig__punto', { 'aria-hidden': 'true' }), h('span', { text: T('esp6.asignado') })),
      errs.length ? h('div.fx-prep-errs', null, h('b', { text: T('esp3.prep.errores') + ': ' }),
        h('ul', null, errs.slice(0, 4).map(({ e, x }) => h('li', { lang: x.lengua || lenguaDe(x.tablero), text: e.correcto })))) : null,
      prep.actividad ? h('p', null, h('b', { text: T('esp3.prep.actividad') + ': ' }), h('span', { text: prep.actividad })) : null,
      prep.nota ? h('p.fx-meta', null, h('b', { text: T('esp3.prep.nota') + ': ' }), h('span', { text: prep.nota })) : null,
      h('div.fx-acc', null,
        h('a.btn.btn--primary.btn--sm', { href: prep.tablero + '.html?con=' + encodeURIComponent(uid), 'data-prep-comenzar': prep.tablero }, ico('play'), h('span', { text: T('esp3.prep.comenzar') })),
        h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-prep-cambiar': '', onclick: () => abrirSelector(a) }, ico('refresh-cw'), h('span', { text: T('esp6.cambiar') })),
        h('button.btn.btn--ghost.btn--sm', { type: 'button', 'data-prep-editar': '', onclick: () => editarPrep(a, t, prep) }, ico('pencil'), h('span', { text: T('esp6.editarPrep') }))));
    return t;
  }
  /* guarda en memoria lo que el servidor ya confirmó, para que la ficha, la lista y el Inicio lo muestren igual */
  function ponerPrep(uid, prep) {
    S.preps = Object.assign({}, S.preps);
    if (prep) S.preps[uid] = prep; else delete S.preps[uid];
    S.prepsOk = true;
    if (ficha && ficha.uid === uid) ficha.notas = Object.assign({}, ficha.notas, { prep: prep || null });
    if (yoUid) guardarCache(yoUid);
  }
  /* repinta lo que esté a la vista de ese estudiante (nunca la ficha de otro: AUD5-06 / AUD6-10, cambio rápido de ficha) */
  function repintarPrep(a, foco) {
    if (fichaDe === a.uid && ficha && ficha.uid === a.uid) { construirFicha(a); if (foco) focoEn(foco); }
    else if (!fichaDe && actual === 'estudiantes') pintarLista(false);
    else if (actual === 'inicio') pintarInicio(false);
  }
  /* Editar preparación: objetivo, actividad y nota de la clase ya asignada (el tablero se cambia con «Cambiar tablero») */
  function editarPrep(a, tarjeta, pre) {
    const uid = a.uid, id = 'prep-' + uid;
    const campo = (k, max, filas) => { const t = h('textarea', { id: id + '-' + k, rows: filas, maxlength: max }); t.value = pre[k] || ''; return h('div.field', null, h('label', { for: id + '-' + k, text: T('esp3.prep.' + k) }), t); };
    const marcados = erroresVigentes(uid).filter(y => estadoErr(y.k) === 2).length;
    const btn = boton('btn--primary btn--sm', 'check', T('esp6.guardarPrep'), { type: 'submit' });
    const val = k => form.querySelector('#' + id + '-' + k).value;
    const form = h('form.fx-prep', { 'data-prep-form': '', onsubmit: async ev => {
        ev.preventDefault();
        if (btn.disabled) return;
        const v = { objetivo: val('objetivo'), actividad: val('actividad'), nota: val('nota') };
        btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
        try {
          await E.guardarPreparacion(uid, v);
          const n = Object.assign({}, asignadoDe(uid) || pre, { actualizada: Date.now() });
          ['objetivo', 'actividad', 'nota'].forEach(k => { const x = String(v[k] || '').trim(); if (x) n[k] = x; else delete n[k]; });
          ponerPrep(uid, n);
          avisar(T('esp6.prepGuardada'), true);
          repintarPrep(a, '[data-prep-editar]');
        } catch (e) { fallo(e); } finally { btn.removeAttribute('aria-busy'); btn.disabled = false; }
      } },
      h('p.fx-tit', { 'data-prep': pre.tablero }, h('span', { lang: lenguaDe(pre.tablero), text: tituloDe(pre.tablero) })),
      campo('objetivo', 500, 2),
      h('p.fx-meta', { 'data-prep-errores': '' }, h('span', { text: marcados ? T('esp3.prep.marcados', { n: marcados }) : T('esp3.prep.sinMarcados') + ' ' }),
        marcados ? null : h('a.enlace-btn', { href: '#e=' + uid + '/progreso', onclick: ev => { ev.preventDefault(); irTabFicha('progreso', true); focoEn('#fx-errores'); } }, h('span', { text: T('esp3.verProgreso') }))),
      campo('actividad', 500, 2),
      campo('nota', 1500, 2),
      h('div.fx-acc', null, btn,
        h('button.btn.btn--ghost.btn--sm', { type: 'button', onclick: () => construirFicha(a) }, h('span', { text: T('esp3.prep.cancelar') })),
        h('button.enlace-btn', { type: 'button', 'data-prep-quitar': '', onclick: async () => {
          const si = await P.confirmar(T('esp6.quitarConf', { nombre: a.nombre || '' }), T('esp6.conf.texto'), T('esp6.quitar'));
          if (!si) return;
          try { await E.guardarPrep(uid, null); ponerPrep(uid, null); avisar(T('esp6.quitada'), true); repintarPrep(a, '[data-fi-principal]'); } catch (e) { fallo(e); }
        } }, h('span', { text: T('esp6.quitar') }))));
    const hh = tarjeta.querySelector('.fx-h'); if (hh) hh.textContent = T('esp6.editarPrep');
    [...tarjeta.children].filter(n => !n.classList.contains('fx-h')).forEach(n => n.remove());
    tarjeta.append(form);
    form.querySelector('textarea').focus();
  }

  /* Selector de tableros (AUD6-01/04/09): estudiante y contexto arriba, la sugerencia marcada como sugerencia, filtros por
     nivel, habilidad y tema (se recuerdan en la sesión, también al volver de ver un tablero), y cada tablero con «Ver
     tablero» (pestaña nueva, no cambia nada) y «Asignar tablero». El asignado ahora va marcado. */
  const SEL_FILTROS = 'la-sel-filtros';
  let asignando = false;
  function textoCat(c) {
    const l = document.documentElement.lang || 'es';
    return (l === 'en' ? c.notaEn : l === 'pt' ? c.notaPt : c.nota) || c.nota || '';
  }
  function abrirSelector(a) {
    if (ventanaAbierta()) return;
    const uid = a.uid, nombre = a.nombre || '';
    const actualP = asignadoDe(uid), actualT = actualP ? actualP.tablero : null;
    const dF = ficha && ficha.uid === uid ? ficha.datos : {};
    const sug = sugerir(a, dF, true).tablero || null;
    const ult = enCurso(uid) || tablerosDe(uid)[0] || null;
    const idioma = IDIOMAS.includes(a.idioma) ? a.idioma : (P.CAT[sug || (ult && ult.tablero)] || {}).idioma || '';
    const todos = Object.entries(P.CAT).filter(([, c]) => !c.prueba && (!idioma || c.idioma === idioma))
      .sort(([, x], [, y]) => NIVELES.indexOf(x.nivel) - NIVELES.indexOf(y.nivel) || String(x.titulo).localeCompare(String(y.titulo), 'es'));
    let f = {}; try { f = JSON.parse(sessionStorage.getItem(SEL_FILTROS) || '{}'); } catch (e) {}
    if (f.uid !== uid) f = { uid, nivel: NIVELES.includes(a.nivel) ? a.nivel : '', hab: '', q: '' };
    const guardarF = () => { try { sessionStorage.setItem(SEL_FILTROS, JSON.stringify(f)); } catch (e) {} };
    const habs = [...new Set(todos.map(([, c]) => c.habilidad).filter(Boolean))];
    const selN = h('select', { id: 'sel-nivel', 'data-sel-nivel': '' }, h('option', { value: '', text: T('esp6.sel.todos') }), NIVELES.map(n => h('option', { value: n, text: n })));
    const selH = h('select', { id: 'sel-hab', 'data-sel-hab': '' }, h('option', { value: '', text: T('esp6.sel.todas') }), habs.map(x => h('option', { value: x, text: T('hab.' + x) })));
    const q = h('input', { id: 'sel-q', type: 'search', autocomplete: 'off', 'data-sel-q': '', placeholder: T('esp6.sel.buscarPh') });
    selN.value = f.nivel || ''; selH.value = f.hab || ''; q.value = f.q || '';
    const n = h('p.sel__n', { role: 'status' });
    const grid = h('ul.sel__grid', { 'data-sel-grid': '' });
    const estado = h('p.sel__estado', { role: 'status', 'aria-live': 'polite' });
    const titulo = h('h2.dlg__t', { id: 'sel-t', text: T(actualT ? 'esp6.sel.tituloCambiar' : 'esp6.sel.titulo', { nombre }) });
    const ctx = [IDIOMAS.includes(idioma) ? may(T('cat.idioma.' + idioma)) : null, a.nivel || T('esp3.sinNivel'),
      ult ? T('esp6.sel.ultimo', { t: tituloDe(ult.tablero, ult.titulo) }) : T('esp6.sel.sinUltimo')].filter(Boolean).join(' · ');
    const cerrarB = h('button.btn.btn--ghost.btn--sm.btn--solo.sel__x', { type: 'button', 'aria-label': T('esp6.sel.cerrar'), title: T('esp6.sel.cerrar'), onclick: () => dlg.close() }, ico('x'));
    const tarjetaT = (k, c, marca) => h('li.sel-t' + (k === actualT ? '.sel-t--asig' : ''), { 'data-sel-t': k },
      h('div.sel-t__tags', null,
        h('span.nv-tag', { 'data-nv': c.nivel, text: c.nivel }),
        k === actualT ? h('span.sel-tag.sel-tag--asig', { text: T('esp6.sel.asignadoTag') }) : null,
        k === sug && marca ? h('span.sel-tag.sel-tag--sug', { text: T('esp6.sel.sugerencia') }) : null),
      h('h3.sel-t__t', { lang: c.idioma, text: c.titulo }),
      c.habilidad ? h('p.sel-t__m', { text: T('hab.' + c.habilidad) }) : null,
      textoCat(c) ? h('p.sel-t__d', { text: textoCat(c) }) : null,
      h('div.sel-t__acc', null,
        h('a.btn.btn--ghost.btn--sm', { href: k + '.html', target: '_blank', rel: 'noopener', 'data-sel-ver': k }, ico('external-link'), h('span', { text: T('esp3.verTablero') })),
        k === actualT ? h('span.sel-t__ya', { text: T('esp6.sel.asignadoTag') })
          : h('button.btn.btn--primary.btn--sm', { type: 'button', 'data-sel-asignar': k, onclick: () => elegir(k) }, ico('check'), h('span', { text: T('esp3.prep.guardar') }))));
    const pintar = () => {
      f.nivel = selN.value; f.hab = selH.value; f.q = q.value; guardarF();
      const qq = E.norm(f.q || '').trim();
      const l = todos.filter(([k, c]) => (!f.nivel || c.nivel === f.nivel) && (!f.hab || c.habilidad === f.hab)
        && (!qq || E.norm([c.titulo, c.desc, textoCat(c), c.objetivo].join(' ')).includes(qq)));
      grid.textContent = '';
      l.forEach(([k, c]) => grid.append(tarjetaT(k, c, true)));
      n.textContent = l.length ? (l.length === 1 ? T('esp6.sel.nUno') : T('esp6.sel.n', { n: l.length })) : T('esp6.sel.nada');
    };
    [selN, selH].forEach(x => x.addEventListener('change', pintar));
    q.addEventListener('input', pintar);
    const sugBox = sug && sug !== actualT && P.CAT[sug] ? h('section.sel__sug', { 'aria-labelledby': 'sel-sug-t', 'data-sel-sug': sug },
      h('h3.sel__sub', { id: 'sel-sug-t', text: T('esp6.sel.sugerencia') }), h('ul.sel__grid.sel__grid--uno', null, tarjetaT(sug, P.CAT[sug], true))) : null;
    const lista = h('div.sel__vista', { 'data-sel-lista': '' },
      sugBox,
      h('div.sel__filtros', { role: 'search' },
        h('div.field', null, h('label', { for: 'sel-nivel', text: T('esp.al.nivel') }), selN),
        h('div.field', null, h('label', { for: 'sel-hab', text: T('esp6.sel.habilidad') }), selH),
        h('div.field.sel__q', null, h('label', { for: 'sel-q', text: T('esp6.sel.buscar') }), q)),
      n, grid);
    const conf = h('div.sel__vista', { 'data-sel-conf': '', hidden: '' });
    const dlg = h('dialog.dlg.dlg--sel', { 'aria-labelledby': 'sel-t', 'data-selector': uid },
      h('div.sel', null,
        h('header.sel__cab', null, h('div.sel__quien', null, titulo, h('p.sel__ctx', { 'data-sel-ctx': '', text: ctx }),
          actualT ? h('p.sel__ctx', { 'data-sel-actual': actualT, text: T('esp6.sel.actual', { t: tituloDe(actualT) }) }) : null), cerrarB),
        h('div.sel__cuerpo', null, lista, conf),
        estado));
    const botones = () => [...dlg.querySelectorAll('button')].filter(b => b !== cerrarB);
    const ocupado = si => { botones().forEach(b => { b.disabled = si; }); dlg.toggleAttribute('data-ocupado', si); };
    function verLista() { conf.hidden = true; lista.hidden = false; estado.textContent = ''; }
    function elegir(k) {
      if (asignando) return;
      if (!actualT || actualT === k) return guardar(k);
      /* AUD6-04: cambiar pide confirmación con el tablero actual y el nuevo */
      const linea = t => [tituloDe(t), (P.CAT[t] || {}).nivel].filter(Boolean).join(' · ');
      conf.textContent = '';
      conf.append(
        h('h3.sel__sub', { id: 'sel-conf-t', text: T('esp6.conf.titulo', { nombre }) }),
        h('dl.sel__cmp', null,
          h('div', null, h('dt', { text: T('esp6.conf.actual') }), h('dd', { 'data-conf-actual': actualT, text: linea(actualT) })),
          h('div', null, h('dt', { text: T('esp6.conf.nuevo') }), h('dd', { 'data-conf-nuevo': k, text: linea(k) }))),
        h('p.dlg__lead', { text: T('esp6.conf.texto') }),
        h('div.dlg__acciones', null,
          h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-conf-no': '', onclick: () => { verLista(); const b = grid.querySelector('[data-sel-asignar="' + CSS.escape(k) + '"]'); if (b) b.focus(); } }, h('span', { text: T('panel.cancelar') })),
          h('button.btn.btn--primary.btn--sm', { type: 'button', 'data-conf-si': '', onclick: () => guardar(k) }, h('span', { text: T('esp6.conf.si') }))));
      lista.hidden = true; conf.hidden = false;
      conf.querySelector('[data-conf-no]').focus();
    }
    /* AUD6-02/10: una sola acción; se espera la confirmación del servidor; sin doble envío; ante un error se mira lo que
       quedó guardado antes de decir nada (si la selección anterior sigue intacta se dice; si no se sabe, también) */
    async function guardar(k) {
      if (asignando) return;
      asignando = true; ocupado(true);
      estado.dataset.e = ''; estado.textContent = T('esp6.guardando');
      const previo = actualP;
      const lento = setTimeout(() => { if (asignando) { estado.dataset.e = 'cola'; estado.textContent = T('esp6.lento'); cerrarB.disabled = false; } }, navigator.onLine === false ? 0 : 6000);
      let ok = false, g;
      try { await E.asignarTablero(uid, k); ok = true; }
      catch (e) {
        console.warn(e);
        try { g = await E.prepGuardada(uid); } catch (e2) { g = undefined; }
        if (g && g.tablero === k) ok = true;
      }
      clearTimeout(lento);
      asignando = false;
      if (ok) {
        const ahora = Date.now();
        const nuevo = Object.assign({}, g && g.tablero === k ? g : previo || {}, { tablero: k, estado: 'asignada', origen: 'manual', t: ahora, actualizada: ahora });
        ponerPrep(uid, nuevo);
        if (dlg.open) dlg.close();
        avisar(T('esp6.ok', { t: tituloDe(k), nombre }), true);
        /* vuelve a la ficha del estudiante (AUD6-02 paso 7) */
        if (fichaDe === uid) repintarPrep(a, '[data-prep-comenzar]');
        else { verFicha(uid, true); }
        if (actual === 'inicio') pintarInicio(false);
        return;
      }
      ocupado(false);
      verLista();
      const intacta = g !== undefined && ((g && g.tablero) || null) === (previo ? previo.tablero : null);
      estado.dataset.e = 'error';
      estado.textContent = T(intacta ? 'esp6.err.conserva' : 'esp6.err.incierto');
    }
    dlg.addEventListener('cancel', ev => { if (asignando && !estado.dataset.e) ev.preventDefault(); });
    const antes = document.activeElement;
    dlg.addEventListener('close', () => { soltarVentana(dlg); if (antes && document.contains(antes)) antes.focus(); }, { once: true });
    pintar();
    document.body.append(dlg);
    dlg.showModal();
    (dlg.querySelector('[data-sel-sug] [data-sel-asignar]') || selN).focus();
  }
  /* nota para la próxima clase (apartado «Próxima clase» de Notas), editable sin salir del Resumen */
  function notaRapida(a) {
    const cuerpo = h('div.fx-nota');
    const ver = () => {
      cuerpo.textContent = '';
      const t = String(notasF().proxima || '').trim() || String(ficha.nota || '').trim();
      if (t) cuerpo.append(h('p.fx-nota__t', { text: t }));
      cuerpo.append(enlaceFx(t ? T('esp2.notaEditar') : T('esp3.nota.escribir'), editar, { 'data-nota-editar': '' }));
    };
    const editar = () => {
      cuerpo.textContent = '';
      const ta = h('textarea', { id: 'fx-nota-ta', rows: 3, maxlength: 1500, 'aria-label': T('esp3.notas.proxima') });
      ta.value = String(notasF().proxima || '');
      const est = h('span.guardado', { role: 'status', 'aria-live': 'polite' });
      const listo = boton('btn--secondary btn--sm', 'check', T('esp3.listo'), { onclick: async () => { await guardarCampo(a.uid, 'proxima', ta.value, est); ver(); focoEn('[data-nota-editar]'); } });
      autoAlto(ta);
      ta.addEventListener('blur', ev => { if (ev.relatedTarget !== listo) guardarCampo(a.uid, 'proxima', ta.value, est); });
      cuerpo.append(ta, h('div.fx-acc', null, listo, est));
      ta.focus();
    };
    ver();
    return h('section.fx-c.no-imprimir', { 'data-fi-nota-rapida': '', 'data-w': '5', 'aria-labelledby': 'fx-nota' },
      h('h3.fx-h', { id: 'fx-nota', text: T('esp3.nota.titulo') }), cuerpo, h('p.fx-priv', { text: T('esp3.notas.privada') }));
  }
  const autoAlto = ta => { const f = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 2, 640) + 'px'; }; ta.addEventListener('input', f); requestAnimationFrame(f); };
  const BORR_N = (uid, c) => 'la-nota:' + uid + ':' + c;
  async function guardarCampo(uid, campo, valor, est) {
    if ((notasF()[campo] || '') === valor) return true;
    try { localStorage.setItem(BORR_N(uid, campo), valor); } catch (e) {}
    if (est) { est.textContent = T('esp2.nota.guardando'); est.dataset.e = 'va'; }
    /* AUD5-03: sin conexión la escritura queda en cola (Firebase la envía al volver); se dice así en vez de «Guardando…» sin fin */
    const lento = setTimeout(() => { if (est && est.dataset.e === 'va') { est.textContent = T('esp3.nota.enCola'); est.dataset.e = 'cola'; } }, navigator.onLine === false ? 0 : 6000);
    try {
      await E.guardarNotaCampo(uid, campo, valor);
      clearTimeout(lento);
      if (ficha && ficha.uid === uid) ficha.notas = Object.assign({}, ficha.notas, { [campo]: valor, mod: Date.now() });
      try { localStorage.removeItem(BORR_N(uid, campo)); } catch (e) {}
      if (est) { est.textContent = T('esp3.guardadoA', { hora: new Date().toLocaleTimeString(document.documentElement.lang || 'es', { hour: '2-digit', minute: '2-digit' }) }); est.dataset.e = 'ok'; }
      return true;
    } catch (e) {
      clearTimeout(lento);
      console.warn(e);
      if (est) { est.textContent = T('esp3.nota.borrador'); est.dataset.e = 'mal'; }
      return false;
    }
  }

  /* ---------- Historial (§5): una sola línea de tiempo, por meses ---------- */
  const hist = { ver: 'todo', q: '', per: '', n: 20 };
  function eventosDe(uid) {
    const ev = [];
    tablerosDe(uid).forEach(x => ev.push({ tipo: 'clase', t: x.t || 0, x }));
    tareasDe(uid).forEach(x => ev.push({ tipo: 'tarea', t: (hayComentario(x) && x.comentario.fecha) || x.fecha || x.creada || 0, x }));
    return ev.sort((p, q) => q.t - p.t);
  }
  function historialFicha(a) {
    const uid = a.uid, todos = eventosDe(uid);
    if (!todos.length) return [h('div.fx', null, tarjetaFx('historial', 12, T('esp3.hist.titulo'), h('p.fx-meta', { text: T('esp.fi.dadosVacio') })))];
    const VERH = ['todo', 'clase', 'tarea', 'correccion'];
    const seg = h('div.seg', { role: 'radiogroup', 'aria-label': T('esp3.hist.filtro') }, VERH.map(v =>
      h('button.seg__op', { type: 'button', role: 'radio', 'aria-checked': String(hist.ver === v), onclick: ev => {
        hist.ver = v; hist.n = 20; seg.querySelectorAll('.seg__op').forEach(b => b.setAttribute('aria-checked', String(b === ev.currentTarget))); pintar(); } },
      h('span', { text: T('esp3.hist.' + v) }))));
    const q = h('input', { id: 'hi-q', type: 'search', autocomplete: 'off', placeholder: T('esp3.hist.buscar'), value: hist.q, oninput: ev => { hist.q = ev.target.value; hist.n = 20; pintar(); } });
    const per = h('select', { id: 'hi-per', onchange: ev => { hist.per = ev.target.value; hist.n = 20; pintar(); } },
      [['', 'esp3.per.todo'], ['30', 'esp3.per.30'], ['90', 'esp3.per.90'], ['365', 'esp3.per.365']].map(([v, k]) => h('option', { value: v, text: T(k) })));
    per.value = hist.per;
    const lista = h('div.hi');
    function pintar() {
      const qn = E.norm(hist.q || ''), desde = hist.per ? Date.now() - (+hist.per) * 864e5 : 0;
      const l = todos.filter(e => (hist.ver === 'todo' || (hist.ver === 'correccion' ? e.tipo === 'tarea' && hayComentario(e.x) : e.tipo === hist.ver))
        && (!qn || E.norm(tituloDe(e.x.tablero, e.x.titulo)).includes(qn)) && (!desde || e.t >= desde));
      lista.textContent = '';
      if (!l.length) { lista.append(h('p.fx-meta', { text: T('esp3.hist.nada') })); return; }
      let mes = '', ul = null;
      l.slice(0, hist.n).forEach(e => {
        const m = e.t ? new Date(e.t).toLocaleDateString(document.documentElement.lang || 'es', { month: 'long', year: 'numeric' }) : '—';
        if (m !== mes) { mes = m; ul = h('ul.hi__lista'); lista.append(h('h4.hi__mes', { text: may(m) }), ul); }
        ul.append(filaHist(uid, e));
      });
      if (l.length > hist.n) lista.append(boton('btn--ghost btn--sm', 'chevron-down', T('esp3.hist.mas', { n: l.length - hist.n }), { onclick: () => { hist.n += 20; pintar(); } }));
    }
    pintar();
    return [h('div.fx', null, tarjetaFx('historial', 12, T('esp3.hist.titulo'),
      h('div.hi-filtros', null, seg,
        h('div.field.al-filtros__q', null, h('label.visually-hidden', { for: 'hi-q', text: T('esp3.hist.buscar') }), ico('search'), q),
        h('div.field.campo-mini', null, h('label.visually-hidden', { for: 'hi-per', text: T('esp3.hist.periodo') }), per)),
      lista))];
  }
  function filaHist(uid, e) {
    const x = e.x, titulo = tituloDe(x.tablero, x.titulo);
    if (e.tipo === 'clase') {
      const va = x.paso && x.de ? Math.min(x.paso, x.de) : 0;
      return h('li.hi__fila', { 'data-tipo': 'clase' },
        h('span.hi__f', { text: e.t ? fecha(e.t) : '—' }),
        h('span.hi__t', { lang: lenguaDe(x.tablero), text: titulo }),
        h('span.hi__tipo', { text: T('esp3.hist.clase1') }),
        h('span.hi__res', { text: x.completo ? T('esp3.hist.completada') : x.de ? T('esp3.actividades', { a: va, b: x.de }) : '—' }),
        h('span.hi__acc', null, P.CAT[x.tablero] ? h('a.btn.btn--ghost.btn--sm', { href: x.tablero + '.html?con=' + encodeURIComponent(uid) },
          h('span', { text: x.completo ? T('esp3.abrir') : T('esp.med.continuar') })) : null));
    }
    const corr = hayComentario(x), p = x.total ? pct(x.aciertos, x.total) : null;
    const res = !x.entregada ? T('esp.te.falta') : (p != null ? p + ' %' : T('esp3.hist.entregada')) + ' · ' + (corr ? T('esp3.hist.revisada') : T('esp.te.porCorregir'));
    const celdas = [
      h('span.hi__f', { text: e.t ? fecha(e.t) : '—' }),
      h('span.hi__t', { lang: lenguaDe(x.tablero), text: titulo }),
      h('span.hi__tipo', { text: corr ? T('esp3.hist.tareaCorr') : T('esp3.hist.tarea1') }),
      h('span.hi__res', { text: res })];
    const acc = h('span.hi__acc', null, x.entregada
      ? h('a.btn.btn--ghost.btn--sm', { href: '#t=' + encodeURIComponent(x.tarea) }, h('span', { text: corr ? T('esp2.verCorreccion') : T('esp3.revisar') }))
      : boton('btn--ghost btn--sm', 'copy', T('esp.te.copiar'), { onclick: () => copiarTarea(x) }));
    const fila = h('li.hi__fila', { 'data-tipo': corr ? 'correccion' : 'tarea' });
    if (!x.entregada) { fila.append(...celdas, acc); return fila; }
    /* la tarea y su corrección en una sola fila desplegable (el detalle se arma al abrirla) */
    const det = h('details.hi__det', null, h('summary.hi__sum', null, ...celdas));
    det.addEventListener('toggle', () => {
      if (!det.open || det.dataset.lleno) return;
      det.dataset.lleno = '1';
      const c = tareaItem(x, true).querySelector('.tk__cuerpo');
      det.append(h('div.hi__cuerpo', null, c, corr ? comentarioHecho(x) : null));
    });
    fila.classList.add('hi__fila--det');
    fila.append(det, acc);
    return fila;
  }

  /* ---------- Progreso (§6) ---------- */
  function progresoFicha(a, d) {
    const uid = a.uid, r = resumen(uid), ts = tareasDe(uid), ent = ts.filter(x => x.entregada);
    const PG = window.LA_PROGRESO, temas = vistosDe(uid, d || {});
    if (!ent.length && !temas.length) return [h('div.fx', null, tarjetaFx('progreso', 12, T('esp2.ft.progreso'), h('p.fx-meta', { text: T('esp3.prog.vacio') })), rutaFicha(a, temas, ts))];
    /* 1. franja de cifras: solo las que tienen datos */
    const cifra = (v, l) => h('div.fx-cifra', null, h('b', { text: v }), h('span', { text: l }));
    const cifras = h('div.fx-cifras', { 'data-w': '12', role: 'group', 'aria-label': T('esp3.prog.cifras') },
      r.tableros ? cifra(String(r.tableros), T('esp3.prog.trabajados')) : null,
      r.tableros ? cifra(String(r.completos), T('esp3.prog.completados')) : null,
      ts.length ? cifra(r.entregadas + '/' + r.tareas, T('esp.fi.statTareas')) : null,
      r.promedio != null ? cifra(r.promedio + ' %', T('esp3.prog.aciertos')) : null);
    /* 2. evolución (con 3 tareas o más) y desempeño por habilidad */
    const serie = PG ? PG.serie(ts) : [];
    let evol = null;
    if (serie.length >= 3) {
      const ult3 = serie.slice(-3), ant3 = serie.slice(-6, -3);
      const m = l => Math.round(l.reduce((s0, x) => s0 + x.pct, 0) / l.length);
      evol = tarjetaFx('evolucion', 6, T('esp3.prog.evolucion'), graficoSerie(serie),
        ant3.length === 3 ? h('p.fx-meta', { text: T('esp3.prog.compara', { a: m(ult3), b: m(ant3) }) }) : null);
    }
    const est = PG && PG.estados ? PG.estados(temas.map(v => v.tablero), ts, null) : {};
    const des = PG && PG.destrezas ? PG.destrezas(est, window.CATALOGO || []) : {};
    const habs = Object.keys(des);
    const ORD = ['presentado', 'practicado', 'consolidacion', 'consolidado'];
    const rub = rubricaMedia(ts);
    const destrezas = habs.length || rub ? tarjetaFx('destrezas', 6, T('esp3.prog.destrezas'),
      habs.length ? h('ul.fx-hab', null, habs.map(hb => {
        const v = des[hb], av = Math.round(100 * (v.practicado + v.consolidacion * 2 + v.consolidado * 3) / (3 * v.temas));
        return h('li', null, h('span.fx-hab__t', { text: T('hab.' + hb) }), barra(Math.max(av, 2), av >= 67 ? 'alto' : av >= 34 ? 'medio' : 'bajo'),
          h('span.fx-hab__v', { text: ORD.filter(k => v[k]).map(k => v[k] + ' ' + T('esp2.est.' + k).toLowerCase()).join(' · ') }));
      })) : null,
      habs.length ? h('p.fx-priv', { text: T('esp3.prog.auto') }) : null,
      rub ? h('div.fx-rub', null, h('b', { text: T('esp3.prog.rubrica') }), h('p.fx-meta', { text: rub })) : null) : null;
    /* 3. contenidos y su etapa, con la evidencia más reciente */
    const contenidos = temas.length ? tarjetaFx('contenidos', 12, T('esp3.prog.contenidos'),
      h('div.fx-filas-cab', { 'aria-hidden': 'true' }, ['esp3.col.contenido', 'esp3.col.estado', 'esp3.col.evidencia', 'esp3.col.accion'].map(kk => h('span', { text: T(kk) }))),
      h('ul.fx-filas', null, temas.map(v => {
        const n = v.tablero, e = est[n] || 'presentado', conPr = (window.PRACTICA_INDICE || []).includes(n);
        const accion = e !== 'consolidado' && conPr
          ? h('a.btn.btn--ghost.btn--sm', { href: '#tareas', onclick: () => { enfocar = uid; tareaPre = n; tareasVista = 'crear'; } }, h('span', { text: e === 'presentado' ? T('esp3.practicar') : T('esp3.reforzar') }))
          : h('a.btn.btn--ghost.btn--sm', { href: 'tableros.html#t-' + n }, h('span', { text: T('esp3.consultar') }));
        return h('li.fx-fila', null,
          h('span.fx-fila__t', null, h('span', { lang: lenguaDe(n), text: tituloDe(n, v.titulo) + ' ' }), P.CAT[n] ? h('span.nv-tag', { 'data-nv': P.CAT[n].nivel, text: P.CAT[n].nivel }) : null),
          h('span.fx-fila__tipo', null, h('span.etapa', { 'data-e': e, text: T('esp2.est.' + e) })),
          h('span.fx-fila__f', { text: v.t ? fecha(v.t) : '—' }),
          h('span.fx-fila__acc', null, accion));
      })),
      h('details.etapas__ayuda', null, h('summary', { text: T('esp2.est.que') }), h('p.fs__ayuda', { text: T('esp2.est.ayuda') }))) : null;
    /* §10.3: cifras, ruta y errores (lo que se usa para decidir la clase) a la vista; la evolución, las habilidades y el
       detalle por contenido, bajo demanda (repetían lo que ya dice la ruta). Al imprimir el informe se abren. */
    const det = [...filaFx(evol, destrezas), contenidos].filter(Boolean);
    const stats = det.length ? h('details.fx-stats', { 'data-w': '12', 'data-fx-stats': '' },
      h('summary', null, h('span', { text: T('esp3.prog.detalle') }), ico('chevron-down')), h('div.fx', null, ...det)) : null;
    return [h('div.fx', null, cifras, rutaFicha(a, temas, ts, est), erroresRecurrentes(a), stats)];
  }
  function rubricaMedia(ts) {
    const v = { e: [], o: [] };
    ts.forEach(x => { const r = x.comentario && x.comentario.rubrica; if (!r) return; ['e', 'o'].forEach(dd => { if (r[dd]) Object.values(r[dd]).forEach(n => { if (n) v[dd].push(+n); }); }); });
    const m = l => (l.reduce((s0, n) => s0 + n, 0) / l.length).toFixed(1);
    return [v.e.length ? T('esp.fi.comEscrito') + ': ' + T('esp3.rub.media', { m: m(v.e) }) : null,
      v.o.length ? T('esp.fi.comOral') + ': ' + T('esp3.rub.media', { m: m(v.o) }) : null].filter(Boolean).join(' · ');
  }
  /* Ruta de aprendizaje del nivel (21-dic-2026; orden pedagógico de progreso.js ORDEN desde la tercera auditoría): los tableros de su nivel, con dónde va (consolidado, practicado, en curso, el siguiente, por ver). No toca los tableros. */
  const RUTA_ICO = { consolidado: 'circle-check', consolidacion: 'circle-check', practicado: 'check', presentado: 'check', encurso: 'play', siguiente: 'chevron-right', pendiente: null };
  function rutaDe(a, temas, ts, est) {
    const PG = window.LA_PROGRESO; if (!PG || !PG.ruta) return null;
    const uid = a.uid, cat = window.CATALOGO || [];
    const vistosN = temas.map(v => v.tablero);
    const calc = PG.calcular({ agenda: [], tareas: ts, catalogo: cat });
    const pubs = {}; vistosN.forEach(n => { const c = P.CAT[n]; if (c && c.publico) pubs[c.publico] = (pubs[c.publico] || 0) + 1; });
    const publico = Object.keys(pubs).sort((x, y) => pubs[y] - pubs[x])[0] || 'adultos';
    const nivel = a.nivel || calc.nivel || (vistosN[0] && P.CAT[vistosN[0]] && P.CAT[vistosN[0]].nivel);
    if (!nivel) return { nivel: null };
    const curso = tablerosDe(uid).filter(x => !x.completo).map(x => x.tablero);
    const l = PG.ruta({ catalogo: cat, nivel, idioma: a.idioma || calc.idioma || 'es', publico, est: est || PG.estados(vistosN, ts, null), enCurso: curso });
    const hechos = l.filter(x => x.estado === 'consolidado' || x.estado === 'consolidacion' || x.estado === 'practicado').length;
    return { nivel, l, curso, hechos };
  }
  /* la ruta resumida para el Resumen (§10.3): una línea con cuántos van, en cuál está y cuál sigue; el detalle, en Progreso */
  function rutaResumen(a, d) {
    const R = rutaDe(a, vistosDe(a.uid, d || {}), tareasDe(a.uid));
    if (!R || !R.nivel || !R.l.length) return null;
    const enc = R.l.find(x => x.estado === 'encurso'), sig = R.l.find(x => x.estado === 'siguiente');
    return tarjetaFx('rutaR', 6, T('esp3.ruta.titulo', { nivel: R.nivel }),
      h('ol.rt-mini', { 'aria-hidden': 'true' }, R.l.map(x => h('li', { 'data-e': x.estado, title: tituloDe(x.tablero) }))),
      h('p.fx-meta', { text: [T('esp3.ruta.cuenta', { a: R.hechos, b: R.l.length }),
        enc ? T('esp3.ruta.va', { t: tituloDe(enc.tablero) }) : null, sig ? T('esp3.ruta.sigue', { t: tituloDe(sig.tablero) }) : null].filter(Boolean).join(' · ') }),
      enlaceFx(T('esp3.ruta.ver'), () => { irTabFicha('progreso', true); focoEn('#fx-ruta'); }));
  }
  function rutaFicha(a, temas, ts, est) {
    const R = rutaDe(a, temas, ts, est); if (!R) return null;
    if (!R.nivel) return tarjetaFx('ruta', 12, T('esp3.ruta.titulo0'), h('p.fx-meta', { text: T('esp3.ruta.sinNivel') }));
    const { nivel, l, curso, hechos } = R, uid = a.uid;
    if (!l.length) return null;
    const sigNivel = NIVELES[NIVELES.indexOf(nivel) + 1];
    return tarjetaFx('ruta', 12, T('esp3.ruta.titulo', { nivel }),
      h('p.fx-meta', { text: T('esp3.ruta.cuenta', { a: hechos, b: l.length }) + ' · ' + T('esp3.ruta.ayuda') }),
      h('ol.rt', { 'data-ruta': nivel }, l.map((x, i) => h('li.rt__paso', { 'data-e': x.estado, 'data-ruta-tablero': x.tablero },
        h('span.rt__n', { 'aria-hidden': 'true' }, RUTA_ICO[x.estado] ? ico(RUTA_ICO[x.estado]) : h('span', { text: String(i + 1) })),
        h('span.rt__t', null, h('span', { lang: lenguaDe(x.tablero), text: tituloDe(x.tablero) }), x.herramienta ? h('span.rt__h', { text: x.herramienta }) : null,
          x.requiere && x.requiere.length ? h('span.rt__req', { 'data-ruta-requiere': '', text: T('esp3.ruta.antes', { t: x.requiere.map(r => tituloDe(r)).join(', ') }) }) : null),
        h('span.rt__e', { text: T('esp3.ruta.e.' + x.estado) }),
        h('span.rt__acc', null, x.estado === 'encurso' || curso.includes(x.tablero)
          ? h('a.btn.btn--primary.btn--sm', { href: x.tablero + '.html?con=' + encodeURIComponent(uid) }, ico('play'), h('span', { text: T('esp.med.continuar') }))
          : x.estado === 'siguiente' ? h('a.btn.btn--secondary.btn--sm', { href: 'tableros.html#t-' + x.tablero }, h('span', { text: T('esp3.verTablero') })) : null)))),
      hechos === l.length && sigNivel ? h('p.fx-meta', { 'data-ruta-fin': '' }, h('span', { text: T('esp3.ruta.completa', { nivel, sig: sigNivel }) })) : null);
  }
  function erroresRecurrentes(a) {
    const uid = a.uid;
    const todos = erroresDe(uid).map(y => Object.assign(y, { k: claveTexto(y) }));
    if (!todos.length) return null;
    const vig = todos.filter(y => estadoErr(y.k) !== 1), hechos = todos.filter(y => estadoErr(y.k) === 1);
    const fila = y => {
      const { e, x, n, k } = y, lengua = x.lengua || lenguaDe(x.tablero), st = estadoErr(k), ck = claveErr(k);
      const marcar = async v => {
        try {
          await E.marcarError(uid, ck, v);
          const err = Object.assign({}, (ficha.notas || {}).err); if (v) err[ck] = v; else delete err[ck];
          ficha.notas = Object.assign({}, ficha.notas, { err });
          construirFicha(a); focoEn('#fx-errores');
        } catch (er) { fallo(er); }
      };
      return h('li.fx-fila.fx-fila--err' + (st === 1 ? '.fx-fila--hecho' : ''), null,
        h('span.fx-fila__t', null, h('span.errs__mal', null, ico('x'), h('span.visually-hidden', { text: T('panel.escribio') + ': ' }), h('span', { lang: lengua, text: e.escrito || '—' }))),
        h('span.fx-fila__tipo', null, h('span.errs__bien', null, ico('check'), h('span.visually-hidden', { text: T('panel.correcto') + ': ' }), h('span', { lang: lengua, text: e.correcto }))),
        h('span.fx-fila__f', null, h('span', { 'aria-hidden': 'true', text: String(n) }), h('span.visually-hidden', { text: T('esp2.err.veces', { n }) })),
        h('span.fx-fila__acc', null,
          st === 1 ? boton('btn--ghost btn--sm', 'rotate-ccw', T('esp3.err.deshacer'), { onclick: () => marcar(0) })
            : [h('label.fx-chk', null, h('input', { type: 'checkbox', checked: st === 2 ? '' : null, onchange: ev => marcar(ev.target.checked ? 2 : 0) }), h('span', { text: T('esp3.err.proxima') })),
              boton('btn--ghost btn--sm', 'check', T('esp3.err.trabajado'), { onclick: () => marcar(1) })],
          x.tarea ? h('a.btn.btn--ghost.btn--sm.btn--solo', { href: '#t=' + encodeURIComponent(x.tarea), title: T('esp3.err.original'), 'aria-label': T('esp3.err.original') }, ico('external-link')) : null,
          (window.PRACTICA_INDICE || []).includes(x.tablero) && st !== 1 ? h('a.btn.btn--ghost.btn--sm', { href: '#tareas', onclick: () => { enfocar = uid; tareaPre = x.tablero; tareasVista = 'crear'; } }, h('span', { text: T('esp3.err.repaso') })) : null));
    };
    const MAXE = 12;
    return h('section.fx-c', { 'data-fi-errores': '', 'data-w': '12', 'aria-labelledby': 'fx-errores' },
      h('h3.fx-h', { id: 'fx-errores', tabindex: '-1', text: T('esp3.prog.errores') }),
      vig.length ? h('div.fx-filas-cab', { 'aria-hidden': 'true' }, ['esp3.err.resp', 'esp3.err.corr', 'esp3.err.frec', 'esp3.col.accion'].map(kk => h('span', { text: T(kk) }))) : null,
      vig.length ? h('ul.fx-filas', null, vig.slice(0, MAXE).map(fila)) : h('p.fx-meta', { text: T('esp3.err.todos') }),
      vig.length > MAXE ? h('details.fx-mas', null, h('summary', { text: T('esp2.verTodos', { n: vig.length }) }), h('ul.fx-filas', null, vig.slice(MAXE).map(fila))) : null,
      hechos.length ? h('details.fx-mas', null, h('summary', { text: T('esp3.err.hechos', { n: hechos.length }) }), h('ul.fx-filas', null, hechos.map(fila))) : null);
  }

  /* ---------- Notas (§7): apartados con guardado automático, borrador local y observaciones con fecha ---------- */
  const APARTADOS = ['objetivo', 'intereses', 'dificultades', 'proxima'];
  function notasFicha(a) {
    const uid = a.uid, n = notasF();
    const mod = h('p.fx-meta', { 'data-nota-mod': '', text: n.mod ? T('esp3.notas.mod', { fecha: fecha(n.mod) }) : '' });
    const secciones = APARTADOS.map(c => {
      const id = 'fn-' + c;
      const ta = h('textarea', { id, rows: 2, maxlength: 1500, placeholder: T('esp3.notas.ph.' + c) });
      let borrador = null; try { borrador = localStorage.getItem(BORR_N(uid, c)); } catch (e) {}
      const recuperado = borrador != null && borrador !== (n[c] || '');
      ta.value = recuperado ? borrador : (n[c] || '');
      const est = h('span.guardado', { role: 'status', 'aria-live': 'polite', text: recuperado ? T('esp3.nota.recuperado') : '' });
      let tmr = null;
      const guardar = async () => { tmr = null; if (await guardarCampo(uid, c, ta.value, est)) mod.textContent = T('esp3.notas.mod', { fecha: fecha(Date.now()) }); };
      ta.addEventListener('input', () => { clearTimeout(tmr); try { localStorage.setItem(BORR_N(uid, c), ta.value); } catch (e) {} tmr = setTimeout(guardar, 900); });
      ta.addEventListener('blur', () => { if (tmr) { clearTimeout(tmr); guardar(); } });
      autoAlto(ta);
      return h('details.fn', { open: '', 'data-nota': c },
        h('summary.fn__sum', null, h('span', { text: T('esp3.notas.' + c) })),
        h('div.fn__cuerpo', null, h('label.visually-hidden', { for: id, text: T('esp3.notas.' + c) }), ta, est));
    });
    /* observaciones con fecha; la nota anterior (un solo cuadro) queda al final, tal como estaba */
    const obs = Object.entries(n.obs || {}).map(([id, o]) => ({ id, t: o.t, x: o.x })).sort((p, q) => q.t - p.t);
    const listaO = h('ul.fn-obs');
    const pintarObs = () => {
      listaO.textContent = '';
      obs.forEach(o => listaO.append(h('li', null,
        h('div.fn-obs__txt', null, h('p.fx-meta', { text: fecha(o.t) }), h('p.fn-obs__x', { text: o.x })),
        boton('btn--ghost btn--sm btn--peligro-t btn--solo', 'trash-2', '', { 'aria-label': T('esp3.obs.borrar'), title: T('esp3.obs.borrar'),
          onclick: async () => { if (!await confirmar(T('esp3.obs.borrar'), o.x.slice(0, 120), T('esp3.obs.borrarSi'))) return;
            try { await E.borrarObs(uid, o.id); obs.splice(obs.indexOf(o), 1); if (ficha.notas && ficha.notas.obs) delete ficha.notas.obs[o.id]; pintarObs(); } catch (e) { fallo(e); } } }))));
      const vieja = String(ficha.nota || '').trim();
      if (vieja) listaO.append(h('li.fn-obs--vieja', null, h('div.fn-obs__txt', null, h('p.fx-meta', { text: T('esp3.obs.vieja') }), h('p.fn-obs__x', { text: vieja }))));
      if (!listaO.children.length) listaO.append(h('li.fn-obs--vacio', null, h('p.fx-meta', { text: T('esp3.obs.vacio') })));
    };
    pintarObs();
    const nueva = h('textarea', { id: 'fn-obs', rows: 2, maxlength: 1500, placeholder: T('esp3.obs.ph') });
    autoAlto(nueva);
    const agregarB = boton('btn--secondary btn--sm', 'plus', T('esp3.obs.agregar'), { onclick: async () => {
      const v = nueva.value.trim(); if (!v) { nueva.focus(); return; }
      agregarB.disabled = true;
      const lento = setTimeout(() => avisar(T('esp3.nota.enCola'), true), navigator.onLine === false ? 0 : 6000);
      try {
        const o = await E.agregarObs(uid, v);
        clearTimeout(lento);
        if (o) { obs.unshift(o); if (ficha && ficha.uid === uid) ficha.notas = Object.assign({}, ficha.notas, { obs: Object.assign({}, (ficha.notas || {}).obs, { [o.id]: { t: o.t, x: o.x } }) }); }
        nueva.value = ''; nueva.style.height = ''; pintarObs(); avisar(T('esp.guardado'), true);
      } catch (e) { clearTimeout(lento); fallo(e); } finally { agregarB.disabled = false; }
    } });
    return [h('div.fx.no-imprimir', null, h('section.fx-c', { 'data-fi-nota': '', 'data-w': '12', 'aria-labelledby': 'fx-notas' },
      h('div.fx-cab', null, h('h3.fx-h', { id: 'fx-notas', text: T('esp2.nota.titulo') }), mod),
      h('p.fx-priv', null, ico('circle-check'), h('span', { text: T('esp3.notas.privada') })),
      ...secciones,
      h('details.fn', { open: '', 'data-nota': 'obs' },
        h('summary.fn__sum', null, h('span', { text: T('esp3.notas.obs') })),
        h('div.fn__cuerpo', null, h('label.visually-hidden', { for: 'fn-obs', text: T('esp3.obs.ph') }), nueva, h('div.fx-acc', null, agregarB), listaO))))];
  }

  /* Tableros que ya vio: clases hechas, tableros abiertos con su nombre y tableros de sus tareas */
  function vistosDe(uid, d) {
    const m = new Map();
    tablerosDe(uid).forEach(x => m.set(x.tablero, { tablero: x.tablero, titulo: x.titulo, t: x.t, completo: !!x.completo }));
    (d.hechas || []).forEach(c => { if (c.tablero && !m.has(c.tablero)) m.set(c.tablero, { tablero: c.tablero, t: c.inicio, completo: null }); });
    tareasDe(uid).forEach(x => { if (x.tablero && !m.has(x.tablero)) m.set(x.tablero, { tablero: x.tablero, t: x.fecha || x.creada, completo: null }); });
    return [...m.values()].sort((x, y) => (y.t || 0) - (x.t || 0));
  }
  /* El tablero que sigue: del idioma y el público del estudiante, uno que no haya visto. Si acierta 80 % o más
     en sus tareas sube de nivel; por debajo de 60 % se queda en su nivel para reforzar; si no, sigue en su nivel
     y, cuando ya vio todos, pasa al siguiente. */
  const NIV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  function sugerir(a, d, despues) {
    const uid = a.uid, r = resumen(uid), vistos = vistosDe(uid, d);
    /* si hay un tablero empezado y sin terminar, se sigue con ese antes de abrir uno nuevo (Arley, 20 dic. 2026).
       Con «despues», el que vendrá cuando termine ese (la ficha ya muestra el que está a medias). */
    const abierto = despues ? null : tablerosDe(uid).find(x => !x.completo && x.guardado && P.CAT[x.tablero]);
    if (abierto) return { tablero: abierto.tablero, continuar: true, porque: abierto.paso && abierto.de
      ? T('esp.fi.sugContinuar', { a: Math.min(abierto.paso, abierto.de), b: abierto.de }) : T('esp.fi.sugContinuar0') };
    const ya = new Set(vistos.map(v => v.tablero));
    const cat = P.CAT[(vistos[0] || {}).tablero] || {};
    const idioma = IDIOMAS.includes(a.idioma) ? a.idioma : (cat.idioma || 'es');
    const publico = cat.publico || 'adultos';
    let nivel = NIV.includes(a.nivel) ? a.nivel : (cat.nivel || 'A1');
    const libres = n => Object.entries(P.CAT).filter(([k, c]) => !ya.has(k) && c.idioma === idioma && c.nivel === n && (c.publico || 'adultos') === publico && !c.prueba).map(([k]) => k);
    const p = r.promedio, sig = NIV[NIV.indexOf(nivel) + 1];
    if (p != null && p >= 80 && r.entregadas >= 3 && sig && libres(sig).length) return { tablero: libres(sig)[0], porque: T('esp.fi.sugSubir', { p, nivel: sig }) };
    if (libres(nivel).length) return { tablero: libres(nivel)[0], porque: p != null && p < 60 ? T('esp.fi.sugReforzar', { p, nivel }) : T('esp.fi.sugSigue', { nivel }) };
    if (sig && libres(sig).length) return { tablero: libres(sig)[0], porque: T('esp.fi.sugSubir2', { nivel: sig }) };
    return { tablero: null, porque: T('esp.fi.sugNada') };
  }
  const hayComentario = x => !!(x.comentario && (x.comentario.escrito || x.comentario.oral || x.comentario.rubrica || x.comentario.consolida));
  /* Rúbrica sencilla (auditoría PED-08): tres criterios por destreza, 1 «todavía no» · 2 «casi» · 3 «logrado» */
  const RUB = (E && E.RUBRICA) || { e: ['claro', 'gram', 'voc'], o: ['fluidez', 'gram', 'pron'] };
  const rubLinea = (r, d) => r && r[d] ? h('p.rub__linea', null, RUB[d].filter(k => r[d][k]).map((k, i) =>
    h('span.rub__res', { 'data-n': r[d][k] }, (i ? ' · ' : '') + T('esp.rub.' + k) + ': ' + T('esp.rub.n' + r[d][k])))) : null;
  function rubricaCampo(d, id, previa, alCambiar) {
    return h('fieldset.rub', { 'data-rub': d },
      h('legend', { text: T('esp.rub.titulo') }),
      RUB[d].map(k => h('div.rub__fila', { role: 'radiogroup', 'aria-label': T('esp.rub.' + k) },
        h('span.rub__crit', { text: T('esp.rub.' + k) }),
        [1, 2, 3].map(n => h('label.rub__op', null,
          h('input', { type: 'radio', name: id + '-' + d + '-' + k, value: n, checked: previa && previa[d] && previa[d][k] === n ? '' : null, onchange: alCambiar }),
          h('span', { text: T('esp.rub.n' + n) }))))));
  }
  const leerRubrica = form => {
    const r = {};
    form.querySelectorAll('fieldset.rub').forEach(fs => !fs.closest('[hidden]') && fs.querySelectorAll('input:checked').forEach(i => {
      const d = fs.dataset.rub, k = i.name.split('-').pop(); (r[d] = r[d] || {})[k] = Number(i.value);
    }));
    return r;
  };
  function comentarioHecho(x) {
    const r = x.comentario.rubrica;
    return h('div.tk__hecho', { 'data-com-hecho': x.tarea },
      h('p.tk__h', null, ico('circle-check'), h('span', { text: T('esp.fi.comEnviado') })),
      x.comentario.escrito ? h('p', null, h('b', { text: T('esp.fi.comEscrito') + ': ' }), h('span', { text: x.comentario.escrito })) : null,
      rubLinea(r, 'e'),
      x.comentario.oral ? h('p', null, h('b', { text: T('esp.fi.comOral') + ': ' }), h('span', { text: x.comentario.oral })) : null,
      rubLinea(r, 'o'),
      x.comentario.consolida ? h('p.tk__valida', null, ico('circle-check'), h('span', { text: T('esp3.com.validado') })) : null);
  }
  const BORR = t => 'la-com:' + t;
  function formComentario(x, abierto) {
    const id = 'c-' + x.tarea;
    let b = {}; try { b = JSON.parse(localStorage.getItem(BORR(x.tarea)) || '{}') || {}; } catch (e) {}
    const esc = h('textarea', { id: id + '-e', rows: 3, maxlength: 1500, placeholder: T('esp.fi.comEscritoPh') });
    const ora = h('textarea', { id: id + '-o', rows: 3, maxlength: 1500, placeholder: T('esp.fi.comOralPh') });
    esc.value = b.e || ''; ora.value = b.o || '';
    if (!String(x.reto || '').trim()) esc.placeholder = T('esp3.com.generalPh');
    /* borrador: lo escrito (y la rúbrica marcada) no se pierde si la ficha se vuelve a pintar o se cierra la página */
    let form;
    const guardar = () => { try {
      const r = form ? leerRubrica(form) : (b.r || {});
      const v = !!(form && form.querySelector('input[id$="-v"]:checked'));
      if (esc.value || ora.value || Object.keys(r).length || v) localStorage.setItem(BORR(x.tarea), JSON.stringify({ e: esc.value, o: ora.value, r, v }));
      else localStorage.removeItem(BORR(x.tarea));
    } catch (e) {} };
    esc.addEventListener('input', guardar); ora.addEventListener('input', guardar);
    const btn = boton('btn--primary btn--sm', 'send', T('esp.fi.comGuardar'), { type: 'submit' });
    /* validación explícita y separada (AUD-02): solo esta casilla da el tema por Consolidado; la rúbrica sola no basta si está incompleta */
    const valida = h('input', { type: 'checkbox', id: id + '-v', checked: b.v ? '' : null });
    valida.addEventListener('change', () => guardar());
    const cajaValida = h('div.tk__validar', null, valida, h('label', { for: id + '-v' }, h('b', { text: T('esp3.com.validar') }), h('span.fx-meta', { text: ' ' + T('esp3.com.validarAyuda') })));
    /* solo se pide valorar lo que la entrega trae (Arley, 20-dic): la parte oral aparece cuando llega su audio,
       la rúbrica de escritura solo si hay texto; sin texto, el comentario es general */
    const conTexto = !!String(x.reto || '').trim();
    const oral = h('div.tk__oral', { hidden: '' },
      h('div.field', null, h('label', { for: id + '-o', text: T('esp.fi.comOral') }), ora),
      rubricaCampo('o', id, b.r, guardar));
    form = h('form.tk__com', { 'data-com': x.tarea, onsubmit: ev => { ev.preventDefault(); comentar(x, esc.value, oral.hidden ? '' : ora.value, btn, form, leerRubrica(form), valida.checked); } },
      h('div.field', null, h('label', { for: id + '-e', text: conTexto ? T('esp.fi.comEscrito') : T('esp3.com.general') }), esc),
      conTexto ? rubricaCampo('e', id, b.r, guardar) : null,
      oral,
      cajaValida,
      btn);
    form.mostrarOral = () => { oral.hidden = false; };
    const hayRub = b.r && Object.keys(b.r).length;
    return h('details.tk__plegar', { open: abierto || b.e || b.o || hayRub || b.v ? '' : null },
      h('summary.btn.btn--secondary.btn--sm', null, ico('send'), h('span', { text: T('esp.fi.comAbrir') })), form);
  }
  async function comentar(x, escrito, oral, btn, form, rubrica, consolida) {
    const hayRub = rubrica && Object.keys(rubrica).length;
    if (!escrito.trim() && !oral.trim() && !hayRub && !consolida) { avisar(T('esp.fi.comVacio'), false); return; }
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    const lento = setTimeout(() => avisar(T('esp3.nota.enCola'), true), navigator.onLine === false ? 0 : 6000);
    try {
      await E.comentarTarea(x.tarea, escrito, oral, rubrica, consolida === true);
      clearTimeout(lento);
      x.comentario = { escrito: escrito.trim(), oral: oral.trim(), rubrica: hayRub ? rubrica : null, consolida: consolida === true };
      try { localStorage.removeItem(BORR(x.tarea)); } catch (e) {}
      avisar(T('esp.fi.comGuardado'), true);
      const caja = form && (form.closest('.tk__plegar') || form);
      if (caja && caja.isConnected) caja.replaceWith(comentarioHecho(x));
    } catch (e) { clearTimeout(lento); fallo(e); } finally { btn.removeAttribute('aria-busy'); btn.disabled = false; }
  }
  async function dejarTarea(a, tablero, btn, otra) {
    if (!a) { avisar(T('esp.te.err.estudiante'), false); focoEn('#te-est'); return; }
    if (!tablero) { avisar(T('esp.ag.err.tablero'), false); focoEn('#te-tablero'); return; }
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    /* si el profe se va a otra parte mientras se guarda, al terminar no se lo devuelve a Tareas (la falla de CI del 21-dic:
       el cambio de dirección tardío pisaba la ficha que ya había abierto) */
    const hashAntes = location.hash;
    try {
      const r = await window.LA_TAREAS.crear(tablero, '', a.uid);
      copiar(r.url).then(() => avisar(T('esp.fi.tareaHecha', { nombre: a.nombre || '' }), true),
        () => avisar(T('esp.fi.tareaNoCopia', { url: r.url }), false));
      S.tareas = await E.tareasPorEstudiante().catch(() => S.tareas);
      /* la nueva queda en Pendientes, a la vista (una corrección pedida de nuevo, también) */
      tareasVista = 'pendientes'; tareaFoco = r.cod || null;
      if (otra && fichaDe) { if (ficha) construirFicha(alumno(fichaDe)); }
      else if (location.hash !== hashAntes) { /* ya está en otra vista: no se la cambiamos */ }
      else { if (actual !== 'tareas') location.hash = '#tareas'; else pintarTareas(false); }
    } catch (e) { fallo(e); } finally { btn.removeAttribute('aria-busy'); btn.disabled = false; }
  }
  function copiarEnlace() {
    if (!ficha || !ficha.enlace) return;
    const url = ficha.enlace.url;
    copiar(url).then(() => avisar(T('panel.copiado'), true), () => avisar(T('panel.copiarFallo', { url }), false));
  }
  async function cambiarEnlace(uid) {
    if (!await confirmar(T('esp.fi.enlaceCambiar.titulo'), T('esp.fi.enlaceCambiar.texto'), T('esp.fi.enlaceCambiar'))) return;
    try {
      const nuevo = await E.cambiarEnlace(uid);
      if (ficha && ficha.uid === uid) ficha.enlace = nuevo;
      S.lista = await E.alumnos();
      if (fichaDe === uid) { construirFicha(alumno(uid)); focoEn('[data-foco="fi-enlace-copiar"]'); }
      avisar(T('esp.fi.enlaceCambiado'), true);
    } catch (e) { fallo(e); }
  }
  async function quitar(a) {
    const nombre = a.nombre || '';
    if (!await confirmar(T('esp.al.quitar.titulo', { nombre }), T('esp.al.quitar.texto'), T('esp.al.quitar'))) return;
    try {
      await E.quitarAlumno(a.uid);
      S.lista = S.lista.filter(x => x.uid !== a.uid);
      S.medias = S.medias.filter(x => x.ficha !== a.uid);
      S.tareas = S.tareas.filter(x => x.uid !== a.uid);
      avisar(T('esp.al.quitado', { nombre }), true);
      if (fichaDe === a.uid) verFicha(null, true); else { pintarLista(false); focoEn('.sec-cab h2'); }
    } catch (e) { fallo(e); }
  }

  /* ---------- gráficos de avance (SVG; un solo tono) ---------- */
  const SVG = 'http://www.w3.org/2000/svg';
  function s(tag, attrs, ...hijos) {
    const e = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs || {})) if (v != null) e.setAttribute(k, String(v));
    hijos.flat(Infinity).forEach(c => c != null && e.append(typeof c === 'string' ? document.createTextNode(c) : c));
    return e;
  }
  let nGraf = 0;
  function tabla(cols, filas) {
    return h('details.gf__datos', { 'data-graf-tabla': '' },
      h('summary', { text: T('esp.av.datos') }),
      h('table', null,
        h('thead', null, h('tr', null, cols.map(c => h('th', { scope: 'col', text: c })))),
        h('tbody', null, filas.map(f => h('tr', null, f.map(c => h('td', { text: String(c) })))))));
  }
  function figura(clave, titulo, desc, ...cuerpo) {
    const id = 'gf-' + (++nGraf);
    return h('figure.gf', { 'data-graf': clave, 'aria-labelledby': id + '-t' },
      h('figcaption.gf__cab', null, h('span.gf__t', { id: id + '-t', text: titulo }), desc ? h('span.gf__d', { id: id + '-d', text: desc }) : null),
      ...cuerpo.map(c => typeof c === 'function' ? c(id) : c));
  }
  function graficoSerie(serie) {
    const W = 420, H = 170, L = 46, R = 14, A = 12, B = 30;
    const n = serie.length, x0 = serie[0].fecha, x1 = serie[n - 1].fecha;
    const X = f => n === 1 || x1 === x0 ? (L + W - R) / 2 : L + (W - L - R) * (f - x0) / (x1 - x0);
    const Y = p => A + (H - A - B) * (1 - p / 100);
    const desc = n === 1 ? T('esp.av.serieUna', { a: serie[0].pct }) : T('esp.av.serieDesc', { a: serie[0].pct, b: serie[n - 1].pct, n });
    return figura('serie', T('esp.av.serie'), desc, id => s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'gf__svg', role: 'img', 'aria-labelledby': id + '-t ' + id + '-d' },
      [0, 50, 100].map(p => [s('line', { x1: L, x2: W - R, y1: Y(p), y2: Y(p), class: 'gf__rejilla' }),
        s('text', { x: L - 8, y: Y(p) + 4, 'text-anchor': 'end', class: 'gf__eje' }, p + ' %')]),
      n > 1 ? s('polyline', { points: serie.map(d => X(d.fecha) + ',' + Y(d.pct)).join(' '), class: 'gf__linea' }) : null,
      serie.map(d => s('circle', { cx: X(d.fecha), cy: Y(d.pct), r: 5, class: 'gf__punto' },
        s('title', null, fecha(d.fecha) + ' · ' + tituloDe(d.tablero) + ': ' + d.pct + ' %'))),
      s('text', { x: X(x0), y: H - 8, 'text-anchor': n === 1 ? 'middle' : 'start', class: 'gf__eje' }, fecha(x0)),
      n > 1 ? s('text', { x: X(x1), y: H - 8, 'text-anchor': 'end', class: 'gf__eje' }, fecha(x1)) : null),
    tabla([T('esp.av.col.fecha'), T('esp.av.col.tablero'), T('esp.av.col.puntaje')], serie.map(d => [fecha(d.fecha), tituloDe(d.tablero), d.pct + ' %'])));
  }
  function graficoNiveles(porNivel) {
    return figura('niveles', T('esp.av.niveles'), null,
      h('ul.gf__niveles', null, Object.entries(porNivel).map(([nv, v]) => {
        const t = v.vistos.length + v.faltan.length, p = t ? Math.round(100 * v.vistos.length / t) : 0;
        return h('li.gf__nivel', null,
          h('div.gf__nivel-cab', null, h('b', { text: nv }), h('span', { text: t === 1 ? T('esp.av.nivelUno', { v: v.vistos.length }) : T('esp.av.nivelN', { v: v.vistos.length, t }) })),
          barra(p),
          h('ul.gf__chips', null, v.vistos.map(n => h('li', { lang: lenguaDe(n), text: tituloDe(n) }))),
          v.faltan.length ? h('details.gf__faltan', null, h('summary', { text: T('esp.av.faltan', { n: v.faltan.length }) }),
            h('ul.gf__chips.gf__chips--faltan', null, v.faltan.map(n => h('li', { lang: lenguaDe(n), text: tituloDe(n) })))) : null);
      })));
  }
  function graficoTipos(porTipo) {
    return figura('tipos', T('esp.av.tipos'), T('esp.av.tiposDesc'),
      h('ul.gf__barras', null, porTipo.map(x => {
        const p = Math.round(100 * x.a / x.b);
        return h('li.gf__barra', { 'data-tipo': x.tipo },
          h('span.gf__barra-t', { text: tipoNombre(x.tipo) }),
          barra(Math.max(p, 1), tono(p)),
          h('span.gf__barra-v', { text: x.a + '/' + x.b + ' · ' + p + ' %' }));
      })),
      tabla([T('esp.av.col.tipo'), T('esp.av.col.aciertos'), '%'], porTipo.map(x => [tipoNombre(x.tipo), x.a + '/' + x.b, Math.round(100 * x.a / x.b) + ' %'])));
  }
  function graficos(avc) {
    const c = h('section.fi__avance', { 'data-fi-avance': '', 'aria-labelledby': 'fi-av-t' },
      h('h3.fs__h', { id: 'fi-av-t' }, ico('chart-line'), h('span', { text: T('esp.av.titulo') })));
    if (!avc) return c;
    if (!avc.serie.length) c.append(h('p.fs__vacio', { text: T('esp.av.vacio') }));
    const fila = h('div.fi__graficos');
    if (avc.serie.length >= 3) fila.append(graficoSerie(avc.serie));
    if (avc.porTipo.length) fila.append(graficoTipos(avc.porTipo));
    if (Object.keys(avc.porNivel).length) fila.append(graficoNiveles(avc.porNivel));
    if (fila.children.length) c.append(fila);
    return c;
  }

  /* desde la ficha: abre la pestaña con el grupo de ese estudiante a la vista */
  let enfocar = null, tareaPre = null;
  function irAlGrupo(cont, sel) {
    if (!enfocar) return;
    const g = cont.querySelector(sel.replace('UID', CSS.escape(enfocar)));
    enfocar = null;
    if (!g) return;
    if (g.tagName === 'DETAILS') g.open = true;
    requestAnimationFrame(() => g.scrollIntoView({ block: 'start', behavior: 'auto' }));
  }

  /* ========== Inicio del profe (revisión del 20-dic-2026): lo inmediato, hecho con lo que ya existe ========== */
  const ini = $('[data-esp-inicio]');
  let nombreProfe = (() => { try { const p = JSON.parse(localStorage.getItem('la-perfil') || 'null') || {}; return p.nombre || p.nombreGoogle || ''; } catch (e) { return ''; } })();
  function saludo() {
    const hr = new Date().getHours(), k = hr < 12 ? 'esp2.ini.dias' : hr < 19 ? 'esp2.ini.tardes' : 'esp2.ini.noches';
    const n = String(nombreProfe || '').trim().split(/\s+/)[0];
    return n ? T(k + 'N', { nombre: n }) : T(k);
  }
  function pintarInicio(animar) {
    if (!S.listo || !ini) return;
    ini.textContent = '';
    ini.append(h('div.sec-cab', null, h('div', null, h('h2.esp__h', { tabindex: '-1', text: saludo() }), h('p.esp__lead', { text: T('esp2.ini.lead') }))));
    if (!S.lista.length) {
      /* sin estudiantes: nada de números en cero, solo cómo empezar */
      ini.append(h('section.fs.ini-vacio', { 'data-ini-vacio': '' },
        h('h3.ini-vacio__t', { text: T('esp2.ini.primera') }),
        h('p.fs__ayuda', { text: T('esp2.ini.primeraTexto') }),
        h('div.btn-row', null,
          h('a.btn.btn--primary.btn--sm', { href: '#estudiantes', onclick: () => { focoTrasLista = '#al-nuevo'; } }, ico('user-plus'), h('span', { text: T('esp2.ini.agregar') })),
          h('a.btn.btn--secondary.btn--sm', { href: 'tableros.html' }, ico('layout-grid'), h('span', { text: T('esp2.ini.explorar') })))));
      return;
    }
    const enCursoL = S.lista.map(a => ({ a, x: enCurso(a.uid) })).filter(y => y.x).sort((p, q) => (q.x.t || 0) - (p.x.t || 0));
    const porCorr = entregasPorCorregir();
    /* Segunda auditoría §2.1: el Inicio se ordena por el trabajo que viene. 1 Continuar una clase · 2 Buscar un estudiante
       (y abrir su último tablero desde ahí: escribir el nombre + un clic) · 3 Abrir un tablero · 4 Corregir.
       Los números generales quedan abajo, en segundo plano, y solo los que no están en cero. */
    const qIni = h('input', { id: 'ini-q', type: 'search', autocomplete: 'off', placeholder: T('esp3.ini.buscarPh') });
    const resIni = h('ul.ini-res', { 'data-ini-res': '', 'aria-live': 'polite' });
    const pintarRes = () => {
      resIni.textContent = '';
      const qq = E.norm(qIni.value || '').trim();
      if (!qq) return;
      const l = S.lista.filter(a => E.norm(a.nombre || '').includes(qq)).slice(0, 6);
      if (!l.length) { resIni.append(h('li.fs__vacio', { text: T('esp3.ini.sinRes') })); return; }
      l.forEach(a => {
        /* el tablero asignado manda (AUD6-04: el Inicio también se pone al día al asignar o cambiar) */
        const asig = asignadoDe(a.uid);
        const u = asig ? { tablero: asig.tablero } : enCurso(a.uid) || tablerosDe(a.uid)[0];
        resIni.append(h('li.ini-res__f', { 'data-ini-est': a.uid },
          avatar(a.nombre),
          h('a.ini-res__n', { href: '#e=' + encodeURIComponent(a.uid) }, h('span', { text: a.nombre || '—' }), a.nivel ? h('span.nv-tag', { 'data-nv': a.nivel, text: a.nivel }) : null),
          u ? h('a.btn.btn--primary.btn--sm', { href: u.tablero + '.html?con=' + encodeURIComponent(a.uid), 'data-ini-abrir': u.tablero,
            'aria-label': T('esp.med.continuar_aria', { tablero: tituloDe(u.tablero, u.titulo), nombre: a.nombre || '' }) }, ico('play'), h('span', { lang: lenguaDe(u.tablero), text: tituloDe(u.tablero, u.titulo) }))
            : h('a.btn.btn--secondary.btn--sm', { href: '#e=' + encodeURIComponent(a.uid) }, h('span', { text: T('esp3.ini.verFicha') }))));
      });
    };
    qIni.addEventListener('input', pintarRes);
    qIni.addEventListener('keydown', ev => { if (ev.key === 'Enter') { const b = resIni.querySelector('[data-ini-abrir], .ini-res__n'); if (b) { ev.preventDefault(); b.click(); } } });
    const buscar = h('section.ini-buscar', { 'data-fi-buscar': '', 'aria-labelledby': 'ini-q-l' },
      h('label.ini-buscar__l', { id: 'ini-q-l', for: 'ini-q' }, h('span', { text: T('esp3.ini.buscar') }), h('span.ini-buscar__n', { text: (S.lista.length === 1 ? T('esp3.al.cuenta1') : T('esp3.al.cuenta', { n: S.lista.length })) })),
      h('div.ini-buscar__fila', null,
        h('div.field.al-filtros__q', null, ico('search'), qIni),
        h('a.btn.btn--secondary.btn--sm.ini-buscar__tab', { href: 'tableros.html', 'data-ini-tableros': '' }, ico('layout-grid'), h('span', { text: T('esp3.ini.abrirTablero') }))),
      resIni);
    const cont = seccion('continuar', 'play', T('esp2.ini.continuar'),
      enCursoL.length ? h('ul.tbs', null, enCursoL.slice(0, 6).map(({ a, x }) => h('li.tb', { 'data-ini-curso': a.uid, 'data-nivel': nivelDe(x.tablero) || null },
        avatar(a.nombre),
        h('div.tb__que', null, h('span.tb__t', { text: a.nombre || '—' }),
          h('span.tb__meta', null, h('span', { lang: lenguaDe(x.tablero), text: tituloDe(x.tablero, x.titulo) }),
            h('span', { text: ' · ' + [nivelDe(x.tablero), x.paso && x.de ? T('esp2.act', { a: Math.min(x.paso, x.de), b: x.de }) : null].filter(Boolean).join(' · ') }))),
        h('div.tb__acc', null, h('a.btn.btn--primary.btn--sm', { href: x.tablero + '.html?con=' + encodeURIComponent(a.uid),
          'aria-label': T('esp.med.continuar_aria', { tablero: tituloDe(x.tablero, x.titulo), nombre: a.nombre || '' }) }, ico('play'), h('span', { text: T('esp.med.continuar') }))))))
        : h('p.fs__vacio', { text: T('esp2.ini.continuarVacio') }),
      enCursoL.length > 6 ? h('a.enlace-btn', { href: '#estudiantes', onclick: () => { filtro.ver = 'curso'; guardarFiltro(); } }, h('span', { text: T('esp2.verTodos', { n: enCursoL.length }) }), ico('chevron-right')) : null);
    /* Cuarta auditoría AUD4-01: una fila por estudiante (antes salía el mismo nombre una vez por entrega); «Corregir» abre
       la entrega que más espera y la línea dice cuántas tiene y de qué tableros. Los números van en las cabeceras. */
    const porEst = [];
    porCorr.forEach(y => { let g = porEst.find(z => z.a.uid === y.a.uid); if (!g) porEst.push(g = { a: y.a, l: [] }); g.l.push(y.x); });
    const pend = seccion('revisar', 'clipboard-check', T('esp2.ini.revisar'),
      h('ul.tks.tks--ini', null, porEst.slice(0, 6).map(({ a, l }) => h('li.tk', { 'data-ini-corregir': l[0].tarea, 'data-ini-n': String(l.length) },
        h('div.tk__cab', null,
          h('div.tk__que', null, h('span.tk__t', { text: a.nombre || '—' }),
            h('span.tk__meta', null, l.length === 1
              ? [h('span', { lang: lenguaDe(l[0].tablero), text: tituloDe(l[0].tablero) }), h('span', { text: ' · ' + T('esp.te.entregada', { fecha: fecha(l[0].fecha) }) + (l[0].reto ? ' · ' + T('esp2.conTexto') : '') })]
              : h('span', { text: T('esp3.ini.nEntregas', { n: l.length }) + ' · ' + l.map(x => tituloDe(x.tablero)).join(', ') }))),
          h('div.tk__pt', null, h('a.btn.btn--secondary.btn--sm', { href: '#t=' + encodeURIComponent(l[0].tarea) }, h('span', { text: T('esp2.corregir') }))))))),
      porEst.length > 6 ? h('a.enlace-btn', { href: '#tareas' }, h('span', { text: T('esp2.verTodos', { n: porCorr.length }) }), ico('chevron-right')) : null);
    const conN = (sec, n) => { if (sec && n) sec.querySelector('.fs__h').append(h('span.fx-n', { text: String(n) })); return sec; };
    conN(cont, enCursoL.length); conN(pend, porCorr.length);
    /* bloques vacíos fuera: si solo hay uno, ocupa todo el ancho; si no hay ninguno, una línea */
    const vis = [enCursoL.length ? cont : null, porCorr.length ? pend : null].filter(Boolean);
    const cols = vis.length ? h('div.fi__cols' + (vis.length === 1 ? '.fi__cols--1' : ''), null, ...vis.map(x => h('div.fi__col', null, x)))
      : h('p.fs__vacio.ini-nada', { 'data-ini-nada': '', text: T('esp3.ini.nada') });
    ini.append(buscar, cols);
    if (animar && cols.querySelectorAll) cascada(cols.querySelectorAll('.fs'));
  }
  let focoTrasLista = null;
  /* todas las entregas que esperan corrección, de la más antigua a la más reciente (la que más espera, primero) */
  const entregasPorCorregir = () => S.tareas.flatMap(g => g.tareas.filter(x => x.entregada && !hayComentario(x)).map(x => ({ a: alumno(g.uid) || { uid: g.uid, nombre: g.nombre }, x })))
    .sort((p, q) => (p.x.fecha || 0) - (q.x.fecha || 0));
  async function quitarMedia(uid, tablero, titulo, nombre) {
    if (!await confirmar(T('esp.med.quitar.titulo', { tablero: titulo, nombre }), T('esp.med.quitar.texto'), T('esp.med.quitar'))) return;
    try {
      await E.quitarAMedias(uid, tablero);
      S.medias = S.medias.filter(m => !(m.ficha === uid && m.tablero === tablero));
      avisar(T('esp.med.quitado'), true);
      if (fichaDe === uid) construirFicha(alumno(uid)); else pintarLista(false);
    } catch (e) { fallo(e); }
  }

  /* ========== Tareas (revisión del 20-dic-2026): Por corregir · Pendientes · Revisadas · Crear tarea.
     Una tarea, un registro y un solo formulario de corrección, que se abre desde aquí, el Inicio o la ficha. ========== */
  const te = $('[data-esp-tareas-est]');
  const TV = ['corregir', 'pendientes', 'revisadas', 'crear'];
  let tareasVista = 'corregir', tareaFoco = null;
  const tareaDeHash = () => { const m = /^#t=([A-Za-z0-9_-]{1,128})$/.exec(location.hash || ''); return m ? m[1] : null; };
  /* el bloque de corrección compartido: errores, texto, audio y el formulario (o lo ya enviado) */
  function bloqueCorreccion(x, a, abierto) {
    const li = tareaItem(x, true);
    li.dataset.corr = x.tarea;
    li.querySelector('.tk__que').prepend(h('a.tk__quien', { href: '#e=' + encodeURIComponent(a.uid), text: a.nombre || '—' }));
    const voz = h('div.tk__voz', { 'data-voz': x.tarea, hidden: '' }, h('span.tk__h', { text: T('esp.fi.audio') }));
    const corr = hayComentario(x) ? comentarioHecho(x) : formComentario(x, abierto);
    if (x.quien) E.audioDe(x.tarea, x.quien).then(src => { if (!src) return; voz.append(h('audio', { controls: '', preload: 'metadata', src })); voz.hidden = false;
      const f = corr.querySelector && corr.querySelector('form.tk__com'); if (f && f.mostrarOral) f.mostrarOral(); }).catch(() => {});
    li.append(voz);
    li.append(corr);
    if (hayComentario(x)) li.append(h('div.btn-row.tk__otra', null, boton('btn--ghost btn--sm', 'rotate-ccw', T('esp2.otraEntrega'), {
      onclick: ev => dejarTarea(a, x.tablero, ev.currentTarget, true) })));
    return li;
  }
  /* pinta una lista larga por tandas, con un botón que dice cuántas quedan (el foco pasa a la primera nueva) */
  const TANDA = 15;
  function tandas(ul, items, primera, pintar) {
    let hechos = 0;
    const mas = h('div.btn-row.te-mas');
    const seguir = n => {
      const fin = Math.min(items.length, hechos + n), nuevos = [];
      for (; hechos < fin; hechos++) { const li = pintar(items[hechos], hechos); nuevos.push(li); ul.append(li); }
      mas.textContent = '';
      const quedan = items.length - hechos;
      if (quedan > 0) mas.append(boton('btn--secondary btn--sm', 'chevron-down', T('esp3.te.mas', { n: Math.min(TANDA, quedan), r: quedan }), {
        onclick: () => { const antes = hechos; seguir(TANDA); const li = ul.children[antes]; const f = li && li.querySelector('a, button, summary'); if (f) f.focus(); } }));
      return nuevos;
    };
    ul.after(mas);
    return seguir(primera);
  }
  function pintarTareas(animar) {
    if (!S.listo || !te) return;
    const cod = tareaDeHash();
    if (cod) {
      const g = S.tareas.find(g => g.tareas.some(x => x.tarea === cod)), x = g && g.tareas.find(x => x.tarea === cod);
      if (x) { tareasVista = x.entregada ? (hayComentario(x) ? 'revisadas' : 'corregir') : 'pendientes'; tareaFoco = cod; }
    }
    if (tareaPre) tareasVista = 'crear';
    te.textContent = '';
    const porCorr = entregasPorCorregir();
    const pendientes = S.lista.map(a => ({ a, x: ultimaTarea(tareasDe(a.uid)) })).filter(y => y.x && !y.x.entregada).sort((p, q) => (q.x.creada || 0) - (p.x.creada || 0));
    const revisadas = S.tareas.flatMap(g => g.tareas.filter(hayComentario).map(x => ({ a: alumno(g.uid) || { uid: g.uid, nombre: g.nombre }, x })))
      .sort((p, q) => ((q.x.comentario.fecha || q.x.fecha) || 0) - ((p.x.comentario.fecha || p.x.fecha) || 0));
    const n = { corregir: porCorr.length, pendientes: pendientes.length, revisadas: revisadas.length, crear: null };
    const seg = h('div.seg.te-seg', { role: 'tablist', 'aria-label': T('esp.tab.tareas') }, TV.map(v =>
      h('button.seg__op', { type: 'button', role: 'tab', id: 'tv-' + v, 'aria-selected': String(tareasVista === v), 'aria-checked': String(tareasVista === v), tabIndex: tareasVista === v ? 0 : -1,
        onclick: () => { tareasVista = v; tareaFoco = null; if (tareaDeHash()) { try { history.replaceState(history.state, '', location.pathname + location.search + '#tareas'); } catch (e) {} } pintarTareas(false); focoEn('#tv-' + v); entrar(te.querySelector('.te-vista'), 0, 6); },
        onkeydown: ev => { const i = TV.indexOf(v), j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TV.length - 1 }[ev.key]; if (j == null) return; ev.preventDefault(); document.getElementById('tv-' + TV[(j + TV.length) % TV.length]).click(); } },
      v === 'crear' ? ico('plus') : null, h('span', { text: T('esp2.tv.' + v) }), n[v] != null ? h('span.seg__n', { text: String(n[v]) }) : null)));
    const vf = volverFicha && cod ? alumno(volverFicha.uid) : null;
    te.append(h('div.sec-cab', null, h('div', null,
      vf ? h('a.enlace-btn.te-volver', { href: '#e=' + encodeURIComponent(vf.uid), 'data-volver-ficha': vf.uid }, ico('chevron-left'), h('span', { text: T('esp3.volverA', { nombre: vf.nombre || '' }) })) : null,
      h('h2.esp__h', { text: T('esp.tab.tareas') })), seg));
    const vista = h('div.te-vista', { role: 'tabpanel', 'aria-labelledby': 'tv-' + tareasVista, 'data-tv': tareasVista });
    te.append(vista);
    if (tareasVista === 'crear') vista.append(formCrear());
    else if (tareasVista === 'corregir') {
      /* Quinta auditoría AUD5-02: con muchas entregas la lista va por tandas visibles (nunca se oculta nada sin decirlo:
         el número total está en la pestaña y el botón dice cuántas quedan). La entrega pedida por enlace siempre se muestra. */
      if (!porCorr.length) vista.append(vacio(S.tareas.some(g => g.tareas.length) ? T('esp2.tv.corregirVacio') : T('esp.te.ninguna')));
      else {
        const iFoco = tareaFoco ? porCorr.findIndex(y => y.x.tarea === tareaFoco) : -1;
        const ul = h('ul.tks.te-lista');
        vista.append(ul);
        tandas(ul, porCorr, Math.max(TANDA, iFoco + 1), ({ a, x }, i) => bloqueCorreccion(x, a, tareaFoco ? x.tarea === tareaFoco : i === 0));
      }
    } else if (tareasVista === 'pendientes') {
      vista.append(pendientes.length ? h('ul.tks.te-lista', null, pendientes.map(({ a, x }) => {
        const li = tareaItem(x); li.querySelector('.tk__que').prepend(h('a.tk__quien', { href: '#e=' + encodeURIComponent(a.uid), text: a.nombre || '—' })); li.dataset.corr = x.tarea; return li;
      })) : vacio(T('esp2.tv.pendientesVacio')));
    } else {
      if (!revisadas.length) vista.append(vacio(T('esp2.tv.revisadasVacio')));
      else {
        const iFoco = tareaFoco ? revisadas.findIndex(y => y.x.tarea === tareaFoco) : -1;
        const ul = h('ul.tks.te-lista');
        vista.append(ul);
        tandas(ul, revisadas, Math.max(TANDA, iFoco + 1), ({ a, x }) => bloqueCorreccion(x, a));
      }
    }
    if (animar) cascada(vista.querySelectorAll('.te-lista > li'));
    if (tareaFoco) {
      const el = vista.querySelector('[data-corr="' + CSS.escape(tareaFoco) + '"]');
      tareaFoco = null;
      if (el) requestAnimationFrame(() => { el.scrollIntoView({ block: 'start', behavior: 'auto' }); el.classList.add('tk--foco'); });
    }
  }

  /* el único formulario para dejar una tarea: estudiante + tablero con práctica */
  function formCrear() {
    const conPractica = new Set(Array.isArray(window.PRACTICA_INDICE) ? window.PRACTICA_INDICE : []);
    const opT = Object.entries(P.CAT).filter(([k]) => conPractica.has(k))
      .sort(([, x], [, y]) => String(x.nivel).localeCompare(String(y.nivel)) || String(x.titulo).localeCompare(String(y.titulo), 'es'));
    if (!S.lista.length) return vacio(T('esp.te.sinAlumnos'));
    const selE = h('select', { id: 'te-est' }, h('option', { value: '', text: T('esp.te.eligeEst') }), S.lista.map(a => h('option', { value: a.uid, text: a.nombre || '—' })));
    const selT = h('select', { id: 'te-tablero' });
    const btnT = boton('btn--primary btn--sm', 'clipboard-check', T('esp.fi.tareaCrear'), { type: 'submit' });
    /* solo los tableros del idioma que estudia, por nivel, y el que le toca ya elegido */
    const llenarT = pre => {
      const a = alumno(selE.value), antes = selT.value;
      const lista = opT.filter(([, c]) => !a || !a.idioma || c.idioma === a.idioma);
      selT.textContent = '';
      selT.append(h('option', { value: '', text: T('esp.te.eligeTab') }));
      NIVELES.forEach(nv => { const de = lista.filter(([, c]) => c.nivel === nv); if (de.length) selT.append(h('optgroup', { label: nv }, de.map(([k, c]) => h('option', { value: k, text: c.titulo })))); });
      let v = pre || antes;
      if (!pre && a) { const sug = sugerir(a, { hechas: [] }).tablero; if (sug && lista.some(([k]) => k === sug)) v = sug; }
      selT.value = lista.some(([k]) => k === v) ? v : '';
    };
    selE.addEventListener('change', () => llenarT(null));
    if (enfocar && alumno(enfocar)) selE.value = enfocar;
    const desdeFicha = !!tareaPre;
    llenarT(tareaPre); tareaPre = null; enfocar = null;
    const form = h('form.fs__form.te-nueva', { 'data-te-nueva': '', onsubmit: ev => { ev.preventDefault(); dejarTarea(alumno(selE.value), selT.value, btnT); } },
      h('div.field', null, h('label', { for: 'te-est', text: T('esp.te.estudiante') }), selE),
      h('div.field', null, h('label', { for: 'te-tablero', text: T('esp.fi.tareaTablero') }), selT), btnT);
    if (desdeFicha) requestAnimationFrame(() => { window.scrollTo({ top: 0, behavior: 'auto' }); btnT.focus({ preventScroll: true }); });
    return form;
  }

  /* ---------- arranque ---------- */
  document.addEventListener('la:idioma', () => {
    if (!S.listo) return;
    if (fichaDe && alumno(fichaDe) && ficha) construirFicha(alumno(fichaDe)); else if (!fichaDe) pintarLista(false);
    pintarInicio(false); pintarTareas(false);
    moverPista(false);
  });
  mostrar(deHash() || 'inicio');
  /* Ya dentro de la plataforma no se vuelve a ver «Comprobando tu acceso» (Arley 19-dic-2026): lo último que se
     cargó en este navegador se pinta al instante y se pone al día por detrás. «Salir» lo borra (auth.js). */
  const CACHE = 'la-panel';
  const yoGuardado = () => { try { return (JSON.parse(localStorage.getItem('la-perfil') || 'null') || {}).uid; } catch (e) { return null; } };
  const datos = () => JSON.stringify({ lista: S.lista, tareas: S.tareas, medias: S.medias, clases: S.clases, preps: S.preps });
  function leerCache() {
    try { const c = JSON.parse(localStorage.getItem(CACHE) || 'null'); return c && c.uid && c.uid === yoGuardado() ? c.S : null; } catch (e) { return null; }
  }
  function guardarCache(uid) { try { localStorage.setItem(CACHE, '{"uid":' + JSON.stringify(uid) + ',"S":' + datos() + '}'); } catch (e) {} }
  function pintarTodo(animar) {
    estado.hidden = true; estado.classList.add("con-datos"); caja.hidden = false;
    if (fichaDe && alumno(fichaDe)) { if (!ficha) fichaTab = fichaTabDeHash(); pintarFicha(false); } else { fichaDe = null; pintarLista(animar); }
    if (actual === 'inicio') pintarInicio(animar);
    if (actual === 'tareas') pintarTareas(animar);
    moverPista(false);
  }
  /* Poner al día sin recargar (19-dic-2026): al abrir una ficha, cambiar de pestaña o volver al navegador se leen
     los datos otra vez; si algo cambió (una entrega nueva, por ejemplo) se repinta lo que está a la vista.
     Una ficha en la que se está escribiendo un comentario no se repinta, para no perder lo escrito. */
  let yoUid = null, alDia = null;
  const escribiendoTareas = () => !!te && [...te.querySelectorAll('textarea')].some(t => t.value.trim() || t === document.activeElement);
  function ponerAlDia() {
    if (!S.listo || alDia) return alDia;
    /* con una ventana abierta no se repinta nada debajo: se espera a que se cierre */
    if (ventanaAbierta()) { trasVentana = ponerAlDia; return Promise.resolve(); }
    const antes = datos();
    alDia = cargarTodo().then(() => {
      if (datos() === antes) return;
      if (yoUid) guardarCache(yoUid);
      const escribiendo = [...caja.querySelectorAll('textarea')].some(t => t.value.trim() || t === document.activeElement);
      if (fichaDe) { if (ficha && ficha.uid === fichaDe && !escribiendo) pintarFicha(false); }
      else if (actual === 'estudiantes') pintarLista(false);
      if (actual === 'inicio') pintarInicio(false);
      if (actual === 'tareas' && !escribiendoTareas()) pintarTareas(false);
    }).catch(e => console.warn(e)).finally(() => { alDia = null; });
    return alDia;
  }
  const previo = leerCache();
  if (previo) { Object.assign(S, previo, { listo: true, prepsOk: !!previo.preps }); pintarTodo(false); }
  else if (yoGuardado()) { estado.removeAttribute('data-i18n'); estado.textContent = T('panel.cargandoEsp'); }
  P.listo.then(r => { const antes = previo ? datos() : null; return cargarTodo().then(() => {
    if (r && r.usuario) guardarCache(r.usuario.uid);
    /* con lo guardado ya en pantalla, solo se repinta si algo cambió (no se pierde lo que se está escribiendo) */
    if (!previo || datos() !== antes) pintarTodo(!previo);
    if (r && r.usuario) yoUid = r.usuario.uid;
    if (r && r.perfil && (r.perfil.nombre || r.perfil.nombreGoogle) && (r.perfil.nombre || r.perfil.nombreGoogle) !== nombreProfe) {
      nombreProfe = r.perfil.nombre || r.perfil.nombreGoogle; if (actual === 'inicio') pintarInicio(false); }
    /* al volver a esta pestaña del navegador, los datos se ponen al día sin parpadeo */
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') ponerAlDia(); });
  }); }).catch(e => { console.warn(e); if (previo) return; estado.classList.add('panel__estado--error'); estado.removeAttribute('data-i18n'); estado.textContent = T(navigator.onLine === false ? 'panel.sinConexion' : 'panel.errorCarga'); window.addEventListener('online', () => location.reload(), { once: true }); });
})();
