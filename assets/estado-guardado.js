/* estado-guardado.js · Lingua's Academy — estados uniformes de guardado (sexta auditoría, 9.5).
   Toda operación que escribe en Firebase muestra los mismos estados, con las mismas palabras:
     sin       Sin cambios
     va        Guardando…
     ok        Guardado a las HH:MM
     cola      Pendiente de conexión: se guardará al volver la conexión
     mal       No se pudo guardar  + botón «Reintentar»
   Uso:
     const est = window.LA_estadoGuardado(elemento);   // elemento: un <p> o <span> junto al campo
     est.guardar(() => E.guardarNotaCampo(uid, campo, valor)).then(ok => …);   // true guardado, false falló
     est.sinCambios(); est.limpiar();
   El elemento queda con role="status", aria-live="polite" y data-estado="sin|va|ok|cola|mal".
   Si no hay red al empezar, o la escritura tarda más de 6 s, pasa a «Pendiente de conexión»
   (Firebase deja la escritura en cola y la envía al volver la red: no es un error).
   Una respuesta que llega tarde, cuando ya empezó otra escritura en el mismo elemento, no pinta nada.
   Los textos salen de i18n.js (claves guardar.*); sin i18n.js se usan los de español. */
(function (W) {
  'use strict';
  var ES = {
    'guardar.sin': 'Sin cambios',
    'guardar.va': 'Guardando…',
    'guardar.ok': 'Guardado',
    'guardar.okHora': 'Guardado a las {hora}',
    'guardar.cola': 'Pendiente de conexión: se guardará al volver la conexión',
    'guardar.mal': 'No se pudo guardar',
    'guardar.reintentar': 'Reintentar'
  };
  var LENTO_MS = 6000;
  function T(k, v) {
    var s = W.LAi18n && typeof W.LAi18n.t === 'function' ? W.LAi18n.t(k) : null;
    if (!s || s === k) s = ES[k] || k;
    if (v) Object.keys(v).forEach(function (n) { s = s.split('{' + n + '}').join(v[n]); });
    return s;
  }
  function hora() {
    var lang = (W.document && W.document.documentElement && W.document.documentElement.lang) || 'es';
    try { return new Date().toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; }
  }
  function sinRed() { return !!(W.navigator && W.navigator.onLine === false); }

  function estadoGuardado(el, opciones) {
    opciones = opciones || {};
    var lento = opciones.lentoMs == null ? LENTO_MS : opciones.lentoMs;
    var turno = 0, temporizador = null, ultima = null, api;
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');

    function pintar(estado, texto, conBoton) {
      el.dataset.estado = estado;
      el.textContent = texto;
      if (!conBoton) return;
      var b = W.document.createElement('button');
      b.type = 'button';
      b.className = 'enlace-btn estado-guardado__reintentar';
      b.setAttribute('data-reintentar', '');
      b.textContent = T('guardar.reintentar');
      b.addEventListener('click', function () { if (ultima) api.guardar(ultima.fn, ultima.op); });
      el.appendChild(W.document.createTextNode(' '));
      el.appendChild(b);
    }
    function parar() { if (temporizador) { W.clearTimeout(temporizador); temporizador = null; } }

    api = {
      guardar: function (fn, op) {
        op = op || {};
        var mio = ++turno;
        ultima = { fn: fn, op: op };
        parar();
        pintar('va', T('guardar.va'));
        /* op.sinCola: la operación no queda en cola (tiene su propio límite de tiempo y falla): sigue «Guardando…» */
        if (!op.sinCola) temporizador = W.setTimeout(function () {
          if (mio === turno && el.dataset.estado === 'va') pintar('cola', T('guardar.cola'));
        }, sinRed() ? 0 : lento);
        var p;
        try { p = Promise.resolve(fn()); } catch (e) { p = Promise.reject(e); }
        return p.then(function () {
          if (mio !== turno) return true;
          parar();
          pintar('ok', op.sinHora ? T('guardar.ok') : T('guardar.okHora', { hora: hora() }));
          return true;
        }, function (e) {
          if (mio !== turno) return false;
          parar();
          if (W.console) W.console.warn(e);
          pintar('mal', T('guardar.mal'), op.reintentar !== false);
          return false;
        });
      },
      sinCambios: function () { turno++; parar(); pintar('sin', T('guardar.sin')); },
      limpiar: function () { turno++; parar(); delete el.dataset.estado; el.textContent = ''; },
      estado: function () { return el.dataset.estado || ''; }
    };
    return api;
  }

  estadoGuardado.textos = ES;
  W.LA_estadoGuardado = estadoGuardado;
})(window);
