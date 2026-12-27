/* =====================================================================
   tablero-ajustes.js · Lingua's Academy
   Lo carga assets/abrir.js en TODOS los tableros (también los ya
   publicados), después de descifrarlos. Dos ajustes pedidos por Arley
   el 28 de noviembre de 2026:

   1. Tablero centrado: la lámina (#lamina) no va de lado a lado de la
      pantalla; queda centrada con un ancho máximo cómodo.

   2. Enlace de la tarea con entrega: todo enlace del tablero a la
      práctica (estudiantes.html?t=<tablero>) se completa con un código de
      tarea (&tarea=<código>), para que el estudiante pueda ENTREGAR la
      práctica a su profe y el profe la lea en panel.html. Sin código, la
      página de estudiantes solo podía copiar un resumen, y los estudiantes
      creían que no los dejaba enviar la tarea.
      · El profe (con sesión): reutiliza su tarea «Desde el tablero» de ese
        tablero o crea una (la primera vez que aparece el enlace), y en una
        sala la deja en salas/<sala>/d/la-tarea para el estudiante.
      · El estudiante (en la sala): lee salas/<sala>/d/la-tarea.
      Si algo falla, el enlace queda como estaba (sin código): la práctica
      sigue funcionando y el resumen se puede copiar.
   ===================================================================== */
