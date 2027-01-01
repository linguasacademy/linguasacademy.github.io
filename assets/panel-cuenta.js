/* panel-cuenta.js · Lingua's Academy
   «Mi cuenta» del profe (panel.html#cuenta): su nombre, los idiomas que enseña, lo que cuenta de sí mismo, la cuenta con la
   que entra (aquí se cierra la sesión, no en la barra) y cómo pedir que se elimine. Arley, 27-dic-2026.
   La eliminación del profe no es automática: arrastraría los datos de sus estudiantes, así que se pide a la administración. */
(() => {
  'use strict';
  const C = window.LA_CUENTA, { h } = C;
  const guardado = () => { try { return JSON.parse(localStorage.getItem('la-perfil') || 'null'); } catch (e) { return null; } };
  window.LA_PANEL_CUENTA = ({ T, caja, avisar, may, alCambiarNombre }) => {
    let p = guardado(), conClave = false;
    const nombreDe = x => (x && (x.nombre || x.nombreGoogle)) || '';
    const idiomasDe = x => { const l = ['es', 'en', 'pt'].filter(k => ((x && x.idiomas) || {})[k]); return l.length ? l : ['es', 'en', 'pt'].filter(k => x && x.idioma === k); };
    const txt = (aria, mas) => Object.assign({ cambiar: T('cta.cambiar'), escribir: T('cta.escribir'), guardar: T('cta.guardar'), cancelar: T('panel.cancelar'),
      guardando: T('cta.guardando'), error: T('cta.error'), cuenta: (a, b) => T('cta.contador', { a, b }), aria: T(aria) }, mas);
    const guardar = campo => async v => {
      p = await window.LA.guardarMiFicha({ [campo]: v });
      if (campo === 'nombre') { alCambiarNombre(nombreDe(p)); circulo(); }
      avisar(T('esp.guardado'), true);
    };
    const circulo = () => document.querySelectorAll('.nav a.cta-ini').forEach(a => C.circulo(a, nombreDe(p), T('cta.titulo')));
    function pintar() {
      if (!p) return;
      const contacto = String((window.LA_SUSCRIPCION || {}).contacto || '').replace(/\?.*$/, '');
      caja.replaceChildren(h('div.cta', null,
        h('h2.esp__h', { tabindex: '-1', text: T('cta.titulo') }),
        C.editable({ clave: 'p-nombre', nombre: true, titulo: T('cta.nombre'), para: T('cta.nombreP'), valor: nombreDe(p), max: 80, guardar: guardar('nombre'), txt: txt('cta.nombreA', { vacio: T('cta.nombreFalta') }) }),
        C.editable({ clave: 'p-idiomas', titulo: T('cta.idiomas'), para: T('cta.idiomasP'), valor: idiomasDe(p), opciones: ['es', 'en', 'pt'].map(k => [k, may(T('cat.idioma.' + k))]),
          guardar: guardar('idiomas'), txt: txt('cta.idiomasA', { escribir: T('cta.elegir'), vacio: T('cta.idiomasFalta') }) }),
        C.editable({ clave: 'p-sobre', titulo: T('cta.sobre'), para: T('cta.sobreP'), valor: p.sobre || '', max: 300, largo: true, ejemplo: T('cta.sobreEj'), guardar: guardar('sobre'), txt: txt('cta.sobreA') }),
        C.fila({ clave: 'acceso', titulo: T(conClave ? 'cta.correo' : 'cta.google'), valor: h('p.cta-dato', { text: p.correo || '' }),
          accion: h('button.btn.btn--secondary.btn--sm.cta-salir', { type: 'button', 'data-salir': '', text: T('cta.salir'),
            onclick: async () => { await window.LA.salir().catch(() => {}); location.replace('./'); } }) }),
        (window.LA_SUSCRIPCION || {}).servicio || p.sus ? C.fila({ clave: 'suscripcion', titulo: T('cta.sus'), valor: h('p.cta-dato', { text: T('cta.susD') }),
          accion: h('a.btn.btn--secondary.btn--sm', { href: 'suscripcion.html', text: T('cta.susVer'), 'aria-label': T('cta.sus') }) }) : null,
        contacto ? C.filaEliminar(T('cta.eliminar'), () => C.dialogo({ titulo: T('cta.eliminar'), parrafos: [T('cta.eliminarP')], si: T('cta.eliminarB'), no: T('panel.cancelar'),
          enlace: contacto + '?subject=' + encodeURIComponent(T('cta.eliminar')) })) : null));
    }
    circulo();
    return {
      pintar,
      /* al entrar, lo que se ve es lo guardado en este navegador; con la sesión lista se pone al día sin tocar lo que se escribe */
      async alDia(usuario) {
        const antes = JSON.stringify(p);
        try { p = await window.LA.miFicha(); } catch (e) { console.warn(e); p = guardado() || p; }
        const pd = (usuario && usuario.providerData) || [];
        const clave = pd.length > 0 && !pd.some(x => x && x.providerId === 'google.com');
        if (clave === conClave && JSON.stringify(p) === antes && caja.firstChild) return;
        conClave = clave; circulo();
        if (!caja.querySelector('form')) pintar();
      }
    };
  };
})();
