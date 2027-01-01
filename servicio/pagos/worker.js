/* servicio/pagos/worker.js · Lingua's Academy
   Servicio de cobro (Cloudflare Worker). Une PayPal con el acceso de los profes:
     POST /crear        {plan}  el profe (con su sesión de Firebase) empieza una suscripción; devuelve la página de PayPal
     POST /sincronizar          vuelve a mirar en PayPal la suscripción del profe (al regresar del pago)
     POST /cancelar             cancela la renovación; el acceso sigue hasta el último día pagado
     POST /paypal               avisos de PayPal (webhook), con la firma comprobada

   Lo que escribe en Firebase, y nadie más puede escribir (database.rules.json):
     suscripciones/<uid>  { sub, plan, estado, hasta, pagadoHasta, desde, actualizado }
   «hasta» es el momento en que se cierra el acceso. Nunca sale del aviso: siempre se calcula con lo que
   PayPal responde en ese instante, así un aviso repetido, atrasado o en desorden no cambia el resultado.
   Aquí no pasan ni se guardan datos de tarjetas. */

const DIA = 86400000;
/* Si un cobro falla, PayPal lo reintenta: el profe conserva el acceso estos días para arreglar su tarjeta */
export const GRACIA = 6 * DIA;

class Falla extends Error { constructor(estado, codigo) { super(codigo); this.estado = estado; this.codigo = codigo; } }
const lista = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);

/* Un mes o un año después, sin saltarse meses cortos (31 ene + 1 mes = 28 feb) */
export function sumar(t, plan) {
  const d = new Date(t), dia = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + (plan === 'anual' ? 12 : 1));
  d.setUTCDate(Math.min(dia, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
  return d.getTime();
}

/* PLAN_MENSUAL y PLAN_ANUAL pueden llevar varios códigos: el primero es el que se vende hoy;
   los demás, los de precios anteriores que alguien sigue pagando. */
export function planDe(env, id) {
  return lista(env.PLAN_MENSUAL).includes(id) ? 'mensual' : lista(env.PLAN_ANUAL).includes(id) ? 'anual' : null;
}

/* De lo que dice PayPal al acceso. s: suscripción; pagos: sus cobros recientes. null = no da acceso ni cambia nada. */
export function calcular(s, pagos, plan) {
  const ESTADO = { ACTIVE: 'activa', SUSPENDED: 'suspendida', CANCELLED: 'cancelada', EXPIRED: 'cancelada' };
  const estado = ESTADO[s.status];
  if (!estado || !plan || s.plan_overridden === true) return null;
  const inicio = Date.parse(s.start_time), ultimo = Date.parse(((s.billing_info || {}).last_payment || {}).time);
  let pagadoHasta;
  if (ultimo) {
    const reciente = [...pagos].filter(p => /^(COMPLETED|PARTIALLY_REFUNDED|REFUNDED)$/.test(p.status))
      .sort((a, b) => Date.parse(b.time) - Date.parse(a.time))[0];
    /* un cobro devuelto no da días */
    pagadoHasta = reciente && reciente.status === 'REFUNDED' ? Date.parse(reciente.time) : sumar(ultimo, plan);
  } else if (inicio - Date.parse(s.create_time) > DIA) {
    /* volvió antes de que terminara lo ya pagado: /crear puso el primer cobro justo en ese día */
    pagadoHasta = inicio;
  } else return null;
  return { estado, plan, pagadoHasta, hasta: pagadoHasta + (estado === 'cancelada' ? 0 : GRACIA) };
}

/* ---------- PayPal ---------- */
async function paypal(env, ruta, opciones = {}) {
  const r = await fetch(env.PAYPAL_API + '/v1/oauth2/token', {
    method: 'POST', body: 'grant_type=client_credentials',
    headers: { Authorization: 'Basic ' + btoa(env.PAYPAL_CLIENT_ID + ':' + env.PAYPAL_SECRET), 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  if (!r.ok) throw new Falla(502, 'paypal');
  const { access_token } = await r.json();
  const x = await fetch(env.PAYPAL_API + ruta, { ...opciones, headers: { Authorization: 'Bearer ' + access_token, 'Content-Type': 'application/json', ...opciones.headers } });
  if (x.status === 404) return null;
  if (!x.ok) { console.error('paypal', ruta.split('?')[0], x.status, await x.text()); throw new Falla(502, 'paypal'); }
  return x.status === 204 ? {} : x.json();
}
const cancelarEnPaypal = (env, sub) => paypal(env, '/v1/billing/subscriptions/' + sub + '/cancel', { method: 'POST', body: JSON.stringify({ reason: 'Cancelada por el profesor' }) });

/* ---------- Firebase (con la cuenta de servicio, que no pasa por las reglas) ---------- */
const b64u = b => btoa(typeof b === 'string' ? b : String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function permisoGoogle(env) {
  const sa = JSON.parse(env.FIREBASE_SA), ahora = Math.floor(Date.now() / 1000);
  const texto = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64u(JSON.stringify({
    iss: sa.client_email, aud: 'https://oauth2.googleapis.com/token', iat: ahora, exp: ahora + 600,
    scope: 'https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email'
  }));
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----|\s/g, '')), c => c.charCodeAt(0));
  const llave = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const firma = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', llave, new TextEncoder().encode(texto));
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=' + encodeURIComponent('urn:ietf:params:oauth:grant-type:jwt-bearer') + '&assertion=' + texto + '.' + b64u(firma)
  });
  if (!r.ok) throw new Falla(502, 'firebase');
  return (await r.json()).access_token;
}
async function base(env, ruta, cambios) {
  const r = await fetch(env.FIREBASE_DB + '/' + ruta + '.json', {
    method: cambios ? 'PATCH' : 'GET', body: cambios ? JSON.stringify(cambios) : undefined,
    headers: { Authorization: 'Bearer ' + await permisoGoogle(env) }
  });
  if (!r.ok) throw new Falla(502, 'firebase');
  return r.json();
}

