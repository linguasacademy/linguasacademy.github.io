/* Texto que se escribe letra a letra (20-dic-2026, Arley: «que se vayan escribiendo las letras o las frases»).
   Marca: data-escribir en títulos y frases. Escribe cuando el elemento se ve (también al pasar de un panel
   a otro) y otra vez al cambiar de idioma. La frase entera ocupa su lugar desde el principio (lo que falta
   va invisible), así que nada se corre; el lector de pantalla oye la frase completa. Con «reducir movimiento»
   el texto aparece de una vez. */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const VEL = 28, PAUSA = 260, hechos = new WeakMap();
  function escribir(el) {
    const texto = el.textContent.replace(/\s+/g, ' ').trim();
    if (!texto || hechos.get(el) === texto) return;
    hechos.set(el, texto);
    clearTimeout(el._escT);
    el.setAttribute('aria-label', texto);
    const ya = document.createElement('span'), falta = document.createElement('span');
    ya.setAttribute('aria-hidden', 'true'); falta.setAttribute('aria-hidden', 'true');
    falta.style.visibility = 'hidden'; falta.textContent = texto;
    el.textContent = ''; el.append(ya, falta);
    let i = 0;
    const espera = +(el.dataset.escribirEspera || 0);
    const paso = () => {
      if (ya.parentNode !== el) return;
      i++; ya.textContent = texto.slice(0, i); falta.textContent = texto.slice(i);
      if (i < texto.length) el._escT = setTimeout(paso, /[,.:;?!]/.test(texto[i - 1]) ? PAUSA : VEL);
      else { el.textContent = texto; el.removeAttribute('aria-label'); hechos.set(el, texto); }
    };
    el._escT = setTimeout(paso, espera);
  }
  function vigilar() {
    const els = document.querySelectorAll('[data-escribir]');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) escribir(e.target); else hechos.delete(e.target); }));
    els.forEach(el => io.observe(el));
    document.addEventListener('la:idioma', () => setTimeout(() => els.forEach(el => {
      if (el.offsetParent !== null) { hechos.delete(el); escribir(el); }
    }), 0));
  }
  if (document.readyState === 'complete') vigilar(); else addEventListener('load', vigilar);
})();
