/* =====================================================================
   panel-espacio.js · Lingua's Academy
   Pestañas del espacio del profe (panel.html): Estudiantes, Avance y Tareas.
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
    if (x === '#agenda') return 'avance';   /* la pestaña Agenda pasó a ser Avance */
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

  /* ---------- Avance en los tableros (8 dic. 2026) ----------
     Preply agenda las clases: esta pestaña muestra cada tablero empezado con cada estudiante, con una
     barra de por dónde van (avance.js lo guarda), y «Continuar» lo abre en ese punto. La agenda y los grupos ya no se muestran;
     sus datos siguen en Firebase. */
  const av = $('[data-esp-avance]');
  let medias = [];
  const nombreDe = uid => (lista.find(a => a.uid === uid) || {}).nombre || '—';
  const lenguaDe = n => { const c = P.CAT[n]; return c ? c.idioma : 'es'; };
  const tituloDe = (n, guardado) => { const c = P.CAT[n]; return c ? c.titulo : (guardado || n); };
  const focoEn = sel => requestAnimationFrame(() => { const e = document.querySelector(sel); if (e) e.focus(); });

  async function recargarAvance() {
    /* sin ficha (el estudiante se quitó o dejó al profe) no hay nada que continuar */
    medias = (await E.aMedias()).filter(x => lista.some(a => a.uid === x.ficha));
    pintarAvance();
  }
  function itemAvance(x) {
    const titulo = tituloDe(x.tablero, x.titulo), nombre = nombreDe(x.ficha);
    return h('li.av__item', { 'data-avance': x.ficha + '/' + x.tablero },
      h('div.av__que', null,
        h('span.av__tablero', { lang: lenguaDe(x.tablero), text: titulo }),
        h('span.av__quien', { text: nombre })),
      h('div.av__va', null,
        x.paso && x.de ? h('div.av__barra', { role: 'img', 'aria-label': T('esp.med.va', { a: x.paso, b: x.de }) },
          h('span', { style: 'width:' + Math.round(Math.min(1, x.paso / x.de) * 100) + '%' })) : null,
        h('span.av__cuando', { text: [x.paso && x.de ? T('esp.med.va', { a: x.paso, b: x.de }) : x.paso ? T('esp.med.vaSolo', { a: x.paso }) : null,
          T('esp.med.cuando', { fecha: fecha(x.t) })].filter(Boolean).join(' · ') })),
      h('div.av__acc', null,
        h('a.btn.btn--primary.btn--sm', { href: x.tablero + '.html?con=' + encodeURIComponent(x.ficha), 'aria-label': T('esp.med.continuar_aria', { tablero: titulo, nombre }), text: T('esp.med.continuar') }),
        boton('btn--ghost btn--sm btn--peligro-t', 'trash-2', T('esp.med.quitar'), { 'aria-label': T('esp.med.quitar_aria', { tablero: titulo, nombre }), onclick: () => quitarMedia(x, titulo, nombre) })));
  }
  function pintarAvance() {
    av.textContent = '';
    av.append(h('h2.esp__h', { text: T('esp.med.titulo') }));
    av.append(medias.length
      ? h('ul.av', null, medias.map(itemAvance))
      : h('div.pv', { 'data-av-vacio': '' }, h('p', { text: T('esp.med.vacio') })));
  }
  async function quitarMedia(x, titulo, nombre) {
    if (!await confirmar(T('esp.med.quitar.titulo', { tablero: titulo, nombre }), T('esp.med.quitar.texto'), T('esp.med.quitar'))) return;
    try {
      await E.quitarAMedias(x.ficha, x.tablero);
      medias = medias.filter(m => m !== x);
      pintarAvance();
      avisar(T('esp.med.quitado'), true);
      focoEn('[data-esp-avance] h2');
    } catch (e) { fallo(e); }
  }

  /* ---------- Tareas por estudiante (8 dic. 2026) ----------
     Quién ha cumplido: cada estudiante con las tareas que se le dejaron y las que entregó.
     Debajo sigue la lista por tarea (panel.js), donde se abren las entregas. */
  const te = $('[data-esp-tareas-est]');
  let porEst = null;
  async function recargarTareasEst() {
    try { porEst = await E.tareasPorEstudiante(); } catch (e) { console.warn(e); porEst = null; }
    pintarTareasEst();
  }
  function pintarTareasEst() {
    if (!te) return;
    te.textContent = '';
    if (!porEst) return;
    te.append(h('h2.esp__h', { text: T('esp.te.titulo') }));
    if (!porEst.length) { te.append(h('div.pv', null, h('p', { text: T('esp.te.sinAlumnos') }))); return; }
    te.append(h('ul.te', null, porEst.map(a => {
      const hechas = a.tareas.filter(x => x.entregada).length;
      return h('li.te__est', { 'data-te': a.uid },
        h('div.te__cab', null,
          h('a.te__nombre', { href: '#e=' + encodeURIComponent(a.uid), text: a.nombre || '—' }),
          h('span.te__n', { text: a.tareas.length ? T('esp.te.n', { a: hechas, b: a.tareas.length }) : T('esp.te.sin') })),
        a.tareas.length ? h('ul.te__lista', null, a.tareas.map(x => h('li.te__t' + (x.entregada ? '' : '.te__t--falta'), null,
          h('span.te__tablero', { lang: lenguaDe(x.tablero), text: tituloDe(x.tablero) }),
          h('span.te__estado', { text: x.entregada
            ? T('esp.te.entregada', { fecha: fecha(x.fecha) }) + (x.total ? ' · ' + x.aciertos + '/' + x.total : '')
            : T('esp.te.falta') })))) : null);
    })));
  }
  const tabTareas = tabs.find(t => t.dataset.tab === 'tareas');
  if (tabTareas) tabTareas.addEventListener('click', () => { recargarTareasEst(); });

  document.addEventListener('la:idioma', () => { pintar(); pintarAvance(); pintarTareasEst(); });
  P.listo.then(() => cargar().then(recargarAvance).then(recargarTareasEst).catch(e => { console.warn(e); estado.removeAttribute('data-i18n'); estado.textContent = T('panel.errorCarga'); }));
})();