/* ¿Quién llama? Google comprueba la sesión; las cuentas anónimas (visitantes, salas) no tienen correo y no pasan */
async function quien(env, req) {
  const idToken = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
  if (!idToken) throw new Falla(401, 'sin-sesion');
  const r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + env.FIREBASE_API_KEY, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken })
  });
  const u = r.ok ? ((await r.json()).users || [])[0] : null;
  if (!u || !u.email || u.disabled) throw new Falla(401, 'sin-sesion');
  return u.localId;
}

/* ---------- Lo que hace cada camino ---------- */
/* Mira la suscripción en PayPal y deja el acceso al día. Devuelve lo que quedó guardado. */
export async function sincronizar(env, sub, uidEsperado) {
  const s = /^I-[A-Z0-9]+$/.test(sub || '') ? await paypal(env, '/v1/billing/subscriptions/' + sub) : null;
  const uid = s && s.custom_id;
  if (!uid || !/^[A-Za-z0-9]{1,128}$/.test(uid) || (uidEsperado && uid !== uidEsperado)) return null;
  const ultimo = Date.parse(((s.billing_info || {}).last_payment || {}).time);
  const pagos = ultimo ? ((await paypal(env, '/v1/billing/subscriptions/' + sub + '/transactions?start_time=' + new Date(ultimo - DIA).toISOString() + '&end_time=' + new Date().toISOString())) || {}).transactions || [] : [];
  const n = calcular(s, pagos, planDe(env, s.plan_id));
  const [antes, estado] = await Promise.all([base(env, 'suscripciones/' + uid), base(env, 'profes/' + uid + '/estado')]);
  /* aprobó dos veces el pago (dos pestañas): la segunda se cancela para que no cobre cada mes; su cobro se devuelve a mano */
  if (n && n.estado === 'activa' && antes && antes.sub !== sub && antes.estado === 'activa') {
    console.error('suscripción doble, revisar devolución', sub);
    await cancelarEnPaypal(env, sub);
    return antes;
  }
  /* sin ficha (cuenta eliminada) no se guarda nada; una suscripción vieja no pisa a la nueva */
  if (!n || !estado || (antes && antes.sub !== sub && antes.hasta >= n.hasta)) return antes;
  const queda = { sub, ...n, desde: (antes && antes.sub === sub && antes.desde) || Date.now(), actualizado: Date.now() };
  const cambios = { ['suscripciones/' + uid]: queda };
  if (estado === 'pendiente' && n.hasta > Date.now()) cambios['profes/' + uid + '/estado'] = 'aprobado';
  await base(env, '', cambios);
  return queda;
}

