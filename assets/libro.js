/* =====================================================================
   libro.js · Lingua's Academy · motor de los tableros «estilo libro» (dic. 2026)
   El tablero es un libro de dobles páginas (<section class="doble">) dentro de
   <main id="mesa">. Este motor:
   · pasa de doble con las flechas de los bordes (solo el profe) y cuenta n / total;
   · cambia ES / EN / PT: todo elemento .t guarda su texto en data-es / data-en / data-pt;
   · da vida a los ejercicios: .op (elegir: solo cambia el color), .comp (comprobar
     huecos .hueco[data-a="a|b"]), .pto (círculos de palabras sobre la foto), .tile
     (glosa en ventana), .tapa (tarjeta tapada), .mas / .menos (marcador del juego),
     .marca-si (casilla que se marca), textarea.escribe (contador y lista de
     comprobación .chequeo li[data-re]);
   · sala en vivo (vivo.js, window.claude.use): el profe conduce la doble y la lengua
     (sesion/estado) y los clics y lo que se escribe se ven en las dos pantallas
     (cola en la presencia de la sala y registro por doble en vivo/<clave>).
   Datos del tablero: window.LIBRO = { gl: { palabra: {es, en, pt} } }.
   ===================================================================== */
(() => {
  'use strict';
  const W = window, Dc = document;
  const $ = (s, r = Dc) => r.querySelector(s), $$ = (s, r = Dc) => [...r.querySelectorAll(s)];
  const CFG = W.LIBRO || {}, GL = CFG.gl || {};
  const uid = () => Math.random().toString(36).slice(2, 10);
  const LENGUAS = ['es', 'en', 'pt'];
  const PAL = { es: 'palabras', en: 'words', pt: 'palavras' };
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,;:¿?¡!«»"()]/g, ' ').replace(/\s+/g, ' ').trim();

  const mesa = $('#mesa');
  const DOB = $$('.doble', mesa);
  const MOLDE = DOB.map(d => d.innerHTML);
  const velo = $('#velo');

  /* ---------------- el mismo tablero en toda pantalla (Arley, 25-dic-2026) ----------------
     La página se arma siempre como en el computador del profe (1280 × 585) y se agranda o se achica entera, como una
     lámina: mismos renglones, mismas fotos y mismos espacios en PC, Mac y tablet. Si para caber hubiera que achicarla por debajo
     de ESC_MIN (celular, tablet o monitor vertical), se usan las páginas una debajo de otra, con la letra a su tamaño.
     · Se usa transform y no zoom: el texto se reparte antes de escalar, así que los renglones no cambian.
     · Las @media de ancho y alto miran la ventana; aquí se resuelven con la medida de la lámina (medidas()).
     · Lo que mida con getBoundingClientRect y lo compare con px del CSS debe usar caja(), que descuenta la escala. */
  const LAM_W = 1280, LAM_H = 585, ESC_MIN = 0.75, APILA = 1100;   /* hasta 1100 px de ancho, libro.css pone las páginas una debajo de otra */
  const ESC = W.LA_ESC = { s: 1, w: W.innerWidth, h: W.innerHeight, fija: false };
  const MEDIAS = new Map();
  function medidas() {
    const px = (n, u) => parseFloat(n) * (/em$/.test(u) ? 16 : 1);
    [...Dc.styleSheets].forEach(function (h) {
      let rs; try { rs = h.cssRules; } catch (e) { return; }   /* hoja de otro sitio: no se puede leer */
      [...rs].forEach(function (r) { if (r.type === 4 && !MEDIAS.has(r) && /(max|min)-(width|height)/.test(r.media.mediaText)) MEDIAS.set(r, r.media.mediaText); });
    });
    MEDIAS.forEach(function (txt, r) {
      let si = true;
      const resto = txt.replace(/\((max|min)-(width|height):\s*([\d.]+)(px|r?em)\)/g, function (_, lado, eje, n, u) {
        const v = eje === 'width' ? ESC.w : ESC.h, t = px(n, u);
        if (lado === 'max' ? v > t : v < t) si = false;
        return '';
      }).replace(/\band\b/g, ' ').trim();
      const nuevo = !si ? 'not all' : /\(/.test(resto) ? resto.replace(/\)\s*\(/g, ') and (') : 'all';
      if (r.media.mediaText !== nuevo) r.media.mediaText = nuevo;
    });
  }
  function escalar() {
    const vw = Dc.documentElement.clientWidth || W.innerWidth, vh = W.innerHeight, h = Dc.documentElement;
    if (!getComputedStyle(h).getPropertyValue('--lamina')) return;   /* libro.css anterior en la caché del navegador: el tablero se ve como antes */
    /* el teclado de la tablet baja el alto de la ventana en algunos navegadores: mientras se escribe, la página no cambia */
    const foco = Dc.activeElement;
    if (ESC.fija && ESC.vw === vw && vh < ESC.vh && foco && foco.matches('input,textarea') && W.matchMedia('(pointer:coarse)').matches) return;
    ESC.vw = vw; ESC.vh = vh;
    const s = Math.min(vw / LAM_W, vh / LAM_H);
    ESC.fija = s >= ESC_MIN && vw > vh;
    ESC.s = ESC.fija ? s : 1;
    ESC.w = ESC.fija ? LAM_W : Math.min(vw, APILA);
    ESC.h = ESC.fija ? LAM_H : vh;
    h.classList.toggle('a-escala', ESC.fija);   /* no «lamina»: vivo.js busca .lamina en los tableros antiguos */
    if (ESC.fija) {
      const v = { '--esc': s, '--lam-w': ESC.w + 'px', '--lam-h': ESC.h + 'px', '--lam-x': (vw - ESC.w * s) / 2 + 'px', '--lam-y': (vh - ESC.h * s) / 2 + 'px' };
      Object.keys(v).forEach(function (k) { h.style.setProperty(k, v[k]); });
    }
    medidas();
    h.classList.add('medida');   /* abrir.js muestra el tablero cuando ya tiene su medida */
  }
  const caja = function (e) {
    const r = e.getBoundingClientRect(), s = ESC.s;
    return { left: r.left / s, top: r.top / s, right: r.right / s, bottom: r.bottom / s, width: r.width / s, height: r.height / s };
  };
  /* Android y Chromebook no traen Arial y ponen otra letra, más angosta: los renglones se partirían en otro sitio.
     Allí «Arial» es Arimo, que tiene las mismas medidas. */
  if (/Android|CrOS/.test(navigator.userAgent)) {
    const st = Dc.createElement('style');
    st.textContent = [[400, 'normal'], [400, 'italic'], [700, 'normal'], [700, 'italic']].map(function (v) {
      return '@font-face{font-family:Arial;font-weight:' + v[0] + ';font-style:' + v[1] + ';src:url(assets/fuentes/arimo-latin-' + v[0] + '-' + v[1] + '.woff2) format("woff2")}';
    }).join('');
    Dc.head.appendChild(st);
    if (Dc.fonts) Dc.fonts.addEventListener('loadingdone', function () { W.dispatchEvent(new Event('resize')); });
  }
  escalar();
  W.addEventListener('resize', escalar);   /* antes que los demás avisos de resize, que miden la página ya armada */
  W.addEventListener('load', escalar);
  /* abrir.js pone las hojas de estilo a la vez que este archivo: si alguna llega después, se vuelve a medir todo */
  $$('link[rel="stylesheet"]').forEach(function (l) { l.addEventListener('load', function () { W.dispatchEvent(new Event('resize')); }); });
  Dc.addEventListener('libro:pintado', medidas);

  /* ---------------- lengua ---------------- */
  const guardaEs = r => {
    $$('.t', r).forEach(e => { if (!('es' in e.dataset)) e.dataset.es = e.innerHTML; });
    $$('[data-alt-en]', r).forEach(e => { if (!e.dataset.altEs) e.dataset.altEs = e.getAttribute('alt') || ''; });
  };
  const MANDOS = { es: ['Reiniciar página', 'Anterior', 'Siguiente'], en: ['Reset page', 'Previous', 'Next'], pt: ['Reiniciar página', 'Anterior', 'Próximo'] };
  /* 22-dic: un bloque .t solo se vuelve a escribir cuando cambia la lengua. Antes se comparaba su HTML con el
     texto original en cada pintada, y un ejercicio dentro de un bloque .t (la página de contraste) perdía sus
     respuestas al pasar de página, porque la opción marcada ya no era igual al original. */
  const PINTADA = new WeakMap();
  function lengua(r) {
    const l = estado.l;
    $$('.t', r).forEach(e => {
      if (PINTADA.get(e) === l) return;
      const v = e.dataset[l] || e.dataset.es; if (e.innerHTML !== v) e.innerHTML = v;
      PINTADA.set(e, l);
    });
    $$('[data-alt-en]', r).forEach(e => e.setAttribute('alt', e.dataset['alt' + l[0].toUpperCase() + l[1]] || e.dataset.altEs));
    $$('textarea.escribe', r).forEach(cuenta);
  }
  guardaEs(Dc);

  /* ---------------- estado ---------------- */
  const nuevoEstado = () => ({ p: 0, l: 'es', ep: uid(), rein: {}, actualizado: 0 });
  let estado = nuevoEstado();
  const q = new URLSearchParams(location.search);
  if (LENGUAS.includes(q.get('l'))) estado.l = q.get('l');
  else if (LENGUAS.includes(W.LA_LENGUA)) estado.l = W.LA_LENGUA;
  if (+q.get('p') > 0) estado.p = Math.min(DOB.length - 1, +q.get('p') - 1);

  let db = null, aplicando = false;
  const VIVO = { rol: 'solo', sid: uid(), room: null };

  /* Auditoría de acceso y clases en vivo (3.1): con sala, el tablero no se muestra hasta tener el estado de la
     clase (página, lengua, reinicios) y el registro de la página activa (respuestas). Mientras, queda la pantalla
     «Preparando tu clase…» (la pone abrir.js al descifrar; si no, aquí). Así nadie ve un instante la página 1
     antes de la del profe. Si algo no responde en 10 s, se muestra lo que haya y la sala sigue sincronizando. */
  const EN_SALA = /[?&]sala=[0-9A-Za-z]/.test(location.search);
  /* Fluidez (22-dic-2026): también al continuar con un estudiante (?con=, solo el profe): el tablero espera a su
     avance guardado en vez de mostrar la página 1 y saltar después. abrir.js pone la pantalla; aquí se quita. */
  const CON_AVANCE = !EN_SALA && /[?&]con=[0-9A-Za-z]/.test(location.search) && W.LA_PROFE === true && !!W.LA_AVANCE;
  if (CON_AVANCE) W.LIBRO_PREP_CON = true;
  let prepHecha = !(EN_SALA || CON_AVANCE), llegoEstado = false;
  const PREP_TXT = { es: 'Preparando tu clase…', en: 'Preparing your class…', pt: 'Preparando sua aula…' };
  function ponPrep() {
    if (prepHecha) return;
    Dc.documentElement.classList.add('lb-prep');
    if (!$('#lbPrepCss')) {
      const st = Dc.createElement('style'); st.id = 'lbPrepCss';
      st.textContent = 'html.lb-prep #mesa,html.lb-prep #barra{visibility:hidden}' +
        '#lbPrep{position:fixed;inset:0;z-index:40;display:grid;place-items:center;align-content:center;gap:16px;background:#F2F7FC;color:#102A43;font:400 16px/1.5 Arial,Helvetica,sans-serif;text-align:center;padding:24px;box-sizing:border-box}' +
        '#lbPrep img{width:56px;height:56px;filter:drop-shadow(0 12px 5px rgba(16,42,67,.14))}#lbPrep p{margin:0}html:not(.lb-prep) #lbPrep{display:none}';
      Dc.head.appendChild(st);
    }
    if (!$('#lbPrep')) {
      let nl = ''; try { nl = String((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase(); } catch (e) { /* el navegador no lo admite: no es imprescindible */ }
      const otra = nl.startsWith('pt') ? PREP_TXT.pt : nl.startsWith('en') ? PREP_TXT.en : '';
      const d = Dc.createElement('div'); d.id = 'lbPrep'; d.setAttribute('role', 'status'); d.setAttribute('aria-live', 'polite');
      d.innerHTML = '<img src="assets/logo/logo-carga.svg?v=3" alt=""><p></p>';
      d.querySelector('p').textContent = CON_AVANCE ? 'Abriendo el tablero…' : PREP_TXT.es + (otra ? ' / ' + otra : '');
      Dc.body.appendChild(d);
    }
  }
  function quizaListo(forzar) {
    if (prepHecha) return;
    if (!forzar) {
      if (db && !llegoEstado) return;
      if (db && VIVO.rol !== 'solo') { const T = TAB[clave().f]; if (!T || !T.listo) return; }
    }
    prepHecha = true;
    Dc.documentElement.classList.remove('lb-prep');
    const d = $('#lbPrep'); if (d) d.remove();
    W.LIBRO_LISTO = true;
    Dc.dispatchEvent(new CustomEvent('libro:listo', { detail: { p: estado.p, l: estado.l } }));
    requestAnimationFrame(() => W.dispatchEvent(new Event('resize')));
  }
  ponPrep();
  if (!prepHecha) setTimeout(() => quizaListo(true), 10000);

  function pintar() {
    if (!(estado.p >= 0 && estado.p < DOB.length)) estado.p = 0;
    DOB.forEach((d, k) => d.classList.toggle('activa', k === estado.p));
    const c = $('#cuenta');
    if (c) { /* 21-dic: «Sección 7 / 11» (el rótulo va por CSS, ::before) para no confundirla con el número de página del libro */
      const SEC = { es: ['Sección', 'de'], en: ['Section', 'of'], pt: ['Seção', 'de'] }[estado.l] || ['Sección', 'de'];
      c.textContent = (estado.p + 1) + ' / ' + DOB.length;
      c.dataset.pre = SEC[0]; c.setAttribute('aria-label', SEC[0] + ' ' + (estado.p + 1) + ' ' + SEC[1] + ' ' + DOB.length);
    }
    const a = $('#ant'), s = $('#sig');
    /* auditoría 22-dic (§4.2): quien conduce sin cuenta de profe (la clase gratuita) lee estos mandos en la lengua
       del tablero; con cuenta de profe siguen en español (regla: los mandos del profe van en español) */
    const MAN = W.LA_PROFE === true ? MANDOS.es : (MANDOS[estado.l] || MANDOS.es), r = $('#reini');
    if (r) r.textContent = MAN[0];
    if (a) a.setAttribute('aria-label', MAN[1]);
    if (s) s.setAttribute('aria-label', MAN[2]);
    if (a) a.disabled = estado.p === 0;
    if (s) s.disabled = estado.p === DOB.length - 1;
    Dc.documentElement.lang = estado.l === 'pt' ? 'pt-BR' : estado.l;
    $$('#lenguas button').forEach(b => { const si = b.dataset.l === estado.l; b.classList.toggle('on', si); b.setAttribute('aria-pressed', String(si)); });
    lengua(Dc);
    asegurar();
    Dc.dispatchEvent(new CustomEvent('libro:pintado', { detail: { l: estado.l, p: estado.p } }));
  }

  /* reiniciar una doble: vuelve a su molde (en las dos pantallas) */
  function rehacer(i) {
    const d = DOB[i]; if (!d) return;
    d.innerHTML = MOLDE[i]; guardaEs(d); lengua(d);
    Dc.dispatchEvent(new CustomEvent('libro:rehecha', { detail: i }));
  }

  /* ---------------- guardar el estado (solo el profe) ---------------- */
  let tE = null, ocupado = false, sucio = false;
  async function escribeEstado() {
    if (ocupado) { sucio = true; return; }
    ocupado = true;
    try { await db.doc('sesion/estado').set(JSON.parse(JSON.stringify(estado))); } catch (e) { /* sigue en local */ }
    ocupado = false; if (sucio) { sucio = false; escribeEstado(); }
  }
  function guardar() {
    if (aplicando || VIVO.rol === 'alumno') return;
    estado.actualizado = Date.now();
    if (!db) return;
    clearTimeout(tE); tE = setTimeout(escribeEstado, 60);
  }

  function ir(n) {
    if (VIVO.rol === 'alumno') return;
    const m = Math.max(0, Math.min(DOB.length - 1, n));
    if (m === estado.p) return;
    cerrarVent(); estado.p = m; pintar(); guardar();
  }
  function ponLengua(l) {
    if (VIVO.rol === 'alumno' || !LENGUAS.includes(l)) return;
    estado.l = l; pintar(); guardar();
  }
  /* 25-dic-2026 (Arley, auditoría de la clase en vivo): «Reiniciar página» borra en las dos pantallas lo que se
     escribió, sin deshacer. Si la página tiene texto escrito, el primer toque solo avisa (un aviso que flota: nada
     se mueve) y el segundo, dentro de 6 s, reinicia. Con solo clics, reinicia al primer toque, como siempre. */
  const REINI_TXT = { es: 'Esta página tiene texto escrito. Toca «Reiniciar página» otra vez para borrarlo.',
    en: 'This page has written text. Tap “Reset page” again to delete it.', pt: 'Esta página tem texto escrito. Toque em «Reiniciar página» de novo para apagá-lo.' };
  let reiniEl = null, reiniT = 0, reiniDe = -1;
  const quitaAvisoReini = () => { clearTimeout(reiniT); reiniDe = -1; if (reiniEl) reiniEl.hidden = true; };
  const tieneTexto = i => !!DOB[i] && $$('input, textarea', DOB[i]).some(c => !/^(checkbox|radio|button|submit|range)$/.test(c.type) && String(c.value || '').trim() !== '');
  function avisaReini(i) {
    if (!reiniEl) {
      reiniEl = Dc.createElement('div'); reiniEl.id = 'lbReini'; reiniEl.setAttribute('role', 'alert');
      reiniEl.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:60;width:max-content;max-width:min(680px,86vw);padding:10px 18px;border-radius:12px;background:#102A43;color:#fff;font:16px/1.35 Arial,sans-serif;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.25);pointer-events:none';
      Dc.body.appendChild(reiniEl);
    }
    reiniEl.textContent = W.LA_PROFE === true ? REINI_TXT.es : (REINI_TXT[estado.l] || REINI_TXT.es);
    reiniEl.hidden = false; reiniDe = i;
    clearTimeout(reiniT); reiniT = setTimeout(quitaAvisoReini, 6000);
  }
  function reiniciar() {
    if (VIVO.rol === 'alumno') return;
    const i = estado.p;
    if (reiniDe !== i && tieneTexto(i)) { avisaReini(i); return; }
    quitaAvisoReini();
    estado.rein[i] = (estado.rein[i] || 0) + 1;
    rehacer(i); pintar(); guardar();
  }

  /* ---------------- ventana (glosas) ---------------- */
  function vent(t, s) { $('#vt').textContent = t; $('#vs').textContent = s || ''; velo.classList.add('ver'); }
  function cerrarVent() { velo.classList.remove('ver'); }
  const glosa = w => { const g = GL[w]; return g ? (g[estado.l] || g.es || '') : ''; };

  /* ---------------- ejercicios (delegados: sirven tras reiniciar) ---------------- */
  function cuenta(ta) {
    const t = norm(ta.value), n = t ? t.split(' ').length : 0;
    const box = ta.closest('.ej') || ta.parentElement;
    const c = $('.contador', box); if (c) c.textContent = n + ' ' + PAL[estado.l];
    $$('.chequeo li[data-re]', box).forEach(li => {
      let ok = false; try { const re = new RegExp(li.dataset.re); ok = re.test(t) || re.test(ta.value.toLowerCase()); } catch (e) { console.warn(e); /* patrón mal escrito en el tablero: no cuenta como acierto */ }
      li.classList.toggle('si', ok);
    });
  }
  /* Arley 22-dic-2026 (tarjeta «Pista solo en la clase gratuita»): quien prueba sin profe (window.LA_PRUEBA, lo pone
     abrir.js) lee una pista corta tras un error y puede volver a intentarlo. Flota fija sobre la página: nada se mueve.
     En los demás tableros y en las salas sigue la regla de solo color (la explicación la da el profe).
     Un ejercicio puede traer la suya: data-pista / data-pista-en / data-pista-pt en la opción, el hueco o su .ej. */
  const PISTA = { es: 'Inténtalo otra vez. Lee de nuevo la instrucción.', en: 'Try again. Read the instruction once more.', pt: 'Tente de novo. Leia a instrução outra vez.' };
  let pistaEl = null, pistaT = 0;
  function pistaVisita(el) {
    if (W.LA_PRUEBA !== true || VIVO.rol !== 'solo') return;
    if (!el) { if (pistaEl) pistaEl.hidden = true; return; }
    const de = el.closest('[data-pista]'), l = estado.l;
    const txt = (de && (de.getAttribute('data-pista-' + l) || (l === 'es' && de.getAttribute('data-pista')))) || PISTA[l] || PISTA.es;
    if (!pistaEl) {
      pistaEl = Dc.createElement('div'); pistaEl.id = 'lbPista'; pistaEl.setAttribute('role', 'status');
      pistaEl.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:60;width:max-content;max-width:min(680px,86vw);padding:10px 18px;border-radius:12px;background:#102A43;color:#fff;font:16px/1.35 Arial,sans-serif;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.25);pointer-events:none';
      Dc.body.appendChild(pistaEl);
    }
    pistaEl.textContent = txt; pistaEl.hidden = false;
    clearTimeout(pistaT); pistaT = setTimeout(function () { pistaEl.hidden = true; }, 7000);
  }
  Dc.addEventListener('libro:pintado', function () { if (pistaEl) pistaEl.hidden = true; });
  Dc.addEventListener('libro:pintado', function (e) { if (reiniDe !== -1 && e.detail && e.detail.p !== reiniDe) quitaAvisoReini(); });
  function accion(b) {
    if (b.matches('.op')) {
      const g = b.dataset.g, raiz = b.closest('.doble') || Dc;
      $$('.op', raiz).filter(x => x.dataset.g === g).forEach(x => x.classList.remove('ok', 'mal'));
      b.classList.add(b.hasAttribute('data-ok') ? 'ok' : 'mal');
      marcarVoz(raiz);
      anunciar(b.classList.contains('ok') ? 1 : 0);
      pistaVisita(b.classList.contains('mal') ? b : null);
    } else if (b.matches('.comp')) {
      $$('.hueco', b.closest('.ej') || b.parentElement).forEach(h => {
        const v = norm(h.value); h.classList.remove('ok', 'mal'); if (!v) return;
        h.classList.add(String(h.dataset.a || '').split('|').some(a => norm(a) === v) ? 'ok' : 'mal');
      });
      const hs = $$('.hueco', b.closest('.ej') || b.parentElement).filter(h => h.value.trim());
      marcarVoz(b.closest('.doble') || Dc);
      if (hs.length) anunciar(hs.filter(h => h.classList.contains('ok')).length, hs.length);
      pistaVisita(hs.filter(h => h.classList.contains('mal'))[0] || null);
    } else if (b.matches('.pto')) {
      b.classList.add('visto');
      const r = b.nextElementSibling; if (r && r.classList.contains('rot')) r.classList.add('ver');
      vent(b.dataset.w, glosa(b.dataset.w));
    } else if (b.matches('.tile')) {
      vent(b.textContent.trim(), glosa(b.dataset.gl || b.textContent.trim()));
    } else if (b.matches('.tapa')) {
      b.classList.add('fuera');
    } else if (b.matches('.mas, .menos')) {
      const s = b.parentElement && $('.pts', b.parentElement);
      if (s) s.textContent = Math.max(0, (+s.textContent || 0) + (b.matches('.mas') ? 1 : -1));
    } else if (b.matches('.marca-si')) {
      b.classList.toggle('on');
    }
  }
  const ACCION = '.op,.comp,.pto,.tile,.tapa,.mas,.menos,.marca-si';
  mesa.addEventListener('click', e => { const b = e.target.closest(ACCION); if (b && mesa.contains(b)) accion(b); });
  mesa.addEventListener('input', e => {
    const t = e.target;
    if (t.classList.contains('hueco')) t.classList.remove('ok', 'mal');
    if (t.matches('textarea.escribe')) cuenta(t);
  });
  velo.addEventListener('click', cerrarVent);

  /* navegación del profe */
  const bA = $('#ant'), bS = $('#sig'), bR = $('#reini');
  if (bA) bA.addEventListener('click', () => ir(estado.p - 1));
  if (bS) bS.addEventListener('click', () => ir(estado.p + 1));
  if (bR) bR.addEventListener('click', reiniciar);
  /* auditoría 22-dic (§4.2): la práctica se abre en la lengua en que quedó el tablero */
  Dc.addEventListener('click', function (e) {
    const en = e.target && e.target.closest && e.target.closest('a[href*="estudiantes.html"]');
    if (!en) return;
    try { const u = new URL(en.href, location.href); u.searchParams.set('l', estado.l); en.href = u.href; } catch (er) { /* nada */ }
  }, true);
  /* la bandera la pone libro.css; aquí, el nombre de la lengua para el lector de pantalla y al pasar el mouse */
  const NOMBRE_L = { es: 'Español', en: 'English', pt: 'Português' };
  $$('#lenguas button').forEach(b => {
    b.title = NOMBRE_L[b.dataset.l] || ''; b.setAttribute('aria-label', b.title);
    b.addEventListener('click', () => ponLengua(b.dataset.l));
  });
  Dc.addEventListener('keydown', e => {
    if (VIVO.rol === 'alumno' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.matches && e.target.matches('input,textarea,select')) return;
    if (DOB[estado.p] && DOB[estado.p].querySelector('[data-lino]') && /^Arrow/.test(e.key)) return; /* las flechas mueven a Lino */
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); ir(estado.p + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); ir(estado.p - 1); }
    if (e.key === 'Escape') cerrarVent();
  });

  /* ================= en vivo: espejo de clics y de lo que se escribe ================= */
  const TAB = {}; let colaP = [], colaE = [], miSeq = 0; const visto = {};
  const clave = () => { const i = estado.p; return { i, f: 'p' + i + '|' + estado.ep + '.' + (estado.rein[i] || 0) }; };
  const docLog = f => 'vivo/' + f.replace(/[^A-Za-z0-9_-]/g, '_');
  /* La ruta de un elemento es su puesto entre los hijos de cada nivel, y tiene que ser la misma en las dos pantallas.
     La capa de fondo que colocarPuntos() añade a la foto solo en pantallas estrechas (img.pz-fondo) no cuenta: si
     contara, el clic del estudiante en un círculo llegaba al profe apuntando al rótulo vecino (Arley, 22-dic-2026). */
  const hijos = p => [...p.children].filter(c => !c.classList.contains('pz-fondo'));
  function ruta(el, root) { const a = []; while (el && el !== root) { const p = el.parentElement; if (!p) return null; a.unshift(hijos(p).indexOf(el)); el = p; } return el === root && !a.includes(-1) ? a.join('.') : null; }
  function nodoDe(r, root) { let el = root; for (const i of String(r).split('.').filter(x => x !== '')) el = el && hijos(el)[+i]; return el || null; }
  function aplicar(f, p, eco) {
    const i = +f.slice(1, f.indexOf('|')), root = DOB[i]; if (!root) return;
    if (p === 'X') { cerrarVent(); return; }
    if (p.startsWith('I:')) {
      const el = casilla(f, p); if (el) poner(el, valor(p), true);
      return;
    }
    const el = nodoDe(p.slice(2), root); if (!el) return;
    if (eco) { el.classList.add('eco'); setTimeout(() => el.classList.remove('eco'), 900); }
    el.click();
  }
  /* Auditoría de acceso y clases en vivo (6.1 y 6.2): ninguna acción se pierde en silencio.
     · Estudiante: guarda sus acciones hasta que el profe las acusa (presence.ack[sid]); no se recortan a las
       últimas 20. Al escribir, la entrada pendiente del mismo campo se reemplaza por la nueva (vale el texto final)
       y la cola que va en la presencia cabe en el límite de las reglas (4096 caracteres).
     · Profe: procesa la cola de cada estudiante en orden y no da por vista una acción hasta aplicarla; si aún no
       tiene el registro de esa página, espera (antes la saltaba). Lo que ya está en el registro no se repite.
     · El registro guarda solo el último valor de cada casilla entre clic y clic (cabe en 64 KB aunque se escriba mucho).
     · Si al estudiante le falta un tramo (volvió de una suspensión o de una caída), trae del registro solo lo que
       le falta, sin rehacer la página ni pisar lo que él escribió y aún no llega al profe.
     · Al volver a la pestaña, al despertar el equipo o al recuperar la red se revisa el estado de la clase. */
  const LIM_COLA = 3300;
  const tam = x => JSON.stringify(x).length;
  const campo = p => (typeof p === 'string' && p.startsWith('I:')) ? p.slice(0, p.indexOf('\u0001')) : null;
  const valor = p => p.slice(p.indexOf('\u0001') + 1);
  const mismoCampo = (a, b) => !!a && !!b && a.k === b.k && campo(a.p) !== null && campo(a.p) === campo(b.p);
  /* lo más nuevo que cabe (cola del profe: lo que falte se trae del registro) */
  function ultimos(cola, lim) { let n = 0, i = cola.length; while (i > 0) { const t = tam(cola[i - 1]) + 1; if (n + t > lim) break; n += t; i--; } return cola.slice(i); }
  /* lo más viejo que cabe (cola del estudiante: el profe la procesa en orden) */
  function primeros(cola, lim) { let n = 0, i = 0; while (i < cola.length) { const t = tam(cola[i]) + 1; if (n + t > lim) break; n += t; i++; } return cola.slice(0, i); }
  /* de cada casilla queda solo el último texto escrito desde el último clic, sea de quien sea (si dos escriben a la vez,
     una entrada por letra llenaba los 64 KB). «m» guarda hasta qué acción de cada estudiante incluye ese texto y, si él
     mandó otra cosa, cómo reconstruirla. */
  function anota(T, x) {
    const c = campo(x.p); let m = {};
    if (c !== null) for (let i = T.log.length - 1; i >= 0 && campo(T.log[i].p) !== null; i--) if (campo(T.log[i].p) === c) { m = T.log.splice(i, 1)[0].m || {}; break; }
    if (c !== null) {
      const de = {}; for (const sid in Object.assign({}, m, x.o === 'P' ? null : { [x.o]: 1 })) { const B = T.br && T.br[sid + c]; if (B) de[sid] = B.v === valor(x.p) ? [B.s] : [B.s, partida(B.v, valor(x.p))]; }
      if (Object.keys(de).length) x = Object.assign({}, x, { m: de });
    }
    T.log.push(x);
  }
  const llave = i => 'p' + i + '|' + estado.ep + '.' + (estado.rein[i] || 0);
  let ACK = {}, ackE = 0, ackProfe = false;

  /* Dos personas escriben a la vez en la misma casilla (1-ene-2027). Antes viajaba el texto completo y ganaba el último:
     lo que el otro acababa de escribir se perdía. Ahora se juntan los dos textos:
     · El estudiante manda su texto y de cuál partía (b: los cambios, ver partida()); s0 es la
       primera acción de esa ráfaga, porque al seguir escribiendo la entrada pendiente se reemplaza.
     · El profe manda: aplica solo lo que el estudiante cambió sobre lo que hay en la casilla, y ese resultado es el que
       va al registro.
     · Cada estudiante junta lo que llega con lo que él lleva escrito y el profe aún no ha devuelto (T.tx[campo]: A es lo
       último confirmado; sn, cómo iba la casilla en cada envío).
     Una entrada sin «b» (página abierta con la versión anterior) se aplica como antes. */
  function cambios(de, a) {   /* de → a: qué letras de «de» se quitan y qué se pone antes de cada una */
    const n = de.length, pon = Array(n + 1).fill(''), quita = Array(n).fill(false);
    let i = 0, x = n, y = a.length;
    while (i < x && i < y && de[i] === a[i]) i++;
    while (x > i && y > i && de[x - 1] === a[y - 1]) { x--; y--; }
    const m = x - i, q = y - i, TOPE = 1500, hitos = []; let fin = -1, V = new Map([[1, 0]]);
    /* el camino más corto de un texto al otro (Myers): rápido aunque el texto sea largo, porque los cambios son pocos */
    for (let D = 0; D <= Math.min(m + q, TOPE) && fin < 0; D++) {
      const N = new Map(); hitos.push(V);
      for (let k = -D; k <= D; k += 2) {
        let c = k === -D || (k !== D && V.get(k - 1) < V.get(k + 1)) ? V.get(k + 1) : V.get(k - 1) + 1;
        while (c < m && c - k < q && c >= 0 && c - k >= 0 && de[i + c] === a[i + c - k]) c++;
        N.set(k, c); if (c >= m && c - k >= q) { fin = D; break; }
      }
      V = N;
    }
    if (fin < 0) { pon[i] = a.slice(i, y).join(''); for (let k = i; k < x; k++) quita[k] = true; return { pon, quita }; }   /* otro texto */
    for (let D = fin, c = m, d = q; D > 0; D--) {
      const U = hitos[D], k = c - d, baja = k === -D || (k !== D && U.get(k - 1) < U.get(k + 1)), pk = baja ? k + 1 : k - 1;
      c = U.get(pk); d = c - pk;
      if (baja) pon[i + c] = a[i + d] + pon[i + c]; else quita[i + c] = true;
    }
    return { pon, quita };
  }
  function juntar(base, est, aut) {   /* lo que cambió el estudiante y lo que cambió el otro lado, sobre el mismo texto */
    if (est === aut || base === est) return aut;
    if (base === aut) return est;
    const B = [...base], E = cambios(B, [...est]), O = cambios(B, [...aut]); let r = '';
    for (let i = 0; i <= B.length; i++) {
      r += O.pon[i] + E.pon[i];
      if (i < B.length && !E.quita[i] && !O.quita[i]) r += B[i];
    }
    return r;
  }
  /* «de» contado desde «a»: por cada cambio, [lugar en «a», letras puestas, letras quitadas], todo seguido */
  function partida(de, a) {
    const x = [...de], { pon, quita } = cambios(x, [...a]), r = []; let y = 0, u = null;
    for (let i = 0; i <= x.length; i++) {
      const n = [...pon[i]].length, q = i < x.length && quita[i];
      if (n || q) { if (!u) { u = [y, 0, '']; r.push(u); } u[1] += n; if (q) u[2] += x[i]; }
      y += n; if (!q) { u = null; y++; }
    }
    return r.length ? [].concat(...r) : [0, 0, ''];
  }
  function dePartida(b, a) {
    const y = [...a]; let r = '', i = 0;
    for (let k = 0; k + 2 < b.length; k += 3) { r += y.slice(i, +b[k]).join('') + b[k + 2]; i = +b[k] + +b[k + 1]; }
    return r + y.slice(i).join('');
  }
  function casilla(f, p) { const root = DOB[+f.slice(1, f.indexOf('|'))], el = root && nodoDe(campo(p).slice(2), root); return el && 'value' in el ? el : null; }
  /* cambia el texto sin mover el cursor de quien está escribiendo ahí. Si llega algo justo en el cursor: quien acaba de
     escribir se queda pegado a lo suyo (sigue su frase); quien solo tenía el cursor puesto pasa a después de lo nuevo */
  const escribio = new WeakMap();
  function poner(el, v, avisa) {
    const a = el.value;
    if (a !== v) {
      let c = null; const y = el.scrollTop;
      if (Dc.activeElement === el) try { c = [el.selectionStart, el.selectionEnd, el.selectionDirection]; } catch (e) { /* este campo no tiene cursor de texto */ }
      el.value = v;
      if (c && c[0] !== null) {
        let i = 0, m = a.length, q = v.length;
        while (i < m && i < q && a[i] === v[i]) i++;
        while (m > i && q > i && a[m - 1] === v[q - 1]) { m--; q--; }
        const sigue = Date.now() - (escribio.get(el) || 0) < 5000, mueve = k => k < i || (k === i && sigue) ? k : k >= m ? k + q - m : Math.min(k, q);
        el.setSelectionRange(mueve(c[0]), mueve(c[1]), c[2] || 'none'); el.scrollTop = y;
      }
    }
    previo.set(el, v);
    if (a !== v || avisa) el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  /* con una tilde o una palabra a medio componer (teclado del celular o la tablet) no se toca la casilla: se espera a
     que termine, y como mucho 1,2 s desde la última tecla */
  let compone = null, tComp = 0, tEsp = null;
  Dc.addEventListener('compositionstart', e => { compone = e.target; tComp = Date.now(); }, true);
  Dc.addEventListener('compositionupdate', () => { tComp = Date.now(); }, true);
  Dc.addEventListener('compositionend', () => { compone = null; if (tEsp) { clearTimeout(tEsp); tEsp = setTimeout(releer, 0); } }, true);
  function releer() { tEsp = null; if (VIVO.rol === 'profe') leerAlumnos(); else if (VIVO.rol === 'alumno') leerProfe(); }
  function ocupada(f, p) {
    if (!compone || campo(p) === null || casilla(f, p) !== compone || Date.now() - tComp > 1200) return false;
    if (!tEsp) tEsp = setTimeout(releer, 300);
    return true;
  }
  /* lo que tenía la casilla antes de la tecla que llega */
  const previo = new WeakMap();
  ['beforeinput', 'keydown', 'focusin'].forEach(t => W.addEventListener(t, e => { if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) previo.set(e.target, e.target.value); }, true));
  /* lo escrito nada más llegar a una página, antes de tener su registro: casilla → cómo estaba. Se manda al tenerlo */
  const sinMandar = new Map();
  /* una entrada del estudiante sobre lo que hay ahora; T.br guarda lo último que mandó cada uno en cada casilla */
  function integra(T, e, sid, ahora) {
    const v = valor(e.p), k = sid + campo(e.p), B = (T.br = T.br || {})[k];
    const base = !Array.isArray(e.b) || typeof e.b[2] !== 'string' ? null : B && B.s >= +e.s0 ? B.v : dePartida(e.b, v);
    T.br[k] = { s: +e.s, v };
    return base === null ? v : juntar(base, v, ahora);
  }
  const yaEsta = (T, sid, e) => T.log.some(x => x.o === sid && +x.s === +e.s) || (campo(e.p) !== null && !!T.br && !!T.br[sid + campo(e.p)] && T.br[sid + campo(e.p)].s >= +e.s);
  const txDe = (T, c) => (T.tx = T.tx || {})[c] || (T.tx[c] = { A: '', sn: [] });
  /* el estudiante recibe una acción de la página, en orden */
  function recibir(f, a) {
    const T = TAB[f], c = campo(a.p), mia = a.o === VIVO.sid;
    if (c === null) { if (!mia) aplicar(f, a.p, false); return; }
    const el = casilla(f, a.p), X = T.tx && T.tx[c], C = valor(a.p); if (!el) return;
    const s = mia ? +a.s : +((a.m || {})[VIVO.sid] || [0])[0];   /* hasta qué acción mía trae ya este texto */
    if (!X || !X.sn.length) { if (X && el.value !== C) X.cad = null; poner(el, C, !mia); return; }
    const L = el.value; let base = X.A;
    if (s > (X.vi || 0)) { const n = X.sn.filter(x => x.s <= s).pop(); X.sn = X.sn.filter(x => x.s > s); X.vi = s; base = n ? n.v : null; }
    if (base === null) { X.A = C; return; }   /* ya no se sabe cómo iba: lo arregla la siguiente que vuelva */
    X.A = C;
    if (base === C) return;
    for (const x of X.sn) x.v = juntar(base, x.v, C);
    if (X.debe !== undefined) X.debe = juntar(base, X.debe, C);
    X.cad = null;   /* lo que escriba desde ahora parte de otro texto: entrada nueva */
    poner(el, X.sn.length ? juntar(base, L, C) : C, !mia);
  }

  /* el profe acusa una acción del estudiante solo cuando ya quedó escrita en el registro de la página: si el profe
     recarga antes de que se escriba, el estudiante aún la tiene y se la vuelve a mandar */
  const PEND = {};   /* f → [{ o, s }] aplicadas y aún sin escribir */
  let presentes = [];
  function calcAck() {
    const ack = {};
    for (const sid of presentes) {
      let a = visto[sid] || 0;
      for (const f in PEND) for (const x of PEND[f]) if (x.o === sid && x.s - 1 < a) a = x.s - 1;
      ack[sid] = a;
    }
    const cambio = JSON.stringify(ack) !== JSON.stringify(ACK); ACK = ack; return cambio;
  }
  const _logT = {};
  const escribeLog = f => {
    delete _logT[f]; const T = TAB[f]; if (!T || !db) return;
    const cubre = (PEND[f] || []).slice();
    Promise.resolve(db.doc(docLog(f)).set({ acts: T.log.slice(-800) })).then(() => {
      if (!cubre.length || !PEND[f]) return;
      PEND[f] = PEND[f].filter(x => !cubre.includes(x));
      if (calcAck()) presencia();
    }, () => { if (TAB[f] === T && !_logT[f]) _logT[f] = setTimeout(() => escribeLog(f), 2000); });
  };
  function guardaLog(f) {
    if (!db) return; clearTimeout(_logT[f]);
    _logT[f] = setTimeout(() => escribeLog(f), 300);
  }
  /* Auditoría integral (8.4): si el profe recarga o cierra justo después de una respuesta, el registro
     pendiente se escribe ya, en vez de perderse con la espera de 300 ms. El estudiante guarda en la pestaña su
     identidad y lo que aún no ha acusado el profe, para retomarlo al recargar. */
  const GK = 'la-vivo-pend:' + ((location.search.match(/[?&]sala=([0-9A-Za-z]+)/) || [])[1] || '');
  W.addEventListener('pagehide', () => {
    for (const f in _logT) { clearTimeout(_logT[f]); escribeLog(f); }
    if (VIVO.rol === 'alumno') { try { sessionStorage.setItem(GK, JSON.stringify({ sid: VIVO.sid, s: miSeq, cola: colaE.filter(e => e.s > ackE) })); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } }
  });
  function retomarPendientes() {
    let g = null; try { g = JSON.parse(sessionStorage.getItem(GK) || 'null'); sessionStorage.removeItem(GK); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    if (!g || typeof g.sid !== 'string' || !/^[a-z0-9]{4,12}$/.test(g.sid)) return;
    VIVO.sid = g.sid; miSeq = Math.max(miSeq, +g.s || 0);
    colaE = (Array.isArray(g.cola) ? g.cola : []).filter(e => e && +e.s > 0 && typeof e.k === 'string' && typeof e.p === 'string');
  }
  function enviar(f, p, antes) {
    const T = TAB[f]; if (!T) return;
    if (VIVO.rol === 'profe') {
      const e = { g: ++T.g, p, o: 'P' }; anota(T, e); colaP.push(Object.assign({ k: f }, e)); colaP = colaP.slice(-20); presencia(); guardaLog(f);
    } else if (VIVO.rol === 'alumno') {
      const e = { s: ++miSeq, k: f, p }, u = colaE[colaE.length - 1], c = campo(p), X = c !== null && txDe(T, c);
      const sigue = X && X.cad && u && u.s > ackE && mismoCampo(u, e);
      if (X) {
        const v = valor(p);
        if (!X.sn.length) X.A = antes;
        if (!sigue) X.cad = { s0: e.s, base: X.debe !== undefined ? X.debe : antes };
        X.sn = X.sn.filter(x => x.s !== Infinity).slice(-120);
        const con = Object.assign({ b: partida(X.cad.base, v), s0: X.cad.s0 }, e);
        if (tam(con) <= LIM_COLA) Object.assign(e, con);
        /* un texto de más de ~3.000 caracteres no cabe en la presencia: queda en esta pantalla hasta que vuelva a caber */
        if (tam(e) > LIM_COLA) { X.debe = sigue ? valor(u.p) : X.cad.base; if (!sigue) X.cad = null; X.sn.push({ s: Infinity, v }); return; }
        delete X.debe; X.sn.push({ s: e.s, v });
      }
      if (sigue) colaE[colaE.length - 1] = e; else colaE.push(e);
      if (!ackProfe) colaE = colaE.slice(-20);          /* profe con una versión anterior (sin acuses): como antes */
      else if (colaE.length > 400) colaE = colaE.slice(-400);
      presencia();
    }
  }
  function presencia() {
    const r = VIVO.room; if (!r) return;
    let d;
    if (VIVO.rol === 'profe') { const ack = Object.assign({}, ACK); d = { rol: 'P', ack, cola: ultimos(colaP, LIM_COLA - tam(ack)) }; }
    else d = { rol: 'E', sid: VIVO.sid, k: clave().f, cola: primeros(colaE.filter(e => e.s > ackE), LIM_COLA) };
    r.presence(d).catch(() => {});
  }
  /* la doble visible tiene su registro: al llegar a ella se repite lo que ya pasó */
  function asegurar() {
    if (VIVO.rol === 'solo' || !db) return;
    const { i, f } = clave();
    if (TAB[f]) return;
    for (const k in TAB) if (k.startsWith('p' + i + '|')) { delete TAB[k]; rehacer(i); }
    TAB[f] = { g: 0, log: [], listo: false };
    cargarLog(f);
  }
  async function cargarLog(f) {
    const T = TAB[f]; let acts = [];
    try { const s = await db.doc(docLog(f)).get(); if (s.exists) acts = (s.data() || {}).acts || []; } catch (e) { console.warn(e); }
    if (TAB[f] !== T) return;
    const root = DOB[+f.slice(1, f.indexOf('|'))], mios = [];
    for (const [el, b] of sinMandar) { if (root.contains(el)) { mios.push([el, b, el.value]); poner(el, b); } if (root.contains(el) || !el.isConnected) sinMandar.delete(el); }
    for (const a of acts) {
      aplicar(f, a.p, false); T.g = Math.max(T.g, +a.g || 0);
const c = campo(a.p); if (c === null) continue;
      T.br = T.br || {}; if (a.o && a.o !== 'P') T.br[a.o + c] = { s: +a.s || 0, v: valor(a.p) };
      for (const sid in a.m) T.br[sid + c] = { s: +a.m[sid][0], v: a.m[sid][1] ? dePartida(a.m[sid][1], valor(a.p)) : valor(a.p) };
    }
    T.log = acts.slice(); T.listo = true;
    /* lo mío que aún no está en el registro (p. ej. escrito justo antes de recargar) vuelve a la pantalla */
    if (VIVO.rol === 'alumno') for (const c of colaE) if (c.k === f && c.s > ackE && !yaEsta(T, VIVO.sid, c)) {
      const el = campo(c.p) !== null && casilla(f, c.p); if (!el) { aplicar(f, c.p, false); continue; }
      const X = txDe(T, campo(c.p)); if (!X.sn.length) X.A = el.value;
      poner(el, integra(T, c, VIVO.sid, el.value), true); X.sn.push({ s: c.s, v: el.value });
    }
    for (const [el, b, v] of mios) {
      const a = el.value, r = ruta(el, root); poner(el, juntar(b, v, a), true);
      if (r !== null && el.value !== a) enviar(f, 'I:' + r + '\u0001' + el.value, a);
    }
    VIVO.rol === 'profe' ? leerAlumnos() : leerProfe();
    quizaListo();
  }
  const viejo = new Set();
  function leerAlumnos() {
    const r = VIVO.room; if (!r) return; let n = 0, cambio = false; const ids = [];
    for (const p of r.peers()) {
      const pr = p.presence || {}; if (p.isMe || pr.rol !== 'E') continue; n++;
      const sid = String(pr.sid || p.peer);
      const cola = (Array.isArray(pr.cola) ? pr.cola : [])
        .filter(e => e && +e.s > 0 && typeof e.k === 'string' && typeof e.p === 'string').sort((a, b) => a.s - b.s);
      if (!(sid in visto)) visto[sid] = 0;
      /* hasta tener el estado de la clase (página, vuelta y reinicios) no se puede saber a qué página va cada acción */
      if (!llegoEstado) { ids.push(sid); continue; }
      for (const e of cola) {
        if (!(+e.s > visto[sid])) continue;
        const i = +e.k.slice(1, e.k.indexOf('|'));
        if (!(i >= 0 && i < DOB.length) || e.k !== llave(i)) { visto[sid] = +e.s; continue; }   /* página ya reiniciada: no vale */
        let T = TAB[e.k];
        if (!T) { TAB[e.k] = T = { g: 0, log: [], listo: false }; cargarLog(e.k); }
        if (!T.listo) break;   /* se espera el registro de esa página: nada se salta */
        if (!viejo.has(sid)) {
          viejo.add(sid);
          /* registros de antes del 21-dic sin «s»: lo de su cola se toma por visto, como antes */
          if (T.log.some(x => x.o === sid && !(+x.s > 0))) { visto[sid] = +cola[cola.length - 1].s; break; }
        }
        if (ocupada(e.k, e.p)) break;
        visto[sid] = +e.s;
        if (yaEsta(T, sid, e)) continue;   /* ya estaba en el registro (el profe recargó) */
        const el = campo(e.p) !== null && casilla(e.k, e.p), x = { g: 0, p: e.p, o: sid, s: +e.s };
        if (el) { const v = integra(T, e, sid, el.value); x.p = campo(e.p) + '\u0001' + v; poner(el, v, true); } else aplicar(e.k, e.p, true);
        x.g = ++T.g; colaP.push(Object.assign({ k: e.k }, x)); anota(T, x); cambio = true;
        (PEND[e.k] = PEND[e.k] || []).push({ o: sid, s: +e.s }); guardaLog(e.k);
      }
      ids.push(sid);
    }
    presentes = ids; const nuevoAck = calcAck();
    if (cambio) colaP = colaP.slice(-20);
    if (cambio || nuevoAck) presencia();
    pintaVivo(n);
  }
  /* al estudiante le falta un tramo: lo trae del registro, sin rehacer la página */
  const _alDia = {};
  function ponerAlDia(f, intento) {
    if (_alDia[f] || VIVO.rol !== 'alumno' || !db) return;
    _alDia[f] = setTimeout(async () => {
      const T = TAB[f]; let acts = null;
      try { const s = await db.doc(docLog(f)).get(); acts = s.exists ? ((s.data() || {}).acts || []) : []; } catch (e) { console.warn(e); }
      delete _alDia[f];
      if (!T || TAB[f] !== T || !T.listo) return;
      if (!acts) { if ((intento || 0) < 5) ponerAlDia(f, (intento || 0) + 1); return; }
      for (const a of acts) {
        if (!(+a.g > T.g)) continue;
        if (ocupada(f, a.p)) break;
        T.g = +a.g; recibir(f, a);
      }
      if (acts.length >= T.log.length) T.log = acts.slice();
      leerProfe();
    }, intento === 0 ? 0 : 700);
  }
  function leerProfe() {
    const r = VIVO.room; if (!r) return;
    const pf = r.peers().find(p => !p.isMe && p.presence && p.presence.rol === 'P'); pintaVivo(pf ? 1 : 0); if (!pf) return;
    const pr = pf.presence;
    if (pr.ack && typeof pr.ack === 'object') {
      ackProfe = true; const a = +pr.ack[VIVO.sid] || 0;
      if (a > ackE) { ackE = a; colaE = colaE.filter(e => e.s > ackE); presencia(); }
    }
    const cola = Array.isArray(pr.cola) ? pr.cola : [];
    for (const e of cola) {
      const T = TAB[e.k]; if (!T || !T.listo || !(+e.g > T.g) || typeof e.p !== 'string') continue;
      if (+e.g > T.g + 1) { ponerAlDia(e.k); continue; }
      if (ocupada(e.k, e.p)) break;
      T.g = +e.g; recibir(e.k, e);
    }
  }
  /* 6.2: al volver (otra pestaña, equipo suspendido, red recuperada) se revisa la clase */
  let tRev = null, alEstado = null;
  function revisar() {
    clearTimeout(tRev);
    tRev = setTimeout(async () => {
      if (!db || VIVO.rol === 'solo') return;
      presencia();
      if (VIVO.rol === 'alumno') {
        try { const s = await db.doc('sesion/estado').get(); if (alEstado) alEstado(s); } catch (e) { console.warn(e); }
        const c = clave(); if (TAB[c.f] && TAB[c.f].listo) ponerAlDia(c.f, 0);
        leerProfe();
      } else leerAlumnos();
    }, 250);
  }
  Dc.addEventListener('visibilitychange', () => { if (Dc.visibilityState === 'visible') revisar(); });
  W.addEventListener('pageshow', e => { if (e.persisted) revisar(); });
  W.addEventListener('online', revisar);
  /* Auditoría de acceso (3.2): mensajes claros para el estudiante, en la lengua del tablero, y tolerancia a las
     caídas breves de presencia: si el otro desaparece, se espera 4 s antes de decir que no está (al recargar o
     cambiar de red la presencia se va y vuelve en uno o dos segundos). Los textos del profe siguen en español. */
  const VIVO_TXT = {
    on: { es: '● Tu profe está en línea', en: '● Your teacher is online', pt: '● Seu professor está on-line' },
    off: { es: '○ Estás conectado. Esperando a tu profe.', en: "○ You're connected. Waiting for your teacher.", pt: '○ Você está conectado. Esperando seu professor.' }
  };
  const TOLERA_PRESENCIA = 4000;
  let vivoVisto = 0, tVivo = null;
  function pintaVivo(n) {
    const v = $('#vivo'); if (!v) return;
    if (n === undefined && VIVO.room) n = VIVO.room.peers().filter(p => !p.isMe && p.presence && p.presence.rol === (VIVO.rol === 'profe' ? 'E' : 'P')).length;
    if (VIVO.rol === 'solo' || !VIVO.room) { clearTimeout(tVivo); tVivo = null; vivoVisto = 0; v.hidden = true; return; }
    if (n) { clearTimeout(tVivo); tVivo = null; vivoVisto = n; }
    else if (vivoVisto) {
      if (!tVivo) tVivo = setTimeout(() => { tVivo = null; vivoVisto = 0; pintaVivo(); }, TOLERA_PRESENCIA);
      n = vivoVisto;
    }
    v.hidden = false; v.className = n ? 'on' : 'off';
    v.textContent = VIVO.rol === 'profe' ? (n ? '● Estudiante en línea' : '○ Sin estudiante') : VIVO_TXT[n ? 'on' : 'off'][estado.l] || VIVO_TXT[n ? 'on' : 'off'].es;
  }
  Dc.addEventListener('libro:pintado', () => { if (VIVO.rol === 'alumno') pintaVivo(); });
  /* clics: se mandan los de la doble visible y el cierre de la ventana */
  W.addEventListener('click', e => {
    if (!e.isTrusted || VIVO.rol === 'solo') return;
    const t = e.target; if (!t || !t.closest) return;
    if (VIVO.rol === 'alumno' && t.closest('.flecha,#lenguas,#reini,.solo-profe')) { e.preventDefault(); e.stopPropagation(); return; }
    const { i, f } = clave(), T = TAB[f], nodo = DOB[i];
    let p = null;
    if (velo.classList.contains('ver') && (t === velo || velo.contains(t))) p = 'X';
    else { const b = t.closest(ACCION) || t.closest('.av button'); if (!b || !nodo.contains(b)) return; const r = ruta(b, nodo); if (r != null) p = 'P:' + r; }
    if (p == null) return;
    if (!T || !T.listo) { e.preventDefault(); e.stopPropagation(); return; }
    enviar(f, p);
  }, true);
  W.addEventListener('input', e => {
    if (!e.isTrusted || VIVO.rol === 'solo') return;
    const t = e.target; if (!t || !/^(INPUT|TEXTAREA)$/.test(t.tagName)) return;
    const { i, f } = clave(), T = TAB[f], nodo = DOB[i]; if (!nodo.contains(t)) return;
    const antes = previo.has(t) ? previo.get(t) : ''; previo.set(t, t.value); escribio.set(t, Date.now());
    if (!T || !T.listo) { if (!sinMandar.has(t)) sinMandar.set(t, antes); return; }
    const r = ruta(t, nodo); if (r == null) return; enviar(f, 'I:' + r + '\u0001' + t.value, antes);
  }, true);

  async function conectar() {
    const usar = async n => { try { return W.claude && W.claude.use ? await W.claude.use(n) : null; } catch (e) { return null; } };
    const user = await usar('user');
    if (user) { let ed = false; try { ed = await user.canEdit(); } catch (e) { console.warn(e); } VIVO.rol = ed ? 'profe' : 'alumno'; }
    db = await usar('db');
    if (!db) { VIVO.rol = 'solo'; Dc.body.classList.remove('alumno'); quizaListo(true); return; }
    Dc.body.classList.toggle('alumno', VIVO.rol === 'alumno');
    if (VIVO.rol === 'alumno') retomarPendientes();
    let primera = true;
    const trasEstado = () => { const nuevo = !llegoEstado; llegoEstado = true; quizaListo(); if (nuevo && VIVO.room) VIVO.rol === 'profe' ? leerAlumnos() : leerProfe(); };
    db.doc('sesion/estado').onSnapshot(s => { tomaEstado(s); trasEstado(); }, trasEstado);
    alEstado = s => { tomaEstado(s); };
    function tomaEstado(s) {
      if (!s.exists) { if (primera && VIVO.rol === 'profe') guardar(); primera = false; return; }
      primera = false; if (s.metadata.hasPendingWrites) return; const d = s.data();
      if (!d || !(d.actualizado > estado.actualizado)) return;
      const antes = estado; aplicando = true;
      estado = Object.assign(nuevoEstado(), JSON.parse(JSON.stringify(d)));
      if (estado.ep !== antes.ep) { for (const k in TAB) delete TAB[k]; DOB.forEach((_, i) => rehacer(i)); }
      else DOB.forEach((_, i) => { if ((estado.rein[i] || 0) !== ((antes.rein || {})[i] || 0)) { rehacer(i); for (const k in TAB) if (k.startsWith('p' + i + '|')) delete TAB[k]; } });
      if (VIVO.rol === 'alumno' && estado.p !== antes.p) cerrarVent();
      pintar(); if (VIVO.rol === 'alumno') presencia(); aplicando = false;
    }
    pintar();
    const room = await usar('room');
    if (room && VIVO.rol !== 'solo') {
      VIVO.room = room;
      room.onPeers(() => { VIVO.rol === 'profe' ? leerAlumnos() : leerProfe(); }, () => { VIVO.room = null; pintaVivo(); });
      presencia();
    }
    pintaVivo();
  }


  /* Círculos de palabras: sus % son de la foto entera. La caja .pz recorta la foto (object-fit: cover)
     cuando la página es más estrecha que la foto; aquí se pasan a píxeles de la parte que se ve. */
  function colocarPuntos() {
    Dc.querySelectorAll('.pz').forEach(function (z) {
      var img = z.querySelector('img:not(.pz-fondo)'); if (!img) return;
      var W = z.clientWidth, H = z.clientHeight; if (!W || !H) return;
      var r = parseFloat(getComputedStyle(z).getPropertyValue('--r')) || (img.naturalWidth / img.naturalHeight) || (W / H);
      var dw = Math.max(W, H * r), dh = dw / r;
      /* Auditoría 21-dic (4.2 y clases en vivo 3.3): ningún círculo puede quedar fuera de la foto.
         1) Encuadre original (object-position del tablero). 2) Si deja círculos fuera, se corre lo justo.
         3) Si ni así caben todos, la foto se achica lo justo para que entren todos sus círculos y el borde
            que sobra se llena con la misma foto difuminada (nunca se oculta un círculo). */
      if (img.dataset.op === undefined) img.dataset.op = img.style.objectPosition || '';
      img.style.objectPosition = img.dataset.op;
      ['position', 'left', 'top', 'width', 'height', 'maxWidth', 'maxHeight', 'objectFit', 'zIndex'].forEach(function (k) { img.style[k] = ''; });
      var fondo = z.querySelector('img.pz-fondo'); if (fondo) fondo.style.display = 'none'; z.style.overflow = '';
      var op = getComputedStyle(img).objectPosition.split(' ');
      var px = (parseFloat(op[0]) || 50) / 100, py = (parseFloat(op[1] || op[0]) || 50) / 100;
      var ox = (dw - W) * px, oy = (dh - H) * py, m = 18;
      var X = [], Y = [];
      z.querySelectorAll('.pto').forEach(function (b) {
        if (!b.dataset.x) { b.dataset.x = parseFloat(b.style.left); b.dataset.y = parseFloat(b.style.top); }
        X.push(b.dataset.x / 100); Y.push(b.dataset.y / 100);
      });
      var dentro = function (o, f, d, vis) { return f.every(function (v) { return v * d - o >= m && v * d - o <= vis - m; }); };
      function corre(o, f, d, vis) {
        if (!f.length || dentro(o, f, d, vis)) return o;
        var mn = Math.min.apply(null, f) * d - m, mx = Math.max.apply(null, f) * d + m;
        if (mx - mn > vis) return null;
        return Math.min(Math.max(Math.min(Math.max(o, mx - vis), mn), 0), Math.max(d - vis, 0));
      }
      var ox2 = corre(ox, X, dw, W), oy2 = corre(oy, Y, dh, H);
      if (ox2 !== null && oy2 !== null && dentro(ox2, X, dw, W) && dentro(oy2, Y, dh, H)) {
        if (ox2 !== ox || oy2 !== oy) {
          ox = ox2; oy = oy2;
          img.style.objectPosition = (dw > W ? ox / (dw - W) * 100 : 50) + '% ' + (dh > H ? oy / (dh - H) * 100 : 50) + '%';
        }
      } else if (X.length) {
        var sx = Math.max(Math.max.apply(null, X) - Math.min.apply(null, X), 0.01), sy = Math.max(Math.max.apply(null, Y) - Math.min.apply(null, Y), 0.01);
        var dw2 = Math.min(dw, (W - 2 * m) / sx, (H - 2 * m) / sy * r), dh2 = dw2 / r;
        var cx = (Math.max.apply(null, X) + Math.min.apply(null, X)) / 2, cy = (Math.max.apply(null, Y) + Math.min.apply(null, Y)) / 2;
        ox = dw2 > W ? Math.min(Math.max(cx * dw2 - W / 2, 0), dw2 - W) : (dw2 - W) / 2;
        oy = dh2 > H ? Math.min(Math.max(cy * dh2 - H / 2, 0), dh2 - H) : (dh2 - H) / 2;
        dw = dw2; dh = dh2;
        if (!fondo) {
          fondo = document.createElement('img'); fondo.className = 'pz-fondo'; fondo.alt = ''; fondo.setAttribute('aria-hidden', 'true');
          fondo.src = img.currentSrc || img.src;
          fondo.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(16px) brightness(.85);transform:scale(1.08);z-index:0';
          z.insertBefore(fondo, img);
        }
        fondo.style.display = '';
        img.style.position = 'absolute'; img.style.left = (-ox) + 'px'; img.style.top = (-oy) + 'px';
        img.style.width = dw + 'px'; img.style.height = dh + 'px'; img.style.maxWidth = 'none'; img.style.maxHeight = 'none';
        img.style.objectFit = 'fill'; img.style.zIndex = '1';
        z.style.overflow = 'hidden';
      }
      z.querySelectorAll('.pto, .rot').forEach(function (b) {
        if (!b.dataset.x) { b.dataset.x = parseFloat(b.style.left); b.dataset.y = parseFloat(b.style.top); }
        var x = b.dataset.x / 100 * dw - ox, y = b.dataset.y / 100 * dh - oy;
        var fuera = x < -4 || x > W + 4 || y < -4 || y > H + 4; /* la foto recortada no muestra esa parte */
        if (b.classList.contains('pto')) b.style.display = fuera ? 'none' : '';
        var mx = 20, my = 20;
        if (b.classList.contains('rot')) { mx = b.offsetWidth / 2 + 6; my = b.offsetHeight * 1.6 + 6; }
        x = Math.min(Math.max(x, mx), W - mx); y = Math.min(Math.max(y, my), H - 20);
        b.style.left = x + 'px'; b.style.top = y + 'px';
      });
      /* Auditoría 21-dic (4.2): en una foto pequeña (celular) dos círculos pueden montarse; se separan lo justo (38 px) */
      var ps = Array.prototype.filter.call(z.querySelectorAll('.pto'), function (b) { return b.style.display !== 'none'; });
      for (var i = 1; i < ps.length; i++) for (var j = 0; j < i; j++) {
        var a1 = ps[j], a2 = ps[i], x1 = parseFloat(a1.style.left), y1 = parseFloat(a1.style.top), x2 = parseFloat(a2.style.left), y2 = parseFloat(a2.style.top);
        var dx = x2 - x1, dy = y2 - y1, dd = Math.sqrt(dx * dx + dy * dy);
        if (dd < 38) { if (dd < 0.5) { dx = 1; dy = 0; dd = 1; }
          var k = 38 / dd; a2.style.left = Math.min(Math.max(x1 + dx * k, 20), W - 20) + 'px'; a2.style.top = Math.min(Math.max(y1 + dy * k, 20), H - 20) + 'px';
          var r2 = a2.nextElementSibling; if (r2 && r2.classList.contains('rot')) { r2.style.left = a2.style.left; r2.style.top = a2.style.top; } }
      }
      /* Auditoría integral 2 (5.1): el título (.banda) y los círculos no se pisan. Con las páginas una debajo de
         otra, el título sube encima de la foto; en doble página, pasa a la esquina de la foto que esté libre. */
      var pg = z.parentElement, ban = pg && pg.querySelector(':scope > .banda');
      if (ban) {
        pg.classList.remove('banda-arriba'); ban.classList.remove('b-abajo', 'b-der', 'b-tope');
        var vivos = Array.prototype.filter.call(z.querySelectorAll('.pto'), function (b) { return b.style.display !== 'none'; });
        var otros = Array.prototype.filter.call(pg.children, function (e) { return e !== ban && e !== z && e.offsetWidth && getComputedStyle(e).position === 'absolute'; });
        var pisa = function () {
          var q = caja(ban);
          var toca = function (t, g) { return Math.min(q.right, t.right) - Math.max(q.left, t.left) > -g && Math.min(q.bottom, t.bottom) - Math.max(q.top, t.top) > -g; };
          return vivos.some(function (b) { return toca(caja(b), 6); }) || otros.some(function (e) { return toca(caja(e), 0); });
        };
        var q0 = caja(ban); /* lo que ya tocaba al título por diseño no cuenta */
        otros = otros.filter(function (e) { var t = caja(e); return !(Math.min(q0.right, t.right) - Math.max(q0.left, t.left) > 0 && Math.min(q0.bottom, t.bottom) - Math.max(q0.top, t.top) > 0); });
        if (pisa()) {
          var col = getComputedStyle(pg.parentElement).flexDirection.indexOf('column') === 0;
          if (col) pg.classList.add('banda-arriba');
          else {
            /* 22-dic: si ninguna esquina queda libre, el título se pega al borde de arriba (b-tope: 26 px más arriba) */
            var ok = [['b-abajo'], ['b-der'], ['b-abajo', 'b-der'], ['b-tope'], ['b-tope', 'b-der']].some(function (cs) {
              ban.classList.remove('b-abajo', 'b-der', 'b-tope'); cs.forEach(function (c) { ban.classList.add(c); }); return !pisa();
            });
            if (!ok) ban.classList.remove('b-abajo', 'b-der', 'b-tope');
          }
        }
      }
    });
  }
  /* 20-dic: aprieta el espacio (no la letra) de la página que no cabe */
  /* Safari no calcula el ancho de una página que toma su ancho de la foto
     (.pz con alto 100 % y aspect-ratio): la página quedaba en 0 y la foto
     desaparecía. Se fija el tamaño de la foto en px y, si la otra página
     no cabe a lo ancho, la foto se angosta (nunca se achica la letra). */
  function fijarFotos(d) {
    d.querySelectorAll('.pz').forEach(function (z) {
      const r = parseFloat(getComputedStyle(z).getPropertyValue('--r')) || 1.5;
      /* max-width también se limpia: si no, el «none» que deja el angostado de abajo se quedaba para siempre y, al
         volver a una ventana ancha, la foto salía más ancha que su página, con círculos fuera de la vista. */
      z.style.width = ''; z.style.height = ''; z.style.maxWidth = '';
      const fila = getComputedStyle(d).flexDirection.indexOf('row') === 0;
      if (fila) {
        const pag = z.closest('.pag');
        /* Arley, 22-dic-2026 (clase con un estudiante en Safari de Mac): la página de la foto le quedó en 0 de ancho
           y no vio foto, título ni círculos. Si Safari tampoco da el alto de la foto, se toma el de su página (o el
           de la doble), y si aun con el ancho en px la foto sigue en 0, se fija en px sin depender de porcentajes. */
        let h = z.offsetHeight;
        if (!h && pag) { const cp = getComputedStyle(pag); h = pag.clientHeight - (parseFloat(cp.paddingTop) || 0) - (parseFloat(cp.paddingBottom) || 0); }
        if (!(h > 0)) h = d.clientHeight;
        if (!(h > 0)) return;
        z.style.width = Math.round(h * r) + 'px';
        if (z.offsetWidth < 2 || z.offsetHeight < 2) {
          z.style.maxWidth = 'none'; z.style.height = Math.round(h) + 'px';
          z.style.width = Math.round(Math.min(h * r, d.clientWidth * 0.58)) + 'px';
        }
        const otras = Array.prototype.filter.call(d.querySelectorAll('.pag'), function (q) { return q !== pag; });
        const ancho = d.clientWidth;
        let w = z.offsetWidth, n = 0;
        while (n++ < 30 && w > ancho * 0.36 && otras.some(function (q) { return q.scrollWidth > q.clientWidth + 1; })) {
          w = Math.round(w - ancho * 0.02); z.style.width = w + 'px'; z.style.maxWidth = 'none';
        }
      } else {
        let w = z.offsetWidth;
        if (!w) { const pag = z.closest('.pag') || d, cp = getComputedStyle(pag); w = pag.clientWidth - (parseFloat(cp.paddingLeft) || 0) - (parseFloat(cp.paddingRight) || 0); if (w > 0) { z.style.maxWidth = 'none'; z.style.width = Math.round(w) + 'px'; } }
        if (w > 0) z.style.height = Math.round(w / r) + 'px';
      }
    });
  }
  function apretar() {
    const d = DOB[estado.p]; if (!d) return;
    fijarFotos(d);
    d.querySelectorAll('.pag').forEach(function (p) {
      p.classList.remove('ap1', 'ap2');
      /* 5.3: con las páginas una debajo de otra, el número de página tiene su margen y no pisa la actividad */
      p.style.paddingBottom = '';
      if (getComputedStyle(d).flexDirection.indexOf('column') === 0 && p.querySelector(':scope > .folio')) {
        const pb = parseFloat(getComputedStyle(p).paddingBottom) || 0;
        if (pb > 0 && pb < 40) p.style.paddingBottom = '40px';
      }
      p.style.gap = ''; p.style.justifyContent = ''; desrepartir(p);
      /* 31-dic: en «Palabras nuevas», si una frase se monta sobre la opción, se ajustan los botones y, si aún no cabe, baja de renglón */
      p.querySelectorAll('.dosc .sn').forEach(function (c) {
        const F = Array.from(c.querySelectorAll(':scope>span')), sobra = function (s) { return s.scrollWidth > s.clientWidth + 6; };
        c.classList.remove('justa'); F.forEach(function (s) { s.classList.remove('baja'); });
        if (F.some(sobra)) c.classList.add('justa');
        F.filter(sobra).forEach(function (s) { s.classList.add('baja'); });
      });
      if (p.scrollHeight > p.clientHeight + 1) p.classList.add('ap1');
      if (p.scrollHeight > p.clientHeight + 1) p.classList.add('ap2');
      repartir(p);
      despejarFolio(p);
    });
  }
  /* 31-dic: en una página muy llena el número de página caía encima de la última fila, del globo o del guion:
     si algo lo pisa, no se muestra. El contenido no se mueve. */
  function despejarFolio(p) {
    const f = p.querySelector(':scope > .folio'); if (!f) return;
    f.style.visibility = '';
    const g = Dc.createRange(); g.selectNodeContents(f);
    const e = W.LA_ESC && W.LA_ESC.s || 1, r = g.getBoundingClientRect(); if (!r.width) return;
    const pisa = function (b, punta) { return b.width > 0 && b.right > r.left - 2 * e && b.left < r.right + 2 * e && b.bottom + punta * e > r.top + 2 * e && b.top < r.bottom - 2 * e; };
    const cajas = p.querySelectorAll('.op,.hueco,.comp,.guion,.globo,.marcador>div,textarea,.tile,.amarillo,.carta,.tarj,button');
    let choca = Array.prototype.some.call(cajas, function (c) { return c.offsetParent && pisa(c.getBoundingClientRect(), c.classList.contains('globo') ? 12 : 0); });
    if (!choca) {
      const w = Dc.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n;
      while (!choca && (n = w.nextNode())) {
        if (!n.nodeValue.trim() || f.contains(n) || !n.parentElement.offsetParent) continue;
        g.selectNodeContents(n);
        choca = Array.prototype.some.call(g.getClientRects(), function (c) { return pisa(c, 0); });
      }
    }
    if (choca) f.style.visibility = 'hidden';
  }
  /* 31-dic: «Escucha», «Lectura» o «Juego» en blanco sobre una foto clara no se leía. El rótulo que va sobre la foto lleva
     la pastilla blanca con letra azul que ya usan las salas de los escape rooms. */
  Dc.querySelectorAll('.pag>.seccion').forEach(function (s) {
    if (getComputedStyle(s).textShadow !== 'none') s.classList.add('sobre-foto');
  });
  /* 21-dic (Arley: «algunos tableros dejan espacios en blanco hacia abajo»): si a una página le
     sobra alto, ese espacio se reparte entre sus bloques (más aire entre ejercicios) en vez de
     quedar todo abajo. No cambia letra, tamaños ni orden; solo en el computador (páginas lado a lado). */
  function repartir(p) {
    if (p.classList.contains('ap1')) return;
    const cs = getComputedStyle(p);
    if (cs.display !== 'flex' || cs.flexDirection.indexOf('column') !== 0) return;
    if (/center|end|between|around|evenly/.test(cs.justifyContent)) return;
    const d = p.closest('.doble'); if (!d || getComputedStyle(d).flexDirection.indexOf('row') !== 0) return;
    const hijos = Array.prototype.filter.call(p.children, function (c) {
      const s = getComputedStyle(c);
      return s.display !== 'none' && s.position !== 'absolute' && s.position !== 'fixed' && caja(c).height > 0;
    });
    if (!hijos.length) return;
    const fondo = caja(p).bottom - parseFloat(cs.paddingBottom);
    const libre = function () { let u = 0; hijos.forEach(function (c) { u = Math.max(u, caja(c).bottom); }); return fondo - u; };
    let L = libre(); if (L < 30) return;
    /* 1) el cuadro de escritura crece */
    const ta = p.querySelector('textarea');
    if (ta && ta.offsetHeight) { ta.setAttribute('data-rep', ta.style.rowGap + '|' + ta.style.height); ta.style.height = Math.round(ta.offsetHeight + Math.min(L * 0.7, 160)) + 'px'; L = libre(); }
    /* 2) más aire entre las filas de las listas (opciones, frases, verdadero o falso) */
    if (L >= 30) {
      const listas = Array.prototype.filter.call(p.querySelectorAll('div,ul,ol'), function (e) {
        const s = getComputedStyle(e); if (e.closest('.pz,.foto')) return false;
        const col = (s.display === 'grid' && s.gridTemplateRows.split(' ').length >= 3) || (s.display === 'flex' && s.flexDirection.indexOf('column') === 0 && e.children.length >= 3);
        return col && e.offsetHeight > 0;
      });
      let filas = 0; listas.forEach(function (e) { filas += getComputedStyle(e).display === 'grid' ? getComputedStyle(e).gridTemplateRows.split(' ').length - 1 : e.children.length - 1; });
      if (filas > 0) {
        const ex = Math.min(L * 0.5 / filas, 8);
        if (ex >= 1) listas.forEach(function (e) { if (!e.hasAttribute('data-rep')) e.setAttribute('data-rep', e.style.rowGap + '|' + e.style.height); e.style.rowGap = Math.round((parseFloat(getComputedStyle(e).rowGap) || 0) + ex) + 'px'; });
        L = libre();
      }
    }
    /* 3) lo que sobra, entre los bloques */
    if (L >= 30) {
      if (hijos.length === 1) p.style.justifyContent = 'center';
      else p.style.gap = Math.round((parseFloat(cs.rowGap) || 0) + Math.min(L * 0.7 / (hijos.length - 1), 28)) + 'px ' + cs.columnGap;
    }
    if (p.scrollHeight > p.clientHeight + 1) { p.style.gap = ''; p.style.justifyContent = ''; desrepartir(p); }
  }
  function desrepartir(p) {
    p.querySelectorAll('[data-rep]').forEach(function (e) { const o = e.getAttribute('data-rep').split('|'); e.style.rowGap = o[0]; e.style.height = o[1] || ''; e.removeAttribute('data-rep'); });
  }

  Dc.addEventListener('libro:pintado', function () { requestAnimationFrame(apretar); });
  /* Arley, 22-dic-2026 (a2-en-el-medico, lectura, ventana de 1280×670): el globo de «Habla» (.habla5, arriba a la
     derecha de la foto) quedaba montado sobre el título de la lectura (.titulo-lec, al 22 % del alto) cuando la
     página es baja. Si se pisan: 1) la etiqueta y el globo pasan a una sola fila; 2) si aún se pisan, el título
     baja lo justo, sin tocar el recuadro del texto. Con las páginas apiladas no hace nada. */
  function despejarLectura() {
    const d = DOB[estado.p]; if (!d) return;
    d.querySelectorAll('.titulo-lec').forEach(function (t) {
      const pg = t.parentElement; if (!pg) return;
      const h = pg.querySelector(':scope > .habla5'), tx = pg.querySelector(':scope > .texto-lec');
      if (h) h.classList.remove('h5-fila');
      t.style.top = '';
      if (getComputedStyle(t).position !== 'absolute') return;
      const p0 = caja(pg);
      const tope = function () { return (tx ? caja(tx).top - 6 : p0.bottom) - p0.top; };
      let suelo;
      if (h && getComputedStyle(h).position === 'absolute') {
        const AIRE = 16;   /* la punta del globo (12 px) y un respiro */
        const pisa = function () {
          const a = caja(h), q = caja(t);
          return Math.min(a.right, q.right) - Math.max(a.left, q.left) > 0 && a.bottom + AIRE > q.top && a.top < q.bottom;
        };
        suelo = function () { return Math.ceil(caja(h).bottom + AIRE - p0.top) - 4; };
        if (pisa()) {
          h.classList.add('h5-fila');
          if (pisa() && suelo() + 4 + t.offsetHeight <= tope()) t.style.top = (suelo() + 4) + 'px';
        }
      } else {
        /* 22-dic: sin globo, el título puede subir hasta quedar debajo del rótulo «Lectura» */
        const rot = pg.querySelector(':scope > .seccion'), fijo = rot && getComputedStyle(rot).position === 'absolute';
        suelo = function () { return fijo ? Math.ceil(caja(rot).bottom - p0.top) + 6 : 0; };
      }
      /* el título toca el recuadro del texto (página baja, o título en dos líneas): sube lo justo, sin llegar al globo ni al rótulo */
      const sobra = caja(t).bottom - p0.top - tope();
      if (sobra > 0) { const top = Math.floor(caja(t).top - p0.top - sobra); if (top >= suelo()) t.style.top = top + 'px'; }
    });
  }
  Dc.addEventListener('libro:pintado', function () { requestAnimationFrame(function () { requestAnimationFrame(despejarLectura); }); });
  W.addEventListener('resize', function () { requestAnimationFrame(despejarLectura); });
  W.addEventListener('load', despejarLectura);
  /* 22-dic: la hoja puede cambiar de ancho después de pintarse (dos columnas, tablet) y el título pasa a dos líneas:
     se vuelve a medir cuando cambia el tamaño del título o del recuadro. Mover el título no cambia su tamaño: no hay bucle. */
  if (W.ResizeObserver) {
    const roLec = new ResizeObserver(function () { requestAnimationFrame(despejarLectura); });
    Dc.querySelectorAll('.titulo-lec, .titulo-lec ~ .texto-lec').forEach(function (e) { roLec.observe(e); });
  }
  W.addEventListener('resize', apretar);
  W.addEventListener('load', apretar);
  /* Auditoría 21-dic (4.5): nombres accesibles y aviso en texto para lectores de pantalla.
     Nada se ve ni se mueve: el aviso va en una región oculta (aria-live). */
  const VOZ = {
    es: { pal: 'Ver la palabra', bien: 'Correcto', mal: 'Incorrecto', de: 'de', ok: 'correctas', esc: 'Escribe aquí' },
    en: { pal: 'Show word', bien: 'Correct', mal: 'Incorrect', de: 'of', ok: 'correct', esc: 'Write here' },
    pt: { pal: 'Ver a palavra', bien: 'Correto', mal: 'Incorreto', de: 'de', ok: 'corretas', esc: 'Escreva aqui' } };
  const voz = () => VOZ[estado.l] || VOZ.es;
  const aviso = document.createElement('div');
  aviso.setAttribute('aria-live', 'polite'); aviso.setAttribute('role', 'status');
  aviso.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;left:0;top:0';
  document.body.appendChild(aviso);
  function anunciar(ok, n) {
    const v = voz(); aviso.textContent = '';
    setTimeout(function () { aviso.textContent = n ? ok + ' ' + v.de + ' ' + n + ' ' + v.ok : (ok ? v.bien : v.mal); }, 30);
  }
  /* 5.4: el resultado también en texto para lectores de pantalla (a la vista sigue siendo solo el color) */
  function marcarVoz(raiz) {
    const v = voz();
    (raiz || Dc).querySelectorAll('.op, input.hueco').forEach(function (e) {
      const r = e.classList.contains('ok') ? v.bien : e.classList.contains('mal') ? v.mal : '';
      if (e.matches('input')) { if (r) e.setAttribute('aria-invalid', e.classList.contains('mal') ? 'true' : 'false'); else e.removeAttribute('aria-invalid'); }
      if (r) e.setAttribute('aria-description', r); else e.removeAttribute('aria-description');
    });
  }
  function nombrar() {
    const v = voz(), txt = e => (e ? e.textContent : '').replace(/\s+/g, ' ').trim();
    Dc.querySelectorAll('.pto').forEach(function (b) { b.setAttribute('aria-label', v.pal + ' ' + txt(b)); });
    /* Clases en vivo 3.4: cada campo con su propio nombre (el rótulo que tiene al lado o la frase en que va);
       la consigna del ejercicio queda como descripción (aria-describedby). */
    let nid = 0;
    DOB.forEach(function (d) {
      const vistos = {};
      const campos = Array.prototype.slice.call(d.querySelectorAll('input.hueco, textarea'));
      campos.forEach(function (c) {
        const ej = c.closest('.ej'), et = ej && ej.querySelector('.ej-t');
        if (et) { if (!et.id) et.id = 'ejt' + (++nid); c.setAttribute('aria-describedby', et.id); }
        let nom = '';
        const prev = c.previousElementSibling;
        if (prev && !prev.querySelector('input, textarea') && !prev.matches('input, textarea, br, .ej-t') && txt(prev).length < 80) nom = txt(prev);
        if (!nom && c.matches('input')) {
          const f = c.closest('.frase, li, p, td, label') || c.parentElement;
          if (f && f !== ej && !f.classList.contains('ej')) {
            const k = f.cloneNode(true), hs = k.querySelectorAll('input, textarea');
            const pos = Array.prototype.indexOf.call(f.querySelectorAll('input, textarea'), c);
            hs.forEach(function (x, n) { x.replaceWith(n === pos ? ' ___ ' : ' … '); });
            nom = txt(k);
            const h = nom.indexOf('___'); if (nom.length > 160 && h > 70) nom = '…' + nom.slice(h - 70, h + 80) + '…';
          }
        }
        const con = et ? txt(et).replace(/^\d+\s*/, '').replace(/[.\s]+$/, '') : '';
        if (/^[\d\s.)(:ºª-]*$/.test(nom) || nom.replace(/[\s_….]/g, '').length < 3) nom = nom && con ? con + ': ' + nom.replace(/[\s.]+$/, '') : '';
        else if (nom.replace(/___|…/g, '').replace(/^[\d.)\s]+/, '').trim().length < 4 && con) nom = con + ': ' + nom;
        if (!nom) nom = (et ? txt(et).replace(/^\d+\s*/, '').replace(/[.\s]+$/, '') : '') || c.getAttribute('placeholder') || v.esc;
        vistos[nom] = (vistos[nom] || 0) + 1;
        c.setAttribute('aria-label', nom.slice(0, 200));
        c.dataset.nom = nom;
      });
      campos.forEach(function (c) {
        if (vistos[c.dataset.nom] > 1) {
          const igual = campos.filter(function (x) { return x.dataset.nom === c.dataset.nom; });
          c.setAttribute('aria-label', c.dataset.nom.slice(0, 190) + ' (' + (igual.indexOf(c) + 1) + ' ' + v.de + ' ' + igual.length + ')');
        }
      });
    });
  }
  Dc.addEventListener('libro:pintado', function () { requestAnimationFrame(function () { nombrar(); marcarVoz(); }); });
  Dc.addEventListener('libro:pintado', function () { requestAnimationFrame(colocarPuntos); });
  W.addEventListener('resize', colocarPuntos);
  W.addEventListener('load', colocarPuntos);
  /* La foto puede cambiar de tamaño sin que cambie la ventana (la hoja de estilos llega después del primer
     pintado, p. ej. recién publicada y sin caché): los círculos quedaban colocados para el tamaño viejo, fuera de
     su sitio, hasta redimensionar (visto el 22-dic-2026). Se recolocan cuando cambia la caja de la foto. */
  if (W.ResizeObserver) {
    let tPz = 0;
    const roPz = new ResizeObserver(function () { cancelAnimationFrame(tPz); tPz = requestAnimationFrame(colocarPuntos); });
    const miraPz = function () { Dc.querySelectorAll('.pz').forEach(function (z) { if (!z._roPz) { z._roPz = true; roPz.observe(z); } }); };
    Dc.addEventListener('libro:pintado', miraPz); miraPz();
  }
  /* Auditoría del 1-ene-2027 (DEV-05): los círculos salían antes que la foto, sobre un hueco vacío. Esperan a que la foto
     esté (el hueco late suave), sin cambiar de sitio nada. Si la foto falla se vuelve a pedir una vez; si tampoco llega, los
     círculos salen igual para no frenar la clase (queda el texto alternativo de la foto). */
  const esperaFoto = function () {
    Dc.querySelectorAll('.pz').forEach(function (z) {
      const img = z.querySelector('img:not(.pz-fondo)');
      if (!img || img._espera || (img.complete && img.naturalWidth)) return;
      img._espera = true;
      const fin = function () { clearTimeout(tope); z.classList.remove('pz--espera'); colocarPuntos(); };
      const tope = setTimeout(fin, 15000);
      z.classList.add('pz--espera');
      img.addEventListener('load', fin, { once: true });
      img.addEventListener('error', function () {
        if (img._otra) { fin(); return; }
        img._otra = true;
        setTimeout(function () { const s = img.getAttribute('src'); img.src = s + (s.includes('?') ? '&' : '?') + 'otra=1'; }, 1500);
      });
    });
  };
  Dc.addEventListener('libro:pintado', esperaFoto); esperaFoto();
  /* Clases en vivo 7.1–7.2 (tablet y celular, páginas una debajo de otra) */
  function franja() {
    const h = document.documentElement;
    const vis = e => { if (!e) return false; const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && c.position === 'fixed'; };
    h.classList.toggle('con-franja', vis(bA) || vis(bS));
    const ch = document.getElementById('vivoChip');
    h.style.setProperty('--reserva', (vis(ch) && ch.offsetHeight ? ch.offsetHeight + 24 : 16) + 'px');
  }
  let pVista = -1;
  Dc.addEventListener('libro:pintado', function (e) {
    requestAnimationFrame(franja);
    const p = e.detail ? e.detail.p : estado.p;
    if (p !== pVista) { /* página nueva (también la que pasa el profe): se empieza arriba */
      if (pVista !== -1 && document.documentElement.scrollHeight > W.innerHeight + 2) W.scrollTo(0, 0);
      pVista = p;
    }
  });
  W.addEventListener('resize', franja);
  W.setInterval(function () { if (ESC.w <= 1100) franja(); }, 1500);
  /* el teclado no tapa el campo: al enfocar, si queda bajo el teclado o la franja, se centra */
  mesa.addEventListener('focusin', function (e) {
    const c = e.target; if (!c.matches || !c.matches('input, textarea') || ESC.w > 1100) return;
    setTimeout(function () {
      const alto = W.visualViewport ? W.visualViewport.height : W.innerHeight;
      const r = c.getBoundingClientRect();
      if (r.bottom > alto - 90 || r.top < 50) c.scrollIntoView({ block: 'center' });
    }, 350);
  });
  pintar();
  conectar();
  W.LIBRO_MOTOR = { ir, ponLengua, estado: () => estado, rol: () => VIVO.rol,
    vivo: { VIVO, TAB, DOB, clave, enviar, ruta, diag: () => ({ sid: VIVO.sid, colaE, ackE, ackProfe, visto, ACK, PEND, colaP: colaP.length }) } }; /* para módulos como el juego de Lino (lino-libro.js) */
})();
