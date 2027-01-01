/** Servicio de cobro (servicio/pagos/worker.js) con PayPal, Google y Firebase simulados, y la regla de vencimiento. */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { generateKeyPairSync } from 'node:crypto';
import servicio, { sumar, GRACIA } from '../../servicio/pagos/worker.js';
import { RtdbRulesEvaluator } from './helpers/rtdb-rules.mjs';

const DIA = 86400000, AHORA = Date.parse('2027-03-10T12:00:00Z');
const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const SA = JSON.stringify({ client_email: 'x@y.iam', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) });
const env = { PAYPAL_API: 'https://paypal.test', PAYPAL_CLIENT_ID: 'a', PAYPAL_SECRET: 'b', PAYPAL_WEBHOOK_ID: 'W1', PLAN_MENSUAL: 'P-MES,P-MESVIEJO', PLAN_ANUAL: 'P-ANO',
  ORIGENES: 'https://sitio.test', FIREBASE_DB: 'https://db.test', FIREBASE_API_KEY: 'k', FIREBASE_SA: SA };
const iso = t => new Date(t).toISOString();

let bd, subs, cobros, ventas, creadas, canceladas, firma, avisado;
const reloj = Date.now, red = globalThis.fetch;
const leer = r => r.split('/').filter(Boolean).reduce((o, k) => (o == null ? null : o[k] ?? null), bd);
const poner = (r, v) => { const l = r.split('/'), u = l.pop(); l.reduce((o, k) => (o[k] ??= {}), bd)[u] = v; };
test.beforeEach(() => {
  Date.now = () => AHORA;
  bd = { profes: { ana: { nombre: 'Ana', estado: 'pendiente' }, bea: { nombre: 'Bea', estado: 'aprobado' }, rita: { estado: 'rechazado' } } };
  subs = {}; cobros = {}; ventas = {}; creadas = []; canceladas = []; firma = 'SUCCESS'; avisado = null;
  globalThis.fetch = async (url, o = {}) => {
    const u = new URL(url), ok = (x, s = 200) => new Response(s === 204 ? null : JSON.stringify(x), { status: s });
    if (u.host === 'oauth2.googleapis.com' || u.pathname === '/v1/oauth2/token') return ok({ access_token: 't' });
    if (u.host === 'identitytoolkit.googleapis.com') {
      const { idToken } = JSON.parse(o.body);
      return idToken === 'anonimo' ? ok({ users: [{ localId: 'anon' }] }) : idToken === 'malo' ? ok({}, 400) : ok({ users: [{ localId: idToken, email: idToken + '@x.co' }] });
    }
    if (u.host === 'db.test') {
      const r = decodeURIComponent(u.pathname).replace(/^\/|\.json$/g, '');
      if (o.method === 'PATCH') { Object.entries(JSON.parse(o.body)).forEach(([k, v]) => poner(k, v)); return ok({}); }
      return ok(leer(r));
    }
    if (u.pathname.endsWith('/verify-webhook-signature')) { avisado = o.body; return ok({ verification_status: firma }); }
    if (u.pathname === '/v1/billing/subscriptions') {
      const b = JSON.parse(o.body); creadas.push(b);
      return ok({ id: 'I-NUEVA', links: [{ rel: 'approve', href: 'https://paypal.test/aprobar' }] }, 201);
    }
    const m = u.pathname.match(/^\/v1\/billing\/subscriptions\/([^/]+)(\/\w+)?$/);
    if (m && m[2] === '/cancel') { canceladas.push(m[1]); subs[m[1]].status = 'CANCELLED'; return ok(null, 204); }
    if (m && m[2] === '/transactions') return ok({ transactions: cobros[m[1]] || [] });
    if (m) return subs[m[1]] ? ok(subs[m[1]]) : ok({}, 404);
    const v = u.pathname.match(/^\/v1\/payments\/sale\/(.+)$/);
    if (v) return ok(ventas[v[1]] || {}, ventas[v[1]] ? 200 : 404);
    throw new Error('ruta sin simular: ' + url);
  };
});
test.afterEach(() => { Date.now = reloj; globalThis.fetch = red; });

const sub = (id, uid, pago, extra = {}) => {
  const t = pago ?? AHORA;
  subs[id] = { id, custom_id: uid, plan_id: 'P-MES', status: 'ACTIVE', create_time: iso(t), start_time: iso(t), billing_info: pago === undefined ? {} : { last_payment: { time: iso(pago), amount: { value: '12.0', currency_code: 'USD' } } }, ...extra };
  if (pago !== undefined) cobros[id] = [{ id: 'T' + id, status: 'COMPLETED', time: iso(pago) }];
};
const pedir = async (ruta, quien, cuerpo = {}, origen = 'https://sitio.test') => {
  const r = await servicio.fetch(new Request('https://s.test' + ruta, { method: 'POST', body: JSON.stringify(cuerpo), headers: { ...(quien ? { Authorization: 'Bearer ' + quien } : {}), Origin: origen } }), env);
  return { estado: r.status, origen: r.headers.get('Access-Control-Allow-Origin'), ...(await r.json()) };
};
const avisar = async (tipo, recurso) => (await servicio.fetch(new Request('https://s.test/paypal', { method: 'POST', body: JSON.stringify({ event_type: tipo, resource: recurso }, null, 1) }), env)).status;

