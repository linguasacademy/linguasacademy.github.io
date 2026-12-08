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
    if (/^#e=/.test(x)) return 'estudiantes';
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
  addEventListener('hashchange', () => { const n = deHash(); if (n) mostrar(n); verFicha(fichaDeHash(), false); });
  mostrar(deHash() || 'estudiantes');

  /* ---------- Estudiantes ---------- */
  const caja = $('[data-esp-estudiantes]');
  const estado = $('[data-esp-estado]');
  let inv = null, lista = [];
  const fichaDeHash = () => { const m = /^#e=([A-Za-z0-9_-]{1,128})$/.exec(location.hash || ''); return m ? m[1] : null; };
  let fichaDe = fichaDeHash();   /* uid del estudiante cuya ficha está abierta (#e=<uid>) */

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
        a.unido ? h('span.al__meta', { text: T(a.manual && !a.cuenta ? 'esp.al.sinCuenta' : 'esp.al.unido', { fecha: fecha(a.unido) }) }) : null),
      selector(a, 'idioma', IDIOMAS.map(l => [l, may(T('cat.idioma.' + l))]), T('esp.al.idioma')),
      selector(a, 'nivel', NIVELES.map(n => [n, n]), T('esp.al.nivel')),
      boton('btn--secondary btn--sm al__ficha', null, T('esp.fi.ver'),
        { 'aria-label': T('esp.fi.ver_aria', { nombre: a.nombre || '' }), 'data-foco': 'ficha-' + a.uid, onclick: () => verFicha(a.uid, true) }),
      boton('btn--ghost btn--sm btn--peligro-t al__quitar', 'user-minus', T('esp.al.quitar'),
        { 'aria-label': T('esp.al.quitar_aria', { nombre: a.nombre || '' }), 'data-foco': 'quitar-' + a.uid, onclick: () => quitar(a) }));
  }

  function pintar() {
    if (!inv) return;
    if (fichaDe && lista.some(a => a.uid === fichaDe)) return pintarFicha();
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

  /* ---------- ficha del estudiante ---------- */
  let datosFicha = null, notaFicha = '', avanceFicha = null, enlaceFicha = null;
  function verFicha(uid, empujar) {
    if (uid === fichaDe) return;
    fichaDe = uid; datosFicha = null;
    if (empujar) { try { history.pushState(history.state, '', location.pathname + location.search + (uid ? '#e=' + uid : '#estudiantes')); } catch (e) {} }
    pintar();
    if (!uid) focoEn('[data-foco="ficha-' + CSS.escape(volviendoDe || '') + '"]');
  }
  let volviendoDe = null;
  async function pintarFicha() {
    const uid = fichaDe;
    const a = lista.find(x => x.uid === uid);
    if (!datosFicha || datosFicha.alumno.uid !== uid) {
      caja.textContent = '';
      caja.append(h('p.panel__estado', { role: 'status', text: T('panel.cargando') }));
      try { [datosFicha, notaFicha, avanceFicha, enlaceFicha] = await Promise.all([E.ficha(uid), E.nota(uid), E.avance(uid), E.enlaceDe(uid).catch(() => null)]); } catch (e) { return fallo(e); }
      if (fichaDe !== uid) return;
    }
    const d = datosFicha;
    const item = (c, conNota) => h('li.fi__item', null,
      h('span.fi__cuando', { text: E.fechaLocal(c.inicio, c.zona) }),
      h('span.fi__tablero', { lang: lenguaDe(c.tablero), text: tituloDe(c.tablero) }),
      conNota && c.nota ? h('span.fi__nota', { text: c.nota }) : null);
    const bloque = (titulo, attr, items, vacio) => h('section.fi__bloque', { [attr]: '' },
      h('h3.fi__h', { text: titulo }),
      items.length ? h('ul.fi__lista', null, items) : h('p.fi__vacio', { text: vacio }));
    const area = h('textarea', { id: 'fi-nota', maxlength: 4000, rows: 5, 'aria-describedby': 'fi-nota-ayuda' });
    area.value = notaFicha;
    const conPractica = new Set(Array.isArray(window.PRACTICA_INDICE) ? window.PRACTICA_INDICE : []);
    const opciones = Object.entries(P.CAT).filter(([n]) => conPractica.has(n));
    const selT = h('select', { id: 'fi-tablero' }, h('option', { value: '', text: '—' }),
      opciones.map(([n, c]) => h('option', { value: n, text: c.nivel + ' · ' + c.titulo })));
    caja.textContent = '';
    caja.append(h('div.fi', { 'data-ficha': uid },
      h('button.td__volver.fi__volver', { type: 'button', 'data-fi-volver': '', onclick: () => { volviendoDe = uid; verFicha(null, true); } },
        P.icono('arrow-left'), h('span', { text: T('esp.fi.volver') })),
      h('div.fi__cab', null,
        h('h2.esp__h', { tabindex: '-1', text: a.nombre || '—' }),
        h('p.al__meta', null, [a.idioma ? may(T('cat.idioma.' + a.idioma)) : null, a.nivel || null, a.unido ? T(a.manual && !a.cuenta ? 'esp.al.sinCuenta' : 'esp.al.unido', { fecha: fecha(a.unido) }) : null].filter(Boolean).join(' · '))),
      h('section.fi__enlace', { 'data-fi-enlace': '', 'data-codigo': enlaceFicha ? enlaceFicha.codigo : '' },
        h('div.fi__enlace-txt', null,
          h('h3.fi__h', { text: T('esp.fi.enlace') }),
          h('p.hint', { text: T('esp.fi.enlaceTexto') }),
          h('p.fi__estado', { 'data-fi-registro': '', text: a.cuenta ? T('esp.fi.enlaceUnido', { nombre: a.cuentaNombre || a.nombre || '' }) : T('esp.fi.enlaceSinRegistro') })),
        h('div.btn-row', null,
          boton('btn--primary btn--sm', 'copy', T('esp.fi.enlaceCopiar'), { 'data-foco': 'fi-enlace-copiar', disabled: enlaceFicha ? null : '', onclick: () => copiarEnlaceFicha() }),
          boton('btn--ghost btn--sm', 'refresh-cw', T('esp.fi.enlaceCambiar'), { 'data-foco': 'fi-enlace-cambiar', onclick: () => cambiarEnlaceFicha(uid) }))),
      h('div.fi__cols', null,
        bloque(T('esp.fi.proximas'), 'data-fi-proximas', d.proximas.map(c => item(c, false)), T('esp.fi.sinProximas')),
        bloque(T('esp.fi.hechas'), 'data-fi-hechas', d.hechas.map(c => item(c, true)), T('esp.fi.sinHechas')),
        bloque(T('esp.fi.entregas'), 'data-fi-entregas', d.entregas.map(e => h('li.fi__item', null,
          h('span.fi__cuando', { text: fecha(e.fecha) }),
          h('span.fi__tablero', { lang: lenguaDe(e.tablero), text: tituloDe(e.tablero) }),
          h('span.fi__pt', null, h('span', { 'aria-hidden': 'true', text: e.aciertos + '/' + e.total }),
            h('span.visually-hidden', { text: T('esp.fi.puntaje', { a: e.aciertos, b: e.total }) })))), T('esp.fi.sinEntregas'))),
      graficos(avanceFicha),
      h('form.fi__nota', { onsubmit: ev => { ev.preventDefault(); guardarNotaFicha(uid, area.value); } },
        h('div.field', null,
          h('label', { for: 'fi-nota', text: T('esp.fi.nota') }),
          h('p.hint', { id: 'fi-nota-ayuda', text: T('esp.fi.notaAyuda') }),
          area),
        boton('btn--secondary btn--sm', null, T('esp.fi.guardarNota'), { type: 'submit' })),
      opciones.length ? h('form.fi__tarea', { onsubmit: ev => { ev.preventDefault(); dejarTarea(a, selT.value); } },
        h('h3.fi__h', { text: T('esp.fi.tarea') }),
        h('div.fi__tarea-fila', null,
          h('div.field', null, h('label', { for: 'fi-tablero', text: T('esp.fi.tareaTablero') }), selT),
          boton('btn--primary btn--sm', null, T('esp.fi.tareaCrear'), { type: 'submit' }))) : null));
    const t2 = caja.querySelector('.fi__cab h2');
    if (document.activeElement === document.body || !caja.contains(document.activeElement)) t2.focus({ preventScroll: true });
  }
  /* ---------- gráficos de avance (SVG; un solo tono, sin animación) ---------- */
  const SVG = 'http://www.w3.org/2000/svg';
  function s(tag, attrs, ...hijos) {
    const e = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs || {})) if (v != null) e.setAttribute(k, String(v));
    hijos.flat(Infinity).forEach(c => c != null && e.append(typeof c === 'string' ? document.createTextNode(c) : c));
    return e;
  }
  let nGraf = 0;
  const tipoNombre = x => { const k = 'panel.tipo.' + x; const v = T(k); return v === k || v === 'undefined' ? T('panel.tipo.otro') : v; };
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
    return figura('serie', T('esp.av.serie'), desc, id => {
      const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'gf__svg', role: 'img', 'aria-labelledby': id + '-t ' + id + '-d' },
        [0, 50, 100].map(p => [s('line', { x1: L, x2: W - R, y1: Y(p), y2: Y(p), class: 'gf__rejilla' }),
          s('text', { x: L - 8, y: Y(p) + 4, 'text-anchor': 'end', class: 'gf__eje' }, p + ' %')]),
        n > 1 ? s('polyline', { points: serie.map(d => X(d.fecha) + ',' + Y(d.pct)).join(' '), class: 'gf__linea' }) : null,
        serie.map(d => s('circle', { cx: X(d.fecha), cy: Y(d.pct), r: 5, class: 'gf__punto', tabindex: '-1' },
          s('title', null, fecha(d.fecha) + ' · ' + tituloDe(d.tablero) + ': ' + d.pct + ' %'))),
        s('text', { x: X(x0), y: H - 8, 'text-anchor': n === 1 ? 'middle' : 'start', class: 'gf__eje' }, fecha(x0)),
        n > 1 ? s('text', { x: X(x1), y: H - 8, 'text-anchor': 'end', class: 'gf__eje' }, fecha(x1)) : null);
      return svg;
    }, tabla([T('esp.av.col.fecha'), T('esp.av.col.tablero'), T('esp.av.col.puntaje')], serie.map(d => [fecha(d.fecha), tituloDe(d.tablero), d.pct + ' %'])));
  }
  function graficoNiveles(porNivel) {
    return figura('niveles', T('esp.av.niveles'), null,
      h('ul.gf__niveles', null, Object.entries(porNivel).map(([nv, v]) => {
        const t = v.vistos.length + v.faltan.length, pct = t ? Math.round(100 * v.vistos.length / t) : 0;
        const barra = h('span.gf__pista', { 'aria-hidden': 'true' }, h('i', { style: 'width:' + pct + '%' }));
        return h('li.gf__nivel', null,
          h('div.gf__nivel-cab', null, h('b', { text: nv }), h('span', { text: T('esp.av.nivelN', { v: v.vistos.length, t }) })),
          barra,
          h('ul.gf__chips', null, v.vistos.map(n => h('li', { lang: lenguaDe(n), text: tituloDe(n) }))),
          v.faltan.length ? h('details.gf__faltan', null, h('summary', { text: T('esp.av.faltan', { n: v.faltan.length }) }),
            h('ul.gf__chips.gf__chips--faltan', null, v.faltan.map(n => h('li', { lang: lenguaDe(n), text: tituloDe(n) })))) : null);
      })));
  }
  function graficoTipos(porTipo) {
    return figura('tipos', T('esp.av.tipos'), T('esp.av.tiposDesc'),
      h('ul.gf__barras', null, porTipo.map(x => {
        const pct = Math.round(100 * x.a / x.b);
        return h('li.gf__barra', { 'data-tipo': x.tipo },
          h('span.gf__barra-t', { text: tipoNombre(x.tipo) }),
          h('span.gf__pista', { 'aria-hidden': 'true' }, h('i', { style: 'width:' + Math.max(pct, 1) + '%' })),
          h('span.gf__barra-v', { text: x.a + '/' + x.b + ' · ' + pct + ' %' }));
      })),
      tabla([T('esp.av.col.tipo'), T('esp.av.col.aciertos'), '%'], porTipo.map(x => [tipoNombre(x.tipo), x.a + '/' + x.b, Math.round(100 * x.a / x.b) + ' %'])));
  }
  function graficos(av) {
    const caja = h('section.fi__avance', { 'data-fi-avance': '', 'aria-labelledby': 'fi-av-t' }, h('h3.fi__h', { id: 'fi-av-t', text: T('esp.av.titulo') }));
    if (!av) return caja;
    const hayNiveles = Object.keys(av.porNivel).length > 0;
    if (!av.serie.length) caja.append(h('p.fi__vacio', { text: T('esp.av.vacio') }));
    const fila = h('div.fi__graficos');
    if (av.serie.length) fila.append(graficoSerie(av.serie));
    if (av.porTipo.length) fila.append(graficoTipos(av.porTipo));
    if (hayNiveles) fila.append(graficoNiveles(av.porNivel));
    if (fila.children.length) caja.append(fila);
    return caja;
  }

  async function guardarNotaFicha(uid, texto) {
    try { await E.guardarNota(uid, texto); notaFicha = texto; avisar(T('esp.guardado'), true); } catch (e) { fallo(e); }
  }
  async function dejarTarea(a, tablero) {
    if (!tablero) return;
    try {
      const r = await window.LA_TAREAS.crear(tablero, '', a.uid);
      copiar(r.url).then(() => avisar(T('esp.fi.tareaHecha', { nombre: a.nombre || '' }), true),
        () => avisar(T('esp.fi.tareaNoCopia', { url: r.url }), false));
    } catch (e) { fallo(e); }
  }

  function copiarEnlaceFicha() {
    if (!enlaceFicha) return;
    const url = enlaceFicha.url;
    copiar(url).then(() => avisar(T('panel.copiado'), true), () => avisar(T('panel.copiarFallo', { url }), false));
  }
  async function cambiarEnlaceFicha(uid) {
    if (!await confirmar(T('esp.fi.enlaceCambiar.titulo'), T('esp.fi.enlaceCambiar.texto'), T('esp.fi.enlaceCambiar'))) return;
    try {
      enlaceFicha = await E.cambiarEnlace(uid);
      datosFicha = await E.ficha(uid);
      pintar(); focoEn('[data-foco="fi-enlace-copiar"]');
      avisar(T('esp.fi.enlaceCambiado'), true);
    } catch (e) { fallo(e); }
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

  /* ---------- Agenda y grupos ---------- */
  const ag = $('[data-esp-agenda]');
  let grupos = [], clases = [];
  let formClase = false, formGrupo = null;   /* formGrupo: null (cerrado), '' (nuevo) o id del grupo */
  let hechaAbierta = null;                   /* id de la clase con «Marcar como hecha» desplegado */
  const nombreDe = uid => (lista.find(a => a.uid === uid) || {}).nombre || '—';
  const grupoDe = id => grupos.find(g => g.id === id);
  const lenguaDe = n => { const c = P.CAT[n]; return c ? c.idioma : 'es'; };
  const tituloDe = n => { const c = P.CAT[n]; return c ? c.titulo : n; };
  const nGrupo = n => n === 0 ? T('esp.gr.cero') : n === 1 ? T('esp.gr.uno') : T('esp.gr.n', { n });
  const ZONA = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } })();

  async function recargarAgenda() {
    [grupos, clases] = await Promise.all([E.grupos(), E.clases()]);
    pintarAgenda();
  }

  /* casillas de estudiantes (formularios de clase y de grupo) */
  function casillas(prefijo, marcados) {
    return h('div.ag-checks', null, lista.map(a => {
      const id = prefijo + '-' + a.uid.replace(/[^A-Za-z0-9_-]/g, '');
      return h('label.ag-check', { for: id },
        h('input', { type: 'checkbox', id, value: a.uid, checked: marcados.includes(a.uid) || null }),
        h('span', { text: a.nombre || '—' }));
    }));
  }
  const elegidos = f => [...f.querySelectorAll('.ag-checks input:checked')].map(x => x.value);
  const error = (f, msg) => { const e = f.querySelector('.field__error'); e.textContent = msg || ''; if (msg) e.focus(); };

  function formularioClase() {
    const opcionesTablero = ['es', 'en', 'pt'].map(l => {
      const ts = Object.entries(P.CAT).filter(([, c]) => c.idioma === l);
      return ts.length ? h('optgroup', { label: may(T('cat.idioma.' + l)) },
        ts.map(([n, c]) => h('option', { value: n, text: c.nivel + ' · ' + c.titulo }))) : null;
    });
    const hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const f = h('form.ag-form', { 'data-ag-form': '', novalidate: true, 'aria-labelledby': 'ag-form-t' },
      h('h3.ag-form__t', { id: 'ag-form-t', tabindex: '-1', text: T('esp.ag.nueva') }),
      h('div.ag-form__fila', null,
        h('div.field', null, h('label', { for: 'ag-fecha', text: T('esp.ag.fecha') }), h('input', { id: 'ag-fecha', name: 'fecha', type: 'date', min: hoy, required: true })),
        h('div.field', null, h('label', { for: 'ag-hora', text: T('esp.ag.hora') }), h('input', { id: 'ag-hora', name: 'hora', type: 'time', step: 300, required: true })),
        h('div.field.ag-form__tablero', null, h('label', { for: 'ag-tablero', text: T('esp.ag.tablero') }),
          h('select', { id: 'ag-tablero', name: 'tablero', required: true }, h('option', { value: '', text: '—' }), opcionesTablero))),
      h('fieldset.ag-para', null,
        h('legend', { text: T('esp.ag.quien') }),
        h('div.ag-para__opc', null,
          h('label.ag-check', { for: 'ag-para-est' }, h('input', { type: 'radio', name: 'para', id: 'ag-para-est', value: 'est', checked: true }), h('span', { text: T('esp.ag.paraEst') })),
          h('label.ag-check', { for: 'ag-para-grupo' }, h('input', { type: 'radio', name: 'para', id: 'ag-para-grupo', value: 'grupo', disabled: !grupos.length || null }), h('span', { text: T('esp.ag.paraGrupo') }))),
        h('div', { 'data-para': 'est' }, casillas('ag-est', [])),
        h('div.field', { 'data-para': 'grupo', hidden: true }, h('label', { for: 'ag-grupo', text: T('esp.ag.grupo') }),
          h('select', { id: 'ag-grupo', name: 'grupo' }, grupos.map(g => h('option', { value: g.id, text: g.nombre }))))),
      h('p.field__error', { role: 'alert', tabindex: '-1' }),
      h('div.ag-form__acc', null,
        boton('btn--primary btn--sm', null, T('esp.ag.guardar'), { type: 'submit' }),
        boton('btn--ghost btn--sm', null, T('esp.cancelar'), { onclick: () => { formClase = false; pintarAgenda(); focoEn('[data-ag-nueva]'); } })));
    f.querySelectorAll('input[name="para"]').forEach(r => r.addEventListener('change', () => {
      f.querySelectorAll('[data-para]').forEach(d => { d.hidden = d.dataset.para !== f.elements.para.value; });
    }));
    f.addEventListener('submit', async ev => {
      ev.preventDefault();
      const x = f.elements;
      if (!x.fecha.value || !x.hora.value) return error(f, T('esp.ag.err.fecha'));
      if (new Date(x.fecha.value + 'T' + x.hora.value).getTime() < Date.now()) return error(f, T('esp.ag.err.pasada'));
      if (!x.tablero.value) return error(f, T('esp.ag.err.tablero'));
      const porGrupo = x.para.value === 'grupo';
      const est = porGrupo ? [] : elegidos(f.querySelector('[data-para="est"]'));
      const grupo = porGrupo ? x.grupo.value : null;
      if (!porGrupo && !est.length) return error(f, T('esp.ag.err.quien'));
      if (porGrupo && !(grupoDe(grupo) || {}).estudiantes?.length) return error(f, T('esp.ag.err.quien'));
      error(f, '');
      const inicio = new Date(x.fecha.value + 'T' + x.hora.value).getTime();
      try {
        await E.guardarClase(null, { inicio, zona: ZONA, tablero: x.tablero.value, estudiantes: est, grupo });
        formClase = false;
        await recargarAgenda();
        avisar(T('esp.ag.guardada'), true);
        focoEn('[data-ag-nueva]');
      } catch (e) { fallo(e); }
    });
    return f;
  }

  function formularioGrupo() {
    const g = formGrupo ? grupoDe(formGrupo) : null;
    const f = h('form.ag-form', { 'data-gr-form': '', novalidate: true, 'aria-labelledby': 'gr-form-t' },
      h('h3.ag-form__t', { id: 'gr-form-t', tabindex: '-1', text: g ? g.nombre : T('esp.gr.nuevo') }),
      h('div.field', null, h('label', { for: 'gr-nombre', text: T('esp.gr.nombre') }),
        h('input', { id: 'gr-nombre', name: 'nombre', type: 'text', maxlength: 60, autocomplete: 'off', value: g ? g.nombre : null })),
      casillas('gr-est', g ? g.estudiantes : []),
      h('p.field__error', { role: 'alert', tabindex: '-1' }),
      h('div.ag-form__acc', null,
        boton('btn--primary btn--sm', null, T('esp.gr.guardar'), { type: 'submit' }),
        boton('btn--ghost btn--sm', null, T('esp.cancelar'), { onclick: () => { formGrupo = null; pintarAgenda(); focoEn('[data-gr-nuevo]'); } })));
    f.addEventListener('submit', async ev => {
      ev.preventDefault();
      const nombre = f.elements.nombre.value.replace(/\s+/g, ' ').trim();
      if (!nombre) return error(f, T('esp.gr.err.nombre'));
      try {
        await E.guardarGrupo(g ? g.id : null, { nombre, estudiantes: elegidos(f) });
        formGrupo = null;
        await recargarAgenda();
        avisar(T('esp.guardado'), true);
        focoEn('[data-gr-nuevo]');
      } catch (e) { fallo(e); }
    });
    return f;
  }

  function itemClase(c) {
    const cuando = E.fechaLocal(c.inicio, c.zona);
    const g = c.grupo ? grupoDe(c.grupo) : null;
    const quienes = g ? g.nombre : c.estudiantes.map(nombreDe).join(', ');
    const li = h('li.ag__clase', { [c.hecha ? 'data-clase-hecha' : 'data-clase']: c.id },
      h('div.ag__cuando', { text: cuando }),
      h('div.ag__que', null,
        h('span.ag__tablero', { lang: lenguaDe(c.tablero), text: tituloDe(c.tablero) }),
        h('span.ag__quien', { text: quienes }),
        c.nota ? h('p.ag__nota', { text: c.nota }) : null));
    const acc = h('div.ag__acc');
    if (!c.hecha) {
      acc.append(
        boton('btn--primary btn--sm', null, T('esp.ag.abrir'), { onclick: () => abrir(c) }),
        boton('btn--ghost btn--sm', 'check', T('esp.ag.hecha'), { 'aria-expanded': String(hechaAbierta === c.id), 'data-foco': 'hecha-' + c.id,
          onclick: () => { hechaAbierta = hechaAbierta === c.id ? null : c.id; pintarAgenda(); focoEn('#nota-' + c.id); } }));
    }
    acc.append(boton('btn--ghost btn--sm btn--peligro-t', 'trash-2', T('esp.ag.borrar'), { 'aria-label': T('esp.ag.borrar_aria', { fecha: cuando }), onclick: () => borrar(c) }));
    li.append(acc);
    if (hechaAbierta === c.id && !c.hecha) {
      const f = h('form.ag__hecha', null,
        h('div.field', null, h('label', { for: 'nota-' + c.id, text: T('esp.ag.nota') }), h('textarea', { id: 'nota-' + c.id, maxlength: 600, rows: 3 })),
        boton('btn--primary btn--sm', null, T('esp.ag.guardarHecha'), { type: 'submit' }));
      f.addEventListener('submit', async ev => {
        ev.preventDefault();
        try { await E.marcarHecha(c.id, f.querySelector('textarea').value); hechaAbierta = null; await recargarAgenda(); avisar(T('esp.guardado'), true); }
        catch (e) { fallo(e); }
      });
      li.append(f);
    }
    return li;
  }

  function pintarAgenda() {
    ag.textContent = '';
    if (!lista.length) { ag.append(h('div.pv', { 'data-ag-vacio': '' }, h('p', { text: T('esp.ag.sinAlumnos') }))); return; }
    const proximas = clases.filter(c => !c.hecha), hechas = clases.filter(c => c.hecha).reverse();
    ag.append(...[/* append() escribiría «null»: se filtran los huecos */
      h('div.al-cab', null,
        h('h2.esp__h', { text: T('esp.ag.proximas') }),
        formClase ? null : boton('btn--primary btn--sm', null, T('esp.ag.nueva'), { 'data-ag-nueva': '', onclick: () => { formClase = true; pintarAgenda(); focoEn('#ag-form-t'); } })),
      formClase ? formularioClase() : null,
      proximas.length ? h('ul.ag', null, proximas.map(itemClase)) : h('div.pv', { 'data-ag-vacio': '' }, h('p', { text: T('esp.ag.vacio') })),
      hechas.length ? h('h2.esp__h', { text: T('esp.ag.hechas') }) : null,
      hechas.length ? h('ul.ag.ag--hechas', null, hechas.map(itemClase)) : null,
      h('div.al-cab', null,
        h('h2.esp__h', { text: T('esp.gr.titulo') }),
        formGrupo === null ? boton('btn--secondary btn--sm', null, T('esp.gr.nuevo'), { 'data-gr-nuevo': '', onclick: () => { formGrupo = ''; pintarAgenda(); focoEn('#gr-nombre'); } }) : null),
      formGrupo !== null ? formularioGrupo() : null,
      grupos.length ? h('ul.gr', null, grupos.map(g => h('li.gr__item', { 'data-grupo': g.id },
        h('span.gr__nombre', { text: g.nombre }),
        h('span.gr__n', { text: nGrupo(g.estudiantes.length) }),
        h('span.gr__acc', null,
          boton('btn--ghost btn--sm', null, T('esp.gr.editar'), { 'aria-label': T('esp.gr.editar_aria', { nombre: g.nombre }), onclick: () => { formGrupo = g.id; pintarAgenda(); focoEn('#gr-nombre'); } }),
          boton('btn--ghost btn--sm btn--peligro-t', 'trash-2', T('esp.ag.borrar'), { 'aria-label': T('esp.gr.borrar_aria', { nombre: g.nombre }), onclick: () => borrarGrupo(g) }))))) : null].filter(Boolean));
  }
  const focoEn = sel => requestAnimationFrame(() => { const e = document.querySelector(sel); if (e) e.focus(); });

  async function abrir(c) {
    try { location.href = await E.abrirClase(c.id); } catch (e) { fallo(e); }
  }
  async function borrar(c) {
    if (!await confirmar(T('esp.ag.borrar.titulo'), T('esp.ag.borrar.texto'), T('esp.ag.borrar'))) return;
    try { await E.borrarClase(c.id); await recargarAgenda(); avisar(T('esp.ag.borrada'), true); } catch (e) { fallo(e); }
  }
  async function borrarGrupo(g) {
    if (!await confirmar(T('esp.gr.borrar.titulo', { nombre: g.nombre }), T('esp.gr.borrar.texto'), T('esp.ag.borrar'))) return;
    try { await E.borrarGrupo(g.id); await recargarAgenda(); } catch (e) { fallo(e); }
  }

  document.addEventListener('la:idioma', () => { pintar(); pintarAgenda(); });
  P.listo.then(() => cargar().then(recargarAgenda).catch(e => { console.warn(e); estado.removeAttribute('data-i18n'); estado.textContent = T('panel.errorCarga'); }));
})();