(function () {
  'use strict';
  var W = window, D = document;
  if (W.__laAjustes) return;
  W.__laAjustes = true;

  /* ---------- 1 · tablero centrado ---------- */
  var st = D.createElement('style');
  st.id = 'laAjustes';
  st.textContent =
    '#escena>#lamina{width:100%;max-width:min(2400px,100%)!important;margin-left:auto!important;margin-right:auto!important}' +
    /* sin los circulitos de avance en la barra (8 dic. 2026, Arley: no hacen falta); queda su espacio flexible */
    '#top #prog,#top .tprog{visibility:hidden!important;pointer-events:none!important}' +
    /* sin el aviso de guardado («Guardado», «Solo esta sesión»…) en la barra (8 dic. 2026, Arley) */
    '#top #guard,#top .guard{display:none!important}' +
    /* «Next / Siguiente» de los ejercicios, del mismo tamaño que «Done / Hecha» */
    '#lamina .btn.sig{min-height:44px!important;height:44px;min-width:116px;width:auto!important;max-width:max-content!important;padding:0 20px!important;border-radius:999px!important;font-size:17px!important;font-weight:700!important;justify-content:center;box-sizing:border-box}' +
    /* en el celular ningún botón ni enlace largo (p. ej. la dirección de la práctica) se sale de la lámina (9 dic. 2026) */
    '#lamina .btn,#lamina a{max-width:100%;overflow-wrap:anywhere}#lamina .btn{box-sizing:border-box}';
  D.head.appendChild(st);

  /* ---------- 1c · barra de desplazamiento del menú lateral (8 dic. 2026) ----------
     El menú tiene las esquinas redondeadas y la barra que sube y baja salía cuadrada, pegada
     al borde de punta a punta. Ahora es fina, redondeada, con el color del tablero, y no llega
     a las esquinas. Firefox no admite esas formas: allí queda fina y del mismo color. */
  var sb = D.createElement('style');
  sb.id = 'laScroll';
  sb.textContent =
    '#lado::-webkit-scrollbar,#indice::-webkit-scrollbar{width:10px}' +
    '#lado::-webkit-scrollbar-track,#indice::-webkit-scrollbar-track{background:transparent;margin:16px 0}' +
    '#lado::-webkit-scrollbar-thumb,#indice::-webkit-scrollbar-thumb{background:rgba(30,63,47,.28);border-radius:999px;border:3px solid transparent;background-clip:padding-box}' +
    '#lado::-webkit-scrollbar-thumb:hover,#indice::-webkit-scrollbar-thumb:hover{background-color:rgba(30,63,47,.5)}' +
    '#lado::-webkit-scrollbar-button,#indice::-webkit-scrollbar-button{display:none;height:0}' +
    '#lado::-webkit-scrollbar-corner,#indice::-webkit-scrollbar-corner{background:transparent}' +
    '@supports not selector(::-webkit-scrollbar){#lado,#indice{scrollbar-width:thin;scrollbar-color:rgba(30,63,47,.35) transparent}}';
  D.head.appendChild(sb);

  /* ---------- 1a · ajuste al tamaño de pantalla (fase 6, 8 dic. 2026) ----------
     Solo en los tableros que lo piden con <body data-ajuste="pantalla">
     (los hechos con herramientas/plantilla-tablero.html). Los ya publicados
     no cambian: un zoom podría descolocar sus actividades de arrastrar.
     En computador la lámina crece con la ventana, como una diapositiva:
     hasta 1366 px de ancho queda igual; en una pantalla grande no se pierde
     en el centro con letra pequeña. Entre 1 y 1,6: nunca encoge. Respeta el
     zoom del navegador (Ctrl +): se mide la ventana en píxeles «al 100 %».
     Por debajo de 1024 px de ancho (celular, tableta) no se toca. */
  (function ajuste() {
    var lamina = D.getElementById('lamina');
    /* (13-dic-2026, Arley: «que todo tenga un mismo tamaño de letra; en algunos tableros todo es enorme»)
       Ahora vale para TODOS los tableros y ya no se agranda pestaña por pestaña: la lámina entera se ve
       como una diapositiva pensada a 1366 × 760 y crece igual en todo (hasta 1,3) si la ventana es más
       grande. Así la letra es la misma en todas las pestañas y en todos los tableros. */
    if (!lamina || !D.body) return;
    var dpr0 = W.devicePixelRatio || 1;
    function calcular() {
      var u = (W.devicePixelRatio || 1) / dpr0;   // zoom del navegador desde que abrió el tablero
      var w = W.innerWidth * u, h = W.innerHeight * u;
      /* tableros de niños: sin el 90 % (Arley, 14-dic: «está todo chiquito») */
      var lado = D.getElementById('lado'), nino = !!lado && /\b(niños|children|kids|crianças)\b/i.test(lado.textContent || '');
      var z = w < 1024 ? 1 : (nino ? 1.15 : 1);   /* 15-dic (Arley): tableros al 100 %, sin zoom ni encogido */
      var fk = 'la-f:' + location.pathname + ':' + Math.round(w) + 'x' + Math.round(h);
      if (W.__laFactorK !== fk) { W.__laFactorK = fk; var fs = 1; try { fs = parseFloat(sessionStorage.getItem(fk)) || 1; } catch (e) {} W.__laFactor = Math.min(1, Math.max(0.8, fs)); }
      if (false) z *= W.__laFactor || 1;   /* escala única del tablero: igual en todas las pestañas */
      lamina.style.zoom = Math.abs(z - 1) < 0.005 ? '' : z.toFixed(3);
      lamina.__laBase = z;
      if (W.__laRellenar) setTimeout(W.__laRellenar, 60);
    }
    /* con zoom en la lámina, «100vh» dentro de ella mediría z veces la ventana: las alturas con vh
       (cajas con scroll, fotos) se dividen por el zoom con la variable --laZ */
    function corregirVh(rules) {
      for (var i = 0; rules && i < rules.length; i++) {
        var r = rules[i];
        if (r.cssRules && !r.style) { corregirVh(r.cssRules); continue; }
        if (!r.style || (r.selectorText || '').split(',').some(function (x) { return /^\s*(html|body|:root|#app|#lado|#top|#escena|#indice)\s*$/.test(x); })) continue;
        for (var j = 0; j < r.style.length; j++) {
          var pr = r.style[j], v = r.style.getPropertyValue(pr);
          if (!/[\d.]d?vh\b/.test(v) || /--laZ/.test(v)) continue;
          r.style.setProperty(pr, v.replace(/(-?[\d.]+)(d?vh)\b/g, 'calc($1$2 / var(--laZ, 1))'), r.style.getPropertyPriority(pr));
        }
      }
    }
    function arreglarVh() { for (var i = 0; i < D.styleSheets.length; i++) { try { corregirVh(D.styleSheets[i].cssRules); } catch (e) {} } }
    var calc0 = calcular;
    calcular = function () { calc0(); lamina.style.setProperty('--laZ', parseFloat(lamina.style.zoom) || 1); };
    arreglarVh();
    calcular();
    W.addEventListener('resize', calcular);
  })();

  /* ---------- 1b · barra de menú sin parpadeo (29 nov. 2026) ----------
     Antes la barra se mostraba solo con :hover en CSS y, en el borde,
     subía y bajaba muy rápido. Ahora la controla este script: aparece al
     acercar el ratón al borde superior, se queda mientras el ratón está
     sobre ella (con un margen) y se oculta con retardo. En pantallas
     táctiles no cambia nada: la barra queda fija. */
  (function barra() {
    var top = D.getElementById('top');
    if (!top || !W.matchMedia || !W.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var css = D.createElement('style');
    css.id = 'laBarra';
    css.textContent =
      '@media (hover:hover) and (pointer:fine){' +
      'body.laTop #zonaTop{pointer-events:none}' +
      'body.laTop #top{transform:translateY(calc(-100% - var(--laTopT,8px) - 12px))!important;transition:transform .45s cubic-bezier(.32,.72,0,1)!important}' +
      'body.laTop.laTopVer #top,body.laTop #top:focus-within{transform:none!important}' +
      /* la barra que baja va con el tablero (8 dic. 2026, Arley): dentro de la lámina, al lado del menú lateral,
         sin tocar sus bordes y con todas las esquinas redondeadas; solo el nombre del sitio, sin el título del tablero */
      'body.laTop #top{top:var(--laTopT,8px)!important;left:var(--laTopL,8px)!important;right:auto!important;width:max-content!important;max-width:var(--laTopW,calc(100vw - 16px))!important;border-radius:16px!important}' +
      /* estilo compacto, como la barra de la sala en vivo (8 dic. 2026, Arley): solo el ancho de su contenido,
         centrada sobre la lámina, fondo oscuro translúcido, sombra suave y botones en píldora */
      'body.laTop #top{height:auto!important;min-height:0!important;padding:6px!important;gap:6px!important;background:#12303Aee!important;border:0!important;box-shadow:0 6px 20px #0005!important;flex-wrap:nowrap}' +
      'body.laTop #top #prog,body.laTop #top .tprog{display:none!important}' +
      'body.laTop #top #bMenu,body.laTop #top #bAnt,body.laTop #top #bInicio,body.laTop #top #bSig{background:#ffffff1f!important;border-radius:10px!important;min-height:36px}' +
      'body.laTop #top #bMenu:hover,body.laTop #top #bAnt:hover,body.laTop #top #bInicio:hover,body.laTop #top #bSig:hover{background:#ffffff33!important}' +
      'body.laTop #top .tnav{gap:6px;border:0!important;padding:0!important;margin:0!important}' +
      /* «Añadir» alineado con las demás pastillas: icono y texto centrados, misma altura */
      'body.laTop #top #bEditar{display:inline-flex!important;align-items:center;justify-content:center;gap:6px;height:36px!important;min-height:36px;margin:0!important;border-radius:10px!important;line-height:1;align-self:center}' +
      'body.laTop #top #bEditar svg{flex:none;display:block}' +
      'body.laTop .tmenu span{display:inline!important}}' +
      '@media (prefers-reduced-motion:reduce){body.laTop #top{transition:none!important}}';
    D.head.appendChild(css);
    D.body.classList.add('laTop');
    var visible = false, tOcultar = null, ENTRA = 24, MARGEN = 40, RETARDO = 700;
    var raiz = D.documentElement;
    function ancho() {
      var lam = D.getElementById('lamina');
      if (!lam) return;
      var r = lam.getBoundingClientRect();
      if (!r.width) return;
      var M = 10;   /* separación de los bordes de la lámina */
      var L = Math.max(8, Math.round(r.left + M)), R = Math.max(8, Math.round(W.innerWidth - r.right + M));
      raiz.style.setProperty('--laTopT', Math.max(8, Math.round(r.top + M)) + 'px');
      /* tan ancha como su contenido y centrada sobre la lámina; nunca más ancha que la lámina */
      var maxW = Math.max(320, W.innerWidth - L - R);
      raiz.style.setProperty('--laTopW', maxW + 'px');
      var w = Math.min(top.offsetWidth || maxW, maxW);
      var izq = Math.round(r.left + r.width / 2 - w / 2);
      izq = Math.min(Math.max(8, izq), Math.max(8, W.innerWidth - w - 8));
      raiz.style.setProperty('--laTopL', izq + 'px');
    }
    ancho();
    W.addEventListener('resize', ancho);
    setTimeout(ancho, 800);
    /* se mueve con el tablero: al ocultar o mostrar el menú lateral, o cuando cambia la lámina */
    if (W.ResizeObserver) {
      var ro = new ResizeObserver(function () { ancho(); });
      ['lamina', 'lado', 'escena', 'top'].forEach(function (id) { var el = D.getElementById(id); if (el) ro.observe(el); });
    }
    var app = D.getElementById('app');
    if (app && W.MutationObserver) new MutationObserver(function () { setTimeout(ancho, 30); }).observe(app, { attributes: true, attributeFilter: ['class'] });
    if (W.MutationObserver) new MutationObserver(function () { setTimeout(ancho, 30); }).observe(D.body, { attributes: true, attributeFilter: ['class'] });
    function mostrar() {
      ancho();
      if (tOcultar) { clearTimeout(tOcultar); tOcultar = null; }
      if (!visible) { visible = true; D.body.classList.add('laTopVer'); }
    }
    function ocultarLuego() {
      if (!visible || tOcultar) return;
      tOcultar = setTimeout(function () { tOcultar = null; visible = false; D.body.classList.remove('laTopVer'); }, RETARDO);
    }
    D.addEventListener('mousemove', function (e) {
      if (e.clientY <= ENTRA) return mostrar();
      if (visible) {
        var alto = top.offsetHeight || 56;
        if (e.clientY <= alto + MARGEN) mostrar(); else ocultarLuego();
      }
    }, { passive: true });
    D.documentElement.addEventListener('mouseleave', function () { ocultarLuego(); });

  })();

  /* ---------- 1e · movimiento fluido (8 dic. 2026) ----------
     Arley: «cuando le doy clic a algo va muy rápido; que todo sea más fluido, al estilo de Apple».
     · Al cambiar de sección, pestaña o página, el contenido nuevo entra con un fundido corto y
       un desplazamiento de pocos píxeles (curva tipo iOS). Solo cuando cambia lo que se ve, no
       en cada clic dentro de un ejercicio.
     · Las ventanas emergentes aparecen con fundido y una escala suave.
     · Los botones responden al tocar (se hunden un poco) y cambian de color con transición.
     Con «reducir movimiento» del sistema no se anima nada. */
  (function fluido() {
    if (!W.matchMedia || W.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var EASE = 'cubic-bezier(.32,.72,0,1)';
    var cs = D.createElement('style');
    cs.id = 'laFluido';
    cs.textContent =
      '#top button,#top a,.tabs button,.pie button,.btn,#lado .indice a,#lado .indice button,#indice a,#indice button,#vivoChip button,#vivoChip a,.reini,#bHecha{' +
      'transition:background-color .25s ' + EASE + ',color .25s ' + EASE + ',border-color .25s ' + EASE + ',box-shadow .25s ' + EASE + ',transform .3s ' + EASE + ',opacity .25s ' + EASE + '}' +
      '#top button:active,.tabs button:active,.pie button:active,.btn:active,#vivoChip button:active,#vivoChip a:active,.reini:active,#bHecha:active{transform:scale(.96)}' +
      '#vivoChip{transition:opacity .3s ' + EASE + '}';
    D.head.appendChild(cs);

    var lam = D.getElementById('lamina');
    if (!lam || !W.MutationObserver || !lam.animate) return;
    function firma() {
      /* (13-dic) Solo cuenta lo que está FUERA del panel: un h2 o unas pestañas
         que pinta un ejercicio (p. ej. la pantalla de resultados) hacían creer
         que cambió la sección y la lámina entera volvía a entrar con cada clic. */
      function fuera(sel) { var l = lam.querySelectorAll(sel); for (var i = 0; i < l.length; i++) if (!l[i].closest('.panel')) return l[i]; return null; }
      var ix = D.querySelector('#indice .it.on, #indice .it[aria-current], #indice .it.activa, #indice .actual');
      var h = fuera('h2') || ix, t = fuera('.tabs [aria-selected="true"], .tabs .on, .tabs .activa');
      var pag = lam.querySelector('.libro .nav [aria-current], .paginas .on, [data-pagina].on');
      return [(h && h.textContent) || '', (t && t.textContent) || '', (pag && pag.textContent) || ''].join('|');
    }
    var antes = firma(), pendiente = false;
    function entra() {
      pendiente = false;
      var ahora = firma();
      if (ahora === antes) return;
      var cambioSeccion = ahora.split('|')[0] !== antes.split('|')[0];
      antes = ahora;
      /* sección nueva: entra toda la lámina; pestaña o página nueva: entra solo lo de abajo de las pestañas */
      var hijos = Array.prototype.slice.call(lam.children);
      var blanco = hijos;
      if (!cambioSeccion) {
        var tabs = lam.querySelector('.tabs');
        if (tabs) {
          var tope = tabs.getBoundingClientRect().bottom;
          blanco = Array.prototype.slice.call(lam.querySelectorAll('*')).filter(function (el) {
            var p = el.parentElement;
            return el.getBoundingClientRect().top >= tope - 1 && p && p.getBoundingClientRect().top < tope - 1;
          }).slice(0, 12);
          if (!blanco.length) blanco = hijos.slice(1);
        }
      }
      blanco.forEach(function (el, i) {
        try {
          el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
            { duration: 420, delay: Math.min(i, 4) * 35, easing: EASE, fill: 'backwards' });
        } catch (e) {}
      });
    }
    new MutationObserver(function () {
      if (pendiente) return;
      pendiente = true;
      (W.requestAnimationFrame || setTimeout)(entra);
    }).observe(lam, { childList: true, subtree: true });

    /* ventanas emergentes (#velo) */
    var velo = D.getElementById('velo');
    if (velo) {
      new MutationObserver(function () {
        if (velo.hidden) return;
        try {
          velo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: EASE });
          var pop = velo.querySelector('.popup, [role="dialog"]');
          if (pop) pop.animate([{ opacity: 0, transform: 'scale(.96) translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EASE });
        } catch (e) {}
      }).observe(velo, { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
    }
  })();

  /* ---------- 1d · consignas en español o en inglés (8 dic. 2026) ----------
     Pedido de Arley: en cada tablero se pueden cambiar las consignas (el «para qué», los pasos
     y la línea de instrucción de cada pestaña) entre español e inglés, con un selector en la
     barra de arriba, junto al avance. Los tableros con consignas en portugués también ofrecen PT.
     Las traducciones vienen DENTRO del tablero cifrado, en window.LA_CONSIGNAS:
       { base: 'en' | 'es' | 'pt', t: { '<consigna original>': { es: '…', en: '…' } } }
     Sin ese mapa no aparece el selector. Solo cambia el texto de las consignas; los ejercicios no.
     En la sala en vivo el profe elige y el estudiante ve lo mismo (salas/<sala>/d/la-consignas). */
  (function esperar(n) {
    /* este archivo puede llegar antes que los scripts del tablero: se espera el mapa unos segundos */
    if ((W.LA_LENGUAS || W.LA_CONSIGNAS) && D.getElementById('lamina')) return consignas();
    if (n < 100) setTimeout(function () { esperar(n + 1); }, 150);
  })(0);
  function consignas() {
    if (D.getElementById('laLengua')) return;
    /* Desde el 9 dic. 2026 (pedido de Arley: TODO el tablero en la lengua elegida, no solo las consignas)
       el tablero trae window.LA_LENGUAS: su motor completo traducido a cada lengua. Cambiar de lengua
       guarda la elección y recarga la página; el avance sigue guardado en la sala o en la cuenta.
       Los tableros que solo traen window.LA_CONSIGNAS cambian solo las consignas, sin recargar. */
    var TODO = W.LA_LENGUAS && W.LA_LENGUAS.hay ? W.LA_LENGUAS : null;
    var MAPA = W.LA_CONSIGNAS || { t: {} };
    var top = D.getElementById('top'), lam = D.getElementById('lamina');
    if (!top || !lam || (!TODO && !MAPA.t)) return;
    var BASE = TODO ? TODO.base : /^(es|en|pt)$/.test(MAPA.base) ? MAPA.base : 'es';
    var NOM = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
    var qs = new URLSearchParams(location.search);
    var SALA = (qs.get('sala') || '').replace(/[^a-z0-9]/gi, '').slice(0, 24);
    var COMO_ALUMNO = qs.get('como') === 'estudiante';
    var esAlumno = function () { return COMO_ALUMNO || (!!SALA && W.LA_PROFE === false); };
    var CK = 'la-consignas:' + NOM, DOCC = 'la-consignas';
    var LENGUAS = TODO ? TODO.hay : BASE === 'pt' ? ['es', 'en', 'pt'] : ['es', 'en'];
    var NOMBRES = TODO ? { es: 'Tablero en español', en: 'Board in English', pt: 'Quadro em português' }
      : { es: 'Consignas en español', en: 'Instructions in English', pt: 'Consignas em português' };

    /* índice por texto (sin etiquetas ni espacios de más), para reconocer la consigna ya pintada */
    var norm = function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); };
    var tmp = D.createElement('template');
    var texto = function (html) { tmp.innerHTML = html; return norm(tmp.content.textContent); };
    var IDX = {};
    Object.keys(MAPA.t).forEach(function (k) { IDX[texto(k)] = MAPA.t[k]; });

    var lengua = BASE;
    try { var g = sessionStorage.getItem(CK); if (LENGUAS.indexOf(g) >= 0) lengua = g; } catch (e) {}
    if (TODO && LENGUAS.indexOf(W.LA_LENGUA) >= 0) lengua = W.LA_LENGUA;

    var SEL = '.instr__para,.pasos>li,.instr>span,p.consigna';
    function traducir() {
      if (TODO) return;
      var ns = lam.querySelectorAll(SEL);
      for (var i = 0; i < ns.length; i++) {
        var n = ns[i];
        /* si el tablero volvió a pintar el nodo, lo que hay ahora es el original */
        if (n.__laOrig === undefined || n.innerHTML !== n.__laPuesto) n.__laOrig = n.innerHTML;
        var e = IDX[texto(n.__laOrig)];
        var html = (lengua !== BASE && e && e[lengua]) ? e[lengua] : n.__laOrig;
        if (n.innerHTML !== html) n.innerHTML = html;
        n.__laPuesto = n.innerHTML;
        var caja = n.closest('.instr');
        if (caja) caja.setAttribute('lang', lengua === 'en' ? 'en' : lengua === 'pt' ? 'pt-BR' : 'es');
      }
    }
    var pendiente = false;
    function luego() {
      if (pendiente) return;
      pendiente = true;
      (W.requestAnimationFrame || setTimeout)(function () { pendiente = false; traducir(); });
    }
    new MutationObserver(luego).observe(lam, { childList: true, subtree: true, characterData: true });

    /* el selector, junto al avance (#prog), solo para el profe */
    var cs = D.createElement('style');
    cs.id = 'laConsignasStyle';
    cs.textContent =
      '#laLengua{display:inline-flex;align-items:center;flex:none;gap:2px;padding:2px;border-radius:10px;background:#ffffff1a}' +
      '#laLengua[hidden]{display:none}' +
      '#laLengua button{all:unset;box-sizing:border-box;cursor:pointer;min-width:34px;height:24px;padding:0 8px;border-radius:8px;text-align:center;' +
      'font:600 12px/24px var(--mono,ui-monospace,monospace);letter-spacing:.06em;color:#fff;opacity:.75}' +
      '#laLengua button:hover{opacity:1;background:#ffffff1f}' +
      '#laLengua button[aria-pressed=true]{opacity:1;background:#fff;color:var(--tinta,var(--bosque,#1E3F2F))}' +
      '#laLengua button:focus-visible{outline:2px solid #F4B51E;outline-offset:1px}' +
      /* en el celular la barra va justa: botones más angostos para que quepa todo */
      '@media (max-width:600px){#laLengua{gap:0;padding:1px}#laLengua button{min-width:24px;padding:0 4px;font-size:11px;letter-spacing:.02em}}' +
      /* teléfonos angostos (9 dic. 2026): la barra entera cabe sin empujar la página hacia los lados */
      '@media (max-width:560px){body.laTop .tmenu span{display:none!important}}' +
      '@media (max-width:400px){#top{gap:3px!important;padding-left:4px!important;padding-right:4px!important}#top .tnav{gap:3px!important}' +
      '#top #bAnt,#top #bInicio,#top #bSig{min-width:38px!important;width:38px!important;padding:0!important}#top #crono{font-size:12px!important;min-width:0!important;padding:0 6px!important;margin-left:auto}}' +
      '@media (max-width:370px){#top #crono{display:none!important}}' +
      '@media print{#laLengua{display:none}}';
    D.head.appendChild(cs);
    var caja = D.createElement('div');
    caja.id = 'laLengua';
    caja.setAttribute('role', 'group');
    caja.setAttribute('aria-label', 'Idioma de las consignas');
    caja.title = 'Idioma de las consignas';
    var botones = {};
    LENGUAS.forEach(function (l) {
      var b = D.createElement('button');
      b.type = 'button';
      b.textContent = l.toUpperCase();
      b.title = NOMBRES[l];
      b.setAttribute('lang', l);
      b.addEventListener('click', function () { elegir(l, true); });
      botones[l] = b;
      caja.appendChild(b);
    });
    var prog = D.getElementById('prog');
    if (prog && prog.parentNode === top) top.insertBefore(caja, prog.nextSibling);
    else { var cr = D.getElementById('crono'); if (cr && cr.parentNode === top) top.insertBefore(caja, cr); else top.appendChild(caja); }
    if (esAlumno()) caja.hidden = true;

    function marcar() {
      for (var l in botones) botones[l].setAttribute('aria-pressed', l === lengua ? 'true' : 'false');
    }
    function app(nombre) {
      if (!W.firebase || !W.firebase.apps) return null;
      for (var i = 0; i < W.firebase.apps.length; i++) if (W.firebase.apps[i].name === nombre) return W.firebase.apps[i];
      return null;
    }
    function ref() {
      var a = (COMO_ALUMNO && app('vista-estudiante')) || app('[DEFAULT]');
      return a && SALA ? a.database().ref('salas/' + SALA + '/d/' + DOCC) : null;
    }
    function elegir(l, delProfe) {
      if (LENGUAS.indexOf(l) < 0) return;
      if (TODO) {
        if (l === lengua) return;
        try { sessionStorage.setItem(CK, l); } catch (e) {}
        lengua = l;
        marcar();
        var recargar = function () {
          /* ?lengua= manda sobre lo guardado: se quita para que valga la elección nueva */
          var u = new URL(location.href);
          if (u.searchParams.has('lengua')) { u.searchParams.delete('lengua'); location.replace(u.toString()); } else location.reload();
        };
        var r0 = delProfe && !esAlumno() ? ref() : null;
        if (r0) {
          r0.set({ j: JSON.stringify({ l: l }), t: W.firebase.database.ServerValue.TIMESTAMP }).then(recargar, recargar);
          setTimeout(recargar, 2500);
        } else recargar();
        return;
      }
      lengua = l;
      try { sessionStorage.setItem(CK, l); } catch (e) {}
      marcar();
      traducir();
      if (delProfe && !esAlumno()) {
        var r = ref();
        if (r) r.set({ j: JSON.stringify({ l: l }), t: W.firebase.database.ServerValue.TIMESTAMP })
          .catch(function (e) { console.warn('[consignas] no se pudo guardar en la sala:', e); });
      }
    }
    marcar();
    traducir();

    /* sala en vivo: el estudiante sigue al profe; el profe que recarga recupera su elección */
    if (SALA) {
      var intentos = 0;
      (function escuchar() {
        var r = ref();
        if (!r) { if (++intentos < 40) setTimeout(escuchar, 500); return; }
        r.on('value', function (s) {
          var v = s.val(), l = null;
          try { l = v && JSON.parse(v.j).l; } catch (e) {}
          if (l && l !== lengua) elegir(l, false);
        }, function () {});
      })();
    }
  }

  /* ---------- 1f · sin duración ni subtítulo (12 dic. 2026) ----------
     Pedido de Arley: los tableros ya no son una clase de 50 minutos sino temáticas
     para desarrollar una habilidad. Se quitan en todos los tableros publicados:
     el cronómetro de la barra (#crono), los minutos de cada sección (lámina y
     mapa lateral), la duración de la ficha y la línea «para qué» (.instr__para)
     que iba en negrita sobre los pasos de la consigna. Los pasos se quedan. */
  (function () {
    var css = D.createElement('style');
    css.textContent = '#crono,.tagrow .min,.cabeza .min,.instr__para{display:none!important}'
      /* Arley, 13-dic: la franja de pasos numerados se quita en TODOS los tableros; solo queda la línea corta (instr) de juegos y ejercicios de varias acciones */
      + '.instr--pasos,.instr:has(ol.pasos){display:none!important}';
    (D.head || D.documentElement).appendChild(css);
    var MIN = /\s*[·•|-]?\s*\d{1,3}\s*(?:MIN|min|minutos|minutes)\b\.?/g;
    function limpiar(raiz) {
      if (!raiz) return;
      var tw = D.createTreeWalker(raiz, 4, null), n, cambia = [];
      while ((n = tw.nextNode())) { MIN.lastIndex = 0; if (MIN.test(n.nodeValue)) cambia.push(n); }
      cambia.forEach(function (t) { t.nodeValue = t.nodeValue.replace(MIN, ''); });
    }
    function mirar() {
      var lado = D.getElementById('lado');
      if (!lado) { setTimeout(mirar, 300); return; }
      var todo = function () { limpiar(lado); var tr = D.querySelectorAll('.tagrow,.cabeza'); for (var i = 0; i < tr.length; i++) limpiar(tr[i]); };
      todo();
      if (W.MutationObserver) {
        var ob = new MutationObserver(function () { ob.disconnect(); todo(); seguir(); });
        var seguir = function () {
          ob.observe(lado, { childList: true, subtree: true, characterData: true });
          var lam = D.getElementById('lamina'); if (lam) ob.observe(lam, { childList: true, subtree: true });
        };
        seguir();
      }
    }
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mirar); else mirar();
  })();

  /* ---------- 2 · enlace de la tarea con entrega ---------- */
  var NOMBRE = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  var q = new URLSearchParams(location.search);
  var SALA = (q.get('sala') || '').replace(/[^a-z0-9]/gi, '').slice(0, 24);
  var COMO_ALUMNO = q.get('como') === 'estudiante';
  var BASE = 'https://linguasacademy.github.io/estudiantes.html';
  var ETIQUETA = 'Desde el tablero';
  var COD_RE = /^[0-9a-z]{10}$/;
  var DOC = 'la-tarea';
  if (!/^(en-|pt-)?[abc][12]-[a-z0-9]+(-[a-z0-9]+)*$/.test(NOMBRE)) return;

  var codigo = null, pedido = false;

  function esDeLaPractica(a) {
    var h = a.getAttribute('href') || '';
    if (!/(^|\/)estudiantes\.html(\?|#|$)/.test(h)) return false;
    try {
      var u = new URL(h, location.href);
      var t = u.searchParams.get('t');
      return !t || t === NOMBRE;
    } catch (e) { return false; }
  }
  function enlaces(raiz) {
    var r = [];
    if (!raiz || !raiz.querySelectorAll) return r;
    if (raiz.tagName === 'A' && esDeLaPractica(raiz)) r.push(raiz);
    var as = raiz.querySelectorAll('a[href*="estudiantes.html"]');
    for (var i = 0; i < as.length; i++) if (esDeLaPractica(as[i])) r.push(as[i]);
    return r;
  }
  function completar(a) {
    if (!codigo) return;
    /* 25-dic-2026: la lengua que puso el tablero (?l=, libro.js y la pantalla de cierre de vivo.js) se conserva;
       sin esto, la práctica de una clase en inglés se abría en la lengua del navegador */
    var l = (/[?&]l=(es|en|pt)(?:&|#|$)/.exec(a.getAttribute('href') || '') || [])[1];
    var nuevo = BASE + '?t=' + encodeURIComponent(NOMBRE) + '&tarea=' + codigo + (l ? '&l=' + l : '');
    if (a.getAttribute('href') !== nuevo) a.setAttribute('href', nuevo);
    a.setAttribute('data-tarea', codigo);
  }
  function aplicarTodo() { enlaces(D.body).forEach(completar); }

  function fb() {
    if (!W.firebase || !W.firebase.apps) return null;
    var app = null;
    for (var i = 0; i < W.firebase.apps.length; i++) if (W.firebase.apps[i].name === '[DEFAULT]') app = W.firebase.apps[i];
    return app;
  }
  function conTiempo(p, ms) {
    return Promise.race([p, new Promise(function (_, ko) { setTimeout(function () { ko(new Error('tiempo')); }, ms); })]);
  }
  function leer(ref) { return conTiempo(ref.once('value').then(function (s) { return s.val(); }), 15000); }
  function usuario(auth) {
    if (auth.currentUser) return Promise.resolve(auth.currentUser);
    return conTiempo(new Promise(function (ok) {
      var fin = auth.onAuthStateChanged(function (u) { if (fin) fin(); ok(u); });
    }), 10000);
  }
  function nuevoCodigo() {
    var ABC = '0123456789abcdefghijklmnopqrstuvwxyz', s = '', buf = new Uint8Array(24);
    while (s.length < 10) {
      crypto.getRandomValues(buf);
      for (var i = 0; i < buf.length && s.length < 10; i++) if (buf[i] < 252) s += ABC[buf[i] % 36];
    }
    return s;
  }
  function leerDocSala(db) {
    return leer(db.ref('salas/' + SALA + '/d/' + DOC)).then(function (v) {
      try { var c = v && JSON.parse(v.j).codigo; return COD_RE.test(c || '') ? c : null; } catch (e) { return null; }
    });
  }

  /* Las tareas vigentes del profe para este tablero, de la más nueva a la más vieja. 27-dic-2026: antes solo se miraban 80
     códigos, creyendo que eran los más nuevos; los códigos son al azar, así que con más de 80 tareas casi nunca encontraba la
     que ya existía y creaba otra cada vez que se abría el tablero. Ahora se mira el tablero de todas (un dato corto) y solo se
     lee entera la que coincide. Una lectura que falla por la red no cuenta como «no hay»: no se crea nada. */
  function tareasDeEsteTablero(db, u) {
    function leerO(ruta) {
      return leer(db.ref(ruta)).catch(function (e) {
        if (/permission/i.test((e && (e.code || e.message)) || '')) return null;   /* una tarea ya borrada */
        throw e;
      });
    }
    return leer(db.ref('tareasPorProfe/' + u.uid)).then(function (lista) {
      var cods = Object.keys(lista || {}).filter(function (c) { return COD_RE.test(c); });
      return Promise.all(cods.map(function (c) {
        return leerO('tareas/' + c + '/tablero').then(function (n) {
          return n === NOMBRE ? leerO('tareas/' + c).then(function (t) { return t ? { c: c, t: t } : null; }) : null;
        });
      }));
    }).then(function (ts) {
      return ts.filter(function (x) { return x && x.t.tablero === NOMBRE && !x.t.archivada && x.t.dueno === u.uid; })
        .sort(function (a, b) { return (b.t.creada || 0) - (a.t.creada || 0); });
    });
  }
  /* La tarea que cumple `es`, o una nueva con `etiqueta` (y `para`, si va dirigida a un estudiante) */
  function tareaQue(db, u, es, etiqueta, para) {
    var TS = W.firebase.database.ServerValue.TIMESTAMP;
    return tareasDeEsteTablero(db, u).then(function (mias) {
      var hay = mias.filter(function (x) { return es(x.t); });
      if (hay.length) return hay[0].c;
      var c = nuevoCodigo(), upd = {};
      upd['tareas/' + c] = { dueno: u.uid, tablero: NOMBRE, creada: TS, etiqueta: etiqueta.slice(0, 60) };
      if (para) upd['tareas/' + c].para = para;
      upd['tareasPorProfe/' + u.uid + '/' + c] = true;
      return conTiempo(db.ref().update(upd), 15000).then(function () {
        /* dirigida: aparece en el historial del estudiante (las reglas piden que la tarea ya exista) */
        if (!para) return c;
        var ind = {};
        ind['tareasDe/' + para + '/' + c] = true;
        ind['tareasPara/' + u.uid + '/' + para + '/' + c] = true;   /* lo lee la cuenta unida por enlace personal */
        return conTiempo(db.ref().update(ind), 15000).then(function () { return c; });
      });
    });
  }
  function enSala(db, c) {
    if (!SALA) return Promise.resolve(c);
    /* en la sala, el estudiante lo lee de aquí (solo el dueño de la sala puede escribirlo) */
    return conTiempo(db.ref('salas/' + SALA + '/d/' + DOC).set({ j: JSON.stringify({ codigo: c }), t: W.firebase.database.ServerValue.TIMESTAMP }), 15000)
      .then(function () { return c; }, function () { return c; });
  }
  /* El profe: su tarea «Desde el tablero» para este tablero, o una nueva */
  var general = null;
  function tareaDelProfe(app, u) {
    var db = app.database();
    return tareaQue(db, u, function (t) { return t.etiqueta === ETIQUETA && !t.para; }, ETIQUETA, null)
      .then(function (c) { general = c; return enSala(db, c); });
  }

  /* El profe escribió con quién es la clase (ventana «Estudiante» de abrir.js): cada estudiante tiene
     su tarea dirigida de este tablero. Con uno solo, el enlace del tablero pasa a ser la suya; con
     varios, el enlace es uno para todos y sigue siendo el general. */
  var enCurso = Promise.resolve(), dirigida = false;   /* dirigida: ya hay estudiante; el código general no pisa el suyo */
  D.addEventListener('la:estudiantes', function (e) {
    var lista = (e.detail || []).filter(function (x) { return x && /^[A-Za-z0-9]{1,128}$/.test(x.id || ''); });
    var app = fb();
    if (!lista.length || !app || W.LA_PROFE !== true || COMO_ALUMNO) return;
    dirigida = true;
    var db = app.database();
    /* en fila detrás del código general (pedirCodigo): el del estudiante siempre queda de último */
    enCurso = enCurso.then(function () { return usuario(app.auth()); }).then(function (u) {
      if (!u || u.isAnonymous) return null;
      return Promise.all(lista.map(function (x) {
        return tareaQue(db, u, function (t) { return t.para === x.id; }, ETIQUETA + ' · ' + (x.nombre || ''), x.id);
      })).then(function (cods) {
        if (cods.length === 1) return cods[0];
        return general || tareaDelProfe(app, u);
      }).then(function (c) { return enSala(db, c); });
    }).then(function (c) {
      if (c) { codigo = c; aplicarTodo(); }
      /* abrir.js muestra el enlace en la ventana «Estudiante» en cuanto está listo (9 dic. 2026) */
      D.dispatchEvent(new CustomEvent('la:tarea', { detail: c ? { codigo: c, url: BASE + '?t=' + encodeURIComponent(NOMBRE) + '&tarea=' + c, para: lista.slice() } : { error: true } }));
    }, function (err) {
      console.warn('[tarea] sin tarea del estudiante:', err);
      D.dispatchEvent(new CustomEvent('la:tarea', { detail: { error: true } }));
    });
  });

  function pedirCodigo() {
    if (pedido) return;
    pedido = true;
    var app = fb();
    if (!app) { pedido = false; return; }
    var esProfe = W.LA_PROFE === true && !COMO_ALUMNO;
    if (esProfe) {
      enCurso = usuario(app.auth()).then(function (u) {
        if (!u || u.isAnonymous) return null;
        /* si la sala ya tiene su código, se reutiliza */
        return (SALA ? leerDocSala(app.database()).catch(function () { return null; }) : Promise.resolve(null))
          .then(function (c) { return c || (dirigida ? null : tareaDelProfe(app, u)); });
      }).then(function (c) {
        if (c && !dirigida) { codigo = c; aplicarTodo(); }
      }, function (e) { console.warn('[tarea] sin código de entrega:', e); });
    } else if (SALA) {
      /* el estudiante (o la vista de prueba): escucha el código que deja el profe */
      var miApp = app;
      if (COMO_ALUMNO) for (var i = 0; i < W.firebase.apps.length; i++) if (W.firebase.apps[i].name === 'vista-estudiante') miApp = W.firebase.apps[i];
      miApp.database().ref('salas/' + SALA + '/d/' + DOC).on('value', function (s) {
        var v = s.val(), c = null;
        try { c = v && JSON.parse(v.j).codigo; } catch (e) {}
        if (COD_RE.test(c || '')) { codigo = c; aplicarTodo(); }
      }, function () {});
    }
  }

  function revisar(raiz) {
    var l = enlaces(raiz);
    if (!l.length) return;
    if (codigo) l.forEach(completar); else pedirCodigo();
  }
  function arrancar() {
    revisar(D.body);
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === 'attributes') { revisar(m.target); continue; }
        for (var j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].nodeType === 1) revisar(m.addedNodes[j]);
      }
    }).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  }
  if (D.body) arrancar(); else D.addEventListener('DOMContentLoaded', arrancar);
})();

/* =====================================================================
   Rellenar el espacio en blanco (Arley, 9-dic-2026)
   «En muchos tableros quedan espacios en blanco: llénalos.» Cuando el
   ejercicio de la pestaña queda más bajo que la lámina, lo que puede
   crecer crece hasta llenar el panel, sin que el tablero (#escena) llegue
   a desplazarse:
     1. las cajas con desplazamiento interno (notas, chats, diálogos,
        listas): se quedan con su scroll, pero tan altas como el panel;
     2. los campos de escritura (textarea);
     3. las fotos (siempre completas, sin recorte);
     4. si aun así sobra espacio, el bloque toma todo el alto, sus columnas
        llegan hasta abajo y lo corto queda centrado (sin agrandar la letra).
   Las tarjetas no se estiran: quedaban vacías por dentro.
   Cada candidato prueba a crecer todo el alto del panel y se recorta lo
   que se pase, así cada columna se llena por su cuenta. Se rehace cada
   vez que el tablero vuelve a pintar, al cargar una foto y al cambiar el
   tamaño de la ventana. En pantallas angostas (donde el tablero ya se
   desplaza) no hace nada.
   ===================================================================== */
(function () {
  'use strict';
  var W = window, D = document;
  if (W.__laRellenar) return;
  W.__laRellenar = true;

  var tocados = [];           /* [{el, css}] estilo en línea original */
  var ocupado = false;

  function restaurar() {
    for (var i = 0; i < tocados.length; i++) {
      var t = tocados[i];
      if (t.scroll) t.el.__laAbajo = t.el.scrollHeight - t.el.clientHeight - t.el.scrollTop < 4;
      t.el.style.cssText = t.css;
      t.el.removeAttribute('data-la-relleno');
    }
    tocados = [];
  }
  function guardar(el) {
    tocados.push({ el: el, css: el.style.cssText });
    el.setAttribute('data-la-relleno', '');
  }
  var limite = 0;   /* borde de abajo del panel antes de crecer nada (el panel se estira si el contenido crece) */
  function fondoPanel(pan) {
    var pr = pan.getBoundingClientRect(), ps = getComputedStyle(pan);
    return pr.bottom - parseFloat(ps.paddingBottom) - parseFloat(ps.borderBottomWidth);
  }
  function holgura(pan) {
    var pr = pan.getBoundingClientRect();
    var ps = getComputedStyle(pan);
    var fondo = limite;
    var abajo = pr.top + parseFloat(ps.paddingTop);
    for (var i = 0; i < pan.children.length; i++) {
      var c = pan.children[i], s = getComputedStyle(c);
      if (s.display === 'none' || s.position === 'absolute' || s.position === 'fixed') continue;
      var r = c.getBoundingClientRect();
      if (!r.height && !r.width) continue;
      var b = r.bottom + (parseFloat(s.marginBottom) || 0);
      if (b > abajo) abajo = b;
    }
    return Math.floor(fondo - abajo - 6);
  }
  function candidatos(pan) {
    var scroll = [], areas = [], fotos = [];
    var todos = pan.querySelectorAll('*');
    for (var i = 0; i < todos.length; i++) {
      var el = todos[i];
      if (el.closest('[hidden],.popup,#velo,.av-host')) continue;
      var s = getComputedStyle(el);
      if (s.display === 'none' || s.display === 'inline' || s.visibility === 'hidden') continue;
      if (s.position === 'absolute' || s.position === 'fixed' || s.position === 'sticky') continue;
      if (s.float !== 'none') continue;
      var r = el.getBoundingClientRect();
      if (r.width < 120) continue;
      var tag = el.tagName;
      if (tag === 'TEXTAREA') { if (r.height >= 60) areas.push(el); continue; }
      if (tag === 'IMG') { if (r.height >= 80 && s.maxHeight !== 'none' && el.complete) fotos.push(el); continue; }
      if (/^(BUTTON|A|INPUT|SELECT|LABEL|LI|P|H1|H2|H3|H4|SPAN|B|I|EM|STRONG|SVG|svg|FIGCAPTION|TABLE|TR|TD)$/.test(tag)) continue;
      if (/auto|scroll/.test(s.overflowY) && s.maxHeight !== 'none' && r.height >= 24) { scroll.push(el); continue; }
    }
    return scroll.concat(areas, fotos);
  }
  function crecer(el, pan, maxG) {
    var h0 = el.getBoundingClientRect().height;
    var esImg = el.tagName === 'IMG';
    var esScroll = !esImg && el.tagName !== 'TEXTAREA' && /auto|scroll/.test(getComputedStyle(el).overflowY);
    var abajo = esScroll && (el.__laAbajo !== undefined ? el.__laAbajo : el.scrollHeight - el.clientHeight - el.scrollTop < 4), top = el.scrollTop;
    el.__laAbajo = undefined;
    guardar(el);
    if (esScroll) tocados[tocados.length - 1].scroll = true;
    function poner(h) {
      h = h / zLam();
      if (esImg) { el.style.maxHeight = h + 'px'; }
      else if (esScroll) { el.style.maxHeight = h + 'px'; el.style.height = h + 'px'; }
      else { el.style.minHeight = h + 'px'; }
    }
    poner(h0 + maxG);
    var sobra = holgura(pan);            /* negativa si se pasó */
    var hNueva = el.getBoundingClientRect().height;
    if (W.__laRellenoDebug) console.log('[relleno] crecer', el.className, h0, maxG, hNueva, sobra);
    if (sobra < 0) { poner(Math.max(h0, hNueva + sobra)); }
    if (el.getBoundingClientRect().height - h0 < 10) {   /* no valió la pena */
      var t = tocados.pop(); el.style.cssText = t.css;
      el.removeAttribute('data-la-relleno');
    }
    if (esScroll) el.scrollTop = abajo ? el.scrollHeight : top;
  }
  function zLam() { var l = D.getElementById('lamina'), z = (l && parseFloat(l.style.zoom)) || 1; if (M2 && l) { var pp = l.querySelector('.panel'); if (pp) z *= parseFloat(pp.style.zoom) || 1; } return z; }
  /* (13-dic-2026, Arley: «todo con un mismo tamaño de letra») ya no se agranda
     el contenido. Lo que sobra abajo se reparte: el bloque del panel toma todo
     el alto; si tiene columnas, cada columna llega hasta abajo (su fondo y su
     borde también) y, si a una columna le sobra alto, su contenido queda
     centrado en ella en vez de dejar un hueco abajo. */
  function alto(c) {
    var top = Infinity, bot = -Infinity;
    for (var i = 0; i < c.children.length; i++) {
      var s = getComputedStyle(c.children[i]);
      if (s.display === 'none' || s.position === 'absolute' || s.position === 'fixed') continue;
      var r = c.children[i].getBoundingClientRect();
      if (!r.height) continue;
      top = Math.min(top, r.top - (parseFloat(s.marginTop) || 0));
      bot = Math.max(bot, r.bottom + (parseFloat(s.marginBottom) || 0));
    }
    return bot > top ? bot - top : 0;
  }
  /* (v76) una caja que contiene una foto que se ajusta a su contenedor (container-type:size) no se rellena arriba: la foto se achicaba */
  function tieneCv(el) { if (getComputedStyle(el).containerType === 'size') return true; var l = el.querySelectorAll('div,figure,section'); for (var i = 0; i < l.length; i++) if (getComputedStyle(l[i]).containerType === 'size') return true; return false; }
  function centrar(c, z) {
    if (tieneCv(c)) return;
    var s = getComputedStyle(c), r = c.getBoundingClientRect();
    if (/flex/.test(s.display) && /column/.test(s.flexDirection) && /center|space/.test(s.justifyContent)) return;
    var util = r.height - (parseFloat(s.paddingTop) + parseFloat(s.paddingBottom) + parseFloat(s.borderTopWidth) + parseFloat(s.borderBottomWidth)) * z;
    var sobra = util - alto(c);
    if (sobra < 40) return;
    guardar(c);
    c.style.paddingTop = (parseFloat(s.paddingTop) + sobra / 2 / z) + 'px';
  }
  function repartir(pan) {
    var z = zLam(), hs = [];
    for (var i = 0; i < pan.children.length; i++) {
      var c = pan.children[i], p = getComputedStyle(c);
      if (p.position !== 'absolute' && p.position !== 'fixed' && p.display !== 'none' && c.getBoundingClientRect().height) hs.push(c);
    }
    var S = holgura(pan);
    if (!hs.length || S < 24) return;
    if (hs.length !== 1) {   /* varios bloques sueltos: el grupo queda centrado en el alto */
      if (tieneCv(pan)) return;
      guardar(hs[0]);
      hs[0].style.marginTop = ((parseFloat(getComputedStyle(hs[0]).marginTop) || 0) + S / 2 / z) + 'px';
      return;
    }
    var c = hs[0], d = getComputedStyle(c).display;
    for (var k = 0; k < 4 && d === 'block' && c.children.length === 1; k++) { c = c.children[0]; d = getComputedStyle(c).display; }
    var fila = /grid/.test(d) || (/flex/.test(d) && !/column/.test(getComputedStyle(c).flexDirection));
    if (fila) {   /* (14-dic) una sola columna: no se estiran sus filas (botones y tarjetas deformes); se centra */
      var lx = {};
      for (var q = 0; q < c.children.length; q++) { var hq = c.children[q], sq = getComputedStyle(hq); if (sq.display !== 'none' && sq.position !== 'absolute') lx[Math.round(hq.getBoundingClientRect().left)] = 1; }
      if (Object.keys(lx).length < 2) return;
    }
    guardar(c);
    c.style.minHeight = (c.getBoundingClientRect().height + S) / z + 'px';
    var cols = [];
    if (fila) {
      c.style.alignItems = 'stretch';
      if (d === 'grid' || d === 'inline-grid') c.style.alignContent = 'stretch';
      for (var j = 0; j < c.children.length; j++) {
        var h = c.children[j], hsS = getComputedStyle(h);
        if (hsS.display === 'none' || hsS.position === 'absolute') continue;
        cols.push(h);
      }
      /* si todas las columnas quedaron una debajo de otra, no hay columnas */
      var lados = {}; cols.forEach(function (h) { lados[Math.round(h.getBoundingClientRect().left)] = 1; });
      if (Object.keys(lados).length < 2) { cols = []; fila = false; }
    }
    if (fila) cols.forEach(function (h) { if (!h.querySelector('[data-la-relleno]')) centrar(h, z); });
    else centrar(c, z);
  }
  /* (13-dic-2026, Arley: «céntralas, eso le da más estética») Una foto que va
     en su propia columna, junto a otra más alta, queda en el centro de su
     columna (vertical y horizontal) en vez de pegada arriba con vacío debajo. */
  function centrarFotos(pan) {
    var ims = pan.querySelectorAll('img');
    for (var i = 0; i < ims.length; i++) {
      var im = ims[i], ir = im.getBoundingClientRect();
      if (!im.offsetParent || ir.width < 160 || im.closest('button, .tarjeta, .cara, [data-la-relleno]')) continue;
      /* tarjetas que giran (caras con position:absolute): centrar su columna las deja sin ancho */
      for (var ab = im.parentElement, abs = false; ab && ab !== pan; ab = ab.parentElement) if (getComputedStyle(ab).position === 'absolute' || /(^|\s)tj-/.test(ab.className)) { abs = true; break; }
      if (abs) continue;
      var c = im.parentElement;
      while (c && c !== pan) {
        var P = c.parentElement, ps = P && getComputedStyle(P);
        if (ps && (/grid/.test(ps.display) || (/flex/.test(ps.display) && !/column/.test(ps.flexDirection)))) {
          var lados = 0;
          for (var j = 0; j < P.children.length; j++) { var h = P.children[j]; if (h !== c && h.offsetParent && Math.abs(h.getBoundingClientRect().top - c.getBoundingClientRect().top) < 40 && h.getBoundingClientRect().width > 80) lados++; }
          if (lados) break;
        }
        c = P;
      }
      if (!c || c === pan) continue;
      var cr = c.getBoundingClientRect();
      if (ir.height < cr.height * 0.55) continue;   /* columna con mucho más que la foto */
      if (c.parentElement.getBoundingClientRect().height - cr.height < 24) continue;   /* ya llena su fila */
      /* el centro es el de la parte de la columna que se VE (si el tablero
         baja más que la ventana, la foto no se va debajo del borde) */
      var esc = D.getElementById('escena'), z = zLam();
      var fila = c.parentElement.getBoundingClientRect();
      var visto = Math.min(fila.bottom, esc ? esc.getBoundingClientRect().bottom - 16 : fila.bottom);
      var kids = c.children, top = Infinity, bot = -Infinity;
      for (var k = 0; k < kids.length; k++) { var kr = kids[k].getBoundingClientRect(); if (!kr.height) continue; top = Math.min(top, kr.top); bot = Math.max(bot, kr.bottom); }
      if (!isFinite(top)) continue;
      var sobra = (visto - cr.top) - (bot - top);
      var cs = getComputedStyle(c);
      if (/flex/.test(cs.display) && /column/.test(cs.flexDirection) && /center|space/.test(cs.justifyContent)) continue;   /* ya se centra sola */
      if (tieneCv(c)) continue;
      var filaAntes = fila.height;
      guardar(c);
      c.style.alignSelf = 'stretch';
      c.style.display = 'flex'; c.style.flexDirection = 'column';
      c.style.justifyContent = 'flex-start'; c.style.alignItems = 'center';
      if (sobra > 8) c.style.paddingTop = (parseFloat(cs.paddingTop) + sobra / 2 / z) + 'px';
      if (c.parentElement.getBoundingClientRect().height > filaAntes + 1) c.style.paddingTop = '';   /* nunca alarga la fila */
    }
  }
  /* (13-dic-2026, Arley: «que no tenga que hacer scroll») Si una pestaña no
     cabe en la ventana, la lámina se encoge solo lo necesario, como mucho un
     15 % menos que las demás; al volver a una pestaña que cabe, recupera su
     tamaño. W.__laSinEncajar = true lo apaga. */
  /* (14-dic, motor 2: Arley, «el tamaño de la letra debe quedar en todos los tableros igual»)
     En los tableros del motor 2 la letra del texto principal de cada pestaña mide siempre lo mismo
     en pantalla (17 px a 1366, 20 px en tableros de niños) y NUNCA se encoge: lo que no cabe pasa
     de página (libro). Fotos sin marco ni caja alrededor. */
  var M2_TABLEROS = [];   /* piloto: se prueba con ?motor=2 (y ?motor=1 lo apaga) */
  var M2 = (function () {
    try {
      var q = /[?&]motor=(\d)/.exec(location.search);
      if (q) sessionStorage.setItem('la-motor', q[1]);
      var v = sessionStorage.getItem('la-motor');
      if (v) return v === '2';
    } catch (e) {}
    var n = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
    return M2_TABLEROS.indexOf(n) >= 0;
  })();
  W.__laMotor2 = M2;
  if (M2) {
    D.documentElement.classList.add('la-m2');
    D.documentElement.setAttribute('data-tablero', (location.pathname.split('/').pop() || '').replace(/(-v)?\.html$/, ''));
    /* ajustes de composición por tablero del motor 2 (sin tocar el tablero cifrado) */
    var M2_CSS = {
      'a1-que-llevo-en-la-maleta':
        '.ropa-g{align-content:center}.ropa-g .tarjeta{height:clamp(110px,calc((100vh / var(--laZ,1) - 330px) / 2),200px)!important;min-height:0!important;max-height:clamp(110px,calc((100vh / var(--laZ,1) - 330px) / 2),200px)!important}' +
        '.pal-g .pal-t{padding-top:8px!important;padding-bottom:8px!important;min-height:0!important}.tareas3 .pasos-m{gap:2px}.ropa-lado{gap:6px!important;padding-top:12px!important;padding-bottom:12px!important}.ropa-lado .vent-tab td{padding-top:3px!important;padding-bottom:3px!important}.ropa-lado .puente{line-height:1.3!important;margin-top:6px!important}.ficha-esc .campo-t{min-height:0!important}'
    };
    var nm = D.documentElement.getAttribute('data-tablero');
    if (M2_CSS[nm]) { var st2 = D.createElement('style'); st2.textContent = '@media (min-width:1024px){' + M2_CSS[nm].replace(/(^|})([^{]+){/g, function (a, b, sel) { return b + sel.split(',').map(function (x) { return 'html.la-m2 ' + x.trim(); }).join(',') + '{'; }) + '}'; D.head.appendChild(st2); }
  }
  function letraDominante(pan) {
    var m = {}, best = 0, bf = 0, w = D.createTreeWalker(pan, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var tx = n.textContent.trim(); if (tx.length < 3) continue;
      var e = n.parentElement; if (!e || !e.offsetParent || /^(H1|H2|H3|H4|BUTTON)$/.test(e.tagName) || e.closest('.solo-profe,.la-libro,.av-host,button,.la-oculto')) continue;
      var f = Math.round(parseFloat(getComputedStyle(e).fontSize)); m[f] = (m[f] || 0) + tx.length;
    }
    for (var k in m) if (m[k] > best) { best = m[k]; bf = +k; }
    return bf;
  }
  /* (15-dic) memoria por pestaña: lo que se cedió (foto o zoom) no se deshace al avanzar de ítem */
  function memoria(lam) {
    var vk = W.innerWidth + 'x' + W.innerHeight;
    if (!W.__laCedeMem || W.__laCedeMem.v !== vk) W.__laCedeMem = { v: vk };
    var pan = lam && lam.querySelector('.panel');
    var on = D.querySelector('#indice .it.on'), dk = pan ? ((on && on.textContent) || '') + '|' + ((pan.querySelector('.du,.entra>*') || {}).className || '') + '|' + pan.querySelectorAll('img').length : '';
    return { m: W.__laCedeMem, dk: dk };
  }
  function encajar(lam, esc) {
    var zb = lam.__laBase;
    if (!zb || W.__laSinEncajar || W.innerWidth < 1024) return;
    if (M2) {
      var pan2 = lam.querySelector('.panel');
      if (!pan2) return;
      var fd = letraDominante(pan2);
      if (!fd) return;
      var lado = D.getElementById('lado'), nino = !!lado && /\b(niños|children|kids|crianças)\b/i.test(lado.textContent || '');
      var esc0 = zb / (nino ? 1.15 : 0.9), meta = (nino ? 19 : 16) * esc0;
      var zm = Math.max(zb * 0.8, Math.min(zb * 1.3, meta / fd));
      /* la lámina (cabecera, pestañas, «Hecha») queda igual en todas las pestañas; solo el contenido se ajusta */
      if (Math.abs((parseFloat(lam.style.zoom) || 1) - zb) > 0.004) lam.style.zoom = Math.abs(zb - 1) < 0.005 ? '' : zb.toFixed(3);
      lam.style.setProperty('--laZ', zb);
      var zp = zm / zb;
      pan2.style.zoom = Math.abs(zp - 1) < 0.005 ? '' : zp.toFixed(3);
      pan2.style.setProperty('--laZ', zm);
      /* si aún no cabe, cede como mucho 1,5 px de letra (casi imperceptible); lo demás, páginas */
      var piso2 = Math.max(zb * 0.8, (meta - 1.5) / fd);
      for (var k2 = 0; k2 < 4; k2++) {
        var ov2 = esc.scrollHeight - esc.clientHeight;
        if (ov2 <= 1) break;
        var alto2 = pan2.getBoundingClientRect().height, zt = zm * (alto2 - ov2 - 4) / alto2;
        zt = Math.max(piso2, zt);
        if (zt >= zm - 0.002) break;
        zm = zt; zp = zm / zb;
        pan2.style.zoom = zp.toFixed(3); pan2.style.setProperty('--laZ', zm);
      }
      return;   /* nunca se encoge: lo que no cabe, pasa de página */
    }
    function poner(z) { lam.style.zoom = Math.abs(z - 1) < 0.005 ? '' : z.toFixed(3); lam.style.setProperty('--laZ', zb); }   /* --laZ se queda: así lo medido en vh también encoge */
    var zr = zb;
    if (Math.abs((parseFloat(lam.style.zoom) || 1) - zr) > 0.001) poner(zr);
    /* (v54, Arley 14-dic: «deja el mismo tamaño de letra; cuando vas cambiando el tamaño se ve extraño»)
       la letra ya no cambia de una pestaña a otra: si algo no cabe, ceden primero las fotos */
    cederFotos(lam, esc);
  }
  var cedidas = [];
  function cederFotos(lam, esc) {
    for (var i = 0; i < cedidas.length; i++) { cedidas[i].e.style.maxHeight = cedidas[i].mh; cedidas[i].e.style.objectFit = cedidas[i].of; }
    cedidas = [];
    var pan = lam.querySelector('.panel');
    /* (15-dic, Arley: «no me gusta que se agrande y luego se achique») lo que una foto cedió se recuerda:
       al avanzar de ítem o aparecer la retroalimentación la foto no vuelve a crecer; se olvida solo al cambiar la ventana */
    var mm = memoria(lam), mem = mm.m, dk = mm.dk;
    if (pan) [].slice.call(pan.querySelectorAll('img')).forEach(function (im) {
      var h = mem[dk + '|' + im.getAttribute('src')];
      if (h && im.offsetParent && !im.closest('.av-host,.tj,.la-oculto')) {
        if (!im.__laCede) { cedidas.push({ e: im, mh: im.style.maxHeight, of: im.style.objectFit }); im.__laCede = 1; }
        im.style.maxHeight = h + 'px'; im.style.objectFit = 'contain';
      }
    });
    if (!pan || esc.scrollHeight - esc.clientHeight <= 1) { cedidas.forEach(function (c) { c.e.__laCede = 0; }); return; }
    var z = zLam(), ims = [].slice.call(pan.querySelectorAll('img')).filter(function (im) {
      var r = im.getBoundingClientRect();
      return im.offsetParent && r.height / z > 120 && !im.closest('.av-host,.tj,.la-oculto');
    }).sort(function (a, b) { return b.getBoundingClientRect().height - a.getBoundingClientRect().height; });
    for (var k = 0; k < 4 && ims.length; k++) {
      var over = (esc.scrollHeight - esc.clientHeight) / z;
      if (over <= 1) return;
      for (var j = 0; j < ims.length && over > 1; j++) {
        var im = ims[j], h = im.getBoundingClientRect().height / z, quita = Math.min(over + 4, h - 110);
        if (quita <= 1) continue;
        if (!im.__laCede) { cedidas.push({ e: im, mh: im.style.maxHeight, of: im.style.objectFit }); im.__laCede = 1; }
        im.style.maxHeight = Math.floor(h - quita) + 'px'; im.style.objectFit = 'contain';
        mem[dk + '|' + im.getAttribute('src')] = Math.floor(h - quita);
        over -= quita;
      }
    }
    for (var q = 0; q < cedidas.length; q++) cedidas[q].e.__laCede = 0;
  }
  /* (15-dic, Arley: «un solo tamaño de letra en todo el tablero») ya no se encoge nada por pestaña:
     la lámina conserva siempre su escala base; si algo no cabe ceden las fotos (cederFotos) y lo demás pasa de página (libro). */
  function encoger(lam, esc) {   /* (15-dic) sin encoger: al 100 %, lo que no cabe cede en fotos y pasa de página */
    if (esc.scrollHeight - esc.clientHeight > 1 && W.console) console.warn('[tablero] no cabe al 100 %');
  }
  /* (13-dic) Estilo libro (Arley: «evitar el scroll y dejar estilo libro»):
     una misión o un chat de lectura que aún no cabe después de encoger se
     parte en páginas que se pasan con ‹ ›. No se mueve ningún elemento del
     tablero (las rutas del espejo en vivo siguen iguales): se ocultan con una
     clase y la barra se pone al final del contenedor. */
  var CHEV = function (d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  function piezas(c) {
    var r = c;
    while (r.children.length === 1 && r.children[0].children.length > 1 && !r.children[0].classList.contains('la-libro')) r = r.children[0];
    var it = [];
    for (var j = 0; j < r.children.length; j++) {
      var h = r.children[j];
      if (h.classList.contains('la-libro') || h.tagName === 'STYLE' || h.tagName === 'SCRIPT') continue;
      if (c.classList.contains('mision') ? !h.classList.contains('paso-m') : h.classList.contains('grupo')) continue;
      if (!h.classList.contains('la-oculto') && getComputedStyle(h).display === 'none') continue;   /* (v76) lo invisible (p. ej. .fb) no es una página */
      if (/^(B|STRONG|SPAN|I|EM|SMALL|BR)$/.test(h.tagName) || h.classList.contains('fila') || h.classList.contains('du-fin') || h.classList.contains('fb')) continue;   /* rótulos y botones: siempre a la vista */
      if (/^H[1-6]$/.test(h.tagName) || /(^|\s)[\w-]*(-t|-tit|titulo|tit)(\s|$)/.test(h.className) || h.classList.contains('cuenta')) continue;   /* (v76) el título de la caja no se pagina: siempre a la vista */
      it.push(h);
    }
    return { r: r, it: it };
  }
  function desarmar(c) {
    var L = c.__laLibro; if (!L) return;
    for (var i = 0; i < L.it.length; i++) L.it[i].classList.remove('la-oculto');
    L.nav.remove(); L.r.classList.remove('la-libro-on', 'la-libro-flex'); c.__laLibro = null;
  }
  function libro(pan, esc, lam) {
    if (W.innerWidth < 1024) return;
    var hechos = pan.querySelectorAll('.la-libro');
    var ultima = [];
    for (var h = 0; h < hechos.length; h++) {
      var c0 = hechos[h].parentNode, o = c0; while (o && !o.__laLibro) o = o.parentElement;
      if (o && piezas(o).it.length !== o.__laLibro.it.length) { desarmar(o); ultima.push(o); }
    }
    /* sin cajitas con scroll (Arley, 13-dic): lo que no cabe en su caja pasa a páginas */
    var cand = [], todos = pan.getElementsByTagName('*');
    for (var t = 0; t < todos.length; t++) {
      var e = todos[t];
      if (e.__laLibro || /^(TEXTAREA|SELECT|INPUT|IMG|SVG|BUTTON)$/i.test(e.tagName) || e.closest('.la-libro,.av-host')) continue;
      if (e.classList.contains('la-sin-scroll')) { cand.push(e); continue; }
      if (e.scrollHeight - e.clientHeight <= 4 || e.clientHeight < 40) continue;
      var oy = getComputedStyle(e).overflowY;
      if (oy !== 'auto' && oy !== 'scroll') continue;
      e.classList.add('la-sin-scroll'); cand.push(e);
    }
    if (cand.length && lam) encajar(lam, esc);   /* primero encoger un poco; solo si no basta, páginas */
    if (esc.scrollHeight - esc.clientHeight <= 1) return;
    var ex = pan.querySelectorAll('.mision, .chat');
    for (var x = 0; x < ex.length; x++) {
      if (cand.indexOf(ex[x]) >= 0) continue;
      if (ex[x].classList.contains('chat') && pan.querySelector('textarea, input[type="text"]')) continue;
      cand.push(ex[x]);
    }
    function generico() {   /* (v76) la lista con MÁS piezas de verdad (≥3 de 28 px o más); a igualdad, la más baja. Nunca dentro de otra ya paginada. */
      var mejor = null, mn = 0, mh = 0;
      for (var g = 0; g < todos.length; g++) {
        var eg = todos[g];
        if (eg.__laLibro || eg.closest('.la-libro,.av-host,.tj,.solo-profe,svg,button,.la-libro-on') || /^(TEXTAREA|SELECT|INPUT|IMG|BUTTON|P|LABEL|SPAN|B|I|A)$/i.test(eg.tagName)) continue;
        var rg = eg.getBoundingClientRect(); if (rg.height < 150 || !eg.offsetParent) continue;
        var n = piezas(eg).it.filter(function (x) { return x.getBoundingClientRect().height >= 28; }).length;
        if (n < 3) continue;
        if (n > mn || (n === mn && rg.height < mh)) { mejor = eg; mn = n; mh = rg.height; }
      }
      return mejor;
    }
    function correr(lista) {
    for (var i = 0; i < lista.length; i++) {
      var c = lista[i];
      if (c.__laLibro) continue;
      var P = piezas(c), it = P.it;
      if (it.length < 2) continue;
      var o0 = esc.scrollHeight - esc.clientHeight;
      montarLibro(c, P);
      var k = it.length;
      while (k > 1 && esc.scrollHeight - esc.clientHeight > 1) { k--; hoja(c, k, 0); }
      if (esc.scrollHeight - esc.clientHeight >= o0 - 2) { desarmar(c); continue; }   /* (v76) esta lista no era la que se salía */
      if (k === it.length) { desarmar(c); continue; }
      if (ultima.indexOf(c) >= 0) hoja(c, k, Math.ceil(it.length / k) - 1);
      if (esc.scrollHeight - esc.clientHeight <= 1) return true;
    }
    return false;
    }
    if (correr(cand)) return;
    for (var tr = 0; tr < 4 && esc.scrollHeight - esc.clientHeight > 1; tr++) { var g1 = generico(); if (!g1) break; if (correr([g1])) break; }
  }
  function montarLibro(c, P) {
    var it = P.it;
    var nav = D.createElement('div');
    nav.className = 'la-libro';
    nav.innerHTML = '<button type="button" class="la-lib-a" aria-label="&lsaquo;">' + CHEV('m15 18-6-6 6-6') + '</button><span></span><button type="button" class="la-lib-s" aria-label="&rsaquo;">' + CHEV('m9 18 6-6-6-6') + '</button>';
    c.__laLibro = { it: it, k: it.length, p: 0, nav: nav, r: P.r };
    P.r.appendChild(nav);
    P.r.classList.add('la-libro-on');
    var dsp = getComputedStyle(P.r).display;
    if (dsp !== 'grid' && dsp !== 'flex' && dsp !== 'inline-grid' && dsp !== 'inline-flex') P.r.classList.add('la-libro-flex');
    nav.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !c.__laLibro) return;
      var L = c.__laLibro, n = Math.ceil(L.it.length / L.k);
      var p = Math.max(0, Math.min(n - 1, L.p + (b.classList.contains('la-lib-s') ? 1 : -1)));
      if (p !== L.p) { hoja(c, L.k, p); luego(); }
    });
  }
  function hoja(c, k, p, todo) {
    var L = c.__laLibro, it = L ? L.it : [];
    if (!L) return;
    L.k = k; L.p = p;
    for (var i = 0; i < it.length; i++) it[i].classList.toggle('la-oculto', !todo && (i < p * k || i >= (p + 1) * k));
    var n = Math.ceil(it.length / k);
    L.nav.querySelector('span').textContent = (p + 1) + ' / ' + n;
    L.nav.querySelector('.la-lib-a').disabled = p === 0;
    L.nav.querySelector('.la-lib-s').disabled = p >= n - 1;
  }
  function conScroll(pan) {
    var n = 0, l = pan.getElementsByTagName('*');
    for (var i = 0; i < l.length; i++) {
      var e = l[i];
      if (e.tagName === 'TEXTAREA' || e.scrollHeight - e.clientHeight <= 4 || e.clientHeight < 40 || e.closest('.av-host')) continue;
      var oy = getComputedStyle(e).overflowY;
      if (oy === 'auto' || oy === 'scroll') n++;
    }
    return n;
  }
  var roPan = null, panVigilado = null;
  /* (14-dic, v48) Preguntas que se abren (.cajas > .caja): en pantalla
     ancha van en dos columnas y solo una queda abierta a la vez, para que
     abrir varias no empuje «Hecha» por debajo del borde. Corre igual en las
     dos pantallas (el clic del profe llega al estudiante). */
  D.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.fila .sig, .fila .todo, .fila .re')) { setTimeout(luego, 0); return; }
    var b = e.target && e.target.closest && e.target.closest('.cajas > .caja > button');
    if (!b || W.innerWidth < 1024) return;
    setTimeout(function () {
      var c = b.parentNode;
      if (c.classList.contains('abierta')) {
        var hs = c.parentNode.children;
        for (var i = 0; i < hs.length; i++) if (hs[i] !== c) hs[i].classList.remove('abierta');
      }
      luego();   /* abrir o cerrar cambia el alto: se vuelve a medir todo */
    }, 0);
  });
  /* motor 2: la foto sale de su caja (Arley, 14-dic: «saca las imágenes de los contenedores»):
     sin borde, fondo, sombra ni relleno alrededor; la foto va suelta sobre el papel */
  function sinMarco(pan) {
    var ims = pan.querySelectorAll('img');
    for (var i = 0; i < ims.length; i++) {
      var im = ims[i]; if (im.closest('.tj,.av-host,.la-libro')) continue;
      var r = im.getBoundingClientRect(); if (r.height < 100 || r.width < 140) continue;
      im.classList.add('la-suelta');
      var a = im.parentElement;
      for (var k = 0; k < 3 && a && a !== pan; k++, a = a.parentElement) {
        var ar = a.getBoundingClientRect();
        if (ar.width * ar.height > r.width * r.height * 2.2) break;   /* ya no es la caja de la foto */
        a.classList.add('la-sin-caja');
      }
    }
  }
  function cajas2(pan) {
    var l = pan.querySelectorAll('.cajas');
    for (var i = 0; i < l.length; i++) {
      var c = l[i];
      c.classList.toggle('la-cajas2', c.children.length >= 4 && c.offsetWidth >= 640);
    }
    /* (v48) diálogo línea a línea: con muchas líneas a la vista, dos columnas (se lee de arriba abajo y luego a la derecha) */
    var ds = pan.querySelectorAll('.dialogo');
    for (var k = 0; k < ds.length; k++) {
      var d = ds[k], n = 0;
      for (var m = 0; m < d.children.length; m++) if (d.children[m].offsetParent) n++;
      var dos = n > 6 && (d.offsetWidth >= 640 || d.classList.contains('la-dial2'));
      d.classList.toggle('la-dial2', dos);
      var col = n > 12 ? 3 : 2;
      d.style.setProperty('--la-filas', dos ? Math.ceil(n / col) : '');
      d.style.setProperty('--la-cols', dos ? col : '');
    }
  }
  /* (15-dic, Arley: «al dar check no debe aparecer nada debajo ni mover el tablero; solo cambia de color; la explicación la da el profe»)
     Se oculta todo texto de retroalimentación (.fb). La opción, la caja o el botón solo se pintan: verde acierto, rojo error. Botones centrados. */
  (function () {
    var st = D.createElement('style');
    st.textContent =
      '#lamina .fb,#lamina .fb.ok,#lamina .fb.mal{display:none!important}' +
      '#lamina :has(> .fb.ok) textarea,#lamina :has(> .fb.ok) input[type="text"],#lamina :has(> .fb.ok) input:not([type]){border-color:#2f7d4f!important;box-shadow:0 0 0 3px rgba(47,125,79,.25)!important;background:#eaf6ee!important}' +
      '#lamina :has(> .fb.mal) textarea,#lamina :has(> .fb.mal) input[type="text"],#lamina :has(> .fb.mal) input:not([type]){border-color:#b3392f!important;box-shadow:0 0 0 3px rgba(179,57,47,.22)!important;background:#fbecea!important}' +
      '#lamina .fila,#lamina .du-fin{justify-content:center!important}';
    D.head.appendChild(st);
  })();
  /* (15-dic, Arley: «que no queden unos ejercicios con la letra más grande y otros más pequeña»)
     UNA sola letra de lectura (sans) en todo el tablero: todo texto sans de entre 16 y 26 px se lleva a LA_LETRA.
     Lo más pequeño (créditos, botones mini, contadores) y los títulos display (serif) no se tocan. Sin zoom por pestaña. */
  var LA_LETRA = 16;   /* Arial 12 pt = 16 px (Arley, 15-dic 23:32: «Arial 13 quedó muy grande»)*/
  (function () {
    var st = D.createElement('style');
    /* (v76) Arial 13 pt en TODO el texto, por CSS (vale también para lo que el ejercicio pinta después de un clic):
       lectura, ejercicios, botones, ventanas y menú. Solo los títulos (h1–h4) van más grandes, también en Arial. */
    var NO = 'h1,h2,h3,h4,h1 *,h2 *,h3 *,h4 *,.av-host,.av-host *,svg,svg *,.tn-pal,.tn-pal *,.tn-q,.tn-q *,.tn-fin,.tn-fin *';
    st.textContent = '#lamina,#lamina *,#lado,#lado *,#indice,#indice *,#velo,#velo *{font-family:Arial,Helvetica,sans-serif!important}' +
      '#lamina .panel :not(' + NO + '),#velo :not(' + NO + '),#lamina .pie :not(svg,svg *),#indice :not(svg,svg *){font-size:' + LA_LETRA + 'px!important;line-height:1.4}' +
      '#lamina .panel :is(h1,h2,h3,h4){font-size:max(1.35em,22px)!important;line-height:1.2}' +
      /* (v76) «Siguiente» siempre en el mismo sitio: abajo, en el centro de la barra de «Reiniciar» y «Hecha».
         Flota (no ocupa lugar), así que al aparecer no empuja ni corre nada. «Anterior» queda a su izquierda. */
      '#lamina .panel :has(.du-nav,.du-sig,.du-go):not(.panel){position:static!important}' +
      /* (v76, Arley: «estilo libro») «Siguiente» en el borde derecho y «Anterior» en el izquierdo, a media altura,
         siempre en el mismo sitio; botón redondo con flecha (el texto queda para lectores de pantalla). */
      '#lamina .panel :is(.du-nav,.du-sig,.du-go){position:absolute!important;top:50%;width:52px!important;min-width:0!important;height:52px!important;padding:0!important;margin:0!important;border-radius:50%!important;display:grid!important;place-items:center;font-size:0!important;color:transparent;z-index:4;background:var(--naranja,#D96C38)!important;border:3px solid #fff!important;box-shadow:0 4px 14px #0004!important}' +
      '#lamina .panel :is(.du-nav,.du-sig,.du-go) svg{width:28px!important;height:28px!important;color:#fff;stroke:#fff}' +
      '#lamina .panel :is(.du-nav[data-d="1"],.du-sig,.du-go){right:-20px;transform:translateY(-50%)}' +
      '#lamina .panel .du-nav[data-d="-1"]{left:-20px;transform:translateY(-50%)}' +
      '#lamina .panel :is(.du-nav,.du-sig,.du-go):hover{filter:brightness(1.08)}' +
      /* foto con su pie: el nombre arriba y el botón abajo, centrados con la foto */
      '#lamina .panel .du-figpie{display:contents!important}' +
      '#lamina .panel .du-fig{align-items:center!important}' +
      '#lamina .panel .du-fig > .du-figpie > :not(button):not(.du-cred){order:-1;align-self:center!important;text-align:center!important;font-weight:700}' +
      '#lamina .panel .du-fig > .du-figpie > button{order:2;align-self:center!important}' +
      '#lamina .fila{justify-content:center!important;align-items:center;min-height:44px}' +
      /* la fila de «Comprobar» guarda siempre su alto (44 px), aparezca o no un botón: nada se corre.
         Si lleva un solo botón principal, este queda fijo en el centro y «Deshacer/Mostrar» aparecen a su derecha sin moverlo. */
      '#lamina .panel .fila:not(:has(> :not(.du-und,.du-ver,.du-nav,.du-sig,.du-go,.fb) ~ :not(.du-und,.du-ver,.du-nav,.du-sig,.du-go,.fb))){display:grid!important;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);column-gap:12px}' +
      '#lamina .panel .fila:not(:has(> :not(.du-und,.du-ver,.du-nav,.du-sig,.du-go,.fb) ~ :not(.du-und,.du-ver,.du-nav,.du-sig,.du-go,.fb))) > *{grid-row:1;grid-column:2}' +
      '#lamina .panel .fila:not(:has(> :not(.du-und,.du-ver,.du-nav,.du-sig,.du-go,.fb) ~ :not(.du-und,.du-ver,.du-nav,.du-sig,.du-go,.fb))) > :is(.du-und,.du-ver){grid-column:3;justify-self:start}';
    D.head.appendChild(st);
  })();
  function unificarLetra(pan) { /* (v76) la letra la pone el CSS de arriba, sin medir */ }
  /* (15-dic, Arley: «donde hay espacios grandes, agrega una imagen») Si tras llenar y antes de centrar sobra
     mucho alto en una columna, se agrega una foto real del tema (lista LA_FOTOS por tablero, Unsplash, con crédito). */
var LA_FOTOS = {"a1-en-el-cafe": [["1561667600-3475b32d30b8", "Matthew Poetker", ["Una persona sirve café de un termo", "Someone pouring coffee from a large flask", "Uma pessoa serve café de uma garrafa térmica"]], ["1545184180-25d471fe75eb", "Kyle Loftus", ["Un hombre con portátil y una taza de café", "A man with a laptop and a cup of coffee", "Um homem com notebook e uma xícara de café"]], ["1760623681430-9224e69d9683", "Julio Lopez", ["Dos amigas conversan en un café", "Two friends talking in a café", "Duas amigas conversam em um café"]]], "a2-que-paso-el-domingo": [["1783119548884-62ac580ceba6", "Ian Shoemaker", ["Un asado al aire libre un domingo", "A weekend barbecue outdoors", "Um churrasco ao ar livre no domingo"]], ["1592753054398-9fa298d40e85", "Mason Dahl", ["Amigos hacen picnic en el parque", "Friends having a picnic in the park", "Amigos fazem piquenique no parque"]], ["1528605248644-14dd04022da1", "Priscilla Du Preez", ["Amigos cenan en una mesa larga", "Friends having dinner at a long table", "Amigos jantam em uma mesa longa"]]], "b1-quisiera-reclamar": [["1758523670564-d1d6a734dc0b", "Vitaly Gariev", ["Una pareja recibe un paquete en la puerta", "A couple receiving a package at the door", "Um casal recebe uma encomenda na porta"]], ["1759038085950-1234ca8f5fed", "Neon Wang", ["Mostrador de recepción de un hotel", "A hotel reception desk", "Balcão de recepção de um hotel"]], ["1558959357-685f9c7ace7b", "Proxyclick Visitor Management System", ["Una persona usa una tableta en una recepción", "A person using a tablet at a reception desk", "Uma pessoa usa um tablet em uma recepção"]]], "b2-si-lo-hubiera-sabido": [["1614330315526-166f2d71e544", "Emil Kalibradov", ["Una billetera de cuero sobre el piso", "A leather wallet on the ground", "Uma carteira de couro no chão"]], ["1528569937393-ee892b976859", "Laura Fuhrman", ["Unas manos abren un álbum de fotos viejas", "Hands opening an album of old photos", "Mãos abrem um álbum de fotos antigas"]], ["1586769852836-bc069f19e1b6", "Markus Winkler", ["Una lupa sobre una mesa", "A magnifying glass on a table", "Uma lupa sobre uma mesa"]]], "c1-entre-los-dos": [["1573878587306-c6723c815090", "AllGo", ["Cuatro personas conversan junto a una ventana", "Four people talking by a window", "Quatro pessoas conversam perto de uma janela"]], ["1517048676732-d65bc937f952", "Dylan Gillis", ["Personas en una mesa de reunión", "People around a meeting table", "Pessoas em torno de uma mesa de reunião"]]], "c2-dicho-con-tacto": [["1625463006115-09f08489f591", "Karthik Balakrishnan", ["Dos personas se ríen mirando un celular", "Two people laughing at a phone", "Duas pessoas riem olhando um celular"]], ["1758876201450-cf77ab8b95bc", "Vitaly Gariev", ["Una mujer sonríe hablando por celular", "A woman smiling on a phone call", "Uma mulher sorri falando ao celular"]]], "a2-duermes-bien": [["1552650272-b8a34e21bc4b", "bruce mars", ["Una persona se estira junto a la ventana", "A person stretching by the window", "Uma pessoa se espreguiça junto à janela"]], ["1530455623052-e8441ae826f7", "Annie Spratt", ["Una persona descansa en una cama", "A person resting on a bed", "Uma pessoa descansa em uma cama"]]], "a1-adonde-vas": [["1760726327876-b19771db838d", "Darya Luganskaya", ["Taxis amarillos en una calle con murales", "Yellow taxis on a street with murals", "Táxis amarelos em uma rua com murais"]], ["1715503234327-b57d32e5da0f", "Jimmy Hu", ["Vista de Medellín con montañas", "View of Medellín with mountains", "Vista de Medellín com montanhas"]], ["1714686495394-73e2bb1bbd39", "Ricky Beron", ["Una calle con casas de colores", "A street with colorful houses", "Uma rua com casas coloridas"]]], "a2-has-probado": [["1654508590628-21c717998f6b", "Nadine Marfurt", ["Frutas y verduras en un puesto de mercado", "Fruit and vegetables at a market stall", "Frutas e verduras em uma banca de mercado"]], ["1772629735150-09e13df90567", "Andrea Huls Pareja", ["Una mujer en su puesto de la plaza de mercado", "A woman at her market stall", "Uma mulher em sua banca no mercado"]], ["1619683909099-03814b162136", "Frederick Medina", ["Dos personas sostienen comida callejera", "Two people holding street food", "Duas pessoas seguram comida de rua"]]], "a1-como-es-el-animal": [["1530281700549-e82e7bf110d6", "Oscar Sutton", ["Un perro café junto al mar", "A brown dog by the sea", "Um cachorro marrom perto do mar"]], ["1514373941175-0a141072bbc8", "Ron Fung", ["Un perro salta en el pasto", "A dog jumping on the grass", "Um cachorro pula na grama"]]]};
  function fotoHueco(pan, esc, lam) {
    var old = pan.querySelectorAll('.la-hueco');
    for (var o = 0; o < old.length; o++) old[o].remove();
    var nombre = (location.pathname.split('/').pop() || '').replace(/\.html$/, ''), L = LA_FOTOS[nombre];
    if (!L || W.innerWidth < 1024 || pan.querySelector('.av-host')) return;
    var grandes = [].slice.call(pan.querySelectorAll('img')).filter(function (im) { return im.offsetParent && im.getBoundingClientRect().height > 140; });
    if (grandes.length) return;
    var z = zLam(), fondo = pan.getBoundingClientRect().bottom - 8;
    var r = pan; for (var k = 0; k < 4; k++) { var vis = [].slice.call(r.children).filter(function (h) { var q = getComputedStyle(h); return q.display !== 'none' && q.position !== 'absolute' && q.position !== 'fixed' && h.getBoundingClientRect().height; }); if (vis.length === 1 && vis[0].children.length) r = vis[0]; else break; }
    var kids = [].slice.call(r.children).filter(function (h) { var q = getComputedStyle(h); return q.display !== 'none' && q.position !== 'absolute' && q.position !== 'fixed' && h.getBoundingClientRect().height; });
    var lefts = {}; kids.forEach(function (h) { lefts[Math.round(h.getBoundingClientRect().left / 8)] = 1; });
    var targets = (kids.length >= 2 && Object.keys(lefts).length >= 2) ? kids : [r];
    var mejor = null, libre = 0;
    targets.forEach(function (t) {
      if (t.getBoundingClientRect().width < 260 || t.closest('.la-libro')) return;
      var b = 0; for (var q = 0; q < t.children.length; q++) { var h = t.children[q], hs = getComputedStyle(h); if (hs.display === 'none' || hs.position === 'absolute' || hs.position === 'fixed') continue; b = Math.max(b, h.getBoundingClientRect().bottom); }
      if (!b) b = t.getBoundingClientRect().top;
      var lib = fondo - b, pt = lib * Math.min(t.getBoundingClientRect().width, 620); if (lib > 0 && pt > (mejor ? mejor.__pt : 0)) { libre = lib; mejor = t; t.__pt = pt; }
    });
    if (!mejor || libre / z < 230) return;
    var mem = W.__laFotoMem = W.__laFotoMem || { n: 0, m: {} }, dk = memoria(lam).dk;
    var idx = mem.m[dk]; if (idx == null) { idx = mem.m[dk] = mem.n++; }
    var f = null; for (var t2 = 0; t2 < L.length; t2++) { var c = L[(idx + t2) % L.length]; if (!pan.querySelector('img[src*="' + c[0] + '"]')) { f = c; break; } }
    if (!f) return;
    var H = Math.min(360, Math.floor((libre / z) - 70)), len = (W.LA_LENGUA || D.documentElement.lang || 'es').slice(0, 2), li = len === 'en' ? 1 : len === 'pt' ? 2 : 0;
    var fig = D.createElement('figure');
    fig.className = 'la-hueco';
    fig.style.cssText = 'margin:14px auto 0;text-align:center;max-width:100%;grid-column:1/-1;align-self:center;justify-self:center';
    fig.innerHTML = '<img src="https://images.unsplash.com/photo-' + f[0] + '?auto=format&fit=crop&w=1200&q=70" alt="" style="display:block;margin:0 auto;height:' + H + 'px;width:min(100%,' + Math.round(H * 1.7) + 'px);object-fit:cover;border-radius:12px"><figcaption style="font-size:12px;opacity:.7;margin-top:4px"></figcaption>';
    fig.querySelector('img').alt = f[2][li] || f[2][0];
    fig.querySelector('figcaption').textContent = (li === 1 ? 'Photo: ' : li === 2 ? 'Foto: ' : 'Foto: ') + f[1] + ' · Unsplash';
    mejor.appendChild(fig);
    if (esc.scrollHeight - esc.clientHeight > 1) fig.remove();
  }
  /* (15-dic, Arley: «todo sin desborde») Si aún se pasa de alto, se recortan los min-height de diseño que mantienen
     altas cajas con poco contenido (p. ej. un chat de 300 px con una sola burbuja). Sin zoom: solo se quita el hueco. */
  function recortarMin(pan, esc) {
    var z = zLam();
    /* (v76) si no cabe, una fila vacía o que solo lleva «Anterior/Siguiente» (flotan abajo) deja de reservar su alto */
    [].slice.call(pan.querySelectorAll('.fila')).forEach(function (f) {
      if (esc.scrollHeight - esc.clientHeight <= 1) return;
      for (var i = 0; i < f.children.length; i++) { var c = f.children[i]; if (!/(^|\s)(du-nav|du-sig|du-go|fb)(\s|$)/.test(c.className)) return; }
      guardar(f); f.style.setProperty('display', 'contents', 'important');
    });
    for (var it = 0; it < 8; it++) {
      var over = esc.scrollHeight - esc.clientHeight;
      if (over <= 1) return;
      var todos = pan.getElementsByTagName('*'), mej = null, mejS = 0;
      for (var i = 0; i < todos.length; i++) {
        var e = todos[i];
        if (!e.offsetParent || e.closest('.av-host,.la-libro') || /^(IMG|SVG|TEXTAREA|INPUT|BUTTON)$/i.test(e.tagName)) continue;
        var cs = getComputedStyle(e), mh = parseFloat(cs.minHeight);
        if (!(mh >= 100)) continue;
        var r = e.getBoundingClientRect(), h = r.height / z;
        if (Math.abs(h - mh) > 3) continue;
        var b = r.top, hasImg = false;
        for (var q = 0; q < e.children.length; q++) { var ch = e.children[q]; if (ch.offsetParent) b = Math.max(b, ch.getBoundingClientRect().bottom); }
        if (e.querySelector('img,textarea')) hasImg = true;
        var libre = h - (b - r.top) / z - 12;
        if (hasImg || libre < 8) continue;
        if (libre > mejS) { mejS = libre; mej = e; }
      }
      if (!mej) return;
      var corte = Math.min(mejS, over / z + 4), actual = parseFloat(getComputedStyle(mej).minHeight);
      guardar(mej);
      mej.style.minHeight = Math.max(0, actual - corte) + 'px';
    }
  }
  /* (15-dic, Arley: «si no puedes llenar, centra los ejercicios para que se vean bien»)
     Si el contenido de un contenedor alto deja más de 48 px libres, se centra en vertical:
     el contenedor más externo que cumple; luego, ya medido de nuevo, los de adentro. */
  function centrarVertical(pan) {
    var hecho = [];
    for (var ronda = 0; ronda < 4; ronda++) {
      var panH = pan.getBoundingClientRect().height, hit = null, todos = pan.getElementsByTagName('*');
      for (var i = 0; i < todos.length && !hit; i++) {
        var c = todos[i];
        if (hecho.some(function (x) { return x === c || x.contains(c); }) || !c.offsetParent || /^(IMG|SVG|TEXTAREA|INPUT|SELECT|BUTTON|UL|OL|TABLE|P|SPAN|A|LI|H1|H2|H3|H4)$/i.test(c.tagName) || c.closest('.av-host,.la-libro,.tarjeta,.cara,svg')) continue;
        var s = getComputedStyle(c), r = c.getBoundingClientRect();
        if (r.height < panH * 0.45 || s.position === 'absolute' || s.overflowY === 'auto' || s.overflowY === 'scroll') continue;
        var fl = /flex/.test(s.display) && /column/.test(s.flexDirection), gr = /grid/.test(s.display), fr = /flex/.test(s.display) && !fl;
        if (!fl && !gr && !fr) continue;
        /* columnas lado a lado: el conjunto se centra junto (cada columna arriba, todas con el mismo margen) */
        var kids = [].slice.call(c.children).filter(function (h) { var q = getComputedStyle(h); return q.display !== 'none' && q.position !== 'absolute' && q.position !== 'fixed' && h.getBoundingClientRect().height; });
        var lefts = {}; kids.forEach(function (h) { lefts[Math.round(h.getBoundingClientRect().left / 8)] = 1; });
        if (kids.length >= 2 && Object.keys(lefts).length >= 2) {
          var Hm = 0, bad = false;
          kids.forEach(function (h) {
            var t2 = 1e9, b2 = -1e9;
            for (var q2 = 0; q2 < h.children.length; q2++) { var g = h.children[q2], gs = getComputedStyle(g); if (gs.display === 'none' || gs.position === 'absolute' || gs.position === 'fixed' || !g.getBoundingClientRect().height) continue; t2 = Math.min(t2, g.getBoundingClientRect().top); b2 = Math.max(b2, g.getBoundingClientRect().bottom); }
            if (t2 > b2) { var hr0 = h.getBoundingClientRect(); t2 = hr0.top; b2 = hr0.bottom; }
            Hm = Math.max(Hm, b2 - t2);
          });
          var top0 = Math.min.apply(null, kids.map(function (h) { return h.getBoundingClientRect().top; }));
          var sobra = (r.bottom - parseFloat(s.paddingBottom)) - top0 - Hm;
          if (sobra >= 48 && !bad) { hit = { c: c, cols: kids, sobra: sobra }; }
          continue;
        }
        if (fr) continue;
        var top = 1e9, bot = -1e9;
        for (var j = 0; j < c.children.length; j++) {
          var h = c.children[j], hs = getComputedStyle(h);
          if (hs.display === 'none' || hs.position === 'absolute' || hs.position === 'fixed' || !h.getBoundingClientRect().height) continue;
          var hr = h.getBoundingClientRect(); top = Math.min(top, hr.top); bot = Math.max(bot, hr.bottom);
        }
        if (top > bot) continue;
        var util = r.height - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom);
        if (util - (bot - top) < 48) continue;
        hit = { c: c, fl: fl };
      }
      if (!hit) return;
      hecho.push(hit.c);
      if (hit.cols) {
        var zz = zLam();
        if (hit.cols.some(tieneCv)) continue;
        hit.cols.forEach(function (h) { guardar(h); h.style.paddingTop = (parseFloat(getComputedStyle(h).paddingTop) + hit.sobra / 2 / zz) + 'px'; h.style.justifyContent = 'flex-start'; h.style.alignContent = 'start'; });
        continue;
      }
      guardar(hit.c);
      if (hit.fl) hit.c.style.justifyContent = 'center'; else { hit.c.style.gridTemplateRows = 'none'; hit.c.style.gridAutoRows = 'auto'; hit.c.style.alignContent = 'center'; }   /* columnas: una misma fila, todas arriba, el conjunto centrado */
    }
  }
  function rellenar() {
    ocupado = false;
    var esc = D.getElementById('escena'), lam = D.getElementById('lamina');
    if (!esc || !lam) return;
    restaurar();
    if (W.innerWidth < 760 || W.innerHeight < 480) return;
    var pan = lam.querySelector('.panel');
    if (!pan || pan.offsetParent === null) return;
    try { unificarLetra(pan); } catch (e) {}
    try { cajas2(pan); } catch (e) {}
    if (M2) try { sinMarco(pan); } catch (e) {}
    encajar(lam, esc);
    /* (v76) sin ResizeObserver: medía y volvía a medir en bucle (las fotos crecían y se achicaban) */
    try { centrarFotos(pan); } catch (e) {}
    try { libro(pan, esc, lam); } catch (e) {}
    if (esc.scrollHeight - esc.clientHeight > 1) { try { recortarMin(pan, esc); } catch (e) {} }
    if (esc.scrollHeight - esc.clientHeight > 1) { encoger(lam, esc); return; }   /* ya no cabe: nada que llenar */
    var scr0 = conScroll(pan), marca = tocados.length;   /* (v76) lo de antes (recortes para caber) no se deshace */
    limite = fondoPanel(pan);
    var S = holgura(pan);
    if (W.__laRellenoDebug) console.log('[relleno] holgura', S);
    /* (11-dic) Cada caja prueba a crecer aunque el panel ya esté lleno:
       en dos columnas, la columna más baja tiene su propio hueco debajo
       (Arley: «la caja debe ir hasta abajo»). Lo que se pase se recorta. */
    var cs = candidatos(pan);
    if (W.__laRellenoDebug) console.log('[relleno] candidatos', cs.length, cs.map(function (c) { return c.tagName + '.' + c.className; }).join(' '));
    for (var i = 0; i < cs.length; i++) {
      crecer(cs[i], pan, pan.getBoundingClientRect().height);
    }
    /* 5. lo que aún sobra se reparte (columnas hasta abajo, contenido centrado) */
    try { fotoHueco(pan, esc, lam); } catch (e) {}
    repartir(pan);
    try { centrarVertical(pan); } catch (e) {}
    /* seguro: si algo hizo desplazar el tablero o abrió una barra de scroll dentro, se deshace todo */
    if (esc.scrollHeight - esc.clientHeight > 1 || conScroll(pan) > scr0) {
      while (tocados.length > marca) { var t = tocados.pop(); t.el.style.cssText = t.css; t.el.removeAttribute('data-la-relleno'); }
      var hu = pan.querySelectorAll('.la-hueco'); for (var q = 0; q < hu.length; q++) hu[q].remove();
    }
  }
  /* =================================================================
     (15-dic noche, motor v76 · Arley: «di clic y todo el tablero empezó a moverse,
     las imágenes se agrandaban y luego se achicaban; Next apareció por allá arriba»)
     MOTOR ESTABLE. Antes, cada clic que repintaba el ejercicio deshacía y rehacía
     todas las medidas (fotos, rellenos, centrados) y además volvía a medir cuando
     llegaba una foto o cambiaba el alto. Ahora:
     · Las medidas se calculan UNA vez por vista (sección + pestaña + lengua + ventana),
       cuando ya cargaron sus fotos; mientras tanto el panel espera invisible.
     · Dentro de la misma vista, un repintado del ejercicio (comprobar, siguiente,
       elegir) recibe EXACTAMENTE las mismas medidas, antes de pintarse: nada crece,
       nada se encoge, nada se corre. Las fotos guardan su caja (ancho y alto fijos).
     · Solo si algo nuevo ya no cabe, pasa de página (libro). Nunca zoom.
     ================================================================= */
  W.__laRellenar = function () { vista = null; disponer(); };
  var vista = null, memo = null, esperando = 0;
  function claveVista() {
    var lam = D.getElementById('lamina'); if (!lam) return '';
    var ix = D.querySelector('#indice .it.on, #indice .it[aria-current], #indice .it.activa');
    var t = null, ts = lam.querySelectorAll('.tabs [aria-selected="true"], .tabs .on, .tabs .activa');
    for (var i = 0; i < ts.length; i++) if (!ts[i].closest('.panel')) { t = ts[i]; break; }
    return [(ix && ix.textContent) || '', (t && t.textContent) || '', D.documentElement.lang || '', W.LA_LENGUA || '', W.innerWidth + 'x' + W.innerHeight].join('|');
  }
  function ruta(el, pan) {
    var r = [];
    for (var e = el; e && e !== pan; e = e.parentElement) { var i = 0, h = e; while ((h = h.previousElementSibling)) i++; r.unshift(i); }
    return r;
  }
  function seguir(pan, r) {
    var e = pan;
    for (var i = 0; i < r.length && e; i++) e = e.children[r[i]];
    return e || null;
  }
  function estilos(css) {
    var o = {}, x = D.createElement('div'); x.style.cssText = css;
    for (var i = 0; i < x.style.length; i++) { var k = x.style[i]; o[k] = [x.style.getPropertyValue(k), x.style.getPropertyPriority(k)]; }
    return o;
  }
  function fotoFija(im) { return im.offsetParent && !im.closest('.av-host,.tj,.tarjeta,.cara,.la-oculto,button') && im.getBoundingClientRect().height > 60; }
  /* lo que el motor dejó en esta vista, para volver a ponerlo igual tras un repintado */
  function tomarMemo(pan) {
    var z = zLam(), m = { st: [], im: [], hu: [] };
    tocados.forEach(function (t) {
      if (!pan.contains(t.el)) return;
      var a = estilos(t.css), d = estilos(t.el.style.cssText), dif = {}, n = 0;
      for (var k in d) if (!a[k] || a[k][0] !== d[k][0]) { dif[k] = d[k]; n++; }
      if (n) m.st.push({ r: ruta(t.el, pan), tag: t.el.tagName, cls: t.el.className, d: dif });
    });
    [].slice.call(pan.querySelectorAll('img')).forEach(function (im) {
      if (!fotoFija(im) || im.closest('.la-hueco')) return;
      var r = im.getBoundingClientRect();
      m.im.push({ r: ruta(im, pan), w: r.width / z, h: r.height / z });
    });
    [].slice.call(pan.querySelectorAll('.la-hueco')).forEach(function (f) { m.hu.push({ r: ruta(f.parentElement, pan), html: f.outerHTML }); });
    m.lb = [];
    [].slice.call(pan.querySelectorAll('.la-libro')).forEach(function (nv) {
      var c = nv.parentNode, o = c; while (o && !o.__laLibro) o = o.parentElement;
      if (o && pan.contains(o)) m.lb.push({ r: ruta(o, pan), cls: o.className, vivo: o });
    });
    m.n = m.st.length + m.im.length;
    return m;
  }
  /* repintado dentro de la misma vista: mismas medidas, antes de que se vea */
  function reponer(pan) {
    restaurarSueltos();
    var ok = 0;
    memo.st.forEach(function (x) {
      var e = seguir(pan, x.r);
      if (!e || e.tagName !== x.tag || clase1(e.className) !== clase1(x.cls)) return;
      guardar(e); ok++;
      for (var k in x.d) e.style.setProperty(k, x.d[k][0], x.d[k][1]);
    });
    memo.im.forEach(function (x) {
      var e = seguir(pan, x.r);
      if (!e || e.tagName !== 'IMG') return;
      guardar(e); ok++;
      e.style.setProperty('width', x.w + 'px', 'important');
      e.style.setProperty('height', x.h + 'px', 'important');
      e.style.setProperty('max-width', 'none', 'important');
      e.style.setProperty('max-height', 'none', 'important');
      e.style.setProperty('object-fit', 'contain', 'important');
    });
    (memo.lb || []).forEach(function (x) {   /* las páginas siguen igual: mismas piezas por página y la página donde estaba */
      var c = seguir(pan, x.r), L0 = x.vivo && x.vivo.__laLibro;
      if (!c || c.__laLibro || !L0 || clase1(c.className) !== clase1(x.cls)) return;
      var P = piezas(c); if (P.it.length < 2) return;
      montarLibro(c, P);
      var n = Math.ceil(P.it.length / L0.k);
      hoja(c, L0.k, Math.min(L0.p, n - 1));
      x.vivo = c;
    });
    memo.hu.forEach(function (x) {
      var p = seguir(pan, x.r);
      if (p && !p.querySelector(':scope > .la-hueco')) { var t = D.createElement('div'); t.innerHTML = x.html; p.appendChild(t.firstChild); }
    });
    return memo.n ? ok / memo.n : 1;
  }
  function clase1(c) { return (String(c || '').replace(/\bla-\S+/g, '').trim().split(/\s+/)[0]) || ''; }
  function restaurarSueltos() { tocados = tocados.filter(function (t) { return D.contains(t.el); }); }
  function cabe(esc) { return esc.scrollHeight - esc.clientHeight <= 1; }
  /* disponer(): punto único de entrada. Vista nueva → medir una vez (tras cargar fotos). Misma vista → reponer. */
  var vueltas = 0, vueltasT = 0;
  function disponer() {
    /* seguro contra bucles: como mucho 6 veces por cuadro */
    var ahora = Date.now(); if (ahora - vueltasT > 50) { vueltasT = ahora; vueltas = 0; }
    if (++vueltas > 6) return;
    var esc = D.getElementById('escena'), lam = D.getElementById('lamina');
    if (!esc || !lam) return;
    var pan = lam.querySelector('.panel');
    if (!pan || pan.offsetParent === null) return;
    var k = claveVista();
    if (k === vista && memo) {
      var parecido = reponer(pan);
      W.__laRepos = (W.__laRepos || 0) + 1; W.__laParecido = parecido;
      if (parecido >= 0.6) {
        if (!cabe(esc)) {   /* lo nuevo ya no cabe: primero se quitan los rellenos (las fotos se quedan como estaban); si aún no, páginas */
          tocados = tocados.filter(function (t) { if (t.el.tagName === 'IMG') return true; t.el.style.cssText = t.css; t.el.removeAttribute('data-la-relleno'); return false; });
          if (!cabe(esc)) { try { recortarMin(pan, esc); } catch (e) {} }
          if (!cabe(esc)) { try { libro(pan, esc, lam); } catch (e) {} }
        }
        return;
      }
    }
    vista = k;
    /* fotos que aún no llegan: el panel espera (invisible) a que lleguen, como mucho 900 ms */
    var faltan = [].slice.call(pan.querySelectorAll('img')).filter(function (im) { return !im.complete && im.offsetParent && im.loading !== 'lazy' && !im.closest('.av-host'); });
    var token = ++esperando;
    function medir() {
      if (token !== esperando) return;
      pan.style.visibility = '';
      try { rellenar(); } catch (e) { if (W.console) console.warn('[tablero] medir', e); }
      memo = tomarMemo(pan);
      W.__laMedidas = (W.__laMedidas || 0) + 1; W.__laUltima = { k: k, n: memo.n };
    }
    if (!faltan.length) { medir(); return; }
    pan.style.visibility = 'hidden';
    var n = faltan.length, listo = false;
    function uno() { if (--n <= 0 && !listo) { listo = true; medir(); } }
    faltan.forEach(function (im) { im.addEventListener('load', uno, { once: true }); im.addEventListener('error', uno, { once: true }); });
    setTimeout(function () { if (!listo) { listo = true; medir(); } }, 700);
  }
  function luego() {   /* algo cambió de alto dentro de la vista (abrir una caja, pasar página): solo se comprueba que quepa */
    setTimeout(function () {
      var esc = D.getElementById('escena'), lam = D.getElementById('lamina'), pan = lam && lam.querySelector('.panel');
      if (esc && pan && !cabe(esc)) { try { libro(pan, esc, lam); } catch (e) {} }
    }, 0);
  }
  function arrancar() {
    var lam = D.getElementById('lamina');
    if (!lam) { setTimeout(arrancar, 300); return; }
    var st = D.createElement('style');
    st.textContent = '[data-la-relleno]{box-sizing:border-box}';
    D.head.appendChild(st);
    if (W.MutationObserver) new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var t = ms[i].target;
        var solo = function (ln) { for (var q = 0; q < ln.length; q++) { var x = ln[q]; if (!(x.classList && (x.classList.contains('la-hueco') || x.classList.contains('la-libro')))) return false; } return true; };
        if ((ms[i].addedNodes.length || ms[i].removedNodes.length) && solo(ms[i].addedNodes) && solo(ms[i].removedNodes)) continue;
        if (ms[i].type === 'characterData') continue;
        if (t.closest && t.closest('.la-libro')) continue;   /* el número de página del libro */
        /* se corre ANTES de pintar (el observador va antes del cuadro siguiente): el repintado ya sale con sus medidas */
        try { disponer(); } catch (e) {}
        return;
      }
    }).observe(lam, { childList: true, subtree: true });
    var tRes = null;
    W.addEventListener('resize', function () { clearTimeout(tRes); tRes = setTimeout(function () { vista = null; memo = null; disponer(); }, 150); });
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { if (!memo) disponer(); });
    disponer();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();

