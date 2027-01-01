/* suscripcion.js · Lingua's Academy
   Plan mensual y anual en suscripcion.html, con PayPal (servicio/pagos). Arley, 1-ene-2027.
   Los planes salen solo si LA_SUSCRIPCION.servicio (assets/site.js) tiene la dirección del servicio; sin ella, la página
   queda como estaba, salvo para quien tiene la prueba gratis: ve hasta cuándo dura y, al terminar, cómo escribirnos.
   Los precios y el vencimiento que se ven aquí son solo para leer: cobra PayPal y el acceso lo deciden las reglas de la base. */
(() => {
  'use strict';
  const cfg = window.LA_SUSCRIPCION || {}, planes = cfg.planes || {};
  const servicio = /^https:\/\/|^http:\/\/127\.0\.0\.1[:/]/.test(cfg.servicio || '') ? cfg.servicio.replace(/\/+$/, '') : '';
  const caja = document.querySelector('[data-plan]'), activa = document.querySelector('[data-activa]');
  const cobro = !!servicio && planes.mensual > 0 && planes.anual > 0;
  if (!caja) return;

  const I = window.LAi18n, lang = () => (I ? I.lang : 'es');
  const t = (k, v) => Object.entries(v || {}).reduce((s, [n, x]) => s.replaceAll('{' + n + '}', x), I.t('sus.' + k));
  const enlace = u => I.enlace(u);
  const dinero = n => ({ es: n + ' USD', en: 'US$' + n, pt: 'US$ ' + n })[lang()];
  const dia = ms => new Intl.DateTimeFormat({ es: 'es-CO', en: 'en-US', pt: 'pt-BR' }[lang()], { day: 'numeric', month: 'long', year: 'numeric' }).format(ms);
  const q = new URLSearchParams(location.search);

  let plan = q.get('plan') === 'anual' ? 'anual' : 'mensual';
  let perfil = null, sus = null, lista = false;
  let aviso = q.get('pago') === 'no' ? ['noPago'] : null;   /* [texto, 'mal'?] */
  let ocupado = '', preguntando = false, confirmando = q.get('pago') === 'listo', sinConfirmar = false;
  const nueva = q.get('subscription_id') || '';

  function el(tag, at, ...hijos) {
    const [n, ...c] = tag.split('.'), e = document.createElement(n);
    if (c.length) e.className = c.join(' ');
    Object.entries(at || {}).forEach(([k, v]) => { if (k === 'onclick') e.addEventListener('click', v); else if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v); });
    e.append(...hijos.filter(x => x != null && x !== false));
    return e;
  }
  const boton = (texto, accion, clase = 'btn.btn--primary', id = '') => el('button.' + clase, { type: 'button', onclick: accion, disabled: !!ocupado, 'aria-busy': ocupado && ocupado === id ? 'true' : null, 'data-accion': id }, texto);

  async function pedir(ruta, cuerpo) {
    const F = await window.LA.app();
    const r = await fetch(servicio + ruta, { method: 'POST', body: JSON.stringify(cuerpo || {}),
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + await F.auth.currentUser.getIdToken() } });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || 'interno');
    return d;
  }
  const alFallar = e => {
    console.warn(e);
    aviso = [{ 'ya-activa': 'err.activa', rechazado: 'err.rechazado' }[e.message] || 'err.otro', 'mal'];
    return e.message === 'ya-activa' ? leer().catch(() => {}) : null;
  };
  async function leer() {
    const F = await window.LA.app();
    sus = (await F.db.ref('suscripciones/' + perfil.uid).once('value')).val();
  }

  async function suscribir() {
    ocupado = 'suscribir'; aviso = null; pintar();
    try { location.assign((await pedir('/crear', { plan })).ir); return; }   /* sigue ocupado: la página se va a PayPal */
    catch (e) { await alFallar(e); }
    ocupado = ''; pintar('.sus-aviso');
  }
  async function cancelar() {
    ocupado = 'cancelar'; aviso = null; pintar();
    try { sus = await pedir('/cancelar'); preguntando = false; } catch (e) { await alFallar(e); }
    ocupado = ''; pintar(aviso ? '.sus-aviso' : '.plan__sin');
  }
  /* Al volver de PayPal el cobro puede tardar unos segundos en aparecer: se pregunta varias veces, sin prometer nada antes */
  async function confirmar() {
    confirmando = true; sinConfirmar = false; aviso = null; pintar();
    for (let i = 0; i < 8; i++) {
      if (i) await new Promise(r => setTimeout(r, 4000));
      try {
        const s = await pedir('/sincronizar', nueva ? { sub: nueva } : {});
        if (s.hasta > Date.now() && s.estado !== 'cancelada' && (!nueva || s.sub === nueva)) {
          sus = s; aviso = ['pagado'];
          history.replaceState(null, '', location.pathname);
          perfil = (await window.LA.estado()).perfil || perfil;
          break;
        }
      } catch (e) { console.warn(e); }
    }
    confirmando = false; sinConfirmar = !aviso;
    pintar('.sus-aviso, .plan__sin');
  }

  const radio = p => el('label.sus-op', null,
    el('input', { type: 'radio', name: 'plan', value: p, checked: plan === p, disabled: !!ocupado }),
    el('span.sus-op__n', null, t('op.' + p)),
    el('span.sus-op__p', null, t('precio.' + p, { n: dinero(planes[p]) })),
    p === 'anual' && el('span.sus-op__x', null, t('equivale', { n: dinero(Math.round(planes.anual / 12 * 100) / 100) })));
  function elegir(titulo) {
    const nota = el('p.plan__nota', { 'data-renueva': true }, t('renueva.' + plan));
    const grupo = el('fieldset.sus-ops', null, el('legend', null, titulo), radio('mensual'), radio('anual'));
    grupo.addEventListener('change', e => { plan = e.target.value; nota.textContent = t('renueva.' + plan); const a = caja.querySelector('a[data-crear]'); if (a) a.href = irACrear(); });
    return [grupo, nota];
  }
  const irACrear = () => enlace('entrar.html?volver=' + encodeURIComponent('suscripcion.html?plan=' + plan) + '#crear');
  const catalogo = () => el('a.btn.btn--primary', { href: enlace('tableros.html') }, I.t('sus.activa.cta'));
  const titulo = x => el('p.plan__sin', { tabindex: '-1' }, x);

  function contenido() {
    if (!lista) return [el('p.plan__nota', { role: 'status' }, t('cargando'))];
    if (confirmando) return [titulo(t('confirmando')), el('p.plan__nota', { role: 'status' }, t('confirmandoD'))];
    if (sinConfirmar) return [titulo(t('tarda')), el('p.plan__nota', null, t('tardaD')), boton(t('revisar'), confirmar)];
    if (perfil && perfil.estado === 'rechazado') return [titulo(I.t('estado.rechazado_titulo')), el('p.plan__nota', null, I.t('estado.rechazado_texto'))];

    if (sus && sus.estado === 'activa' && sus.hasta > Date.now()) {
      return [titulo(t('tuPlan.' + sus.plan)), el('p', null, t('proximo', { dia: dia(sus.pagadoHasta) })), catalogo(),
        preguntando
          ? el('div.sus-conf', { role: 'group', 'aria-labelledby': 'sus-conf-t' }, el('p', { id: 'sus-conf-t', tabindex: '-1' }, t('cancelarP', { dia: dia(sus.pagadoHasta) })),
            el('div.sus-conf__b', null, boton(t('cancelarSi'), cancelar, 'btn.btn--secondary.btn--sm', 'cancelar'), boton(t('cancelarNo'), () => { preguntando = false; pintar('.sus-enlace'); }, 'btn.btn--secondary.btn--sm')))
          : boton(t('cancelar'), () => { preguntando = true; aviso = null; pintar('#sus-conf-t'); }, 'link.sus-enlace')];
    }
    const vale = sus && sus.hasta > Date.now(), prueba = sus && sus.plan === 'prueba', aMano = sus && sus.estado === 'manual';
    const cabeza = !sus ? [] : prueba
      ? (vale ? [titulo(t('pru.t')), el('p', null, t('pru.d', { dia: dia(sus.hasta) })), catalogo()] : [titulo(t('pru.finT', { dia: dia(sus.hasta) })), el('p', null, t('pru.finD'))])
      : aMano && vale ? [titulo(t('tuPlan.' + sus.plan)), el('p', null, t('pru.d', { dia: dia(sus.hasta) })), catalogo()]
      : sus.estado === 'suspendida' && vale
      ? [titulo(t('fallo')), el('p', null, t('falloD', { dia: dia(sus.hasta) })), el('a.link.plan__otro', { href: 'https://www.paypal.com/myaccount/autopay/', rel: 'noopener', target: '_blank' }, t('falloPaypal'))]
      : vale ? [titulo(t('cancelada')), el('p', null, t('canceladaD', { dia: dia(sus.hasta) })), catalogo()]
        : [titulo(t('vencida', { dia: dia(sus.hasta) })), el('p', null, t(cobro ? 'vencidaD' : 'pru.finD'))];
    if (!cobro) return [...cabeza, !vale && /^mailto:/.test(cfg.contacto || '') && el('a.btn.btn--primary', { href: cfg.contacto }, t('pru.escribe'))];
    const [grupo, nota] = elegir(t(prueba || (aMano && vale) ? 'pru.seguir' : sus ? 'volver' : 'elige'));
    return [...cabeza, grupo,
      perfil && perfil.estado !== 'sin-solicitud'
        ? boton(t('conPaypal'), suscribir, vale && (prueba || aMano || sus.estado === 'cancelada') ? 'btn.btn--secondary' : 'btn.btn--primary', 'suscribir')
        : el('a.btn.btn--primary', { href: irACrear(), 'data-crear': true }, I.t('sus.solicitar')),
      (prueba || aMano) && vale && el('p.plan__nota', null, t('pru.cobro')), nota, el('p.plan__nota', null, t(perfil && perfil.estado !== 'sin-solicitud' ? 'seguro' : 'primeroCuenta')),
      !sus && el('a.link.plan__otro', { href: enlace('a1-en-el-cafe.html?probar=1') }, I.t('sus.muestra'))];
  }
  function pintar(foco) {
    /* profe aprobado a mano, sin suscripción: su acceso no vence y ve la tarjeta de siempre */
    const cortesia = lista && !confirmando && !sinConfirmar && perfil && (perfil.admin || perfil.estado === 'aprobado') && !sus;
    caja.hidden = !!cortesia; activa.hidden = !cortesia;
    if (cobro) document.querySelectorAll('.sus__lead').forEach(e => { e.dataset.i18n = 'sus.leadPago'; e.textContent = t('leadPago'); });
    caja.replaceChildren(el('p.plan__et', { id: 'h-plan' }, I.t('sus.plan')),
      aviso ? el('p.sus-aviso' + (aviso[1] ? '.sus-aviso--mal' : ''), { role: aviso[1] ? 'alert' : 'status', tabindex: '-1' }, t(aviso[0])) : '', ...contenido().filter(Boolean));
    const f = foco && caja.querySelector(foco); if (f) f.focus();
  }

  if (!cobro) {
    window.LA.estado().then(r => {
      perfil = r.perfil; sus = perfil && !perfil.admin && perfil.estado === 'aprobado' ? perfil.sus : null;
      if (!sus) return;
      lista = true; confirmando = false; aviso = null; pintar();
      document.addEventListener('la:idioma', () => pintar());
    }).catch(e => console.warn(e));
    return;
  }
  pintar();
  document.addEventListener('la:idioma', () => pintar());
  (async () => {
    try {
      perfil = (await window.LA.estado()).perfil;
      if (perfil && perfil.estado !== 'sin-solicitud') await leer();
    } catch (e) { console.warn(e); aviso = ['err.red', 'mal']; }
    lista = true;
    if (confirmando && perfil) return confirmar();
    confirmando = false; pintar();
  })();
})();
