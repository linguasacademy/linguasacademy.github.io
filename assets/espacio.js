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

  window.LA_ESPACIO = { id10, invitacion, nuevaInvitacion, alumnos, actualizarAlumno, quitarAlumno };
})();
