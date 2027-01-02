/* Portada de los profes (index.html) y página del estudiante (practicar.html): pestañas por nivel, el ejercicio de
   muestra, la foto con palabras, la rúbrica de muestra y el avance por nivel. Cada pieza funciona si está en la página. */
(() => {
  'use strict';
  const I = window.LAi18n;
  const t = (k, d) => (I && I.t(k) !== k ? I.t(k) : d);
  const en = h => (I ? I.enlace(h) : h);
  const todos = (s, r) => [...(r || document).querySelectorAll(s)];

  /* Pestañas: clic, flechas, Inicio y Fin; cada una enseña su panel en el mismo sitio */
  todos('[role="tablist"]').forEach(lista => {
    const tabs = todos('[role="tab"]', lista);
    const elegir = (b, foco) => {
      tabs.forEach(x => {
        const si = x === b;
        x.setAttribute('aria-selected', String(si)); x.tabIndex = si ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !si;
      });
      if (foco) b.focus();
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => elegir(b));
      b.addEventListener('keydown', e => {
        const n = tabs.length;
        const a = { ArrowDown: (i + 1) % n, ArrowRight: (i + 1) % n, ArrowUp: (i + n - 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
        if (a === undefined) return;
        e.preventDefault(); elegir(tabs[a], true);
      });
    });
    /* Las fotos de las pestañas cerradas se piden al llegar a ellas: al tocar una pestaña ya están */
    const pedir = () => todos('img[loading="lazy"]', lista.parentNode).forEach(img => { img.loading = 'eager'; });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); pedir(); } });
      io.observe(lista);
    }
  });

  /* El ejercicio: primero una pista, después el porqué (como en las prácticas) */
  const ej = document.querySelector('[data-ejercicio]');
  if (ej) {
    const r = ej.querySelector('[data-resp]'), hueco = ej.querySelector('[data-hueco]'), ops = todos('[data-op]', ej);
    let fallos = 0, clave = null;
    const decir = () => {
      if (!clave) return;
      r.textContent = '';
      const b = document.createElement('b');
      b.textContent = t(clave === 'si' ? 'e.ej.bien' : 'e.ej.casi', '');
      r.append(b, t('e.ej.' + clave, ''));
      if (clave === 'si') {
        const a = document.createElement('a');
        a.href = en('/estudiantes.html?t=b1-para-donde-va'); a.textContent = t('e.ej.mas', '');
        r.append(document.createElement('br'), a);
      }
    };
    ops.forEach(b => b.addEventListener('click', () => {
      const bien = b.dataset.op === '1';
      if (!bien) fallos++;
      clave = bien ? 'si' : fallos > 1 ? 'porque' : 'pista';
      ops.forEach(x => { x.classList.remove('si', 'no'); x.setAttribute('aria-pressed', String(x === b)); });
      b.classList.add(bien ? 'si' : 'no');
      hueco.textContent = b.textContent;
      r.className = 'leccion__r ' + (bien ? 'si' : 'no');
      decir();
    }));
    document.addEventListener('la:idioma', decir);
  }

  /* Foto con palabras y rúbrica de muestra: un solo botón marcado por grupo */
  todos('[data-uno]').forEach(g => {
    const bs = todos('button', g);
    bs.forEach(b => b.addEventListener('click', () => bs.forEach(x => x.setAttribute('aria-pressed', String(x === b)))));
  });

  /* Cuántos hay en cada nivel sale del catálogo. El avance es un ejemplo hasta que la persona hace su primera
     práctica en este navegador; desde ahí, es el suyo (solo se lee; no sale de aquí). */
  function numeros() {
    const todo = Array.isArray(window.CATALOGO) ? window.CATALOGO : [];
    const C = todo.filter(x => x.idioma === 'es');
    if (!C.length) return;
    const de = n => C.filter(x => x.nivel === n);
    todos('[data-cuantos]').forEach(el => {
      const n = el.dataset.cuantos;
      el.textContent = t(el.dataset.clave, '').replace('{n}', de(n).length).replace('{x}', n);
    });
    const mapa = document.querySelector('[data-mapa-avance]');
    if (!mapa) return;
    let P = {};
    try { P = (JSON.parse(localStorage.getItem('la-practica') || '{}') || {}).p || {}; } catch (e) { /* sin almacenamiento: queda el ejemplo */ }
    const hecha = x => (P[x.archivo.replace('.html', '')] || {}).estado === 'hecho';
    const propio = C.some(hecha);
    todos('[data-nivel]', mapa).forEach(li => {
      const L = de(li.dataset.nivel), tot = L.length;
      const a = propio ? L.filter(hecha).length : Math.round(tot * Number(li.dataset.ejemplo) / 100);
      li.querySelector('i').style.setProperty('--v', (tot ? 100 * a / tot : 0) + '%');
      li.classList.toggle('lleno', a === tot && tot > 0);
      li.querySelector('span').textContent = t('e.ruta.n', '').replace('{a}', a).replace('{b}', tot);
    });
    const nota = document.querySelector('[data-mapa-nota]');
    nota.textContent = t(propio ? 'e.ruta.propio' : 'e.ruta.ejemplo', '');
  }
  /* La extensión se descarga desde extension.html, que recibe el idioma de esta página */
  const ext = () => todos('[data-extension]').forEach(x => { const l = I && I.lang; x.href = '/extension.html' + (l && l !== 'es' ? '?lang=' + l : ''); });
  addEventListener('DOMContentLoaded', ext);
  document.addEventListener('la:idioma', ext);
  addEventListener('DOMContentLoaded', numeros);
  document.addEventListener('la:idioma', numeros);

  /* Con sesión abierta se marca <html data-sesion> (esconde «Iniciar sesión»); a un profe aprobado el botón de la prueba lo lleva al catálogo */
  const revisar = () => window.LA && LA.estado().then(({ perfil }) => {
    if (!(perfil && (perfil.estado === 'aprobado' || perfil.admin))) return;
    todos('[data-cuenta-cierre]').forEach(a => {
      a.href = en('/tableros.html');
      a.setAttribute('data-i18n', 'cierre.cta_sesion'); a.textContent = t('cierre.cta_sesion', 'Ir a mis tableros');
    });
  }).catch(() => {});
  ('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(revisar);
})();