test('sumar: meses cortos y años', () => {
  assert.equal(iso(sumar(Date.parse('2027-01-31T10:00:00Z'), 'mensual')), '2027-02-28T10:00:00.000Z');
  assert.equal(iso(sumar(Date.parse('2028-02-29T10:00:00Z'), 'anual')), '2029-02-28T10:00:00.000Z');
  assert.equal(iso(sumar(Date.parse('2027-12-15T10:00:00Z'), 'mensual')), '2028-01-15T10:00:00.000Z');
});

test('pago: el profe pendiente queda aprobado, con su fecha; repetir el aviso no cambia nada', async () => {
  sub('I-1', 'ana', AHORA);
  assert.equal(await avisar('PAYMENT.SALE.COMPLETED', { id: 'V1', billing_agreement_id: 'I-1' }), 200);
  const s = bd.suscripciones.ana, fin = sumar(AHORA, 'mensual');
  assert.deepEqual([s.sub, s.plan, s.estado, s.pagadoHasta, s.hasta], ['I-1', 'mensual', 'activa', fin, fin + GRACIA]);
  assert.equal(bd.profes.ana.estado, 'aprobado');
  assert.equal(await avisar('BILLING.SUBSCRIPTION.ACTIVATED', { id: 'I-1' }), 200);
  assert.deepEqual(bd.suscripciones.ana, s);
});

test('plan anual y planes de un precio anterior', async () => {
  sub('I-1', 'ana', AHORA, { plan_id: 'P-ANO' }); sub('I-2', 'bea', AHORA, { plan_id: 'P-MESVIEJO' });
  await avisar('BILLING.SUBSCRIPTION.ACTIVATED', { id: 'I-1' }); await avisar('BILLING.SUBSCRIPTION.ACTIVATED', { id: 'I-2' });
  assert.equal(bd.suscripciones.ana.pagadoHasta, sumar(AHORA, 'anual'));
  assert.equal(bd.suscripciones.bea.plan, 'mensual');
});

test('no dan acceso: sin aprobar, sin cobro, plan ajeno, precio cambiado, profe rechazado', async () => {
  sub('I-1', 'ana', undefined, { status: 'APPROVAL_PENDING' }); sub('I-2', 'ana', undefined);
  sub('I-3', 'ana', AHORA, { plan_id: 'P-OTRO' }); sub('I-4', 'ana', AHORA, { plan_overridden: true });
  for (const id of ['I-1', 'I-2', 'I-3', 'I-4']) await avisar('BILLING.SUBSCRIPTION.ACTIVATED', { id });
  assert.equal(bd.suscripciones, undefined); assert.equal(bd.profes.ana.estado, 'pendiente');
  sub('I-5', 'rita', AHORA); await avisar('BILLING.SUBSCRIPTION.ACTIVATED', { id: 'I-5' });
  assert.equal(bd.profes.rita.estado, 'rechazado');
});

test('aviso con firma falsa o sin JSON: no toca nada, y el cuerpo se reenvía intacto', async () => {
  sub('I-1', 'ana', AHORA); firma = 'FAILURE';
  assert.equal(await avisar('BILLING.SUBSCRIPTION.ACTIVATED', { id: 'I-1' }), 400);
  assert.equal(bd.suscripciones, undefined);
  assert.ok(avisado.includes('"webhook_event":{\n "event_type"'));
  assert.equal((await servicio.fetch(new Request('https://s.test/paypal', { method: 'POST', body: 'x' }), env)).status, 400);
});

test('cancelar: sigue hasta el último día pagado, sin días de más', async () => {
  const pago = AHORA - 10 * DIA; sub('I-1', 'bea', pago);
  await pedir('/sincronizar', 'bea', { sub: 'I-1' });
  const r = await pedir('/cancelar', 'bea');
  assert.deepEqual([r.estado, r.hasta, canceladas], ['cancelada', sumar(pago, 'mensual'), ['I-1']]);
});

test('cobro fallido: conserva los días de gracia desde el último pago', async () => {
  const pago = AHORA - 33 * DIA; sub('I-1', 'bea', pago, { status: 'SUSPENDED' });
  const r = await pedir('/sincronizar', 'bea', { sub: 'I-1' });
  assert.deepEqual([r.estado, r.hasta], ['suspendida', sumar(pago, 'mensual') + GRACIA]);
});

