/* El panel que se abre al lado de la videollamada. Muestra el sitio con la sesión que el navegador ya tiene. */
'use strict';
const $ = s => document.querySelector(s);
const t = k => chrome.i18n.getMessage(k);
const marco = $('#marco');

document.documentElement.lang = chrome.i18n.getUILanguage();
document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
for (const [id, k] of [['inicio', 'inicio'], ['pestana', 'en_pestana']]) { $('#' + id).title = t(k); $('#' + id).setAttribute('aria-label', t(k)); }
$('#grande').textContent = t('en_grande');

let rol = null, pagina = null, clase = null, rechazada = '', reloj = null;

const HOJAS = ['elegir', 'acceso', 'fallo'];
function ver(hoja) {
  HOJAS.forEach(h => { $('#' + h).hidden = h !== hoja; });
  marco.hidden = !!hoja;
  $('#barra').hidden = !!hoja;
  pintar();
}
function pintar() {
  $('#inicio').hidden = !!(pagina && pagina.casa);
  $('#grande').hidden = !(pagina && pagina.lamina);
  const b = $('#empezar');
  if (!(pagina && pagina.abre) && !b.dataset.creando) b.hidden = true;
  if (pagina && pagina.abre && !b.dataset.creando) b.hidden = false;
  /* la solicitud no se repite si la página ya la muestra o si ya está en esa clase */
  const s = clase && clase.sala !== rechazada && !(pagina && (pagina.clase || pagina.sala === clase.sala));
  $('#entrar').hidden = rol !== 'profe';   /* el estudiante crea su cuenta y entra con el mismo botón de Google */
  $('#solicitud').hidden = !s || rol !== 'estudiante';
  $('#solTexto').textContent = clase ? clase.texto : '';
}
/* El tablero se ve entero: el marco se abre a 1280 px, que es como se arma la página, y se achica hasta caber. Los márgenes
   de los lados, donde iban las flechas, quedan fuera (BORDE) para que la letra sea lo más grande posible; las flechas bajan
   a la FRANJA. En un panel angosto la letra quedaría ilegible (MINIMO): ahí siguen las páginas una debajo de otra. */
const ANCHO = 1280, BORDE = 56, ALTO = 585, FRANJA = 66, MINIMO = .62;
function ajustar() {
  const caja = $('main'), w = caja.clientWidth, h = caja.clientHeight, e = marco.style;
  const k = Math.min(w / (ANCHO - 2 * BORDE), h / (ALTO + FRANJA));
  const si = !!(pagina && pagina.lamina) && w < ANCHO && k >= MINIMO;
  e.cssText = si ? `flex:none;width:${ANCHO}px;height:${h / k}px;transform-origin:0 0;transform:translateX(${(w - ANCHO * k) / 2}px) scale(${k})` : '';
  if (pagina) marco.contentWindow.postMessage({ la: 'recorte', si }, LA.SITIO);
}
new ResizeObserver(ajustar).observe($('main'));

