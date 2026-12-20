/* Texto que se escribe letra a letra (20-dic-2026, Arley: «que se vayan escribiendo las letras o las frases»,
   «no tan lento»). Marca: data-escribir (opcional data-escribir-espera en ms y data-escribir-vel en ms por letra).
   Escribe cuando el elemento se ve y otra vez al cambiar de idioma. Respeta las etiquetas de dentro (<em>…)
   y guarda el alto del elemento mientras escribe, así nada se corre. El lector de pantalla oye la frase
   completa. Con «reducir movimiento» el texto aparece de una vez. */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hechos = new WeakMap();
  function escribir(el) {
    const html = el.innerHTML, plano = el.textContent.replace(/\s+/g, ' ').trim();
    if (!plano || hechos.get(el) === plano) return;
    hechos.set(el, plano);
    clearTimeout(el._escT);
    if (el._escHtml) { el.innerHTML = el._escHtml; }
    el._escHtml = el.innerHTML;
    const alto = el.getBoundingClientRect().height;
    el.style.minHeight = alto + 'px';
    el.setAttribute('aria-label', plano);
    const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) nodos.push([w.currentNode, w.currentNode.nodeValue]);
    nodos.forEach(([n]) => { n.nodeValue = ''; });
    el.classList.add('escrito');
    const vel = +(el.dataset.escribirVel || 24), pausa = vel * 6;
    let k = 0, i = 0;
    const fin = () => { el.style.minHeight = ''; el.removeAttribute('aria-label'); el._escHtml = null; };
    const paso = () => {
      if (!el.isConnected || !nodos[k] || !nodos[k][0].isConnected) return fin();
      const [n, t] = nodos[k];
      i++; n.nodeValue = t.slice(0, i);
      if (i >= t.length) { k++; i = 0; }
      if (k >= nodos.length) return fin();
      const c = t[i - 1] || '';
      el._escT = setTimeout(paso, /[.:;?!]/.test(c) ? pausa : vel);
    };
    el._escT = setTimeout(paso, +(el.dataset.escribirEspera || 0));
  }
  function vigilar() {
    const els = [...document.querySelectorAll('[data-escribir]')];
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { escribir(e.target); io.unobserve(e.target); } }));
    els.forEach(el => io.observe(el));
    document.addEventListener('la:idioma', () => setTimeout(() => els.forEach(el => {
      if (el.offsetParent !== null) { el._escHtml = null; hechos.delete(el); escribir(el); }
    }), 0));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(vigilar, 0)); else setTimeout(vigilar, 0);
})();
