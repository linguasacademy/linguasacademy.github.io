/* =====================================================================
   espacio.js · Lingua's Academy
   Datos del espacio del profe (panel.html) y del perfil del estudiante
   (estudiantes.html): window.LA_ESPACIO. Usa LA.app() de auth.js.

   Rutas (reglas en database.rules.json):
     invitaciones/<codigo>        { profe, nombreProfe, creada }
     invitacionDe/<uidProfe>      <codigo> vigente
     estudiantes/<uidEst>         { nombre, sobre?, creado, invitacion, profes: { <uidProfe>: true } }
     bajas/<uidProfe>/<ficha>     { cuenta, nombre, fecha } el estudiante eliminó su cuenta: el panel limpia el resto (limpiarBajas)
     alumnos/<uidProfe>/<uidEst>  { nombre, unido, idioma?, nivel? }
     grupos/<uidProfe>/<id>       { nombre, estudiantes: { <uidEst>: true } }
     clases/<uidProfe>/<id>       { inicio, zona, tablero, estudiantes, grupo?, sala?, hecha?, nota? }
     clasesDe/<uidEst>/<uidProfe>/<id>  true
     notas/<uidProfe>/<uidEst>    texto privado del profe
     avance/<uidProfe>/<ficha>/<tablero>  { t, titulo } tablero a medias (avance.js); avanceD/… sus documentos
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
  /* La sesión guardada: al cargar la página, currentUser vale null hasta que Firebase la restaura */
  const sesion = f => f.auth.currentUser ? Promise.resolve(f.auth.currentUser) : new Promise(ok => {
    let fin = null, ya = false;
    fin = f.auth.onAuthStateChanged(u => { if (ya) return; ya = true; if (fin) fin(); ok(u); });
    if (ya && fin) fin();
  });
  async function yo() { const f = await F(); const u = await sesion(f); if (!u) throw new Error('sin-sesion'); return { f, uid: u.uid, u }; }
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

  /* ---------- enlace personal de cada estudiante (profe) ----------
     enlaces/<cod16> { profe, alumno, nombre, nombreProfe, creado } y alumnos/<profe>/<id>/enlace.
     Con él, el estudiante entra con Google y su cuenta se une a esta ficha (unirseConEnlace). */
  const COD16 = /^[0-9a-z]{16}$/;
  const urlEnlace = cod => new URL('estudiantes.html?enlace=' + cod, location.href).href;
  async function crearEnlace(f, uid, u, idEst) {
    const a = await leer(f, 'alumnos/' + uid + '/' + idEst);
    if (!a) throw new Error('sin-alumno');
    const ficha = await leer(f, 'profes/' + uid + '/nombre').catch(() => null);
    const cod = azar(16);
    await f.db.ref('enlaces/' + cod).set({ profe: uid, alumno: idEst, nombre: String(a.nombre || '—').slice(0, 80),
      nombreProfe: String(ficha || u.displayName || '').trim().slice(0, 80), creado: f.TS });
    await f.db.ref('alumnos/' + uid + '/' + idEst + '/enlace').set(cod);
    return cod;
  }
  /* Desune la cuenta de Google de la ficha: deja de leer sus clases y tareas al instante */
  async function desunir(f, uid, idEst, a) {
    if (!a || !a.cuenta) return;
    await f.db.ref('cuentaEn/' + a.cuenta + '/' + uid).remove().catch(() => {});
    await f.db.ref('alumnos/' + uid + '/' + idEst).update({ cuenta: null, cuentaNombre: null });
  }
  /* tareasPara/<profe>/<ficha>: índice de sus tareas dirigidas que lee la cuenta unida (las de antes del índice se apuntan aquí) */
  async function indexarTareas(f, uid, idEst) {
    const ya = await leer(f, 'tareasPara/' + uid + '/' + idEst).catch(() => null) || {};
    const mias = Object.keys(await leer(f, 'tareasPorProfe/' + uid).catch(() => null) || {}).filter(c => !ya[c]);
    await Promise.all(mias.map(async c => {
      if (await leer(f, 'tareas/' + c + '/para').catch(() => null) === idEst) await f.db.ref('tareasPara/' + uid + '/' + idEst + '/' + c).set(true).catch(() => {});
    }));
  }
  /* El enlace del estudiante (lo crea la primera vez): { codigo, url } */
  async function enlaceDe(idEst) {
    const { f, uid, u } = await yo();
    indexarTareas(f, uid, idEst).catch(() => {});
    const cod = await leer(f, 'alumnos/' + uid + '/' + idEst + '/enlace');
    const c = COD16.test(cod || '') && await leer(f, 'enlaces/' + cod) ? cod : await crearEnlace(f, uid, u, idEst);
    return { codigo: c, url: urlEnlace(c) };
  }
  /* Otro enlace: el viejo deja de funcionar y la cuenta que estuviera unida se desune */
  async function cambiarEnlace(idEst) {
    const { f, uid, u } = await yo();
    const a = await leer(f, 'alumnos/' + uid + '/' + idEst) || {};
    await desunir(f, uid, idEst, a);
    if (COD16.test(a.enlace || '')) await f.db.ref('enlaces/' + a.enlace).remove().catch(() => {});
    const c = await crearEnlace(f, uid, u, idEst);
    return { codigo: c, url: urlEnlace(c) };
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
    for (const k of ['idioma', 'nivel', 'lm']) if (k in (cambios || {})) o[k] = cambios[k] ? String(cambios[k]).slice(0, 40) : null;
    if (cambios && typeof cambios.nombre === 'string' && cambios.nombre.trim()) o.nombre = cambios.nombre.replace(/\s+/g, ' ').trim().slice(0, 80);
    await f.db.ref('alumnos/' + uid + '/' + uidEst).update(o);
  }
  /* El estudiante deja la lista, los grupos y las clases de este profe; lo de otros profes sigue */
  async function quitarAlumno(uidEst) {
    const { f, uid } = await yo();
    const a = await leer(f, 'alumnos/' + uid + '/' + uidEst).catch(() => null);
    await desunir(f, uid, uidEst, a);
    /* su avance en los tableros, antes de quitar la ficha */
    await f.db.ref('avance/' + uid + '/' + uidEst).remove().catch(e => console.warn(e));
    await f.db.ref('avanceD/' + uid + '/' + uidEst).remove().catch(e => console.warn(e));
    if (a && COD16.test(a.enlace || '')) await f.db.ref('enlaces/' + a.enlace).remove().catch(() => {});
    await f.db.ref('alumnos/' + uid + '/' + uidEst).remove();
    await f.db.ref('clasesDe/' + uidEst + '/' + uid).remove().catch(() => {});
    /* auditoría P0-02: sin registros huérfanos. Sus tareas dirigidas (con entregas, comentarios y
       grabaciones), el índice que leía su cuenta y tus notas privadas sobre él */
    const indice = await leer(f, 'tareasPorProfe/' + uid).catch(() => null) || {};
    for (const c of Object.keys(indice)) {
      const t = await leer(f, 'tareas/' + c).catch(() => null);
      if (t && t.para === uidEst && window.LA_TAREAS) await f.db.ref().update(LA_TAREAS.rutasBorrado(Object.assign({ cod: c }, t), uid)).catch(e => console.warn(e));
    }
    const para = await leer(f, 'tareasPara/' + uid + '/' + uidEst).catch(() => null) || {};
    if (Object.keys(para).length) await f.db.ref('tareasPara/' + uid + '/' + uidEst).update(Object.fromEntries(Object.keys(para).map(c => [c, null]))).catch(e => console.warn(e));
    await f.db.ref('notas/' + uid + '/' + uidEst).remove().catch(() => {});
    await f.db.ref('fichaNotas/' + uid + '/' + uidEst).remove().catch(() => {});
    const gs = await leer(f, 'grupos/' + uid).catch(() => null) || {};
    for (const [g, v] of Object.entries(gs)) if (v.estudiantes && v.estudiantes[uidEst]) await f.db.ref('grupos/' + uid + '/' + g + '/estudiantes/' + uidEst).remove();
    /* sale de las clases que aún no se dan (las hechas quedan en su historial); una clase sin nadie se borra */
    const cs = await leer(f, 'clases/' + uid).catch(() => null) || {};
    for (const [id, c] of Object.entries(cs)) {
      if (c.hecha || !(c.estudiantes && c.estudiantes[uidEst])) continue;
      const ruta = 'clases/' + uid + '/' + id;
      if (Object.keys(c.estudiantes).length > 1) await f.db.ref(ruta + '/estudiantes/' + uidEst).remove();
      else { await f.db.ref(ruta).remove(); await f.db.ref('notasClase/' + uid + '/' + id).remove().catch(() => {}); }
    }
  }

  /* ---------- grupos (profe) ---------- */
  const lista = o => Object.keys(o || {});
  const mapa = l => Object.fromEntries((l || []).map(x => [x, true]));
  async function grupos() {
    const { f, uid } = await yo();
    const v = await leer(f, 'grupos/' + uid) || {};
    return ordenar(Object.entries(v).map(([id, g]) => ({ id, nombre: g.nombre || '', estudiantes: lista(g.estudiantes) })), 'nombre');
  }
  async function guardarGrupo(id, { nombre, estudiantes }) {
    const { f, uid } = await yo();
    id = id || id10();
    const g = { nombre: String(nombre || '').trim().slice(0, 60) };
    if ((estudiantes || []).length) g.estudiantes = mapa(estudiantes);
    await f.db.ref('grupos/' + uid + '/' + id).set(g);
    return id;
  }
  async function borrarGrupo(id) { const { f, uid } = await yo(); await f.db.ref('grupos/' + uid + '/' + id).remove(); }

  /* ---------- agenda (profe) ---------- */
  const deClase = (id, c) => Object.assign({}, c, { id, estudiantes: lista(c.estudiantes) });
  async function clases(op) {
    const { f, uid } = await yo();
    const desde = (op && op.desde) || 0;
    const [v, notas] = await Promise.all([leer(f, 'clases/' + uid), leer(f, 'notasClase/' + uid).catch(() => null)]);
    return Object.entries(v || {}).map(([id, c]) => Object.assign(deClase(id, c), notas && notas[id] ? { nota: notas[id] } : {}))
      .filter(c => (c.inicio || 0) >= desde).sort((a, b) => a.inicio - b.inicio);
  }
  /* Una clase de grupo guarda la lista de ese momento; también escribe clasesDe/<est>/<profe>/<id>
     para cada estudiante y borra los que salieron. Al editar se conservan sala, hecha y nota. */
  async function guardarClase(id, { inicio, zona, tablero, estudiantes, grupo }) {
    const { f, uid } = await yo();
    const antes = id ? await leer(f, 'clases/' + uid + '/' + id) : null;
    id = id || id10();
    let quienes = estudiantes;
    if (grupo && !(quienes || []).length) quienes = lista(await leer(f, 'grupos/' + uid + '/' + grupo + '/estudiantes'));
    if (!(quienes || []).length) throw new Error('sin-estudiantes');
    const c = { inicio: +inicio, zona: String(zona || '').slice(0, 60) || 'UTC', tablero: String(tablero || '').slice(0, 80), estudiantes: mapa(quienes) };
    if (grupo) c.grupo = grupo;
    if (antes && antes.hecha != null) c.hecha = antes.hecha;
    /* Auditoría integral §7.1: la sala se abrió para un tablero. Si la clase cambia de tablero, la sala anterior se suelta
       (si no, «Entrar a la clase» llevaría al estudiante al tablero nuevo con la sala del viejo); al abrir se crea otra. */
    if (antes && antes.sala != null && antes.tablero === c.tablero) c.sala = antes.sala;
    await f.db.ref('clases/' + uid + '/' + id).set(c);
    const salieron = lista(antes && antes.estudiantes).filter(e => !quienes.includes(e));
    for (const e of quienes) await f.db.ref('clasesDe/' + e + '/' + uid + '/' + id).set(true);
    for (const e of salieron) await f.db.ref('clasesDe/' + e + '/' + uid + '/' + id).remove().catch(() => {});
    return id;
  }
  async function borrarClase(id) {
    const { f, uid } = await yo();
    const c = await leer(f, 'clases/' + uid + '/' + id);
    for (const e of lista(c && c.estudiantes)) await f.db.ref('clasesDe/' + e + '/' + uid + '/' + id).remove().catch(() => {});
    await f.db.ref('clases/' + uid + '/' + id).remove();
    await f.db.ref('notasClase/' + uid + '/' + id).remove().catch(() => {});
  }
  async function marcarHecha(id, nota) {
    const { f, uid } = await yo();
    /* la nota va aparte (notasClase): la clase la leen los asistentes, la nota solo el profe */
    await f.db.ref('clases/' + uid + '/' + id + '/hecha').set(true);
    const n = String(nota || '').trim().slice(0, 600);
    const ref = f.db.ref('notasClase/' + uid + '/' + id);
    await (n ? ref.set(n) : ref.remove());
  }
  /* Abre la sala en vivo del tablero (como «Abrir sala en vivo» de vivo.js) y la guarda en la clase:
     así quienes asisten ven «Entrar a la clase». Si la sala de la clase sigue abierta, la reutiliza. */
  async function abrirClase(id) {
    const { f, uid } = await yo();
    const c = await leer(f, 'clases/' + uid + '/' + id);
    if (!c) throw new Error('sin-clase');
    const url = s => new URL(c.tablero + '.html?sala=' + s, location.href).href;
    /* misma creación que «Abrir sala en vivo» (LA_FB.sala, en fb.js): con «creada» del servidor, que las reglas
       exigen para que la sala dure sus 12 h. Se reutiliza la sala de la clase solo si le queda al menos 1 h. */
    const S = window.LA_FB && window.LA_FB.sala;
    if (!S) throw new Error('sin-fb');
    if (c.sala && await S.abierta(f.db, c.sala, 3600000).catch(() => false)) return url(c.sala);
    const clave = await leer(f, 'claves/' + c.tablero).catch(() => null);
    const sala = await S.crear(f.db, uid, f.TS, { clave });
    await f.db.ref('clases/' + uid + '/' + id + '/sala').set(sala);
    return url(sala);
  }
  /* Fecha y hora de una clase en la zona de quien mira (vista: solo para las pruebas) */
  function fechaLocal(inicio, zona, vista) {
    const lang = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || 'es';
    const o = { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' };
    if (vista) o.timeZone = vista;
    try { return new Intl.DateTimeFormat(lang, o).format(new Date(inicio)); } catch (e) { return new Date(inicio).toISOString().slice(0, 16).replace('T', ' '); }
  }

  /* ---------- ficha y notas (profe) ---------- */
  /* Próximas y hechas de sus clases con este profe, y sus entregas (por su cuenta) en las tareas del profe */
  /* Entregas del estudiante (por su cuenta) en las tareas de este profe, con sus ejercicios */
  /* Una tarea dirigida a él (para) es suya: cuenta su entrega más reciente, la haya hecho con o sin cuenta */
  async function entregasDe(f, uid, uidEst) {
    const indice = await leer(f, 'tareasPorProfe/' + uid).catch(() => null);
    const tareas = await Promise.all(Object.keys(indice || {}).map(c => leer(f, 'tareas/' + c).then(t => [c, t]).catch(() => [c, null])));
    const cuenta = await leer(f, 'alumnos/' + uid + '/' + uidEst + '/cuenta').catch(() => null);
    const suya = t => {
      if (!t || !t.entregas) return null;
      const propia = t.entregas[uidEst] || (cuenta && t.entregas[cuenta]);
      if (propia) return propia;
      if (t.para === uidEst) return Object.values(t.entregas).sort((a, b) => (b.fecha || 0) - (a.fecha || 0))[0] || null;
      return null;
    };
    return tareas.filter(([, t]) => suya(t)).map(([c, t]) => {
      const e = suya(t), p = e.puntaje || {};
      return { tarea: c, tablero: t.tablero, fecha: e.fecha || 0, aciertos: +p.aciertos || 0, total: +p.total || 0,
        ejercicios: Object.values(e.ejercicios || {}) };
    });
  }
  async function ficha(uidEst) {
    const { f, uid } = await yo();
    const [alumno, todas, ents] = await Promise.all([leer(f, 'alumnos/' + uid + '/' + uidEst), clases(), entregasDe(f, uid, uidEst)]);
    const suyas = todas.filter(c => c.estudiantes.includes(uidEst));
    return {
      alumno: Object.assign({ uid: uidEst }, alumno || {}),
      proximas: suyas.filter(c => !c.hecha),
      hechas: suyas.filter(c => c.hecha).reverse(),
      entregas: ents.map(({ ejercicios, ...e }) => e).sort((a, b) => b.fecha - a.fecha)
    };
  }
  /* Avance para los gráficos de la ficha: puntaje en el tiempo, tableros vistos y los que faltan por nivel
     (en el idioma de lo que más ha visto) y aciertos por tipo de ejercicio, lo que más cuesta primero */
  async function avance(uidEst) {
    const { f, uid } = await yo();
    const [todas, ents] = await Promise.all([clases(), entregasDe(f, uid, uidEst)]);
    const serie = ents.filter(e => e.total > 0).sort((a, b) => a.fecha - b.fecha)
      .map(e => ({ fecha: e.fecha, pct: Math.round(100 * e.aciertos / e.total), tablero: e.tablero }));
    const tipos = {};
    ents.forEach(e => e.ejercicios.forEach(x => {
      const k = String(x.tipo || 'otro'), t = tipos[k] || (tipos[k] = { tipo: k, a: 0, b: 0 });
      t.a += +x.aciertos || 0; t.b += +x.total || 0;
    }));
    const porTipo = Object.values(tipos).filter(t => t.b > 0)
      .sort((x, y) => x.a / x.b - y.a / y.b || x.tipo.localeCompare(y.tipo));
    const cat = {};
    (window.CATALOGO || []).forEach(c => { cat[String(c.archivo || '').replace(/\.html$/, '')] = c; });
    const vistos = [];
    todas.filter(c => c.hecha && c.estudiantes.includes(uidEst)).map(c => c.tablero).concat(ents.map(e => e.tablero))
      .forEach(n => { if (cat[n] && !vistos.includes(n)) vistos.push(n); });
    const cuenta = {};
    vistos.forEach(n => { cuenta[cat[n].idioma] = (cuenta[cat[n].idioma] || 0) + 1; });
    const idioma = Object.keys(cuenta).sort((x, y) => cuenta[y] - cuenta[x])[0];
    const porNivel = {};
    vistos.filter(n => cat[n].idioma === idioma).sort().forEach(n => {
      const nv = cat[n].nivel;
      if (!porNivel[nv]) porNivel[nv] = { vistos: [], faltan: [] };
      porNivel[nv].vistos.push(n);
    });
    Object.keys(porNivel).forEach(nv => {
      porNivel[nv].faltan = Object.keys(cat).filter(n => cat[n].idioma === idioma && cat[n].nivel === nv && !vistos.includes(n)).sort();
    });
    const orden = Object.fromEntries(Object.keys(porNivel).sort().map(k => [k, porNivel[k]]));
    return { serie, porNivel: orden, porTipo };
  }
  async function nota(uidEst) {
    const { f, uid } = await yo();
    return (await leer(f, 'notas/' + uid + '/' + uidEst)) || '';
  }
  /* Comentario del profe a una tarea (Arley 19-dic-2026): sobre la escritura (reto) y la expresión oral.
     Vive en tareas/<cod>/comentario: lo lee quien ya puede leer la tarea (el profe y su estudiante). */
  /* Rúbrica sencilla (auditoría PED-08): tres criterios por destreza, cada uno 1 «todavía no», 2 «casi», 3 «logrado» */
  /* Rúbrica de la misión (Arley, 24-dic-2026): el profe corrige con toques en vez de escribir. Cuatro criterios (m), hasta
     dos frases del texto marcadas (frases) y un próximo paso (paso). «e» y «o» siguen para las correcciones ya enviadas. */
  const RUBRICA = { e: ['claro', 'gram', 'voc'], o: ['fluidez', 'gram', 'pron'], m: ['enc', 'her', 'ent', 'imp'] };
  const PASOS = ['a', 'b', 'c', 'd'];
  const limpiaFrases = fr => Object.values(fr || {}).map(x => String(x || '').trim().slice(0, 400)).filter(Boolean).slice(0, 2);
  const limpiaPaso = p => (PASOS.includes(p) ? p : '');
  /* la corrección tal como la usan el panel y el perfil, venga del formato anterior o del nuevo */
  const leeComentario = c => ({ escrito: String(c.escrito || ''), oral: String(c.oral || ''), rubrica: limpiaRubrica(c.rubrica),
    frases: limpiaFrases(c.frases), paso: limpiaPaso(c.paso), consolida: c.consolida === true, fecha: +c.fecha || 0 });
  function limpiaRubrica(r) {
    const out = {};
    for (const [d, ks] of Object.entries(RUBRICA)) {
      const x = {}; for (const k of ks) { const n = r && r[d] && Number(r[d][k]); if (n === 1 || n === 2 || n === 3) x[k] = n; }
      if (Object.keys(x).length) out[d] = x;
    }
    return Object.keys(out).length ? out : null;
  }
  async function comentarTarea(cod, escrito, oral, rubrica, consolida, mas) {
    const { f } = await yo();
    const ref = f.db.ref('tareas/' + cod + '/comentario');
    const e = String(escrito || '').trim().slice(0, 1500), o = String(oral || '').trim().slice(0, 1500);
    const r = limpiaRubrica(rubrica);
    const fr = limpiaFrases(mas && mas.frases), paso = limpiaPaso(mas && mas.paso);
    if (!e && !o && !r && !fr.length && consolida !== true) return ref.remove();
    const v = { fecha: f.TS }; if (e) v.escrito = e; if (o) v.oral = o; if (r) v.rubrica = r;
    if (fr.length) v.frases = Object.assign({}, fr);
    if (paso && (r || fr.length)) v.paso = paso;
    if (consolida === true) v.consolida = true; /* validación explícita del profe (AUD-02): el tema queda Consolidado */
    return ref.set(v);
  }
  /* Audio que el estudiante grabó con su entrega (o null) */
  async function audioDe(cod, quien) {
    if (!cod || !quien) return null;
    const { f } = await yo();
    return (await leer(f, 'audios/' + cod + '/' + quien + '/d').catch(() => null)) || null;
  }
  /* «Escúchate: antes y ahora» (Arley, 25-dic-2026): el profe propone regrabar una misión que el estudiante ya grabó y
     después los dos oyen las dos grabaciones, sin nota. tareas/<cod>/escucha = { pedida, quien (la entrega de antes), hecha };
     la grabación nueva va aparte, en audios2/<cod>. Solo tareas dirigidas a un estudiante. */
  const leeEscucha = t => { const e = t.escucha, x = e && e.quien && (t.entregas || {})[e.quien];
    return x ? { quien: String(e.quien), pedida: +e.pedida || 0, hecha: +e.hecha || 0, fecha: +x.fecha || 0 } : null; };
  /* de las entregas dadas ([{ tarea, quien }]), cuáles traen grabación: se lee solo la fecha, nunca el audio entero */
  async function conGrabacion(l) {
    const { f } = await yo();
    const r = await Promise.all(l.map(x => leer(f, 'audios/' + x.tarea + '/' + x.quien + '/fecha').catch(() => null)));
    return l.filter((x, i) => r[i]);
  }
  async function pedirEscucha(cod, quien) {
    const { f } = await yo();
    await f.db.ref('tareas/' + cod + '/escucha').set({ pedida: f.TS, quien });
    return { quien, pedida: Date.now(), hecha: 0 };
  }
  async function quitarEscucha(cod) {
    const { f } = await yo();
    await f.db.ref().update({ ['tareas/' + cod + '/escucha']: null, ['audios2/' + cod]: null });
  }
  /* las dos grabaciones; si una lectura falla se avisa a quien llama (no se confunde con «no hay») */
  async function dosAudios(cod, quien) {
    const { f } = await yo();
    const [antes, ahora] = await Promise.all([leer(f, 'audios/' + cod + '/' + quien + '/d'), leer(f, 'audios2/' + cod + '/d')]);
    return { antes: antes || null, ahora: ahora || null };
  }
  async function guardarEscucha(cod, datos) {
    if (!/^data:audio\//.test(datos || '')) throw new Error('audio-formato');
    const { f } = await yo();
    await window.LA_FB.conTiempo(f.db.ref().update({ ['audios2/' + cod]: { d: datos, fecha: f.TS }, ['tareas/' + cod + '/escucha/hecha']: f.TS }), 30000);
  }
  /* Notas por apartados de la ficha (revisión 20-dic-2026, §7): fichaNotas/<profe>/<estudiante>
     { objetivo, intereses, dificultades, proxima (texto), obs/<id> {t, x} (observaciones con fecha),
       err/<clave> (1 = ya trabajado en clase, 2 = para la próxima clase), mod (última modificación) }.
     Privadas del profe: el estudiante no las lee y no salen en el informe. */
  const NOTA_CAMPOS = ['objetivo', 'intereses', 'dificultades', 'proxima'];
  async function notasFicha(uidEst) {
    const { f, uid } = await yo();
    return (await leer(f, 'fichaNotas/' + uid + '/' + uidEst)) || {};
  }
  /* sinNotaPrep: la nota de la preparación ya va dentro del texto; se borra de allí en la misma escritura */
  async function guardarNotaCampo(uidEst, campo, texto, sinNotaPrep) {
    if (!NOTA_CAMPOS.includes(campo)) throw new Error('campo');
    const { f, uid } = await yo();
    const v = String(texto || '').slice(0, 1500);
    await f.db.ref('fichaNotas/' + uid + '/' + uidEst).update(Object.assign({ [campo]: v.trim() ? v : null, mod: f.TS }, sinNotaPrep ? { 'prep/nota': null } : null));
  }
  /* Preparar la próxima clase (AUD-13): tablero elegido, objetivo comunicativo, actividad complementaria y nota privada.
     Los errores para retomar son los ya marcados «para la próxima clase» (err/<k> = 2). Vacío = se borra. */
  async function guardarPrep(uidEst, prep) {
    const { f, uid } = await yo();
    const ref = f.db.ref('fichaNotas/' + uid + '/' + uidEst);
    const tb = String((prep && prep.tablero) || '').trim().slice(0, 80);
    if (!tb) return ref.update({ prep: null, mod: f.TS });
    const v = { tablero: tb, t: f.TS };
    [['objetivo', 500], ['actividad', 500], ['nota', 1500]].forEach(([k, n]) => { const x = String((prep && prep[k]) || '').trim().slice(0, n); if (x) v[k] = x; });
    return ref.update({ prep: v, mod: f.TS });
  }
  /* ---------- Asignación de la próxima clase (sexta auditoría, AUD6-02/08) ----------
     Fuente única: fichaNotas/<profe>/<est>/prep = { tablero, estado: 'asignada', origen: 'manual', claseId?, objetivo?,
     actividad?, nota?, t, actualizada } (t y actualizada con la hora del servidor; t se conserva por compatibilidad).
     El progreso de los tableros (avance/…) y las clases hechas (clases/…) no se tocan: preparar es solo lo que viene.
     Cambiar de tablero es una sola escritura de varias rutas a la vez y conserva objetivo, actividad y nota. */
  async function asignarTablero(uidEst, tablero) {
    const { f, uid } = await yo();
    const tb = String(tablero || '').trim().slice(0, 80);
    if (!tb) throw new Error('tablero');
    await f.db.ref('fichaNotas/' + uid + '/' + uidEst).update({
      'prep/tablero': tb, 'prep/estado': 'asignada', 'prep/origen': 'manual', 'prep/t': f.TS, 'prep/actualizada': f.TS, mod: f.TS });
  }
  /* objetivo y actividad de la clase ya asignada: solo se escribe lo que llega (el tablero no cambia aquí) */
  async function guardarPreparacion(uidEst, campos) {
    const { f, uid } = await yo();
    const o = { 'prep/actualizada': f.TS, mod: f.TS };
    [['objetivo', 500], ['actividad', 500]].forEach(([k, n]) => { if (!campos || !(k in campos)) return; o['prep/' + k] = String(campos[k] || '').trim().slice(0, n) || null; });
    await f.db.ref('fichaNotas/' + uid + '/' + uidEst).update(o);
  }
  /* lo guardado de verdad en el servidor (para no confirmar ni negar un guardado a ciegas) */
  async function prepGuardada(uidEst) {
    const { f, uid } = await yo();
    return (await leer(f, 'fichaNotas/' + uid + '/' + uidEst + '/prep')) || null;
  }
  /* Tablero asignado (preparado) de cada estudiante del profe, para la lista y el Inicio: { <uidEst>: prep }. Lleva además
     notaProx, la nota para la próxima clase (apartado «proxima»): solo para mostrarla, no se escribe en prep. */
  async function preps() {
    const { f, uid } = await yo();
    const v = (await leer(f, 'fichaNotas/' + uid)) || {};
    const out = {};
    for (const e in v) if (v[e] && v[e].prep && v[e].prep.tablero) out[e] = Object.assign({}, v[e].prep, v[e].proxima ? { notaProx: v[e].proxima } : null);
    return out;
  }
  async function agregarObs(uidEst, texto) {
    const { f, uid } = await yo();
    const v = String(texto || '').trim().slice(0, 1500);
    if (!v) return null;
    const id = id10();
    await f.db.ref('fichaNotas/' + uid + '/' + uidEst).update({ ['obs/' + id]: { t: f.TS, x: v }, mod: f.TS });
    return { id, t: Date.now(), x: v };
  }
  async function borrarObs(uidEst, id) {
    const { f, uid } = await yo();
    await f.db.ref('fichaNotas/' + uid + '/' + uidEst + '/obs/' + id).remove();
  }
  async function marcarError(uidEst, clave, v) {
    const { f, uid } = await yo();
    await f.db.ref('fichaNotas/' + uid + '/' + uidEst + '/err/' + clave).set(v === 1 || v === 2 ? v : null);
  }
  async function guardarNota(uidEst, texto) {
    const { f, uid } = await yo();
    const v = String(texto || '');
    const ref = f.db.ref('notas/' + uid + '/' + uidEst);
    await (v.trim() ? ref.set(v) : ref.remove());
  }

  /* ---------- estudiante ---------- */
  const COD12 = /^[0-9a-z]{12}$/;
  const vencida = () => new Error('invitacion-vencida');
  const denegado = e => /permission/i.test((e && (e.code || e.message)) || '');

  /* Une al estudiante con el profe de la invitación. Pide entrar con Google si no hay sesión.
     Orden (lo exigen las reglas): su ficha con el código, la lista del profe, el profe en su ficha. */
  async function unirse(codigo) {
    if (!COD12.test(codigo || '')) throw vencida();
    let f = await F(), u = await sesion(f);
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
    const mio = await leer(f, 'estudiantes/' + u.uid);
    const nombre = (mio && mio.nombre) || String(u.displayName || (u.email || '').split('@')[0] || '').trim().slice(0, 80) || '—';
    if (mio) await f.db.ref('estudiantes/' + u.uid + '/invitacion').set(codigo);
    else await f.db.ref('estudiantes/' + u.uid).set({ nombre, creado: f.TS, invitacion: codigo });
    try { await f.db.ref('alumnos/' + profe + '/' + u.uid).set({ nombre, unido: f.TS }); }
    catch (e) { if (denegado(e)) throw vencida(); throw e; }
    await marcar();
    return r;
  }

  /* Une la cuenta de Google con la ficha del enlace personal (enlaces/<cod>). Orden (lo exigen las reglas):
     su ficha propia con el enlace, cuenta y cuentaNombre en la ficha del profe, cuentaEn, profes/<profe>. */
  async function unirseConEnlace(cod) {
    const vencido = () => new Error('enlace-vencido');
    if (!COD16.test(cod || '')) throw vencido();
    let f = await F(), u = await sesion(f);
    if (!u || u.isAnonymous) {
      await window.LA.conGoogle();
      f = await F(); u = f.auth.currentUser;
      if (!u || u.isAnonymous) throw new Error('sin-sesion');
    }
    const en = await leer(f, 'enlaces/' + cod).catch(() => null);
    if (!en || !en.profe || !en.alumno) throw vencido();
    /* el profe abrió el enlace de su estudiante con su propia sesión: no lo gasta */
    if (en.profe === u.uid) throw new Error('enlace-propio');
    const profe = en.profe, alumno = en.alumno, nombreProfe = String(en.nombreProfe || '').slice(0, 80);
    const r = { profe, nombreProfe, alumno };
    const marcar = () => f.db.ref('estudiantes/' + u.uid + '/profes/' + profe).set(nombreProfe || true);
    const ya = await leer(f, 'cuentaEn/' + u.uid + '/' + profe).catch(() => null);
    if (ya && ya !== alumno) throw new Error('otra-ficha');
    /* ya está en la lista de ese profe con su cuenta: una sola ficha por profe */
    if (alumno !== u.uid && await leer(f, 'alumnos/' + profe + '/' + u.uid).catch(() => null)) throw new Error('otra-ficha');
    const mio = await leer(f, 'estudiantes/' + u.uid).catch(() => null);
    const nombre = (mio && mio.nombre) || String(u.displayName || (u.email || '').split('@')[0] || '').trim().slice(0, 80) || '—';
    if (mio) await f.db.ref('estudiantes/' + u.uid + '/enlace').set(cod);
    else await f.db.ref('estudiantes/' + u.uid).set({ nombre, creado: f.TS, enlace: cod });
    /* si la ficha ya es suya (reintento), no se vuelve a escribir la cuenta */
    const suya = await leer(f, 'alumnos/' + profe + '/' + alumno + '/cuenta').catch(() => null);
    if (suya !== u.uid) {
      try { await f.db.ref('alumnos/' + profe + '/' + alumno + '/cuenta').set(u.uid); }
      catch (e) { if (denegado(e)) throw new Error('enlace-usado'); throw e; }
    }
    await f.db.ref('alumnos/' + profe + '/' + alumno + '/cuentaNombre').set(nombre).catch(() => {});
    await f.db.ref('cuentaEn/' + u.uid + '/' + profe).set(alumno);
    await marcar();
    return r;
  }

  /* Auditoría de acceso 4.4 (21-dic): del lado del estudiante, una lectura que falla NO es «no hay nada». Solo un permiso
     negado significa «no está vinculado / ya no lo está»; cualquier otro fallo, o no tener respuesta en 15 s (sin red, la
     lectura espera), sube como error 'sin-conexion' para que el perfil ofrezca reintentar y nunca diga «sin vincular». */
  const leerE = (f, ruta, ms = 15000) => Promise.race([leer(f, ruta),
    new Promise((ok, ko) => setTimeout(() => ko(new Error('sin-conexion')), ms))]);
  const oNulo = e => { if (denegado(e)) return null; throw e; };
  /* Lo último que se leyó de cada ruta que el perfil después escucha. Entre leer y empezar a escuchar hay un hueco: si en
     ese hueco el profe cambia algo, el primer aviso del oyente ya trae el valor nuevo. perfil.js lo compara con esto y, si
     difiere, vuelve a leer (antes ese cambio se perdía hasta el siguiente). Solo se guarda lo pequeño (nunca una entrega). */
  const leidos = new Map();
  const anotar = (ruta, v) => { leidos.set(ruta, JSON.stringify(v == null ? null : v)); return v; };
  const leido = ruta => leidos.get(ruta);
  /* Sus profes, con la ficha que tiene con cada uno: la unida por enlace (cuentaEn) o su propio uid */
  /* Lo que cada profe cuenta de sí mismo en «Mi cuenta» (nombre, idiomas, sobre). Si no se puede leer, vale la copia del
     nombre que quedó al unirse. Se lee una vez por carga del perfil (fresco: miPerfil). */
  const deProfe = new Map();
  function datosProfe(f, p, fresco) {
    if (fresco || !deProfe.has(p)) deProfe.set(p, Promise.all(['nombre', 'idiomas', 'sobre'].map(k => leerE(f, 'profes/' + p + '/' + k, 8000).catch(() => null)))
      .then(([nombre, idiomas, sobre]) => ({ nombre: nombre || '', idiomas: ['es', 'en', 'pt'].filter(l => (idiomas || {})[l]), sobre: sobre || '' })));
    return deProfe.get(p);
  }
  async function misProfes(f, uid, est, fresco) {
    const unidas = await leerE(f, 'cuentaEn/' + uid).catch(oNulo) || {};
    const l = await Promise.all(Object.entries((est && est.profes) || {}).map(async ([p, v]) => {
      const ficha = unidas[p] || ((await leerE(f, 'alumnos/' + p + '/' + uid).catch(oNulo)) ? uid : null);
      if (!ficha) return null;
      const d = await datosProfe(f, p, fresco);
      return { uid: p, nombre: d.nombre || (typeof v === 'string' ? v : ''), idiomas: d.idiomas, sobre: d.sobre, ficha };
    }));
    return ordenar(l.filter(Boolean), 'nombre');
  }
  async function miPerfil() {
    const { f, uid, u } = await yo();
    const est = await leerE(f, 'estudiantes/' + uid).catch(oNulo);
    if (!est) return null;
    return { nombre: est.nombre || '', sobre: est.sobre || '', correo: u.email || '', profes: await misProfes(f, uid, est, true) };
  }
  /* «Mi cuenta»: el estudiante cambia su nombre o lo que cuenta de sí mismo (vacío = se borra). El nombre con que lo anotó
     su profe (alumnos/…/nombre) no cambia: el profe lo reconoce por él y las entregas sin cuenta se unen por ese nombre. */
  async function guardarMiCuenta(c) {
    const { f, uid } = await yo(), o = {};
    if ('nombre' in c) { o.nombre = String(c.nombre || '').replace(/\s+/g, ' ').trim().slice(0, 60); if (!o.nombre) throw new Error('sin-nombre'); }
    if ('sobre' in c) o.sobre = String(c.sobre || '').trim().slice(0, 300) || null;
    await window.LA_FB.conTiempo(f.db.ref('estudiantes/' + uid).update(o), 12000);
  }
  /* ---------- Eliminar la cuenta del estudiante (Arley, 27-dic-2026: «Se borra todo», también para el profe) ----------
     Un solo update() atómico: o se borra todo o no se borra nada. Las reglas solo le dejan borrar lo que está del lado del
     profe (tareas, correcciones, avance, notas, ficha) si en esa misma escritura desaparece estudiantes/<uid>. Lo que su
     cuenta no puede encontrar (entregas en tareas generales, su lugar en grupos y clases) lo limpia el panel del profe con
     la marca bajas/<profe>/<ficha>. Devuelve false si ya no quedaba nada. */
  async function borrarMisDatos() {
    const { f, uid } = await yo();
    if (await leerE(f, 'profes/' + uid).catch(oNulo)) throw new Error('es-profe');
    if (await leerE(f, 'admins/' + uid).catch(oNulo)) throw new Error('es-profe');
    const est = await leerE(f, 'estudiantes/' + uid).catch(oNulo);
    if (!est) return false;
    const [unidas, deMi, clasesMias, prueba] = await Promise.all(['cuentaEn/', 'tareasDe/', 'clasesDe/', 'prueba/'].map(r => leerE(f, r + uid).catch(oNulo)));
    const r = { ['estudiantes/' + uid]: null }, codigos = new Set(Object.keys(deMi || {}));
    codigos.forEach(c => { r['tareasDe/' + uid + '/' + c] = null; });
    Object.keys(clasesMias || {}).forEach(p => { r['clasesDe/' + uid + '/' + p] = null; });
    Object.keys(unidas || {}).forEach(p => { r['cuentaEn/' + uid + '/' + p] = null; });
    if (prueba) r['prueba/' + uid] = null;
    const profes = new Set(Object.keys(est.profes || {}).concat(Object.keys(unidas || {})));
    const fichas = [];
    await Promise.all([...profes].map(p => Promise.all([...new Set([uid, (unidas || {})[p]])].filter(Boolean).map(async e => {
      const a = await leerE(f, 'alumnos/' + p + '/' + e).catch(oNulo);
      if (!a || (e !== uid && a.cuenta !== uid)) return;
      fichas.push([p, e]);
      ['alumnos/' + p + '/' + e, 'avance/' + p + '/' + e, 'avanceD/' + p + '/' + e, 'notas/' + p + '/' + e, 'fichaNotas/' + p + '/' + e, 'clasesDe/' + e + '/' + p].forEach(x => { r[x] = null; });
      r['bajas/' + p + '/' + e] = { cuenta: uid, nombre: a.nombre, fecha: f.TS };
      if (COD16.test(a.enlace || '')) { const en = await leerE(f, 'enlaces/' + a.enlace).catch(oNulo); if (en && en.profe === p && en.alumno === e) r['enlaces/' + a.enlace] = null; }
      if (e !== uid) Object.keys(await leerE(f, 'tareasPara/' + p + '/' + e).catch(oNulo) || {}).forEach(c => { codigos.add(c); r['tareasPara/' + p + '/' + e + '/' + c] = null; });
    }))));
    const suya = t => t && (t.para === uid || fichas.some(([p, e]) => p === t.dueno && e === t.para));
    await Promise.all([...codigos].map(async c => {
      const t = await leerE(f, 'tareas/' + c).catch(oNulo);
      if (!suya(t)) return;
      ['tareas/' + c, 'audios/' + c, 'audios2/' + c, 'tareasPorProfe/' + t.dueno + '/' + c, 'tareasDe/' + t.para + '/' + c, 'tareasPara/' + t.dueno + '/' + t.para + '/' + c].forEach(x => { r[x] = null; });
      /* un profe al que ya dejó: también lo que quedó allí con su cuenta */
      if (t.para === uid) ['avance/', 'avanceD/', 'notas/', 'fichaNotas/'].forEach(x => { r[x + t.dueno + '/' + uid] = null; });
    }));
    await window.LA_FB.conTiempo(f.db.ref().update(r), 45000);
    return true;
  }
  /* Panel del profe: termina de quitar a quien eliminó su cuenta (entregas en tareas generales, grupos y clases) y olvida la
     marca. Devuelve los nombres, para avisarle al profe por qué ya no los ve en su lista. */
  async function limpiarBajas() {
    const { f, uid } = await yo();
    const bajas = await leer(f, 'bajas/' + uid).catch(() => null);
    if (!bajas) return [];
    const [indice, gs, cs, al] = await Promise.all(['tareasPorProfe/', 'grupos/', 'clases/', 'alumnos/'].map(r => leer(f, r + uid)));
    const tareas = await Promise.all(Object.keys(indice || {}).map(async c => [c, await leer(f, 'tareas/' + c).catch(() => null)]));
    const vigentes = new Set(Object.values(al || {}).map(a => norm(a && a.nombre)));
    const nombres = [];
    for (const [e, b] of Object.entries(bajas)) {
      const r = { ['bajas/' + uid + '/' + e]: null };
      ['avance/', 'avanceD/', 'notas/', 'fichaNotas/'].forEach(x => { r[x + uid + '/' + e] = null; });
      for (const [c, t] of tareas) {
        if (!t) continue;
        if (t.para === e) { Object.assign(r, window.LA_TAREAS.rutasBorrado(Object.assign({ cod: c }, t), uid)); continue; }
        /* sin cuenta, una entrega general es suya por el nombre, como en la pestaña Tareas; si otro estudiante se llama igual, no se toca */
        for (const [u, x] of Object.entries(t.entregas || {}))
          if (u === b.cuenta || u === e || (!t.para && norm(x.nombre) === norm(b.nombre) && !vigentes.has(norm(b.nombre)))) Object.assign(r, window.LA_TAREAS.rutasBorradoEntrega(c, u));
      }
      for (const [g, v] of Object.entries(gs || {})) if (v.estudiantes && v.estudiantes[e]) r['grupos/' + uid + '/' + g + '/estudiantes/' + e] = null;
      for (const [id, c] of Object.entries(cs || {})) {
        if (!(c.estudiantes && c.estudiantes[e])) continue;
        delete c.estudiantes[e];
        if (Object.keys(c.estudiantes).length) r['clases/' + uid + '/' + id + '/estudiantes/' + e] = null;
        else { Object.keys(r).filter(k => k.startsWith('clases/' + uid + '/' + id + '/')).forEach(k => delete r[k]); r['clases/' + uid + '/' + id] = null; r['notasClase/' + uid + '/' + id] = null; }
      }
      await f.db.ref().update(r);
      nombres.push(b.nombre || '—');
    }
    return nombres;
  }
  /* Lo que el estudiante escribió en su cuenta, para la ficha del profe: { nombre, sobre } o null si no tiene cuenta */
  async function sobreAlumno(a) {
    const e = a && (a.cuenta || (!a.manual ? a.uid : null));
    if (!e) return null;
    const { f } = await yo();
    const [nombre, sobre] = await Promise.all(['nombre', 'sobre'].map(k => leer(f, 'estudiantes/' + e + '/' + k).catch(() => null)));
    return { nombre: nombre || '', sobre: sobre || '' };
  }
  /* Sus clases con los profes que lo siguen teniendo, ordenadas por inicio */
  async function miAgenda() {
    const { f, uid } = await yo();
    const est = await leerE(f, 'estudiantes/' + uid).catch(oNulo);
    const profes = await misProfes(f, uid, est);
    const l = [];
    await Promise.all(profes.map(async p => {
      const ids = anotar('clasesDe/' + p.ficha + '/' + p.uid, await leerE(f, 'clasesDe/' + p.ficha + '/' + p.uid).catch(oNulo));
      await Promise.all(Object.keys(ids || {}).map(async id => {
        const c = await leerE(f, 'clases/' + p.uid + '/' + id).catch(oNulo);
        anotar('clases/' + p.uid + '/' + id + '/sala', c && c.sala);
        if (!c || !/^[a-z0-9-]{1,80}$/.test(String(c.tablero))) return;   /* con el nombre se arma el enlace «Entrar a la clase» */
        const x = Object.assign(deClase(id, c), { profe: p.uid, nombreProfe: p.nombre });
        if (c.sala) {
          x.salaAbierta = await salaAbierta(f, c.sala);
          /* cuándo vence, para que el perfil la quite a su hora aunque la pestaña siga abierta (auditoría integral §8.3) */
          if (x.salaAbierta) x.salaVence = window.LA_FB.sala.vence(await leerE(f, 'salas/' + c.sala + '/creada', 8000).catch(() => null));
        }
        l.push(x);
      }));
    }));
    return l.sort((a, b) => a.inicio - b.inicio);
  }
  /* Auditoría de acceso 5.1: la sala de una clase cuenta como abierta con la misma regla que usan vivo.js y abrirClase
     (LA_FB.sala.abierta: con dueño, sin cerrar y antes de que venza). Sin respuesta a tiempo o con otro error: null
     (no se muestra «Entrar», pero tampoco se dice que terminó). */
  async function salaAbierta(f, sala) {
    if (!/^[0-9a-zA-Z]{6,40}$/.test(String(sala))) return false;
    try {
      return await Promise.race([window.LA_FB.sala.abierta(f.db, sala),
        new Promise((_, no) => setTimeout(() => no(new Error('sin-conexion')), 8000))]);
    } catch (e) { return denegado(e) ? false : null; }
  }
  /* Tareas que sus profes le dejaron (tareasDe/<uid> y, de cada ficha unida, tareasPara/<profe>/<ficha>):
     pendientes y entregadas, las más nuevas primero. Una tarea dirigida a su ficha es suya: cuenta la entrega
     de su cuenta y, si no la hay, la más reciente (la pudo hacer sin cuenta). */
  /* Una sola tarea por hacer de cada tablero (Arley, 27-dic-2026: «aparece unas 4 veces y lleva al mismo enlace»). Las que
     creó solo el tablero («Desde el tablero») sobran si ya entregó ese tablero; una que el profe dejó a mano después de la
     entrega sí queda. Entre las que quedan, la más nueva. Las entregadas se conservan todas: son su historial. */
  const DEL_TABLERO = /^Desde el tablero/;
  /* La que crea solo el tablero aparece cuando el profe llega a la última página con ese estudiante (Arley, 27-dic-2026: «Al
     terminar el tablero»); mientras tanto el tablero sale como tema de clase. Una que el profe deja a mano aparece enseguida.
     av: el índice avance/<profe>/<ficha>, o undefined si no se pudo leer (entonces no se esconde nada). */
  const terminado = (av, tablero) => {
    if (av === undefined) return true;
    const x = (av || {})[tablero];
    return !!x && (!x.de || (+x.paso || 0) >= +x.de);
  };
  /* preferida(x): la que ya tiene avance en este aparato gana a una repetida más nueva, para no empezar de cero */
  function sinRepetir(l, preferida) {
    const gana = (x, y) => { const a = preferida && preferida(x) ? 1 : 0, b = preferida && preferida(y) ? 1 : 0; return a !== b ? a > b : (x.creada || 0) > (y.creada || 0); };
    const k = x => (x.profe || '') + '|' + x.tablero, entrega = {}, queda = {};
    l.filter(x => x.entregada).forEach(x => { entrega[k(x)] = Math.max(entrega[k(x)] || 0, x.fecha || 0); });
    l.filter(x => !x.entregada).forEach(x => {
      if (k(x) in entrega && (x.sola || (x.creada || 0) <= entrega[k(x)])) return;
      const y = queda[k(x)];
      if (!y || gana(x, y)) queda[k(x)] = x;
    });
    return l.filter(x => x.entregada || queda[k(x)] === x).map(({ sola, ...x }) => x);
  }
  async function misTareas() {
    const { f, uid } = await yo();
    const est = await leerE(f, 'estudiantes/' + uid).catch(oNulo);
    const profes = await misProfes(f, uid, est);
    const nombres = Object.fromEntries(profes.map(p => [p.uid, p.nombre]));
    const fichas = Object.fromEntries(profes.map(p => [p.uid, p.ficha]));
    const codigos = new Set();
    Object.keys(anotar('tareasDe/' + uid, await leerE(f, 'tareasDe/' + uid).catch(oNulo)) || {}).forEach(c => codigos.add(c));
    for (const p of profes.filter(x => x.ficha !== uid)) {
      Object.keys(anotar('tareasPara/' + p.uid + '/' + p.ficha, await leerE(f, 'tareasPara/' + p.uid + '/' + p.ficha).catch(oNulo)) || {}).forEach(c => codigos.add(c));
    }
    const avances = Object.fromEntries(await Promise.all(profes.map(async p => [p.uid, await leerE(f, 'avance/' + p.uid + '/' + p.ficha).catch(() => undefined)])));
    const l = await Promise.all([...codigos].map(async c => {
      const t = await leerE(f, 'tareas/' + c).catch(oNulo);
      anotar('tareas/' + c + '/comentario', t && t.comentario);
      if (!t || t.archivada || !(t.dueno in nombres)) return null;
      const e = t.entregas
        ? (t.entregas[uid] || (t.para && t.para === fichas[t.dueno]
          ? Object.values(t.entregas).sort((a, b) => (b.fecha || 0) - (a.fecha || 0))[0]
          : null))
        : null;
      const r = { profe: t.dueno, nombreProfe: nombres[t.dueno], tarea: c, tablero: t.tablero, creada: t.creada || 0, entregada: !!e, sola: DEL_TABLERO.test(t.etiqueta || '') };
      if (!e && r.sola && !terminado(avances[t.dueno], t.tablero)) return null;
      if (e) {
        r.aciertos = +(e.puntaje || {}).aciertos || 0; r.total = +(e.puntaje || {}).total || 0; r.fecha = e.fecha || 0;
        r.errores = Object.values(e.errores || {}); r.ejercicios = Object.values(e.ejercicios || {});
        if (e.reto) r.reto = String(e.reto);
      }
      if (t.comentario && (t.comentario.escrito || t.comentario.oral || t.comentario.rubrica || t.comentario.frases)) r.comentario = leeComentario(t.comentario);
      if (e && t.escucha) r.escucha = leeEscucha(t);
      return r;
    }));
    let duenos = {};
    try { duenos = JSON.parse(localStorage.getItem('la-practica') || '{}').duenos || {}; } catch (e) { /* sin almacenamiento o dato ilegible: gana la más nueva */ }
    return sinRepetir(l.filter(Boolean), x => duenos[x.tablero] === x.tarea).sort((a, b) => b.creada - a.creada);
  }
  async function dejarProfe(uidProfe) {
    const { f, uid } = await yo();
    /* unido por enlace: se desune (la ficha y su historial siguen siendo del profe) */
    const ficha = await leer(f, 'cuentaEn/' + uid + '/' + uidProfe).catch(() => null);
    if (ficha && ficha !== uid) {
      /* primero su nombre y su cuenta en la ficha del profe: sin eso seguiría leyendo la ficha */
      /* solo si la cuenta de la ficha sigue siendo la suya: si el profe ya la desunió (o esto quedó a
         medias), la lectura se niega y se sigue con lo demás para que pueda salir y volver a unirse */
      const suya = await leer(f, 'alumnos/' + uidProfe + '/' + ficha + '/cuenta').catch(() => null);
      if (suya === uid) {
        await f.db.ref('alumnos/' + uidProfe + '/' + ficha + '/cuentaNombre').remove().catch(e => console.warn(e));
        await f.db.ref('alumnos/' + uidProfe + '/' + ficha + '/cuenta').remove();
      }
      await f.db.ref('cuentaEn/' + uid + '/' + uidProfe).remove();
      await f.db.ref('estudiantes/' + uid + '/profes/' + uidProfe).remove();
      return;
    }
    if (ficha) await f.db.ref('cuentaEn/' + uid + '/' + uidProfe).remove().catch(() => {});
    await f.db.ref('alumnos/' + uidProfe + '/' + uid).remove();
    await f.db.ref('estudiantes/' + uid + '/profes/' + uidProfe).remove();
    await f.db.ref('clasesDe/' + uid + '/' + uidProfe).remove().catch(() => {});
  }

  /* Tableros a medias (avance.js): el índice avance/<profe>/<ficha>/<tablero> = { t, titulo }.
     Los documentos (avanceD/…) solo los lee el tablero. Lista plana, lo más reciente primero. */
  async function aMedias() {
    const { f, uid } = await yo();
    const v = (await leer(f, 'avance/' + uid)) || {};
    const out = [];
    for (const ficha in v) for (const tablero in (v[ficha] || {})) {
      const x = v[ficha][tablero] || {};
      out.push({ ficha, tablero, titulo: x.titulo || '', t: x.t || 0, paso: +x.paso || 0, de: +x.de || 0 });
    }
    return out.sort((a, b) => b.t - a.t);
  }
  /* El estudiante con cuenta unida ve por dónde va en cada tablero (el índice de su ficha) */
  /* Repaso de sus errores (20-dic-2026): estudiantes/<uid>/repaso/<clave> = { n: aciertos en días distintos, t: último intento } */
  async function miRepaso() {
    const { f, uid } = await yo();
    return await leer(f, 'estudiantes/' + uid + '/repaso').catch(() => null) || {};
  }
  async function guardarRepaso(k, n) {
    const { f, uid } = await yo();
    if (!/^[a-z0-9]{4,16}$/.test(k)) throw new Error('clave');
    await f.db.ref('estudiantes/' + uid + '/repaso/' + k).set({ n: Math.max(0, Math.min(50, n | 0)), t: f.TS });
  }
  async function miAvance() {
    const { f, uid } = await yo();
    const est = await leer(f, 'estudiantes/' + uid).catch(() => null);
    const out = [];
    for (const p of await misProfes(f, uid, est)) {
      const v = await leer(f, 'avance/' + p.uid + '/' + p.ficha).catch(() => null) || {};
      for (const tablero in v) {
        const x = v[tablero] || {};
        out.push({ tablero, titulo: x.titulo || '', t: x.t || 0, paso: +x.paso || 0, de: +x.de || 0 });
      }
    }
    return out.sort((a, b) => b.t - a.t);
  }

  /* Pestaña Tareas, por estudiante: las tareas que se le dejaron a él (para) con o sin entrega, y las
     generales que entregó con su cuenta o con su mismo nombre (sin tildes ni mayúsculas: muchos entregan
     sin cuenta). Con sus errores, ejercicios y reto, para retomarlos en clase. Lo más reciente primero. */
  async function tareasPorEstudiante() {
    const { f, uid } = await yo();
    const [fichas, indice, avances] = await Promise.all([leer(f, 'alumnos/' + uid), leer(f, 'tareasPorProfe/' + uid).catch(() => null),
      leer(f, 'avance/' + uid).catch(() => undefined)]);
    const tareas = (await Promise.all(Object.keys(indice || {}).map(c => leer(f, 'tareas/' + c).then(t => [c, t]).catch(() => [c, null]))))
      .filter(([, t]) => t);
    return Object.entries(fichas || {}).map(([id, a]) => {
      const cuenta = a && a.cuenta;
      const suyas = [];
      for (const [c, t] of tareas) {
        const ents = t.entregas || {};
        const recientes = Object.values(ents).sort((x, y) => (y.fecha || 0) - (x.fecha || 0));
        const n = norm(a && a.nombre);
        const e = ents[id] || (cuenta && ents[cuenta]) ||
          (t.para === id ? recientes[0] : null) ||
          (!t.para && n ? recientes.find(x => norm(x.nombre) === n) : null) || null;
        if (!e && (t.para !== id || t.archivada)) continue;
        /* el profe ve por hacer lo mismo que ve su estudiante */
        if (!e && DEL_TABLERO.test(t.etiqueta || '') && !terminado(avances === undefined ? undefined : (avances || {})[id], t.tablero)) continue;
        const p = (e && e.puntaje) || {};
        suyas.push({ tarea: c, tablero: t.tablero, creada: t.creada || 0, entregada: !!e, fecha: e ? e.fecha || 0 : 0,
          aciertos: +p.aciertos || 0, total: +p.total || 0, para: t.para === id, sola: DEL_TABLERO.test(t.etiqueta || ''),
          errores: e ? Object.values(e.errores || {}) : [], ejercicios: e ? Object.values(e.ejercicios || {}) : [],
          reto: e && e.reto ? String(e.reto) : '', lengua: e && e.lengua ? e.lengua : '',
          quien: e ? (Object.keys(ents).find(k => ents[k] === e) || '') : '',
          comentario: t.comentario ? leeComentario(t.comentario) : null, escucha: leeEscucha(t) });
      }
      suyas.sort((x, y) => (y.fecha || y.creada) - (x.fecha || x.creada));
      return { uid: id, nombre: (a && a.nombre) || '', tareas: sinRepetir(suyas) };
    }).sort((x, y) => x.nombre.localeCompare(y.nombre, 'es'));
  }
  const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

  /* Agregar un estudiante desde el panel (9 dic. 2026): ficha sin cuenta (m…) y su enlace personal
     al instante. Si ya hay alguien con ese nombre, se devuelve esa ficha. */
  async function crearAlumno(nombre) {
    const { f, uid } = await yo();
    nombre = String(nombre || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (!nombre) throw new Error('sin-nombre');
    const v = await leer(f, 'alumnos/' + uid) || {};
    let id = Object.keys(v).find(k => v[k] && norm(v[k].nombre) === norm(nombre));
    const nuevo = !id;
    if (!id) {
      id = 'm' + azar(9);
      await f.db.ref('alumnos/' + uid + '/' + id).set({ nombre, unido: f.TS, manual: true });
    }
    const enlace = await enlaceDe(id).catch(() => null);
    return { uid: id, nuevo, enlace };
  }

  async function quitarAMedias(ficha, tablero) {
    const { f, uid } = await yo();
    await f.db.ref('avanceD/' + uid + '/' + ficha + '/' + tablero).remove();
    await f.db.ref('avance/' + uid + '/' + ficha + '/' + tablero).remove();
  }

  window.LA_ESPACIO = { id10, norm, crearAlumno, aMedias, quitarAMedias, miAvance, miRepaso, guardarRepaso, tareasPorEstudiante, invitacion, nuevaInvitacion, enlaceDe, cambiarEnlace, alumnos, actualizarAlumno, quitarAlumno,
    grupos, guardarGrupo, borrarGrupo, clases, guardarClase, borrarClase, marcarHecha, abrirClase, fechaLocal, leido,
    ficha, avance, nota, guardarNota, notasFicha, guardarNotaCampo, guardarPrep, preps, asignarTablero, guardarPreparacion, prepGuardada, agregarObs, borrarObs, marcarError, comentarTarea, audioDe, conGrabacion, pedirEscucha, quitarEscucha, dosAudios, guardarEscucha, RUBRICA, PASOS,
    unirse, unirseConEnlace, miPerfil, guardarMiCuenta, borrarMisDatos, limpiarBajas, sobreAlumno, dejarProfe, miAgenda, misTareas };
})();
