/* practica-audio.js · Lingua's Academy — la grabación de voz pendiente de una tarea (auditoría integral 2, §12.2 y §14.2).
   Separado de practica.js: aquí viven los límites de la grabación y su copia temporal; practica.js solo pinta.

   Cada grabación pendiente se guarda con SU tarea y SU entrega: sessionStorage «la-practica:audio:<código>»
   = { cod, uid, d, f }. Antes había una sola clave para todas las tareas y entregar la tarea B sustituía o borraba
   la grabación pendiente de la tarea A. Reglas:
     · guardar(cod, uid, datos) y borrar(cod) tocan solo la clave de esa tarea;
     · leer(cod, uid) devuelve la grabación solo si es de esa tarea y de esa entrega (uid);
     · la copia vive en sessionStorage: sobrevive a recargar la pestaña y desaparece al cerrarla;
     · auth.js borra todo lo que empieza por «la-practica:» al salir o cambiar de cuenta (equipo compartido).
   Límites (los mismos de database.rules.json y assets/tareas.js; se cambian los tres juntos):
     · MAX_MS 60 000: un minuto;  · MAX_DATOS 2 800 000 caracteres: un minuto de Safari (~200 kb/s) cabe. */
(function (W) {
  'use strict';
  var PREFIJO = 'la-practica:audio:';
  function st() { try { return W.sessionStorage || null; } catch (e) { return null; } }
  function leer(cod, uid) {
    try {
      var s = st(), v = s && JSON.parse(s.getItem(PREFIJO + cod) || 'null');
      return v && v.cod === cod && v.d && (!uid || v.uid === uid) ? v : null;
    } catch (e) { return null; }
  }
  /* true si quedó guardada; false si no hubo espacio (la grabación sigue en memoria mientras la página esté abierta) */
  function guardar(cod, uid, datos) {
    try { st().setItem(PREFIJO + cod, JSON.stringify({ cod: cod, uid: uid, d: datos, f: Date.now() })); return true; } catch (e) { return false; }
  }
  function borrar(cod) { try { st().removeItem(PREFIJO + cod); } catch (e) { /* nada que borrar */ } }
  W.LA_AUDIO = { PREFIJO: PREFIJO, MAX_MS: 60000, MAX_DATOS: 2800000, leer: leer, guardar: guardar, borrar: borrar };
})(window);
