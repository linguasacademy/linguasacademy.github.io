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
    if (!s || s.sub || (s.plan !== 'prueba' && s.hasta - Date.now() > 5 * 86400000) || !I || !donde || pagina === 'admin') { if (viejo) viejo.remove(); return; }
    const falta = s.hasta - Date.now(), dia = new Intl.DateTimeFormat({ es: 'es-CO', en: 'en-US', pt: 'pt-BR' }[I.lang], { day: 'numeric', month: 'long' }).format(s.hasta), el = viejo || document.createElement('p'), a = document.createElement('a');
    el.className = 'prueba-aviso' + (pagina === 'panel' ? ' prueba-aviso--franja' : '');
    a.href = I.enlace('suscripcion.html'); a.textContent = I.t('prueba.ver');
    el.replaceChildren(s.plan !== 'prueba' ? I.t(falta <= 0 ? 'prueba.planFin' : 'prueba.planPronto').replace('{dia}', dia) : falta <= 0 ? I.t('prueba.fin') : falta < 86400000 ? I.t('prueba.queda1') : I.t('prueba.quedan').replace('{n}', Math.min(15, Math.ceil(falta / 86400000))), ' ', a);
    if (!viejo) donde.prepend(el);
  };
  /* administración: número junto a «Solicitudes» con lo que pasó desde su última visita a admin.html (profes nuevos, pruebas
     que terminaron, suscripciones) */
  const avisoAdmin = async r => {
    if (!r || !r.perfil || !r.perfil.admin || pagina === 'admin') return;
    let visto = 0; try { visto = +localStorage.getItem('la-admin-visto') || 0; } catch (e) { /* sin almacenamiento: cuenta todo */ }
    const [profes, sus] = await Promise.all([LA.solicitudes(), LA.suscripciones()]), n = LA.novedades(profes, sus, visto).length;
    if (n) document.querySelectorAll('[data-fila="solicitudes"]').forEach(a => { const c = document.createElement('span'); c.className = 'nav-cuenta'; c.textContent = n; a.append(' ', c); });
  };
  const alDia = () => { circulo(); avisoPrueba(); };
  alDia(); document.addEventListener('la:idioma', alDia); if (window.LA && LA.estado) LA.estado().then(r => { alDia(); return avisoAdmin(r); }).catch(e => console.warn(e));
})();
