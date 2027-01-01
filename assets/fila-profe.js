/* fila-profe.js · Lingua's Academy
   Fila de arriba del lado profe (tableros.html, panel.html, admin.html), pedida por Arley el 19-dic-2026:
   Inicio · Tableros · Estudiantes · Tareas (· Solicitudes, solo administración). Avance pasó a Estudiantes
   (revisión del 20-dic-2026). Marca con aria-current la pestaña de la página o del hash
   (#e=… y #avance son Estudiantes, #t=… es Tareas, sin hash es Inicio). */
(() => {
  'use strict';
  const pagina = (location.pathname.split('/').pop() || '').replace('.html', '');
  const actual = () => {
    if (pagina === 'tableros') return 'tableros';
    if (pagina === 'admin') return 'solicitudes';
    const h = location.hash || '';
    if (/^#(t=|tareas$)/.test(h)) return 'tareas';
    if (h === '#cuenta') return 'cuenta';
    if (/^#(e=|estudiantes$|avance$|agenda$)/.test(h)) return 'estudiantes';
    return 'inicio';
  };
  const marcar = () => {
    const a = actual();
    document.querySelectorAll('[data-fila]').forEach(el => {
      if (el.dataset.fila === a) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', marcar); else marcar();
  addEventListener('hashchange', marcar);
  /* al ir a otra página (Tableros), la marca pasa a la pestaña pulsada en el mismo clic, sin esperar a que cargue */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-fila]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    document.querySelectorAll('[data-fila]').forEach(el => { if (el.dataset.fila === a.dataset.fila) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current'); });
  });
  addEventListener('pageshow', e => { if (e.persisted) marcar(); });   /* «Atrás» trae la página tal como quedó al salir */
  /* el círculo de «Mi cuenta»: las iniciales de lo último que se supo del profe en este navegador (assets/cuenta.css) */
  const circulo = () => document.querySelectorAll('[data-cta-ini]').forEach(el => {
    el.title = el.getAttribute('aria-label') || '';
    let p = null; try { p = JSON.parse(localStorage.getItem('la-perfil') || 'null'); } catch (e) { /* dato ilegible: se queda el icono */ }
    const i = String((p && (p.nombre || p.nombreGoogle)) || '').trim().split(/\s+/).slice(0, 2).map(x => [...x][0] || '').join('').toLocaleUpperCase();
    if (i) el.textContent = i;
  });
  /* prueba gratis: cuántos días quedan o que ya terminó, arriba del contenido (Arley, 1-ene-2027) */
  const avisoPrueba = () => {
    let p = null; try { p = JSON.parse(localStorage.getItem('la-perfil') || 'null'); } catch (e) { /* dato ilegible: sin aviso */ }
    const s = p && !p.admin && p.estado === 'aprobado' && p.sus, I = window.LAi18n, viejo = document.querySelector('.prueba-aviso');
    const donde = document.querySelector('main .wrap') || document.querySelector('main');
    if (!s || s.plan !== 'prueba' || !I || !donde || pagina === 'admin') { if (viejo) viejo.remove(); return; }
    const n = Math.floor((s.hasta - Date.now()) / 86400000), el = viejo || document.createElement('p'), a = document.createElement('a');
    el.className = 'prueba-aviso';
    a.href = I.enlace('suscripcion.html'); a.textContent = I.t('prueba.ver');
    el.replaceChildren(s.hasta <= Date.now() ? I.t('prueba.fin') : n < 1 ? I.t('prueba.queda1') : I.t('prueba.quedan').replace('{n}', n === 1 ? 2 : n + 1 > 12 ? 12 : n + 1), ' ', a);
    if (!viejo) donde.prepend(el);
  };
  const alDia = () => { circulo(); avisoPrueba(); };
  alDia(); document.addEventListener('la:idioma', alDia); if (window.LA && LA.estado) LA.estado().then(alDia, () => {});
})();