function ir(url) {
  pagina = null; listoBoton(); ajustar();
  ver('');
  marco.src = url;
  clearTimeout(reloj);
  reloj = setTimeout(() => ver('fallo'), 20000);   /* la página no contestó */
}
/* al volver a la misma dirección con otro «#», el marco no se recarga solo */
const aInicio = () => ir(LA.SITIO + '/' + LA.INICIO[rol].replace(/(\?|#|$)/, m => m === '?' ? '?ext=' + Date.now() + '&' : '?ext=' + Date.now() + m));
function listoBoton() { const b = $('#empezar'); clearTimeout(b._r); delete b.dataset.creando; b.disabled = false; b.textContent = t('empezar'); }

addEventListener('message', ev => {
  if (ev.source !== marco.contentWindow || ev.origin !== LA.SITIO || !ev.data) return;
  if (ev.data.la === 'sesion') { if (!$('#acceso').hidden) aInicio(); return; }
  if (ev.data.la !== 'estado') return;
  clearTimeout(reloj);
  const nueva = ev.data;
  if (nueva.sala && (!pagina || pagina.sala !== nueva.sala)) { listoBoton(); chrome.storage.session.set({ entro: nueva.sala }); }
  /* se pudo volver a ofrecer: la sala no se creó y la página ya dijo por qué */
  if (pagina && !pagina.abre && nueva.abre) listoBoton();
  /* el profe cierra el panel sin querer en plena clase: al abrirlo otra vez vuelve a su sala */
  if (rol === 'profe') chrome.storage.session.set({ clasePropia: nueva.sala && /^[a-z0-9-]+\.html\?[\w=&.-]+/.test(nueva.ruta) ? nueva.ruta : '' });
  pagina = nueva;
  ver(pagina.entrar ? 'acceso' : '');
  ajustar();
});

$('#inicio').onclick = aInicio;
$('#reintentar').onclick = aInicio;
$('#empezar').onclick = () => {
  const b = $('#empezar');
  b.dataset.creando = '1'; b.disabled = true; b.textContent = t('creando');
  marco.contentWindow.postMessage({ la: 'empezar' }, LA.SITIO);
  b._r = setTimeout(() => { listoBoton(); pintar(); }, 15000);
};
/* La página del marco es de otro origen: su dirección completa se la da quien la conoce, sitio.js */
/* Un tablero pasa a la pestaña y el panel se cierra: la misma sala no queda abierta dos veces */
$('#pestana').onclick = async () => {
  const pasa = pagina && pagina.lamina;
  await chrome.tabs.create({ url: LA.SITIO + '/' + (pagina && pagina.ruta || LA.INICIO[rol]) });
  if (pasa) window.close();
};
/* se entra en una pestaña normal: la ventana de Google no abre desde el panel. El panel se entera solo */
const aCuenta = nueva => chrome.tabs.create({ url: LA.SITIO + '/' + (rol === 'profe' ? 'entrar.html?rol=profe' + (nueva ? '#crear' : '') : LA.INICIO.estudiante) });
$('#crear').onclick = () => aCuenta(true);
$('#entrar').onclick = () => aCuenta(false);
$('#otroRol').onclick = () => chrome.storage.local.set({ rol: rol === 'profe' ? 'estudiante' : 'profe' });
document.querySelectorAll('[data-rol]').forEach(b => { b.onclick = () => chrome.storage.local.set({ rol: b.dataset.rol }); });
$('#solNo').onclick = () => { rechazada = clase.sala; pintar(); };
$('#solEntrar').onclick = () => entrarAClase();
function entrarAClase() { if (clase) ir(LA.enlace(clase)); }

function ponerRol(r, ruta) {
  rol = r === 'profe' || r === 'estudiante' ? r : null;
  if (!rol) return ver('elegir');
  $('#otroRol').textContent = t(rol === 'profe' ? 'soy_estudiante' : 'soy_profe');
  if (rol === 'profe' && ruta) ir(LA.SITIO + '/' + ruta); else aInicio();
}
/* «Entrar» en la notificación deja la sala aceptada; se usa una vez */
function revisarAceptada(a) {
  if (!a || !clase || a !== clase.sala) return false;
  chrome.storage.session.remove('aceptada');
  entrarAClase();
  return true;
}
chrome.storage.onChanged.addListener((c, zona) => {
  if (zona === 'local' && c.rol) ponerRol(c.rol.newValue);
  if (zona === 'session' && c.clase) { clase = LA.clase(c.clase.newValue); pintar(); }
  if (zona === 'session' && c.aceptada) revisarAceptada(c.aceptada.newValue);
});
(async () => {
  const [l, s] = await Promise.all([chrome.storage.local.get('rol'), chrome.storage.session.get(['clase', 'aceptada', 'clasePropia'])]);
  clase = LA.clase(s.clase);
  if (l.rol === 'estudiante' && clase && s.aceptada === clase.sala) { rol = l.rol; $('#otroRol').textContent = t('soy_profe'); revisarAceptada(s.aceptada); return; }
  ponerRol(l.rol, s.clasePropia);
})();
