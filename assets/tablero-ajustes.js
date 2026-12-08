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
    '#escena>#lamina{width:100%;max-width:min(1040px,100%)!important;margin-left:auto!important;margin-right:auto!important}';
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
    if (!lamina || !D.body || D.body.getAttribute('data-ajuste') !== 'pantalla') return;
    var dpr0 = W.devicePixelRatio || 1;
    function calcular() {
      var u = (W.devicePixelRatio || 1) / dpr0;   // zoom del navegador desde que abrió el tablero
      var w = W.innerWidth * u, h = W.innerHeight * u;
      var z = w < 1024 ? 1 : Math.min(1.6, Math.max(1, Math.min(w / 1366, h / 660)));
      lamina.style.zoom = Math.abs(z - 1) < 0.005 ? '' : z.toFixed(3);
    }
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
      'body.laTop #top{transform:translateY(calc(-100% - 10px))!important;transition:transform .28s cubic-bezier(.23,1,.32,1)!important}' +
      'body.laTop.laTopVer #top,body.laTop #top:focus-within{transform:none!important}}' +
      '@media (prefers-reduced-motion:reduce){body.laTop #top{transition:none!important}}';
    D.head.appendChild(css);
    D.body.classList.add('laTop');
    nombreFijo();
    var visible = false, tOcultar = null, ENTRA = 24, MARGEN = 40, RETARDO = 700;
    function mostrar() {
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

    /* Nombre a la vista (8 dic. 2026): con la barra escondida no se perdía de vista qué tablero es.
       Una franja fina, dentro del flujo (no tapa nada), con el logo y el título del tablero;
       cuando la barra baja, la cubre. El título sale de la ficha del menú lateral o del <title>. */
    function nombreFijo() {
      var escena = D.getElementById('escena');
      if (!escena || D.getElementById('laNombre')) return;
      var fuente = D.querySelector('#lado .ficha h1, #lado .ficha b, #fTitulo');
      var titulo = ((fuente && fuente.textContent) || D.title || '').replace(/\s+/g, ' ').trim();
      var cs = D.createElement('style');
      cs.id = 'laNombreStyle';
      cs.textContent =
        '#laNombre{display:none}' +
        '@media (hover:hover) and (pointer:fine){' +
        'body.laTop #laNombre{display:flex;align-items:center;gap:8px;max-width:min(1040px,100%);margin:0 auto 6px;min-height:26px;' +
        'font:600 14px/1.2 var(--fuente-texto,var(--texto,"Schibsted Grotesk",system-ui,sans-serif));color:var(--bosque,#1E3F2F);opacity:.8;' +
        'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none;user-select:none}' +
        'body.laTop #laNombre img{width:20px;height:20px;flex:none;display:block}' +
        'body.laTop #laNombre .t{overflow:hidden;text-overflow:ellipsis}' +
        'body.laTop #laNombre .sep{opacity:.5}}' +
        '@media (hover:hover) and (pointer:fine){body.laTop.laNombreAjusta #escena>#laNombre+#lamina{min-height:calc(100% - 36px)!important}}' +
        '@media print{#laNombre{display:none!important}}';
      D.head.appendChild(cs);
      var n = D.createElement('div');
      n.id = 'laNombre';
      n.setAttribute('aria-hidden', 'true');   /* el título ya está en la ficha y en el <title> */
      var logo = D.querySelector('#bMenu img');
      var img = D.createElement('img');
      img.alt = '';
      img.src = (logo && logo.getAttribute('src')) || 'assets/logo/nuevo/logo.svg';
      n.appendChild(img);
      var marca = D.createElement('span');
      marca.textContent = "Lingua's Academy";
      n.appendChild(marca);
      if (titulo) {
        var sep = D.createElement('span'); sep.className = 'sep'; sep.textContent = '·'; n.appendChild(sep);
        var t = D.createElement('span'); t.className = 't'; t.textContent = titulo; n.appendChild(t);
      }
      escena.insertBefore(n, escena.firstChild);
      /* la lámina que ocupa todo el alto deja sitio a la franja, sin barra de desplazamiento de más */
      var lam = D.getElementById('lamina');
      if (lam) {
        var mh = (W.getComputedStyle ? W.getComputedStyle(lam).minHeight : '') || '';
        if (mh && mh !== 'auto' && mh !== '0px') D.body.classList.add('laNombreAjusta');
      }
      /* si el tablero rellena la ficha después (plantilla nueva: #fTitulo), se actualiza */
      if (fuente) {
        new MutationObserver(function () {
          var v = (fuente.textContent || '').replace(/\s+/g, ' ').trim();
          if (!v) return;
          var tt = n.querySelector('.t');
          if (!tt) {
            var sp = D.createElement('span'); sp.className = 'sep'; sp.textContent = '·'; n.appendChild(sp);
            tt = D.createElement('span'); tt.className = 't'; n.appendChild(tt);
          }
          tt.textContent = v;
        }).observe(fuente, { childList: true, characterData: true, subtree: true });
      }
    }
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
    var nuevo = BASE + '?t=' + encodeURIComponent(NOMBRE) + '&tarea=' + codigo;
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

  /* Las tareas vigentes del profe para este tablero (las 80 más nuevas de su lista) */
  function tareasDeEsteTablero(db, u) {
    return leer(db.ref('tareasPorProfe/' + u.uid)).then(function (lista) {
      var cods = Object.keys(lista || {}).filter(function (c) { return COD_RE.test(c); }).slice(-80);
      return Promise.all(cods.map(function (c) {
        return leer(db.ref('tareas/' + c)).then(function (t) { return t ? { c: c, t: t } : null; }, function () { return null; });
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
  D.addEventListener('la:estudiantes', function (e) {
    var lista = (e.detail || []).filter(function (x) { return x && /^[A-Za-z0-9]{1,128}$/.test(x.id || ''); });
    var app = fb();
    if (!lista.length || !app || W.LA_PROFE !== true || COMO_ALUMNO) return;
    var db = app.database();
    usuario(app.auth()).then(function (u) {
      if (!u || u.isAnonymous) return null;
      return Promise.all(lista.map(function (x) {
        return tareaQue(db, u, function (t) { return t.para === x.id; }, ETIQUETA + ' · ' + (x.nombre || ''), x.id);
      })).then(function (cods) {
        if (cods.length === 1) return cods[0];
        return general || tareaDelProfe(app, u);
      }).then(function (c) { return enSala(db, c); });
    }).then(function (c) {
      if (c) { codigo = c; aplicarTodo(); }
    }, function (err) { console.warn('[tarea] sin tarea del estudiante:', err); });
  });

  function pedirCodigo() {
    if (pedido) return;
    pedido = true;
    var app = fb();
    if (!app) { pedido = false; return; }
    var esProfe = W.LA_PROFE === true && !COMO_ALUMNO;
    if (esProfe) {
      usuario(app.auth()).then(function (u) {
        if (!u || u.isAnonymous) return null;
        /* si la sala ya tiene su código, se reutiliza */
        return (SALA ? leerDocSala(app.database()).catch(function () { return null; }) : Promise.resolve(null))
          .then(function (c) { return c || tareaDelProfe(app, u); });
      }).then(function (c) {
        if (c) { codigo = c; aplicarTodo(); }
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
