/* Documento oculto del estudiante: tiene abierto su perfil, que ya se entera solo cuando el profe abre la sala. */
'use strict';
const marco = document.getElementById('marco');
const CADA = 30000, SILENCIO = 150000;
let visto = Date.now(), ultima = '';
const cargar = () => { visto = Date.now(); marco.src = LA.SITIO + '/' + LA.INICIO.estudiante + '&vigia=' + visto; };

addEventListener('message', ev => {
  if (ev.source !== marco.contentWindow || ev.origin !== LA.SITIO || !ev.data) return;
  visto = Date.now();
  if (ev.data.la === 'sesion') return cargar();
  if (ev.data.la !== 'estado') return;
  if (!ev.data.listo) return;   /* mientras la página carga todavía no se sabe si hay clase */
  const c = LA.clase(ev.data.clase), j = JSON.stringify(c);
  if (j === ultima) return;
  ultima = j;
  chrome.runtime.sendMessage({ la: 'clase', clase: c }).catch(() => { ultima = ''; });
});
/* sin internet, o tras suspender el computador, la página deja de contestar: se vuelve a cargar */
setInterval(() => { if (Date.now() - visto > SILENCIO) cargar(); }, CADA);
/* con una clase abierta, el servicio de la extensión no se duerme: así el toque en el aviso abre el panel al instante */
setInterval(() => { if (ultima && ultima !== 'null') chrome.runtime.sendMessage({ la: 'vivo' }).catch(() => {}); }, 20000);
addEventListener('online', cargar);
cargar();