async function crear(env, uid, { plan }) {
  const planId = lista(plan === 'anual' ? env.PLAN_ANUAL : plan === 'mensual' ? env.PLAN_MENSUAL : '')[0];
  if (!planId) throw new Falla(400, 'plan');
  const [estado, guardada] = await Promise.all([base(env, 'profes/' + uid + '/estado'), base(env, 'suscripciones/' + uid)]);
  if (!estado) throw new Falla(403, 'sin-ficha');
  if (estado === 'rechazado') throw new Falla(403, 'rechazado');
  const s = guardada ? await sincronizar(env, guardada.sub, uid) || guardada : null;
  if (s && s.estado === 'activa') throw new Falla(409, 'ya-activa');
  /* si paga durante la prueba gratis, o con un pago a mano vigente, el primer cobro empieza cuando eso termina */
  const cubierto = s ? s.pagadoHasta || (s.sub ? 0 : s.hasta) : 0;
  /* la suspendida (cobro fallido) se cierra antes, para que nunca haya dos cobrando */
  if (s && s.estado === 'suspendida') await cancelarEnPaypal(env, s.sub);
  const volver = lista(env.ORIGENES)[0] + '/suscripcion.html?pago=';
  const r = await paypal(env, '/v1/billing/subscriptions', { method: 'POST', body: JSON.stringify({
    plan_id: planId, custom_id: uid,
    ...(cubierto > Date.now() + 2 * DIA ? { start_time: new Date(cubierto).toISOString() } : {}),
    application_context: { brand_name: "Lingua's Academy", shipping_preference: 'NO_SHIPPING', user_action: 'SUBSCRIBE_NOW', return_url: volver + 'listo', cancel_url: volver + 'no' }
  }) });
  const enlace = ((r && r.links) || []).find(l => l.rel === 'approve');
  if (!enlace) throw new Falla(502, 'paypal');
  return { ir: enlace.href };
}

async function cancelar(env, uid) {
  const s = await base(env, 'suscripciones/' + uid);
  if (!s || !s.sub) throw new Falla(404, 'sin-suscripcion');
  if (s.estado !== 'cancelada') await cancelarEnPaypal(env, s.sub);
  return sincronizar(env, s.sub, uid);
}

async function aviso(env, req) {
  const crudo = await req.text(), c = k => req.headers.get('paypal-' + k) || '';
  /* el aviso se reenvía tal como llegó: si se vuelve a escribir el JSON, la firma ya no coincide */
  const datos = JSON.stringify({ auth_algo: c('auth-algo'), cert_url: c('cert-url'), transmission_id: c('transmission-id'), transmission_sig: c('transmission-sig'), transmission_time: c('transmission-time'), webhook_id: env.PAYPAL_WEBHOOK_ID });
  let e;
  try { e = JSON.parse(crudo); } catch (x) { throw new Falla(400, 'aviso'); }
  const v = await paypal(env, '/v1/notifications/verify-webhook-signature', { method: 'POST', body: datos.slice(0, -1) + ',"webhook_event":' + crudo + '}' });
  if (!v || v.verification_status !== 'SUCCESS') throw new Falla(400, 'firma');
  const r = e.resource || {};
  let sub = /^BILLING\.SUBSCRIPTION\./.test(e.event_type) ? r.id : r.billing_agreement_id;
  if (!sub && r.sale_id) sub = ((await paypal(env, '/v1/payments/sale/' + encodeURIComponent(r.sale_id))) || {}).billing_agreement_id;
  if (sub) await sincronizar(env, sub);
  return { ok: true };
}

export default {
  async fetch(req, env) {
    const origen = req.headers.get('Origin'), permitido = lista(env.ORIGENES).includes(origen);
    const cabeceras = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', Vary: 'Origin',
      ...(permitido ? { 'Access-Control-Allow-Origin': origen, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'POST' } : {}) };
    const responder = (o, estado = 200) => new Response(JSON.stringify(o), { status: estado, headers: cabeceras });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cabeceras });
    try {
      const ruta = new URL(req.url).pathname;
      if (req.method !== 'POST') throw new Falla(404, 'ruta');
      if (ruta === '/paypal') return responder(await aviso(env, req));
      if (!/^\/(crear|sincronizar|cancelar)$/.test(ruta)) throw new Falla(404, 'ruta');
      const uid = await quien(env, req);
      const cuerpo = await req.json().catch(() => ({})) || {};
      if (ruta === '/crear') return responder(await crear(env, uid, cuerpo));
      if (ruta === '/cancelar') return responder(await cancelar(env, uid));
      /* al volver de PayPal la dirección trae el código de la suscripción nueva; si no, la guardada */
      const sub = cuerpo.sub || (await base(env, 'suscripciones/' + uid) || {}).sub;
      return responder((await sincronizar(env, sub, uid)) || {});
    } catch (x) {
      if (!(x instanceof Falla)) console.error(x);
      return responder({ error: x.codigo || 'interno' }, x.estado || 500);
    }
  }
};