/* (13-dic-2026) Flechas de las páginas (.pager > .flecha): en algunos tableros
   la flecha quedaba sin función porque el tablero buscaba «.der» y encontraba
   antes una burbuja del chat con esa clase. Si la flecha no tiene onclick, se
   pasa la página con el mando del propio tablero (_pager del nodo). Corre en
   las dos pantallas: el estudiante recibe el mismo clic y pasa igual. */
(function () {
  var D = document;
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.pager > .flecha');
    if (!b || b.onclick || b.disabled) return;
    var n = b.parentNode;
    while (n && !n._pager) n = n.parentNode;
    if (n && n._pager) n._pager.mover(b.classList.contains('izq') ? -1 : 1);
  }, true);
})();

/* (13-dic-2026, Arley: «todo a la vista sin bajar», portátil 1366×768 con el
   menú cerrado) Piezas que se repiten en los tableros hechos con la plantilla
   v10: se acomodan para que quepan sin bajar. Las alturas con vh se dividen
   por el zoom de la lámina (--laZ), como hace el motor con las hojas del tablero. */
(function () {
  var D = document;
  function poner() {
    if (D.getElementById('la-piezas')) return;
    var st = D.createElement('style');
    st.id = 'la-piezas';
    var H = function (px) { return 'calc(100vh / var(--laZ, 1) - ' + px + 'px)'; };
    st.textContent = '@media (min-width:1024px){' +
      /* misión de la Tarea: los pasos en dos columnas */
      'body:not(.v11) #lamina .mision{grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch}' +
      'body:not(.v11) #lamina .mision>.paso-m:last-child:nth-child(odd){grid-column:1/-1}' +
      /* tarjetas de pares (interruptor tú/usted, antes/ahora…): dos columnas */
      'body:not(.v11) #lamina .pares{grid-template-columns:repeat(2,minmax(0,1fr))}' +
      /* foto con baldosas o con puntos: alto según la ventana, sin recortar */
      'body:not(.v11) #lamina .foto img{max-height:' + H(340) + '}' +
      /* estilo libro: lo que no cabe se ve por páginas */
      '.la-oculto{display:none!important}' +
      '.la-sin-scroll{overflow:visible!important;max-height:none!important}' +
      '.la-libro-flex{display:flex!important;flex-direction:column}' +
      '.la-libro{order:9999}' + '.la-m2 .la-sin-caja{border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;outline:0!important}.la-m2 img.la-suelta{border:0!important;box-shadow:none!important;outline:0!important;background:transparent!important;padding:0!important;border-radius:6px}' + '@media (min-width:1024px){.cajas.la-cajas2{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}.dialogo.la-dial2{display:block!important;columns:var(--la-cols,2);column-gap:16px;max-width:none!important}.dialogo.la-dial2>*{break-inside:avoid;margin:0 0 8px!important}}' + '.bg-mid{align-content:center}#escena .panel{min-height:0!important}' + '.av-host .av-reto{top:10px;bottom:10px;align-items:flex-end}.av-host .av-card{max-height:100%}' +
      '.la-libro{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:14px;font:700 14px var(--texto,sans-serif);color:var(--tinta,#1E3F2F);padding:2px 0}' +
      '.la-libro button{width:36px;height:36px;border-radius:50%;border:2px solid var(--tinta,#1E3F2F);background:var(--hoja,#fff);box-shadow:2px 2px 0 var(--tinta,#1E3F2F);display:grid;place-items:center;color:inherit;cursor:pointer;padding:0}' +
      '.la-libro button:disabled{opacity:.3;cursor:default}' +
      'body:not(.v11) #lamina .mision.la-libro-on{grid-template-columns:minmax(0,1fr)}' +
      'body:not(.v11) #lamina .llevas{grid-template-columns:repeat(2,minmax(0,1fr))}' +
      'body:not(.v11) #lamina .busca>:first-child img,body:not(.v11) #lamina .det img{max-height:' + H(330) + ';width:auto;max-width:100%;object-fit:contain}' +
      /* bloque «Responde»: las preguntas para hablar en una fila, la escritura debajo */
      'body:not(.v11) #lamina .panel div:has(+ div .escr)>.cajas{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}' +
      /* foto con puntos para buscar: la foto y su pie a la izquierda, la búsqueda a la derecha */
      'body:not(.v11) #lamina .busca>.pie-foto,body:not(.v11) #lamina .cena>.pie-foto{grid-column:1}' +
      'body:not(.v11) #lamina .busca>.busca-lado,body:not(.v11) #lamina .cena>.cena-lado{grid-column:2;grid-row:1/span 2}' +
      /* lectura por páginas y escritura con foto: la foto no empuja la página hacia abajo */
      'body:not(.v11) #lamina .pager .pg img{max-height:' + H(400) + ';width:auto;max-width:100%;object-fit:contain}' +
      'body:not(.v11) #lamina .escr .foto img{max-height:' + H(470) + '}' +
      'body:not(.v11) #lamina .puntos{width:fit-content;max-width:100%;margin-left:auto;margin-right:auto}' +
      'body:not(.v11) #lamina .puntos img{width:auto;max-width:100%;max-height:' + H(290) + '}' +
      'body:not(.v11) #lamina .marco img{max-height:' + H(290) + '}' +
      '}';
    D.head.appendChild(st);
  }
  if (D.head) poner(); else D.addEventListener('DOMContentLoaded', poner);
})();

