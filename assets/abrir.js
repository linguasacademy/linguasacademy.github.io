/* =====================================================================
   abrir.js · Lingua's Academy
   Abre un tablero protegido. El tablero está cifrado en t/<nombre>.bin y
   la clave vive en Firebase:
     claves/<nombre>        la leen los profesores aprobados
     salas/<sala>/clave     la escribe el profe al abrir la sala; la lee
                            quien entra con el enlace de esa sala
   Sin clave: el profe va a entrar.html; el estudiante ve un aviso.
   ===================================================================== */
(() => {
  'use strict';
  const VERSION_VIVO = '2026122120';   // súbela cada vez que cambie vivo.js
  const { CFG, SDK, carga, conTiempo, denegado, leer2 } = window.LA_FB;
  const NOMBRE = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  const q = new URLSearchParams(location.search);
  const SALA = (q.get('sala') || '').replace(/[^a-z0-9]/gi, '').slice(0, 24);
  const COMO_ALUMNO = q.get('como') === 'estudiante';
  const PROBAR = q.get('probar') === '1';

  const caja = document.getElementById('caja');
  /* Fluidez (22-dic-2026): cuando el propio tablero se vuelve a abrir (abrir o cerrar la sala), vivo.js deja
     aquí el texto de su pantalla de carga: se ve una sola pantalla seguida y no «Abriendo el tablero…» otra vez. */
  const LOGO_CARGA = (() => { const i = caja && caja.querySelector('img'); return i ? i.getAttribute('src') : ''; })();
  let TXT_CARGA = null;
  try { TXT_CARGA = sessionStorage.getItem('la-carga-txt'); sessionStorage.removeItem('la-carga-txt'); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
  if (TXT_CARGA && caja) { const p0 = caja.querySelector('p'); if (p0) p0.textContent = TXT_CARGA; }
  /* El motor del tablero se va pidiendo mientras llega la clave (antes se pedía, archivo por archivo, después de descifrar) */
  const precarga = (href, como) => { try { const l = document.createElement('link'); l.rel = 'preload'; l.as = como; l.href = href; document.head.appendChild(l); } catch (e) { /* el navegador no lo admite: no es imprescindible */ } };
  precarga('assets/tablero-ajustes.js?v=76', 'script');
  precarga('assets/avance.js?v=2', 'script');
  precarga('vivo.js?v=' + VERSION_VIVO, 'script');
  const decir = (html) => { caja.innerHTML = '<img src="assets/logo/nuevo/logo.svg" alt=""><p>' + html + '</p>'; };
  /* avisos para el estudiante: en español y, si su navegador está en inglés o portugués, también en su lengua */
  const LENGUA = ((navigator.language || 'es').slice(0, 2)).toLowerCase();
  const TRAD = {
    cerrada: { en: 'This room is closed. To join again, ask your teacher for a new link.', pt: 'Esta sala já fechou. Para entrar de novo, peça um link novo ao seu professor.' },
    noexiste: { en: 'This room does not exist or is already closed. Ask your teacher for a new link.', pt: 'Esta sala não existe ou já fechou. Peça um link novo ao seu professor.' },
    error: { en: 'The board could not open. Check your connection and try again.', pt: 'Não foi possível abrir o quadro. Verifique a conexão e tente de novo.' }
  };
  const bi = (es, k) => (TRAD[k] && TRAD[k][LENGUA]) ? es + '<br><small lang="' + LENGUA + '">' + TRAD[k][LENGUA] + '</small>' : es;

  const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - s.length % 4) % 4)), c => c.charCodeAt(0));

  /* El archivo cifrado se pide de una vez, mientras se consigue la clave */
  const binP = fetch('t/' + NOMBRE + '.bin').then(r => { if (!r.ok) throw new Error('sin-archivo'); return r.arrayBuffer(); });
  binP.catch(() => {});
  async function descifrar(clave) {
    const k = await crypto.subtle.importKey('raw', unb64u(clave), 'AES-GCM', false, ['decrypt']);
    const abre = async ab => { const buf = new Uint8Array(ab); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, k, buf.slice(12))); };
    try { return await abre(await binP); }
    catch (e) {
      /* Tras republicar con clave nueva, el navegador puede tener el .bin viejo en caché: se pide de nuevo sin caché y se reintenta una vez */
      const r = await fetch('t/' + NOMBRE + '.bin', { cache: 'reload' });
      if (!r.ok) throw e;
      return abre(await r.arrayBuffer());
    }
  }
  const CK = 'la-clave:' + NOMBRE;
  const CK_PROFE = 'la-clave-profe:' + NOMBRE;
  function pintar(html, clave, esProfe) {
    try { sessionStorage.setItem(CK, clave); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    window.LA_CLAVE = clave;
    window.LA_PROFE = !!esProfe;
    let cat = 'tableros.html';
    try {
      const g = sessionStorage.getItem('la-catalogo');
      if (g && /^tableros\.html(\?.*)?$/.test(g)) cat = g;
    } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    window.LA_CATALOGO = cat;

    const doc = new DOMParser().parseFromString(html, 'text/html');
    Array.from(document.documentElement.attributes).forEach(a => document.documentElement.removeAttribute(a.name));
    Array.from(doc.documentElement.attributes).forEach(a => document.documentElement.setAttribute(a.name, a.value));
    Array.from(document.body.attributes).forEach(a => document.body.removeAttribute(a.name));
    Array.from(doc.body.attributes).forEach(a => document.body.setAttribute(a.name, a.value));

    const scripts = [];
    const extraerScripts = (origen, destino) => {
      destino.replaceChildren();
      Array.from(origen.childNodes).forEach(nodo => {
        if (nodo.nodeType === 1 && nodo.tagName === 'SCRIPT') {
          scripts.push({ nodo, destino });
        } else {
          const copia = document.importNode(nodo, true);
          if (copia.nodeType === 1) {
            copia.querySelectorAll('script').forEach(s => {
              const marcador = document.createComment('script');
              s.parentNode.replaceChild(marcador, s);
              scripts.push({ nodo: s, destino: marcador.parentNode, antes: marcador });
            });
          }
          destino.appendChild(copia);
        }
      });
    };

    /* Auditoría de acceso (3.1): en una sala, el tablero estilo libro queda tapado por «Preparando tu clase…»
       hasta que libro.js tiene la página, la lengua y las respuestas de la clase (lo quita él; aquí, por si no
       llegara a cargar, a los 12 s). Así no se ve un instante la página 1. */
    /* Fluidez (22-dic-2026): lo mismo al continuar con un estudiante (?con=): antes se veía la página 1 y,
       al llegar su avance, saltaba a la página guardada. La pantalla de carga sigue hasta tener esa página. */
    const enSala = /[?&]sala=[0-9A-Za-z]/.test(location.search);
    const prepCon = !enSala && !!esProfe && !!q.get('con');
    const prep = (enSala || prepCon) && !!doc.querySelector('#mesa .doble');
    if (prep) document.documentElement.classList.add('lb-prep');
    extraerScripts(doc.head, document.head);
    extraerScripts(doc.body, document.body);
    if (prep && !document.getElementById('lbPrep')) {
      const st = document.createElement('style'); st.id = 'lbPrepCss';
      st.textContent = 'html.lb-prep #mesa,html.lb-prep #barra{visibility:hidden}' +
        '#lbPrep{position:fixed;inset:0;z-index:40;display:grid;place-items:center;align-content:center;gap:16px;background:#F2F7FC;color:#102A43;font:400 16px/1.5 Arial,Helvetica,sans-serif;text-align:center;padding:24px;box-sizing:border-box}' +
        '#lbPrep img{width:56px;height:56px;filter:drop-shadow(0 12px 5px rgba(16,42,67,.14))}#lbPrep p{margin:0}html:not(.lb-prep) #lbPrep{display:none}';
      document.head.appendChild(st);
      let nl = ''; try { nl = String((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase(); } catch (e) { /* el navegador no lo admite: no es imprescindible */ }
      const otra = nl.startsWith('pt') ? 'Preparando sua aula…' : nl.startsWith('en') ? 'Preparing your class…' : '';
      const d = document.createElement('div'); d.id = 'lbPrep'; d.setAttribute('role', 'status'); d.setAttribute('aria-live', 'polite');
      /* la misma imagen (misma dirección) que la pantalla «Abriendo el tablero…»: el paso de una a otra no se nota */
      d.innerHTML = '<img src="assets/logo/logo-carga.svg?v=2" alt=""><p></p>';
      if (LOGO_CARGA) d.querySelector('img').setAttribute('src', LOGO_CARGA);
      d.querySelector('p').textContent = TXT_CARGA || (enSala ? 'Preparando tu clase…' + (otra ? ' / ' + otra : '') : 'Abriendo el tablero…');
      document.body.appendChild(d);
      setTimeout(() => { if (!window.LIBRO_LISTO) { document.documentElement.classList.remove('lb-prep'); d.remove(); } }, 12000);
    }

    /* Colores y medidas del sitio: tokens.css va antes que el CSS del tablero (fase 6) */
    const tk = document.createElement('link');
    tk.setAttribute('rel', 'stylesheet');
    tk.setAttribute('href', 'assets/tokens.css?v=1');
    document.head.insertBefore(tk, document.head.firstChild);

    /* Sin créditos de fotos: las imágenes son de uso libre */
    const sc = document.createElement('script');
    sc.src = 'assets/sin-creditos.js?v=2';
    document.head.appendChild(sc);

    /* Tablero centrado y enlace de la tarea con código de entrega (28 nov. 2026) */
    const aj = document.createElement('script');
    /* banco de pruebas del motor: solo si este navegador lo pidió (sessionStorage la-motor-prueba) */
    let prueba = null; try { prueba = sessionStorage.getItem('la-motor-prueba'); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    aj.src = prueba ? 'assets/tablero-ajustes-prueba.js?v=' + Date.now() : 'assets/tablero-ajustes.js?v=76';
    document.head.appendChild(aj);

    if (esProfe) {
      const st = document.createElement('style');
      st.id = 'vivoStyle';
      st.textContent =
        '#vivoChip{position:fixed;left:12px;bottom:12px;z-index:19;display:flex;align-items:center;gap:6px;flex-wrap:wrap;' +
        'font:700 14px/1.2 system-ui,\'Segoe UI\',sans-serif;color:#fff;background:#12303Aee;border-radius:14px;padding:6px;box-shadow:0 6px 20px #0005;max-width:calc(100vw - 24px)}' +
        '#vivoChip:empty{display:none}' +
        '#vivoChip a{color:inherit;text-decoration:none;border-radius:10px;padding:8px 12px;background:#ffffff1f;white-space:nowrap}' +
        '#vivoChip a:hover{background:#ffffff33}' +
        '#vivoChip a:focus-visible{outline:3px solid #F4B51E;outline-offset:2px}' +
        'body.con-sala #lado{padding-bottom:72px}' +
        '@media print{#vivoChip{display:none}}';
      document.head.appendChild(st);
      const chip = document.createElement('div');
      chip.id = 'vivoChip';
      const volver = document.createElement('a');
      volver.className = 'volver';
      volver.setAttribute('href', cat);
      volver.title = 'Volver al catálogo de tableros';
      volver.textContent = '← Catálogo';
      chip.appendChild(volver);
      document.body.appendChild(chip);
      document.body.classList.add('con-sala');
      /* sin botón «Estudiante» (Arley, 20 dic. 2026). Pero «Continuar» desde Mi espacio (?con=<ficha>) sigue
         apuntando la clase en su historial y la barra dice con quién es o si el avance no se guarda. */
      if (q.get('con')) ventanaEstudiante(chip, true);
    }

    /* Los scripts se ejecutan EN ORDEN, esperando a que cargue cada uno con src antes de seguir.
       Un script en línea insertado a mano se ejecuta al instante, mientras que uno con src tarda en
       llegar: sin esta espera, el tablero arrancaba antes que vivo.js, no encontraba la sala y quedaba
       en modo local (el estudiante podía navegar y nada se veía en tiempo real). */
    (async () => {
      /* Avance del tablero a nombre del estudiante (avance.js): antes que el tablero, que lo pide al arrancar.
         Un tablero sin vivo.js recibe un window.claude mínimo; vivo.js lo reemplaza si el tablero lo trae. */
      if (esProfe) {
        await new Promise(ok => {
          const s = document.createElement('script');
          s.src = 'assets/avance.js?v=2';
          s.onload = ok; s.onerror = ok; setTimeout(ok, 15000);
          document.head.appendChild(s);
        });
        const traeVivo = scripts.some(x => /^(\.\/)?vivo\.js$/.test(x.nodo.getAttribute('src') || ''));
        if (window.LA_AVANCE && !window.claude && !traeVivo) {
          window.claude = { use: async n => n === 'db' ? window.LA_AVANCE.db() : n === 'user' ? { canEdit: async () => true } : null };
        }
      }
      for (const { nodo, destino, antes } of scripts) {
        const s = document.createElement('script');
        Array.from(nodo.attributes).forEach(a => s.setAttribute(a.name, a.value));
        /* vivo.js con versión, para que el navegador no use una copia vieja guardada */
        if (/^(\.\/)?vivo\.js$/.test(s.getAttribute('src') || '')) s.setAttribute('src', 'vivo.js?v=' + VERSION_VIVO);
        let listo = null;
        if (s.src) {
          s.async = false;
          listo = new Promise(ok => { s.onload = ok; s.onerror = ok; setTimeout(ok, 15000); });
        } else s.textContent = nodo.textContent;
        if (antes && antes.parentNode === destino) destino.replaceChild(s, antes);
        else destino.appendChild(s);
        if (listo) await listo;
      }
      /* un libro.js anterior (en la caché del navegador) no sabe quitar la pantalla de carga de ?con=: se quita aquí */
      if (prep && prepCon && !window.LIBRO_PREP_CON && !window.LIBRO_LISTO) {
        document.documentElement.classList.remove('lb-prep');
        const d0 = document.getElementById('lbPrep'); if (d0) d0.remove();
      }
    })();
  }

  /* ---------- Estudiante de la clase (8 dic. 2026) ----------
     El profe escribe con quién es la clase y queda en el historial (la ficha de Mi espacio):
     una clase hecha de hoy con este tablero en clases/<profe>/<id> y clasesDe/<est>/<profe>/<id>.
     Si el nombre no está en su lista, se crea un estudiante sin cuenta (alumnos/<profe>/m…, manual):
     muchos estudiantes nunca han entrado a la plataforma. Varios nombres en la misma apertura van a
     la misma clase; al recargar el tablero en las 4 horas siguientes se sigue usando esa clase. */
  const sinTildes = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const azar = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), x => '0123456789abcdefghijklmnopqrstuvwxyz'[x % 36]).join('');
  function ventanaEstudiante(chip, sinBoton) {
    const CK_CLASE = 'la-clase-hoy:' + NOMBRE;
    const st = document.createElement('style');
    st.id = 'laEstStyle';
    st.textContent =
      '#vivoChip button.la-est{font:inherit;color:inherit;border:0;cursor:pointer;border-radius:10px;padding:8px 12px;background:#ffffff1f;white-space:nowrap}' +
      '#vivoChip button.la-est:hover{background:#ffffff33}' +
      '#vivoChip button.la-est:focus-visible{outline:3px solid #F4B51E;outline-offset:2px}' +
      '#vivoChip .la-quienes{padding:0 6px;font-weight:600;max-width:40ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '#vivoChip .la-quienes:empty{display:none}' +
      '#laEst{position:fixed;left:12px;bottom:72px;z-index:20;width:min(360px,calc(100vw - 24px));box-sizing:border-box;padding:16px;' +
      /* «Hoja de libro» (Arley, 23-dic-2026): hoja blanca con la línea amarilla arriba, tinta azul noche y Arial, como el sitio */
      'background:#fff;color:#102A43;border:1px solid #DCE5EE;border-top:4px solid #FFD83D;border-radius:12px;' +
      'box-shadow:0 1px 2px rgba(16,42,67,.06),0 18px 40px -24px rgba(16,42,67,.28);font:400 16px/1.4 Arial,Helvetica,sans-serif}' +
      '#laEst[hidden]{display:none}' +
      '#laEst form{display:grid;gap:10px;margin:0}' +
      '#laEst label{font-weight:700}' +
      '#laEst input{font:inherit;color:inherit;min-height:44px;padding:0 12px;border:1.5px solid #B9C6D3;border-radius:8px;background:#fff;width:100%;box-sizing:border-box}' +
      '#laEst .fila{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}' +
      '#laEst button{font:inherit;font-weight:700;min-height:44px;padding:0 16px;border-radius:999px;cursor:pointer;border:1.5px solid #1769AA}' +
      '#laEst button[type=submit]{background:#1769AA;color:#fff}' +
      '#laEst button.cerrar{background:#fff;color:#1769AA}' +
      '#laEst :focus-visible{outline:3px solid #1769AA;outline-offset:2px}' +
      '#laEst p{margin:0;font-size:14px}' +
      '#laEst p .fila{display:flex;margin-top:8px;justify-content:flex-start}' +
      '#laEst p.mal{color:#c62828}' +
      '#laEst .tarea{display:grid;gap:8px;padding:12px;border-radius:8px;background:#F2F7FC;margin-top:2px}' +
      '#laEst .tarea[hidden]{display:none}' +
      '#laEst .tarea b{font-size:14px}' +
      '#laEst .tarea code{display:block;font:500 13px/1.4 ui-monospace,monospace;overflow-wrap:anywhere;color:#102A43}' +
      '#laEst .tarea .fila{justify-content:flex-start}' +
      '#laEst .tarea button{background:#fff;color:#1769AA}' +
      '#laEst .tarea a{color:#1769AA;font-weight:700;font-size:14px;align-self:center}' +
      '#laEst{transform-origin:left bottom;transition:opacity .2s cubic-bezier(.23,1,.32,1),transform .2s cubic-bezier(.23,1,.32,1)}' +
      '@starting-style{#laEst{opacity:0;transform:translateY(6px) scale(.97)}}' +
      '@media (prefers-reduced-motion:reduce){#laEst{transition:opacity .15s}}' +
      '@media print{#laEst{display:none}}';
    document.head.appendChild(st);

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'la-est';
    boton.setAttribute('data-la-estudiante', '');
    boton.setAttribute('aria-haspopup', 'dialog');
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-controls', 'laEst');
    boton.title = 'Escribe con quién es esta clase: queda en su historial';
    boton.textContent = 'Estudiante';
    const quienes = document.createElement('span');
    quienes.className = 'la-quienes';
    quienes.setAttribute('data-la-estudiantes', '');
    quienes.setAttribute('aria-live', 'polite');
    if (!sinBoton) chip.appendChild(boton);
    chip.appendChild(quienes);
    /* vivo.js repinta la barra (innerHTML) al mostrar «Abrir sala en vivo» o la sala: se vuelven a poner al final */
    /* No en la pregunta «¿Cerrar la sala?», que es solo de vivo.js. En la barra plegada vivo.js lo esconde con CSS. */
    if (typeof MutationObserver === 'function') new MutationObserver(() => {
      if (!chip.isConnected) return;
      if (chip.getAttribute('role') === 'alertdialog') return;
      if (!sinBoton && !chip.contains(boton)) chip.appendChild(boton);
      if (!chip.contains(quienes)) chip.appendChild(quienes);
    }).observe(chip, { childList: true });

    const caja = document.createElement('div');
    caja.id = 'laEst';
    caja.hidden = true;
    caja.setAttribute('role', 'dialog');
    caja.setAttribute('aria-labelledby', 'laEstEtiqueta');
    caja.innerHTML =
      '<form novalidate><label id="laEstEtiqueta" for="laEstNombre">¿Con quién es esta clase?</label>' +
      '<input id="laEstNombre" list="laEstLista" autocomplete="off" maxlength="80" required>' +
      '<datalist id="laEstLista"></datalist>' +
      '<p id="laEstAviso" role="status"></p>' +
      '<div class="tarea" id="laEstTarea" hidden aria-live="polite"><b id="laEstTareaT"></b><code id="laEstTareaUrl"></code>' +
      '<div class="fila"><button type="button" id="laEstCopiar" hidden>Copiar enlace de la tarea</button><a id="laEstAbrir" target="_blank" rel="noopener" hidden>Abrir</a></div></div>' +
      '<div class="fila"><button type="button" class="cerrar">Cerrar</button><button type="submit">Guardar en su historial</button></div></form>';
    document.body.appendChild(caja);
    const form = caja.querySelector('form'), campo = caja.querySelector('input'), lista = caja.querySelector('datalist'),
      aviso = caja.querySelector('#laEstAviso'), enviar = caja.querySelector('button[type=submit]');
    /* Enlace de la tarea del estudiante: aparece aquí en cuanto se escribe su nombre (9 dic. 2026).
       Lo crea tablero-ajustes.js (evento la:estudiantes) y lo avisa con la:tarea. */
    const zTarea = caja.querySelector('#laEstTarea'), zT = caja.querySelector('#laEstTareaT'),
      zUrl = caja.querySelector('#laEstTareaUrl'), zCopiar = caja.querySelector('#laEstCopiar'), zAbrir = caja.querySelector('#laEstAbrir');
    let urlTarea = '', esperaTarea = 0;
    const deQuien = () => elegidos.length === 1 ? 'Tarea de ' + elegidos[0].nombre : 'Tarea de la clase';
    function mostrarTarea(estado) {
      zTarea.hidden = false;
      clearTimeout(esperaTarea);
      if (estado === 'creando') {
        zT.textContent = deQuien(); zUrl.textContent = 'Creando el enlace…'; zCopiar.hidden = true; zAbrir.hidden = true;
        esperaTarea = setTimeout(() => mostrarTarea('error'), 20000);
      } else if (estado === 'error') {
        zT.textContent = deQuien(); zUrl.textContent = 'No se pudo crear el enlace de la tarea. Revisa tu conexión y vuelve a escribir el nombre.';
        zCopiar.hidden = true; zAbrir.hidden = true;
      } else {
        zT.textContent = deQuien(); zUrl.textContent = urlTarea.replace(/^https:\/\//, '');
        zCopiar.hidden = false; zAbrir.hidden = false; zAbrir.href = urlTarea;
      }
    }
    /* El enlace de la tarea se copia SOLO al tocar su botón. Antes se copiaba solo al crearse y
       pisaba, sin avisar, el enlace de la sala que el profe acababa de copiar (Arley, 22 dic. 2026). */
    function copiarTarea() {
      if (!urlTarea || !navigator.clipboard) return;
      navigator.clipboard.writeText(urlTarea).then(() => { zCopiar.textContent = 'Copiado'; setTimeout(() => { zCopiar.textContent = 'Copiar enlace de la tarea'; }, 1800); },
        () => { zCopiar.textContent = 'Selecciona el enlace y cópialo'; });
    }
    zCopiar.addEventListener('click', () => copiarTarea());
    document.addEventListener('la:tarea', e => {
      const d = e.detail || {};
      if (d.error || !d.url) { mostrarTarea('error'); return; }
      urlTarea = d.url;
      mostrarTarea('listo');
      if (!caja.hidden) zCopiar.focus();
    });

    const app = () => firebase.apps.find(a => a.name === '[DEFAULT]');
    const elegidos = [];   /* [{id, nombre}] de esta clase */
    async function alumnos() {
      const a = app(), uid = a.auth().currentUser.uid;
      return (await a.database().ref('alumnos/' + uid).once('value')).val() || {};
    }
    function cerrar() {
      const abierta = !caja.hidden;
      caja.hidden = true;
      boton.setAttribute('aria-expanded', 'false');
      if (abierta) boton.focus();   /* al elegirlo solo (?con=) el foco se queda donde estaba */
    }
    async function abrirCaja() {
      caja.hidden = false;
      boton.setAttribute('aria-expanded', 'true');
      aviso.textContent = ''; aviso.className = '';
      campo.value = '';
      if (urlTarea) mostrarTarea('listo');
      campo.focus();
      try {
        const v = await alumnos();
        lista.replaceChildren(...Object.values(v).map(x => x && x.nombre).filter(Boolean).sort((x, y) => x.localeCompare(y, 'es'))
          .map(n => { const o = document.createElement('option'); o.value = n; return o; }));
      } catch (e) { /* sin la lista se puede escribir igual */ }
    }
    function claseGuardada() {
      try {
        const g = JSON.parse(sessionStorage.getItem(CK_CLASE) || 'null');
        if (g && /^[0-9a-z]{10}$/.test(g.id) && Date.now() - g.t < 4 * 3600 * 1000) return g.id;
      } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
      return null;
    }
    /* Quien de la lista se parece al nombre escrito, sin ser el mismo («valentina» → «Valentina Ríos») */
    const parecidos = (v, nombre) => {
      const n = sinTildes(nombre);
      if (n.length < 2) return [];
      return Object.keys(v).filter(k => {
        const m = sinTildes(v[k] && v[k].nombre);
        return m && m !== n && (m.split(' ').some(p => p.startsWith(n)) || m.includes(n) || n.includes(m));
      }).slice(0, 3);
    };
    /* La ficha de ese nombre en la lista del profe; si no está, se crea un estudiante sin cuenta */
    async function fichaDe(nombre, otraPersona, fijo) {
      const a = app(), db = a.database(), uid = a.auth().currentUser.uid;
      const v = await alumnos();
      let est = fijo && v[fijo] ? fijo : otraPersona ? null : Object.keys(v).find(k => v[k] && sinTildes(v[k].nombre) === sinTildes(nombre));
      if (!est) {
        est = 'm' + azar(9);
        await db.ref('alumnos/' + uid + '/' + est).set({ nombre, unido: firebase.database.ServerValue.TIMESTAMP, manual: true });
      }
      return { id: est, nombre: v[est] ? v[est].nombre : nombre };
    }
    /* Auditoría integral §7.2 (21-dic): abrir el tablero ya no da la clase por hecha. Queda «en curso» (con inicio y sin
       «hecha») y pasa a hecha sola, sin ningún botón, cuando en el tablero se trabaja con ese estudiante: avance.js guarda
       su índice (avance/<profe>/<ficha>/<tablero>) al pasar de página o responder; el primer cambio después de abrir es la
       evidencia. Una clase abierta para mirar el material y cerrada sin tocar nada no cuenta en el historial ni en las cifras. */
    const vigias = new Map();
    function alTrabajar(db, uid, est, id) {
      if (vigias.has(id)) return;
      const ref = db.ref('avance/' + uid + '/' + est + '/' + NOMBRE);
      let base;
      const fn = ref.on('value', s => {
        const j = JSON.stringify(s.val());
        if (base === undefined) { base = j; return; }
        if (j === base || !s.exists()) return;
        ref.off('value', fn);
        db.ref('clases/' + uid + '/' + id + '/hecha').set(true).catch(e => { console.warn('[abrir] clase hecha:', e); vigias.delete(id); });
      }, () => vigias.delete(id));
      vigias.set(id, fn);
    }
    async function guardar(nombre, otraPersona, fijo) {
      const a = app(), db = a.database(), uid = a.auth().currentUser.uid;
      const quien = await fichaDe(nombre, otraPersona, fijo), est = quien.id;
      let id = claseGuardada();
      const existe = id && (await db.ref('clases/' + uid + '/' + id + '/tablero').once('value')).val() === NOMBRE;
      /* «Próxima clase» asignada en Mi espacio con este tablero: esta clase es esa y pasa a hecha */
      let asignada = null;
      if (!existe) {
        try {
          const cs = (await db.ref('clases/' + uid).once('value')).val() || {};
          asignada = Object.keys(cs).find(k => cs[k] && !cs[k].hecha && cs[k].tablero === NOMBRE && cs[k].estudiantes && cs[k].estudiantes[est]) || null;
        } catch (e) { asignada = null; }
      }
      if (existe) await db.ref('clases/' + uid + '/' + id + '/estudiantes/' + est).set(true);
      else if (asignada) {
        id = asignada;
        await db.ref('clases/' + uid + '/' + id + '/inicio').set(Date.now());
      } else {
        id = azar(10);
        let zona = 'UTC';
        try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { /* el navegador no lo admite: no es imprescindible */ }
        await db.ref('clases/' + uid + '/' + id).set({ inicio: Date.now(), zona: zona.slice(0, 60), tablero: NOMBRE, estudiantes: { [est]: true } });
      }
      try { sessionStorage.setItem(CK_CLASE, JSON.stringify({ id, t: Date.now() })); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
      await db.ref('clasesDe/' + est + '/' + uid + '/' + id).set(true);
      alTrabajar(db, uid, est, id);
      /* Auditoría de acceso 5.1 (21-dic): con la sala en vivo abierta, la clase la apunta para que el estudiante vea
         «Entrar a la clase» en su perfil (perfil.js lo quita al cerrarse la sala o a las 12 h). Solo el dueño de la sala. */
      if (SALA) {
        try {
          if ((await db.ref('salas/' + SALA + '/dueno').once('value')).val() === uid) await db.ref('clases/' + uid + '/' + id + '/sala').set(SALA);
        } catch (e) { console.warn('[abrir] sala en la clase:', e); }
      }
      return quien;
    }
    /* Otra clase, con otro estudiante, en la misma pestaña: el tablero se abre de nuevo para él
       (su avance o desde el principio) y su clase se apunta aparte. */
    async function cambiarA(nombre, otraPersona) {
      enviar.disabled = true;
      try {
        const quien = await fichaDe(nombre, otraPersona);
        if (window.LA_AVANCE) await window.LA_AVANCE.volcar().catch(() => {});
        try { sessionStorage.removeItem(CK_CLASE); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
        location.href = location.pathname + '?con=' + quien.id;
      } catch (err) {
        enviar.disabled = false;
        aviso.className = 'mal';
        aviso.textContent = 'No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.';
      }
    }
    /* Ya hay alguien en esta clase y llega otro nombre: ¿clase en grupo o cambio de estudiante?
       En grupo comparten el avance del tablero; el cambio no mezcla el avance de uno con el del otro.
       Con la sala en vivo abierta solo cabe el grupo: para cambiar se cierra la sala. */
    function elegir(nombre, otraPersona) {
      const ya = !otraPersona && elegidos.some(x => sinTildes(x.nombre) === sinTildes(nombre));
      if (!elegidos.length || ya) { confirmar(nombre, otraPersona); return; }
      const con = elegidos.map(x => x.nombre).join(', ');
      aviso.className = '';
      aviso.textContent = SALA ? 'Se suma a la clase con ' + con + ' y comparten el avance de este tablero (el que tuviera aparte se reemplaza). Para cambiar de estudiante, cierra la sala.'
        : '¿Clase en grupo con ' + con + ' (comparten el avance de este tablero), o cambias de estudiante?';
      const fila = document.createElement('span');
      fila.className = 'fila';
      const grupo = document.createElement('button');
      grupo.type = 'button'; grupo.className = 'cerrar'; grupo.textContent = 'Clase en grupo';
      grupo.addEventListener('click', () => confirmar(nombre, otraPersona));
      fila.appendChild(grupo);
      if (!SALA) {
        const cambio = document.createElement('button');
        cambio.type = 'button'; cambio.className = 'cerrar'; cambio.textContent = 'Cambiar de estudiante';
        cambio.addEventListener('click', () => cambiarA(nombre, otraPersona));
        fila.appendChild(cambio);
      }
      aviso.appendChild(fila);
      grupo.focus();
    }

    boton.addEventListener('click', () => { if (caja.hidden) abrirCaja(); else cerrar(); });
    caja.querySelector('.cerrar').addEventListener('click', cerrar);
    caja.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); cerrar(); } });
    let restaurado = false, fallado = false;
    function pintaQuienes() {
      quienes.textContent = fallado ? 'El avance no se está guardando. Recarga la página.'
        : elegidos.length ? 'Con ' + elegidos.map(x => x.nombre).join(', ') + (restaurado ? ' · sigue donde quedó' : '') : '';
      quienes.title = quienes.textContent;
    }
    async function confirmar(nombre, otraPersona, fijo) {
      enviar.disabled = true; enviar.textContent = 'Guardando…';
      try {
        const quedo = await guardar(nombre, otraPersona, fijo);
        if (!elegidos.some(x => x.id === quedo.id)) elegidos.push(quedo);
        pintaQuienes();
        /* tablero-ajustes.js deja en el tablero el enlace de la tarea de ese estudiante y lo avisa (la:tarea):
           la ventana se queda abierta para mostrarlo y copiarlo */
        mostrarTarea('creando');
        aviso.className = ''; aviso.textContent = '';
        if (sinTildes(campo.value) === sinTildes(nombre)) campo.value = '';
        document.dispatchEvent(new CustomEvent('la:estudiantes', { detail: elegidos.slice() }));
      } catch (err) {
        aviso.className = 'mal';
        aviso.textContent = 'No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.';
      } finally {
        enviar.disabled = false; enviar.textContent = 'Guardar en su historial';
      }
    }
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const nombre = campo.value.replace(/\s+/g, ' ').trim();
      aviso.className = ''; aviso.textContent = '';
      if (!nombre) { aviso.className = 'mal'; aviso.textContent = 'Escribe el nombre del estudiante.'; campo.focus(); return; }
      let v = {};
      try { v = await alumnos(); } catch (err) { console.warn(err); }
      const igual = Object.keys(v).some(k => v[k] && sinTildes(v[k].nombre) === sinTildes(nombre));
      const cerca = igual ? [] : parecidos(v, nombre);
      if (!cerca.length) { elegir(nombre, false); return; }
      /* Se parece a alguien de la lista: se pregunta antes de crear un estudiante nuevo */
      aviso.textContent = '¿Es alguien de tu lista?';
      const fila = document.createElement('span');
      fila.className = 'fila';
      cerca.forEach(k => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'cerrar'; b.textContent = 'Es ' + v[k].nombre;
        b.addEventListener('click', () => elegir(v[k].nombre, false));
        fila.appendChild(b);
      });
      const otra = document.createElement('button');
      otra.type = 'button'; otra.className = 'cerrar'; otra.textContent = 'Es otra persona';
      otra.addEventListener('click', () => elegir(nombre, true));
      fila.appendChild(otra);
      aviso.appendChild(fila);
      fila.firstChild.focus();
    });

    /* avance.js avisa: encontró dónde quedó este estudiante y el tablero sigue desde ahí, o no pudo leer
       lo guardado (entonces no guarda encima y el profe recarga cuando vuelva la conexión) */
    document.addEventListener('la:avance-restaurado', () => { restaurado = true; pintaQuienes(); });
    document.addEventListener('la:avance-fallo', () => { fallado = true; pintaQuienes(); });

    /* «Continuar» desde Mi espacio abre el tablero con ?con=<ficha>: ese estudiante ya queda elegido */
    const con = (q.get('con') || '').replace(/[^0-9A-Za-z]/g, '').slice(0, 128);
    if (con) {
      alumnos().then(v => {
        if (v[con] && v[con].nombre) confirmar(v[con].nombre, false, con);
      }).catch(() => {});
    }
  }

  /* Prueba gratis: un visitante sin cuenta abre SOLO la clase de muestra (prueba/<uid> en Firebase).
     Los demás tableros piden cuenta de profesor aprobada o el enlace de una sala: así nadie se lleva
     el catálogo abriendo una prueba distinta en cada sesión anónima (21 dic. 2026; lo mismo en las reglas).
     Devuelve la clave, 'otro' si ya tiene prueba y este no es el de muestra, o null si no hay prueba. */
  const MUESTRA = 'a1-en-el-cafe';
  async function probar(auth, db, u) {
    const esMuestra = NOMBRE === MUESTRA;
    if (!u) {
      if (!PROBAR || !esMuestra) return null;
      u = (await auth.signInAnonymously()).user;
    }
    const ref = db.ref('prueba/' + u.uid);
    let suya = await leer2(ref).catch(() => null);
    if (!suya && PROBAR && esMuestra) {
      try { await ref.set(MUESTRA); suya = MUESTRA; } catch (e) { if (!denegado(e)) throw e; }
    }
    if (!suya) return null;
    try { localStorage.setItem('la-prueba', MUESTRA); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
    if (!esMuestra) return 'otro';
    try { return await leer2(db.ref('claves/' + NOMBRE)); }
    catch (e) { if (!denegado(e)) throw e; return null; }
  }

  async function principal() {
    await carga(SDK + 'firebase-app-compat.js');
    await Promise.all([carga(SDK + 'firebase-auth-compat.js'), carga(SDK + 'firebase-database-compat.js')]);
    const app = firebase.apps.find(a => a.name === '[DEFAULT]') || firebase.initializeApp(CFG);
    const auth = app.auth(), db = app.database();
    let u = await new Promise(ok => { let fin; let ya = false; fin = auth.onAuthStateChanged(x => { if (ya) return; ya = true; if (fin) fin(); ok(x); }); if (ya && fin) fin(); });
    let clave = null, esProfe = false;

    /* 1 · profe con sesión (y no la vista de prueba del estudiante) */
    let html = null;
    if (u && !u.isAnonymous && !COMO_ALUMNO) {
      /* Fluidez (22-dic-2026): si este profe ya abrió este tablero en esta pestaña, se usa la clave que quedó
         en la sesión y no se espera a la base de datos. El permiso se comprueba por detrás: si ya no lo tiene,
         se borra lo guardado y la página se abre de nuevo por la vía normal. */
      let previa = null, dueno = null;
      try { previa = sessionStorage.getItem(CK); dueno = sessionStorage.getItem(CK_PROFE); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ }
      const olvidar = () => { try { sessionStorage.removeItem(CK); sessionStorage.removeItem(CK_PROFE); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };
      if (previa && dueno === u.uid) {
        try { html = await descifrar(previa); clave = previa; esProfe = true; } catch (e) { html = null; olvidar(); }
        if (html !== null) leer2(db.ref('claves/' + NOMBRE)).then(k => { if (!k) { olvidar(); location.reload(); } },
          e => { if (denegado(e)) { olvidar(); location.reload(); } });
      }
      if (!clave) {
        try {
          clave = await leer2(db.ref('claves/' + NOMBRE));
          if (clave) { esProfe = true; try { sessionStorage.setItem(CK_PROFE, u.uid); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } }
        }
        catch (e) { if (!denegado(e)) throw e; }
      }
    }
    /* 2 · enlace de una sala */
    if (!clave && SALA.length >= 8) {
      let dbSala = db;
      if (COMO_ALUMNO) {
        const a2 = firebase.apps.find(a => a.name === 'vista-estudiante') || firebase.initializeApp(CFG, 'vista-estudiante');
        await a2.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);
        if (!a2.auth().currentUser) await a2.auth().signInAnonymously();
        dbSala = a2.database();
      } else if (!u) {
        u = (await auth.signInAnonymously()).user;
      }
      const [cerrada, creada] = await Promise.all(['cerrada', 'creada'].map(k => leer2(dbSala.ref('salas/' + SALA + '/' + k)).catch(() => null)));
      /* a las 12 h de creada la sala se cierra sola (vivo.js; las reglas ya no dan su clave) */
      if (cerrada === true || (typeof creada === 'number' && Date.now() > creada + 12 * 3600000)) { decir(bi('Esta sala ya cerró. Si quieres volver a entrar, pídele a tu profe un enlace nuevo.', 'cerrada')); return; }
      try { clave = await leer2(dbSala.ref('salas/' + SALA + '/clave')); }
      catch (e) { if (!denegado(e)) throw e; clave = null; }
      if (!clave) {
        decir(bi('Esta sala no existe o ya cerró. Pídele a tu profe un enlace nuevo.', 'noexiste'));
        return;
      }
    }
    /* 3 · prueba gratis (visitante sin cuenta, sin enlace de sala) */
    if (!clave && !SALA && !COMO_ALUMNO && (!u || u.isAnonymous)) {
      const r = await probar(auth, db, u);
      if (r === 'otro') { location.replace('entrar.html?volver=' + encodeURIComponent(NOMBRE + '.html') + '&motivo=prueba'); return; }
      clave = r;
      /* Arley 22-dic: en la clase gratuita (sin profe) el tablero da una pista escrita tras un error (libro.js) */
      if (r) window.LA_PRUEBA = true;
    }
    if (!clave) {
      if (u && !u.isAnonymous) {
        decir('Tu cuenta todavía no tiene acceso a los tableros. <a href="entrar.html">Activar mi acceso</a>');
      } else {
        location.replace('entrar.html?volver=' + encodeURIComponent(NOMBRE + '.html'));
      }
      return;
    }

    if (html === null) html = await descifrar(clave);
    pintar(html, clave, esProfe);
  }

  conTiempo(principal(), 45000).catch(err => {
    console.error(err);
    decir(bi('No se pudo abrir el tablero. Revisa tu conexión y <a href="">vuelve a intentarlo</a>.', 'error'));
  });
})();
