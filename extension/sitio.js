/* Corre solo en linguasacademy.github.io. Dentro del panel o del vigía le cuenta a la extensión qué página hay
   y si hay una clase abierta. En una pestaña normal solo avisa que la extensión está instalada. */
(() => {
  'use strict';
  const EXT = chrome.runtime.getURL('').slice(0, -1);
  const padre = location.ancestorOrigins && location.ancestorOrigins[0];
  if (padre !== EXT) {
    if (window.top !== window) return;
    document.documentElement.dataset.laExtension = chrome.runtime.getManifest().version;
    const sala = new URLSearchParams(location.search).get('sala');
    if (sala) chrome.runtime.sendMessage({ la: 'entro', sala }).catch(() => {});
    /* ya tenía la extensión y abre el enlace de su profe: es estudiante, salvo que ya haya dicho que es profe */
    if (/\/estudiantes\.html$/.test(location.pathname) && /[?&]enlace=[0-9a-z]{16}(&|$)/.test(location.search)) {
      chrome.storage.local.get('rol').then(({ rol }) => { if (!rol) chrome.storage.local.set({ rol: 'estudiante' }); });
    }
    return;
  }
  const $ = s => document.querySelector(s);
  const q = new URLSearchParams(location.search);
  const pagina = location.pathname.split('/').pop().replace(/\.html$/, '');

  /* «Abrir sala en vivo» es el botón «Empezar la clase» de la barra del panel: no sale dos veces. Si la barra del tablero ya trae
     su «Empezar clase» (#vivoChip.arriba), se dejan como vienen */
  const oculta = document.createElement('style');
  oculta.textContent = `#vivoChip:not(.arriba) .abre{display:none!important}
    /* en el panel estrecho los mandos de la sala no caben en una fila: se acomodan encima de la barra de abajo */
    @media (max-width:560px){
      #vivoChip:not(.arriba):not(.plegado){left:8px!important;right:8px;bottom:80px;max-width:none!important;flex-wrap:wrap!important;justify-content:center}
      #vivoChip:not(.arriba):not(.plegado)>.txt,#vivoChip:not(.arriba):not(.plegado)>.la-quienes{flex:1 0 100%;text-align:center;box-sizing:border-box;max-width:none}
      #vivoChip:not(.arriba):not(.plegado)>.x{position:absolute;right:6px;top:6px}
      body:not(.con-barra) :is(#barra,.der,#lenguas){gap:4px!important} body:not(.con-barra) #barra{padding:0 6px!important} body:not(.con-barra) #barra>b{flex:0 999 auto} body:not(.con-barra) #barra .der{flex:0 1 auto!important;min-width:0}
      body:not(.con-barra) #barra #vivo{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} body:not(.con-barra) #lenguas button{width:34px!important}
      body.alumno #lenguas,body.alumno #reini{display:none}
    }
    /* página entera en el panel (ajustar(), en panel.js): la hoja ocupa todo el ancho y las flechas bajan a la franja libre */
    html.a-escala[data-la-recorte]{--lam-y:0px!important}
    html.a-escala[data-la-recorte] #barra{padding:0 70px}
    html.a-escala[data-la-recorte] .flecha{top:auto;bottom:-62px;transform:none;width:56px;height:56px}
    html.a-escala[data-la-recorte] #ant{left:66px}
    html.a-escala[data-la-recorte] #sig{right:66px}
    html.a-escala[data-la-recorte] #vivoChip:not(.arriba){left:136px;bottom:10px;max-width:1008px;flex-wrap:nowrap;font-size:15px}
    html.a-escala[data-la-recorte] #vivoChip:not(.arriba)>*{white-space:nowrap}
    html.a-escala[data-la-recorte] #vivoChip:not(.arriba)>.txt,html.a-escala[data-la-recorte] #vivoChip:not(.arriba)>.la-quienes{min-width:0;overflow:hidden;text-overflow:ellipsis}
    html.a-escala[data-la-recorte] #vivoAviso{width:max-content;max-width:1100px;font-size:18px}`;
  const ocultar = () => { const d = document.head || document.documentElement; if (d && !oculta.isConnected) d.append(oculta); };

  /* vivo.js deja la barra del profe plegada (solo el botón redondo): el botón aparece al desplegarla */
  const boton = () => $('#vivoChip .abre:not([disabled])');
  const plegada = () => !q.get('sala') && $('#vivoChip .volver') && $('#vivoChip .x[aria-expanded="false"]');
  const empezar = (veces = 50) => {
    const b = boton(), x = plegada();
    if (b) return b.click();
    if (x && veces === 50) x.click();
    if (veces) setTimeout(empezar, 200, veces - 1);
  };

  const claseAbierta = () => {
    const a = $('[data-pf-entrar-sala]');
    if (!a) return null;
    const u = new URL(a.getAttribute('href'), location.href), caja = a.closest('section');
    const p = caja && caja.querySelector('p');
    return LA.clase({ tablero: u.pathname.split('/').pop().replace(/\.html$/, ''), sala: u.searchParams.get('sala'), 
      texto: p && p.textContent.replace(/\.\s+[^.]*\.?\s*$/, '') });   /* «<tablero> con <profe>»: que ya abrió lo dice el título del aviso */
  };
  const estado = () => ({
    la: 'estado', pagina, ruta: location.pathname.slice(1) + location.search.replace(/([?&])(ext|vigia)=\d+&?/, '$1').replace(/[?&]$/, '') + location.hash, sala: q.get('sala') || '',
    /* el perfil ya se pintó: si no hay clase, es que de verdad no la hay */
    listo: !!$('.pf-vistas, .perfil__google'),
    /* tablero con el motor que arma la página a 1280 × 585 y la escala entera (libro.js) */
    lamina: !!$('#mesa') && !!getComputedStyle(document.documentElement).getPropertyValue('--lamina'),
    /* sin sesión: el acceso del profe o el botón de Google del estudiante. Con la cuenta creada y sin aprobar, entrar.html
       pide los datos o dice que está en revisión: eso se ve tal cual en el panel */
    entrar: !!$('.perfil__google') || (pagina === 'entrar' && !!$('[data-modo].on:not([data-modo="confirmar"]):not([data-modo="estado"])')),
    /* la barra del tablero puede traer su casita y su «Empezar clase»: entonces el panel no repite los suyos */
    casa: !!$('#barra [data-la-casa]'),
    abre: !$('#barra [data-la-empezar]') && !!(boton() || plegada()),
    clase: claseAbierta()
  });
  let antes = '';
  const contar = forzar => {
    ocultar();
    const e = estado(), j = JSON.stringify(e);
    if (j === antes && !forzar) return;
    antes = j;
    parent.postMessage(e, EXT);
  };
  addEventListener('message', ev => {
    if (ev.origin !== EXT || ev.source !== parent || !ev.data) return;
    if (ev.data.la === 'empezar') empezar();
    if (ev.data.la === 'contar') contar(true);
    if (ev.data.la === 'recorte') document.documentElement.toggleAttribute('data-la-recorte', !!ev.data.si);
  });
  /* entró o salió de su cuenta en otra pestaña */
  addEventListener('storage', ev => {
    if (ev.key === null || ev.key === 'la-cuenta' || ev.key === 'la-estudiante' || ev.key === 'la-perfil') {
      if (!!ev.oldValue !== !!ev.newValue || ev.key === null) parent.postMessage({ la: 'sesion' }, EXT);
    }
  });
  /* al abrir, más seguido: el panel da su medida al tablero en cuanto aparece */
  const alAbrir = setInterval(() => contar(false), 80);
  setTimeout(() => clearInterval(alAbrir), 8000);
  setInterval(() => contar(false), 500);
  setInterval(() => contar(true), 60000);   /* el vigía sabe así que la página sigue viva */
})();
