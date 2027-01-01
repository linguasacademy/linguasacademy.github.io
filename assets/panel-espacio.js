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
    'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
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
    'volume-2': '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    'mic': '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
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
  /* un tablero que ya no está en el catálogo se nombra por su archivo, sin nivel ni guiones («Que estas viendo») */
  const tituloDe = (n, guardado) => { const c = P.CAT[n]; if (c) return c.titulo; if (guardado) return guardado;
    const t = String(n || '').replace(/^[abc][12]-/i, '').replace(/-/g, ' '); return t ? t.charAt(0).toLocaleUpperCase() + t.slice(1) : n; };
  const registrado = a => !!(a && (a.cuenta || !a.manual));
  const iniciales = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(p => p.charAt(0).toLocaleUpperCase()).join('') || '?';
  const focoEn = sel => requestAnimationFrame(() => { const e = typeof sel === 'string' ? document.querySelector(sel) : sel; if (e) e.focus({ preventScroll: true }); });
  const tituloTablero = (n, guardado, attrs) => h('span', Object.assign({ lang: lenguaDe(n), text: tituloDe(n, guardado) }, attrs || {}));
  const tono = p => p >= 80 ? 'alto' : p < 50 ? 'bajo' : 'medio';
  /* lo que el profe tiene pendiente con cada estudiante: entregadas sin corregir y tareas sin entregar */
  /* Por corregir: TODA entrega sin corrección, sea o no la última (revisión del 20-dic: ninguna se oculta).
     Sin entregar: solo la última tarea; una anterior sin entregar quedó reemplazada por la nueva. */
  const porCorregir = uid => tareasDe(uid).filter(x => x.entregada && !hayComentario(x)).length;
  const sinEntregar = uid => [ultimaTarea(tareasDe(uid))].filter(x => x && !x.entregada).length;

  /* ---------- movimiento ---------- */
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const CURVA = 'cubic-bezier(.32,.72,0,1)';
  /* Lo que se pulsa cambia en el mismo cuadro (Arley, 31-dic-2026: «es como si se recargara todo»): antes lo viejo se
     desvanecía hasta dejar la página en blanco y lo nuevo entraba deslizándose, medio segundo después de la marca azul.
     Queda un fundido corto que nunca llega a blanco y no desplaza nada; solo dentro de una sección, nunca entre secciones. */
  const entrar = el => { if (el && el.animate) el.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 140, easing: 'ease-out' }); };
  /* Tarjetas que llegan juntas: una detrás de otra (30 ms), solo las primeras ocho */
  function cascada(lista) {
    if (quieto.matches || !lista) return;
    [...lista].slice(0, 8).forEach((el, i) => el.animate && el.animate(
      [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
      { duration: 360, delay: 40 + i * 30, easing: CURVA, fill: 'backwards' }));
  }

  /* ---------- secciones del panel (se cambian con la barra de arriba) ---------- */
  const SECCIONES = ['inicio', 'estudiantes', 'tareas', 'cuenta'];
  const deHash = () => {
    const x = location.hash || '';
    if (/^#(t=|tareas$)/.test(x)) return 'tareas';
    if (/^#e=/.test(x)) return 'estudiantes';
    /* la antigua sección Avance vive ahora en Estudiantes, con el filtro de tableros sin terminar */
    if (x === '#agenda' || x === '#avance') { filtro.ver = 'curso'; return 'estudiantes'; }
    const m = /^#([a-z]+)/.exec(x);
    return m && SECCIONES.includes(m[1]) ? m[1] : null;
  };
  let actual = null;
  /* Una sección abierta desde un enlace empieza arriba; con «Atrás» vuelve a la altura donde se dejó */
  const altura = {};
  let porEnlace = false;
  document.addEventListener('click', e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || !e.target.closest('a[href*="#"]')) return;
    porEnlace = true; altura[actual] = window.scrollY;
    setTimeout(() => { porEnlace = false; }, 300);   /* un enlace que no cambia de sección no deja la marca puesta */
  }, true);
  addEventListener('scroll', () => { altura[actual] = window.scrollY; }, { passive: true });   /* también al salir con «Atrás» o «Adelante» */
  function mostrar(nombre) {
    if (nombre === actual) return;
    const antes = actual;
    actual = nombre;
    if (antes === 'inicio') cerrarBusqueda(true);
    const nuevo = document.getElementById('p-' + nombre);
    SECCIONES.forEach(s => { const p = document.getElementById('p-' + s); if (p !== nuevo) p.hidden = true; });
    nuevo.hidden = false;
    if (nombre === 'inicio' && S.listo && inicioDe !== firmaInicio()) pintarInicio(false);   /* sin cambios, se deja como estaba: no se vuelve a armar ni a pedir la foto */
    if (nombre === 'tareas') pintarTareas(false);
    if (nombre === 'cuenta') cuenta().pintar();
    if (nombre === 'estudiantes' && !fichaDe && S.listo && focoTrasLista) { const f = focoTrasLista; focoTrasLista = null; focoEn(f); }
    if (antes != null) window.scrollTo({ top: porEnlace ? 0 : altura[nombre] || 0, behavior: 'auto' });
    porEnlace = false;   /* ya se usó: un «Atrás» inmediato no cuenta como enlace */
  }
  /* los resultados de «Buscar un estudiante» flotan sobre la clase: se cierran al tocar fuera y, al irse, se vacía el campo */
  function cerrarBusqueda(vaciar) {
    const q = document.getElementById('ini-q'), l = document.querySelector('[data-ini-res]');
    if (vaciar && q) q.value = '';
    if (l) l.textContent = '';
  }
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.ini-q')) cerrarBusqueda(false); });
  addEventListener('hashchange', () => {
    /* una ventana abierta (elegir tablero, editar, confirmar) no se queda encima de otra sección al ir atrás en el
       celular: se cierra sin guardar nada, como con Cancelar */
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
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
  /* primer día del profe (vacios.css): la foto a un lado y, al otro, lo único que hay que hacer */
  const vacioFoto = (tag, attrs, foto, ...cuerpo) => h(tag + '.vz', attrs,
    h('div.vz__foto', { 'aria-hidden': 'true' }, h('img', { alt: '', decoding: 'async', src: 'assets/img/' + foto + '.jpg' })),
    h('div.vz__tx', null, ...cuerpo));
  const irAgregar = () => h('a.btn.btn--primary.btn--sm', { href: '#estudiantes', onclick: () => { focoTrasLista = '#al-nuevo'; } }, ico('user-plus'), h('span', { text: T('esp2.ini.agregar') }));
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


  /* ========== Estudiantes (revisión del 20-dic-2026): buscador y filtros; aquí vive también lo que era «Avance» ========== */
  const FILTROS = 'la-panel-filtros';
  const filtro = (() => { try { return Object.assign({ q: '', idioma: '', nivel: '', ver: '' }, JSON.parse(sessionStorage.getItem(FILTROS) || '{}')); } catch (e) { return { q: '', idioma: '', nivel: '', ver: '' }; } })();
  const guardarFiltro = () => { try { sessionStorage.setItem(FILTROS, JSON.stringify(filtro)); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };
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
      S.lista.length ? abrirForm : null));
    if (!S.lista.length) { caja.append(vacioFoto('div', { 'data-al-vacio': '' }, 'pal-entrevista-1100', h('p.vz__p', { text: T('esp.al.vacioNuevo') }), cajaForm)); return; }
    caja.append(cajaForm);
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
        onclick: () => { try { sessionStorage.setItem(POS_LISTA, String(Math.round(scrollY))); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } verFicha(a.uid, true); } },
      avatar(a.nombre), h('span.alr__nombre', { title: nombreA, text: nombreA || '—' })),
      h('span.alr__nivel', null, a.nivel ? h('span.nv-tag', { 'data-nv': a.nivel, text: a.nivel }) : h('span.muted', { text: T('esp3.sinNivel') }),
        a.idioma ? h('span.alr__idioma', { text: may(T('cat.idioma.' + a.idioma)) }) : null),
      h('span.alr__tab', null, tb ? h('span', { lang: lenguaDe(tb.tablero), text: tituloDe(tb.tablero, tb.titulo) })
        : ultT ? h('span', { lang: lenguaDe(ultT.tablero), text: tituloDe(ultT.tablero) })
        /* con la clase ya preparada, la fila dice cuál es (antes: «Aún sin tableros» junto al botón «Comenzar») */
        : asig ? h('span', { 'data-al-preparado': asig.tablero, lang: lenguaDe(asig.tablero), text: tituloDe(asig.tablero) }) : h('span.muted', { text: T('esp2.al.sinTableros') })),
      h('span.alr__av', null, tb && tb.de ? [h('span.alr__num', { text: va + '/' + tb.de }), barra(pct(va, tb.de), tb.completo ? 'alto' : 'medio'),
        h('span.visually-hidden', { text: T('esp2.act', { a: va, b: tb.de }) })]
        : tb && tb.t ? h('span.muted', { text: T('esp3.abiertoEl', { fecha: fecha(tb.t) }) })
        : ultT ? h('span.muted', { text: T('esp3.soloTarea') }) : h('span.muted', { text: asig ? T('esp6.asignado') : '—' })),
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
    if (empujar) { try { history.pushState(history.state, '', location.pathname + location.search + (uid ? '#e=' + uid : '#estudiantes')); } catch (e) { /* el navegador no lo admite: no es imprescindible */ } }
    if (uid && actual !== 'estudiantes') mostrar('estudiantes');
    if (!S.listo) return;
    if (uid) { pintarFicha(true); ponerAlDia(); return; }
    pintarLista(false);
    refrescarClics();
    if (actual !== 'estudiantes') return;   /* se fue de la ficha a otra sección: ni la altura ni el foco de la lista cuentan */
    /* vuelve a la misma altura de la lista que tenía al abrir la ficha */
    let y = null; try { y = sessionStorage.getItem(POS_LISTA); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    if (y != null) window.scrollTo({ top: +y || 0, behavior: 'auto' });
    const f = caja.querySelector('[data-foco="ficha-' + CSS.escape(de || '') + '"]');
    if (f) f.focus({ preventScroll: y != null });
  }
  async function pintarFicha(animar) {
    const uid = fichaDe;
    const a = alumno(uid);
    if (!a) { fichaDe = null; pintarLista(false); return; }
    if (!ficha || ficha.uid !== uid) {
      /* el nombre y las pestañas de la ficha salen al momento (ya se conocen); el aviso de carga, solo si lo demás tarda */
      construirFicha(a, true);
      if (animar && !(volverFicha && volverFicha.uid === uid)) window.scrollTo({ top: 0, behavior: 'auto' });
      const girar = () => { const c = caja.querySelector('.fpanel'); if (fichaDe === uid && c) c.replaceChildren(h('div.cargando', { role: 'status' }, h('span.giro', { 'aria-hidden': 'true' }), h('span', { text: T('panel.cargando') }))); };
      const espera = setTimeout(girar, animar ? 250 : 0);
      try {
        const [datos, nota, avc, enlace, notas] = await Promise.all([E.ficha(uid), E.nota(uid), E.avance(uid),
          registrado(a) ? Promise.resolve(null) : E.enlaceDe(uid).catch(() => null),
          E.notasFicha ? E.notasFicha(uid).catch(() => ({})) : Promise.resolve({})]);
        if (fichaDe !== uid) return;   /* ya se abrió otra: esta respuesta llegó tarde y no puede quedar como la ficha a la vista */
        ficha = { uid, datos, nota, av: avc, enlace, notas: notas || {} };
      } catch (e) { if (fichaDe === uid) girar(); return fallo(e); }
      finally { clearTimeout(espera); }
    }
    construirFicha(a);
    const vuelta = volverFicha && volverFicha.uid === uid ? volverFicha : null;
    if (vuelta) { volverFicha = null; if (animar) entrar(caja); requestAnimationFrame(() => window.scrollTo({ top: vuelta.y || 0, behavior: 'auto' })); }
    else if (animar) { entrar(caja); window.scrollTo({ top: 0, behavior: 'auto' }); }
    const t2 = caja.querySelector('.fi__cab h2');
    if (animar || document.activeElement === document.body || !caja.contains(document.activeElement)) t2.focus({ preventScroll: true });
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
  /* Una sola nota para la próxima clase (Arley, 25-dic-2026). La «Nota privada» que se escribía al preparar (prep.nota) se lee
     al final de esta; al guardar pasa a formar parte de ella y se borra de allí, en la misma escritura. Si juntas no caben en
     1500 caracteres, la antigua se sigue viendo aparte en la tarjeta de la clase preparada: nada se pierde ni se corta. */
  const notaPrep = () => String((notasF().prep || {}).nota || '').trim();
  const NOTA_MAX = 1500;
  function textoCampo(c) {
    return unirNota(String(notasF()[c] || ''), c === 'proxima' ? notaPrep() : '');
  }
  function unirNota(t, p) {
    if (!p || t.includes(p)) return t;
    const junta = t.trim() ? t.trim() + '\n' + p : p;
    return junta.length <= NOTA_MAX ? junta : t;
  }
  const notaUnida = () => !notaPrep() || textoCampo('proxima').includes(notaPrep());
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
    const { idioma, publico, nivel } = perfilDe(a, vs);
    const sig = NIV[NIV.indexOf(nivel) + 1];
    /* las demás, en el orden de la ruta (no en el del catálogo) */
    const O = (window.LA_PROGRESO || {}).ORDEN || [], lugar = k => (O.indexOf(k) < 0 ? 1e6 : O.indexOf(k));
    const libres = n => Object.entries(P.CAT).filter(([k, c]) => !vistos.has(k) && c.idioma === idioma && c.nivel === n && (c.publico || 'adultos') === publico && !c.prueba && k !== prim.tablero)
      .map(([k]) => k).sort((x, y) => lugar(x) - lugar(y));
    const l = prim.tablero ? [prim] : [];
    libres(nivel).forEach(k => l.push({ tablero: k, porque: T('esp.fi.sugSigue', { nivel }) }));
    if (sig) libres(sig).forEach(k => l.push({ tablero: k, porque: T('esp.fi.sugSubir2', { nivel: sig }) }));
    return { lista: l, nada: prim.porque };
  }
  /* la opción que está a la vista en «Próxima clase recomendada» (cambia con «Otra opción») */
  function proxDe(a, d) {
    const op = opcionesProx(a, d), idx = (otraProx.get(a.uid) || 0) % Math.max(1, op.lista.length);
    return { op, idx, prox: op.lista[idx] };
  }

  /* menú ⋯ de la ficha: editar, enlace, objetivos, informe y, aparte, desvincular */
  function menuFicha(a) {
    const id = 'fi-menu-' + a.uid.replace(/[^A-Za-z0-9_-]/g, '');
    const items = [
      ['pencil', T('esp3.menu.editar'), () => editarAlumno(a)],
      !registrado(a) ? ['link', T('esp3.menu.enlace'), () => { if (ficha.enlace) copiarEnlace(); else avisar(T('panel.error'), false); }] : null,
      !registrado(a) ? ['refresh-cw', T('esp.fi.enlaceCambiar'), () => cambiarEnlace(a.uid)] : null,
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

  let prepararArriba = false;
  function construirFicha(a, cargando) {
    const uid = a.uid;
    if (uid !== fichaDe) return;   /* lo que terminó de guardarse en otra ficha no se pinta encima de esta */
    if (!ficha || ficha.uid !== uid) cargando = true;
    const d = cargando ? null : ficha.datos;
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
    const sug = cargando ? {} : sugerir(a, d, true);
    const asig = asignadoDe(uid);
    /* «Preparar clase» de la cabecera recomienda el mismo tablero que la tarjeta tenga a la vista (también tras «Otra opción») */
    const principal = asig ? h('a.btn.btn--primary.btn--sm', { href: asig.tablero + '.html?con=' + encodeURIComponent(uid), 'data-fi-principal': 'preparada' }, ico('play'), h('span', { text: T('esp3.prep.comenzar') }))
      : curso ? h('a.btn.btn--primary.btn--sm', { href: curso.tablero + '.html?con=' + encodeURIComponent(uid), 'data-fi-principal': 'continuar' }, ico('play'), h('span', { text: T('esp2.continuarClase') }))
      : pend.length ? h('a.btn.btn--primary.btn--sm', { href: '#t=' + encodeURIComponent(pend[0].tarea), 'data-fi-principal': 'revisar' }, ico('clipboard-check'), h('span', { text: T('esp3.revisarEntregas') }))
        : sug.tablero ? h('button.btn.btn--primary.btn--sm', { type: 'button', 'data-fi-principal': 'preparar', onclick: () => abrirSelector(a, (proxDe(a, d).prox || {}).tablero) }, h('span', { text: T('esp3.prepararClase') })) : null;
    /* «Última clase» es la última clase (tablero abierto con el profe): una tarea entregada no cuenta como clase */
    const ultAct = Math.max(0, ...tablerosDe(uid).map(x => x.t || 0));
    const meta = [a.idioma ? may(T('cat.idioma.' + a.idioma)) : null, a.lm ? T('esp3.lm', { lm: a.lm }) : null].filter(Boolean);
    const cab = h('header.fi__cab', null,
      avatar(a.nombre, true),
      h('div.fi__quien', null,
        h('h2.esp__h', { tabindex: '-1', text: a.nombre || '—' }),
        a.nivel || meta.length ? h('p.fi__meta', null, a.nivel ? h('span.nv-tag', { 'data-nv': a.nivel, text: a.nivel }) : null, h('span', { text: meta.join(' · ') })) : null,
        h('p.fi__meta.fi__meta--2', null,
          h('span', { text: ultAct ? T('esp3.ultimaClase', { fecha: fecha(ultAct) }) : T('esp3.sinClases') }),
          registrado(a) ? null : h('span', { text: ' · ' + T('esp3.sinCuenta') }))),
      h('div.fi__acciones', null, principal, cargando ? null : menuFicha(a)));
    const tabsF = h('div.ftabs', { role: 'tablist', 'aria-label': T('esp2.ft.aria') }, FT.map(k =>
      h('button.ftabs__tab', { type: 'button', role: 'tab', id: 'ft-' + k, 'aria-controls': 'fp-' + k, 'aria-selected': String(fichaTab === k), tabIndex: fichaTab === k ? 0 : -1,
        onclick: () => irTabFicha(k, true),
        onkeydown: ev => {
          const i = FT.indexOf(k), j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: FT.length - 1 }[ev.key];
          if (j == null) return; ev.preventDefault(); irTabFicha(FT[(j + FT.length) % FT.length], true, true);
        } }, h('span', { text: T('esp2.ft.' + k) }),
        k === 'resumen' && porCorregir(uid) ? h('span.seg__n', { text: String(porCorregir(uid)) }) : null)));
    /* una acción que ya está en la cabecera no se repite en la tarjeta (Arley, 25-dic-2026) */
    prepararArriba = !!principal && principal.dataset.fiPrincipal === 'preparar';
    const cuerpo = h('div.fpanel', { role: 'tabpanel', id: 'fp-' + fichaTab, 'aria-labelledby': 'ft-' + fichaTab });
    if (!cargando) cuerpo.append(...({ resumen: resumenFicha, historial: historialFicha, progreso: progresoFicha, notas: notasFicha }[fichaTab])(a, d));
    caja.textContent = '';
    caja.append(h('div.fi', { 'data-ficha': cargando ? null : uid, 'aria-busy': cargando ? 'true' : null, 'data-ftab': fichaTab }, ruta, cab, tabsF, cuerpo));
  }
  function irTabFicha(k, empujar, foco) {
    if (!fichaDe) return;
    fichaTab = k;
    if (empujar) { try { history.replaceState(history.state, '', location.pathname + location.search + '#e=' + fichaDe + (k === 'resumen' ? '' : '/' + k)); } catch (e) { /* el navegador no lo admite: no es imprescindible */ } }
    const a = alumno(fichaDe); if (!a) return;
    if (!ficha || ficha.uid !== fichaDe) { construirFicha(a, true); return; }   /* la ficha viene en camino: se abrirá en esta pestaña */
    construirFicha(a);
    entrar(caja.querySelector('.fpanel'));
    if (foco) focoEn('#ft-' + k);
  }

  /* ---------- Resumen (§4 y §10) ---------- */
  function resumenFicha(a, d) {
    const uid = a.uid, tbs = tablerosDe(uid), ts = tareasDe(uid);
    if (!tbs.length && !ts.length && !vistosDe(uid, d).length) {
      /* estudiante nuevo: el tablero asignado para la primera clase se ve arriba (antes no aparecía y parecía no guardarse) */
      const asig = asignadoDe(uid);
      /* §7.4: con tablero asignado, las dos tarjetas van lado a lado (sin media fila vacía a la derecha) */
      const pp = primerosPasos(a, d), tp = asig ? tarjetaPrep(a, asig) : null;
      if (tp) { tp.dataset.w = '5'; pp.dataset.w = '7'; }
      return [h('div.fx', null, tp, pp, tarjetaSobre(a))];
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
    const { op, idx, prox } = proxDe(a, d);
    let proxima;
    if (dormido && clase) {
      proxima = tarjetaFx('proxima', 6, T('esp3.repasoRec'),
        h('p.fx-tit', null, h('span', { lang: lenguaDe(clase.tablero), text: tituloDe(clase.tablero, clase.titulo) })),
        h('p.fx-porque', { text: T('esp3.repasoPorque') }),
        h('div.fx-acc', null, h('a.btn.btn--secondary.btn--sm', { href: clase.tablero + '.html?con=' + encodeURIComponent(uid) }, ico('rotate-ccw'), h('span', { text: T('esp3.retomar') })),
          prepararArriba ? null : h('button.btn.btn--ghost.btn--sm', { type: 'button', 'data-prep-abrir': clase.tablero, onclick: () => abrirSelector(a) }, h('span', { text: T('esp3.prepararClase') })),
          prox ? h('a.enlace-btn', { href: 'tableros.html#t-' + prox.tablero }, h('span', { text: T('esp3.despues', { t: tituloDe(prox.tablero) }) }), ico('chevron-right')) : null));
    } else if (prox) {
      const c = P.CAT[prox.tablero] || {};
      proxima = tarjetaFx('proxima', 6, T('esp2.proxima'),
        h('p.fx-tit', { 'data-sugerido': prox.tablero }, h('span', { lang: lenguaDe(prox.tablero), text: tituloDe(prox.tablero) })),
        h('p.fx-meta', { text: lineaTablero(prox.tablero) }),
        c.objetivo ? h('p.fx-obj', { 'data-objetivo': '', text: c.objetivo }) : null,
        h('p.fx-porque', { text: prox.porque }),
        h('div.fx-acc', null,
          prepararArriba ? null : h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-prep-abrir': prox.tablero, onclick: () => abrirSelector(a, prox.tablero) }, h('span', { text: T('esp3.prepararClase') })),
          verTablero(prox.tablero, 'btn--ghost'),
          (window.PRACTICA_INDICE || []).includes(prox.tablero) ? h('a.btn.btn--ghost.btn--sm', { href: '#tareas', 'data-sug-tarea': '',
            onclick: () => { enfocar = uid; tareaPre = prox.tablero; tareasVista = 'crear'; } }, ico('clipboard-check'), h('span', { text: T('esp.fi.sugTarea') })) : null,
          op.lista.length > 1 ? h('button.enlace-btn', { type: 'button', 'data-otra': '', onclick: () => { otraProx.set(uid, idx + 1); construirFicha(a); focoEn('[data-otra]'); } },
            ico('refresh-cw'), h('span', { text: T('esp3.otraOpcion') })) : null));
    } else proxima = tarjetaFx('proxima', 6, T('esp2.proxima'), h('p.fx-meta', { text: op.nada }),
      h('div.fx-acc', null, h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-prep-abrir': '', onclick: () => abrirSelector(a) }, h('span', { text: T('esp3.prepararClase') }))));
    /* AUD-13: si el profe ya preparó la próxima clase, eso manda sobre la sugerencia */
    const prep = asignadoDe(uid);
    if (prep && prep.tablero) proxima = tarjetaPrep(a, prep);
    const sinConfirmar = prepMod && prepMod.lineaPendiente(uid);
    if (sinConfirmar) proxima.querySelector('.fx-h').after(sinConfirmar);
    /* pendientes: entregas por corregir (las más antiguas primero) y la última tarea sin entregar; hasta tres */
    const porCor = ts.filter(x => x.entregada && !hayComentario(x)).sort((x, y) => (x.fecha || 0) - (y.fecha || 0));
    const ult = ultimaTarea(ts), pend = porCor.concat(ult && !ult.entregada ? [ult] : []);
    /* AUD-09 (segunda auditoría): todo se ve aquí, sin salir de la ficha. Dos grupos (por corregir · sin entregar), el número
       de la cabecera es exactamente lo que hay debajo, y «Ver todas» despliega el resto en el mismo sitio. */
    const filaPend = x => h('li.fx-fila' + (x.entregada ? '' : '.fx-fila--copiar'), { 'data-pend': x.tarea },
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
    const der = [orden(tarjetaSobre(a), 2), orden(ultima, 2), orden(notaRapida(a), 5), orden(tarjetaEscucha(a), 6), orden(rutaR, 7)].filter(Boolean);
    return [h('div.fx2', null, h('div.fx2__col.fx2__col--main', null, ...izq), der.length ? h('div.fx2__col.fx2__col--lado', null, ...der) : null)];
  }
  /* ---------- «Escúchate: antes y ahora» (Arley, 25-dic-2026) ----------
     El profe propone que el estudiante grabe otra vez una misión que ya grabó; después los dos oyen las dos, sin nota.
     La tarjeta sale solo si hay algo que proponer u oír. Los audios se descargan al pedirlos, nunca al abrir la ficha. */
  const conVoz = new Map();   /* ficha → { k, l }: sus entregas con grabación (se vuelve a mirar si llega otra entrega) */
  let escOtra = null;         /* ficha con «Proponer otra misión» abierto */
  function tarjetaEscucha(a) {
    const uid = a.uid, sitio = h('div', { hidden: '' }), ts = tareasDe(uid);
    const posibles = ts.filter(x => x.para && x.entregada && x.quien).sort((x, y) => x.fecha - y.fecha);
    const k = posibles.map(x => x.tarea + x.quien).join(), g = conVoz.get(uid);
    const poner = l => {
      const hechas = ts.filter(x => x.escucha && x.escucha.hecha).sort((x, y) => y.escucha.hecha - x.escucha.hecha);
      const espera = ts.find(x => x.escucha && !x.escucha.hecha), libres = l.filter(x => !x.escucha);
      if (!hechas.length && !espera && !libres.length) return;
      const elegir = !espera && libres.length ? elegirEscucha(a, libres) : null;
      const abrir = elegir && hechas.length && escOtra !== uid;
      const c = tarjetaFx('escucha', 5, T('esp.esc.titulo'), espera ? esperaEscucha(a, espera) : null, hechas.map(x => dosVoces(x)),
        abrir ? h('div.fx-acc', null, h('button.btn.btn--ghost.btn--sm', { type: 'button', onclick: () => { escOtra = uid; construirFicha(a); focoEn('#esc-mision'); } }, h('span', { text: T('esp.esc.otra') }))) : elegir);
      c.style.order = sitio.style.order; sitio.replaceWith(c);
    };
    if (g && g.k === k) queueMicrotask(() => poner(posibles.filter(x => g.l.includes(x.tarea))));
    else if (posibles.length) E.conGrabacion(posibles).then(l => { conVoz.set(uid, { k, l: l.map(x => x.tarea) }); poner(l); }, e => console.warn(e));
    return sitio;
  }
  const vozEsc = (clave, ms, src) => h('div.fx-voz', { 'data-esc-voz': clave }, h('span.fx-sub', null, h('span', { text: T('esp.esc.' + clave) }), h('span.fx-meta', { text: fecha(ms) })),
    src ? h('audio', { controls: '', preload: 'metadata', src, 'aria-label': T('esp.esc.' + clave) + ', ' + fecha(ms) }) : h('p.fx-meta', { text: T('esp.esc.noHay') }));
  /* botón que trae el audio al tocarlo: si falla, se avisa y queda para tocarlo otra vez */
  function botonVoz(texto, traer, caja) {
    const b = boton('btn--secondary btn--sm', 'volume-2', texto, { onclick: () => { b.disabled = true; b.setAttribute('aria-busy', 'true');
      traer().then(els => { caja.replaceChildren(...els); b.hidden = true; const au = caja.querySelector('audio'); if (au) au.focus(); }, fallo)
        .finally(() => { b.disabled = false; b.removeAttribute('aria-busy'); }); } });
    return b;
  }
  const titEsc = x => h('p.fx-tit', { lang: lenguaDe(x.tablero), text: tituloDe(x.tablero) });
  function dosVoces(x) {
    const caja = h('div.fx-voces');
    return h('div.fx-esc', { 'data-esc-hecha': x.tarea }, titEsc(x), h('p.fx-meta', { text: T('esp.esc.hecha', { f: fecha(x.escucha.hecha) }) }), caja,
      h('div.fx-acc', null, botonVoz(T('esp.esc.oirDos'), () => E.dosAudios(x.tarea, x.escucha.quien).then(v => [
        vozEsc('antes', x.escucha.fecha, v.antes), vozEsc('ahora', x.escucha.hecha, v.ahora),
        h('div', null, h('h4.fx-sub', { text: T('esp.esc.hablar') }), h('ul.fx-preg', null, ['p1', 'p2', 'p3'].map(p => h('li', { text: T('esp.esc.' + p) }))))]), caja)));
  }
  function esperaEscucha(a, x) {
    const quitar = boton('btn--ghost btn--sm', 'x', T('esp.esc.retirar'), { onclick: () => { quitar.disabled = true;
      E.quitarEscucha(x.tarea).then(() => { cambiaEscucha(x, null); avisar(T('esp.esc.retirada'), true); construirFicha(a); }, e => { quitar.disabled = false; fallo(e); }); } });
    return h('div.fx-esc', { 'data-esc-espera': x.tarea }, titEsc(x), h('p.fx-meta', { text: T('esp.esc.propuesta', { f: fecha(x.escucha.pedida) }) }),
      registrado(a) ? null : h('p.fx-aviso', { text: T('esp.esc.sinCuenta', { nombre: a.nombre || '' }) }),
      h('div.fx-acc', null, registrado(a) ? null : boton('btn--secondary btn--sm', 'copy', T('esp.fi.enlaceCopiar'), { onclick: ev => copiarEnlaceDe(a, ev.currentTarget) }), quitar));
  }
  function elegirEscucha(a, libres) {
    const sel = h('select', { id: 'esc-mision' }, libres.map(x => h('option', { value: x.tarea, text: T('esp.esc.op', { t: tituloDe(x.tablero), f: fecha(x.fecha) }) })));
    const de = () => libres.find(x => x.tarea === sel.value) || libres[0], caja = h('div.fx-voces');
    const oir = botonVoz(T('esp.esc.oirAntes'), () => { const x = de(); return E.audioDe(x.tarea, x.quien).then(src => (x === de() ? [vozEsc('antes', x.fecha, src)] : [])); }, caja);
    oir.classList.replace('btn--secondary', 'btn--ghost');
    sel.addEventListener('change', () => { caja.textContent = ''; oir.hidden = false; });
    const pro = boton('btn--secondary btn--sm', 'mic', T('esp.esc.proponer'), { 'data-esc-proponer': '', onclick: () => { const x = de(); pro.disabled = true;
      E.pedirEscucha(x.tarea, x.quien).then(r => { cambiaEscucha(x, Object.assign(r, { fecha: x.fecha })); escOtra = null; avisar(T('esp.esc.hecho'), true); construirFicha(a); },
        e => { pro.disabled = false; fallo(e); }); } });
    return h('div.fx-esc', { 'data-esc-elegir': '' }, h('p.fx-porque', { text: T('esp.esc.que') }),
      h('div.field', null, h('label', { for: 'esc-mision', text: T('esp.esc.mision') }), sel, h('span.hint', { text: T('esp.esc.cuando') })), caja,
      h('div.fx-acc', null, pro, oir));
  }
  /* la lista pudo volver a leerse mientras tanto: el cambio queda también en el objeto vigente */
  function cambiaEscucha(x, v) { x.escucha = v; S.tareas.forEach(g => g.tareas.forEach(y => { if (y.tarea === x.tarea) y.escucha = v; })); }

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
        prepararArriba ? null : h('div.fx-acc', null, h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-prep-abrir': sug.tablero,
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
  /* ---------- Próxima clase: preparar, asignar y cambiar (AUD6) → assets/panel-preparacion.js (auditoría integral §9.1) ---------- */
  let prepMod = null;
  const prepM = () => prepMod || (prepMod = window.LA_PANEL_PREP({ P, E, S, T, h, boton, avisar, ico, IDIOMAS, NIVELES, asignadoDe, construirFicha, enCurso, erroresVigentes, estadoErr, fallo, focoEn, guardarCache, irTabFicha, lenguaDe, may, notaUnida, textoCampo, pintarInicio, pintarLista, soltarVentana, sugerir, tablerosDe, tarjetaFx, tituloDe, ventanaAbierta, verFicha,
    V: { get ficha() { return ficha; }, get fichaDe() { return fichaDe; }, get actual() { return actual; }, get yoUid() { return yoUid; } } }));
  function tarjetaPrep(a, prep) { return prepM().tarjetaPrep(a, prep); }
  function abrirSelector(a, preferido) { return prepM().abrirSelector(a, preferido); }
  /* «Ver el tablero» hace lo mismo en la ficha, en la ruta y al preparar: lo abre en otra pestaña, sin registrar clase */
  function verTablero(k, clase) {
    return h('a.btn.' + clase + '.btn--sm', { href: k + '.html', target: '_blank', rel: 'noopener', 'data-ver-tablero': k }, ico('external-link'), h('span', { text: T('esp3.verTablero') }));
  }
  /* lo que el estudiante cuenta de sí mismo en «Mi cuenta»; si no ha escrito nada, no hay tarjeta. Si en su cuenta se llama
     de otra forma, se dice aquí: el nombre de la ficha lo sigue poniendo el profe. */
  const sobreDe = new Map();
  function tarjetaSobre(a) {
    const sitio = h('div', { hidden: '' });
    if (!registrado(a) || !E.sobreAlumno) return sitio;
    const pila = String(a.nombre || '').trim().split(/\s+/)[0] || '—';
    const poner = d => {
      if (!d || !d.sobre) return;
      const otro = d.nombre && d.nombre.trim().toLowerCase() !== String(a.nombre || '').trim().toLowerCase();
      const c = tarjetaFx('sobre', 5, T('cta.fichaTitulo', { nombre: pila }), h('p.fx-obj.fx-sobre', { text: d.sobre }),
        h('p.fx-priv', { text: otro ? T('cta.fichaOtro', { nombre: d.nombre }) : T('cta.fichaQuien', { nombre: pila }) }));
      c.style.order = sitio.style.order; if (sitio.parentNode) sitio.replaceWith(c);
    };
    const ya = sobreDe.get(a.uid);
    if (ya) queueMicrotask(() => poner(ya));
    else E.sobreAlumno(a).then(d => { if (d) sobreDe.set(a.uid, d); poner(d); }, e => console.warn(e));
    return sitio;
  }
  /* nota para la próxima clase (apartado «Próxima clase» de Notas), editable sin salir del Resumen */
  function notaRapida(a) {
    const cuerpo = h('div.fx-nota');
    const ver = () => {
      cuerpo.textContent = '';
      const t = textoCampo('proxima').trim() || String(ficha.nota || '').trim();
      if (t) cuerpo.append(h('p.fx-nota__t', { text: t }));
      cuerpo.append(enlaceFx(t ? T('esp2.notaEditar') : T('esp3.nota.escribir'), editar, { 'data-nota-editar': '' }));
    };
    const editar = () => {
      cuerpo.textContent = '';
      const ta = h('textarea', { id: 'fx-nota-ta', rows: 3, maxlength: 1500, 'aria-label': T('esp3.notas.proxima') });
      ta.value = textoCampo('proxima');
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
  /* Estados de guardado comunes a todo el sitio (auditoría integral §9.5, assets/estado-guardado.js): Guardando…,
     Guardado a las HH:MM, Pendiente de conexión (sin red o más de 6 s: Firebase la envía al volver), No se pudo guardar
     + Reintentar. Un estado por elemento, para que una respuesta tardía no pise a una escritura más nueva. */
  const estados = new WeakMap();
  const estadoDe = el => { if (!estados.has(el)) estados.set(el, window.LA_estadoGuardado(el)); return estados.get(el); };
  /* el estado de guardado que acompaña a un botón (se crea a su lado la primera vez) */
  const estadoJunto = btn => {
    let el = btn.nextElementSibling;
    if (!el || !el.classList.contains('guardado')) { el = h('span.guardado', { role: 'status', 'aria-live': 'polite' }); btn.after(el); }
    return estadoDe(el);
  };
  async function guardarCampo(uid, campo, valor, est) {
    if (textoCampo(campo) === valor) return true;
    const absorbe = campo === 'proxima' && !!notaPrep() && notaUnida();
    /* el borrador queda en este equipo hasta que el servidor confirma (AUD5-03) */
    try { localStorage.setItem(BORR_N(uid, campo), valor); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    const escribir = () => E.guardarNotaCampo(uid, campo, valor, absorbe).then(() => {
      if (ficha && ficha.uid === uid) ficha.notas = Object.assign({}, ficha.notas, { [campo]: valor, mod: Date.now() });
      if (campo === 'proxima' && S.preps && S.preps[uid]) S.preps = Object.assign({}, S.preps, { [uid]: Object.assign({}, S.preps[uid], { notaProx: valor }) });
      if (absorbe) prepM().sinNota(uid);
      try { localStorage.removeItem(BORR_N(uid, campo)); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    });
    if (est && window.LA_estadoGuardado) return estadoDe(est).guardar(escribir);
    try { await escribir(); return true; } catch (e) { console.warn(e); return false; }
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
    if (!x.entregada) { fila.classList.add('hi__fila--copiar'); fila.append(...celdas, acc); return fila; }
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
    const v = { e: [], o: [], m: [] };
    ts.forEach(x => { const r = x.comentario && x.comentario.rubrica; if (!r) return; ['e', 'o', 'm'].forEach(dd => { if (r[dd]) Object.values(r[dd]).forEach(n => { if (n) v[dd].push(+n); }); }); });
    const m = l => (l.reduce((s0, n) => s0 + n, 0) / l.length).toFixed(1);
    return [v.m.length ? T('esp.rub.media') + ': ' + T('esp3.rub.media', { m: m(v.m) }) : null,
      v.e.length ? T('esp.fi.comEscrito') + ': ' + T('esp3.rub.media', { m: m(v.e) }) : null,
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
          : x.estado === 'siguiente' ? verTablero(x.tablero, 'btn--secondary') : null)))),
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
        h('span.fx-fila__f', null, h('span', { 'aria-hidden': 'true', text: String(n) }), h('span.visually-hidden', { text: n === 1 ? T('esp2.err.vecesUno') : T('esp2.err.veces', { n }) })),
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
      let borrador = null; try { borrador = localStorage.getItem(BORR_N(uid, c)); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
      const recuperado = borrador != null && borrador !== textoCampo(c);
      ta.value = recuperado ? borrador : textoCampo(c);
      const est = h('span.guardado', { role: 'status', 'aria-live': 'polite', text: recuperado ? T('esp3.nota.recuperado') : '' });
      let tmr = null;
      const guardar = async () => { tmr = null; if (await guardarCampo(uid, c, ta.value, est)) mod.textContent = T('esp3.notas.mod', { fecha: fecha(Date.now()) }); };
      ta.addEventListener('input', () => { clearTimeout(tmr); try { localStorage.setItem(BORR_N(uid, c), ta.value); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } tmr = setTimeout(guardar, 900); });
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
  /* El tablero que le conviene (22-dic-2026): lo decide LA_PROGRESO.recomendar (progreso.js) con su desempeño: refuerza lo
     que quedó flojo en sus últimas tareas, sube de nivel cuando lo reciente lo respalda y, si no, sigue la ruta de su nivel
     respetando prerrequisitos. Aquí solo se arma la línea que le dice al profe por qué; con pocos datos, lo dice. */
  const NIV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const PORQUE = { retomar: 'esp.fi.sugRetomar', retomarRub: 'esp.fi.sugRetomarRub', otroTema: 'esp.fi.sugOtroTema', subir: 'esp.fi.sugSubir', subirFin: 'esp.fi.sugSubir2', nada: 'esp.fi.sugNada',
    nuevo: 'esp.fi.sugNuevo', pocos: 'esp.fi.sugPocos', bien: 'esp.fi.sugBien', flojo: 'esp.fi.sugFlojo', normal: 'esp.fi.sugNormal' };
  function perfilDe(a, vistos) {
    const cat = P.CAT[(vistos[0] || {}).tablero] || {};
    return { idioma: IDIOMAS.includes(a.idioma) ? a.idioma : (cat.idioma || 'es'), publico: cat.publico || 'adultos', nivel: NIV.includes(a.nivel) ? a.nivel : (cat.nivel || 'A1') };
  }
  function sugerir(a, d, despues) {
    const uid = a.uid, vistos = vistosDe(uid, d);
    /* si hay un tablero empezado y sin terminar, se sigue con ese antes de abrir uno nuevo (Arley, 20 dic. 2026).
       Con «despues», el que vendrá cuando termine ese (la ficha ya muestra el que está a medias). */
    const abierto = despues ? null : tablerosDe(uid).find(x => !x.completo && x.guardado && P.CAT[x.tablero]);
    if (abierto) return { tablero: abierto.tablero, continuar: true, porque: abierto.paso && abierto.de
      ? T('esp.fi.sugContinuar', { a: Math.min(abierto.paso, abierto.de), b: abierto.de }) : T('esp.fi.sugContinuar0') };
    const r = window.LA_PROGRESO.recomendar(Object.assign(perfilDe(a, vistos), { catalogo: window.CATALOGO || [], vistos, tareas: tareasDe(uid) }));
    return { tablero: r.tablero, motivo: r.motivo, porque: T(PORQUE[r.motivo === 'ruta' ? r.tono : r.motivo], { p: r.p, n: r.n, nivel: r.nivel, t: r.de ? tituloDe(r.de) : '' }) };
  }
  const hayComentario = x => !!(x.comentario && (x.comentario.escrito || x.comentario.oral || x.comentario.rubrica || (x.comentario.frases || []).length || x.comentario.consolida));
  /* Rúbrica de la misión (Arley, 24-dic-2026): corregir con toques en vez de escribir. Cuatro criterios (m), cada uno
     1 «todavía no» · 2 «casi» · 3 «logrado» con su descriptor a la vista; hasta dos frases del texto marcadas; un próximo
     paso que viene sugerido; y el mensaje libre, plegado y opcional. Las rúbricas anteriores (e, o: PED-08) ya no se piden,
     pero las correcciones enviadas con ellas se siguen mostrando. */
  const RUB = (E && E.RUBRICA) || { e: ['claro', 'gram', 'voc'], o: ['fluidez', 'gram', 'pron'], m: ['enc', 'her', 'ent', 'imp'] };
  const CRIT = RUB.m, PASOS = (E && E.PASOS) || ['a', 'b', 'c', 'd'];
  const rubLinea = (r, d) => r && r[d] ? h('p.rub__linea', null, RUB[d].filter(k => r[d][k]).map((k, i) =>
    h('span.rub__res', { 'data-n': r[d][k] }, (i ? ' · ' : '') + T('esp.rub.' + k) + ': ' + T('esp.rub.n' + r[d][k])))) : null;
  const puntosDe = m => { const ks = CRIT.filter(k => m && m[k]); return ks.length ? { a: ks.reduce((s, k) => s + m[k], 0), b: ks.length * 3 } : null; };
  /* el paso sale de lo marcado: una frase marcada, el imprevisto sin resolver, otro criterio flojo, o todo logrado */
  const pasoSugerido = (m, nFrases) => (nFrases ? 'a' : !puntosDe(m) ? '' : m.imp && m.imp < 3 ? 'b' : CRIT.some(k => m[k] && m[k] < 3) ? 'c' : 'd');
  const textoPaso = (p, nFrases) => T('esp.rub.paso.' + (p === 'a' && nFrases > 1 ? 'a2' : p));
  function rubricaMision(id, previa, alCambiar) {
    /* Una línea por criterio (Arley, 1-ene-2027: la tabla de doce casillas se veía extensa): nombre, lo que significa el
       nivel marcado y los tres niveles en una pastilla. Los otros descriptores los leen el puntero (title) y el lector de pantalla. */
    return h('div.rub2', { 'data-rub': 'm' }, CRIT.map(k => {
      const dice = h('span.rub2__dice', { 'aria-hidden': 'true' });
      const fs = h('div.rub2__crit', { 'data-crit': k, role: 'group', 'aria-labelledby': id + '-t-' + k },
        h('b.rub2__nom', { id: id + '-t-' + k, text: T('esp.rub.' + k) }), dice);
      const decir = () => { const i = fs.querySelector('input:checked'); dice.textContent = i ? T('esp.rub.d.' + k + i.value) : ''; };
      fs.append(h('div.rub2__ops', null, [1, 2, 3].map(n => {
        const inp = h('input', { type: 'radio', name: id + '-m-' + k, value: n, checked: previa && previa.m && previa.m[k] === n ? '' : null });
        if (inp.checked) inp.dataset.on = '1';
        /* un segundo toque sobre el nivel marcado lo quita: un criterio que no aplica se deja sin valorar */
        inp.addEventListener('click', () => {
          if (inp.dataset.on) inp.checked = false;
          const on = inp.checked;
          fs.querySelectorAll('input').forEach(i => { delete i.dataset.on; });
          if (on) inp.dataset.on = '1';
          decir(); alCambiar();
        });
        return h('label.rub2__op', { title: T('esp.rub.d.' + k + n) }, inp, h('span', null, T('esp.rub.n' + n),
          h('span.visually-hidden', { text: ': ' + T('esp.rub.d.' + k + n) })));
      })));
      decir();
      return fs;
    }));
  }
  const leerRubrica = form => {
    const m = {};
    form.querySelectorAll('[data-rub="m"] input:checked').forEach(i => { if (!i.closest('[hidden]')) m[i.name.split('-').pop()] = Number(i.value); });
    return Object.keys(m).length ? { m } : {};
  };
  /* el texto del estudiante, partido en frases que se tocan para marcarlas (dos como mucho) */
  function frasesTocables(p, marcadas, alCambiar) {
    const txt = p.textContent, re = /[^\n]+?(?:[.!?…]+["»”’)\]]*(?=\s|$)|$)/gm, bs = [];
    let m, fin = 0;
    p.textContent = '';
    while ((m = re.exec(txt))) {
      const lead = m[0].length - m[0].trimStart().length, fr = m[0].trim();
      if (!fr) continue;
      p.append(txt.slice(fin, m.index + lead));
      const i = bs.length;
      const b = h('button.rub2__frase', { type: 'button', 'aria-pressed': marcadas.includes(i) ? 'true' : 'false', 'data-frase': i, text: fr });
      b.addEventListener('click', () => {
        const on = b.getAttribute('aria-pressed') === 'true';
        if (!on && bs.filter(y => y.getAttribute('aria-pressed') === 'true').length >= 2) { avisar(T('esp.rub.max2'), false); return; }
        b.setAttribute('aria-pressed', on ? 'false' : 'true');
        alCambiar();
      });
      bs.push(b); p.append(b);
      fin = m.index + lead + fr.length;
    }
    p.append(txt.slice(fin));
    const marcadasAhora = () => bs.map((b, i) => (b.getAttribute('aria-pressed') === 'true' ? i : -1)).filter(i => i >= 0);
    return { indices: marcadasAhora, textos: () => marcadasAhora().map(i => bs[i].textContent), cerrar: () => bs.forEach(b => { b.disabled = true; }) };
  }
  /* de quién es la tarea (la ficha del estudiante) */
  const duenoDe = x => { const g = S.tareas.find(y => y.tareas.some(z => z === x || z.tarea === x.tarea)); return g ? alumno(g.uid) : null; };
  function copiarEnlaceDe(a, btn) {
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    E.enlaceDe(a.uid).then(r => copiar(r.url).then(() => avisar(T('panel.copiado'), true), () => avisar(T('panel.copiarFallo', { url: r.url }), false)), fallo)
      .finally(() => { btn.removeAttribute('aria-busy'); btn.disabled = false; });
  }
  function comentarioHecho(x) {
    const c = x.comentario, r = c.rubrica, fr = c.frases || [], pts = puntosDe(r && r.m), nueva = !!(pts || fr.length);
    /* sin cuenta unida el estudiante aún no puede leer la corrección: se dice, con su enlace a mano (24-dic-2026) */
    const a = duenoDe(x), sinCuenta = !!(a && !registrado(a));
    return h('div.tk__hecho', { 'data-com-hecho': x.tarea },
      h('p.tk__h', null, ico('circle-check'), h('span', { text: T(sinCuenta ? 'esp.fi.comSinCuenta' : 'esp.fi.comEnviado', { nombre: (a && a.nombre) || '' }) })),
      sinCuenta ? h('div.btn-row', { 'data-com-enlace': '' }, boton('btn--secondary btn--sm', 'copy', T('esp.fi.enlaceCopiar'), { onclick: ev => copiarEnlaceDe(a, ev.currentTarget) })) : null,
      rubLinea(r, 'm'),
      fr.length ? h('p', { 'data-com-frases': '' }, h('b', { text: T('esp.rub.marcadas') + ': ' }), fr.flatMap((f, i) => [i ? ' ' : null, h('q.rub2__q', { lang: lenguaDe(x.tablero), text: f })])) : null,
      c.paso ? h('p', { 'data-com-paso': c.paso }, h('b', { text: T('esp.rub.paso') + ': ' }), h('span', { text: textoPaso(c.paso, fr.length) })) : null,
      c.escrito ? h('p', null, h('b', { text: (nueva ? T('esp.rub.msjHecho') : T('esp.fi.comEscrito')) + ': ' }), h('span', { text: c.escrito })) : null,
      rubLinea(r, 'e'),
      c.oral ? h('p', null, h('b', { text: T('esp.fi.comOral') + ': ' }), h('span', { text: c.oral })) : null,
      rubLinea(r, 'o'),
      pts ? h('p.rub__linea', { 'data-com-puntos': '', text: T('esp.rub.puntos', pts) }) : null,
      c.consolida ? h('p.tk__valida', null, ico('circle-check'), h('span', { text: T('esp3.com.validado') })) : null);
  }
  const BORR = t => 'la-com:' + t;
  function formComentario(x, abierto) {
    const id = 'c-' + x.tarea;
    let b = {}; try { b = JSON.parse(localStorage.getItem(BORR(x.tarea)) || '{}') || {}; } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    /* solo se valora lo que la entrega trae (Arley, 20-dic): la rúbrica aparece si hay texto o cuando llega el audio;
       sin producción propia queda solo el comentario general */
    const conTexto = !!String(x.reto || '').trim();
    const esc = h('textarea', { id: id + '-e', rows: 3, maxlength: 1500, placeholder: conTexto ? T('esp.rub.msjPh') : T('esp3.com.generalPh') });
    esc.value = b.e || '';
    let form, frases = null, paso = PASOS.includes(b.p) ? b.p : '';
    const nFr = () => (frases ? frases.indices().length : 0);
    const marcada = () => (form && !bloque.hidden ? leerRubrica(form) : {});
    const pasoAhora = () => (bloque.hidden ? '' : paso || pasoSugerido(marcada().m, nFr()));
    const pasos = h('div.rub2__pasos', { role: 'group', 'aria-label': T('esp.rub.paso') });
    /* el próximo paso ocupa una línea: se ve el sugerido y la lista solo se abre para cambiarlo */
    const pasoT = h('span', { 'data-paso-texto': '' }), cambiar = h('span.rub2__cambiar', { text: T('esp.rub.cambiar') });
    const pasoCaja = h('details.rub2__prox', null, h('summary', null, h('b', { text: T('esp.rub.paso') }), pasoT, cambiar), pasos);
    const total = h('span.rub2__pts', { 'data-rub-puntos': '', 'aria-live': 'polite' });
    function pintar() {
      const m = marcada().m, sug = pasoSugerido(m, nFr()), act = paso || sug, pts = puntosDe(m);
      pasos.textContent = '';
      PASOS.forEach(p => pasos.append(h('button.rub2__paso', { type: 'button', 'data-paso': p, 'aria-pressed': p === act ? 'true' : 'false',
        onclick: () => { paso = p; pintar(); guardar(); pasoCaja.open = false; pasoCaja.firstChild.focus(); } }, h('span', { text: textoPaso(p, nFr()) }), p === sug ? h('em', { text: T('esp.rub.sugerido') }) : null)));
      pasoT.textContent = act ? textoPaso(act, nFr()) : T('esp.rub.pasoVacio');
      total.textContent = pts ? T('esp.rub.puntos', pts) : '';
    }
    /* borrador: lo marcado y lo escrito no se pierden si la ficha se vuelve a pintar o se cierra la página */
    const guardar = () => { try {
      const r = marcada(), v = !!(form && form.querySelector('input[id$="-v"]:checked')), fr = frases ? frases.indices() : (b.fr || []);
      if (esc.value || Object.keys(r).length || v || fr.length || paso) localStorage.setItem(BORR(x.tarea), JSON.stringify({ e: esc.value, r, v, fr, p: paso }));
      else localStorage.removeItem(BORR(x.tarea));
    } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };
    const alCambiar = () => { pintar(); guardar(); };
    esc.addEventListener('input', guardar);
    const btn = boton('btn--primary btn--sm', 'send', T('esp.fi.comGuardar'), { type: 'submit' });
    /* validación explícita y separada (AUD-02): solo esta casilla da el tema por Consolidado; la rúbrica sola no basta si está incompleta */
    const valida = h('input', { type: 'checkbox', id: id + '-v', checked: b.v ? '' : null });
    valida.addEventListener('change', () => guardar());
    const cajaValida = h('div.tk__validar', null, valida, h('label', { for: id + '-v', title: T('esp3.com.validarAyuda'), text: T('esp3.com.validar') }));
    const bloque = h('div.rub2__bloque', { 'data-rub-bloque': '', hidden: conTexto ? null : '' },
      h('div.rub2__cab', null, h('b', { text: T('esp.rub.titulo') }), h('span.fx-meta', { text: T('esp.rub.ayuda') })),
      rubricaMision(id, b.r, alCambiar),
      pasoCaja);
    const msjT = h('span', { text: conTexto ? T('esp.rub.msj') : T('esp3.com.general') });
    const msj = h('details.rub2__msj', { open: !conTexto || b.e ? '' : null }, h('summary', null, msjT),
      h('label.visually-hidden', { for: id + '-e', text: conTexto ? T('esp.rub.msj') : T('esp3.com.general') }), esc);
    form = h('form.tk__com', { 'data-com': x.tarea, onsubmit: ev => { ev.preventDefault();
      comentar(x, esc.value, btn, form, marcada(), valida.checked, { frases: frases && !bloque.hidden ? frases.textos() : [], paso: pasoAhora() }, frases); } },
      bloque, msj, h('div.rub2__pie', null, cajaValida, total, btn));
    /* llega el audio: hay producción que valorar aunque no haya texto */
    form.mostrarOral = () => { if (!bloque.hidden) return; bloque.hidden = false; msjT.textContent = T('esp.rub.msj'); esc.placeholder = T('esp.rub.msjPh'); pintar(); };
    /* el bloque de corrección entrega aquí el párrafo con el texto del estudiante para volverlo tocable */
    form.frasesEn = p => { frases = frasesTocables(p, (b.fr || []).slice(0, 2), alCambiar);
      p.before(h('span.fx-meta.rub2__ayuda', { 'data-rub-ayuda': '', text: T('esp.rub.frasesAyuda') })); pintar(); };
    pintar();
    const hayRub = b.r && Object.keys(b.r).length;
    return h('details.tk__plegar', { open: abierto || b.e || hayRub || b.v || (b.fr || []).length ? '' : null },
      h('summary.btn.btn--secondary.btn--sm', null, ico('send'), h('span', { text: T('esp.fi.comAbrir') })), form);
  }
  /* Auditoría del 23-dic: la corrección usa los estados comunes de guardado, junto al botón (Guardando…, Pendiente de
     conexión, No se pudo guardar + Reintentar). Al guardarse, el formulario da paso a la corrección ya hecha. */
  async function comentar(x, escrito, btn, form, rubrica, consolida, mas, frases) {
    const hayRub = rubrica && Object.keys(rubrica).length, fr = (mas && mas.frases) || [];
    if (!escrito.trim() && !hayRub && !fr.length && !consolida) { avisar(T('esp.fi.comVacio'), false); return; }
    const paso = hayRub || fr.length ? (mas && mas.paso) || '' : '';
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    const escribir = () => E.comentarTarea(x.tarea, escrito, '', rubrica, consolida === true, { frases: fr, paso }).then(() => {
      x.comentario = { escrito: escrito.trim(), oral: '', rubrica: hayRub ? rubrica : null, frases: fr, paso, consolida: consolida === true };
      /* si la lista se volvió a leer mientras el formulario seguía abierto, la entrega vigente es otro objeto: también queda corregida */
      S.tareas.forEach(g => g.tareas.forEach(y => { if (y !== x && y.tarea === x.tarea) y.comentario = x.comentario; }));
      try { localStorage.removeItem(BORR(x.tarea)); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
      avisar(T('esp.fi.comGuardado'), true);
      if (frases) { frases.cerrar(); const ay = form.closest('li') && form.closest('li').querySelector('[data-rub-ayuda]'); if (ay) ay.remove(); }
      const caja = form && (form.closest('.tk__plegar') || form);
      if (caja && caja.isConnected) caja.replaceWith(comentarioHecho(x));
      /* la entrega se queda a la vista, pero las pestañas ya cuentan una menos por corregir y una más revisada */
      const nC = document.querySelector('#tv-corregir .seg__n'), nR = document.querySelector('#tv-revisadas .seg__n');
      if (nC) nC.textContent = String(entregasPorCorregir().length);
      if (nR) nR.textContent = String(S.tareas.reduce((n, g) => n + g.tareas.filter(hayComentario).length, 0));
    });
    try {
      if (window.LA_estadoGuardado) { if (!await estadoJunto(btn).guardar(escribir)) avisar(T('panel.error'), false); }
      else await escribir();
    } catch (e) { fallo(e); } finally { btn.removeAttribute('aria-busy'); btn.disabled = false; }
  }
  async function dejarTarea(a, tablero, btn, otra) {
    if (!a) { avisar(T('esp.te.err.estudiante'), false); focoEn('#te-est'); return; }
    if (!tablero) { avisar(T('esp.ag.err.tablero'), false); focoEn('#te-tablero'); return; }
    btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
    /* si el profe se va a otra parte mientras se guarda, al terminar no se lo devuelve a Tareas (la falla de CI del 21-dic:
       el cambio de dirección tardío pisaba la ficha que ya había abierto) */
    const hashAntes = location.hash;
    /* estados comunes de guardado junto al botón; crear una tarea no queda en cola (falla a los 12 s): sin «Pendiente» */
    const est = window.LA_estadoGuardado ? estadoJunto(btn) : null;
    try {
      let r = null, error = null;
      /* si ya tiene esa tarea por hacer, se copia el mismo enlace: otra igual le saldría repetida en su perfil */
      const ya = tareasDe(a.uid).find(x => x.para && !x.entregada && x.tablero === tablero);
      const crear = () => (ya ? Promise.resolve({ codigo: ya.tarea, url: window.LA_TAREAS.url(tablero, ya.tarea) }) : window.LA_TAREAS.crear(tablero, '', a.uid)).then(v => { r = v; }, e => { error = e; throw e; });
      if (est) { if (!await est.guardar(crear, { sinCola: true, reintentar: false })) throw error || new Error('tarea'); }
      else await crear();
      copiar(r.url).then(() => avisar(T('esp.fi.tareaHecha', { nombre: a.nombre || '' }), true),
        () => avisar(T('esp.fi.tareaNoCopia', { url: r.url }), false));
      S.tareas = await E.tareasPorEstudiante().catch(() => S.tareas);
      /* la nueva queda en Pendientes, a la vista (una corrección pedida de nuevo, también) */
      tareasVista = 'pendientes'; tareaFoco = r.codigo || null;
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

  /* desde la ficha: abre la pestaña con el grupo de ese estudiante a la vista */
  let enfocar = null, tareaPre = null;

  /* ========== Inicio del profe (revisión del 20-dic-2026): lo inmediato, hecho con lo que ya existe ========== */
  const ini = $('[data-esp-inicio]');
  let nombreProfe = (() => { try { const p = JSON.parse(localStorage.getItem('la-perfil') || 'null') || {}; return p.nombre || p.nombreGoogle || ''; } catch (e) { return ''; } })();
  function saludo() {
    const hr = new Date().getHours(), k = hr < 12 ? 'esp2.ini.dias' : hr < 19 ? 'esp2.ini.tardes' : 'esp2.ini.noches';
    const n = String(nombreProfe || '').trim().split(/\s+/)[0];
    if (!n) return T(k);
    const [antes, despues] = T(k + 'N', { nombre: '\u0001' }).split('\u0001');
    return [antes, h('em', { text: n + (despues || '') })];
  }
  /* Inicio «Preparar la clase» (Arley, 25-dic-2026): un estudiante a la vez con lo que hace falta para empezar su clase;
     debajo, lo que espera corrección y a quién conviene acompañar. El estudiante elegido se recuerda mientras dure la página. */
  let iniUid = null;
  const primerNombre = n => String(n || '').trim().split(/\s+/)[0] || '—';
  const diasDesde = t => Math.floor((Date.now() - t) / 864e5);
  /* la primera frase del objetivo del catálogo: lo demás (criterio de logro, ampliación) está en la ficha del tablero */
  const objetivoCorto = c => String((c && c.objetivo) || '').split(/\. |; /)[0].replace(/\.$/, '');
  const fotosHechas = {};   /* la foto ya cargada se reutiliza al repintar: no parpadea */
  function fotoTablero(n) {
    if (fotosHechas[n] && !fotosHechas[n].isConnected) return fotosHechas[n];
    const c = P.CAT[n], caja = h('div.ini-foto', { 'aria-hidden': 'true' });
    if (!c || !c.foto) return caja;
    const u = (w, q) => c.foto.split('?')[0] + '?auto=format&fit=crop&w=' + w + '&q=' + (q || 70);
    /* en computador la foto mide 400 px de ancho (perfiles.css) */
    const img = h('img', { alt: '', decoding: 'async', srcset: u(480) + ' 480w, ' + u(800) + ' 800w, ' + u(1200, 60) + ' 1200w, ' + u(1600, 60) + ' 1600w', sizes: '(max-width: 959px) calc(100vw - 40px), 400px', src: u(800) });
    img.addEventListener('error', () => { img.remove(); delete fotosHechas[n]; }, { once: true });
    caja.append(img); fotosHechas[n] = caja;
    return caja;
  }
  /* orden de los estudiantes: clase preparada, tablero sin terminar, y los demás por lo último que hicieron */
  function ordenInicio() {
    const f = a => { const p = asignadoDe(a.uid), x = enCurso(a.uid); return p ? [2, p.t || 0] : x ? [1, x.t || 0] : [0, ultimaActividad(a.uid)]; };
    return S.lista.map(a => ({ a, o: f(a) })).sort((p, q) => q.o[0] - p.o[0] || q.o[1] - p.o[1]).map(y => y.a);
  }
  function tarjetaClase(a) {
    const uid = a.uid, prep = asignadoDe(uid), curso = enCurso(uid), con = '.html?con=' + encodeURIComponent(uid);
    const sug = prep || curso ? null : sugerir(a, {}, true).tablero || null;
    const n = prep ? prep.tablero : curso ? curso.tablero : sug, c = P.CAT[n];
    const enEste = curso && curso.tablero === n, otro = prep && curso && !enEste ? curso : null;
    const ult = tablerosDe(uid)[0];
    const act = x => x.paso && x.de ? T('esp2.act', { a: Math.min(x.paso, x.de), b: x.de }) : null;
    const filas = [];
    const fila = (clave, dt, dd, attrs) => filas.push(h('dt', { text: dt }), h('dd', Object.assign({ ['data-ini-' + clave]: '' }, attrs), dd));
    const propio = prep ? String(prep.objetivo || '').trim() : '', obj = propio || objetivoCorto(c);
    if (obj) fila('objetivo', T(propio ? 'esp7.tuObjetivo' : 'esp8.ini.alTerminar'), obj, propio ? null : { lang: 'es' });
    if (ult) {
      const mismo = ult.tablero === n;
      fila('ultima', T('esp8.ini.ultimaVez'), [mismo ? null : tituloTablero(ult.tablero, ult.titulo),
        h('span', { text: (mismo ? '' : ' · ') + [ult.completo ? T('esp.av.completo') : act(ult), ult.t ? fecha(ult.t) : null].filter(Boolean).join(' · ') })].filter(Boolean));
    }
    if (prep && String(prep.actividad || '').trim()) fila('actividad', T('esp3.prep.actividad'), String(prep.actividad).trim());
    const nota = prep ? unirNota(String(prep.notaProx || ''), String(prep.nota || '').trim()).trim() : '';
    if (nota) fila('nota', T('esp3.prep.nota'), nota);
    const revisar = prep && (propio || prep.actividad) && prep.t && prep.actualizada && prep.actualizada <= prep.t;
    /* los errores de la última tarea que entregó, tal como los escribió */
    const hecha = tareasDe(uid).filter(x => x.entregada).sort((x, y) => (y.fecha || 0) - (x.fecha || 0))[0];
    const errs = hecha ? (hecha.errores || []).filter(e => e && e.escrito && e.correcto).slice(0, 3) : [];
    const lg = hecha ? hecha.lengua || lenguaDe(hecha.tablero) : null;
    const preparar = attrs => h('button.btn.btn--primary', Object.assign({ type: 'button', onclick: () => abrirSelector(a) }, attrs), h('span', { text: T('esp3.prepararClase') }));
    const accion = prep || curso
      ? h('a.btn.btn--primary', { href: n + con, 'data-ini-clase': n, 'aria-label': T('esp.med.continuar_aria', { tablero: tituloDe(n), nombre: a.nombre || '' }) }, ico('play'),
        h('span', { text: T(enEste ? 'esp2.continuarClase' : 'esp3.prep.comenzar') }))
      : preparar({ 'data-ini-preparar': uid });
    return h('section.ini-clase', { 'data-ini-destacado': uid, 'aria-labelledby': 'ini-clase-t' }, fotoTablero(n),
      h('div.ini-clase__tx', null,
        h('div', null,
          h('h3.ini-clase__t', { id: 'ini-clase-t', tabindex: '-1' }, h('span', { text: T('esp8.ini.claseCon', { nombre: a.nombre || '—' }) + ' ' }), a.nivel ? h('span.nv-tag', { 'data-nv': a.nivel, text: a.nivel }) : null),
          h('p.ini-clase__m', null, n ? tituloTablero(n) : null,
            h('span', { text: (n ? ' · ' : '') + T(prep ? 'esp8.ini.preparada' : curso ? 'esp8.ini.sinTerminar' : n ? 'esp8.ini.sugerido' : 'esp8.ini.sinTablero') }))),
        filas.length ? h('dl.ini-clase__dl', null, filas) : null,
        revisar ? h('p.fx-revisar', { role: 'note' }, ico('alert-circle'), h('span', { text: T('esp7.revisar') })) : null,
        errs.length ? h('div.ini-errs', { 'data-ini-errores': '' }, h('h4', { text: T('esp8.ini.errores') }),
          h('ul', null, errs.map(e => h('li', { lang: lg }, h('span.visually-hidden', { lang: document.documentElement.lang, text: T('panel.escribio') + ': ' }), h('del', { text: e.escrito }),
            h('span', { 'aria-hidden': 'true', text: ' → ' }), h('span.visually-hidden', { lang: document.documentElement.lang, text: T('panel.correcto') + ': ' }), h('ins', { text: e.correcto }))))) : null,
        h('div.ini-clase__acc', null, accion,
          h('a.enlace-btn', { href: '#e=' + encodeURIComponent(uid), 'data-ini-ficha': uid }, h('span', { text: T('esp3.ini.verFicha') }))),
        otro ? h('p.ini-clase__m', { 'data-ini-otro': otro.tablero }, h('span', { text: T('esp8.ini.quedo') + ' ' }),
          h('a', { href: otro.tablero + con }, tituloTablero(otro.tablero, otro.titulo)), h('span', { text: act(otro) ? ' · ' + act(otro) : '' })) : null));
  }
  /* a quién conviene acompañar: un mes sin actividad, la última tarea sin entregar desde hace dos semanas, o sin primer tablero */
  function porAcompanar() {
    const l = [];
    S.lista.forEach(a => {
      const uid = a.uid, act = ultimaActividad(uid), prep = asignadoDe(uid), x = ultimaTarea(tareasDe(uid)), curso = enCurso(uid);
      const falta = x && !x.entregada && Date.now() - (x.creada || 0) >= DIAS14 ? x : null;
      if (act && Date.now() - act >= DIAS30 && !(prep && Date.now() - (prep.t || 0) < DIAS30)) l.push({ a, tipo: 'dormido', t: act, curso });
      else if (falta) l.push({ a, tipo: 'tarea', t: falta.creada || 0, x: falta });
      else if (!act && !prep) l.push({ a, tipo: 'nuevo', t: Infinity });
    });
    return l.sort((p, q) => p.t - q.t || 0);
  }
  const filaIni = (attrs, nombre, linea, accion) => h('li.ini-fila', attrs, h('div.ini-fila__q', null, h('span.ini-fila__t', { text: nombre || '—' }), h('span.ini-fila__m', null, linea)), accion);
  function bloqueIni(clave, titulo, n, ...cuerpo) {
    return h('section.ini-col', { ['data-ini-' + clave]: '', 'aria-labelledby': 'ini-' + clave }, h('h3.ini-col__t', { id: 'ini-' + clave, text: titulo + ' · ' + n }), ...cuerpo);
  }
  /* de qué datos salió lo que se ve en el Inicio: al volver a la sección solo se arma otra vez si algo cambió */
  let inicioDe = null;
  const firmaInicio = () => [datos(), document.documentElement.lang, saludo(), new Date().toDateString()].join('|');
  function pintarInicio(animar) {
    if (!S.listo || !ini) return;
    inicioDe = firmaInicio();
    ini.textContent = '';
    const cab = h('div.sec-cab.ini-cab', null, h('div', null, h('h2.esp__h', { tabindex: '-1' }, h('span', null, saludo())), h('p.esp__lead', { text: T('esp2.ini.lead') })));
    const franja = h('div.franja', null, cab);   /* el saludo va sobre el azul; la clase, en la hoja que sobresale */
    ini.append(franja);
    if (!S.lista.length) {
      /* sin estudiantes: nada de números en cero, solo cómo empezar */
      ini.append(vacioFoto('section', { 'data-ini-vacio': '' }, 'hero-profe-1100',
        h('h3.vz__t', { text: T('esp2.ini.primera') }),
        h('div.btn-row', null, irAgregar(),
          h('a.btn.btn--secondary.btn--sm', { href: 'tableros.html' }, ico('layout-grid'), h('span', { text: T('esp2.ini.explorar') })))));
      return;
    }
    /* buscar un estudiante y abrir su tablero desde ahí: escribir el nombre + un clic */
    const qIni = h('input', { id: 'ini-q', type: 'search', autocomplete: 'off', placeholder: T('esp3.ini.buscar'), 'aria-label': T('esp3.ini.buscar') });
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
    qIni.addEventListener('focus', pintarRes);
    qIni.addEventListener('keydown', ev => { if (ev.key === 'Enter') { const b = resIni.querySelector('[data-ini-abrir], .ini-res__n'); if (b) { ev.preventDefault(); b.click(); } } });
    cab.append(h('div.field.al-filtros__q.ini-q', null, ico('search'), qIni, resIni));

    /* con quién es la clase: seis a la vista; el elegido se ve siempre, aunque venga de más atrás en la lista */
    const orden = ordenInicio();
    let elegido = orden.find(a => a.uid === iniUid) || orden[0];
    const chips = orden.slice(0, 6);
    if (!chips.includes(elegido)) chips[chips.length - 1] = elegido;
    const hueco = h('div.ini-hueco', null, tarjetaClase(elegido));
    const elegir = h('div.ini-chips', { role: 'group', 'aria-label': T('esp8.ini.conQuien') }, chips.map(a => h('button.ini-chip', {
      type: 'button', 'data-ini-chip': a.uid, 'data-ini-curso': enCurso(a.uid) ? a.uid : null, 'aria-pressed': a === elegido ? 'true' : 'false', title: a.nombre || null,
      onclick: ev => {
        if (a === elegido) return;
        elegido = a; iniUid = a.uid;
        elegir.querySelectorAll('.ini-chip').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget ? 'true' : 'false'));
        hueco.replaceChildren(tarjetaClase(a));
        entrar(hueco.firstElementChild);
      } }, avatar(a.nombre), h('span', { text: chips.some(b => b !== a && primerNombre(b.nombre) === primerNombre(a.nombre)) ? a.nombre : primerNombre(a.nombre) }))),
      /* «Ver todos» lleva a la lista completa, sin filtros puestos (Arley, 23-dic). El número es el de todos los estudiantes. */
      S.lista.length > 6 ? h('a.enlace-btn', { href: '#estudiantes', 'data-ini-todos': '', onclick: () => { Object.assign(filtro, { q: '', idioma: '', nivel: '', ver: '' }); guardarFiltro(); if (!fichaDe) pintarLista(false); } },
        h('span', { text: T('esp2.verTodos', { n: S.lista.length }) }), ico('chevron-right')) : null);

    /* Cuarta auditoría AUD4-01: una fila por estudiante; «Corregir» abre la entrega que más espera y la línea dice cuántas
       tiene y de qué tableros */
    const porCorr = entregasPorCorregir(), porEst = [];
    porCorr.forEach(y => { let g = porEst.find(z => z.a.uid === y.a.uid); if (!g) porEst.push(g = { a: y.a, l: [] }); g.l.push(y.x); });
    const corr = porEst.length ? bloqueIni('revisar', T('esp8.ini.porCorregir'), porCorr.length,
      h('ul.ini-filas', null, porEst.slice(0, 5).map(({ a, l }) => filaIni({ 'data-ini-corregir': l[0].tarea, 'data-ini-n': String(l.length) }, a.nombre,
        l.length === 1 ? [tituloTablero(l[0].tablero), h('span', { text: ' · ' + T('esp.te.entregada', { fecha: fecha(l[0].fecha) }) })]
          : [h('span', { text: T('esp3.ini.nEntregas', { n: l.length }) + ' · ' + l.map(x => tituloDe(x.tablero)).join(', ') })],
        h('a.btn.btn--secondary.btn--sm', { href: '#t=' + encodeURIComponent(l[0].tarea), 'aria-label': T('esp2.corregir') + ': ' + (a.nombre || '') }, h('span', { text: T('esp2.corregir') }))))),
      porEst.length > 5 ? h('a.enlace-btn', { href: '#tareas' }, h('span', { text: T('esp2.verTodos', { n: porCorr.length }) }), ico('chevron-right')) : null) : null;
    const ac = porAcompanar();
    const acomp = ac.length ? bloqueIni('acompanar', T('esp8.ini.acompanar'), ac.length,
      h('ul.ini-filas', null, ac.slice(0, 5).map(y => {
        const b = (clave, onclick) => h('button.btn.btn--secondary.btn--sm', { type: 'button', onclick, 'aria-label': T(clave) + ': ' + (y.a.nombre || '') }, h('span', { text: T(clave) }));
        const at = { 'data-ini-acompanar-de': y.a.uid, 'data-tipo': y.tipo };
        if (y.tipo === 'tarea') return filaIni(at, y.a.nombre, [h('span', { text: T('esp8.ini.tareaEspera', { n: diasDesde(y.t) }) + ' · ' }), tituloTablero(y.x.tablero)], b('esp8.ini.copiar', () => copiarTarea(y.x)));
        if (y.tipo === 'nuevo') return filaIni(at, y.a.nombre, T('esp8.ini.sinPrimero'), b('esp3.prepararClase', () => abrirSelector(y.a)));
        return filaIni(at, y.a.nombre, [h('span', { text: T('esp3.dormido', { n: diasDesde(y.t) }) }), ...(y.curso ? [h('span', { text: ' · ' }), tituloTablero(y.curso.tablero, y.curso.titulo)] : [])],
          y.curso ? h('a.btn.btn--secondary.btn--sm', { href: y.curso.tablero + '.html?con=' + encodeURIComponent(y.a.uid), 'aria-label': T('esp3.retomar') + ': ' + (y.a.nombre || '') }, h('span', { text: T('esp3.retomar') }))
            : b('esp3.prepararClase', () => abrirSelector(y.a)));
      })),
      ac.length > 5 ? h('p.ini-fila__m', { text: T('esp8.ini.yMas', { n: ac.length - 5 }) }) : null) : null;
    const vis = [corr, acomp].filter(Boolean);
    const cols = h('div.ini-cols' + (vis.length === 1 ? '.ini-cols--1' : ''), null, vis.length ? vis : h('p.ini-nada', { 'data-ini-nada': '', text: T('esp3.ini.nada') }));
    franja.append(elegir);
    ini.append(hueco, cols);
    if (animar) cascada([hueco, ...cols.children]);
  }
  let focoTrasLista = null;
  /* todas las entregas que esperan corrección, de la más antigua a la más reciente (la que más espera, primero) */
  const entregasPorCorregir = () => S.tareas.flatMap(g => g.tareas.filter(x => x.entregada && !hayComentario(x)).map(x => ({ a: alumno(g.uid) || { uid: g.uid, nombre: g.nombre }, x })))
    .sort((p, q) => (p.x.fecha || 0) - (q.x.fecha || 0));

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
    const fCom = corr.querySelector && corr.querySelector('form.tk__com'), pReto = li.querySelector('.tk__reto p');
    if (fCom && fCom.frasesEn && pReto) fCom.frasesEn(pReto);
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
        onclick: () => { tareasVista = v; tareaFoco = null; if (tareaDeHash()) { try { history.replaceState(history.state, '', location.pathname + location.search + '#tareas'); } catch (e) { /* el navegador no lo admite: no es imprescindible */ } } pintarTareas(false); focoEn('#tv-' + v); entrar(te.querySelector('.te-vista'), 0, 6); },
        onkeydown: ev => { const i = TV.indexOf(v), j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TV.length - 1 }[ev.key]; if (j == null) return; ev.preventDefault(); document.getElementById('tv-' + TV[(j + TV.length) % TV.length]).click(); } },
      v === 'crear' ? ico('plus') : null, h('span', { text: T('esp2.tv.' + v) }), n[v] != null ? h('span.seg__n', { text: String(n[v]) }) : null)));
    const vf = volverFicha && cod ? alumno(volverFicha.uid) : null;
    te.append(h('div.sec-cab', null, h('div', null,
      vf ? h('a.enlace-btn.te-volver', { href: '#e=' + encodeURIComponent(vf.uid), 'data-volver-ficha': vf.uid }, ico('chevron-left'), h('span', { text: T('esp3.volverA', { nombre: vf.nombre || '' }) })) : null,
      h('h2.esp__h', { text: T('esp.tab.tareas') })), seg));
    const vista = h('div.te-vista', { role: 'tabpanel', 'aria-labelledby': 'tv-' + tareasVista, 'data-tv': tareasVista });
    te.append(vista);
    if (!S.lista.length) vista.append(vacioFoto('div', { 'data-te-vacio': '' }, 'pal-lengua-1100', h('p.vz__p', { text: T('esp.te.sinAlumnos') }), h('div.btn-row', null, irAgregar())));
    else if (tareasVista === 'crear') vista.append(formCrear());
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

  /* ---------- «Mi cuenta» → assets/panel-cuenta.js ---------- */
  let cuentaMod = null;
  function cuenta() {
    return cuentaMod || (cuentaMod = window.LA_PANEL_CUENTA({ T, avisar, may, caja: $('[data-esp-cuenta]'),
      alCambiarNombre: v => { nombreProfe = v; if (S.listo) pintarInicio(false); } }));
  }

  /* ---------- arranque ---------- */
  document.addEventListener('la:idioma', () => {
    cuenta().pintar();
    if (!S.listo) return;
    if (fichaDe && alumno(fichaDe) && ficha) construirFicha(alumno(fichaDe)); else if (!fichaDe) pintarLista(false);
    pintarInicio(false); pintarTareas(false);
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
  function guardarCache(uid) { try { localStorage.setItem(CACHE, '{"uid":' + JSON.stringify(uid) + ',"S":' + datos() + '}'); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } }
  function pintarTodo(animar) {
    estado.hidden = true; estado.classList.add("con-datos"); caja.hidden = false;
    if (fichaDe && alumno(fichaDe)) { if (!ficha) fichaTab = fichaTabDeHash(); pintarFicha(false); } else { fichaDe = null; pintarLista(animar); }
    if (actual === 'inicio') pintarInicio(animar);
    if (actual === 'tareas') pintarTareas(animar);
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
  P.listo.then(r => cuenta().alDia(r && r.usuario), () => {});
  P.listo.then(r => { const antes = previo ? datos() : null; return cargarTodo().then(() => {
    if (r && r.usuario) guardarCache(r.usuario.uid);
    /* con lo guardado ya en pantalla, solo se repinta si algo cambió (no se pierde lo que se está escribiendo) */
    if (!previo || datos() !== antes) pintarTodo(!previo);
    if (r && r.usuario) yoUid = r.usuario.uid;
    /* quien eliminó su cuenta: se limpia lo que esa cuenta no alcanzaba y se le dice al profe por qué ya no está en su lista */
    if (E.limpiarBajas) E.limpiarBajas().then(l => { if (!l.length) return;
      avisar(l.length === 1 ? T('cta.baja1', { nombre: l[0] }) : T('cta.bajas', { nombres: l.join(', ') }), false); ponerAlDia(); }, e => console.warn(e));
    if (r && r.perfil && (r.perfil.nombre || r.perfil.nombreGoogle) && (r.perfil.nombre || r.perfil.nombreGoogle) !== nombreProfe) {
      nombreProfe = r.perfil.nombre || r.perfil.nombreGoogle; if (actual === 'inicio') pintarInicio(false); }
    /* al volver a esta pestaña del navegador, los datos se ponen al día sin parpadeo */
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') ponerAlDia(); });
  }); }).catch(e => { console.warn(e); if (previo) return; estado.classList.add('panel__estado--error'); estado.removeAttribute('data-i18n'); estado.textContent = T(navigator.onLine === false ? 'panel.sinConexion' : 'panel.errorCarga'); estado.append(window.LA_FB.botonRecargar('btn btn--secondary btn--sm')); window.addEventListener('online', () => location.reload(), { once: true }); });
})();
