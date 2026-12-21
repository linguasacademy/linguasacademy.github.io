/* Texto que se escribe letra a letra (20-dic-2026, Arley: «que se vayan escribiendo las letras o las frases»,
   «no tan lento»). Marca: data-escribir (opcional data-escribir-espera en ms y data-escribir-vel en ms por letra).
   21-dic, Arley: se escribe UNA sola vez y se queda quieto, en cualquier idioma. Si el idioma cambia mientras
   escribe, sigue desde la misma letra con el texto nuevo (no vuelve a empezar); si ya terminó, no se reescribe.
   Respeta las etiquetas de dentro (<em>…) y guarda el alto mientras escribe, así nada se corre. El lector de
   pantalla oye la frase completa. Con «reducir movimiento» el texto aparece de una vez. */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const estado = new WeakMap();   /* el -> { n: letras escritas, fin: bool, t: timer } */
  function correr(el, desde, espera) {
    const st = estado.get(el);
    clearTimeout(st.t);
    const plano = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', plano);
    if (!el.style.minHeight) el.style.minHeight = el.getBoundingClientRect().height + 'px';
    const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) nodos.push([w.currentNode, w.currentNode.nodeValue]);
    const total = nodos.reduce((a, [, t]) => a + t.length, 0);
    const pintar = n => { let r = n; nodos.forEach(([nd, t]) => { const c = Math.max(0, Math.min(t.length, r)); nd.nodeValue = t.slice(0, c); r -= t.length; }); };
    const vel = +(el.dataset.escribirVel || 18), pausa = vel * 6;
    let n = Math.min(desde, total);
    const fin = () => { st.fin = true; clearTimeout(st.t); el.style.minHeight = ''; el.removeAttribute('aria-label'); };
    pintar(n); el.classList.add('escrito');
    const plana = nodos.map(([, t]) => t).join('');
    const paso = () => {
      if (!el.isConnected) return fin();
      n++; st.n = n; pintar(n);
      if (n >= total) return fin();
      st.t = setTimeout(paso, /[.:;?!]/.test(plana[n - 1] || '') ? pausa : vel);
    };
    st.t = setTimeout(paso, espera);
  }
  function empezar(el) {
    if (estado.has(el)) return;
    const st = { n: 0, fin: false, t: 0 };
    estado.set(el, st);
    /* si otro script cambia el texto mientras se escribe (traducción), se sigue desde la misma letra */
    if ('MutationObserver' in window) {
      const mo = new MutationObserver(() => { if (st.fin) return mo.disconnect(); correr(el, st.n, 0); });
      mo.observe(el, { childList: true, subtree: true });
    }
    correr(el, 0, +(el.dataset.escribirEspera || 0));
  }
  function vigilar() {
    const els = [...document.querySelectorAll('[data-escribir]')];
    if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('escrito')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { empezar(e.target); io.unobserve(e.target); } }));
    els.forEach(el => io.observe(el));
    /* cambio de idioma: lo ya escrito se queda; lo que está escribiéndose sigue desde la misma letra */
    document.addEventListener('la:idioma', () => setTimeout(() => els.forEach(el => {
      const st = estado.get(el);
      if (st && !st.fin) correr(el, st.n, 0);
    }), 0));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(vigilar, 0)); else setTimeout(vigilar, 0);
})();
