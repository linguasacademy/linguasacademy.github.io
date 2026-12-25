/* =====================================================================
   panel-preparacion.js · Lingua's Academy
   Próxima clase del espacio del profe: preparar, asignar y cambiar el tablero de cada estudiante
   (sexta auditoría, AUD6, y auditoría integral §7, 21-dic-2026).
   Separado de panel-espacio.js (auditoría integral §9.1: dividir por partes, sin reescribir).
   panel-espacio.js lo crea con window.LA_PANEL_PREP({...}) y le pasa lo que comparte con él;
   lo que cambia mientras se usa el panel (ficha abierta, sección, profe) se lee siempre en V.
   ===================================================================== */
(() => {
  'use strict';
  window.LA_PANEL_PREP = function crear(x) {
  const { P, E, S, V, T, h, boton, avisar, ico, IDIOMAS, NIVELES, asignadoDe, construirFicha, enCurso, erroresVigentes, estadoErr, fallo, focoEn, guardarCache, irTabFicha, lenguaDe, may, notaUnida, textoCampo, pintarInicio, pintarLista, soltarVentana, sugerir, tablerosDe, tarjetaFx, tituloDe, ventanaAbierta, verFicha } = x;

  /* ---------- Próxima clase: asignar, cambiar y preparar (sexta auditoría, AUD6, 21-dic-2026) ----------
     Preparar clase → elegir tablero → Asignar tablero → Comenzar la clase. Con una asignación: Cambiar tablero → elegir otro
     → Confirmar cambio. La decisión del profe manda sobre la sugerencia hasta que ese tablero se termina (asignadoDe).
     «Ver tablero» no cambia nada. Asignar no abre sala, no crea tarea ni registra clase: eso pasa al abrir el tablero con
     «Comenzar la clase» (?con=), que solo identifica al estudiante; lo permanente es fichaNotas/<profe>/<est>/prep. */
  function tarjetaPrep(a, prep) {
    const uid = a.uid, c = P.CAT[prep.tablero] || {}, errs = erroresVigentes(uid).filter(y => estadoErr(y.k) === 2);
    const linea = [c.nivel, c.idioma ? may(T('cat.idioma.' + c.idioma)) : null, c.habilidad ? T('hab.' + c.habilidad) : null].filter(Boolean).join(' · ');
    /* §7.3 (auditoría integral 21-dic): el objetivo del tablero (catálogo) es automático y cambia con el tablero; lo que
       escribe el profe es suyo y se conserva, pero si lo escribió antes del último cambio de tablero se le pide revisarlo */
    const propio = String(prep.objetivo || '').trim(), obj = propio || String(c.objetivo || '').trim();
    const revisar = !!(propio || prep.actividad) && revisarPrep(prep);
    const t = tarjetaFx('proxima', 6, T('esp6.proxima'),
      h('p.fx-tit', { 'data-prep': prep.tablero }, h('span', { lang: lenguaDe(prep.tablero), text: tituloDe(prep.tablero) })),
      linea ? h('p.fx-meta', { 'data-prep-linea': '', text: linea }) : null,
      obj ? h('p.fx-obj', { 'data-objetivo': propio ? 'propio' : 'tablero' }, propio ? h('b', { text: T('esp7.tuObjetivo') + ': ' }) : null, h('span', { text: obj })) : null,
      revisar ? h('p.fx-revisar', { 'data-prep-revisar': '', role: 'note' }, ico('alert-circle'), h('span', { text: T('esp7.revisar') })) : null,
      h('p.fx-asig', { 'data-asignado': '' }, h('span.fx-asig__punto', { 'aria-hidden': 'true' }), h('span', { text: T('esp6.asignado') })),
      errs.length ? h('div.fx-prep-errs', null, h('b', { text: T('esp3.prep.errores') + ': ' }),
        h('ul', null, errs.slice(0, 4).map(({ e, x }) => h('li', { lang: x.lengua || lenguaDe(x.tablero), text: e.correcto })))) : null,
      prep.actividad ? h('p', null, h('b', { text: T('esp3.prep.actividad') + ': ' }), h('span', { text: prep.actividad })) : null,
      /* solo si no cupo en la nota del profesor (textoCampo en panel-espacio.js) */
      prep.nota && !notaUnida() ? h('p.fx-meta', null, h('b', { text: T('esp3.prep.nota') + ': ' }), h('span', { text: prep.nota })) : null,
      h('div.fx-acc', null,
        h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-prep-cambiar': '', onclick: () => abrirSelector(a) }, ico('refresh-cw'), h('span', { text: T('esp6.cambiar') })),
        h('button.btn.btn--ghost.btn--sm', { type: 'button', 'data-prep-editar': '', onclick: () => editarPrep(a, t, prep) }, ico('pencil'), h('span', { text: T('esp6.editarPrep') }))));
    return t;
  }
  /* textos del profe escritos antes del último cambio de tablero: asignar pone t = actualizada; editar sube solo actualizada.
     Los registros viejos (sin actualizada) no se marcan. */
  const revisarPrep = p => !!(p && p.t && p.actualizada && p.actualizada <= p.t);
  /* guarda en memoria lo que el servidor ya confirmó, para que la ficha, la lista y el Inicio lo muestren igual */
  function ponerPrep(uid, prep) {
    const n = V.ficha && V.ficha.uid === uid && V.ficha.notas ? V.ficha.notas.proxima : ((S.preps || {})[uid] || {}).notaProx;
    S.preps = Object.assign({}, S.preps);
    if (prep) S.preps[uid] = Object.assign({}, prep, { notaProx: n || '' }); else delete S.preps[uid];
    S.prepsOk = true;
    if (V.ficha && V.ficha.uid === uid) V.ficha.notas = Object.assign({}, V.ficha.notas, { prep: prep || null });
    if (V.yoUid) guardarCache(V.yoUid);
  }
  /* repinta lo que esté a la vista de ese estudiante (nunca la ficha de otro: AUD5-06 / AUD6-10, cambio rápido de ficha) */
  function repintarPrep(a, foco) {
    if (V.fichaDe === a.uid && V.ficha && V.ficha.uid === a.uid) { construirFicha(a); if (foco) focoEn(foco); }
    else if (!V.fichaDe && V.actual === 'estudiantes') pintarLista(false);
    else if (V.actual === 'inicio') pintarInicio(false);
  }
  /* la nota de la preparación ya está dentro de la nota del profesor: se quita también de lo que hay en memoria */
  function sinNota(uid) {
    const sin = p => { const n = Object.assign({}, p); delete n.nota; return n; };
    if (S.preps && S.preps[uid]) S.preps = Object.assign({}, S.preps, { [uid]: sin(S.preps[uid]) });
    if (V.ficha && V.ficha.uid === uid && (V.ficha.notas || {}).prep) V.ficha.notas = Object.assign({}, V.ficha.notas, { prep: sin(V.ficha.notas.prep) });
    if (V.yoUid) guardarCache(V.yoUid);
  }
  /* Editar preparación: objetivo y actividad de la clase ya asignada (el tablero se cambia con «Cambiar tablero») */
  function editarPrep(a, tarjeta, pre) {
    const uid = a.uid, id = 'prep-' + uid;
    const campo = (k, max, filas) => { const t = h('textarea', { id: id + '-' + k, rows: filas, maxlength: max }); t.value = pre[k] || ''; return h('div.field', null, h('label', { for: id + '-' + k, text: T('esp3.prep.' + k) }), t); };
    const marcados = erroresVigentes(uid).filter(y => estadoErr(y.k) === 2).length;
    const btn = boton('btn--primary btn--sm', 'check', T('esp6.guardarPrep'), { type: 'submit' });
    const val = k => form.querySelector('#' + id + '-' + k).value;
    const form = h('form.fx-prep', { 'data-prep-form': '', onsubmit: async ev => {
        ev.preventDefault();
        if (btn.disabled) return;
        const v = { objetivo: val('objetivo'), actividad: val('actividad') };
        btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
        try {
          await E.guardarPreparacion(uid, v);
          const n = Object.assign({}, asignadoDe(uid) || pre, { actualizada: Date.now() });
          ['objetivo', 'actividad'].forEach(k => { const x = String(v[k] || '').trim(); if (x) n[k] = x; else delete n[k]; });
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
      h('div.fx-acc', null, btn,
        h('button.btn.btn--ghost.btn--sm', { type: 'button', onclick: () => construirFicha(a) }, h('span', { text: T('esp3.prep.cancelar') })),
        h('button.enlace-btn', { type: 'button', 'data-prep-quitar': '', onclick: async () => {
          const si = await P.confirmar(T('esp6.quitarConf', { nombre: a.nombre || '' }), T('esp6.conf.texto'), T('esp6.quitar'));
          if (!si) return;
          try {
            /* quitar la asignación borra la preparación: la nota que quedara allí pasa antes a la nota del profesor */
            if (V.ficha && V.ficha.uid === uid && ((V.ficha.notas || {}).prep || {}).nota && notaUnida()) {
              const junta = textoCampo('proxima');
              await E.guardarNotaCampo(uid, 'proxima', junta, true);
              V.ficha.notas = Object.assign({}, V.ficha.notas, { proxima: junta });
            }
            await E.guardarPrep(uid, null); ponerPrep(uid, null); avisar(T('esp6.quitada'), true); repintarPrep(a, '[data-fi-principal]'); } catch (e) { fallo(e); }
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
  /* preferido: el tablero que el profe tiene a la vista en la ficha; si no llega, manda la sugerencia */
  function abrirSelector(a, preferido) {
    if (ventanaAbierta()) return;
    const uid = a.uid, nombre = a.nombre || '';
    const actualP = asignadoDe(uid), actualT = actualP ? actualP.tablero : null;
    const dF = V.ficha && V.ficha.uid === uid ? V.ficha.datos : {};
    const sug = (P.CAT[preferido] ? preferido : sugerir(a, dF, true).tablero) || null;
    const ult = enCurso(uid) || tablerosDe(uid)[0] || null;
    const idioma = IDIOMAS.includes(a.idioma) ? a.idioma : (P.CAT[sug || (ult && ult.tablero)] || {}).idioma || '';
    const todos = Object.entries(P.CAT).filter(([, c]) => !c.prueba && (!idioma || c.idioma === idioma))
      .sort(([, x], [, y]) => NIVELES.indexOf(x.nivel) - NIVELES.indexOf(y.nivel) || String(x.titulo).localeCompare(String(y.titulo), 'es'));
    let f = {}; try { f = JSON.parse(sessionStorage.getItem(SEL_FILTROS) || '{}'); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    if (f.uid !== uid) f = { uid, nivel: NIVELES.includes(a.nivel) ? a.nivel : '', hab: '', q: '' };
    const guardarF = () => { try { sessionStorage.setItem(SEL_FILTROS, JSON.stringify(f)); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };
    const habs = [...new Set(todos.map(([, c]) => c.habilidad).filter(Boolean))];
    const selN = h('select', { id: 'sel-nivel', 'data-sel-nivel': '' }, h('option', { value: '', text: T('esp6.sel.todos') }), NIVELES.map(n => h('option', { value: n, text: n })));
    const selH = h('select', { id: 'sel-hab', 'data-sel-hab': '' }, h('option', { value: '', text: T('esp6.sel.todas') }), habs.map(x => h('option', { value: x, text: T('hab.' + x) })));
    const q = h('input', { id: 'sel-q', type: 'search', autocomplete: 'off', 'data-sel-q': '', placeholder: T('esp6.sel.buscarPh') });
    selN.value = f.nivel || ''; selH.value = f.hab || ''; q.value = f.q || '';
    const n = h('p.sel__n', { role: 'status' });
    const grid = h('ul.sel__grid', { 'data-sel-grid': '' });
    const estado = h('p.sel__estado', { role: 'status', 'aria-live': 'polite' });
    const titulo = h('h2.dlg__t', { id: 'sel-t', text: T(actualT ? 'esp6.sel.tituloCambiar' : 'esp6.sel.titulo', { nombre }) });
    const ctx = [IDIOMAS.includes(a.idioma) ? may(T('cat.idioma.' + a.idioma)) : null, a.nivel || T('esp3.sinNivel'),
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
      /* append() escribe la palabra «null» si recibe null (pasaba cuando no había preparación que conservar) */
      conf.append(...[
        h('h3.sel__sub', { id: 'sel-conf-t', text: T('esp6.conf.titulo', { nombre }) }),
        h('dl.sel__cmp', null,
          h('div', null, h('dt', { text: T('esp6.conf.actual') }), h('dd', { 'data-conf-actual': actualT, text: linea(actualT) })),
          h('div', null, h('dt', { text: T('esp6.conf.nuevo') }), h('dd', { 'data-conf-nuevo': k, text: linea(k) }))),
        h('p.dlg__lead', { text: T('esp6.conf.texto') }),
        actualP && (actualP.objetivo || actualP.actividad) ? h('p.sel__conserva', { 'data-conf-conserva': '', text: T('esp7.conf.conserva') }) : null,
        h('div.dlg__acciones', null,
          h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-conf-no': '', onclick: () => { verLista(); const b = grid.querySelector('[data-sel-asignar="' + CSS.escape(k) + '"]'); if (b) b.focus(); } }, h('span', { text: T('panel.cancelar') })),
          h('button.btn.btn--primary.btn--sm', { type: 'button', 'data-conf-si': '', onclick: () => guardar(k) }, h('span', { text: T('esp6.conf.si') })))].filter(Boolean));
      lista.hidden = true; conf.hidden = false;
      conf.querySelector('[data-conf-no]').focus();
    }
    /* AUD6-02/10: una sola acción; se espera la confirmación del servidor; sin doble envío; ante un error se mira lo que
       quedó guardado antes de decir nada (si la selección anterior sigue intacta se dice; si no se sabe, también) */
    async function guardar(k) {
      if (asignando) return;
      const vista = location.hash;
      asignando = true; ocupado(true);
      estado.dataset.e = ''; estado.dataset.estado = 'va'; estado.textContent = T('esp6.guardando');
      const previo = actualP;
      const lento = setTimeout(() => { if (asignando) { estado.dataset.e = 'cola'; estado.dataset.estado = 'cola'; estado.textContent = T('esp6.lento'); cerrarB.disabled = false; } }, navigator.onLine === false ? 0 : 6000);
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
        /* Arley, 24-dic: si la ficha no dice idioma o nivel, toma los del primer tablero que se le asigna (antes quedaba
           «Sin indicar» y el filtro por nivel no la encontraba). Solo llena lo vacío; el profe lo cambia en «Editar». */
        const c = P.CAT[k] || {}, falta = {};
        if (!IDIOMAS.includes(a.idioma) && IDIOMAS.includes(c.idioma)) falta.idioma = c.idioma;
        if (!NIVELES.includes(a.nivel) && NIVELES.includes(c.nivel)) falta.nivel = c.nivel;
        if (Object.keys(falta).length) {
          try { await E.actualizarAlumno(uid, falta); Object.assign(a, falta); }
          catch (e) { console.warn(e); } /* la asignación ya quedó; idioma y nivel se pueden poner a mano */
        }
        /* §7.2 (auditoría integral): si el profe cerró la ventana o se fue a otra parte mientras se guardaba, la respuesta
           tardía solo pone al día los datos de ESTE estudiante y avisa; nunca cambia la ficha ni la vista que tiene abierta */
        const seguia = dlg.open && location.hash === vista;
        if (dlg.open) dlg.close();
        avisar(T('esp6.ok', { t: tituloDe(k), nombre }), true);
        if (seguia && V.fichaDe !== uid) verFicha(uid, true); /* vuelve a la ficha del estudiante (AUD6-02 paso 7) */
        else repintarPrep(a, seguia ? '[data-fi-principal]' : null);
        return;
      }
      if (!dlg.open) { avisar(nombre + ': ' + T(g !== undefined && ((g && g.tablero) || null) === (previo ? previo.tablero : null) ? 'esp6.err.conserva' : 'esp6.err.incierto'), false); return; }
      ocupado(false);
      verLista();
      const intacta = g !== undefined && ((g && g.tablero) || null) === (previo ? previo.tablero : null);
      estado.dataset.e = 'error'; estado.dataset.estado = 'mal';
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

  return { tarjetaPrep, abrirSelector, sinNota };
  };
})();
