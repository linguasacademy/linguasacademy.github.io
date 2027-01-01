/* Abre el panel con el icono y, para el estudiante, mantiene el vigía y muestra la solicitud de clase. */
'use strict';
importScripts('comun.js');

const t = k => chrome.i18n.getMessage(k);
const AVISO = 'clase';

chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(console.warn);

/* Los cambios se hacen de uno en uno: dos avisos seguidos no crean dos vigías ni dos notificaciones */
let cola = Promise.resolve();
const enFila = f => (cola = cola.then(f).catch(e => console.warn('[extensión]', e)));

async function ajustarVigia() {
  const { rol } = await chrome.storage.local.get('rol');
  const hay = (await chrome.runtime.getContexts({ contextTypes: ['OFFSCREEN_DOCUMENT'] })).length > 0;
  if (rol === 'estudiante' && !hay) {
    await chrome.offscreen.createDocument({ url: 'vigia.html', reasons: ['IFRAME_SCRIPTING'], justification: 'Avisar al estudiante cuando su profe abre la clase' });
  }
  if (rol !== 'estudiante') {
    if (hay) await chrome.offscreen.closeDocument();
    await recibir(null);
  }
}

async function recibir(dato) {
  const c = LA.clase(dato);
  const { clase: antes } = await chrome.storage.session.get('clase');
  if (JSON.stringify(antes || null) !== JSON.stringify(c)) await chrome.storage.session.set({ clase: c });
  const { entro } = await chrome.storage.session.get('entro');   /* la sala a la que ya entró */
  await chrome.action.setBadgeBackgroundColor({ color: '#1769AA' });
  await chrome.action.setBadgeText({ text: c && entro !== c.sala ? '1' : '' });
  if (!c) { await chrome.notifications.clear(AVISO); return; }
  const { avisada } = await chrome.storage.local.get('avisada');
  if (avisada === c.sala || entro === c.sala) return;
  await chrome.storage.local.set({ avisada: c.sala });
  await buscarVentana();
  await chrome.notifications.create(AVISO, {
    type: 'basic', iconUrl: 'iconos/128.png', title: t('aviso_titulo'), message: c.texto || t('nombre'),
    buttons: [{ title: t('entrar_clase') }], requireInteraction: true, priority: 2
  });
}

/* Chrome solo deja abrir el panel en el mismo instante del clic: la ventana se sabe de antes */
let ventana = null;
const recordar = id => { if (id !== chrome.windows.WINDOW_ID_NONE) ventana = id; };
chrome.windows.onFocusChanged.addListener(recordar, { windowTypes: ['normal'] });
chrome.windows.onRemoved.addListener(id => { if (id === ventana) ventana = null; });
const buscarVentana = () => chrome.windows.getLastFocused({ windowTypes: ['normal'] }).then(w => recordar(w.id), () => {});
buscarVentana();

function aceptar() {
  const abierto = ventana == null ? Promise.reject(new Error('sin-ventana')) : chrome.sidePanel.open({ windowId: ventana });
  abierto.then(() => true, () => false).then(async enPanel => {
    const { clase } = await chrome.storage.session.get('clase');
    const c = LA.clase(clase);
    await chrome.notifications.clear(AVISO);
    if (!c) return;
    if (enPanel) await chrome.storage.session.set({ aceptada: c.sala });
    else await chrome.tabs.create({ url: LA.enlace(c) });   /* el panel no abrió: la clase se abre igual, en una pestaña */
  }).catch(e => console.warn('[extensión]', e));
}
chrome.notifications.onClicked.addListener(id => { if (id === AVISO) aceptar(); });
chrome.notifications.onButtonClicked.addListener(id => { if (id === AVISO) aceptar(); });

chrome.runtime.onMessage.addListener((m, de) => {
  if (de.id !== chrome.runtime.id || !de.url || !m) return;
  if (m.la === 'clase' && de.url === chrome.runtime.getURL('vigia.html')) enFila(() => recibir(m.clase));
  /* entró por el enlace, en una pestaña: ya no hace falta avisarle */
  if (m.la === 'entro' && de.url.startsWith(LA.SITIO + '/')) {
    const c = LA.clase({ tablero: 'x', sala: m.sala });
    if (c) chrome.storage.session.set({ entro: c.sala });
  }
});

chrome.storage.onChanged.addListener((c, zona) => {
  if (zona === 'local' && c.rol) enFila(ajustarVigia);
  if (zona === 'session' && c.entro) enFila(async () => {
    const { clase } = await chrome.storage.session.get('clase');
    await recibir(clase);
    if (clase && clase.sala === c.entro.newValue) await chrome.notifications.clear(AVISO);
  });
});

/* El enlace que manda el profe (extension.html?enlace=…) sigue solo al terminar la instalación */
chrome.runtime.onInstalled.addListener(({ reason }) => {
  enFila(ajustarVigia);
  if (reason !== 'install') return;
  enFila(async () => {
    const abiertas = await chrome.tabs.query({ url: LA.SITIO + '/extension.html*' });
    for (const p of abiertas) {
      const cod = new URL(p.url).searchParams.get('enlace');
      if (!/^[0-9a-z]{16}$/.test(cod || '')) continue;
      await chrome.storage.local.set({ rol: 'estudiante' });
      await chrome.tabs.update(p.id, { url: LA.SITIO + '/estudiantes.html?enlace=' + cod, active: true });
      break;
    }
  });
});
chrome.runtime.onStartup.addListener(() => enFila(ajustarVigia));
chrome.alarms.get('vigia').then(a => a || chrome.alarms.create('vigia', { periodInMinutes: 5 }));
chrome.alarms.onAlarm.addListener(a => { if (a.name === 'vigia') enFila(ajustarVigia); });