test('reembolso: el cobro devuelto deja de dar acceso', async () => {
  const pago = AHORA - 8 * DIA; sub('I-1', 'bea', pago, { status: 'CANCELLED' });
  await pedir('/sincronizar', 'bea', { sub: 'I-1' });
  assert.ok(bd.suscripciones.bea.hasta > AHORA);
  cobros['I-1'][0].status = 'REFUNDED'; ventas.V1 = { billing_agreement_id: 'I-1' };
  assert.equal(await avisar('PAYMENT.SALE.REFUNDED', { id: 'R1', sale_id: 'V1' }), 200);
  assert.equal(bd.suscripciones.bea.hasta, pago);
});

test('crear: sesión obligatoria, plan válido, ficha propia y una sola suscripción activa', async () => {
  assert.equal((await pedir('/crear', null, { plan: 'mensual' })).error, 'sin-sesion');
  assert.equal((await pedir('/crear', 'anonimo', { plan: 'mensual' })).error, 'sin-sesion');
  assert.equal((await pedir('/crear', 'malo', { plan: 'mensual' })).error, 'sin-sesion');
  assert.equal((await pedir('/crear', 'nadie', { plan: 'mensual' })).error, 'sin-ficha');
  assert.equal((await pedir('/crear', 'rita', { plan: 'mensual' })).error, 'rechazado');
  assert.equal((await pedir('/crear', 'ana', { plan: 'gratis' })).error, 'plan');
  const r = await pedir('/crear', 'ana', { plan: 'anual' });
  assert.equal(r.ir, 'https://paypal.test/aprobar'); assert.equal(r.origen, 'https://sitio.test');
  assert.deepEqual([creadas[0].plan_id, creadas[0].custom_id, creadas[0].start_time], ['P-ANO', 'ana', undefined]);
  sub('I-1', 'ana', AHORA); await pedir('/sincronizar', 'ana', { sub: 'I-1' });
  assert.equal((await pedir('/crear', 'ana', { plan: 'anual' })).error, 'ya-activa');
  assert.equal((await pedir('/crear', 'ana', { plan: 'mensual' }, 'https://otro.test')).origen, null);
});

test('volver antes de que venza: el primer cobro empieza cuando acaba lo pagado', async () => {
  const pago = AHORA - 10 * DIA, fin = sumar(pago, 'mensual'); sub('I-1', 'bea', pago, { status: 'CANCELLED' });
  await pedir('/sincronizar', 'bea', { sub: 'I-1' });
  await pedir('/crear', 'bea', { plan: 'anual' });
  assert.equal(creadas[0].start_time, iso(fin));
  sub('I-NUEVA', 'bea', undefined, { plan_id: 'P-ANO', start_time: iso(fin) });
  const r = await pedir('/sincronizar', 'bea', { sub: 'I-NUEVA' });
  assert.deepEqual([r.sub, r.pagadoHasta, r.hasta], ['I-NUEVA', fin, fin + GRACIA]);
  /* un aviso atrasado de la anterior no la pisa */
  await avisar('BILLING.SUBSCRIPTION.CANCELLED', { id: 'I-1' });
  assert.equal(bd.suscripciones.bea.sub, 'I-NUEVA');
});

test('suspendida que vuelve a pagar: la anterior se cancela primero', async () => {
  sub('I-1', 'bea', AHORA - 40 * DIA, { status: 'SUSPENDED' }); await pedir('/sincronizar', 'bea', { sub: 'I-1' });
  await pedir('/crear', 'bea', { plan: 'mensual' });
  assert.deepEqual(canceladas, ['I-1']); assert.equal(creadas.length, 1);
});

test('dos pagos aprobados a la vez: la segunda suscripción se cancela', async () => {
  sub('I-1', 'bea', AHORA - DIA); sub('I-2', 'bea', AHORA);
  await pedir('/sincronizar', 'bea', { sub: 'I-1' }); await pedir('/sincronizar', 'bea', { sub: 'I-2' });
  assert.deepEqual(canceladas, ['I-2']); assert.equal(bd.suscripciones.bea.sub, 'I-1');
});

test('nadie ve ni usa la suscripción de otro', async () => {
  sub('I-1', 'ana', AHORA);
  const r = await pedir('/sincronizar', 'bea', { sub: 'I-1' });
  assert.equal(r.sub, undefined); assert.equal(bd.suscripciones, undefined);
  assert.equal((await pedir('/sincronizar', 'bea', { sub: '../../x' })).sub, undefined);
});

