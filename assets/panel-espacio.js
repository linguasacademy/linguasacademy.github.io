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
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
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
    const [lista, tareas, medias, clases] = await Promise.all([
      E.alumnos(),
      E.tareasPorEstudiante().catch(e => { console.warn(e); return []; }),
      E.aMedias().catch(e => { console.warn(e); return []; }),
      E.clases().catch(e => { console.warn(e); return []; })]);
    Object.assign(S, { lista, tareas, medias, clases, listo: true });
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
  function pintarLista(animar) {
    caja.textContent = '';
    const campo = h('input', { id: 'al-nuevo', type: 'text', autocomplete: 'off', maxlength: 80, placeholder: T('esp.al.nuevoPh'), enterkeyhint: 'done' });
    const btn = boton('btn--secondary btn--sm', 'user-plus', T('esp.al.agregar'), { type: 'submit' });
    const form = h('form.al-nuevo', { onsubmit: ev => { ev.preventDefault(); agregar(campo, btn); } },
      h('label.visually-hidden', { for: 'al-nuevo', text: T('esp.al.nuevo') }), campo, btn);
    caja.append(h('div.sec-cab', null,
      h('div', null,
        h('h2.esp__h', { tabindex: '-1' }, T('esp.tab.estudiantes'), ' ', h('span.cuenta' + (S.lista.length ? '.cuenta--hay' : ''), { text: String(S.lista.length) }))),
      form));
    if (!S.lista.length) { caja.append(h('div', { 'data-al-vacio': '' }, vacio(T('esp.al.vacioNuevo')))); return; }
    /* buscador y filtros: se conservan al volver de una ficha */
    const q = h('input', { id: 'al-q', type: 'search', autocomplete: 'off', placeholder: T('esp2.f.buscar'), value: filtro.q });
    const opciones = (campoF, lista, todos) => {
      const id = 'al-f-' + campoF;
      const sel = h('select', { id }, h('option', { value: '', text: todos }), lista.map(([v, t]) => h('option', { value: v, text: t })));
      sel.value = filtro[campoF] || '';
      sel.addEventListener('change', () => { filtro[campoF] = sel.value; guardarFiltro(); pintarTarjetas(); });
      return h('div.field.campo-mini', null, h('label.visually-hidden', { for: id, text: T(campoF === 'idioma' ? 'esp.al.idioma' : 'esp.al.nivel') }), sel);
    };
    const seg = h('div.seg', { role: 'radiogroup', 'aria-label': T('esp.av.filtro') }, VER.map(([v, k]) =>
      h('button.seg__op', { type: 'button', role: 'radio', 'aria-checked': String(filtro.ver === v), 'data-ver': v,
        onclick: ev => { filtro.ver = v; guardarFiltro(); seg.querySelectorAll('.seg__op').forEach(b => b.setAttribute('aria-checked', String(b === ev.currentTarget))); pintarTarjetas(); } },
      h('span', { text: T(k) }), h('span.seg__n', { 'data-n': v }))));
    q.addEventListener('input', () => { filtro.q = q.value; guardarFiltro(); pintarTarjetas(); });
    caja.append(h('div.al-filtros', { role: 'search' },
      h('div.field.al-filtros__q', null, h('label.visually-hidden', { for: 'al-q', text: T('esp2.f.buscar') }), ico('search'), q),
      opciones('idioma', IDIOMAS.filter(l => S.lista.some(a => a.idioma === l)).map(l => [l, may(T('cat.idioma.' + l))]), T('esp2.f.idiomas')),
      opciones('nivel', NIVELES.filter(n => S.lista.some(a => a.nivel === n)).map(n => [n, n]), T('esp2.f.niveles')),
      seg));
    const ul = h('ul.al', { 'aria-label': T('esp.tab.estudiantes') });
    const nada = h('div', { hidden: '' }, vacio(T('esp2.f.nada')));
    caja.append(ul, nada);
    function pintarTarjetas() {
      const base = S.lista.filter(a => { const v = filtro.ver; filtro.ver = ''; const ok = pasaFiltro(a); filtro.ver = v; return ok; });
      seg.querySelectorAll('[data-n]').forEach(n => {
        const v = n.dataset.n, guard = filtro.ver; filtro.ver = v;
        n.textContent = String(base.filter(pasaFiltro).length); filtro.ver = guard;
      });
      const orden = S.lista.filter(pasaFiltro).map((a, i) => [a, i])
        .sort(([x, i], [y, j]) => (porCorregir(y.uid) > 0) - (porCorregir(x.uid) > 0) || ultimaActividad(y.uid) - ultimaActividad(x.uid) || i - j).map(([a]) => a);
      ul.textContent = '';
      ul.append(...orden.map(tarjeta));
      ul.hidden = !orden.length; nada.hidden = !!orden.length;
      return ul;
    }
    pintarTarjetas();
    if (animar) cascada(ul.children);
  }
  /* Tarjeta: nombre, idioma y nivel, último tablero, estado de lo último y «Continuar» si tiene uno a medias */
  function tarjeta(a) {
    const curso = enCurso(a.uid), ult = tablerosDe(a.uid)[0], tb = curso || ult;
    const pc = porCorregir(a.uid), se = sinEntregar(a.uid);
    const estado = pc ? chip(T('esp.al.porCorregir', { n: pc }), 'corregir', 'clipboard-check')
      : se ? chip(T('esp2.al.tareaPendiente'), 'falta', 'circle-dashed')
      : tareasDe(a.uid).length ? chip(T('esp2.al.alDia'), 'ok', 'circle-check') : null;
    const ultimo = tb ? h('span.al__datos', null, h('span', { lang: lenguaDe(tb.tablero), text: tituloDe(tb.tablero, tb.titulo) }),
      h('span.muted', { text: ' · ' + (tb.completo ? T('esp.av.completo') : tb.paso && tb.de ? T('esp2.act', { a: Math.min(tb.paso, tb.de), b: tb.de }) : T('esp.av.sinCompletar')) }))
      : h('span.al__datos.muted', { text: T('esp2.al.sinTableros') });
    return h('li.al__item', { 'data-alumno': a.uid },
      h('button.al__card', { type: 'button', 'aria-label': T('esp.fi.ver_aria', { nombre: a.nombre || '' }), 'data-foco': 'ficha-' + a.uid,
        onclick: () => verFicha(a.uid, true) },
      avatar(a.nombre),
      h('span.al__txt', null,
        h('span.al__nombre', { text: a.nombre || '—' }),
        h('span.al__meta', null, metaNodo(a), estado),
        ultimo),
      h('span.al__chev', { 'aria-hidden': 'true' }, ico('chevron-right'))),
      curso ? h('a.btn.btn--primary.btn--sm.al__seguir', { href: curso.tablero + '.html?con=' + encodeURIComponent(a.uid),
        'aria-label': T('esp.med.continuar_aria', { tablero: tituloDe(curso.tablero, curso.titulo), nombre: a.nombre || '' }) },
        ico('play'), h('span', { text: T('esp.med.continuar') })) : null);
  }
  async function agregar(campo, btn) {
    const nombre = campo.value.replace(/\s+/g, ' ').trim();
    if (!nombre) { campo.focus(); avisar(T('esp.al.escribeNombre'), false); return; }
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    try {
      const r = await E.crearAlumno(nombre);
      S.lista = await E.alumnos();
      campo.value = '';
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
      entrar(caja, -18, 0);
      focoEn('[data-foco="ficha-' + CSS.escape(de || '') + '"]');
    });
  }
  async function pintarFicha(animar) {
    const uid = fichaDe;
    const a = alumno(uid);
    if (!a) { fichaDe = null; pintarLista(false); return; }
    if (animar) await salir(caja);
    if (!ficha || ficha.uid !== uid) {
      caja.textContent = '';
      caja.append(h('div.cargando', { role: 'status' }, h('span.giro', { 'aria-hidden': 'true' }), h('span', { text: T('panel.cargando') })));
      try {
        const [datos, nota, avc, enlace] = await Promise.all([E.ficha(uid), E.nota(uid), E.avance(uid),
          registrado(a) ? Promise.resolve(null) : E.enlaceDe(uid).catch(() => null)]);
        ficha = { uid, datos, nota, av: avc, enlace };
      } catch (e) { return fallo(e); }
      if (fichaDe !== uid) return;
    }
    construirFicha(a);
    if (animar) { entrar(caja, 18, 0); window.scrollTo({ top: 0, behavior: quieto.matches ? 'auto' : 'smooth' }); }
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

  function construirFicha(a) {
    const uid = a.uid, d = ficha.datos;
    if (!FT.includes(fichaTab)) fichaTab = 'resumen';

    /* ruta: Estudiantes › Veronika › Resumen */
    const ruta = h('nav.ruta', { 'aria-label': T('esp2.ruta') },
      h('ol', null,
        h('li', null, h('a', { href: '#estudiantes', 'data-fi-volver': '', onclick: ev => { ev.preventDefault(); verFicha(null, true); } }, ico('arrow-left'), h('span', { text: T('esp.tab.estudiantes') }))),
        h('li', null, h('span', { text: a.nombre || '—' })),
        h('li', { 'aria-current': 'page' }, h('span', { text: T('esp2.ft.' + fichaTab) }))));

    const cab = h('header.fi__cab', null,
      avatar(a.nombre, true),
      h('div.fi__quien', null,
        h('h2.esp__h', { tabindex: '-1', text: a.nombre || '—' }),
        h('p.fi__meta', null,
          metaNodo(a),
          registrado(a) ? chip(a.cuentaNombre ? T('esp.fi.enlaceUnido', { nombre: a.cuentaNombre }) : T('esp.al.registrado'), 'ok', 'circle-check') : chip(T('esp.al.sinRegistro'), null))),
      h('div.fi__ajustes', null,
        selector(a, 'idioma', IDIOMAS.map(l => [l, may(T('cat.idioma.' + l))]), T('esp.al.idioma')),
        selector(a, 'nivel', NIVELES.map(n => [n, n]), T('esp.al.nivel'))));

    /* pestañas internas */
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
    caja.append(h('div.fi', { 'data-ficha': uid, 'data-ftab': fichaTab }, ruta, cab, tabsF, cuerpo,
      h('div.fi__pie', null,
        /* DOC-07: informe de avance imprimible o en PDF (el navegador ofrece «Guardar como PDF») */
        boton('btn--ghost btn--sm', 'printer', T('esp.fi.imprimir'), { 'data-fi-imprimir': '', onclick: () => window.print() }),
        boton('btn--ghost btn--sm btn--peligro-t', 'user-minus', T('esp.al.quitar'),
          { 'aria-label': T('esp.al.quitar_aria', { nombre: a.nombre || '' }), onclick: () => quitar(a) }))));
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

  /* Resumen: última clase, lo que sigue, lo pendiente y lo que hay que retomar. Dos columnas en computador. */
  function resumenFicha(a, d) {
    const uid = a.uid;
    const ult = tablerosDe(uid)[0], curso = enCurso(uid);
    const clase = curso || ult;
    const ultima = seccion('ultima', 'play', T('esp2.ultima'),
      clase ? h('div.tb', { 'data-nivel': nivelDe(clase.tablero) || null },
        h('span.tb__niv', { text: nivelDe(clase.tablero) || '·', 'data-nv': nivelDe(clase.tablero) || null, 'aria-hidden': 'true' }),
        h('div.tb__que', null, tituloTablero(clase.tablero, clase.titulo, { class: 'tb__t' }),
          h('span.tb__meta', { text: [clase.completo ? T('esp.av.completo') : clase.paso && clase.de ? T('esp2.act', { a: Math.min(clase.paso, clase.de), b: clase.de }) : null,
            clase.t ? fecha(clase.t) : null].filter(Boolean).join(' · ') }),
          clase.paso && clase.de ? barra(pct(Math.min(clase.paso, clase.de), clase.de), clase.completo ? 'alto' : 'medio') : null),
        h('div.tb__acc', null, h('a.btn.btn--' + (clase.completo ? 'secondary' : 'primary') + '.btn--sm', { href: clase.tablero + '.html?con=' + encodeURIComponent(uid) },
          ico('play'), h('span', { text: clase.completo ? T('esp.av.repasar') : T('esp2.continuarClase') }))))
        : h('p.fs__vacio', { text: T('esp.fi.dadosVacio') }));

    const sug = curso ? sugerir(a, d, true) : sugerir(a, d);
    const prox = seccion('proxima', 'layout-grid', T('esp2.proxima'),
      sug.tablero ? h('div.tb.tb--sug', { 'data-sugerido': sug.tablero, 'data-nivel': nivelDe(sug.tablero) || null },
        h('span.tb__niv', { text: nivelDe(sug.tablero) || '·', 'data-nv': nivelDe(sug.tablero) || null, 'aria-hidden': 'true' }),
        h('div.tb__que', null, tituloTablero(sug.tablero, null, { class: 'tb__t' }), h('span.tb__meta', { text: sug.porque }),
          /* objetivo del tablero, solo para el profe (Arley, 20-dic-2026) */
          P.CAT[sug.tablero] && P.CAT[sug.tablero].objetivo ? h('details.tb__prep', null, h('summary', { text: T('esp2.preparar') }),
            h('p.tb__meta', { 'data-objetivo': '', text: T('cat.prep.objetivo') + ': ' + P.CAT[sug.tablero].objetivo })) : null),
        h('div.tb__acc', null,
          h('a.btn.btn--secondary.btn--sm', { href: 'tableros.html#t-' + sug.tablero }, h('span', { text: T('esp2.verTablero') })),
          (window.PRACTICA_INDICE || []).includes(sug.tablero) ? h('a.btn.btn--ghost.btn--sm', { href: '#tareas', 'data-sug-tarea': '',
            onclick: () => { enfocar = uid; tareaPre = sug.tablero; tareasVista = 'crear'; } }, ico('clipboard-check'), h('span', { text: T('esp.fi.sugTarea') })) : null))
        : h('p.fs__ayuda', { text: sug.porque }));

    /* pendientes: TODAS las entregas sin corregir y la última tarea sin entregar */
    const pend = tareasVisibles(tareasDe(uid)).filter(x => !x.entregada || !hayComentario(x));
    const pendientes = seccion('pendientes', 'clipboard-check', T('esp2.pendientes'),
      pend.length ? h('ul.tks', null, pend.map(x => pendienteItem(x, a))) : h('p.fs__vacio', { text: T('esp2.pendientesVacio') }));

    /* la última corrección enviada, para tenerla presente en clase */
    const ultCor = tareasDe(uid).filter(hayComentario).sort((x, y) => (y.comentario.fecha || y.fecha || 0) - (x.comentario.fecha || x.fecha || 0))[0];
    const retro = ultCor ? seccion('retro', 'message-square', T('esp2.retro'), h('p.tk__meta', null, tituloTablero(ultCor.tablero)), comentarioHecho(ultCor)) : null;

    const errs = erroresDe(uid);
    const retomar = seccion('retomar', 'rotate-ccw', T('esp.fi.retomar'),
      errs.length ? listaErrores(errs, 4) : h('p.fs__vacio', { text: T('esp.fi.retomarVacio') }),
      errs.length > 4 ? h('button.enlace-btn', { type: 'button', onclick: () => irTabFicha('progreso', true) }, h('span', { text: T('esp2.verTodos', { n: errs.length }) }), ico('chevron-right')) : null);

    /* enlace personal: solo si aún no se registra */
    const enlace = registrado(a) ? null : h('section.fs.fs--enlace', { 'data-fi-enlace': '', 'data-codigo': ficha.enlace ? ficha.enlace.codigo : '' },
      h('h3.fs__h', null, ico('link'), h('span', { text: T('esp.fi.enlace') })),
      h('p.fs__ayuda', { 'data-fi-registro': '', text: T('esp.fi.enlaceTexto') }),
      h('div.btn-row', null,
        boton('btn--secondary btn--sm', 'copy', T('esp.fi.enlaceCopiar'), { 'data-foco': 'fi-enlace-copiar', disabled: ficha.enlace ? null : '', onclick: () => copiarEnlace() }),
        boton('btn--ghost btn--sm', 'refresh-cw', T('esp.fi.enlaceCambiar'), { onclick: () => cambiarEnlace(uid) })));

    /* nota privada: un vistazo, se edita en «Notas» */
    const nota = String(ficha.nota || '').trim();
    const apunte = nota ? seccion('apunte', 'sticky-note', T('esp2.ft.notas'), h('p.fi__nota-corta', { text: nota.length > 220 ? nota.slice(0, 220) + '…' : nota }),
      h('button.enlace-btn', { type: 'button', onclick: () => irTabFicha('notas', true) }, h('span', { text: T('esp2.notaEditar') }), ico('chevron-right'))) : null;

    return [h('div.fi__cols.fi__cols--65', null,
      h('div.fi__col', null, ultima, pendientes, retomar, retro),
      h('div.fi__col', null, prox, enlace, apunte))];
  }

  /* Historial: tableros hechos e incompletos con fechas, y todas sus tareas (también las ya corregidas) */
  function historialFicha(a, d) {
    const uid = a.uid, tbs = tablerosDe(uid);
    const vistos = vistosDe(uid, d).filter(v => !tbs.some(x => x.tablero === v.tablero));
    const tableros = seccion('tableros', 'layout-grid', T('esp2.hTableros'),
      tbs.length || vistos.length ? h('ul.tbs', null, tbs.map(x => tableroItem(uid, x)),
        vistos.map(v => h('li.tb', { 'data-nivel': nivelDe(v.tablero) || null },
          h('span.tb__niv', { text: nivelDe(v.tablero) || '·', 'data-nv': nivelDe(v.tablero) || null, 'aria-hidden': 'true' }),
          h('div.tb__que', null, tituloTablero(v.tablero, v.titulo, { class: 'tb__t' }), h('span.tb__meta', { text: v.t ? fecha(v.t) : '' })))))
        : h('p.fs__vacio', { text: T('esp.fi.dadosVacio') }));
    const ts = tareasDe(uid).slice().sort((x, y) => (y.fecha || y.creada || 0) - (x.fecha || x.creada || 0));
    const tareas = seccion('htareas', 'clipboard-check', T('esp2.hTareas'),
      ts.length ? h('ul.tks', null, ts.map(x => {
        const li = tareaItem(x);
        if (x.entregada) li.querySelector('.tk__pt').append(h('a.btn.btn--ghost.btn--sm', { href: '#t=' + encodeURIComponent(x.tarea) }, h('span', { text: hayComentario(x) ? T('esp2.verCorreccion') : T('esp2.corregir') })));
        return li;
      })) : h('p.fs__vacio', { text: T('esp.fi.sinEntregas') }));
    return [h('div.fi__cols', null, h('div.fi__col', null, tableros), h('div.fi__col', null, tareas))];
  }

  /* Progreso: números, gráficos y todos los errores para retomar */
  function progresoFicha(a, d) {
    const uid = a.uid, r = resumen(uid), errs = erroresDe(uid);
    const stat = (v, l) => h('div.stat', null, h('b', { text: v }), h('span', { text: l }));
    const stats = h('div.stats', null,
      stat(r.promedio != null ? r.promedio + ' %' : '—', T('esp.fi.statPromedio')),
      stat(r.entregadas + '/' + r.tareas, T('esp.fi.statTareas')),
      stat(r.completos + '/' + r.tableros, T('esp.fi.statTableros')),
      stat(String(errs.length), T('esp.fi.statErrores')));
    const retomar = seccion('retomar', 'rotate-ccw', T('esp.fi.retomar'),
      errs.length ? h('p.fs__ayuda', { text: T('esp2.err.ayuda') }) : null,
      errs.length ? listaErrores(errs, 40) : h('p.fs__vacio', { text: T('esp.fi.retomarVacio') }));
    /* paso 7 de la revisión: cada tema en su etapa, por evidencia (progreso.js), en vez del umbral del 80 % */
    const PG = window.LA_PROGRESO, temas = vistosDe(uid, d || {}).map(v => v.tablero);
    const est = PG && PG.estados ? PG.estados(temas, tareasDe(uid), null) : {};
    const etapas = seccion('etapas', 'layers', T('esp2.temas'),
      temas.length ? h('ul.etapas', null, temas.map(n => h('li.etapas__i', null,
        h('span.etapas__t', null, h('span', { text: tituloDe(n) + ' ' }), P.CAT[n] ? h('span.nv-tag', { 'data-nv': P.CAT[n].nivel, text: P.CAT[n].nivel }) : null),
        h('span.etapa', { 'data-e': est[n], text: T('esp2.est.' + est[n]) })))) : h('p.fs__vacio', { text: T('esp2.est.vacio') }),
      temas.length ? h('details.etapas__ayuda', null, h('summary', { text: T('esp2.est.que') }), h('p.fs__ayuda', { text: T('esp2.est.ayuda') })) : null);
    return [stats, h('div.fi__cols', null, h('div.fi__col', null, etapas, graficos(ficha.av)), h('div.fi__col', null, retomar))];
  }

  /* Notas: apuntes privados del profe, con guardado automático */
  function notasFicha(a) {
    const id = 'fi-nota';
    const ta = h('textarea', { id, rows: 10, maxlength: 5000, placeholder: T('esp.fi.notaPh') });
    ta.value = ficha.nota || '';
    const est = h('span.guardado', { role: 'status', 'aria-live': 'polite' });
    let tmr = null, ultimo = ta.value;
    const guardar = async () => {
      tmr = null; const v = ta.value; if (v === ultimo) return;
      est.textContent = T('esp2.nota.guardando'); est.dataset.e = 'va';
      try { await E.guardarNota(a.uid, v); ultimo = v; ficha.nota = v; est.textContent = T('esp2.nota.guardada'); est.dataset.e = 'ok'; }
      catch (e) { console.warn(e); est.textContent = T('esp2.nota.error'); est.dataset.e = 'mal'; }
    };
    ta.addEventListener('input', () => { clearTimeout(tmr); est.textContent = ''; tmr = setTimeout(guardar, 900); });
    ta.addEventListener('blur', () => { if (tmr) { clearTimeout(tmr); guardar(); } });
    return [h('section.fs.fs__nota', { 'data-fi-nota': '' },
      h('div.fs__fila', null, h('label.fs__h', { for: id }, ico('sticky-note'), h('span', { text: T('esp2.nota.titulo') })), est),
      h('p.fs__ayuda', { text: T('esp2.nota.ayuda') }), ta)];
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
  const hayComentario = x => !!(x.comentario && (x.comentario.escrito || x.comentario.oral || x.comentario.rubrica));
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
    form.querySelectorAll('fieldset.rub').forEach(fs => fs.querySelectorAll('input:checked').forEach(i => {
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
      rubLinea(r, 'o'));
  }
  const BORR = t => 'la-com:' + t;
  function formComentario(x, abierto) {
    const id = 'c-' + x.tarea;
    let b = {}; try { b = JSON.parse(localStorage.getItem(BORR(x.tarea)) || '{}') || {}; } catch (e) {}
    const esc = h('textarea', { id: id + '-e', rows: 3, maxlength: 1500, placeholder: T('esp.fi.comEscritoPh') });
    const ora = h('textarea', { id: id + '-o', rows: 3, maxlength: 1500, placeholder: T('esp.fi.comOralPh') });
    esc.value = b.e || ''; ora.value = b.o || '';
    /* borrador: lo escrito (y la rúbrica marcada) no se pierde si la ficha se vuelve a pintar o se cierra la página */
    let form;
    const guardar = () => { try {
      const r = form ? leerRubrica(form) : (b.r || {});
      if (esc.value || ora.value || Object.keys(r).length) localStorage.setItem(BORR(x.tarea), JSON.stringify({ e: esc.value, o: ora.value, r }));
      else localStorage.removeItem(BORR(x.tarea));
    } catch (e) {} };
    esc.addEventListener('input', guardar); ora.addEventListener('input', guardar);
    const btn = boton('btn--primary btn--sm', 'send', T('esp.fi.comGuardar'), { type: 'submit' });
    form = h('form.tk__com', { 'data-com': x.tarea, onsubmit: ev => { ev.preventDefault(); comentar(x, esc.value, ora.value, btn, form, leerRubrica(form)); } },
      h('div.field', null, h('label', { for: id + '-e', text: T('esp.fi.comEscrito') }), esc),
      rubricaCampo('e', id, b.r, guardar),
      h('div.field', null, h('label', { for: id + '-o', text: T('esp.fi.comOral') }), ora),
      rubricaCampo('o', id, b.r, guardar),
      btn);
    const hayRub = b.r && Object.keys(b.r).length;
    return h('details.tk__plegar', { open: abierto || b.e || b.o || hayRub ? '' : null },
      h('summary.btn.btn--secondary.btn--sm', null, ico('send'), h('span', { text: T('esp.fi.comAbrir') })), form);
  }
  async function comentar(x, escrito, oral, btn, form, rubrica) {
    const hayRub = rubrica && Object.keys(rubrica).length;
    if (!escrito.trim() && !oral.trim() && !hayRub) { avisar(T('esp.fi.comVacio'), false); return; }
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    try {
      await E.comentarTarea(x.tarea, escrito, oral, rubrica);
      x.comentario = { escrito: escrito.trim(), oral: oral.trim(), rubrica: hayRub ? rubrica : null };
      try { localStorage.removeItem(BORR(x.tarea)); } catch (e) {}
      avisar(T('esp.fi.comGuardado'), true);
      const caja = form && (form.closest('.tk__plegar') || form);
      if (caja && caja.isConnected) caja.replaceWith(comentarioHecho(x));
    } catch (e) { fallo(e); } finally { btn.removeAttribute('aria-busy'); btn.disabled = false; }
  }
  async function dejarTarea(a, tablero, btn, otra) {
    if (!a) { avisar(T('esp.te.err.estudiante'), false); focoEn('#te-est'); return; }
    if (!tablero) { avisar(T('esp.ag.err.tablero'), false); focoEn('#te-tablero'); return; }
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    try {
      const r = await window.LA_TAREAS.crear(tablero, '', a.uid);
      copiar(r.url).then(() => avisar(T('esp.fi.tareaHecha', { nombre: a.nombre || '' }), true),
        () => avisar(T('esp.fi.tareaNoCopia', { url: r.url }), false));
      S.tareas = await E.tareasPorEstudiante().catch(() => S.tareas);
      /* la nueva queda en Pendientes, a la vista (una corrección pedida de nuevo, también) */
      tareasVista = 'pendientes'; tareaFoco = r.cod || null;
      if (otra && fichaDe) { if (ficha) construirFicha(alumno(fichaDe)); }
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
      ficha.enlace = await E.cambiarEnlace(uid);
      S.lista = await E.alumnos();
      construirFicha(alumno(uid)); focoEn('[data-foco="fi-enlace-copiar"]');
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
    const num = (v, l, href) => h('a.stat.stat--ir', { href }, h('b', { text: String(v) }), h('span', { text: l }), ico('chevron-right'));
    ini.append(h('div.stats.stats--3', null,
      num(S.lista.length, T('esp2.ini.activos'), '#estudiantes'),
      num(porCorr.length, T('esp2.ini.porCorregir'), '#tareas'),
      num(enCursoL.length, T('esp2.ini.enCurso'), '#estudiantes'),
    ));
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
    const pend = seccion('revisar', 'clipboard-check', T('esp2.ini.revisar'),
      porCorr.length ? h('ul.tks', null, porCorr.slice(0, 6).map(({ a, x }) => h('li.tk', { 'data-ini-corregir': x.tarea },
        h('div.tk__cab', null,
          h('div.tk__que', null, h('span.tk__t', { text: a.nombre || '—' }),
            h('span.tk__meta', null, h('span', { lang: lenguaDe(x.tablero), text: tituloDe(x.tablero) }), h('span', { text: ' · ' + T('esp.te.entregada', { fecha: fecha(x.fecha) }) + (x.reto ? ' · ' + T('esp2.conTexto') : '') }))),
          h('div.tk__pt', null, h('a.btn.btn--secondary.btn--sm', { href: '#t=' + encodeURIComponent(x.tarea) }, h('span', { text: T('esp2.corregir') })))))))
        : h('p.fs__vacio', { text: T('esp2.ini.revisarVacio') }),
      porCorr.length > 6 ? h('a.enlace-btn', { href: '#tareas' }, h('span', { text: T('esp2.verTodos', { n: porCorr.length }) }), ico('chevron-right')) : null);
    const cols = h('div.fi__cols', null, h('div.fi__col', null, cont), h('div.fi__col', null, pend));
    ini.append(cols);
    if (animar) cascada(cols.querySelectorAll('.fs'));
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
  const TV = ['corregir', 'pendientes', 'revisadas', 'crear', 'audios'];
  let tareasVista = 'corregir', tareaFoco = null;
  const tareaDeHash = () => { const m = /^#t=([A-Za-z0-9_-]{1,128})$/.exec(location.hash || ''); return m ? m[1] : null; };
  /* el bloque de corrección compartido: errores, texto, audio y el formulario (o lo ya enviado) */
  function bloqueCorreccion(x, a, abierto) {
    const li = tareaItem(x, true);
    li.dataset.corr = x.tarea;
    li.querySelector('.tk__que').prepend(h('a.tk__quien', { href: '#e=' + encodeURIComponent(a.uid), text: a.nombre || '—' }));
    const voz = h('div.tk__voz', { 'data-voz': x.tarea, hidden: '' }, h('span.tk__h', { text: T('esp.fi.audio') }));
    if (x.quien) E.audioDe(x.tarea, x.quien).then(src => { if (!src) return; voz.append(h('audio', { controls: '', preload: 'metadata', src })); voz.hidden = false; }).catch(() => {});
    li.append(voz);
    li.append(hayComentario(x) ? comentarioHecho(x) : formComentario(x, abierto));
    if (hayComentario(x)) li.append(h('div.btn-row.tk__otra', null, boton('btn--ghost btn--sm', 'rotate-ccw', T('esp2.otraEntrega'), {
      onclick: ev => dejarTarea(a, x.tablero, ev.currentTarget, true) })));
    return li;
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
    const n = { corregir: porCorr.length, pendientes: pendientes.length, revisadas: revisadas.length, crear: null, audios: null };
    const seg = h('div.seg.te-seg', { role: 'tablist', 'aria-label': T('esp.tab.tareas') }, TV.map(v =>
      h('button.seg__op', { type: 'button', role: 'tab', id: 'tv-' + v, 'aria-selected': String(tareasVista === v), 'aria-checked': String(tareasVista === v), tabIndex: tareasVista === v ? 0 : -1,
        onclick: () => { tareasVista = v; tareaFoco = null; if (tareaDeHash()) { try { history.replaceState(history.state, '', location.pathname + location.search + '#tareas'); } catch (e) {} } pintarTareas(false); focoEn('#tv-' + v); entrar(te.querySelector('.te-vista'), 0, 6); },
        onkeydown: ev => { const i = TV.indexOf(v), j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TV.length - 1 }[ev.key]; if (j == null) return; ev.preventDefault(); document.getElementById('tv-' + TV[(j + TV.length) % TV.length]).click(); } },
      v === 'crear' ? ico('plus') : v === 'audios' ? ico('headphones') : null, h('span', { text: T('esp2.tv.' + v) }), n[v] != null ? h('span.seg__n', { text: String(n[v]) }) : null)));
    te.append(h('div.sec-cab', null, h('div', null, h('h2.esp__h', { text: T('esp.tab.tareas') })), seg));
    const vista = h('div.te-vista', { role: 'tabpanel', 'aria-labelledby': 'tv-' + tareasVista, 'data-tv': tareasVista });
    te.append(vista);
    if (tareasVista === 'crear') vista.append(formCrear());
    else if (tareasVista === 'audios') vista.append(bancoAudios());
    else if (tareasVista === 'corregir') {
      vista.append(porCorr.length ? h('ul.tks.te-lista', null, porCorr.map(({ a, x }, i) => bloqueCorreccion(x, a, tareaFoco ? x.tarea === tareaFoco : i === 0)))
        : vacio(S.tareas.some(g => g.tareas.length) ? T('esp2.tv.corregirVacio') : T('esp.te.ninguna')));
    } else if (tareasVista === 'pendientes') {
      vista.append(pendientes.length ? h('ul.tks.te-lista', null, pendientes.map(({ a, x }) => {
        const li = tareaItem(x); li.querySelector('.tk__que').prepend(h('a.tk__quien', { href: '#e=' + encodeURIComponent(a.uid), text: a.nombre || '—' })); li.dataset.corr = x.tarea; return li;
      })) : vacio(T('esp2.tv.pendientesVacio')));
    } else {
      const MAXR = 20;
      vista.append(revisadas.length ? h('ul.tks.te-lista', null, revisadas.slice(0, tareaFoco ? revisadas.length : MAXR).map(({ a, x }) => bloqueCorreccion(x, a)))
        : vacio(T('esp2.tv.revisadasVacio')));
      if (!tareaFoco && revisadas.length > MAXR) vista.append(h('p.fs__ayuda', { text: T('esp2.tv.masRevisadas', { n: revisadas.length - MAXR }) }));
    }
    if (animar) cascada(vista.querySelectorAll('.te-lista > li'));
    if (tareaFoco) {
      const el = vista.querySelector('[data-corr="' + CSS.escape(tareaFoco) + '"]');
      tareaFoco = null;
      if (el) requestAnimationFrame(() => { el.scrollIntoView({ block: 'start', behavior: 'auto' }); el.classList.add('tk--foco'); });
    }
  }
  /* ---------- banco de audios para las tareas (assets/audios.js) ----------
     Licencia de la fuente: CC BY-NC-ND 4.0. Se enlaza a la página original, nunca se copia; siempre con la voz y la fuente. */
  const BA = () => window.LA_AUDIOS || { fuente: {}, lista: [] };
  const audiosDe = tablero => tablero ? BA().lista.filter(x => (x.tableros || []).includes(tablero)) : [];
  const urlAudio = x => BA().fuente.url + '#' + x.ancla;
  let auNivel = '', auTexto = '';
  function fichaAudio(x, sinVa) {
    const url = urlAudio(x);
    const va = sinVa === true ? [] : (x.tableros || []).filter(k => P.CAT[k]);
    return h('li.au', null,
      h('div.au__txt', null,
        h('p.au__tit', null, h('span', { lang: 'es', text: x.titulo + ' ' }), h('span.nv-tag', { 'data-nv': x.nivel, text: x.nivel })),
        h('p.au__voz', { text: T('esp2.au.voz', { voz: x.voz, lugar: x.variedad }) }),
        h('p.au__et', { lang: 'es', text: x.etiquetas.join(' · ') }),
        va.length ? h('p.au__va', { text: T('esp2.au.vaCon', { t: va.map(k => tituloDe(k)).join(', ') }) }) : null),
      h('div.au__acc', null,
        h('a.btn.btn--ghost.btn--sm', { href: url, target: '_blank', rel: 'noopener' }, ico('external-link'), h('span', { text: T('esp2.au.escuchar') }), h('span.visually-hidden', { text: ': ' + x.titulo })),
        boton('btn--ghost btn--sm', 'copy', T('esp2.au.copiar'), { onclick: () => {
          const texto = T('esp2.au.mensaje', { titulo: x.titulo, voz: x.voz, url, fuente: BA().fuente.nombre });
          copiar(texto).then(() => avisar(T('panel.copiado'), true), () => avisar(T('panel.copiarFallo', { url }), false));
        } })));
  }
  function bancoAudios() {
    const f = BA().fuente;
    const caja = h('div.au-banco');
    const lista = h('div.au-niveles');
    const pintar = () => {
      lista.textContent = '';
      const q = auTexto.trim().toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const sirve = x => (!auNivel || x.nivel === auNivel) && (!q || (x.titulo + ' ' + x.etiquetas.join(' ') + ' ' + x.variedad).toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q));
      let hay = 0;
      NIVELES.forEach(nv => {
        const de = BA().lista.filter(x => x.nivel === nv && sirve(x));
        if (!de.length) return;
        hay += de.length;
        lista.append(h('section.au-nivel', { 'aria-label': nv }, h('h3.au-nivel__h', null, h('span.nv-tag', { 'data-nv': nv, text: nv })), h('ul.au-lista', null, de.map(x => fichaAudio(x)))));
      });
      if (!hay) lista.append(vacio(T('esp2.au.nada')));
    };
    const selN = h('select', { id: 'au-nivel', onchange: ev => { auNivel = ev.target.value; pintar(); } },
      h('option', { value: '', text: T('esp2.au.todos') }), NIVELES.map(nv => h('option', { value: nv, text: nv })));
    selN.value = auNivel;
    const buscar = h('input', { id: 'au-buscar', type: 'search', autocomplete: 'off', value: auTexto, placeholder: T('esp2.au.buscarEj'), oninput: ev => { auTexto = ev.target.value; pintar(); } });
    caja.append(
      h('p.au-fuente', null, h('span', { text: T('esp2.au.fuente') + ' ' }),
        h('a', { href: f.url, target: '_blank', rel: 'noopener', text: f.nombre }), h('span', { text: ' · ' }),
        h('a', { href: f.licenciaUrl, target: '_blank', rel: 'noopener license', text: f.licencia }), h('span', { text: '. ' + T('esp2.au.cita') })),
      h('div.au-filtros', null,
        h('div.field', null, h('label', { for: 'au-nivel', text: T('esp2.au.nivel') }), selN),
        h('div.field', null, h('label', { for: 'au-buscar', text: T('esp2.au.buscar') }), buscar)),
      lista);
    pintar();
    return caja;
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
    const sugAudio = h('div.au-sug', { 'aria-live': 'polite' });
    const verAudio = () => { sugAudio.textContent = ''; const l = audiosDe(selT.value); if (l.length) sugAudio.append(h('p.au-sug__t', { text: T('esp2.au.sugerido') }), h('ul.au-lista', null, l.map(x => fichaAudio(x, true)))); };
    selT.addEventListener('change', verAudio);
    selE.addEventListener('change', verAudio);
    const desdeFicha = !!tareaPre;
    llenarT(tareaPre); tareaPre = null; enfocar = null; verAudio();
    const form = h('form.fs__form.te-nueva', { 'data-te-nueva': '', onsubmit: ev => { ev.preventDefault(); dejarTarea(alumno(selE.value), selT.value, btnT); } },
      h('div.field', null, h('label', { for: 'te-est', text: T('esp.te.estudiante') }), selE),
      h('div.field', null, h('label', { for: 'te-tablero', text: T('esp.fi.tareaTablero') }), selT), btnT, sugAudio);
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
  const datos = () => JSON.stringify({ lista: S.lista, tareas: S.tareas, medias: S.medias, clases: S.clases });
  function leerCache() {
    try { const c = JSON.parse(localStorage.getItem(CACHE) || 'null'); return c && c.uid && c.uid === yoGuardado() ? c.S : null; } catch (e) { return null; }
  }
  function guardarCache(uid) { try { localStorage.setItem(CACHE, '{"uid":' + JSON.stringify(uid) + ',"S":' + datos() + '}'); } catch (e) {} }
  function pintarTodo(animar) {
    estado.hidden = true; caja.hidden = false;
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
  if (previo) { Object.assign(S, previo, { listo: true }); pintarTodo(false); }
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
  }); }).catch(e => { console.warn(e); if (previo) return; estado.classList.add('panel__estado--error'); estado.removeAttribute('data-i18n'); estado.textContent = T('panel.errorCarga'); });
})();
