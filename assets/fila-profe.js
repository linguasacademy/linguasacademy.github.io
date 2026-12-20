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
})();
