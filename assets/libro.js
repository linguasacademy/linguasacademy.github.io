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

  /* ---------------- lengua ---------------- */
  const guardaEs = r => {
    $$('.t', r).forEach(e => { if (!('es' in e.dataset)) e.dataset.es = e.innerHTML; });
    $$('[data-alt-en]', r).forEach(e => { if (!e.dataset.altEs) e.dataset.altEs = e.getAttribute('alt') || ''; });
  };
  function lengua(r) {
    const l = estado.l;
    $$('.t', r).forEach(e => { const v = e.dataset[l] || e.dataset.es; if (e.innerHTML !== v) e.innerHTML = v; });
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

  function pintar() {
    if (!(estado.p >= 0 && estado.p < DOB.length)) estado.p = 0;
    DOB.forEach((d, k) => d.classList.toggle('activa', k === estado.p));
    const c = $('#cuenta'); if (c) c.textContent = (estado.p + 1) + ' / ' + DOB.length;
    const a = $('#ant'), s = $('#sig');
    if (a) a.disabled = estado.p === 0;
    if (s) s.disabled = estado.p === DOB.length - 1;
    Dc.documentElement.lang = estado.l === 'pt' ? 'pt-BR' : estado.l;
    $$('#lenguas button').forEach(b => b.classList.toggle('on', b.dataset.l === estado.l));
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
  function reiniciar() {
    if (VIVO.rol === 'alumno') return;
    const i = estado.p;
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
      let ok = false; try { const re = new RegExp(li.dataset.re); ok = re.test(t) || re.test(ta.value.toLowerCase()); } catch (e) {}
      li.classList.toggle('si', ok);
    });
  }
  function accion(b) {
    if (b.matches('.op')) {
      const g = b.dataset.g, raiz = b.closest('.doble') || Dc;
      $$('.op', raiz).filter(x => x.dataset.g === g).forEach(x => x.classList.remove('ok', 'mal'));
      b.classList.add(b.hasAttribute('data-ok') ? 'ok' : 'mal');
      anunciar(b.classList.contains('ok') ? 1 : 0);
    } else if (b.matches('.comp')) {
      $$('.hueco', b.closest('.ej') || b.parentElement).forEach(h => {
        const v = norm(h.value); h.classList.remove('ok', 'mal'); if (!v) return;
        h.classList.add(String(h.dataset.a || '').split('|').some(a => norm(a) === v) ? 'ok' : 'mal');
      });
      const hs = $$('.hueco', b.closest('.ej') || b.parentElement).filter(h => h.value.trim());
      if (hs.length) anunciar(hs.filter(h => h.classList.contains('ok')).length, hs.length);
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
  $$('#lenguas button').forEach(b => b.addEventListener('click', () => ponLengua(b.dataset.l)));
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
  function ruta(el, root) { const a = []; while (el && el !== root) { const p = el.parentElement; if (!p) return null; a.unshift([...p.children].indexOf(el)); el = p; } return el === root ? a.join('.') : null; }
  function nodoDe(r, root) { let el = root; for (const i of String(r).split('.').filter(x => x !== '')) el = el && el.children[+i]; return el || null; }
  function aplicar(f, p, eco) {
    const i = +f.slice(1, f.indexOf('|')), root = DOB[i]; if (!root) return;
    if (p === 'X') { cerrarVent(); return; }
    if (p.startsWith('I:')) {
      const k = p.indexOf('\u0001'), el = nodoDe(p.slice(2, k), root);
      if (el && 'value' in el) { el.value = p.slice(k + 1); el.dispatchEvent(new Event('input', { bubbles: true })); }
      return;
    }
    const el = nodoDe(p.slice(2), root); if (!el) return;
    if (eco) { el.classList.add('eco'); setTimeout(() => el.classList.remove('eco'), 900); }
    el.click();
  }
  const _logT = {};
  const escribeLog = f => { delete _logT[f]; const T = TAB[f]; if (T && db) db.doc(docLog(f)).set({ acts: T.log.slice(-800) }).catch(() => {}); };
  function guardaLog(f) {
    if (!db) return; clearTimeout(_logT[f]);
    _logT[f] = setTimeout(() => escribeLog(f), 300);
  }
  /* Auditoría integral (8.4): si el profe recarga o cierra justo después de una respuesta, el registro
     pendiente se escribe ya, en vez de perderse con la espera de 300 ms */
  W.addEventListener('pagehide', () => { for (const f in _logT) { clearTimeout(_logT[f]); escribeLog(f); } });
  function enviar(f, p) {
    const T = TAB[f]; if (!T) return;
    if (VIVO.rol === 'profe') { const e = { g: ++T.g, p, o: 'P' }; T.log.push(e); colaP.push(Object.assign({ k: f }, e)); colaP = colaP.slice(-20); presencia(); guardaLog(f); }
    else if (VIVO.rol === 'alumno') { colaE.push({ s: ++miSeq, k: f, p }); colaE = colaE.slice(-20); presencia(); }
  }
  function presencia() {
    const r = VIVO.room; if (!r) return;
    const d = VIVO.rol === 'profe' ? { rol: 'P', cola: colaP } : { rol: 'E', sid: VIVO.sid, k: clave().f, cola: colaE };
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
    try { const s = await db.doc(docLog(f)).get(); if (s.exists) acts = (s.data() || {}).acts || []; } catch (e) {}
    if (TAB[f] !== T) return;
    for (const a of acts) { aplicar(f, a.p, false); T.g = a.g; }
    T.log = acts.slice(); T.listo = true;
    VIVO.rol === 'profe' ? leerAlumnos() : leerProfe();
  }
  function leerAlumnos() {
    const r = VIVO.room; if (!r) return; let n = 0, cambio = false; const act = clave().f;
    const Tact = TAB[act];
    for (const p of r.peers()) {
      const pr = p.presence || {}; if (p.isMe || pr.rol !== 'E') continue; n++;
      const cola = Array.isArray(pr.cola) ? pr.cola : [], sid = String(pr.sid || p.peer);
      if (!(sid in visto)) {
        /* Auditoría integral (8.4): al conocer a un estudiante (o al volver tras recargar), lo que ya está en el
           registro de la página no se repite y lo que quedó fuera de él (p. ej. una respuesta justo antes de que
           el profe recargara) se aplica. Registros viejos sin «s»: como antes, se toma lo de su cola por visto. */
        if (!Tact || !Tact.listo) continue;
        const suyos = Tact.log.filter(x => x.o === sid);
        visto[sid] = suyos.some(x => !(+x.s > 0))
          ? cola.reduce((m, e) => Math.max(m, +e.s || 0), 0)
          : suyos.reduce((m, x) => Math.max(m, +x.s), 0);
      }
      for (const e of cola) {
        if (!(+e.s > visto[sid])) continue; visto[sid] = +e.s;
        const T = TAB[e.k]; if (!T || !T.listo || e.k !== act || typeof e.p !== 'string') continue;
        aplicar(e.k, e.p, true); const x = { g: ++T.g, p: e.p, o: sid, s: +e.s }; T.log.push(x); colaP.push(Object.assign({ k: e.k }, x)); cambio = true; guardaLog(e.k);
      }
    }
    if (cambio) { colaP = colaP.slice(-20); presencia(); }
    pintaVivo(n);
  }
  let _resync = null;
  function leerProfe() {
    const r = VIVO.room; if (!r) return;
    const pf = r.peers().find(p => !p.isMe && p.presence && p.presence.rol === 'P'); pintaVivo(pf ? 1 : 0); if (!pf) return;
    const cola = Array.isArray(pf.presence.cola) ? pf.presence.cola : [];
    for (const e of cola) {
      const T = TAB[e.k]; if (!T || !T.listo || !(+e.g > T.g) || typeof e.p !== 'string') continue;
      if (+e.g > T.g + 1) {
        if (!_resync) _resync = setTimeout(() => { _resync = null; const c = clave(); if (c.f === e.k) { delete TAB[e.k]; rehacer(c.i); asegurar(); } }, 700);
        continue;
      }
      T.g = +e.g; if (e.o !== VIVO.sid) aplicar(e.k, e.p, false);
    }
  }
  function pintaVivo(n) {
    const v = $('#vivo'); if (!v) return;
    if (n === undefined && VIVO.room) n = VIVO.room.peers().filter(p => !p.isMe && p.presence && p.presence.rol === (VIVO.rol === 'profe' ? 'E' : 'P')).length;
    if (VIVO.rol === 'solo' || !VIVO.room) { v.hidden = true; return; }
    v.hidden = false; v.className = n ? 'on' : 'off';
    v.textContent = VIVO.rol === 'profe' ? (n ? '● Estudiante en línea' : '○ Sin estudiante') : (n ? '● El profe conduce' : '○ Esperando al profe');
  }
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
    const { i, f } = clave(), T = TAB[f], nodo = DOB[i]; if (!nodo.contains(t) || !T || !T.listo) return;
    const r = ruta(t, nodo); if (r == null) return; enviar(f, 'I:' + r + '\u0001' + t.value);
  }, true);

  async function conectar() {
    const usar = async n => { try { return W.claude && W.claude.use ? await W.claude.use(n) : null; } catch (e) { return null; } };
    const user = await usar('user');
    if (user) { let ed = false; try { ed = await user.canEdit(); } catch (e) {} VIVO.rol = ed ? 'profe' : 'alumno'; }
    db = await usar('db');
    if (!db) { VIVO.rol = 'solo'; Dc.body.classList.remove('alumno'); return; }
    Dc.body.classList.toggle('alumno', VIVO.rol === 'alumno');
    let primera = true;
    db.doc('sesion/estado').onSnapshot(s => {
      if (!s.exists) { if (primera && VIVO.rol === 'profe') guardar(); primera = false; return; }
      primera = false; if (s.metadata.hasPendingWrites) return; const d = s.data();
      if (!d || !(d.actualizado > estado.actualizado)) return;
      const antes = estado; aplicando = true;
      estado = Object.assign(nuevoEstado(), JSON.parse(JSON.stringify(d)));
      if (estado.ep !== antes.ep) { for (const k in TAB) delete TAB[k]; DOB.forEach((_, i) => rehacer(i)); }
      else DOB.forEach((_, i) => { if ((estado.rein[i] || 0) !== ((antes.rein || {})[i] || 0)) { rehacer(i); for (const k in TAB) if (k.startsWith('p' + i + '|')) delete TAB[k]; } });
      if (VIVO.rol === 'alumno' && estado.p !== antes.p) cerrarVent();
      pintar(); if (VIVO.rol === 'alumno') presencia(); aplicando = false;
    }, () => {});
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
      var img = z.querySelector('img'); if (!img) return;
      var W = z.clientWidth, H = z.clientHeight; if (!W || !H) return;
      var r = parseFloat(getComputedStyle(z).getPropertyValue('--r')) || (img.naturalWidth / img.naturalHeight) || (W / H);
      var dw = Math.max(W, H * r), dh = dw / r;
      var op = getComputedStyle(img).objectPosition.split(' ');
      var px = (parseFloat(op[0]) || 50) / 100, py = (parseFloat(op[1] || op[0]) || 50) / 100;
      var ox = (dw - W) * px, oy = (dh - H) * py;
      /* Auditoría 21-dic (4.2): si el recorte deja fuera algún círculo, se corre el encuadre (solo lo necesario)
         para que todos queden a la vista; si no caben todos, se deja como estaba. */
      var xs = [], ys = [];
      z.querySelectorAll('.pto').forEach(function (b) {
        if (!b.dataset.x) { b.dataset.x = parseFloat(b.style.left); b.dataset.y = parseFloat(b.style.top); }
        xs.push(b.dataset.x / 100 * dw); ys.push(b.dataset.y / 100 * dh);
      });
      function encuadre(o, lo, hi, vis, tot) {
        if (!lo.length || tot - vis < 1) return o;
        var m = 18, cuenta = function (a) { return lo.filter(function (v) { return v >= a + m && v <= a + vis - m; }).length; };
        var mejor = o, n0 = cuenta(o), nb = n0;
        if (n0 === lo.length) return o;
        lo.map(function (v) { return v - m; }).concat(lo.map(function (v) { return v + m - vis; })).forEach(function (c) {
          var a = Math.min(Math.max(c, 0), tot - vis), n = cuenta(a);
          if (n > nb || (n === nb && n > n0 && Math.abs(a - o) < Math.abs(mejor - o))) { nb = n; mejor = a; }
        });
        return mejor;
      }
      var ox2 = encuadre(ox, xs, 0, W, dw), oy2 = encuadre(oy, ys, 0, H, dh);
      if (ox2 !== ox || oy2 !== oy) {
        ox = ox2; oy = oy2;
        img.style.objectPosition = (dw > W ? ox / (dw - W) * 100 : 50) + '% ' + (dh > H ? oy / (dh - H) * 100 : 50) + '%';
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
      z.style.width = ''; z.style.height = '';
      const fila = getComputedStyle(d).flexDirection.indexOf('row') === 0;
      if (fila) {
        const h = z.offsetHeight; if (!h) return;
        z.style.width = Math.round(h * r) + 'px';
        const pag = z.closest('.pag');
        const otras = Array.prototype.filter.call(d.querySelectorAll('.pag'), function (q) { return q !== pag; });
        const ancho = d.clientWidth;
        let w = z.offsetWidth, n = 0;
        while (n++ < 30 && w > ancho * 0.36 && otras.some(function (q) { return q.scrollWidth > q.clientWidth + 1; })) {
          w = Math.round(w - ancho * 0.02); z.style.width = w + 'px'; z.style.maxWidth = 'none';
        }
      } else {
        const w = z.offsetWidth; if (w) z.style.height = Math.round(w / r) + 'px';
      }
    });
  }
  function apretar() {
    const d = DOB[estado.p]; if (!d) return;
    fijarFotos(d);
    d.querySelectorAll('.pag').forEach(function (p) {
      p.classList.remove('ap1', 'ap2');
      p.style.gap = ''; p.style.justifyContent = ''; desrepartir(p);
      if (p.scrollHeight > p.clientHeight + 1) p.classList.add('ap1');
      if (p.scrollHeight > p.clientHeight + 1) p.classList.add('ap2');
      repartir(p);
    });
  }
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
      return s.display !== 'none' && s.position !== 'absolute' && s.position !== 'fixed' && c.getBoundingClientRect().height > 0;
    });
    if (!hijos.length) return;
    const fondo = p.getBoundingClientRect().bottom - parseFloat(cs.paddingBottom);
    const libre = function () { let u = 0; hijos.forEach(function (c) { u = Math.max(u, c.getBoundingClientRect().bottom); }); return fondo - u; };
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
  function nombrar() {
    const v = voz(), txt = e => (e ? e.textContent : '').replace(/\s+/g, ' ').trim();
    Dc.querySelectorAll('.pto').forEach(function (b) { b.setAttribute('aria-label', v.pal + ' ' + txt(b)); });
    Dc.querySelectorAll('input.hueco, textarea').forEach(function (c) {
      const ej = c.closest('.ej'), con = ej ? txt(ej.querySelector('.ej-t')).replace(/^\d+\s*/, '').replace(/[.\s]+$/, '') : '';
      let fr = '';
      if (c.matches('input')) {
        const f = c.closest('.frase, li, p, td, label') || c.parentElement;
        if (f && f !== ej) {
          const k = f.cloneNode(true);
          k.querySelectorAll('input, textarea').forEach(function (x) { x.replaceWith(' ___ '); });
          fr = txt(k);
        }
      }
      const nom = [con, fr].filter(Boolean).join(': ') || c.getAttribute('placeholder') || v.esc;
      c.setAttribute('aria-label', nom.slice(0, 240));
    });
  }
  Dc.addEventListener('libro:pintado', function () { requestAnimationFrame(nombrar); });
  Dc.addEventListener('libro:pintado', function () { requestAnimationFrame(colocarPuntos); });
  W.addEventListener('resize', colocarPuntos);
  W.addEventListener('load', colocarPuntos);
  pintar();
  conectar();
  W.LIBRO_MOTOR = { ir, ponLengua, estado: () => estado, rol: () => VIVO.rol,
    vivo: { VIVO, TAB, DOB, clave, enviar, ruta } }; /* para módulos como el juego de Lino (lino-libro.js) */
})();