/* =====================================================================
   Juego por turnos (Arley, 14-dic-2026): «los juegos deben dejar manejar
   al profesor y mostrar cosas solo al profesor y solo al estudiante».
   W.rTurnos(el, cfg) pinta un juego de adivinar en el que quien tiene el
   turno ve la foto o la palabra y la explica; el otro ve «¿Qué es?» y
   responde. Solo el profe tiene Siguiente, Revelar, Lo adivinó y Cambiar
   turno. El árbol de nodos es idéntico en las dos pantallas (la sala
   reproduce clics por ruta); lo secreto solo se llena del lado que lo ve,
   sin alt ni src del otro lado. Todo el estado sale de los clics
   reproducidos, así que al recargar la sala lo rehace igual.
   cfg = { modo:'imagen'|'palabra'|'explica', items:[{palabra, img?, pista?,
           prohibidas?:[], acepta?:[]}], empieza:'profe'|'alumno',
           rutas?:[comienzos de frase para quien explica], que?:'pregunta de quien adivina' }
   ===================================================================== */
(function () {
  'use strict';
  var W = window, D = document;
  if (W.rTurnos) return;
  var TX = {
    es: { sig: 'Siguiente', rev: 'Revelar', bien: 'Lo adivinó', turno: 'Cambiar turno', que: '¿Qué es?', comp: 'Comprobar',
      est: 'Estudiante', prof: 'Profe', exp: { imagen: 'Descríbela sin decir la palabra.', palabra: 'Explícala sin decirla.', explica: 'Explícala con tus palabras.' },
      sin: 'Sin decir:', ok: '¡Sí!', casi: 'Todavía no. Escucha otra pista.', tilde: 'Casi: revisa la tilde.', fin: 'Fin de la partida', nueva: 'Partida nueva',
      hab: '¿Cuál fue la más difícil de explicar? ¿Por qué?' },
    en: { sig: 'Next', rev: 'Reveal', bien: 'Got it', turno: 'Switch turns', que: 'What is it?', comp: 'Check',
      est: 'Student', prof: 'Teacher', exp: { imagen: 'Describe it without saying the word.', palabra: 'Explain it without saying it.', explica: 'Explain it in your own words.' },
      sin: "Don't say:", ok: 'Yes!', casi: 'Not yet. Listen to another clue.', tilde: 'Almost: check the accent.', fin: 'Game over', nueva: 'New game',
      hab: 'Which one was the hardest to explain? Why?' },
    pt: { sig: 'Próximo', rev: 'Revelar', bien: 'Acertou', turno: 'Trocar a vez', que: 'O que é?', comp: 'Verificar',
      est: 'Estudante', prof: 'Prof.', exp: { imagen: 'Descreva sem dizer a palavra.', palabra: 'Explique sem dizer a palavra.', explica: 'Explique com suas palavras.' },
      sin: 'Sem dizer:', ok: 'Isso!', casi: 'Ainda não. Ouça outra pista.', tilde: 'Quase: confira o acento.', fin: 'Fim da partida', nueva: 'Nova partida',
      hab: 'Qual foi a mais difícil de explicar? Por quê?' }
  };
  function soyProfe() {
    return W.LA_PROFE === true && !/[?&]como=estudiante/.test(location.search) && !(D.body && D.body.classList.contains('alumno'));
  }
  function limpia(s, tildes) {
    s = String(s || '').toLowerCase().trim();
    if (!tildes) s = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
    return s.replace(/[¿?¡!.,;:"']/g, '').replace(/^(el|la|los|las|un|una|unos|unas|the|a|an|o|os|as|um|uma)\s+/, '').replace(/\s+/g, ' ');
  }
  function css() {
    if (D.getElementById('la-turnos-css')) return;
    var st = D.createElement('style'); st.id = 'la-turnos-css';
    st.textContent =
      '.tn{display:flex;flex-direction:column;gap:10px;height:100%;min-height:0}' +
      '.tn-cab{display:flex;align-items:center;gap:18px;font-weight:600}.tn-cab .tn-mandos{margin-left:auto}' +
      '.tn-marc{display:flex;gap:18px}.tn-marc b{font-size:1.25em;margin-left:6px}.tn-marc .tn-yo{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:3px}' +
      '.tn-cuenta{opacity:.75}' +
      '.tn-centro{flex:1;min-height:0;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}' +
      '.panel:has(.tn){min-height:0!important}.tn-sec{justify-content:flex-start}.tn-sec:not(:has(.tn-foto[src])){justify-content:center;gap:14px}.tn-sec:not(:has(.tn-foto[src])) .tn-pal{font-size:clamp(44px,6vw,84px);line-height:1.05}.tn-sec:not(:has(.tn-foto[src])) .tn-pista{font-size:1.45em}.tn-adi .tn-resp input{font-size:22px;min-width:340px}.tn-foto{display:block;flex:1 1 0;min-height:160px;width:100%;max-width:100%;object-fit:contain}' +
      '.tn-foto:not([src]){display:none}' +
      '.tn-pal{font-family:Newsreader,Georgia,serif;font-size:clamp(34px,5vw,64px);line-height:1.1;font-weight:600}.tn-pal:empty{display:none}' +
      '.tn-pista{font-size:1.1em;max-width:60ch}.tn-pista:empty{display:none}' +
      '.tn-proh{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;list-style:none;margin:0;padding:0}.tn-proh:empty{display:none}' +
      '.tn-proh li{padding:4px 12px;border-radius:999px;background:#F6E3D8;color:#8a3a14;text-decoration:line-through}' +
      '.tn-nota{font-size:1.05em;opacity:.85}.tn-nota:empty{display:none}' +
      '.tn-q{font-family:Newsreader,Georgia,serif;font-size:clamp(40px,6vw,76px);font-weight:600}' +
      '.tn-resp{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.tn-resp input{font-size:20px;padding:10px 14px;min-width:260px;border-radius:10px;border:2px solid #cfd8cf}' +
      '.tn-fb{font-weight:600;min-height:1.5em;line-height:1.5em}.tn-fb:empty{display:block;visibility:hidden}.tn-fb.bien{color:#1f6b3a}.tn-fb.mal{color:#a33b1c}' +
      '.tn-oculto{display:none!important}' +
      '.tn-mandos{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}.tn-mandos button{min-width:0}' +
      '.tn-fin{font-family:Newsreader,Georgia,serif;font-size:clamp(30px,4vw,52px);font-weight:600}';
    D.head.appendChild(st);
  }
  function mk(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  W.rTurnos = function (el, cfg) {
    css();
    var L = TX[W.LA_LENGUA] || TX.es, modo = cfg.modo || 'imagen', items = cfg.items || [];
    var profe = soyProfe();
    var S = { i: 0, turno: cfg.empieza || 'profe', rev: false, pts: { profe: 0, alumno: 0 }, fb: '', fbc: '' };

    /* esqueleto fijo: mismo número de hijos en cada nodo en las dos pantallas */
    var raiz = mk('div', 'tn');
    var cab = mk('div', 'tn-cab'), marc = mk('div', 'tn-marc'), cuenta = mk('div', 'tn-cuenta');
    var mE = mk('span', '', L.est + ' '), bE = mk('b', '', '0'); mE.appendChild(bE);
    var mP = mk('span', '', L.prof + ' '), bP = mk('b', '', '0'); mP.appendChild(bP);
    marc.appendChild(mE); marc.appendChild(mP); cab.appendChild(marc); cab.appendChild(cuenta);
    var centro = mk('div', 'tn-centro');
    var sec = mk('div', 'tn-centro tn-sec');
    var foto = mk('img', 'tn-foto'); foto.alt = '';
    var pal = mk('div', 'tn-pal'), pista = mk('div', 'tn-pista'), proh = mk('ul', 'tn-proh'), nota = mk('div', 'tn-nota');
    sec.appendChild(foto); sec.appendChild(pal); sec.appendChild(pista); sec.appendChild(proh); sec.appendChild(nota);
    var adi = mk('div', 'tn-centro tn-adi');
    var q = mk('div', 'tn-q', cfg.que || L.que), resp = mk('div', 'tn-resp');
    var inp = mk('input'); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', L.que);
    var bC = mk('button', 'btn', L.comp); bC.type = 'button';
    resp.appendChild(inp); resp.appendChild(bC);
    adi.appendChild(q); adi.appendChild(resp);
    var fin = mk('div', 'tn-centro tn-final');
    var finT = mk('div', 'tn-fin', L.fin), finH = mk('div', 'tn-nota', L.hab);
    fin.appendChild(finT); fin.appendChild(finH);
    var fb = mk('div', 'tn-fb');
    centro.appendChild(sec); centro.appendChild(adi); centro.appendChild(fin); centro.appendChild(fb);
    var mandos = mk('div', 'tn-mandos' + (profe ? '' : ' tn-oculto'));
    var bBien = mk('button', 'btn', L.bien), bRev = mk('button', 'btn', L.rev), bTur = mk('button', 'btn', L.turno), bSig = mk('button', 'btn btn--prim', L.sig);
    [bBien, bRev, bTur, bSig].forEach(function (b) { b.type = 'button'; mandos.appendChild(b); });
    cab.appendChild(mandos); raiz.appendChild(cab); raiz.appendChild(centro);
    el.innerHTML = ''; el.appendChild(raiz);

    function acierto(quien) { if (!S.rev) { S.pts[quien]++; } S.rev = true; }
    bC.onclick = function () {
      var it = items[S.i]; if (!it || S.rev || !inp.value.trim()) return;
      var ok = [it.palabra].concat(it.acepta || []);
      var v = limpia(inp.value, true), v2 = limpia(inp.value, false);
      if (ok.some(function (a) { return limpia(a, true) === v; })) { acierto(S.turno === 'profe' ? 'alumno' : 'profe'); S.fb = L.ok; S.fbc = 'bien'; }
      else if (ok.some(function (a) { return limpia(a, false) === v2; })) { S.fb = L.tilde; S.fbc = 'mal'; }
      else { S.fb = L.casi; S.fbc = 'mal'; }
      pinta();
    };
    bBien.onclick = function () { if (items[S.i] && !S.rev) { acierto(S.turno === 'profe' ? 'alumno' : 'profe'); S.fb = L.ok; S.fbc = 'bien'; pinta(); } };
    bRev.onclick = function () { if (items[S.i]) { S.rev = true; S.fb = ''; pinta(); } };
    bTur.onclick = function () { S.turno = S.turno === 'profe' ? 'alumno' : 'profe'; pinta(); };
    bSig.onclick = function () {
      if (S.i >= items.length) { S.i = 0; S.pts = { profe: 0, alumno: 0 }; S.turno = cfg.empieza || 'profe'; }
      else { S.i++; S.turno = S.turno === 'profe' ? 'alumno' : 'profe'; }
      S.rev = false; S.fb = ''; S.fbc = ''; inp.value = ''; pinta();
    };

    function pinta() {
      var it = items[S.i], acabo = !it;
      bE.textContent = S.pts.alumno; bP.textContent = S.pts.profe;
      mE.className = !acabo && S.turno === 'alumno' ? 'tn-yo' : ''; mP.className = !acabo && S.turno === 'profe' ? 'tn-yo' : '';
      cuenta.textContent = acabo ? '' : (S.i + 1) + ' / ' + items.length;
      var veo = !acabo && (S.rev || (S.turno === 'profe') === profe);   /* quien explica, o ya revelado */
      sec.classList.toggle('tn-oculto', !veo);
      adi.classList.toggle('tn-oculto', acabo || veo);
      fin.classList.toggle('tn-oculto', !acabo);
      if (veo) {
        if (it.img && (modo === 'imagen' || S.rev)) { foto.src = it.img; foto.alt = S.rev ? it.palabra : ''; } else { foto.removeAttribute('src'); foto.alt = ''; }
        pal.textContent = (modo !== 'imagen' || S.rev) ? it.palabra : '';
        pista.textContent = S.rev ? '' : (modo === 'explica' && it.pista) ? it.pista : (cfg.rutas || []).join('  ·  ');
        proh.innerHTML = '';
        if (!S.rev && it.prohibidas && it.prohibidas.length) {
          proh.appendChild(mk('li', 'tn-sinl', L.sin)); proh.firstChild.style.cssText = 'background:none;text-decoration:none;color:inherit';
          it.prohibidas.forEach(function (p) { proh.appendChild(mk('li', '', p)); });
        }
        nota.textContent = '';
      } else { foto.removeAttribute('src'); foto.alt = ''; pal.textContent = ''; pista.textContent = ''; proh.innerHTML = ''; nota.textContent = ''; }
      fb.textContent = S.fb; fb.className = 'tn-fb ' + S.fbc; raiz.classList.toggle('tn-rev', !!S.rev);
      bBien.disabled = acabo || S.rev; bRev.disabled = acabo || S.rev; bTur.disabled = acabo;
      bSig.textContent = acabo ? L.nueva : L.sig;
    }
    pinta();
    return { estado: function () { return JSON.parse(JSON.stringify(S)); } };
  };
})();