/* ---------- la regla en la base ---------- */
const reglas = RtdbRulesEvaluator.fromRepo(path.resolve(import.meta.dirname, '..', '..'));
const ANA = { uid: 'ana', isAnonymous: false, provider: 'google.com' };
const datos = hasta => ({ admins: { jefe: true }, profes: { ana: { nombre: 'Ana', correo: 'a@x.co', estado: 'aprobado' } }, claves: { 'a2-x': 'k'.repeat(44) },
  ...(hasta ? { suscripciones: { ana: { hasta } } } : {}), tareasPorProfe: { ana: { t1: true } } });
test('regla: vigente o de cortesía abre tableros y salas; vencida no, pero conserva sus estudiantes y tareas', () => {
  const ver = (d, r, a = ANA) => reglas.canRead(r, a, d), sala = d => reglas.canWrite('salas/s123456789/dueno', 'ana', ANA, d);
  for (const [d, abre] of [[datos(), true], [datos(AHORA + 1), true], [datos(AHORA - 1), false]]) {
    assert.equal(!!(ver(d, 'claves/a2-x').allowed ?? ver(d, 'claves/a2-x')), abre);
    assert.equal(!!(sala(d).allowed ?? sala(d)), abre);
    const t = ver(d, 'tareasPorProfe/ana'); assert.equal(!!(t.allowed ?? t), true);
  }
});
test('regla: la administración abre la prueba de 15 días, una vez, y nunca más larga', () => {
  const JEFE = { uid: 'jefe', isAnonymous: false, provider: 'google.com' }, DIA15 = 15 * 86400000, ya = Date.now();
  const reg = (mas = {}) => ({ plan: 'prueba', estado: 'prueba', hasta: ya + DIA15, actualizado: ya, ...mas });
  const puede = (v, a, d) => { const r = reglas.canWrite('suscripciones/ana', v, a, d); return !!(r.allowed ?? r); };
  assert.equal(puede(reg(), JEFE, datos()), true);
  assert.equal(puede(reg(), ANA, datos()), false, 'el profe no se la da');
  assert.equal(puede(reg({ hasta: ya + DIA15 * 2 }), JEFE, datos()), false, 'ni un mes');
  assert.equal(puede(reg({ plan: 'anual' }), JEFE, datos()), false, 'un plan pagado a mano va marcado como «manual»');
  const mano = reg({ plan: 'anual', estado: 'manual', hasta: ya + 380 * 86400000 });
  assert.equal(puede(mano, JEFE, datos()), true, 'anotar un pago'); assert.equal(puede(mano, ANA, datos()), false, 'el profe no anota su pago');
  assert.equal(puede(reg({ estado: 'manual' }), JEFE, datos()), false); assert.equal(puede({ ...mano, hasta: ya + 900 * 86400000 }, JEFE, datos()), false);
  const conPrueba = { ...datos(), suscripciones: { ana: reg({ actualizado: ya }) } }, pagada = { ...datos(), suscripciones: { ana: { sub: 'I-1', plan: 'mensual', estado: 'activa', hasta: ya + 1 } } };
  assert.equal(puede(null, JEFE, conPrueba), true, 'dejar sin vencimiento'); assert.equal(puede(null, ANA, conPrueba), false, 'el profe no se quita el límite');
  assert.equal(puede(mano, JEFE, pagada), false, 'ni se cambia'); assert.equal(puede(null, JEFE, pagada), false, 'una suscripción pagada no se borra desde la página');
  const t = a => { const r = reglas.canRead('suscripciones', a, conPrueba); return !!(r.allowed ?? r); };
  assert.equal(t(JEFE), true); assert.equal(t(ANA), false);
});
test('quien paga durante la prueba no pierde días: el primer cobro es cuando termina', async () => {
  const fin = Date.now() + 10 * 86400000;
  bd.suscripciones = { ana: { plan: 'prueba', estado: 'prueba', hasta: fin, actualizado: Date.now() } };
  const r = await pedir('/crear', 'ana', { plan: 'mensual' });
  assert.ok(r.ir, JSON.stringify(r)); assert.equal(Date.parse(creadas.at(-1).start_time), fin);
  assert.equal((await pedir('/cancelar', 'ana')).error, 'sin-suscripcion');
});
test('regla: nadie se da días a sí mismo, ni lee los de otro', () => {
  const d = datos(AHORA - 1), w = reglas.canWrite('suscripciones/ana/hasta', AHORA * 2, ANA, d), r = reglas.canRead('suscripciones/ana', { ...ANA, uid: 'otro' }, d);
  assert.equal(!!(w.allowed ?? w), false); assert.equal(!!(r.allowed ?? r), false);
  const p = reglas.canRead('suscripciones/ana', ANA, d); assert.equal(!!(p.allowed ?? p), true);
});
