/* =====================================================================
   progreso.js · Lingua's Academy
   Cálculos del panel «Mi progreso» del estudiante (estudiantes.html, perfil.js).
   Funciones puras: reciben lo que ya leyó perfil.js (agenda, tareas, catálogo y
   datos de práctica) y no tocan Firebase ni la página. Nada se inventa: todo sale
   de las clases, las tareas y sus entregas, el catálogo y practica/datos/*.js.
   ===================================================================== */
(function () {
  'use strict';

  var EN_CURSO = 2 * 3600 * 1000;   /* una clase que empezó hace menos de 2 h todavía es la próxima */
  var DOMINA = 80;                 /* % de una tarea desde el que sus frases cuentan como dominadas */

  function nombreDe(archivo) { return String(archivo || '').replace(/\.html$/, ''); }
  function indice(catalogo) {
    var r = {};
    (catalogo || []).forEach(function (c) { r[nombreDe(c.archivo)] = c; });
    return r;
  }
  function pct(a, b) { return b > 0 ? Math.round(100 * a / b) : null; }
  function entregadas(tareas) {
    return (tareas || []).filter(function (t) { return t && t.entregada; });
  }
  /* Tableros vistos: clases hechas (las más recientes primero) y tareas entregadas, sin repetir */
  function vistos(agenda, tareas) {
    var l = [];
    (agenda || []).filter(function (c) { return c && c.hecha; })
      .sort(function (a, b) { return (b.inicio || 0) - (a.inicio || 0); })
      .map(function (c) { return c.tablero; })
      .concat(entregadas(tareas).map(function (t) { return t.tablero; }))
      .forEach(function (n) { if (n && l.indexOf(n) < 0) l.push(n); });
    return l;
  }
  /* El valor con más votos; empate → el último en orden (el nivel más alto) */
  function masVisto(cuenta) {
    var mejor = null;
    Object.keys(cuenta).sort().forEach(function (k) { if (mejor === null || cuenta[k] >= cuenta[mejor]) mejor = k; });
    return mejor;
  }

  /* Cuadro de cifras, tareas, tableros por nivel, siguiente tema y próxima clase */
  function calcular(o) {
    var agenda = o.agenda || [], tareas = o.tareas || [], cat = indice(o.catalogo), ahora = o.ahora || Date.now();
    var hechas = agenda.filter(function (c) { return c && c.hecha; });
    var vs = vistos(agenda, tareas);
    var ent = entregadas(tareas);
    var a = 0, b = 0;
    ent.forEach(function (t) { if (t.total > 0) { a += +t.aciertos || 0; b += +t.total; } });

    var conCat = vs.filter(function (n) { return cat[n]; });
    var idiomas = {};
    conCat.forEach(function (n) { idiomas[cat[n].idioma] = (idiomas[cat[n].idioma] || 0) + 1; });
    var idioma = masVisto(idiomas);
    var porNivel = {}, niveles = {};
    conCat.filter(function (n) { return cat[n].idioma === idioma; }).forEach(function (n) {
      var nv = cat[n].nivel;
      niveles[nv] = (niveles[nv] || 0) + 1;
      if (!porNivel[nv]) porNivel[nv] = { vistos: [], total: 0 };
      porNivel[nv].vistos.push(n);
    });
    Object.keys(porNivel).forEach(function (nv) {
      porNivel[nv].vistos.sort();
      porNivel[nv].total = (o.catalogo || []).filter(function (c) { return c.idioma === idioma && c.nivel === nv; }).length;
    });
    var orden = {};
    Object.keys(porNivel).sort().forEach(function (k) { orden[k] = porNivel[k]; });
    var nivel = masVisto(niveles), siguiente = null;
    /* del mismo público que lo que ya vio (adultos o niños) */
    var publicos = {};
    conCat.forEach(function (n) { if (cat[n].publico) publicos[cat[n].publico] = (publicos[cat[n].publico] || 0) + 1; });
    var publico = masVisto(publicos);
    if (nivel) {
      (o.catalogo || []).some(function (c) {
        var n = nombreDe(c.archivo);
        if (c.idioma === idioma && c.nivel === nivel && vs.indexOf(n) < 0 && (!publico || !c.publico || c.publico === publico)) { siguiente = n; return true; }
        return false;
      });
    }
    var proxima = agenda.filter(function (c) { return c && !c.hecha && (c.inicio || 0) >= ahora - EN_CURSO; })
      .sort(function (x, y) { return x.inicio - y.inicio; })[0] || null;

    return {
      nivel: nivel, idioma: idioma, publico: publico,
      cifras: { clases: hechas.length, temas: vs.length, tareasHechas: ent.length, tareasTotal: tareas.length, aciertos: pct(a, b) },
      porHacer: tareas.filter(function (t) { return t && !t.entregada; }),
      hechas: ent.slice().sort(function (x, y) { return (y.fecha || 0) - (x.fecha || 0); }),
      vistos: vs,
      vistosPorNivel: orden,
      siguiente: siguiente,
      proxima: proxima
    };
  }

  /* Frases de repaso de los tableros vistos («lo que ya manejas»), primero las dominadas */
  function manejas(vs, practica, tareas, catalogo, est) {
    var cat = indice(catalogo), mejor = {};
    entregadas(tareas).forEach(function (t) {
      var p = pct(+t.aciertos || 0, +t.total || 0);
      if (p !== null && (mejor[t.tablero] == null || p > mejor[t.tablero])) mejor[t.tablero] = p;
    });
    var l = [];
    (vs || []).forEach(function (n) {
      var d = practica && practica[n];
      if (!d || !Array.isArray(d.repaso)) return;
      var lengua = (cat[n] && cat[n].idioma) || 'es';
      /* con estados (paso 7): «ya te sale bien» si el tema está en consolidación o consolidado; sin ellos, el umbral viejo */
      var dominada = est ? (est[n] === 'consolidacion' || est[n] === 'consolidado') : mejor[n] != null && mejor[n] >= DOMINA;
      d.repaso.forEach(function (r) {
        var f = r && (typeof r === 'string' ? r : (r[lengua] || r.es));
        if (f) l.push({ frase: f, tablero: n, dominada: dominada });
      });
    });
    return l.filter(function (x) { return x.dominada; }).concat(l.filter(function (x) { return !x.dominada; })).slice(0, 12);
  }

  /* Estado de cada tema visto (paso 7 de la revisión, 20-dic-2026). Reemplaza el umbral del 80 % por evidencia:
       presentado    lo vio en clase (o lo está trabajando con su profe), sin evidencia propia todavía
       practicado    entregó una tarea de ese tablero
       consolidacion además, una evidencia de que le sale bien: la tarea sin errores, o ya acertó en el repaso alguno de sus errores
       consolidado   competencia demostrada de forma autónoma, con evidencia suficiente:
                     · todos sus errores de ese tablero acertados en tres días distintos del repaso, o
                     · su profe lo validó de forma explícita (casilla «Doy este tema por consolidado», comentario.consolida), o
                     · rúbrica COMPLETA en «Logrado» (todos los criterios de cada destreza valorada) MÁS una evidencia propia
                       (tarea sin errores o acierto en el repaso).
                     Una rúbrica parcial sigue siendo parcial: nunca consolida (segunda auditoría, AUD-02, 20-dic-2026).
     tarjetas: las del repaso de errores ({ tablero, n }), opcional (el profe no las tiene). */
  var ESTADOS = ['presentado', 'practicado', 'consolidacion', 'consolidado'];
  var CRITERIOS = { e: ['claro', 'gram', 'voc'], o: ['fluidez', 'gram', 'pron'], m: ['enc', 'her', 'ent', 'imp'] };
  /* rúbrica completa y toda en 3: cada destreza valorada tiene sus tres criterios, y todos están en «Logrado» */
  function rubricaLograda(t) {
    var r = t && t.comentario && t.comentario.rubrica, hay = 0, ok = true;
    if (!r) return false;
    Object.keys(CRITERIOS).forEach(function (d) {
      if (!r[d] || !Object.keys(r[d]).length) return;
      hay++;
      CRITERIOS[d].forEach(function (k) { if (+r[d][k] !== 3) ok = false; });
    });
    return hay > 0 && ok;
  }
  function validadaProfe(t) { return !!(t && t.comentario && t.comentario.consolida === true); }
  function estados(vs, tareas, tarjetas) {
    var ent = entregadas(tareas), r = {};
    (vs || []).forEach(function (n) {
      var de = ent.filter(function (t) { return t.tablero === n; });
      var tj = (tarjetas || []).filter(function (x) { return x && x.tablero === n; });
      var sinErr = de.some(function (t) { return !(t.errores || []).length && +t.total > 0 && +t.aciertos === +t.total; });
      var propia = sinErr || tj.some(function (x) { return x.n >= 1; });
      var e = 'presentado';
      if (de.length) e = 'practicado';
      if (de.length && (propia || de.some(rubricaLograda))) e = 'consolidacion';
      if (de.some(validadaProfe) || (propia && de.some(rubricaLograda)) || (de.length && tj.length && tj.every(function (x) { return x.n >= 3; }))) e = 'consolidado';
      r[n] = e;
    });
    return r;
  }
  /* Por destreza dominante del catálogo (campo habilidad): cuántos temas en cada estado */
  function destrezas(est, catalogo) {
    var cat = indice(catalogo), r = {};
    Object.keys(est || {}).forEach(function (n) {
      var h = cat[n] && cat[n].habilidad;
      if (!h) return;
      var d = r[h] || (r[h] = { temas: 0, presentado: 0, practicado: 0, consolidacion: 0, consolidado: 0 });
      d.temas++; d[est[n]]++;
    });
    return r;
  }

  /* «Para mejorar»: sus últimos 5 errores con la forma correcta y el tipo de ejercicio que más le cuesta */
  function mejorar(tareas) {
    var ent = entregadas(tareas).sort(function (x, y) { return (y.fecha || 0) - (x.fecha || 0); });
    var errores = [];
    ent.forEach(function (t) {
      (t.errores || []).forEach(function (e) {
        if (e && e.correcto) errores.push({ escrito: String(e.escrito || ''), correcto: String(e.correcto), tablero: t.tablero });
      });
    });
    var tipos = {};
    ent.forEach(function (t) {
      (t.ejercicios || []).forEach(function (x) {
        if (!x) return;
        var tot = +x.total || 0, ac = +x.aciertos || 0;
        if (tot <= 0 || ac > tot) return;
        var k = String(x.tipo || 'otro'), v = tipos[k] || (tipos[k] = { a: 0, b: 0 });
        v.a += ac; v.b += tot;
      });
    });
    var tipo = null;
    Object.keys(tipos).forEach(function (k) {
      var p = pct(tipos[k].a, tipos[k].b);
      if (p < DOMINA && (tipo === null || p < tipo.pct)) tipo = { tipo: k, pct: p };
    });
    return { errores: errores.slice(0, 5), tipo: tipo };
  }

  /* Puntaje de cada tarea entregada en el tiempo, para la gráfica */
  function serie(tareas) {
    return entregadas(tareas).filter(function (t) { return t.total > 0; })
      .sort(function (x, y) { return (x.fecha || 0) - (y.fecha || 0); })
      .map(function (t) { return { fecha: t.fecha || 0, pct: pct(+t.aciertos || 0, +t.total), tablero: t.tablero }; });
  }

  /* ===== Rutas de aprendizaje (21-dic-2026; orden pedagógico revisado por la tercera auditoría, AUD3-13) =====
     Cada tablero publicado tiene su herramienta del mapa de habilidades (instrucciones/mapa-habilidades.md). El mapa numera,
     pero no ordena: el orden de la ruta lo da ORDEN, nivel por nivel, con un criterio único: primero las preguntas y formas
     que los demás tableros dan por sabidas, después las situaciones que las combinan, y al final las simulaciones más abiertas.
     PRERREQ dice qué tablero conviene haber visto antes de otro (solo cuando el segundo usa formas del primero).
     A1  niños: tienes el balde (tengo, tienes, tiene: G3) → dónde está el gato (está + lugar: G6) → Simón dice (imperativo tú: G10).
         Adultos: café (¿tiene?, hay, ¿cuánto es?, quiero) → plaza (repite «me regala» y «¿cuánto?» y suma vale/valen y cantidades)
         → dónde queda (usa «¿hay un…?» y estrena el imperativo de usted: siga, voltee, cruce) → nos vemos el sábado
         (horas con números, proponer y negarse: la interacción más abierta).
         → los domingos de ciclovía (G4 + G7: el presente completo, -ar/-er/-ir y voy, hago, salgo; usa las horas del sábado)
         → el paseo de olla (el pasado en versión A1: fui, hice, llevé, comí, estuvo; se apoya en el presente de la ciclovía)
         → en el hostal (G1 + G2: ser para quién eres, estar para dónde y cómo estás; presentarse)
         → qué te gusta hacer (G5: gustar con me, te, le, nos, les; también y tampoco)
         → el turno de noche (G8: verbos reflexivos de la rutina con me, te, se, nos)
         → el puente festivo (G9: ir a + infinitivo para planes)
         → tengo que hacer vueltas (G3: tener y tener que + infinitivo)
         → la oficina nueva (G6: hay / está, están + lugar)
         → cuida mis matas (G10: instrucciones con tú, riega / pon / haz / ven).
     A2  médico (todo en presente: me duele, tengo, tienes que) → me encanta esa canción (verbos como gustar:
         encanta, aburre, molesta, con le/les y también/tampoco) → bus (presente + comparativos) → me lo prestas
         (pronombres lo/la/se lo, en presente, sobre pedidos ya conocidos) → has acampado (G12: el pretérito perfecto, para hablar de
         experiencias, con ya y todavía no) → el día del trasteo (G13: el pretérito
         indefinido completo, regular e irregular, para contar un día) → juegos de antes (el segundo pasado, el
         imperfecto, para narrar) → se fue la luz (G15: los dos pasados juntos, la escena y lo que pasó)
         → qué está pasando (estar + gerundio para contar lo que pasa ahora; la lectura usa los dos pasados)
         → todavía está disponible (G11: ser y estar completos al describir y vender algo usado; la lectura usa los pasados)
         → el año que viene (G16: el futuro, de «voy a viajar» a «viajaré», con «si + presente»)
         → cuál me llevo (G17: comparar y elegir, con el superlativo; la lectura usa el imperfecto)
         → respira y no corras (G19: instrucciones con tú y con usted, con «no», y pedir un favor)
         → hay que subir despacio (G20: tener que, hay que, deberías y no deberías)
         → por eso llegué tarde (G22: porque, pero y por eso para explicar y contrastar).
     B1  así se prepara («se» impersonal y pasiva refleja) → para dónde va (por/para al mandar una encomienda, con el
         indefinido de A2) → entrevista (perífrasis y pasado, termina en simulacro)
         → ojalá que se adapte (estrena el subjuntivo: recomendar y desear con «que» + subjuntivo)
         → ya supiste (pluscuamperfecto: necesita los pasados para contar y reaccionar).
     B2  se estima que (pasiva con ser y «se» en indicativo, para resumir una noticia: la forma más sencilla del nivel)
         → redes a debate (creo / no creo que + subjuntivo presente) → la reseña (me gustó que + imperfecto de subjuntivo)
         → siempre y cuando (negociar un precio: siempre y cuando / a menos que + subjuntivo, si + pagara + condicional)
         → fue de chiripa (si + hubiera + participio, la forma más compleja).
     C1  una lengua, muchas voces (reconocer variedades: receptiva) → queridas familias (registros: un aviso para
         públicos distintos, lenguaje inclusivo) → presentar un proyecto (monólogo con marcadores)
         → estaba perdida (conjeturas con subjuntivo y futuro/condicional de probabilidad, sobre un caso real)
         → mediar entre vecinos (reformular y proponer con subjuntivo en interacción: la más exigente).
     C2  frases hechas (léxico y registro) → qué maravilla (la ironía juega con esas expresiones y con como si / ni que)
         → diez días en el mar (conectores y puntuación de un relato real: la cohesión que pide el escrito final)
         → argumentar con matices (escrito argumentativo que lo reúne todo).
     Un tablero nuevo que no esté en ORDEN va al final, por su código del mapa (G antes que S): al publicar uno, ponerlo aquí. */
  var HERRAMIENTA = {
    'a1-como-se-escribe': 'P1', 'a1-el-o-la': 'P2', 'a1-me-repite-el-numero': 'P3', 'a1-es-tu-hermana': 'P4', 'a1-este-o-ese': 'P5', 'a1-que-necesito': 'P6', 'a1-cuando-es-tu-cumpleanos': 'P7', 'a1-en-el-cafe': 'S2', 'a1-tienes-el-balde': 'G3', 'a1-simon-dice': 'G10', 'a1-mi-superheroe-puede-volar': 'G7', 'a1-el-renacuajo-paseador': 'G4', 'a1-la-heladeria-de-frutas': 'G5', 'a1-se-perdio-mi-peluche': 'G1', 'a1-donde-esta-el-gato': 'G6', 'a1-donde-queda': 'S3', 'a1-en-la-plaza': 'S4', 'a1-nos-vemos-el-sabado': 'S5', 'a1-los-domingos-de-ciclovia': 'G4', 'a1-el-paseo-de-olla': 'G13', 'a1-en-el-hostal': 'G1', 'a1-que-te-gusta-hacer': 'G5', 'a1-el-turno-de-noche': 'G8', 'a1-el-puente-festivo': 'G9', 'a1-tengo-que-hacer-vueltas': 'G3', 'a1-la-oficina-nueva': 'G6', 'a1-cuida-mis-matas': 'G10', 'a1-a-que-hora-abre': 'S8', 'a1-el-taller-de-ceramica': 'S1', 'a1-tu-empiezas': 'G7', 'a1-quien-es-marta': 'G1', 'a1-manana-madrugamos': 'G8',
    'a2-los-juegos-de-antes': 'G14', 'a2-se-fue-la-luz': 'G15', 'a2-todavia-esta-disponible': 'G11', 'a2-mis-propositos': 'G16', 'a2-cual-me-llevo': 'G17', 'a2-respira-y-no-corras': 'G19', 'a2-hay-que-subir-despacio': 'G20', 'a2-por-eso-llegue-tarde': 'G22', 'a2-me-lo-prestas': 'G18', 'a2-has-acampado': 'G12', 'a2-el-dia-del-trasteo': 'G13', 'a2-me-encanta-esa-cancion': 'G21', 'a2-este-bus-me-sirve': 'S10', 'a2-en-el-medico': 'S11', 'a2-las-llaves-del-apartamento': 'S13', 'a2-el-vecino-de-asiento': 'S17', 'a2-le-dejo-un-recado': 'S14', 'a2-me-quedo-muy-corto': 'S16', 'a2-el-restaurante-que-no-existia': 'S9', 'a2-se-busca-probador-de-dulces': 'S15', 'a2-la-otra-sidney': 'S17', 'a2-me-encantaria-pero-no-puedo': 'S18',
    'b1-asi-se-prepara': 'G28', 'b1-para-donde-va': 'G29', 'b1-la-entrevista': 'S19', 'b1-ojala-que-se-adapte': 'G23', 'b1-ya-supiste': 'S24', 'b1-el-que-busca-encuentra': 'G30', 'b1-cambio-de-vida': 'S21', 'b1-dos-versiones': 'G27', 'b1-dijo-que-llegaba-a-las-seis': 'G26', 'b1-para-abrir-en-diez-anos': 'G23', 'b1-vuelven-a-tejerlo': 'G31', 'b1-te-irias-a-una-isla': 'G24', 'b1-si-nos-ganaramos-la-loteria': 'G25', 'b1-me-llego-roto': 'S20', 'b1-un-parque-para-todos': 'S22', 'b1-me-bloquearon-la-tarjeta': 'S23', 'b1-otra-vez-la-loza-sucia': 'G23',
    'b2-fue-de-chiripa': 'G34', 'b2-redes-a-debate': 'S26', 'b2-la-resena': 'S27', 'b2-siempre-y-cuando': 'S29', 'b2-se-estima-que': 'S30', 'b2-aunque-este-cerrada': 'G35', 'b2-casa-u-oficina': 'S29', 'b2-el-teatro-vacio': 'G36', 'b2-se-me-olvido-avisar': 'G37', 'b2-el-tesoro-que-se-fue': 'G39', 'b2-lo-que-nadie-me-dijo': 'S28', 'b2-la-gota-que-nadie-vio-caer': 'G38', 'b2-la-carta-que-cambio-una-cara': 'S27',
    'c1-una-lengua-muchas-voces': 'G46', 'c1-queridas-familias': 'G45', 'c1-estaba-perdida': 'G42', 'c1-presentar-un-proyecto': 'S31', 'c1-mediar-entre-vecinos': 'S32', 'c1-si-no-es-mucha-molestia': 'G40', 'c1-el-mapa-que-nos-engana': 'S31',
    'c2-que-maravilla': 'G41', 'c2-diez-dias-en-el-mar': 'G43', 'c2-frases-hechas': 'G44', 'c2-oro-parece': 'G41', 'c2-lo-que-quiso-decir': 'G40', 'c2-argumentar-con-matices': 'S33'
  };
  var ORDEN = [
    'a1-tienes-el-balde', 'a1-donde-esta-el-gato', 'a1-simon-dice', 'a1-se-perdio-mi-peluche', 'a1-la-heladeria-de-frutas', 'a1-el-renacuajo-paseador', 'a1-mi-superheroe-puede-volar',
    'a1-como-se-escribe', 'a1-el-o-la', 'a1-me-repite-el-numero', 'a1-es-tu-hermana', 'a1-este-o-ese', 'a1-que-necesito', 'a1-cuando-es-tu-cumpleanos', 'a1-en-el-cafe', 'a1-en-la-plaza', 'a1-donde-queda', 'a1-nos-vemos-el-sabado', 'a1-los-domingos-de-ciclovia', 'a1-el-paseo-de-olla', 'a1-en-el-hostal', 'a1-que-te-gusta-hacer', 'a1-el-turno-de-noche', 'a1-el-puente-festivo', 'a1-tengo-que-hacer-vueltas', 'a1-la-oficina-nueva', 'a1-cuida-mis-matas', 'a1-a-que-hora-abre', 'a1-el-taller-de-ceramica', 'a1-tu-empiezas', 'a1-quien-es-marta', 'a1-llevo-chaqueta', 'a1-casi-nunca', 'a1-lo-guardo-o-lo-regalo', 'a1-que-le-regalo', 'a1-manana-madrugamos',
    'a2-en-el-medico', 'a2-me-encanta-esa-cancion', 'a2-este-bus-me-sirve', 'a2-me-lo-prestas', 'a2-has-acampado', 'a2-el-dia-del-trasteo', 'a2-los-juegos-de-antes', 'a2-se-fue-la-luz', 'a2-que-esta-pasando', 'a2-todavia-esta-disponible', 'a2-mis-propositos', 'a2-cual-me-llevo', 'a2-respira-y-no-corras', 'a2-hay-que-subir-despacio', 'a2-por-eso-llegue-tarde', 'a2-las-llaves-del-apartamento', 'a2-el-vecino-de-asiento', 'a2-hay-alguien', 'a2-cuanto-tiempo', 'a2-le-dejo-un-recado', 'a2-me-quedo-muy-corto', 'a2-el-restaurante-que-no-existia', 'a2-se-busca-probador-de-dulces', 'a2-la-otra-sidney', 'a2-me-encantaria-pero-no-puedo',
    'b1-asi-se-prepara', 'b1-para-donde-va', 'b1-la-entrevista', 'b1-ojala-que-se-adapte', 'b1-ya-supiste', 'b1-el-que-busca-encuentra', 'b1-cambio-de-vida', 'b1-dos-versiones', 'b1-dijo-que-llegaba-a-las-seis', 'b1-para-abrir-en-diez-anos', 'b1-vuelven-a-tejerlo', 'b1-te-irias-a-una-isla', 'b1-si-nos-ganaramos-la-loteria', 'b1-me-llego-roto', 'b1-un-parque-para-todos', 'b1-yo-pense-que-ya-sabias', 'b1-me-bloquearon-la-tarjeta', 'b1-y-mi-pedido-que', 'b1-otra-vez-la-loza-sucia',
    'b2-se-estima-que', 'b2-redes-a-debate', 'b2-la-resena', 'b2-siempre-y-cuando', 'b2-fue-de-chiripa', 'b2-aunque-este-cerrada', 'b2-casa-u-oficina', 'b2-el-teatro-vacio', 'b2-que-fue-de-rocio', 'b2-se-me-olvido-avisar', 'b2-el-tesoro-que-se-fue', 'b2-el-que-lo-encuentre', 'b2-lo-que-nadie-me-dijo', 'b2-la-gota-que-nadie-vio-caer', 'b2-la-carta-que-cambio-una-cara',
    'c1-una-lengua-muchas-voces', 'c1-queridas-familias', 'c1-presentar-un-proyecto', 'c1-estaba-perdida', 'c1-mediar-entre-vecinos', 'c1-si-no-es-mucha-molestia', 'c1-autentico-o-falso', 'c1-el-mapa-que-nos-engana',
    'c2-frases-hechas', 'c2-que-maravilla', 'c2-diez-dias-en-el-mar', 'c2-oro-parece', 'c2-lo-que-quiso-decir', 'c2-la-noche-de-los-marcianos', 'c2-argumentar-con-matices'
  ];
  var PRERREQ = {
    'a1-en-la-plaza': ['a1-en-el-cafe'], 'a1-donde-queda': ['a1-en-el-cafe'], 'a1-nos-vemos-el-sabado': ['a1-en-el-cafe'],
    'b1-ya-supiste': ['b1-la-entrevista'],
    'b2-la-resena': ['b2-redes-a-debate'], 'b2-fue-de-chiripa': ['b2-la-resena'],
    'c1-mediar-entre-vecinos': ['c1-presentar-un-proyecto'],
    'c2-que-maravilla': ['c2-frases-hechas']
  };
  function claveMapa(n, i) {
    var o = ORDEN.indexOf(n);
    if (o >= 0) return o;
    var m = /^([GS])(\d+)$/.exec(HERRAMIENTA[n] || '');
    return m ? 10000 + (m[1] === 'G' ? 0 : 1000) + (+m[2]) : 100000 + i;
  }
  /* o: { catalogo, nivel, idioma, publico, est (estados por tablero), enCurso: [tablero…] }
     → [{ tablero, herramienta, estado, requiere: [tableros previos aún sin ver] }] con estado: consolidado · consolidacion ·
     practicado · presentado · encurso · siguiente · pendiente. «Siguiente» es el primero sin ver cuyos prerrequisitos ya
     se vieron (si ninguno los tiene completos, el primero sin ver). */
  function ruta(o) {
    var lista = [];
    (o.catalogo || []).forEach(function (c, i) {
      var n = nombreDe(c.archivo);
      if (c.nivel !== o.nivel || (o.idioma && c.idioma !== o.idioma)) return;
      if (o.publico && c.publico && c.publico !== o.publico) return;
      lista.push({ tablero: n, herramienta: HERRAMIENTA[n] || '', k: claveMapa(n, i) });
    });
    lista.sort(function (x, y) { return x.k - y.k; });
    var est = o.est || {}, curso = o.enCurso || [], enLista = {};
    lista.forEach(function (x) { enLista[x.tablero] = 1; });
    var visto = function (n) { return !!est[n] || curso.indexOf(n) >= 0; };
    lista.forEach(function (x) {
      var e = est[x.tablero];
      if (curso.indexOf(x.tablero) >= 0 && (!e || e === 'presentado')) e = 'encurso';
      x.estado = e || null; delete x.k;
      x.requiere = (PRERREQ[x.tablero] || []).filter(function (r) { return enLista[r] && !visto(r); });
    });
    var libres = lista.filter(function (x) { return !x.estado; });
    var sig = libres.filter(function (x) { return !x.requiere.length; })[0] || libres[0];
    libres.forEach(function (x) { x.estado = x === sig ? 'siguiente' : 'pendiente'; });
    return lista;
  }

  /* ===== El tablero que le conviene (22-dic-2026, Arley: «debe saber qué tablero le conviene al estudiante siguiendo su
     desempeño») =====
     Función pura: recibe lo que el panel ya leyó y devuelve el tablero y el motivo, para que el profe vea por qué.
     El profe decide: esto orienta, no asigna. El tablero sin terminar y el asignado por el profe mandan antes (panel).
     Qué mira, en este orden:
       1. Refuerzo. Una de sus 3 últimas tareas quedó por debajo de FLOJO, o el profe valoró un criterio de la rúbrica en
          «todavía no», y no hay evidencia posterior (el tema sigue en «practicado» y no volvió a abrir ese tablero):
          conviene otro tablero sin ver con la misma herramienta del mapa (otro tema) o, si no hay, retomar ese.
       2. Subir. Con MINIMO tareas o más, las 3 últimas en LISTO o más y al menos la mitad de la ruta del nivel vista:
          el primero de la ruta del nivel siguiente.
       3. Ruta. El siguiente de la ruta de su nivel (ORDEN y PRERREQ), no el primero del catálogo.
       4. Sin tableros libres en su nivel: el primero de la ruta del siguiente.
     Con menos de MINIMO tareas no se saca ninguna conclusión del puntaje: se sigue la ruta y se dice que hay pocos datos.
     o: { catalogo, idioma, publico, nivel, vistos: [{ tablero, t }], tareas, tarjetas (repaso, opcional) }
     → { tablero, motivo: retomar · retomarRub · otroTema · subir · ruta · subirFin · nada, tono (solo en ruta: nuevo · pocos ·
         bien · flojo · normal), nivel, p (% de las 3 últimas tareas, o de la tarea floja), n (tareas con puntaje), de } */
  var NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var FLOJO = 60, LISTO = 80, MINIMO = 3;
  function rubricaFloja(t) {
    var r = t && t.comentario && t.comentario.rubrica, floja = false;
    if (r) Object.keys(r).forEach(function (d) { Object.keys(r[d] || {}).forEach(function (k) { if (+r[d][k] === 1) floja = true; }); });
    return floja;
  }
  function recomendar(o) {
    var idioma = o.idioma || 'es', publico = o.publico || 'adultos';
    var nivel = NIVELES.indexOf(o.nivel) >= 0 ? o.nivel : 'A1';
    var catalogo = (o.catalogo || []).filter(function (c) { return c && !c.prueba && c.idioma === idioma && (c.publico || 'adultos') === publico; });
    var cat = indice(catalogo);
    var vs = (o.vistos || []).filter(function (v) { return v && v.tablero; });
    var nombres = vs.map(function (v) { return v.tablero; });
    var ultimaVez = {};
    vs.forEach(function (v) { ultimaVez[v.tablero] = Math.max(ultimaVez[v.tablero] || 0, v.t || 0); });
    var est = estados(nombres, o.tareas, o.tarjetas);
    var con = entregadas(o.tareas).filter(function (t) { return +t.total > 0; })
      .sort(function (x, y) { return (y.fecha || 0) - (x.fecha || 0); });
    var ult = con.slice(0, 3), a = 0, b = 0;
    ult.forEach(function (t) { a += +t.aciertos || 0; b += +t.total; });
    var n = con.length, p = pct(a, b);
    var rutaDe = function (nv) { return ruta({ catalogo: catalogo, nivel: nv, idioma: idioma, publico: publico, est: est }); };
    var libre = function (l) { return (l.filter(function (x) { return x.estado === 'siguiente'; })[0] || {}).tablero || null; };

    /* 1. refuerzo: la tarea floja más reciente de un tablero que sigue sin evidencia posterior */
    var floja = null;
    ult.some(function (t) {
      var k = t.tablero, pk = pct(+t.aciertos || 0, +t.total), rub = rubricaFloja(t);
      if (!cat[k] || est[k] !== 'practicado' || (pk >= FLOJO && !rub)) return false;
      if (con.filter(function (x) { return x.tablero === k; })[0] !== t) return false;   /* ya hay una entrega más nueva */
      if ((ultimaVez[k] || 0) > (t.fecha || 0)) return false;                              /* ya lo volvió a trabajar */
      floja = { tablero: k, p: pk, rub: pk >= FLOJO };
      return true;
    });
    if (floja) {
      var h = HERRAMIENTA[floja.tablero], otro = null;
      if (h) catalogo.some(function (c) {
        var k = nombreDe(c.archivo);
        if (k !== floja.tablero && HERRAMIENTA[k] === h && nombres.indexOf(k) < 0) { otro = k; return true; }
        return false;
      });
      return { tablero: otro || floja.tablero, motivo: otro ? 'otroTema' : floja.rub ? 'retomarRub' : 'retomar',
        nivel: cat[floja.tablero].nivel, p: floja.p, n: n, de: floja.tablero };
    }

    var l = rutaDe(nivel), sigNivel = NIVELES[NIVELES.indexOf(nivel) + 1];
    var arriba = sigNivel ? libre(rutaDe(sigNivel)) : null;
    var vistosRuta = l.filter(function (x) { return x.estado !== 'siguiente' && x.estado !== 'pendiente'; }).length;
    /* 2. subir de nivel */
    if (arriba && n >= MINIMO && p >= LISTO && vistosRuta * 2 >= l.length) return { tablero: arriba, motivo: 'subir', nivel: sigNivel, p: p, n: n };
    /* 3. la ruta de su nivel */
    var sig = libre(l);
    if (sig) return { tablero: sig, motivo: 'ruta', nivel: nivel, p: p, n: n,
      tono: !n && !nombres.length ? 'nuevo' : n < MINIMO ? 'pocos' : p >= LISTO ? 'bien' : p < FLOJO ? 'flojo' : 'normal' };
    /* 4. ya vio todo su nivel */
    if (arriba) return { tablero: arriba, motivo: 'subirFin', nivel: sigNivel, p: p, n: n };
    return { tablero: null, motivo: 'nada', nivel: nivel, p: p, n: n };
  }

  window.LA_PROGRESO = { calcular: calcular, recomendar: recomendar, ruta: ruta, HERRAMIENTA: HERRAMIENTA, ORDEN: ORDEN, PRERREQ: PRERREQ, manejas: manejas, mejorar: mejorar, serie: serie, estados: estados, destrezas: destrezas, ESTADOS: ESTADOS };
})();
