/* =====================================================================
   espacio.js · Lingua's Academy
   Datos del espacio del profe (panel.html) y del perfil del estudiante
   (estudiantes.html): window.LA_ESPACIO. Usa LA.app() de auth.js.

   Rutas (reglas en database.rules.json):
     invitaciones/<codigo>        { profe, nombreProfe, creada }
     invitacionDe/<uidProfe>      <codigo> vigente
     estudiantes/<uidEst>         { nombre, creado, invitacion, profes: { <uidProfe>: true } }
     alumnos/<uidProfe>/<uidEst>  { nombre, unido, idioma?, nivel? }
     grupos/<uidProfe>/<id>       { nombre, estudiantes: { <uidEst>: true } }
     clases/<uidProfe>/<id>       { inicio, zona, tablero, estudiantes, grupo?, sala?, hecha?, nota? }
     clasesDe/<uidEst>/<uidProfe>/<id>  true
     notas/<uidProfe>/<uidEst>    texto privado del profe
   ===================================================================== */
(() => {
  'use strict';

  const ABC = '0123456789abcdefghijklmnopqrstuvwxyz';
  function azar(n) {
    const b = new Uint8Array(n);
    crypto.getRandomValues(b);
    return Array.from(b, x => ABC[x % 36]).join('');
  }
  const id10 = () => azar(10);

  async function F() { return window.LA.app(); }
  async function yo() { const f = await F(); const u = f.auth.currentUser; if (!u) throw new Error('sin-sesion'); return { f, uid: u.uid, u }; }
  const leer = async (f, ruta) => (await f.db.ref(ruta).once('value')).val();
  const ordenar = (l, campo) => l.sort((a, b) => String(a[campo] || '').localeCompare(String(b[campo] || ''), 'es', { sensitivity: 'base' }));
  const enlaceInvitacion = codigo => new URL('estudiantes.html?invita=' + codigo, location.href).href;

  /* ---------- invitación (profe) ---------- */
  async function nuevaInvitacion() {
    const { f, uid, u } = await yo();
    const vieja = await leer(f, 'invitacionDe/' + uid);
    const ficha = await leer(f, 'profes/' + uid + '/nombre').catch(() => null);
    const nombreProfe = String(ficha || u.displayName || 'Profe').trim().slice(0, 80) || 'Profe';
    const codigo = azar(12);
    await f.db.ref('invitaciones/' + codigo).set({ profe: uid, nombreProfe, creada: f.TS });
    await f.db.ref('invitacionDe/' + uid).set(codigo);
    if (vieja && vieja !== codigo) await f.db.ref('invitaciones/' + vieja).remove().catch(() => {});
    return { codigo, enlace: enlaceInvitacion(codigo) };
  }
  async function invitacion() {
    const { f, uid } = await yo();
    const codigo = await leer(f, 'invitacionDe/' + uid);
    if (codigo && await leer(f, 'invitaciones/' + codigo)) return { codigo, enlace: enlaceInvitacion(codigo) };
    return nuevaInvitacion();
  }

  /* ---------- estudiantes del profe ---------- */
  async function alumnos() {
    const { f, uid } = await yo();
    const v = await leer(f, 'alumnos/' + uid) || {};
    return ordenar(Object.entries(v).map(([k, a]) => Object.assign({ uid: k }, a)), 'nombre');
  }
  async function actualizarAlumno(uidEst, cambios) {
    const { f, uid } = await yo();
    const o = {};
    for (const k of ['idioma', 'nivel']) if (k in (cambios || {})) o[k] = cambios[k] || null;
    await f.db.ref('alumnos/' + uid + '/' + uidEst).update(o);
  }
  /* El estudiante deja de estar en la lista y de ver las clases de este profe; las de otros profes siguen */
  async function quitarAlumno(uidEst) {
    const { f, uid } = await yo();
    await f.db.ref('alumnos/' + uid + '/' + uidEst).remove();
    await f.db.ref('clasesDe/' + uidEst + '/' + uid).remove().catch(() => {});
  }

  /* ---------- estudiante ---------- */
  const COD12 = /^[0-9a-z]{12}$/;
  const vencida = () => new Error('invitacion-vencida');
  const denegado = e => /permission/i.test((e && (e.code || e.message)) || '');

  /* Une al estudiante con el profe de la invitación. Pide entrar con Google si no hay sesión.
     Orden (lo exigen las reglas): su ficha con el código, la lista del profe, el profe en su ficha. */
  async function unirse(codigo) {
    if (!COD12.test(codigo || '')) throw vencida();
    let f = await F(), u = f.auth.currentUser;
    if (!u || u.isAnonymous) {
      await window.LA.conGoogle();
      f = await F(); u = f.auth.currentUser;
      if (!u || u.isAnonymous) throw new Error('sin-sesion');
    }
    const inv = await leer(f, 'invitaciones/' + codigo);
    if (!inv || !inv.profe) throw vencida();
    const profe = inv.profe, nombreProfe = String(inv.nombreProfe || '').slice(0, 80);
    const r = { profe, nombreProfe };
    const marcar = () => f.db.ref('estudiantes/' + u.uid + '/profes/' + profe).set(nombreProfe || true);
    if (await leer(f, 'alumnos/' + profe + '/' + u.uid)) { await marcar(); return r; }
    const nombre = String(u.displayName || (u.email || '').split('@')[0] || '').trim().slice(0, 80) || '—';
    if (await leer(f, 'estudiantes/' + u.uid)) await f.db.ref('estudiantes/' + u.uid + '/invitacion').set(codigo);
    else await f.db.ref('estudiantes/' + u.uid).set({ nombre, creado: f.TS, invitacion: codigo });
    try { await f.db.ref('alumnos/' + profe + '/' + u.uid).set({ nombre, unido: f.TS }); }
    catch (e) { if (denegado(e)) throw vencida(); throw e; }
    await marcar();
    return r;
  }

  /* Sus profes: solo los que lo siguen teniendo en su lista */
  async function misProfes(f, uid, est) {
    const l = await Promise.all(Object.entries((est && est.profes) || {}).map(async ([p, v]) =>
      (await leer(f, 'alumnos/' + p + '/' + uid).catch(() => null)) ? { uid: p, nombre: typeof v === 'string' ? v : '' } : null));
    return ordenar(l.filter(Boolean), 'nombre');
  }
  async function miPerfil() {
    const { f, uid } = await yo();
    const est = await leer(f, 'estudiantes/' + uid).catch(() => null);
    if (!est) return null;
    return { nombre: est.nombre || '', profes: await misProfes(f, uid, est) };
  }
  async function dejarProfe(uidProfe) {
    const { f, uid } = await yo();
    await f.db.ref('alumnos/' + uidProfe + '/' + uid).remove();
    await f.db.ref('estudiantes/' + uid + '/profes/' + uidProfe).remove();
  }

  window.LA_ESPACIO = { id10, invitacion, nuevaInvitacion, alumnos, actualizarAlumno, quitarAlumno, unirse, miPerfil, dejarProfe };
})();
