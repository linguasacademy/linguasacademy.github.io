/* fila-profe.js · Lingua's Academy
   Fila de arriba del lado profe (tableros.html, panel.html, admin.html), pedida por Arley el 19-dic-2026:
   Tableros · Estudiantes · Avance · Tareas (· Solicitudes, solo administración). Marca con aria-current
   la pestaña de la página o del hash (#e=… es Estudiantes, #t=… es Tareas, #agenda es Avance). */
(() => {
  'use strict';
  const pagina = (location.pathname.split('/').pop() || '').replace('.html', '');
  const actual = () => {
    if (pagina === 'tableros') return 'tableros';
    if (pagina === 'admin') return 'solicitudes';
    const h = location.hash || '';
    if (/^#(t=|tareas$)/.test(h)) return 'tareas';
    if (/^#(avance|agenda)$/.test(h)) return 'avance';
    return 'estudiantes';
  };
  const marcar = () => {
    const a = actual();
    document.querySelectorAll('[data-fila]').forEach(el => {
      if (el.dataset.fila === a) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', marcar); else marcar();
  addEventListener('hashchange', marcar);
})();
