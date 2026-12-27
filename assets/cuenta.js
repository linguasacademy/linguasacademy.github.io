/* cuenta.js · Lingua's Academy
   «Mi cuenta», una fila por dato (Arley, 27-dic-2026): las piezas que comparten el perfil del estudiante (perfil.js) y el
   panel del profe (panel-cuenta.js). Cada dato se lee y se cambia en su misma fila; lo que se está escribiendo sobrevive a
   un repintado (cambio de idioma, datos nuevos). Los textos llegan ya traducidos. Estilos en assets/cuenta.css. */
(() => {
  'use strict';
  const D = document;
  function h(sel, attrs, ...hijos) {
    const [nombre, ...clases] = sel.split('.');
    const e = D.createElement(nombre);
    if (clases.length) e.className = clases.join(' ');
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'text') e.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : String(v));
    }
    for (const c of hijos.flat(Infinity)) if (c != null && c !== false) e.append(c);
    return e;
  }
  const iniciales = n => String(n || '').trim().split(/\s+/).slice(0, 2).map(p => [...p][0] || '').join('').toLocaleUpperCase();
  /* el círculo de la barra: iniciales si ya se sabe el nombre; si no, se queda el icono de persona que trae la página */
  function circulo(el, nombre, rotulo) {
    if (!el) return;
    const i = iniciales(nombre);
    if (i) el.textContent = i;
    if (rotulo) { el.setAttribute('aria-label', rotulo); el.title = rotulo; }
  }

  const borradores = new Map();   /* clave → lo escrito y aún sin guardar */
  let n = 0;
  /* Fila sin edición: título, valor y (si hay) su acción. El «para qué» de cada dato sale solo al cambiarlo (Arley, 27-dic: sobraban subtítulos) */
  function fila(o) {
    return h('div.cta-fila' + (o.fin ? '.cta-fila--fin' : '') + (o.abierta ? '.cta-fila--abierta' : ''), { 'data-cta': o.clave },
      h('h2.cta-t', { text: o.titulo }),
      o.valor ? h('div.cta-v', null, o.valor) : null, o.accion || null);
  }
  /* La última fila: solo el botón de eliminar; lo que implica se explica al tocarlo */
  const filaEliminar = (texto, alPulsar) => h('div.cta-fila.cta-fila--fin.cta-fila--sola', { 'data-cta': 'eliminar' }, accion(texto, null, alPulsar, '.cta-cambiar--rojo'));
  const accion = (texto, aria, alPulsar, clase) => h('button.cta-cambiar' + (clase || ''), { type: 'button', 'aria-label': aria, text: texto, onclick: alPulsar });

  /* Fila que se edita en su sitio.
     o: { clave, titulo, para, valor, max, largo (textarea), nombre (la cabecera con el círculo), opciones ([[k, texto]], casillas),
          ejemplo (dentro del campo vacío), lengua, guardar(v) → promesa,
          txt: { cambiar, escribir, guardar, cancelar, guardando, error, vacio, cuenta(a, b), aria } } */
  function editable(o) {
    let el, valor = o.valor;
    const x = o.txt, lleno = () => (o.opciones ? valor.length > 0 : !!valor);
    const cambiarPor = (nuevo, foco) => { el.replaceWith(nuevo); el = nuevo; const f = el.querySelector(foco); if (f) f.focus(); };
    function leer() {
      const boton = accion(lleno() ? x.cambiar : x.escribir, x.aria, () => {
        borradores.set(o.clave, o.opciones ? valor.slice() : valor); cambiarPor(escribir(), '.cta-campo, input');
      });
      if (o.nombre) return h('div.cta-cab', { 'data-cta': o.clave },
        h('span.cta-ini.cta-ini--xl', { 'aria-hidden': 'true', text: iniciales(valor) }),
        h('h2.cta-nombre', { text: valor }), boton);
      const texto = o.opciones ? o.opciones.filter(([k]) => valor.includes(k)).map(([, t]) => t).join(', ') : valor;
      return fila({ clave: o.clave, titulo: o.titulo, accion: boton,
        valor: lleno() ? h(o.largo ? 'p.cta-bio' : 'p.cta-dato', { text: texto, lang: o.lengua }) : null });
    }
    function escribir() {
      const id = 'cta-' + o.clave + '-' + (++n), b = borradores.get(o.clave);
      const estado = h('p.cta-estado', { role: 'status', id: id + '-e' });
      const contador = o.largo ? h('span.cta-n', { id: id + '-n' }) : null;
      let campo, tomar;
      if (o.opciones) {
        campo = h('div.cta-ops', { role: 'group', 'aria-labelledby': id + '-t' }, o.opciones.map(([k, t]) =>
          h('label.cta-op', null, h('input', { type: 'checkbox', value: k, checked: b.includes(k) }), h('span', { text: t }))));
        tomar = () => [...campo.querySelectorAll('input:checked')].map(i => i.value);
        campo.addEventListener('change', () => { borradores.set(o.clave, tomar()); estado.textContent = ''; });
      } else {
        campo = h((o.largo ? 'textarea' : 'input') + '.cta-campo', { id, maxlength: o.max, rows: o.largo ? 4 : null, type: o.largo ? null : 'text', placeholder: o.ejemplo,
          autocomplete: o.nombre ? 'name' : 'off', lang: o.lengua, 'aria-describedby': id + '-p ' + id + '-e' });
        campo.value = b;
        tomar = () => (o.largo ? campo.value.trim() : campo.value.replace(/\s+/g, ' ').trim());
        const contar = () => { if (contador) contador.textContent = x.cuenta(campo.value.length, o.max); };
        campo.addEventListener('input', () => { borradores.set(o.clave, campo.value); estado.textContent = ''; contar(); });
        contar();
      }
      const si = h('button.btn.btn--primary.btn--sm', { type: 'submit', text: x.guardar });
      const no = h('button.btn.btn--secondary.btn--sm', { type: 'button', text: x.cancelar, onclick: () => { borradores.delete(o.clave); cambiarPor(leer(), '.cta-cambiar'); } });
      const cuerpo = [campo, h('div.cta-pie', null, si, no, contador), estado];
      return h('form.cta-fila.cta-fila--abierta', { 'data-cta': o.clave, novalidate: true,
        onkeydown: ev => { if (ev.key === 'Escape') { ev.preventDefault(); no.click(); } },
        onsubmit: async ev => {
          ev.preventDefault();
          if (si.disabled) return;
          const v = tomar(), igual = JSON.stringify(v) === JSON.stringify(valor);
          if (!igual) {
            if (x.vacio && !v.length) { estado.textContent = x.vacio; estado.classList.add('cta-estado--mal'); const f = campo.matches('input') ? campo : campo.querySelector('input'); f.focus(); return; }
            si.disabled = no.disabled = true; estado.classList.remove('cta-estado--mal'); estado.textContent = x.guardando;
            try { await o.guardar(v); }
            catch (e) { console.warn(e); si.disabled = no.disabled = false; estado.textContent = x.error; estado.classList.add('cta-estado--mal'); return; }
          }
          valor = v; borradores.delete(o.clave);
          cambiarPor(leer(), '.cta-cambiar');
        } },
      h('h2.cta-t', { id: id + '-t' }, o.opciones ? o.titulo : h('label', { for: id, text: o.titulo })),
      h('p.cta-para', { id: id + '-p', text: o.para }), h('div.cta-v', null, cuerpo));
    }
    el = borradores.has(o.clave) ? escribir() : leer();
    return el;
  }

  /* Confirmación aparte. alSi(api) → api.espera(texto), api.falla(texto, rotuloBoton?), api.cerrar().
     Con «enlace», el botón principal es ese enlace (el profe escribe a la administración). */
  function dialogo({ titulo, parrafos, si, no, alSi, enlace }) {
    const antes = D.activeElement;
    let ocupado = false;
    const estado = h('p.cta-estado', { role: 'status' });
    const bNo = h('button.btn.btn--secondary.btn--sm', { type: 'button', autofocus: true, text: no, onclick: () => d.close() });
    const bSi = enlace ? h('a.btn.btn--primary.btn--sm', { href: enlace, 'data-cta-si': '', text: si, onclick: () => setTimeout(() => d.close(), 0) }) : h('button.btn.btn--sm.cta-borrar', { type: 'button', 'data-cta-si': '', text: si, onclick: () => { if (!ocupado) alSi(api); } });
    const cuerpo = h('div.cta-dlg__x', null, parrafos.map(p => (typeof p === 'string' ? h('p', { text: p }) : h('p', null, h('strong', { text: p[0] + ' ' }), p[1]))));
    const d = h('dialog.cta.cta-dlg', { 'aria-labelledby': 'cta-dlg-t' }, h('h2.cta-dlg__t', { id: 'cta-dlg-t', text: titulo }), cuerpo, estado, h('div.cta-pie', null, bSi, bNo));
    const api = {
      espera(t) { ocupado = true; bSi.disabled = bNo.disabled = true; estado.classList.remove('cta-estado--mal'); estado.textContent = t; },
      falla(t, rotulo) { ocupado = false; bSi.disabled = bNo.disabled = false; estado.classList.add('cta-estado--mal'); estado.textContent = t; if (rotulo) bSi.textContent = rotulo; bSi.focus(); },
      cerrar() { ocupado = false; d.close(); }
    };
    d.addEventListener('cancel', e => { if (ocupado) e.preventDefault(); });
    d.addEventListener('close', () => { d.remove(); if (antes && D.contains(antes)) antes.focus(); });
    D.body.append(d);
    d.showModal();
    return api;
  }
  window.LA_CUENTA = { h, iniciales, circulo, fila, filaEliminar, accion, editable, dialogo };
})();
