/* =====================================================================
   practica.js · Lingua's Academy
   Puerta del estudiante (estudiantes.html) y motor de práctica autónoma.
   Lee: window.PRACTICA_TEMAS (practica/temas.js), window.PRACTICA_INDICE y
   window.PRACTICA_META (practica/indice.js), window.CATALOGO (assets/catalogo.js)
   y, bajo demanda, practica/datos/<nombre>.js (window.PRACTICA[nombre]).
   Progreso en localStorage («la-practica»), siempre opcional.
   Iconos: Lucide, ISC.
   ===================================================================== */
(function () {
  'use strict';

  var W = window, D = document;
  var TEMAS = W.PRACTICA_TEMAS || [];
  var INDICE = W.PRACTICA_INDICE || [];
  var META = W.PRACTICA_META || {};
  var CATALOGO = W.CATALOGO || [];
  var NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var NOMBRE_RE = /^(en-|pt-)?[abc][12]-[a-z0-9]+(-[a-z0-9]+)*$/;
  var URL_BASE = 'https://linguasacademy.github.io/estudiantes.html';
  var VERSION = '2026122400';
  /* ?t=<tablero>&tarea=<código>: tarea con entrega (la crea el profe en el catálogo) */
  function leerTarea() {
    try {
      var u = new URLSearchParams(W.location.search), c = u.get('tarea') || '', n = u.get('t') || '';
      return /^[0-9a-z]{10}$/.test(c) && n ? { codigo: c, t: n } : null;
    } catch (e) { return null; }
  }
  var TAREA = leerTarea();

  var CAT = {};
  CATALOGO.forEach(function (c) { CAT[String(c.archivo || '').replace(/\.html$/, '')] = c; });

  /* ---------------- almacenamiento (nunca imprescindible) ---------------- */
  var CLAVE = 'la-practica';
  function leerEstado() {
    try {
      var v = JSON.parse(W.localStorage.getItem(CLAVE) || '{}');
      return v && typeof v === 'object' ? v : {};
    } catch (e) { return {}; }
  }
  var EST = leerEstado();
  /* Auditoría del 1-ene (DEV-01): todas las pestañas guardan en la misma entrada. VISTO es la última copia que esta
     pestaña leyó o escribió; al guardar se vuelve a leer lo que hay y solo se cambia lo que esta pestaña cambió, práctica
     por práctica. El formato guardado es el mismo de siempre: nada que convertir, y nadie pierde su avance. */
  var VISTO = JSON.stringify(EST);
  var POR_PRACTICA = ['p', 'ses', 'borradores', 'entregas', 'parciales', 'duenos', 'aparte'];
  function completarEstado() {
  if (!EST.p || typeof EST.p !== 'object') EST.p = {};
  if (!EST.borradores || typeof EST.borradores !== 'object') EST.borradores = {};
  if (!EST.entregas || typeof EST.entregas !== 'object') EST.entregas = {};
  if (!EST.ses || typeof EST.ses !== 'object') EST.ses = {};
  if (!EST.parciales || typeof EST.parciales !== 'object') EST.parciales = {};   /* AUD3-04: entregas sin su audio */   /* AUD3-01: dónde va cada práctica sin terminar */
  /* Auditoría del 22-dic (4.1): una práctica que solo se abrió no es «la última»; se olvida la anotada así (el inicio
     del perfil lee EST.ult para su bloque «Sigue con tu práctica») */
  /* Auditoría del 23-dic (P0-04, aparato compartido sin cuenta): el avance de una práctica abierta por un enlace de
     tarea queda anotado a nombre de esa tarea (EST.duenos[práctica] = código). Si en este aparato otra tarea deja
     avance en la misma práctica, el de la anterior no se borra: se guarda aparte (EST.aparte[código]) y vuelve cuando
     se abre otra vez su enlace. Sin enlace de tarea no hay forma de saber quién es: todo sigue como antes. */
  if (!EST.duenos || typeof EST.duenos !== 'object') EST.duenos = {};
  if (!EST.aparte || typeof EST.aparte !== 'object') EST.aparte = {};
  }
  completarEstado();
  function apartar(nombre) {
    var cod = EST.duenos[nombre];
    if (cod && (EST.ses[nombre] || EST.p[nombre] || EST.borradores[nombre])) {
      EST.aparte[cod] = { t: nombre, f: Date.now(), ses: EST.ses[nombre] || null, p: EST.p[nombre] || null, borrador: EST.borradores[nombre] || '' };
    }
    delete EST.ses[nombre]; delete EST.p[nombre]; delete EST.borradores[nombre]; delete EST.duenos[nombre];
    if (EST.ult && EST.ult.t === nombre) delete EST.ult;
  }
  function reponerAparte() {
    var cambio = false;
    Object.keys(EST.aparte).forEach(function (c) {   /* lo guardado aparte caduca como una sesión: a los dos meses */
      var a = EST.aparte[c];
      if (!a || typeof a !== 'object' || Date.now() - (+a.f || 0) > 60 * 864e5) { delete EST.aparte[c]; cambio = true; }
    });
    var mio = TAREA && EST.aparte[TAREA.codigo];
    if (mio && mio.t === TAREA.t && EST.duenos[TAREA.t] !== TAREA.codigo) {
      apartar(TAREA.t);   /* lo que haya ahora es de otra tarea (o de nadie): no se pierde si tiene dueño */
      if (mio.ses) EST.ses[TAREA.t] = mio.ses;
      if (mio.p) EST.p[TAREA.t] = mio.p;
      if (mio.borrador) EST.borradores[TAREA.t] = mio.borrador;
      EST.duenos[TAREA.t] = TAREA.codigo;
      delete EST.aparte[TAREA.codigo]; cambio = true;
    }
    if (cambio) guardar();
    if (EST.ult && !conTrabajo(EST.ses[EST.ult.t])) { delete EST.ult; guardar(); }
  }
  reponerAparte();
  /* 27-dic-2026: el perfil y la práctica se cambian sin recargar. Lo guardado se vuelve a leer, como hacía la recarga: si
     en el perfil entró otra cuenta, auth.js ya borró lo de la anterior y no puede volver desde la memoria de la página. */
  function releerEstado() {
    try { W.localStorage.getItem(CLAVE); } catch (e) { return; }   /* sin almacenamiento: vale lo que hay en memoria */
    EST = leerEstado(); VISTO = JSON.stringify(EST); completarEstado(); reponerAparte();
  }
  /* ¿El avance guardado de esta práctica lo dejó otra tarea (otro enlace) en este aparato? */
  function deOtraTarea(nombre) {
    var d = EST.duenos[nombre];
    return !!(d && TAREA && TAREA.t === nombre && d !== TAREA.codigo);
  }
  /* lo guardado ahora mismo, con los cambios de esta pestaña encima */
  function fundirEstado() {
    var antes = JSON.parse(VISTO), hay = leerEstado();
    function pasar(mio, viejo, destino, k) {
      if (JSON.stringify(mio[k]) === JSON.stringify(viejo[k])) return;
      if (mio[k] === undefined) delete destino[k]; else destino[k] = mio[k];
    }
    function claves(a, b) { return Object.keys(a).concat(Object.keys(b).filter(function (k) { return !(k in a); })); }
    function grupo(x) { return x && typeof x === 'object' ? x : {}; }
    claves(EST, antes).forEach(function (k) {
      if (POR_PRACTICA.indexOf(k) < 0) return pasar(EST, antes, hay, k);
      var mio = grupo(EST[k]), viejo = grupo(antes[k]);
      hay[k] = grupo(hay[k]);
      claves(mio, viejo).forEach(function (n) { pasar(mio, viejo, hay[k], n); });
    });
    return hay;
  }
  function guardar() {
    try {
      W.localStorage.getItem(CLAVE);
      var junto = JSON.stringify(fundirEstado());
      W.localStorage.setItem(CLAVE, junto);
      VISTO = junto; EST = JSON.parse(junto); completarEstado();
    } catch (e) { /* sin guardar: todo sigue igual en memoria y se intenta otra vez con el próximo cambio */ }
  }

  /* ---------------- textos de la interfaz ---------------- */
  var TX = {
    es: {
      'inicio.titulo': 'Español de situaciones reales, a tu ritmo.',
      'inicio.lead': 'Ejercicios cortos para fijar cada tablero: con pistas, explicaciones y un texto tuyo al final.',
      'apoyo.pregunta': '¿En qué idioma te explicamos?',
      'apoyo.aria': 'Idioma de las explicaciones',
      'nivel.titulo': '¿En qué nivel estás?',
      'nivel.lead': 'Si no lo sabes, abre una práctica de A1; si te resulta fácil, sube. Lo puedes cambiar cuando quieras.',
      'nivel': 'Nivel',
      'nivel.A1': 'Estoy empezando', 'nivel.A2': 'Me defiendo en el día a día', 'nivel.B1': 'Cuento, explico y opino',
      'nivel.B2': 'Argumento y matizo', 'nivel.C1': 'Juego con el registro', 'nivel.C2': 'Casi como en mi lengua',
      'temas.titulo': '¿Qué repasamos hoy?',
      'av.titulo': 'Tu progreso en {n}', 'av.cuenta': '{a} de {b} prácticas hechas', 'av.sigue': 'Lo que sigue', 'av.repasar': 'Para repasar', 'av.primera': '{a} de {b} a la primera', 'av.todo': 'Terminaste las prácticas de {n}.', 'av.donde': 'Se guarda solo en este navegador.',
      'cont.titulo': 'Continuar donde lo dejaste',
      'cont.ir': 'Continuar',
      'cont.donde': 'Ejercicio {a} de {b} · Pregunta {c} de {d}', 'cont.dondeEj': 'Ejercicio {a} de {b}',
      'err.persona': 'Revisa la persona del verbo «{r}»: ¿quién hace la acción? (yo, tú, usted, él…).', 'err.genero': 'Revisa el género de «{r}»: ¿masculino o femenino? Tiene que concordar con la palabra que acompaña.', 'err.numero': 'Revisa el número de «{r}»: ¿singular o plural? Tiene que concordar con el resto de la frase.', 'err.prep': 'Revisa la preposición «{r}»: aquí se usa otra.', 'err.orden': 'Tienes las palabras correctas, pero no en el orden correcto.', 'err.falta': 'Falta una palabra en tu respuesta.', 'err.sobra': 'Sobra una palabra: «{r}».', 'err.incompleta': 'Tu respuesta está incompleta: falta el final de la frase.', 'err.ortografia': 'Revisa cómo se escribe «{r}»: hay un error de letras.', 'err.vocab': '«{r}» no es la palabra que va aquí: busca otra con el sentido de la frase.',
      'cont.repaso': 'Repaso inicial', 'cont.reto': 'Reto final',
      'cont.aviso': 'Te quedaste aquí: {donde}.', 'cont.reiniciar': 'Empezar de nuevo',
      'pref.aprendo': 'Estoy aprendiendo',
      'pref.expl': 'Explicaciones en',

      'fila.practica': 'Lo que practica',
      'todas': 'Ver todas las prácticas',
      'lengua.es': 'Español',
      'lengua.en': 'Inglés',
      'lengua.pt': 'Portugués',
      'temas.vacio': 'Todavía no hay prácticas de este nivel. Prueba con otro.',
      'tema.volver': 'Temáticas',
      'estado.hecho': 'Hecha', 'estado.repasar': 'Para repasar', 'estado.pendiente': 'Por hacer',
      'cuenta.hecho': ['{n} hecha', '{n} hechas'], 'cuenta.repasar': ['{n} para repasar', '{n} para repasar'], 'cuenta.pendiente': ['{n} por hacer', '{n} por hacer'],
      'pr.empezar': 'Empezar', 'pr.otra_vez': 'Empezar de nuevo',
      'pr.repaso': 'Repaso', 'pr.ejercicios': ['{n} ejercicio', '{n} ejercicios'], 'pr.reto': 'Reto de escritura', 'pr.pag.ant': 'Página anterior', 'pr.pag.sig': 'Página siguiente',
      'pr.ultima': 'La última vez: {a} de {b} a la primera.',
      'pr.no_esta': 'Esta práctica todavía no está lista.',
      'pr.no_carga': 'No se pudo cargar la práctica. Revisa la conexión y vuelve a intentarlo.',
      'pr.ver_temas': 'Ver las temáticas',
      'paso': 'Paso {a} de {b}',
      'repaso.consigna': 'Toca cada tarjeta para ver qué significa. Léela en voz alta.',
      'repaso.consigna.parejas': 'Toca un modelo y después su significado.', 'repaso.consigna.escucha': 'Escucha y toca la tarjeta que oíste.', 'repaso.consigna.huecos': 'Di en voz alta la palabra que falta. Luego toca el espacio para comprobar.', 'repaso.ver': 'Ver la palabra',
      'b.comprobar': 'Comprobar', 'b.siguiente': 'Siguiente', 'b.pista': 'Pista', 'b.borrar': 'Borrar', 'b.continuar': 'Continuar', 'b.terminar': 'Terminar', 'b.voltear': 'Voltear', 'b.escuchar': 'Escuchar', 'b.lento': 'Más despacio',
      'ok': ['Bien.', 'Exacto.', 'Eso es.', 'Muy bien.'],
      'casi': 'Casi. Inténtalo otra vez.',
      'respuesta': 'La respuesta es:',
      'tilde': 'Ojo con la tilde:',
      'vacio.escribe': 'Escribe tu respuesta primero.',
      'vacio.ordena': 'Toca las palabras en orden.',
      'sopa.lista': 'Palabras que buscas', 'sopa.letras': ['{n} letra', '{n} letras'], 'sopa.no': 'Esas letras no forman ninguna palabra de la lista.', 'sopa.inicio': 'Ahora toca la última letra de la palabra.', 'sopa.pista': 'Empieza en la letra marcada: {c}', 'sopa.con_pista': '(con pista)', 'sopa.listo': 'Encontraste todas las palabras.', 'sopa.tablero': 'Sopa de letras',
      'cru.ayuda': 'Toca una casilla o una pista y escribe: las letras van en el crucigrama.', 'cru.ant': 'Palabra anterior', 'cru.sig': 'Palabra siguiente', 'cru.borrar': 'Borrar la letra', 'cru.teclado': 'Teclado', 'cru.h': 'Horizontales', 'cru.v': 'Verticales', 'cru.h1': 'horizontal', 'cru.v1': 'vertical', 'cru.listo': 'Crucigrama completo.', 'cru.pista_auto': 'Empieza por {l} y tiene {n} letras.',
      'video.abrir': 'Abrir en YouTube', 'video.ir': 'Escuchar otra vez desde {t}', 'video.listo': 'Respondiste todas las preguntas del video.',
      'oir.reproducir': 'Escuchar', 'oir.pausa': 'Pausar', 'oir.posicion': 'Posición de la grabación', 'oir.lento': 'Despacio', 'oir.dice': 'Lo que dice', 'oir.fallo': 'La grabación no cargó. Revisa tu conexión y vuelve a tocar «Escuchar».', 'oir.credito': 'Audio tomado del video, con el volumen ajustado.', 'oir.licencia': 'Licencia', 'oir.listo': 'Respondiste todas las preguntas. Ahora escucha otra vez y lee lo que dice.',
      'clas.listo': 'Todo está en su grupo.',
      'empareja.no': 'No: «{r}» es «{l}».',
      'empareja.listo': 'Todas las parejas, listas.',
      'tu_respuesta': 'Tu respuesta',
      'reto.ideas': 'Para empezar',
      'reto.revisa': 'Antes de terminar, revisa',
      'reto.u.frases': ['{n} frase', '{n} frases'], 'reto.u.palabras': ['{n} palabra', '{n} palabras'],
      'reto.rango': 'entre {min} y {max}',
      'reto.faltan': 'Te faltan {n}.', 'reto.sobran': 'Te pasaste por {n}; puedes recortar.', 'reto.bien': 'Buena extensión.',
      'reto.etiqueta': 'Tu texto',
      'fin.t.todo': 'Todos los ejercicios salieron a la primera.',
      'fin.t.bien': 'Vas bien. Queda poco por pulir.',
      'fin.t.repasar': 'Esto pide otra vuelta.',
      'fin.primera': '{a} de {b} a la primera',
      'fin.corregiste': 'Después corregiste {a} de {b}.',
      'fin.bien': 'Lo que salió bien',
      'fin.bien.nada': 'Ningún ejercicio salió completo todavía. Con «Repetir lo que fallé» vuelves solo a esos ítems.',
      'fin.repasar': 'Para repasar',
      'fin.repasar.nada': 'Nada pendiente.', 'fin.ver_todo': 'Ver los {n}',
      'fin.escribiste': 'Escribiste', 'fin.correcto': 'Correcto',
      'fin.reto': 'Tu texto',
      'fin.reto.corto': 'Quedó corto: {a} de {min}.',
      'fin.enviar': 'Copiar el resumen', 'fin.repetir': 'Repetir lo que fallé', 'fin.volver': '{t}',
      'fin.copiado': 'Copiado. Guárdalo, o pégalo en el chat con tu profe.',
      'fin.compartido': 'Listo.',
      'fin.no_copia': 'No se pudo copiar. Selecciona el texto y cópialo.',
      'ent.entregar': 'Entregar a mi profe', 'ent.otra_vez': 'Volver a entregar', 'ent.entregando': 'Entregando…',
'grab.grabando': 'Grabación en curso…', 'grab.preparando': 'Estamos preparando tu audio…', 'grab.larga': 'La grabación quedó demasiado pesada para enviarla. Graba una más corta.', 'grab.error': 'No se pudo preparar la grabación. Graba otra vez.', 'ent.enviando': 'Estamos enviando tu actividad…', 'ent.enviando_audio': 'Estamos enviando tu grabación…', 'ent.lista_audio': 'Tu actividad y tu grabación se enviaron correctamente.', 'ent.parcial': 'Tu actividad se guardó, pero falta enviar el audio. Pulsa «Reintentar el audio».', 'ent.audio_grande': 'Tu actividad se guardó, pero la grabación es demasiado pesada. Graba una más corta y pulsa «Reintentar el audio».', 'ent.parcial_regraba': 'Tu actividad se guardó, pero tu grabación no llegó. Grábala otra vez y pulsa «Reintentar el audio».', 'ent.pend_t': 'Falta tu grabación', 'ent.reintentar_audio': 'Reintentar el audio', 'ent.audio_espera': 'Tu audio todavía se está grabando o preparando. Espera un momento o entrégala sin audio.', 'ent.sin_audio': 'Entregar sin audio',
'fb.misma': 'Es la misma respuesta de antes. Cámbiala y vuelve a comprobar.', 'b.otra_vez': 'Intentar otra vez', 'casi.sin_pista': 'Mira otra vez la frase y prueba con otra respuesta.', 'repaso.ver_n': 'Mostrar la palabra de la frase {n}', 'grab.t': 'Graba tu voz para tu profe (opcional, máximo 1 minuto). Di tu texto en voz alta.', 'grab.empezar': 'Grabar', 'grab.parar': 'Parar', 'grab.otra': 'Grabar de nuevo', 'grab.lista': 'Audio listo: se envía con tu tarea.', 'grab.sin': 'Este navegador no deja grabar. Puedes entregar sin audio.', 'grab.permiso': 'Permite el micrófono para grabar.',
      'ent.nombre': 'Tu nombre', 'ent.nombre_falta': 'Escribe tu nombre para que tu profe sepa de quién es.',
      'ent.donde': 'Tu profe la revisará. Leerás su corrección en «Mis tareas», entrando con Google por el enlace personal que te dio tu profe.',
      'ent.lista': 'Entregada.', 'ent.lista_el': 'Entregada el {f}. Si la repites, puedes volver a entregarla.',
      'ent.fallo': 'No se pudo entregar. Revisa tu conexión e inténtalo otra vez, o copia el resumen y envíaselo a tu profe.',
      'ent.cerrada': 'Esta tarea ya no recibe entregas. Copia el resumen y envíaselo a tu profe.',
      'ent.copiar': 'Copiar el resumen',
      'fin.sin_codigo': '¿Tienes profe? Copia el resumen y pégalo en su chat. Para entregarla en línea, abre la práctica desde el enlace de la tarea que te envió.',
      'mas.otra': 'Siguiente práctica'
    },
    en: {
      'inicio.titulo': 'Real-life Spanish, at your own pace.',
      'inicio.lead': 'Short exercises to lock in each lesson, with hints, explanations and a text of your own at the end.',
      'apoyo.pregunta': 'Which language should we explain things in?',
      'apoyo.aria': 'Language of the explanations',
      'nivel.titulo': 'What is your level?',
      'nivel.lead': 'Not sure? Open an A1 practice; if it feels easy, move up. You can change it any time.',
      'nivel': 'Level',
      'nivel.A1': "I'm just starting", 'nivel.A2': 'I can handle everyday things', 'nivel.B1': 'I can tell stories and give opinions',
      'nivel.B2': 'I can argue and nuance', 'nivel.C1': 'I play with register and tone', 'nivel.C2': 'Almost like my own language',
      'temas.titulo': 'What shall we review today?',
      'av.titulo': 'Your progress in {n}', 'av.cuenta': '{a} of {b} practices done', 'av.sigue': 'Up next', 'av.repasar': 'To review', 'av.primera': '{a} of {b} first time', 'av.todo': 'You have finished the {n} practices.', 'av.donde': 'Saved only in this browser.',
      'cont.titulo': 'Pick up where you left off',
      'cont.ir': 'Continue',
      'cont.donde': 'Exercise {a} of {b} · Question {c} of {d}', 'cont.dondeEj': 'Exercise {a} of {b}',
      'err.persona': 'Check the verb form «{r}»: who does the action? (yo, tú, usted, él…).', 'err.genero': 'Check the gender of «{r}»: masculine or feminine? It must agree with the word it goes with.', 'err.numero': 'Check the number of «{r}»: singular or plural? It must agree with the rest of the sentence.', 'err.prep': 'Check the preposition «{r}»: a different one goes here.', 'err.orden': 'You have the right words, but not in the right order.', 'err.falta': 'A word is missing from your answer.', 'err.sobra': 'There is one word too many: «{r}».', 'err.incompleta': 'Your answer is incomplete: the end of the sentence is missing.', 'err.ortografia': 'Check the spelling of «{r}»: some letters are wrong.', 'err.vocab': '«{r}» is not the word that goes here: look for one that fits the meaning.',
      'cont.repaso': 'Opening review', 'cont.reto': 'Final challenge',
      'cont.aviso': 'You stopped here: {donde}.', 'cont.reiniciar': 'Start over',
      'pref.aprendo': 'I am learning',
      'pref.expl': 'Explanations in',

      'fila.practica': 'What it practises',
      'todas': 'See all practices',
      'lengua.es': 'Spanish',
      'lengua.en': 'English',
      'lengua.pt': 'Portuguese',
      'temas.vacio': 'There are no practices at this level yet. Try another one.',
      'tema.volver': 'Topics',
      'estado.hecho': 'Done', 'estado.repasar': 'To review', 'estado.pendiente': 'To do',
      'cuenta.hecho': ['{n} done', '{n} done'], 'cuenta.repasar': ['{n} to review', '{n} to review'], 'cuenta.pendiente': ['{n} to do', '{n} to do'],
      'pr.empezar': 'Start', 'pr.otra_vez': 'Start over',
      'pr.repaso': 'Review', 'pr.ejercicios': ['{n} exercise', '{n} exercises'], 'pr.reto': 'Writing challenge', 'pr.pag.ant': 'Previous page', 'pr.pag.sig': 'Next page',
      'pr.ultima': 'Last time: {a} of {b} right on the first try.',
      'pr.no_esta': "This practice isn't ready yet.",
      'pr.no_carga': "The practice couldn't load. Check your connection and try again.",
      'pr.ver_temas': 'See the topics',
      'paso': 'Step {a} of {b}',
      'repaso.consigna': 'Tap each card to see what it means. Read it out loud.',
      'repaso.consigna.parejas': 'Tap a model, then its meaning.', 'repaso.consigna.escucha': 'Listen and tap the card you heard.', 'repaso.consigna.huecos': 'Say the missing word out loud. Then tap the gap to check.', 'repaso.ver': 'Show the word',
      'b.comprobar': 'Check', 'b.siguiente': 'Next', 'b.pista': 'Hint', 'b.borrar': 'Clear', 'b.continuar': 'Continue', 'b.terminar': 'Finish', 'b.voltear': 'Flip', 'b.escuchar': 'Listen', 'b.lento': 'Slower',
      'ok': ['Right.', 'Exactly.', "That's it.", 'Well done.'],
      'casi': 'Not quite. Try again.',
      'respuesta': 'The answer is:',
      'tilde': 'Watch the accent:',
      'vacio.escribe': 'Type your answer first.',
      'vacio.ordena': 'Tap the words in order.',
      'sopa.lista': 'Words to find', 'sopa.letras': ['{n} letter', '{n} letters'], 'sopa.no': 'Those letters don’t make a word from the list.', 'sopa.inicio': 'Now tap the last letter of the word.', 'sopa.pista': 'It starts at the marked letter: {c}', 'sopa.con_pista': '(with a hint)', 'sopa.listo': 'You found all the words.', 'sopa.tablero': 'Word search',
      'cru.ayuda': 'Tap a square or a clue and type: the letters go into the grid.', 'cru.ant': 'Previous word', 'cru.sig': 'Next word', 'cru.borrar': 'Delete the letter', 'cru.teclado': 'Keyboard', 'cru.h': 'Across', 'cru.v': 'Down', 'cru.h1': 'across', 'cru.v1': 'down', 'cru.listo': 'Crossword complete.', 'cru.pista_auto': 'It starts with {l} and has {n} letters.',
      'video.abrir': 'Open on YouTube', 'video.ir': 'Listen again from {t}', 'video.listo': 'You answered all the video questions.',
      'oir.reproducir': 'Listen', 'oir.pausa': 'Pause', 'oir.posicion': 'Position in the recording', 'oir.lento': 'Slow', 'oir.dice': 'What you hear', 'oir.fallo': 'The recording did not load. Check your connection and tap «Listen» again.', 'oir.credito': 'Audio taken from the video, volume adjusted.', 'oir.licencia': 'License', 'oir.listo': 'You answered all the questions. Now listen again and read along.',
      'clas.listo': 'Everything is in its group.',
      'empareja.no': 'Not that one: «{r}» is «{l}».',
      'empareja.listo': 'All pairs matched.',
      'tu_respuesta': 'Your answer',
      'reto.ideas': 'To get started',
      'reto.revisa': 'Before you finish, check',
      'reto.u.frases': ['{n} sentence', '{n} sentences'], 'reto.u.palabras': ['{n} word', '{n} words'],
      'reto.rango': 'aim for {min}–{max}',
      'reto.faltan': '{n} to go.', 'reto.sobran': "{n} over; you can trim it.", 'reto.bien': 'Good length.',
      'reto.etiqueta': 'Your text',
      'fin.t.todo': 'Every exercise right on the first try.',
      'fin.t.bien': "You're doing well. A little left to polish.",
      'fin.t.repasar': 'This needs another round.',
      'fin.primera': '{a} of {b} right on the first try',
      'fin.corregiste': 'Then you fixed {a} of {b}.',
      'fin.bien': 'What went well',
      'fin.bien.nada': 'No exercise was fully right yet. «Redo what I missed» takes you back to just those items.',
      'fin.repasar': 'To review',
      'fin.repasar.nada': 'Nothing pending.', 'fin.ver_todo': 'See all {n}',
      'fin.escribiste': 'You wrote', 'fin.correcto': 'Correct',
      'fin.reto': 'Your text',
      'fin.reto.corto': 'A bit short: {a} of {min}.',
      'fin.enviar': 'Copy the summary', 'fin.repetir': 'Redo what I missed', 'fin.volver': '{t}',
      'fin.copiado': 'Copied. Keep it, or paste it in your chat with your teacher.',
      'fin.compartido': 'Done.',
      'fin.no_copia': "Couldn't copy. Select the text and copy it.",
      'ent.entregar': 'Hand in to my teacher', 'ent.otra_vez': 'Hand in again', 'ent.entregando': 'Handing in…',
'grab.grabando': 'Recording…', 'grab.preparando': 'Getting your audio ready…', 'grab.larga': 'The recording is too large to send. Record a shorter one.', 'grab.error': "Couldn't prepare the recording. Record again.", 'ent.enviando': 'Sending your activity…', 'ent.enviando_audio': 'Sending your recording…', 'ent.lista_audio': 'Your activity and your recording were sent.', 'ent.parcial': "Your activity was saved, but the audio still hasn't been sent. Tap «Retry the audio».", 'ent.audio_grande': 'Your activity was saved, but the recording is too large. Record a shorter one and tap «Retry the audio».', 'ent.parcial_regraba': "Your activity was saved, but your recording didn't arrive. Record it again and tap «Retry the audio».", 'ent.pend_t': 'Your recording is missing', 'ent.reintentar_audio': 'Retry the audio', 'ent.audio_espera': 'Your audio is still recording or getting ready. Wait a moment or hand in without audio.', 'ent.sin_audio': 'Hand in without audio',
'fb.misma': 'That is the same answer as before. Change it and check again.', 'b.otra_vez': 'Try again', 'casi.sin_pista': 'Look at the sentence again and try another answer.', 'repaso.ver_n': 'Show the word in sentence {n}', 'grab.t': 'Record your voice for your teacher (optional, 1 minute max). Say your text out loud.', 'grab.empezar': 'Record', 'grab.parar': 'Stop', 'grab.otra': 'Record again', 'grab.lista': 'Audio ready: it goes with your homework.', 'grab.sin': 'This browser can\'t record. You can hand in without audio.', 'grab.permiso': 'Allow the microphone to record.',
      'ent.nombre': 'Your name', 'ent.nombre_falta': 'Write your name so your teacher knows who it is from.',
      'ent.donde': 'Your teacher will review it. You will read the correction in “My homework”, signing in with Google through the personal link your teacher gave you.',
      'ent.lista': 'Handed in.', 'ent.lista_el': 'Handed in on {f}. If you redo it, you can hand it in again.',
      'ent.fallo': "Couldn't hand it in. Check your connection and try again, or copy the summary and send it to your teacher.",
      'ent.cerrada': 'This homework no longer takes submissions. Copy the summary and send it to your teacher.',
      'ent.copiar': 'Copy the summary',
      'fin.sin_codigo': 'Do you have a teacher? Copy the summary and paste it in your chat. To hand it in online, open the practice from the homework link they sent you.',
      'mas.otra': 'Next practice'
    },
    pt: {
      'inicio.titulo': 'Espanhol de situações reais, no seu ritmo.',
      'inicio.lead': 'Exercícios curtos para fixar cada aula, com dicas, explicações e um texto seu no final.',
      'apoyo.pregunta': 'Em que idioma explicamos?',
      'apoyo.aria': 'Idioma das explicações',
      'nivel.titulo': 'Qual é o seu nível?',
      'nivel.lead': 'Se não souber, abra uma prática de A1; se for fácil, suba. Dá para mudar quando quiser.',
      'nivel': 'Nível',
      'nivel.A1': 'Estou começando', 'nivel.A2': 'Me viro no dia a dia', 'nivel.B1': 'Conto, explico e opino',
      'nivel.B2': 'Argumento e matizo', 'nivel.C1': 'Brinco com o registro', 'nivel.C2': 'Quase como na minha língua',
      'temas.titulo': 'O que vamos revisar hoje?',
      'av.titulo': 'Seu progresso em {n}', 'av.cuenta': '{a} de {b} práticas feitas', 'av.sigue': 'O próximo passo', 'av.repasar': 'Para revisar', 'av.primera': '{a} de {b} de primeira', 'av.todo': 'Você terminou as práticas de {n}.', 'av.donde': 'Fica salvo só neste navegador.',
      'cont.titulo': 'Continuar de onde parou',
      'cont.ir': 'Continuar',
      'cont.donde': 'Exercício {a} de {b} · Pergunta {c} de {d}', 'cont.dondeEj': 'Exercício {a} de {b}',
      'err.persona': 'Revise a pessoa do verbo «{r}»: quem faz a ação? (yo, tú, usted, él…).', 'err.genero': 'Revise o gênero de «{r}»: masculino ou feminino? Tem que concordar com a palavra que acompanha.', 'err.numero': 'Revise o número de «{r}»: singular ou plural? Tem que concordar com o resto da frase.', 'err.prep': 'Revise a preposição «{r}»: aqui se usa outra.', 'err.orden': 'Você tem as palavras certas, mas não na ordem certa.', 'err.falta': 'Falta uma palavra na sua resposta.', 'err.sobra': 'Sobra uma palavra: «{r}».', 'err.incompleta': 'Sua resposta está incompleta: falta o final da frase.', 'err.ortografia': 'Revise como se escreve «{r}»: há um erro de letras.', 'err.vocab': '«{r}» não é a palavra que vai aqui: procure outra com o sentido da frase.',
      'cont.repaso': 'Revisão inicial', 'cont.reto': 'Desafio final',
      'cont.aviso': 'Você parou aqui: {donde}.', 'cont.reiniciar': 'Começar de novo',
      'pref.aprendo': 'Estou aprendendo',
      'pref.expl': 'Explicações em',

      'fila.practica': 'O que pratica',
      'todas': 'Ver todas as práticas',
      'lengua.es': 'Espanhol',
      'lengua.en': 'Inglês',
      'lengua.pt': 'Português',
      'temas.vacio': 'Ainda não há práticas deste nível. Tente outro.',
      'tema.volver': 'Temas',
      'estado.hecho': 'Feita', 'estado.repasar': 'Para revisar', 'estado.pendiente': 'A fazer',
      'cuenta.hecho': ['{n} feita', '{n} feitas'], 'cuenta.repasar': ['{n} para revisar', '{n} para revisar'], 'cuenta.pendiente': ['{n} a fazer', '{n} a fazer'],
      'pr.empezar': 'Começar', 'pr.otra_vez': 'Começar de novo',
      'pr.repaso': 'Revisão', 'pr.ejercicios': ['{n} exercício', '{n} exercícios'], 'pr.reto': 'Desafio de escrita', 'pr.pag.ant': 'Página anterior', 'pr.pag.sig': 'Próxima página',
      'pr.ultima': 'Da última vez: {a} de {b} na primeira tentativa.',
      'pr.no_esta': 'Esta prática ainda não está pronta.',
      'pr.no_carga': 'Não foi possível carregar a prática. Confira a conexão e tente de novo.',
      'pr.ver_temas': 'Ver os temas',
      'paso': 'Passo {a} de {b}',
      'repaso.consigna': 'Toque em cada cartão para ver o que significa. Leia em voz alta.',
      'repaso.consigna.parejas': 'Toque em um modelo e depois no seu significado.', 'repaso.consigna.escucha': 'Ouça e toque no cartão que você ouviu.', 'repaso.consigna.huecos': 'Diga em voz alta a palavra que falta. Depois toque no espaço para conferir.', 'repaso.ver': 'Ver a palavra',
      'b.comprobar': 'Verificar', 'b.siguiente': 'Próximo', 'b.pista': 'Dica', 'b.borrar': 'Limpar', 'b.continuar': 'Continuar', 'b.terminar': 'Terminar', 'b.voltear': 'Virar', 'b.escuchar': 'Ouvir', 'b.lento': 'Mais devagar',
      'ok': ['Isso.', 'Exato.', 'Certo.', 'Muito bem.'],
      'casi': 'Quase. Tente de novo.',
      'respuesta': 'A resposta é:',
      'tilde': 'Atenção ao acento:',
      'vacio.escribe': 'Escreva sua resposta primeiro.',
      'vacio.ordena': 'Toque nas palavras na ordem.',
      'sopa.lista': 'Palavras para encontrar', 'sopa.letras': ['{n} letra', '{n} letras'], 'sopa.no': 'Essas letras não formam nenhuma palavra da lista.', 'sopa.inicio': 'Agora toque a última letra da palavra.', 'sopa.pista': 'Começa na letra marcada: {c}', 'sopa.con_pista': '(com dica)', 'sopa.listo': 'Você encontrou todas as palavras.', 'sopa.tablero': 'Caça-palavras',
      'cru.ayuda': 'Toque numa casa ou numa pista e escreva: as letras vão para a grade.', 'cru.ant': 'Palavra anterior', 'cru.sig': 'Próxima palavra', 'cru.borrar': 'Apagar a letra', 'cru.teclado': 'Teclado', 'cru.h': 'Horizontais', 'cru.v': 'Verticais', 'cru.h1': 'horizontal', 'cru.v1': 'vertical', 'cru.listo': 'Palavras cruzadas completas.', 'cru.pista_auto': 'Começa com {l} e tem {n} letras.',
      'video.abrir': 'Abrir no YouTube', 'video.ir': 'Ouvir de novo a partir de {t}', 'video.listo': 'Você respondeu todas as perguntas do vídeo.',
      'oir.reproducir': 'Ouvir', 'oir.pausa': 'Pausar', 'oir.posicion': 'Posição da gravação', 'oir.lento': 'Devagar', 'oir.dice': 'O que se ouve', 'oir.fallo': 'A gravação não carregou. Verifique a sua conexão e toque em «Ouvir» outra vez.', 'oir.credito': 'Áudio extraído do vídeo, com o volume ajustado.', 'oir.licencia': 'Licença', 'oir.listo': 'Você respondeu todas as perguntas. Agora ouça outra vez e leia o que se diz.',
      'clas.listo': 'Tudo está no seu grupo.',
      'empareja.no': 'Não: «{r}» é «{l}».',
      'empareja.listo': 'Todos os pares prontos.',
      'tu_respuesta': 'Sua resposta',
      'reto.ideas': 'Para começar',
      'reto.revisa': 'Antes de terminar, confira',
      'reto.u.frases': ['{n} frase', '{n} frases'], 'reto.u.palabras': ['{n} palavra', '{n} palavras'],
      'reto.rango': 'entre {min} e {max}',
      'reto.faltan': 'Faltam {n}.', 'reto.sobran': 'Passou {n}; dá para cortar.', 'reto.bien': 'Boa extensão.',
      'reto.etiqueta': 'Seu texto',
      'fin.t.todo': 'Todos os exercícios certos na primeira tentativa.',
      'fin.t.bien': 'Você vai bem. Falta pouco para polir.',
      'fin.t.repasar': 'Isto pede mais uma volta.',
      'fin.primera': '{a} de {b} na primeira tentativa',
      'fin.corregiste': 'Depois você corrigiu {a} de {b}.',
      'fin.bien': 'O que deu certo',
      'fin.bien.nada': 'Nenhum exercício saiu completo ainda. Com «Refazer o que errei» você volta só a esses itens.',
      'fin.repasar': 'Para revisar',
      'fin.repasar.nada': 'Nada pendente.', 'fin.ver_todo': 'Ver os {n}',
      'fin.escribiste': 'Você escreveu', 'fin.correcto': 'Correto',
      'fin.reto': 'Seu texto',
      'fin.reto.corto': 'Ficou curto: {a} de {min}.',
      'fin.enviar': 'Copiar o resumo', 'fin.repetir': 'Refazer o que errei', 'fin.volver': '{t}',
      'fin.copiado': 'Copiado. Guarde, ou cole no chat com seu professor.',
      'fin.compartido': 'Pronto.',
      'fin.no_copia': 'Não foi possível copiar. Selecione o texto e copie.',
      'ent.entregar': 'Entregar ao meu professor', 'ent.otra_vez': 'Entregar de novo', 'ent.entregando': 'Entregando…',
'grab.grabando': 'Gravando…', 'grab.preparando': 'Estamos preparando o seu áudio…', 'grab.larga': 'A gravação ficou grande demais para enviar. Grave uma mais curta.', 'grab.error': 'Não foi possível preparar a gravação. Grave de novo.', 'ent.enviando': 'Estamos enviando a sua atividade…', 'ent.enviando_audio': 'Estamos enviando a sua gravação…', 'ent.lista_audio': 'A sua atividade e a sua gravação foram enviadas.', 'ent.parcial': 'A sua atividade foi salva, mas falta enviar o áudio. Toque em «Tentar o áudio de novo».', 'ent.audio_grande': 'A sua atividade foi salva, mas a gravação é grande demais. Grave uma mais curta e toque em «Tentar o áudio de novo».', 'ent.parcial_regraba': 'A sua atividade foi salva, mas a sua gravação não chegou. Grave de novo e toque em «Tentar o áudio de novo».', 'ent.pend_t': 'Falta a sua gravação', 'ent.reintentar_audio': 'Tentar o áudio de novo', 'ent.audio_espera': 'O seu áudio ainda está gravando ou sendo preparado. Espere um momento ou entregue sem áudio.', 'ent.sin_audio': 'Entregar sem áudio',
'fb.misma': 'É a mesma resposta de antes. Mude e verifique de novo.', 'b.otra_vez': 'Tentar de novo', 'casi.sin_pista': 'Olhe a frase de novo e tente outra resposta.', 'repaso.ver_n': 'Mostrar a palavra da frase {n}', 'grab.t': 'Grave sua voz para o seu professor (opcional, no máximo 1 minuto). Diga seu texto em voz alta.', 'grab.empezar': 'Gravar', 'grab.parar': 'Parar', 'grab.otra': 'Gravar de novo', 'grab.lista': 'Áudio pronto: vai com a sua tarefa.', 'grab.sin': 'Este navegador não deixa gravar. Você pode entregar sem áudio.', 'grab.permiso': 'Permita o microfone para gravar.',
      'ent.nombre': 'Seu nome', 'ent.nombre_falta': 'Escreva seu nome para seu professor saber de quem é.',
      'ent.donde': 'Seu professor vai corrigir. Você lerá a correção em «Minhas tarefas», entrando com o Google pelo link pessoal que seu professor te deu.',
      'ent.lista': 'Entregue.', 'ent.lista_el': 'Entregue em {f}. Se refizer, pode entregar de novo.',
      'ent.fallo': 'Não foi possível entregar. Confira sua conexão e tente de novo, ou copie o resumo e envie ao seu professor.',
      'ent.cerrada': 'Esta tarefa não recebe mais entregas. Copie o resumo e envie ao seu professor.',
      'ent.copiar': 'Copiar o resumo',
      'fin.sin_codigo': 'Tem professor? Copie o resumo e cole no chat. Para entregar on-line, abra a prática pelo link da tarefa que recebeu.',
      'mas.otra': 'Próxima prática'
    }
  };
  /* Consignas por defecto (si un archivo de datos no trae la suya) */
  var CONSIGNA_DEF = {
    foto: { es: 'Elige la foto.', en: 'Choose the photo.', pt: 'Escolha a foto.' },
    vf: { es: 'Mira la foto. ¿Es verdad?', en: 'Look at the photo. Is it true?', pt: 'Olhe a foto. É verdade?' },
    dialogo: { es: 'Completa la conversación.', en: 'Complete the conversation.', pt: 'Complete a conversa.' },
    mezcla: { es: 'Responde.', en: 'Answer.', pt: 'Responda.' },
    elige: { es: 'Elige la opción correcta.', en: 'Choose the right option.', pt: 'Escolha a opção certa.' },
    completa: { es: 'Escribe lo que falta.', en: 'Write what is missing.', pt: 'Escreva o que falta.' },
    ordena: { es: 'Ordena la frase.', en: 'Put the sentence in order.', pt: 'Coloque a frase em ordem.' },
    empareja: { es: 'Une cada expresión con su significado.', en: 'Match each expression with its meaning.', pt: 'Ligue cada expressão ao seu significado.' },
    transforma: { es: 'Escribe la frase transformada.', en: 'Rewrite the sentence.', pt: 'Reescreva a frase.' },
    sopa: { es: 'Busca las palabras: toca la primera letra y después la última.', en: 'Find the words: tap the first letter, then the last.', pt: 'Encontre as palavras: toque a primeira letra e depois a última.' },
    crucigrama: { es: 'Lee la pista y escribe la palabra.', en: 'Read the clue and write the word.', pt: 'Leia a pista e escreva a palavra.' },
    video: { es: 'Mira el video y responde.', en: 'Watch the video and answer.', pt: 'Assista ao vídeo e responda.' },
    oir: { es: 'Escucha y responde.', en: 'Listen and answer.', pt: 'Ouça e responda.' },
    clasifica: { es: 'Pon cada palabra en su grupo.', en: 'Put each word in its group.', pt: 'Coloque cada palavra no seu grupo.' },
    escucha: { es: 'Escucha y escribe lo que oyes.', en: 'Listen and write what you hear.', pt: 'Ouça e escreva o que ouvir.' }
  };

  /* AUD4-22: en «mezcla» cada pregunta lleva la consigna de su propio tipo (la del ejercicio es general) */
  var CONSIGNA_ITEM = {
    ordena: { es: 'Ordena las palabras.', en: 'Put the words in order.', pt: 'Coloque as palavras em ordem.' },
    escucha: { es: 'Ordena las palabras.', en: 'Put the words in order.', pt: 'Coloque as palavras em ordem.' },
    elige: { es: 'Elige la respuesta correcta.', en: 'Choose the right answer.', pt: 'Escolha a resposta certa.' },
    dialogo: { es: 'Elige la respuesta correcta.', en: 'Choose the right answer.', pt: 'Escolha a resposta certa.' },
    completa: { es: 'Escribe la palabra que falta.', en: 'Write the missing word.', pt: 'Escreva a palavra que falta.' },
    foto: { es: 'Elige la foto correcta.', en: 'Choose the right photo.', pt: 'Escolha a foto certa.' },
    vf: { es: 'Observa y decide.', en: 'Look and decide.', pt: 'Observe e decida.' },
    empareja: { es: 'Une las expresiones correspondientes.', en: 'Match the expressions that go together.', pt: 'Ligue as expressões correspondentes.' },
    transforma: { es: 'Reescribe la oración.', en: 'Rewrite the sentence.', pt: 'Reescreva a frase.' }
  };

  function adivinarApoyo() {
    var g = null;
    try { g = W.localStorage.getItem('la-lang'); } catch (e) { /* nada */ }
    if (g === 'en' || g === 'pt' || g === 'es') return g;
    var n = String((W.navigator && (W.navigator.language || '')) || '').toLowerCase();
    if (n.indexOf('pt') === 0) return 'pt';
    if (n.indexOf('es') === 0) return 'es';
    return 'en';
  }
  var AP = (EST.apoyo === 'es' || EST.apoyo === 'en' || EST.apoyo === 'pt') ? EST.apoyo : adivinarApoyo();
  /* auditoría 22-dic (§4.2): el tablero abre su práctica con ?l=<lengua del tablero>; esa lengua manda sobre la
     guardada de otra vez, para que tablero y práctica no queden en lenguas distintas (el ES/EN/PT sigue sirviendo) */
  try {
    var lUrl = new URLSearchParams(W.location.search).get('l');
    if (lUrl === 'es' || lUrl === 'en' || lUrl === 'pt') { AP = lUrl; EST.apoyo = lUrl; }
  } catch (e) { /* nada */ }

  function t(k, vars) {
    var v = (TX[AP] && TX[AP][k]) != null ? TX[AP][k] : TX.es[k];
    if (v == null) return k;
    if (Array.isArray(v) && vars && typeof vars.n === 'number') v = v[vars.n === 1 ? 0 : 1];
    else if (Array.isArray(v)) v = v[0];
    return String(v).replace(/\{(\w+)\}/g, function (m, p) { return vars && vars[p] != null ? vars[p] : m; });
  }
  function okAlAzar() { var a = TX[AP].ok; return a[Math.floor(Math.random() * a.length)]; }
  /* Texto T del contrato: string tal cual, u objeto {es,en,pt} en la lengua de apoyo, con caída a es */
  function txt(T, lengua) {
    if (T == null) return '';
    if (typeof T === 'string' || typeof T === 'number') return String(T);
    var l = lengua || AP;
    return T[l] != null ? T[l] : (T.es != null ? T.es : (T.en != null ? T.en : (T.pt != null ? T.pt : '')));
  }

  /* ---------------- iconos (Lucide, ISC) ---------------- */
  var ICON = {
    'volume-2': '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    snail: '<path d="M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"/><circle cx="10" cy="13" r="8"/><path d="M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6"/><path d="m18 3 1.1 2.2"/><path d="m22 3-1.1 2.2"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'mic': '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
    'square': '<rect width="18" height="18" x="3" y="3" rx="2"/>',
    'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    'pencil': '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'delete': '<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
    'circle-dashed': '<path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>',
    'repeat-2': '<path d="m2 9 3-3 3 3"/><path d="M13 18H7a2 2 0 0 1-2-2V6"/><path d="m22 15-3 3-3-3"/><path d="M11 6h6a2 2 0 0 1 2 2v10"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'play': '<path d="M6 4.5v15l13-7.5z" fill="currentColor"/>',
    'pause': '<path d="M8 5v14"/><path d="M16 5v14"/>',
    'list-checks': '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>'
  };
  function icono(n, tam) {
    var s = tam || 18;
    var span = D.createElement('span');
    span.className = 'pi';
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (s >= 32 ? 1.75 : 2) + '" stroke-linecap="round" stroke-linejoin="round">' + (ICON[n] || '') + '</svg>';
    return span;
  }

  /* ---------------- DOM ---------------- */
  function h(tag, attrs) {
    var el = D.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null || attrs[k] === false) continue;
        var v = attrs[k];
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, String(v));
      }
    }
    for (var i = 2; i < arguments.length; i++) anexar(el, arguments[i]);
    return el;
  }
  function anexar(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { anexar(el, x); }); return; }
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? D.createTextNode(String(c)) : c);
  }
  function boton(texto, clase, onclick, ico, icoDespues) {
    var b = h('button', { type: 'button', class: 'pb ' + (clase || 'pb--sec'), onclick: onclick });
    if (ico && !icoDespues) b.appendChild(icono(ico));
    b.appendChild(h('span', { text: texto }));
    if (ico && icoDespues) b.appendChild(icono(ico));
    return b;
  }
  function mezclar(arr, semilla) {
    var a = arr.slice(), s = semilla || 1;
    for (var i = a.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      var j = Math.floor((s / 233280) * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function semillaDe(str) { var s = 7; for (var i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) % 100003; return s + 1; }

  /* ---------------- comparación de respuestas ---------------- */
  function normalizar(s) {
    return String(s == null ? '' : s).normalize('NFC').toLowerCase()
      .replace(/[¿?¡!.,;:"«»“”‘’'()\[\]…–—-]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  /* quita tildes y diéresis, pero no la virgulilla de la ñ */
  function sinTildes(s) {
    /* en español la ñ es otra letra; en portugués la virgulilla de ã y õ es una tilde más (la ñ no existe) */
    if (lenguaMeta() === 'pt') return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return String(s).normalize('NFD').replace(/[̀-̂̄-ͯ]/g, '').normalize('NFC');
  }
  /* devuelve {ok, tilde:[palabras], correcta} */
  function comparar(resp, aceptadas) {
    var lista = Array.isArray(aceptadas) ? aceptadas : [aceptadas];
    var r = normalizar(resp);
    if (!r) return { ok: false, vacio: true, correcta: String(lista[0] || '') };
    var i;
    for (i = 0; i < lista.length; i++) if (normalizar(lista[i]) === r) return { ok: true, tilde: [], correcta: String(lista[i]) };
    for (i = 0; i < lista.length; i++) {
      var k = normalizar(lista[i]);
      if (sinTildes(k) === sinTildes(r)) {
        var pk = k.split(' '), pr = r.split(' '), malas = [];
        for (var j = 0; j < pk.length; j++) if (pk[j] !== pr[j]) malas.push(pk[j]);
        return { ok: true, tilde: malas, correcta: String(lista[i]) };
      }
    }
    return { ok: false, correcta: String(lista[0] || '') };
  }
  function contar(texto, unidad) {
    var s = String(texto || '').trim();
    if (!s) return 0;
    if (unidad === 'palabras') return s.split(/\s+/).filter(function (w) { return /[\p{L}\p{N}]/u.test(w); }).length;
    return oraciones(s).length;
  }
  /* AUD4-23: separa oraciones sin cortar en los miles («Tengo 10.000 pesos.» es una), los decimales, las
     abreviaturas («Sr.», «p. ej.», «a. m.», «EE. UU.», «etc.»), las iniciales ni los puntos suspensivos que siguen
     la misma oración («Quiero… un café.»). «etc.», «a. m.» y similares cierran la oración si después viene mayúscula. */
  var MAY = 'A-ZÁÉÍÓÚÑÜ¿¡"«';
  function oraciones(s) {
    var x = ' ' + String(s || '') + ' ';
    x = x.replace(/(\d)\.(?=\d)/g, '$1\u2024').replace(/(\d),(?=\d)/g, '$1\u2027');      /* 10.000 · 3,5 · 1.5 */
    x = x.replace(/\.{3,}|…/g, '…');
    x = x.replace(/([\s(«"])(Sr|Sra|Srta|Sres|Dr|Dra|Ud|Uds|Lic|Ing|Prof|Profa|Mr|Mrs|Ms|St|Av|Cra|Cl|Jr|Sto|Sta|Dto|Depto|Of)\./g, '$1$2\u2024');
    x = x.replace(/([\s(«"])(p\.\s?ej|vs|aprox|pág|págs|núm|tel|cf|e\.g|i\.e|n\.º|art|cap|vol|ed)\./gi, function (m, a, b) { return a + b.replace(/\./g, '\u2024') + '\u2024'; });
    /* abreviaturas que pueden cerrar la oración: el punto interior nunca corta; el final, solo antes de mayúscula */
    x = x.replace(new RegExp('([\\s(«"])(etc|[aApP]\\.\\s?[mM]|EE\\.\\s?UU|[aAdD]\\.\\s?C)\\.(?!\\s+[' + MAY + '])', 'g'), function (m, a, b) { return a + b.replace(/\./g, '\u2024') + '\u2024'; });
    x = x.replace(/([\s(«"])(a\.\s?m|p\.\s?m|EE\.\s?UU|a\.\s?C|d\.\s?C)\./gi, function (m, a, b) { return a + b.replace(/\./g, '\u2024') + '.'; });
    x = x.replace(/([\s(«"][A-ZÁÉÍÓÚÑ])\.(?=\s?[A-ZÁÉÍÓÚÑ]\.)/g, '$1\u2024');          /* iniciales: J. K. Rowling */
    x = x.replace(/([\s(«"][A-ZÁÉÍÓÚÑ]\u2024\s?[A-ZÁÉÍÓÚÑ])\./g, '$1\u2024');
    x = x.replace(/…(?=\s*[a-zà-öø-ÿ,;:)])/g, '\u2025');                              /* «Quiero… un café» sigue */
    return x.split(/[.!?…]+/).map(function (f) { return f.replace(/\u2024/g, '.').replace(/\u2025/g, '…').replace(/\u2027/g, ',').trim(); })
      .filter(function (f) { return /[\p{L}\p{N}]/u.test(f); });
  }

  /* ---------------- datos ---------------- */
  function nivelDe(nombre) {
    var c = CAT[nombre];
    if (c && c.nivel) return c.nivel;
    if (META[nombre] && META[nombre].nivel) return META[nombre].nivel;
    var m = /^(?:en-|pt-)?([abc][12])-/.exec(nombre);
    return m ? m[1].toUpperCase() : '';
  }
  function tematicaDe(nombre) { return (META[nombre] && META[nombre].tematica) || ''; }
  function lenguaMeta() { return P && P.nombre ? idiomaDe(P.nombre) : 'es'; }   /* la lengua que se aprende en la práctica abierta */
  function idiomaDe(nombre) { var c = CAT[nombre]; return (c && c.idioma) || 'es'; }
  function tituloDe(nombre) { var c = CAT[nombre]; return (c && c.titulo) || nombre; }
  function temaPorId(id) { for (var i = 0; i < TEMAS.length; i++) if (TEMAS[i].id === id) return TEMAS[i]; return null; }
  function nombreTema(id) { var tm = temaPorId(id); return tm ? (tm[AP] || tm.es) : id; }
  function notaDe(c) { if (!c) return ''; return AP === 'en' ? (c.notaEn || c.nota || '') : AP === 'pt' ? (c.notaPt || c.nota || '') : (c.nota || ''); }
  function anchoFoto() {
    /* Auditoría integral §10: en celular (≤560 px) basta 1,5× de nitidez; la foto llega antes con 4G lento */
    var ancho = Math.min(W.innerWidth || 1100, 1100), dpr = Math.min(W.devicePixelRatio || 1, ancho <= 560 ? 1.5 : 2);
    return Math.max(400, Math.min(1100, Math.round(ancho * dpr / 100) * 100));
  }
  function fotoUrl(c, w) { return c && c.foto ? String(c.foto).split('?')[0] + '?auto=format&fit=crop&w=' + w + '&q=70' : ''; }
  function disponibles() {
    var orden = {};
    CATALOGO.forEach(function (c, i) { orden[String(c.archivo).replace(/\.html$/, '')] = i; });
    return INDICE.filter(function (n) { return NOMBRE_RE.test(n); }).slice().sort(function (a, b) {
      var oa = orden[a] == null ? 1e6 : orden[a], ob = orden[b] == null ? 1e6 : orden[b];
      return oa - ob || (a < b ? -1 : 1);
    });
  }
  /* con tableros de varias lenguas, las temáticas y los niveles son solo de la que se aprende: la que se eligió
     en «Estoy aprendiendo» o la de la última práctica abierta */
  function lenguas() { var v = {}; disponibles().forEach(function (n) { v[idiomaDe(n)] = 1; }); return ['es', 'en', 'pt'].filter(function (l) { return v[l]; }); }
  function aprende() { var v = lenguas(); return v.indexOf(EST.meta) >= 0 ? EST.meta : v[0] || 'es'; }
  function deMiLengua() { var l = aprende(); return disponibles().filter(function (n) { return idiomaDe(n) === l; }); }
  function nivelesDisponibles() {
    var set = {};
    deMiLengua().forEach(function (n) { set[nivelDe(n)] = 1; });
    return NIVELES.filter(function (l) { return set[l]; });
  }
  function estadoDe(nombre) { var r = EST.p[nombre]; return r && (r.estado === 'hecho' || r.estado === 'repasar') ? r.estado : 'pendiente'; }

  var cargando = {};
  function cargarDatos(nombre) {
    return new Promise(function (ok, mal) {
      if (W.PRACTICA && W.PRACTICA[nombre]) return ok(W.PRACTICA[nombre]);
      if (!NOMBRE_RE.test(nombre)) return mal(new Error('nombre'));
      var s = D.createElement('script');
      s.src = 'practica/datos/' + nombre + '.js?v=' + VERSION;
      s.async = true;
      s.onload = function () { (W.PRACTICA && W.PRACTICA[nombre]) ? ok(W.PRACTICA[nombre]) : mal(new Error('vacío')); };
      s.onerror = function () { s.remove(); mal(new Error('red')); };
      cargando[nombre] = s;
      D.head.appendChild(s);
    });
  }

  /* ---------------- navegación ---------------- */
  var main, vivo, selApoyo;
  function params() {
    var u = new URLSearchParams(W.location.search);
    return { t: u.get('t') || '', tema: u.get('tema') || '', nivel: (u.get('nivel') || '').toUpperCase(), idioma: (u.get('idioma') || '').toLowerCase().slice(0, 2) };
  }
  /* AUD4-10: posición de cada lista (temáticas de un nivel, prácticas de una temática), para volver al mismo sitio */
  var POS = {};
  function claveLista(p) { p = p || {}; return p.t ? '' : (p.tema ? 'tema:' + p.tema : 'temas') + ':' + (p.nivel || EST.nivel || ''); }
  function recordarPos() { var k = VISTA && !P && claveLista(VISTA.p); if (k) POS[k] = W.scrollY || 0; }
  function volverPos(p) { var y = POS[claveLista(p)]; if (y) W.requestAnimationFrame(function () { W.scrollTo(0, y); }); }
  function ir(p, reemplazar) {
    recordarPos();
    var u = new URLSearchParams();
    if (p.t) {
      u.set('t', p.t);
      if (TAREA && TAREA.t === p.t) u.set('tarea', TAREA.codigo);
    } else {
      if (p.tema) u.set('tema', p.tema);
      if (p.nivel) u.set('nivel', p.nivel);
      if (lenguas().length > 1 && (p.tema || p.nivel)) u.set('idioma', aprende());   /* «Atrás» vuelve también a su lengua */
    }
    var q = u.toString();
    var url = W.location.pathname + (q ? '?' + q : '');
    try { W.history[reemplazar ? 'replaceState' : 'pushState']({}, '', url); } catch (e) { /* file:// u otros: seguimos */ }
    pintar(p);
  }
  function anunciar(msg) { if (vivo) { vivo.textContent = ''; setTimeout(function () { vivo.textContent = msg; }, 30); } }
  var SONANDO = null;   /* la grabación de un ejercicio «oir»: se calla al cambiar de pantalla */
  function vaciar() { if (SONANDO) { SONANDO.pause(); SONANDO = null; } main.innerHTML = ''; D.body.classList.remove('pr-libro', 'pr-v2'); W.scrollTo(0, 0); }
  function enfocarTitulo() { var t1 = main.querySelector('h1'); if (t1) { t1.setAttribute('tabindex', '-1'); t1.focus({ preventScroll: true }); } }

  var VISTA = null; /* { tipo, p } */
  var AQUI = '', SOLTAR = null;   /* la dirección de la práctica en pantalla; cómo parar una grabación en curso */
  function pintar(p) {
    AQUI = W.location.pathname + W.location.search;
    P = null;
    p = p || params();
    VISTA = { p: p };
    if (p.t) return vistaPractica(p.t);
    lenguaDeLaDireccion(p);
    if (!EST.apoyo) return vistaApoyo();
    var nivel = p.nivel || EST.nivel;
    var niveles = nivelesDisponibles();
    if (!nivel || niveles.indexOf(nivel) < 0) {
      if (EST.nivel && niveles.indexOf(EST.nivel) >= 0 && !p.nivel) nivel = EST.nivel;
      else return vistaNivel();
    }
    if (p.tema && temaPorId(p.tema)) { vistaTema(p.tema, nivel); if (!P) volverPos({ tema: p.tema, nivel: nivel }); return; }
    vistaTemas(nivel); volverPos({ nivel: nivel });
  }
  /* Auditoría del 1-ene (DEV-02): la dirección manda sobre lo guardado. ?idioma=es|en|pt es la lengua que se aprende (?l= y
     ?lang= son la de las explicaciones). Un enlace viejo que solo trae ?nivel=, con un nivel que la lengua guardada no
     tiene, abre la primera lengua que sí lo tiene, en vez de preguntar otra vez el nivel. */
  function lenguaDeLaDireccion(p) {
    var hay = lenguas(), l = hay.indexOf(p.idioma) >= 0 ? p.idioma : null;
    if (!l && p.nivel && NIVELES.indexOf(p.nivel) >= 0 && nivelesDisponibles().indexOf(p.nivel) < 0) {
      l = hay.filter(function (x) { return disponibles().some(function (n) { return idiomaDe(n) === x && nivelDe(n) === p.nivel; }); })[0] || null;
    }
    if (l && l !== aprende()) { EST.meta = l; guardar(); }
  }
  function repintar() {
    if (W.LA_PERFIL && W.LA_PERFIL.activo()) return W.LA_PERFIL.repintar();
    if (P) return pintarFase();
    pintar(VISTA ? VISTA.p : params());
  }

  /* ---------------- selector de lengua de apoyo (cabecera) ---------------- */
  function pintarSelector() {
    if (!selApoyo) return;
    selApoyo.innerHTML = '';
    selApoyo.setAttribute('aria-label', t('apoyo.aria'));
    [['es', 'co', 'Español'], ['en', 'us', 'English'], ['pt', 'br', 'Português']].forEach(function (o) {
      selApoyo.appendChild(h('button', {
        type: 'button', 'aria-pressed': AP === o[0] ? 'true' : 'false', lang: o[0], title: o[2], 'aria-label': o[2],
        onclick: function () { elegirApoyo(o[0]); }
      }, h('img', { src: 'assets/img/banderas/' + o[1] + '-redonda.svg', alt: '', width: 26, height: 26 })));
    });
  }
  function elegirApoyo(l) {
    if (P && P.fase === 'ej') {
      var campo = main.querySelector('.pr-campo');
      if (campo && !P.cerrado) P.borrador = campo.value;
      /* AUD4-12: cambiar la lengua de apoyo no devuelve intentos ni reabre la pregunta ya respondida */
      if (P.cerrado) { AP = l; EST.apoyo = l; guardar(); D.documentElement.lang = l === 'pt' ? 'pt-BR' : l; siguiente(); pintarSelector(); return; }
    }
    if (W.LA_PERFIL && W.LA_PERFIL.activo()) releerEstado();
    AP = l; EST.apoyo = l; guardar();
    D.documentElement.lang = l === 'pt' ? 'pt-BR' : l;
    pintarSelector();
    repintar();
  }

  /* ---------------- vistas: apoyo, nivel, temáticas, temática ---------------- */
  function cabeza(kicker, titulo, lead) {
    return h('div', { class: 'pr-head' },
      kicker ? h('p', { class: 'pr-kicker mano', text: kicker }) : null,
      h('h1', { class: 'pr-h1', text: titulo }),
      lead ? h('p', { class: 'pr-lead', text: lead }) : null);
  }

  function vistaApoyo() {
    vaciar();
    D.title = "Lingua's Academy · " + t('inicio.titulo');
    var opciones = [
      { l: 'en', t: 'English', s: 'Explanations and hints in English' },
      { l: 'pt', t: 'Português', s: 'Explicações e dicas em português' },
      { l: 'es', t: 'Español', s: disponibles().some(function (n) { return idiomaDe(n) !== 'es'; }) ? 'Explicaciones y pistas en español' : 'Todo en español' }
    ];
    main.appendChild(h('section', { class: 'pr-wrap pr-paso' },
      cabeza(null, t('inicio.titulo'), t('inicio.lead')),
      h('h2', { class: 'pr-h2', text: t('apoyo.pregunta') }),
      h('div', { class: 'pr-opciones', role: 'list' }, opciones.map(function (o) {
        return h('div', { role: 'listitem' }, h('button', {
          type: 'button', class: 'pr-opcion', lang: o.l, 'data-apoyo': o.l,
          onclick: function () { elegirApoyo(o.l); }
        }, h('span', { class: 'pr-opcion__t', text: o.t }), h('span', { class: 'pr-opcion__s', text: o.s }), icono('arrow-right')));
      }))));
    enfocarTitulo();
  }

  function vistaNivel() {
    vaciar();
    D.title = "Lingua's Academy · " + t('nivel.titulo');
    var niveles = nivelesDisponibles();
    main.appendChild(h('section', { class: 'pr-wrap pr-paso' },
      cabeza(null, t('nivel.titulo'), t('nivel.lead')),
      h('div', { class: 'pr-opciones pr-opciones--nivel', role: 'list' }, niveles.map(function (l) {
        return h('div', { role: 'listitem' }, h('button', {
          type: 'button', class: 'pr-opcion pr-opcion--nivel', 'data-nivel': l,
          onclick: function () { EST.nivel = l; guardar(); ir({ nivel: l }); }
        }, h('span', { class: 'pr-nivel', text: l }), h('span', { class: 'pr-opcion__s', text: t('nivel.' + l) }), icono('arrow-right')));
      }))));
    enfocarTitulo();
  }

  function selectorNivel(actual, alCambiar) {
    var niveles = nivelesDisponibles();
    return h('div', { class: 'pr-seg', role: 'group', 'aria-label': t('nivel') },
      niveles.map(function (l) {
        return h('button', {
          type: 'button', 'data-nivel': l, 'aria-pressed': l === actual ? 'true' : 'false', text: l,
          onclick: function () { if (l !== actual) alCambiar(l); }
        });
      }));
  }

  function practicasDe(tema, nivel) {
    return deMiLengua().filter(function (n) { return tematicaDe(n) === tema && nivelDe(n) === nivel; });
  }
  function resumenEstados(lista) {
    var c = { hecho: 0, repasar: 0, pendiente: 0 };
    lista.forEach(function (n) { c[estadoDe(n)]++; });
    return c;
  }
  function lineaEstados(c) {
    var partes = [];
    ['hecho', 'repasar', 'pendiente'].forEach(function (k) {
      if (c[k]) partes.push(h('span', { class: 'pr-cuenta pr-cuenta--' + k }, h('i', { 'aria-hidden': 'true' }), t('cuenta.' + k, { n: c[k] })));
    });
    return h('p', { class: 'pr-cuentas' }, partes);
  }

  /* El avance de quien practica sin cuenta: sale de lo que este navegador ya guarda (EST.p), sin base de datos.
     Con sesión de estudiante no se pinta: su perfil ya tiene «Mi progreso». Sin nada hecho, tampoco. */
  function avanceNivel(nivel, seguir) {
    if (W.LA_PERFIL && W.LA_PERFIL.pestanas && W.LA_PERFIL.pestanas()) return null;
    var lista = deMiLengua().filter(function (n) { return nivelDe(n) === nivel; });
    var c = resumenEstados(lista);
    if (!c.hecho && !c.repasar) return null;
    var fila = function (n) {
      var reg = EST.p[n] || {};
      return h('li', null, h('a', { class: 'pr-avance__fila', href: '?t=' + encodeURIComponent(n), 'data-avance': n,
        onclick: function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); ir({ t: n }); } },
        h('span', { class: 'pr-avance__t' },
          h('b', { lang: idiomaDe(n), text: tituloDe(n) }),
          h('span', { text: notaDe(CAT[n]).replace(/ \([GSP]\d+\)/g, '').split('. ')[0].replace(/\.$/, '') })),
        reg.total ? h('span', { class: 'pr-avance__n', text: t('av.primera', { a: reg.bien, b: reg.total }) }) : null,
        icono('arrow-right')));
    };
    var bloque = function (titulo, ns) { return ns.length ? [h('h3', { text: titulo }), h('ul', { role: 'list' }, ns.map(fila))] : []; };
    /* primero lo que salió peor; la que ya está en «Continuar» no se repite */
    var repasar = lista.filter(function (n) { return estadoDe(n) === 'repasar' && n !== seguir; }).sort(function (a, b) {
      var x = EST.p[a], y = EST.p[b]; return x.bien / (x.total || 1) - y.bien / (y.total || 1);
    }).slice(0, 3);
    var nueva = lista.filter(function (n) { return estadoDe(n) === 'pendiente' && n !== seguir; }).slice(0, 1);
    return h('section', { class: 'pr-avance', 'data-avance-nivel': nivel, 'aria-labelledby': 'pr-avance-t' },
      h('div', { class: 'pr-avance__cab' },
        h('h2', { id: 'pr-avance-t', text: t('av.titulo', { n: nivel }) }),
        h('span', { text: t('av.cuenta', { a: c.hecho, b: lista.length }) })),
      h('div', { class: 'pr-avance__barra', 'aria-hidden': 'true' }, h('i', { style: 'width:' + (100 * c.hecho / lista.length) + '%' })),
      c.hecho === lista.length ? h('p', { class: 'pr-avance__todo', text: t('av.todo', { n: nivel }) }) : null,
      bloque(t('av.repasar'), repasar), bloque(t('av.sigue'), nueva),
      h('p', { class: 'pr-avance__donde', text: t('av.donde') }));
  }

  function vistaTemas(nivel) {
    vaciar();
    EST.nivel = nivel; guardar();
    D.title = "Lingua's Academy · " + t('temas.titulo');
    var grupos = TEMAS.map(function (tm) { return { tm: tm, lista: practicasDe(tm.id, nivel) }; })
      .filter(function (g) { return g.lista.length; });
    var grid = h('ul', { class: 'pr-temas', role: 'list', 'data-n': String(Math.min(grupos.length, 7)) });   /* AUD4-09: columnas según cuántas hay */
    grupos.forEach(function (g) {
      var conFoto = null;
      for (var i = 0; i < g.lista.length; i++) if (CAT[g.lista[i]] && CAT[g.lista[i]].foto) { conFoto = CAT[g.lista[i]]; break; }
      var c = resumenEstados(g.lista);
      var nombre = g.tm[AP] || g.tm.es;
      /* AUD-15: una temática con una sola práctica abre esa práctica directamente (sin pantalla intermedia) */
      var unica = g.lista.length === 1 ? g.lista[0] : null;
      grid.appendChild(h('li', null, h('a', {
        class: 'pr-tema', href: unica ? '?t=' + encodeURIComponent(unica) : '?tema=' + encodeURIComponent(g.tm.id) + '&nivel=' + nivel, 'data-tema': g.tm.id, 'data-nivel': nivel, 'data-unica': unica || null,
        onclick: function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); ir(unica ? { t: unica } : { tema: g.tm.id, nivel: nivel }); }
      },
        h('span', { class: 'pr-tema__foto' }, conFoto ? h('img', { src: fotoUrl(conFoto, 640), alt: '', loading: 'lazy', width: 640, height: 427, onerror: function () { this.remove(); } }) : null),
        h('span', { class: 'pr-tema__cuerpo' },
          h('span', { class: 'pr-tema__nombre', text: nombre }),
          lineaEstados(c)))));
    });
    /* AUD-10: el estudiante que vuelve retoma con una sola acción */
    /* Auditoría del 22-dic (4.1): la tarjeta es la del nivel que se está mirando (la última práctica empezada de ese
       nivel), y una práctica solo abierta, sin nada respondido, no cuenta como empezada */
    var ult = ultimaEmpezada(nivel);
    var seguir = ult ? h('a', { class: 'pr-seguir', href: '?t=' + encodeURIComponent(ult), 'data-continuar': ult,
      onclick: function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); ir({ t: ult, seguir: 1 }); } },
      h('span', { class: 'pr-seguir__k', text: t('cont.titulo') }),
      h('span', { class: 'pr-seguir__t', lang: idiomaDe(ult), text: tituloDe(ult) }),
      dondeVa(ult) ? h('span', { class: 'pr-seguir__d', 'data-donde': '', text: dondeVa(ult) }) : null,
      h('span', { class: 'pr-seguir__b' }, h('span', { text: t('cont.ir') }), icono('arrow-right'))) : null;
    /* AUD-11: dos idiomas distintos, dichos claramente: el que aprende (contenido) y el de las explicaciones (apoyo) */
    var varias = lenguas(), mia = aprende();
    var aprendo = varias.length < 2 ? t('lengua.' + mia) : h('span', { class: 'pr-seg', role: 'group', 'aria-label': t('pref.aprendo') }, varias.map(function (l) {
      return h('button', { type: 'button', 'data-aprendo': l, 'aria-pressed': l === mia ? 'true' : 'false', text: t('lengua.' + l), onclick: function () {
        if (l === aprende()) return;
        EST.meta = l; guardar();
        var ns = nivelesDisponibles(); ir({ nivel: ns.indexOf(nivel) >= 0 ? nivel : ns[0] });
        var b = main.querySelector('[data-aprendo="' + l + '"]'); if (b) b.focus();
      } });
    }));
    var NOMBRE_AP = { es: 'Español', en: 'English', pt: 'Português' };
    var prefs = h('dl', { class: 'pr-prefs', 'data-prefs': '' },
      h('div', null, h('dt', { text: t('pref.aprendo') }), h('dd', null, aprendo)),
      /* AUD4-12: un solo mando para la lengua de apoyo, las banderas de la barra (aquí solo se dice cuál está puesta) */
      h('div', null, h('dt', { text: t('pref.expl') }), h('dd', null, h('span', { lang: AP, text: NOMBRE_AP[AP] || AP }))));
    main.appendChild(h('section', { class: 'pr-wrap pr-temario' },
      W.LA_PERFIL && W.LA_PERFIL.pestanas ? W.LA_PERFIL.pestanas() : null,
      seguir,
      h('div', { class: 'pr-barra' },
        cabeza(null, t('temas.titulo')),
        selectorNivel(nivel, function (l) { ir({ nivel: l }); })),
      avanceNivel(nivel, ult),
      prefs,
      grupos.length ? grid : h('p', { class: 'pr-vacio', text: t('temas.vacio') })));
  }

  function enlaceVolver(texto, destino) {
    return h('a', {
      class: 'pr-volver', href: destino.href,
      onclick: function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); ir(destino.p); }
    }, icono('arrow-left'), h('span', { text: texto }));
  }

  function vistaTema(tema, nivel) {
    vaciar();
    var nombre = nombreTema(tema);
    D.title = "Lingua's Academy · " + nombre;
    var lista = practicasDe(tema, nivel);
    if (lista.length === 1) { ir({ t: lista[0] }, true); return; }   /* AUD4-10: sin pantalla intermedia de una opción */
    var ul = h('ul', { class: 'pr-lista', role: 'list' });
    lista.forEach(function (n) {
      var c = CAT[n] || {};
      var est = estadoDe(n);
      var reg = EST.p[n];
      ul.appendChild(h('li', null, h('a', {
        class: 'pr-fila', href: '?t=' + encodeURIComponent(n), 'data-practica': n,
        onclick: function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); ir({ t: n }); }
      },
        h('span', { class: 'pr-fila__foto' }, c.foto ? h('img', { src: fotoUrl(c, 240), alt: '', loading: 'lazy', width: 240, height: 180, onerror: function () { this.remove(); } }) : null),
        h('span', { class: 'pr-fila__cuerpo' },
          notaDe(c) ? h('span', { class: 'pr-fila__nota mano', text: notaDe(c) }) : null,
          h('span', { class: 'pr-fila__titulo', lang: idiomaDe(n), text: tituloDe(n) }),
          c.desc ? h('span', { class: 'pr-fila__desc' }, h('b', { text: t('fila.practica') + ': ' }), h('span', { lang: 'es', text: String(c.desc).replace(/^Lo que practica:\s*/, '') })) : null),
        h('span', { class: 'pr-estado pr-estado--' + est },
          icono(est === 'hecho' ? 'circle-check' : est === 'repasar' ? 'repeat-2' : 'circle-dashed'),
          h('span', { text: t('estado.' + est) }),
          reg && reg.total ? h('span', { class: 'pr-estado__n', text: reg.bien + '/' + reg.total }) : null),
        h('span', { class: 'pr-fila__chev' }, icono('chevron-right')))));
    });
    main.appendChild(h('section', { class: 'pr-wrap pr-wrap--tema' },
      enlaceVolver(t('tema.volver'), { href: '?nivel=' + nivel, p: { nivel: nivel } }),
      h('div', { class: 'pr-head' },
        h('p', { class: 'pr-nivel-tag', 'data-nivel': nivel, text: t('nivel') + ' ' + nivel }),
        h('h1', { class: 'pr-h1', text: nombre }),
        lineaEstados(resumenEstados(lista))),
      ul));
    enfocarTitulo();
  }

  /* ======================================================================
     Motor de práctica
     ====================================================================== */
  var P = null;

  function vistaPractica(nombre) {
    vaciar();
    if (CAT[nombre] && EST.meta !== idiomaDe(nombre) && (EST.meta || idiomaDe(nombre) !== 'es')) { EST.meta = idiomaDe(nombre); guardar(); }
    var volverP = { tema: tematicaDe(nombre), nivel: nivelDe(nombre) };
    /* AUD4-10: si la temática tiene una sola práctica, volver va a la lista de temáticas (no a una pantalla de una opción) */
    if (volverP.tema && practicasDe(volverP.tema, volverP.nivel).length < 2) volverP = { nivel: volverP.nivel };
    if (!NOMBRE_RE.test(nombre) || INDICE.indexOf(nombre) < 0) {
      main.appendChild(h('section', { class: 'pr-wrap pr-col' },
        cabeza(null, t('pr.no_esta')),
        h('p', null, boton(t('pr.ver_temas'), 'pb--pri', function () { ir({}); }, 'arrow-right', true))));
      enfocarTitulo();
      return;
    }
    main.appendChild(h('div', { class: 'pr-wrap pr-col pr-cargando', 'aria-busy': 'true' }, h('div', { class: 'pr-esqueleto' })));
    if (W.LA_FB) W.LA_FB.tarda(main.querySelector('.pr-cargando'), 'pb pb--sec');
    cargarDatos(nombre).then(function (datos) {
      if (!VISTA || VISTA.p.t !== nombre) return;
      P = nuevaPractica(nombre, datos, volverP);
      /* AUD4-10/11: «Continuar» de la portada lleva directo al punto guardado, sin pedir otra confirmación
         (salvo que falte subir el audio de una tarea: ese aviso está en el inicio) */
      var ses = VISTA.p.seguir ? sesionDe(nombre, datos) : null;
      var faltaAudio = TAREA && TAREA.t === nombre && EST.parciales && EST.parciales[TAREA.codigo];
      if (ses && !faltaAudio) { retomar(ses); return; }
      pintarFase();
    }, function () {
      if (!VISTA || VISTA.p.t !== nombre) return;
      vaciar();
      main.appendChild(h('section', { class: 'pr-wrap pr-col' },
        cabeza(null, t('pr.no_carga')),
        h('div', { class: 'pr-acciones' },
          boton(t('pr.otra_vez'), 'pb--pri', function () { vistaPractica(nombre); }, 'rotate-ccw'),
          boton(t('pr.ver_temas'), 'pb--sec', function () { ir({}); }))));
    });
  }

  /* ejercicios que ocupan una sola pantalla con todos sus ítems */
  var PANTALLA = { empareja: 1, sopa: 1, crucigrama: 1, video: 1, oir: 1, clasifica: 1 };
  function esPantalla(e) { return !!PANTALLA[e.tipo]; }
  function nItems(e) { return e.tipo === 'empareja' ? (e.pares || []).length : (e.items || []).length; }

  /* ---------- Tercera auditoría (AUD3-01): retomar en la pregunta exacta ----------
     Cada cambio de pantalla, cada respuesta y la salida de la página guardan en EST.ses[práctica] la fase, el ejercicio,
     la pregunta, las respuestas (con sus intentos), el orden barajado, la semilla, las marcas del reto y el borrador
     del campo. Al volver, el inicio ofrece «Continuar» (va a esa pregunta) o «Empezar de nuevo» (borra lo guardado).
     «forma» (ítems por ejercicio) invalida lo guardado si la práctica cambió. Desde AUD4-11 también se guarda lo
     resuelto a medias en las pantallas completas (sopa, crucigrama, parejas, clasifica, video). */
  var FASES_RETOMABLES = ['repaso', 'ej', 'reto'];
  function formaDe(datos) { return (datos.ejercicios || []).map(nItems).join(','); }
  function guardarSesion() {
    if (!P || !P.datos || P.cola) return;
    if (P.fase === 'fin') { if (EST.ses[P.nombre]) { delete EST.ses[P.nombre]; guardar(); } return; }
    if (FASES_RETOMABLES.indexOf(P.fase) < 0) return;
    var campo = P.fase === 'ej' && !P.cerrado ? main.querySelector('.pr-campo') : null;
    if (TAREA && TAREA.t === P.nombre && !deOtraTarea(P.nombre)) EST.duenos[P.nombre] = TAREA.codigo;
    var nueva = {
      v: 1, f: Date.now(), forma: formaDe(P.datos),
      fase: P.fase, ej: P.ej, item: P.item, cerrado: !!P.cerrado,
      pant: P.fase === 'ej' && (esPantalla(P.datos.ejercicios[P.ej]) || P.datos.ejercicios[P.ej].tipo === 'empareja'),
      res: P.res, sem: P.sem, ordenes: P.ordenes || null, marcas: P.marcas || [],
      borrador: campo && campo.value ? campo.value : null,
      /* AUD4-11: el estado completo de la respuesta: fichas puestas, intento usado, último error y su aviso,
         y lo ya resuelto de las pantallas completas (parejas, sopa, crucigrama, clasifica, video) */
      orden: P.fase === 'ej' && !P.cerrado ? P.orden || null : null,
      intento: P.fase === 'ej' && !P.cerrado ? P.intento || 0 : 0,
      ultimoMal: P.fase === 'ej' && !P.cerrado ? P.ultimoMal || null : null,
      fbCasi: P.fase === 'ej' && !P.cerrado ? P.fbCasi || null : null,
      pantalla: P.fase === 'ej' ? { emp: P.emp || null, sopa: P.sopa || null, cru: P.cru || null, cla: P.cla || null, vid: P.vid || null } : null
    };
    /* DEV-01: salir o minimizar sin haber hecho nada nuevo no escribe; si otra pestaña avanzó en esta práctica, su avance manda */
    var firma = firmaSesion(nueva);
    if (P.guardada === firma) return;
    P.guardada = firma; P.guardadaF = nueva.f;
    EST.ses[P.nombre] = nueva;
    /* AUD-10 y auditoría del 22-dic (4.1): «la última práctica» es la última en la que se hizo algo, no la última abierta */
    if (conTrabajo(EST.ses[P.nombre])) EST.ult = { t: P.nombre, f: Date.now() };
    guardar();
  }
  function firmaSesion(s) { return JSON.stringify(Object.assign({}, s, { f: 0 })); }
  /* Al volver a esta pestaña: se lee lo que guardaron las otras. Si en otra se avanzó más en esta misma práctica, se sigue
     desde allí; si se estaba viendo una lista, se pone al día. Si nada cambió, no se toca la pantalla. */
  function ponerseAlDia() {
    if (D.visibilityState === 'hidden' || !main || (W.LA_PERFIL && W.LA_PERFIL.activo())) return;
    var texto = P ? EST.borradores[P.nombre] || '' : '', antes = VISTO;
    try { W.localStorage.getItem(CLAVE); EST = fundirEstado(); VISTO = JSON.stringify(leerEstado()); completarEstado(); } catch (e) { return; }
    if (VISTO === antes) return;
    if (!P) { if (VISTA && !VISTA.p.t) { recordarPos(); pintar(VISTA.p); } return; }
    if (P.cola || P.fase === 'fin') return;
    var s = sesionDe(P.nombre, P.datos), otroTexto = EST.borradores[P.nombre] || '', cambioTexto = otroTexto !== texto;
    if (cambioTexto) P.reto = otroTexto;
    if (P.fase === 'inicio') { if (!deOtraTarea(P.nombre)) pintarFase(); return; }
    if (s && !deOtraTarea(P.nombre) && (+s.f || 0) > (P.guardadaF || 0) && conTrabajo(s) && firmaSesion(s) !== P.guardada) retomar(s);
    else if (cambioTexto && P.fase === 'reto') pintarFase();
  }
  /* ¿Hay algo hecho? Ya pasó de la primera pregunta, gastó un intento, respondió algo o llegó al reto. */
  function conTrabajo(s) {
    if (!s) return false;
    if (s.fase === 'reto') return true;
    if (s.fase !== 'ej') return false;
    if (+s.ej > 0 || +s.item > 0 || s.cerrado || +s.intento > 0) return true;
    var pa = s.pantalla || {};   /* un intento gastado en clasifica o en el video, antes de la primera respuesta anotada */
    if ((pa.cla && (+pa.cla.pos > 0 || +pa.cla.intento > 0)) || (pa.vid && (+pa.vid.pos > 0 || +pa.vid.intento > 0))) return true;
    return (s.res || []).some(function (lista) { return (lista || []).some(Boolean); });
  }
  /* La práctica sin terminar del nivel en la que se trabajó más recientemente (o null) */
  function ultimaEmpezada(nivel) {
    var mejor = null, f = 0;
    Object.keys(EST.ses || {}).forEach(function (n) {
      if (INDICE.indexOf(n) < 0 || nivelDe(n) !== nivel || idiomaDe(n) !== aprende() || estadoDe(n) === 'hecho') return;
      var s = sesionDe(n, null);
      if (conTrabajo(s) && (+s.f || 0) >= f) { mejor = n; f = +s.f || 0; }
    });
    return mejor;
  }
  function sesionDe(nombre, datos) {
    var s = EST.ses[nombre];
    if (!s || s.v !== 1 || FASES_RETOMABLES.indexOf(s.fase) < 0 || !Array.isArray(s.res)) return null;
    if (datos && s.forma !== formaDe(datos)) return null;
    if (Date.now() - (+s.f || 0) > 60 * 864e5) return null;   /* más de dos meses: se empieza de nuevo */
    return s;
  }
  /* «Ejercicio 1 de 4 · Pregunta 2 de 8» (o «Repaso inicial» / «Reto final») */
  function dondeVa(nombre) {
    var s = sesionDe(nombre, null); if (!s) return '';
    if (s.fase === 'repaso') return t('cont.repaso');
    if (s.fase === 'reto') return t('cont.reto');
    var forma = String(s.forma || '').split(','), n = forma.length;
    var items = +forma[s.ej] || 0, preg = Math.min((+s.item || 0) + (s.cerrado ? 2 : 1), items);
    if (s.pant || !items) return t('cont.dondeEj', { a: s.ej + 1, b: n });
    return t('cont.donde', { a: s.ej + 1, b: n, c: preg, d: items });
  }
  function retomar(s) {
    P.fase = s.fase; P.ej = +s.ej || 0; P.item = +s.item || 0;
    P.res = s.res; P.sem = s.sem; P.ordenes = s.ordenes || null; P.marcas = s.marcas || [];
    P.intento = 0; P.cerrado = false; P.orden = null; P.ultimoMal = null; P.fbCasi = null;
    P.emp = null; P.sopa = null; P.cru = null; P.vid = null; P.cla = null;
    if (P.fase === 'ej') {
      var e = P.datos.ejercicios[P.ej];
      if (esPantalla(e)) P.item = 0;
      else if (P.item >= itemsActivos(P.ej).length) P.item = 0;
      if (s.cerrado) { siguiente(); return; }   /* ya la había respondido: la siguiente */
      if (s.borrador) P.borrador = s.borrador;
      /* AUD4-11: fichas, intento, último error y aviso; lo resuelto de una pantalla completa */
      P.orden = s.orden || null; P.intento = +s.intento || 0; P.ultimoMal = s.ultimoMal || null; P.fbCasi = s.fbCasi || null;
      var pa = s.pantalla || {};
      if (esPantalla(e) || e.tipo === 'empareja') { P.emp = pa.emp || null; P.sopa = pa.sopa || null; P.cru = pa.cru || null; P.cla = pa.cla || null; P.vid = pa.vid || null; }
    }
    pintarFase(); enfocarTitulo();
  }
  if (W.addEventListener) W.addEventListener('pagehide', function () { guardarSesion(); });
  if (D.addEventListener) D.addEventListener('visibilitychange', function () { if (D.visibilityState === 'hidden') guardarSesion(); else ponerseAlDia(); });
  if (W.addEventListener) W.addEventListener('focus', ponerseAlDia);
  if (W.addEventListener) W.addEventListener('pageshow', function (ev) { if (ev.persisted) ponerseAlDia(); });

  /* Auditoría móvil (21-dic-2026): «que el teclado virtual no cubra las respuestas» ni los botones.
     Android (Chrome) achica la página con el teclado gracias a interactive-widget=resizes-content (estudiantes.html);
     el iPhone no lo hace: allí se mide cuánto tapa el teclado con visualViewport y la barra de botones sube lo
     mismo (--pr-teclado). En los dos casos, el campo en el que se escribe queda visible encima de la barra. */
  function campoVisible() {
    var c = D.activeElement;
    if (!c || !/^(INPUT|TEXTAREA)$/.test(c.tagName) || !c.closest('.pr-practica')) return;
    var vv = W.visualViewport, alto = vv ? vv.height + vv.offsetTop : W.innerHeight;
    var fase = c.closest('.pr-fase, .pr-reto'), barra = fase && fase.querySelector(':scope > .pr-acciones');
    var tope = barra && barra.getBoundingClientRect().height ? Math.min(alto, barra.getBoundingClientRect().top) : alto;
    var r = c.getBoundingClientRect();
    if (r.bottom > tope - 8 || r.top < 0) W.scrollBy(0, r.top < 0 ? r.top - 12 : Math.min(r.top - 12, r.bottom - tope + 16));
  }
  function medirTeclado() {
    var vv = W.visualViewport;
    var kb = vv ? Math.max(0, Math.round(W.innerHeight - vv.height - vv.offsetTop)) : 0;
    if (kb < 80) kb = 0; /* barras del navegador que aparecen y desaparecen: no es el teclado */
    D.documentElement.style.setProperty('--pr-teclado', kb + 'px');
    /* espacio extra al final de la página mientras el teclado está abierto: así se puede subir el campo */
    D.documentElement.classList.toggle('pr-con-teclado', kb > 0);
    /* dos veces: la segunda, con la página ya alargada y la barra en su sitio */
    W.requestAnimationFrame(campoVisible); W.setTimeout(campoVisible, 120);
  }
  if (W.visualViewport && W.visualViewport.addEventListener) {
    W.visualViewport.addEventListener('resize', medirTeclado);
    W.visualViewport.addEventListener('scroll', medirTeclado);
  }
  /* Android: la ventana se achica al abrir el teclado (después de que el navegador ya llevó el campo a la vista) */
  if (W.addEventListener) W.addEventListener('resize', medirTeclado);

  function nuevaPractica(nombre, datos, volverP) {
    var ejs = (datos.ejercicios || []).map(function (e) {
      var n = nItems(e);
      var r = []; for (var i = 0; i < n; i++) r.push(null);
      return r;
    });
    return {
      nombre: nombre, datos: datos, volver: volverP,
      fase: 'inicio', ej: 0, item: 0,
      res: ejs,           /* res[ej][item] = {ok1, ok, resp, rep} */
      cola: null,         /* modo «repetir lo que fallé»: [{ej, item}] */
      colaPos: 0,
      intento: 0, cerrado: false,
      reto: EST.borradores[nombre] || '',
      marcas: [],
      retry: null,
      sem: Math.floor(Math.random() * 1e6)
    };
  }

  function pasosTotales() { return 2 + P.datos.ejercicios.length; } /* repaso + ejercicios + reto */
  function pasoActual() {
    if (P.fase === 'repaso') return 1;
    if (P.fase === 'ej') return 2 + P.ej;
    if (P.fase === 'reto') return pasosTotales();
    return 0;
  }

  function cabezaPractica() {
    var nombre = P.nombre, nivel = nivelDe(nombre), tema = tematicaDe(nombre);
    var bar = h('div', { class: 'pr-pasos', role: 'img', 'aria-label': t('paso', { a: Math.max(pasoActual(), 1), b: pasosTotales() }) });
    var actual = pasoActual();
    for (var i = 1; i <= pasosTotales(); i++) {
      bar.appendChild(h('i', { class: i < actual || P.fase === 'fin' ? 'hecho' : i === actual ? 'actual' : '' }));
    }
    return h('div', { class: 'pr-pcab', 'data-nivel': nivel },
      h('div', { class: 'pr-pcab__fila' },
        P.volver.tema ? enlaceVolver(nombreTema(tema), { href: '?tema=' + tema + '&nivel=' + nivel, p: P.volver }) : enlaceVolver(t('tema.volver'), { href: '?nivel=' + nivel, p: P.volver }),
        h('span', { class: 'pr-pcab__titulo', lang: idiomaDe(nombre), text: tituloDe(nombre) }),
        h('span', { class: 'pr-nivel-tag', 'data-nivel': nivel, text: nivel })),
      P.fase !== 'inicio' && P.fase !== 'fin' && !P.cola ? bar : null);
  }

  /* ---------- páginas en vez de desplazamiento (20-dic; regla del libro: «lo que no cabe pasa de página ‹ 1/n ›») ----------
     zona: caja de alto fijo; grupos: listas de elementos que van juntos; nav: dónde poner ‹ 1/n › (si no, al final de la zona);
     ver: elemento que debe quedar a la vista (la pista activa). Solo en el marco del computador. */
  function enMarco() { return D.body.classList.contains('pr-v2') && W.matchMedia('(min-width: 761px) and (min-height: 480px)').matches; }
  function paginar(zona, grupos, nav, ver) {
    if (!zona || !enMarco()) return;
    var vieja = zona.querySelector(':scope > .pr-pags') || (nav && nav.querySelector('.pr-pags'));
    if (vieja) vieja.remove();
    grupos = grupos.filter(function (g) { return g && g.length; });
    var todos = [].concat.apply([], grupos);
    todos.forEach(function (e) { e.classList.remove('pr-oculta'); });
    /* además de no desbordar, nada puede quedar debajo de la barra de acciones cuando esta va encima del contenido
       (reto a 1280×585: «Antes de terminar, revisa» quedaba cortado sin ‹ 1/n ›) */
    function cabe() {
      if (zona.scrollHeight > zona.clientHeight + 1) return false;
      var bar = nav && nav.classList.contains('pr-acciones') ? nav : zona.querySelector(':scope > .pr-acciones');
      if (!bar) return true;
      var tope = bar.getBoundingClientRect().top;
      var cajas = [].slice.call(zona.querySelectorAll('.pr-revisa')).filter(function (c) { return c.offsetParent; });
      return todos.concat(cajas).every(function (e) { return e.classList.contains('pr-oculta') || e.getBoundingClientRect().bottom <= tope + 1; });
    }
    if (cabe() || grupos.length < 2) return;
    var barra = h('div', { class: 'pr-pags', role: 'group' });
    (nav || zona).appendChild(barra);
    var ant = h('button', { type: 'button', class: 'pr-pags__b', 'aria-label': t('pr.pag.ant') }, icono('chevron-left'));
    var num = h('span', { class: 'pr-pags__n' });
    var sig = h('button', { type: 'button', class: 'pr-pags__b', 'aria-label': t('pr.pag.sig') }, icono('chevron-right'));
    barra.appendChild(ant); barra.appendChild(num); barra.appendChild(sig);
    num.textContent = '9 / 9';
    function poner(g, si) { g.forEach(function (e) { e.classList.toggle('pr-oculta', !si); }); }
    grupos.forEach(function (g) { poner(g, false); });
    var pags = [], cur = [];
    grupos.forEach(function (g) {
      poner(g, true);
      if ((g.salto || !cabe()) && cur.length) { poner(g, false); pags.push(cur); cur.forEach(function (x) { poner(x, false); }); cur = [g]; poner(g, true); }
      else cur.push(g);
    });
    pags.push(cur);
    if (pags.length < 2) { barra.remove(); todos.forEach(function (e) { e.classList.remove('pr-oculta'); }); return; }
    var k = +(zona.getAttribute('data-pag') || 0);
    if (ver) pags.forEach(function (pg, j) { if (pg.some(function (g) { return g.some(function (e) { return e === ver || e.contains(ver); }); })) k = j; });
    function ir(j) {
      k = Math.max(0, Math.min(pags.length - 1, j));
      zona.setAttribute('data-pag', k);
      grupos.forEach(function (g) { poner(g, false); });
      pags[k].forEach(function (g) { poner(g, true); });
      num.textContent = (k + 1) + ' / ' + pags.length;
      ant.disabled = k === 0; sig.disabled = k === pags.length - 1;
      zona.scrollTop = 0;
    }
    ant.onclick = function () { ir(k - 1); };
    sig.onclick = function () { ir(k + 1); };
    ir(k);
  }
  function hijos(el, sel) { return el ? [].slice.call(el.querySelectorAll(sel)).map(function (e) { return [e]; }) : []; }
  function paginarFase(cont) {
    var f = cont.querySelector(':scope > .pr-fase'); if (!f || !enMarco()) return;
    var bar = f.querySelector(':scope > .pr-acciones');
    var rep = f.getAttribute('data-repaso');
    if (rep === 'parejas') {
      var cols = f.querySelectorAll('.pr-rp__col');
      if (cols.length === 2) paginar(f, [].slice.call(cols[0].children).map(function (li) {
        var i = li.firstChild.getAttribute('data-i'), otro = cols[1].querySelector('[data-i="' + i + '"]');
        return [li, otro && otro.parentNode];
      }), bar);
    } else if (rep === 'tarjetas') paginar(f, hijos(f, '.pr-tarjetas > li'), bar);
    else if (rep) paginar(f, hijos(f, '.pr-rp__lista > li'), bar);
    else if (f.classList.contains('pr-reto')) {
      var g = [], ch = f.querySelectorAll('.pr-ruta__chips > *');
      [].forEach.call(ch, function (e, j) { g.push(j === 0 ? [f.querySelector('.pr-ruta > .pr-mini'), e].filter(Boolean) : [e]); });
      /* la lista de revisión se parte por puntos (con el rótulo siempre a la vista) para que nunca quede cortada */
      [].forEach.call(f.querySelectorAll('.pr-revisa .pr-check > li'), function (li, j) { var gr2 = [li]; if (j === 0 && ch.length) gr2.salto = true; g.push(gr2); });
      paginar(f, g, bar);
    } else if (f.classList.contains('pr-fin')) {
      var gf = [];
      [].forEach.call(f.querySelectorAll('.pr-res > li, .pr-fin__cols > .pr-fin__bloque, .pr-fin > .pr-fin__reto'), function (e) { gf.push([e]); });
      paginar(f, gf, bar);
    }
  }

  function pintarFase() {
    vaciar();
    var cont = h('div', { class: 'pr-wrap pr-col pr-practica', 'data-fase': P.fase, 'data-practica': P.nombre });
    main.appendChild(cont);
    /* estilo libro (dic. 2026): la práctica se viste como el tablero nuevo */
    if (P.datos.estilo === 'libro') D.body.classList.add('pr-libro');
    /* piel 2 (aprobada por Arley 19-dic-2026): marco y medidas iguales en todas las pantallas; ?piel=1 vuelve a la anterior */
    if (P.datos.estilo === 'libro' && !/[?&]piel=1\b/.test(W.location.search)) D.body.classList.add('pr-v2');
    cont.appendChild(cabezaPractica());
    D.title = tituloDe(P.nombre) + " · Lingua's Academy";
    if (P.fase === 'inicio') faseInicio(cont);
    else if (P.fase === 'repaso') faseRepaso(cont);
    else if (P.fase === 'ej') faseEjercicio(cont);
    else if (P.fase === 'reto') faseReto(cont);
    else if (P.fase === 'fin') faseFin(cont);
    guardarSesion();
    requestAnimationFrame(function () { paginarFase(cont); lecturaHorizontal(cont); });
  }
  /* Auditoría móvil (21-dic-2026): «al avanzar de ejercicio, recuperar una posición de lectura adecuada». Con el
     celular en horizontal (menos de 480 px de alto) la cabecera ocupa media pantalla: la página empieza en la
     consigna, justo debajo del menú; el regreso a «Temáticas» queda a un deslizamiento hacia arriba. */
  function lecturaHorizontal(cont) {
    if (W.innerHeight >= 480 || W.innerWidth < 560 || !D.body.classList.contains('pr-v2')) return;
    var fase = cont.querySelector(':scope > .pr-fase[data-tipo], :scope > .pr-reto');
    if (!fase) return;
    var nav = parseFloat(getComputedStyle(D.documentElement).getPropertyValue('--nav')) || 0;
    var y = fase.getBoundingClientRect().top + W.pageYOffset - nav - 8;
    if (y > 0) W.scrollTo(0, y);
  }

  /* ---------- inicio ---------- */
  function faseInicio(cont) {
    var d = P.datos, c = CAT[P.nombre] || {};
    var reg = EST.p[P.nombre];
    var ses = sesionDe(P.nombre, d);   /* AUD3-01 */
    if (!ses && EST.ses[P.nombre]) { delete EST.ses[P.nombre]; guardar(); }
    /* sin sesión que retomar y con restos de otra tarea (su resultado o su borrador): se guardan aparte y se empieza limpio */
    if (!ses && deOtraTarea(P.nombre)) { apartar(P.nombre); guardar(); reg = undefined; P.reto = ''; }
    var lista = h('ul', { class: 'pr-indice', role: 'list' },
      h('li', null, icono('list-checks'), h('span', { text: t('pr.repaso') })),
      h('li', null, icono('pencil'), h('span', { text: t('pr.ejercicios', { n: d.ejercicios.length }) })),
      h('li', null, icono('send'), h('span', { text: t('pr.reto') })));
    var foto = c.foto ? h('figure', { class: 'pr-portada' },
      /* AUD5-20/21: es el elemento más grande de la portada (LCP). En el celular se pide al ancho real con hasta 2×
         (no 1100 px fijos): en un iPhone 3× baja de ~208 a ~110 KB sin diferencia visible. */
      h('img', { fetchpriority: 'high', src: fotoUrl(c, anchoFoto()), alt: c.fotoAlt || '', width: 1100, height: 620, onerror: function () { this.parentNode.remove(); } })) : null;
    cont.appendChild(h('section', { class: 'pr-inicio' },
      foto,
      h('div', { class: 'pr-inicio__txt' },
        h('h1', { class: 'pr-h1', lang: idiomaDe(P.nombre), text: tituloDe(P.nombre) }),
        h('p', { class: 'pr-lead', text: txt(d.objetivo) }),
        TAREA && TAREA.t === P.nombre ? bloqueAudioPendiente(TAREA.codigo) : null,
        lista,
        ses ? h('p', { class: 'pr-ultima pr-retomar', 'data-retomar': '', text: t('cont.aviso', { donde: dondeVa(P.nombre) }) })
          : reg && reg.total ? h('p', { class: 'pr-ultima', text: t('pr.ultima', { a: reg.bien, b: reg.total }) }) : null,
        ses ? h('div', { class: 'pr-acciones' },
          boton(t('cont.reiniciar'), 'pb--ghost', function () { if (deOtraTarea(P.nombre)) apartar(P.nombre); else delete EST.ses[P.nombre]; guardar(); P = nuevaPractica(P.nombre, P.datos, P.volver); P.fase = 'repaso'; pintarFase(); enfocarTitulo(); }, 'rotate-ccw'),
          boton(t('cont.ir'), 'pb--pri pb--main', function () { retomar(ses); }, 'arrow-right', true))
        : h('div', { class: 'pr-acciones' },
          boton(reg ? t('pr.otra_vez') : t('pr.empezar'), 'pb--pri pb--main', function () { P.fase = 'repaso'; pintarFase(); enfocarTitulo(); }, 'arrow-right', true)))));
    enfocarTitulo();
  }

  /* ---------- repaso ----------
     Arley 20-dic-2026 (tarjeta: «El repaso con tarjetas»): cada tarea abre con un repaso distinto.
     repasoTipo en los datos: 'tarjetas' (giran), 'parejas' (unir cada modelo con su significado),
     'escucha' (suena un modelo y se toca), 'huecos' (una palabra escondida; se toca para verla).
     Sin repasoTipo se elige por el nombre de la tarea. Solo cambia el color: nada se mueve. */
  var REPASOS = ['tarjetas', 'parejas', 'huecos'];  /* 'escucha' se quitó (20-dic: voz robótica) */
  function repasoCaras(r, lengua) {
    var frente = r[lengua] != null ? r[lengua] : txt(r, 'es');
    /* con las explicaciones en la misma lengua que se aprende («Todo en español») no hay traducción: antes salía en inglés */
    var dorsoL = AP === lengua ? null : (r[AP] != null ? AP : (r.en != null ? 'en' : (r.pt != null ? 'pt' : null)));
    return { frente: String(frente), dorso: dorsoL ? String(r[dorsoL]) : '', dorsoL: dorsoL || AP };
  }
  function faseRepaso(cont) {
    var lengua = idiomaDe(P.nombre), datos = P.datos.repaso || [];
    var modo = P.datos.repasoTipo || REPASOS[semillaDe(P.nombre) % REPASOS.length];
    if (REPASOS.indexOf(modo) < 0) modo = 'tarjetas';
    if (modo === 'escucha') modo = 'huecos';
    /* parejas solo si cada significado no repite las palabras del modelo (si no, se unen sin pensar) */
    var paraUnir = datos.filter(function (r) { var c = repasoCaras(r, lengua); return c.dorso && parecido(c.frente, c.dorso) < .5; });
    if (modo === 'parejas' && paraUnir.length < 3) modo = 'huecos';
    /* sin traducción las tarjetas no tienen dorso: el repaso es de huecos, solo en la lengua que se aprende */
    if (modo === 'tarjetas' && !datos.some(function (r) { return repasoCaras(r, lengua).dorso; })) modo = 'huecos';
    var cuerpo = h('div', { class: 'pr-repaso pr-repaso--' + modo });
    if (modo === 'parejas') repasoParejas(cuerpo, paraUnir, lengua);
    else if (modo === 'escucha') repasoEscucha(cuerpo, datos, lengua);
    else if (modo === 'huecos') repasoHuecos(cuerpo, datos, lengua);
    else repasoTarjetas(cuerpo, datos, lengua);
    cont.appendChild(h('section', { class: 'pr-fase', 'data-repaso': modo },
      h('h1', { class: 'pr-h2', text: t('pr.repaso') }),
      h('p', { class: 'pr-consigna', text: t('repaso.consigna' + (modo === 'tarjetas' ? '' : '.' + modo)) }),
      cuerpo,
      h('div', { class: 'pr-acciones' }, boton(t('b.continuar'), 'pb--pri pb--main', function () { if (W.speechSynthesis) W.speechSynthesis.cancel(); irEjercicio(0, 0); }, 'arrow-right', true))));
  }
  function parecido(a, b) {
    var pal = function (x) { return String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ ]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 3; }); };
    var A = pal(a), B = pal(b); if (!A.length) return 1;
    return A.filter(function (w) { return B.indexOf(w) >= 0; }).length / A.length;
  }
  function repasoTarjetas(cuerpo, datos, lengua) {
    var grid = h('ul', { class: 'pr-tarjetas', role: 'list' });
    datos.forEach(function (r, i) {
      var c = repasoCaras(r, lengua), frente = c.frente, dorso = c.dorso, dorsoL = c.dorsoL;
      var larga = Math.max(frente.length, dorso.length + frente.length * .6) > 110;
      var b = h('button', {
        type: 'button', class: 'pr-tarjeta' + (larga ? ' pr-tarjeta--larga' : ''), 'aria-pressed': 'false', 'data-i': i,
        onclick: function () { var v = b.getAttribute('aria-pressed') === 'true'; b.setAttribute('aria-pressed', v ? 'false' : 'true'); }
      },
        h('span', { class: 'pr-tarjeta__cara' },
          h('span', { class: 'pr-tarjeta__frente', lang: lengua }, h('span', { text: frente })),
          h('span', { class: 'pr-tarjeta__dorso', lang: dorsoL }, h('span', { class: 'pr-tarjeta__modelo', lang: lengua, text: frente }), h('span', { text: dorso }))));
      grid.appendChild(h('li', null, b));
    });
    cuerpo.appendChild(grid);
  }
  /* parejas: se toca un modelo y luego su significado; verde si van juntos, rojo un momento si no */
  function repasoParejas(cuerpo, datos, lengua) {
    var izq = h('ul', { class: 'pr-rp__col', role: 'list' }), der = h('ul', { class: 'pr-rp__col', role: 'list' });
    var sel = null, sem = semillaDe(P.nombre + 'rp' + (P.sem || 0));
    var orden = mezclar(datos.map(function (_, i) { return i; }), sem), orden2 = mezclar(orden, sem + 7);
    function marcarMal(a, b) { a.classList.add('es-mal'); b.classList.add('es-mal'); setTimeout(function () { a.classList.remove('es-mal'); b.classList.remove('es-mal'); }, 700); }
    orden.forEach(function (i) {
      var c = repasoCaras(datos[i], lengua);
      var b = h('button', { type: 'button', class: 'pr-rp__ficha', lang: lengua, 'data-i': i, 'aria-pressed': 'false', text: c.frente, onclick: function () {
        if (b.disabled) return;
        if (sel) sel.setAttribute('aria-pressed', 'false');
        sel = sel === b ? null : b; if (sel) sel.setAttribute('aria-pressed', 'true');
      } });
      izq.appendChild(h('li', null, b));
    });
    orden2.forEach(function (i) {
      var c = repasoCaras(datos[i], lengua);
      var b = h('button', { type: 'button', class: 'pr-rp__ficha pr-rp__ficha--sig', lang: c.dorsoL, 'data-i': i, text: c.dorso, onclick: function () {
        if (b.disabled || !sel) return;
        var a = sel; sel = null; a.setAttribute('aria-pressed', 'false');
        if (a.getAttribute('data-i') === String(i)) { a.classList.add('es-ok'); b.classList.add('es-ok'); a.disabled = true; b.disabled = true; }
        else marcarMal(a, b);
      } });
      der.appendChild(h('li', null, b));
    });
    cuerpo.appendChild(h('div', { class: 'pr-rp__parejas' }, izq, der));
  }
  /* escucha y toca: suena un modelo (voz del navegador) y se toca la tarjeta que sonó */
  function repasoEscucha(cuerpo, datos, lengua) {
    var orden = mezclar(datos.map(function (_, i) { return i; }), semillaDe(P.nombre + 're' + (P.sem || 0))), pos = 0;
    var lista = h('ul', { class: 'pr-rp__lista', role: 'list' });
    var cuenta = h('span', { class: 'pr-rp__cuenta', text: '0 / ' + datos.length });
    function decirActual(lento) { if (pos < orden.length) decir(repasoCaras(datos[orden[pos]], lengua).frente.replace(/\s·\s/g, '. ').replace(/=/g, ','), lento); }
    var oir = boton(t('b.escuchar'), 'pb--pri', function () { decirActual(false); }, 'volume-2');
    var lento = boton(t('b.lento'), 'pb--ghost', function () { decirActual(true); }, 'snail');
    datos.forEach(function (r, i) {
      var c = repasoCaras(r, lengua);
      var b = h('button', { type: 'button', class: 'pr-rp__ficha pr-rp__ficha--ancha', 'data-i': i, onclick: function () {
        if (b.disabled || pos >= orden.length) return;
        if (orden[pos] === i) {
          b.classList.add('es-ok'); b.disabled = true; pos++;
          cuenta.textContent = pos + ' / ' + datos.length;
          if (pos < orden.length) setTimeout(function () { decirActual(false); }, 500);
        } else { b.classList.add('es-mal'); setTimeout(function () { b.classList.remove('es-mal'); }, 700); }
      } }, h('span', { lang: lengua, text: c.frente }), c.dorso ? h('small', { lang: c.dorsoL, text: c.dorso }) : null);
      lista.appendChild(h('li', null, b));
    });
    cuerpo.appendChild(h('div', { class: 'pr-rp__oir' }, oir, lento, cuenta));
    cuerpo.appendChild(lista);
  }
  /* palabra escondida: cada modelo con una palabra tapada; se dice en voz alta y se toca para comprobar */
  function repasoHuecos(cuerpo, datos, lengua) {
    var lista = h('ul', { class: 'pr-rp__lista', role: 'list' });
    datos.forEach(function (r, i) {
      var c = repasoCaras(r, lengua);
      var partes = c.frente.split(/(\s+)/), mejor = -1, largo = 0;
      partes.forEach(function (w, k) {
        var limpio = w.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '');
        if (/\(|\)/.test(w) || /=/.test(w)) return;
        if (limpio.length > largo && limpio.length >= 4) { largo = limpio.length; mejor = k; }
      });
      var frase = h('span', { lang: lengua });
      partes.forEach(function (w, k) {
        if (k !== mejor) { frase.appendChild(D.createTextNode(w)); return; }
        var m = w.match(/^([^A-Za-zÀ-ÖØ-öø-ÿ]*)(.*?)([^A-Za-zÀ-ÖØ-öø-ÿ]*)$/);
        frase.appendChild(D.createTextNode(m[1]));
        var hueco = h('button', { type: 'button', class: 'pr-rp__hueco', 'aria-pressed': 'false', 'aria-label': t('repaso.ver_n', { n: i + 1 }), style: '--ch:' + m[2].length, onclick: function () {
          hueco.setAttribute('aria-pressed', 'true'); hueco.classList.add('es-ok');
        } }, h('span', { text: m[2] }));
        frase.appendChild(hueco);
        frase.appendChild(D.createTextNode(m[3]));
      });
      lista.appendChild(h('li', { class: 'pr-rp__fila' }, frase, c.dorso ? h('small', { lang: c.dorsoL, text: c.dorso }) : null));
    });
    cuerpo.appendChild(lista);
  }

  /* ---------- ejercicios ---------- */
  function irEjercicio(ej, item) {
    P.fase = 'ej'; P.ej = ej; P.item = item; P.intento = 0; P.cerrado = false; P.orden = null; P.ultimoMal = null; P.fbCasi = null; P.emp = null; P.sopa = null; P.cru = null; P.vid = null; P.cla = null;
    pintarFase();
  }
  /* lista de ítems del ejercicio actual (en modo repetir, solo los fallados) */
  function itemsActivos(ejIdx) {
    var e = P.datos.ejercicios[ejIdx];
    var n = nItems(e);
    var todos = ordenItems(ejIdx, e, n);
    if (!P.cola) return todos;
    var enCola = P.cola.filter(function (c) { return c.ej === ejIdx; }).map(function (c) { return c.item; });
    return todos.filter(function (i) { return enCola.indexOf(i) >= 0; });
  }
  /* Arley 20-dic-2026: «los ejercicios tienden a tener patrones repetitivos». En «mezcla» el orden de los ítems
     se baraja en cada intento (sin dos pantallas del mismo tipo seguidas), así ninguna tarea repite la secuencia
     vf → foto → diálogo → ordena… Con fijo:true en el ejercicio se respeta el orden escrito. */
  function ordenItems(ejIdx, e, n) {
    var base = []; for (var i = 0; i < n; i++) base.push(i);
    if (e.tipo !== 'mezcla' || e.fijo || n < 3) return base;
    P.ordenes = P.ordenes || {};
    if (P.ordenes[ejIdx]) return P.ordenes[ejIdx].slice();
    base = ordenMezcla(e, n, P.nombre + '|' + ejIdx + '|' + (P.sem || 0));
    P.ordenes[ejIdx] = base;
    return base.slice();
  }
  /* El orden barajado de una «mezcla» (puro: lo prueba tests/e2e/practica-motor.test.mjs).
     Sexta auditoría (6.1): primero la racha más larga del mismo tipo (nunca más de 3 si los ítems lo permiten),
     después el número de pares repetidos. Antes solo contaba pares y podían quedar 6 «ordena» seguidos. */
  function ordenMezcla(e, n, semTexto) {
    var base = []; for (var i = 0; i < n; i++) base.push(i);
    var sem = semillaDe(semTexto);
    var azar = function () { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
    var tipoDe = function (i) { return (e.items[i] && e.items[i].tipo) || 'elige'; };
    var repes = function (o) {
      var r = 0, c = 1, mx = 1;
      for (var a = 1; a < o.length; a++) {
        if (tipoDe(o[a]) === tipoDe(o[a - 1])) { r++; c++; if (c > mx) mx = c; } else c = 1;
      }
      return mx * 100 + r;
    };
    var cuenta = {}, maxT = 0;
    for (var q = 0; q < n; q++) { var tq = tipoDe(q); cuenta[tq] = (cuenta[tq] || 0) + 1; if (cuenta[tq] > maxT) maxT = cuenta[tq]; }
    var otros = n - maxT;
    var ideal = Math.ceil(maxT / (otros + 1)) * 100 + Math.max(0, maxT - otros - 1);
    var mejor = base.slice(), rm = Infinity;
    for (var vuelta = 0; vuelta < 400 && rm > ideal; vuelta++) {
      var o = base.slice();
      for (var k = n - 1; k > 0; k--) { var j = Math.floor(azar() * (k + 1)); var x = o[k]; o[k] = o[j]; o[j] = x; }
      var r = repes(o); if (r < rm) { mejor = o; rm = r; }
    }
    return mejor;
  }
  function siguienteEjercicio() {
    var n = P.datos.ejercicios.length;
    for (var j = P.ej + 1; j < n; j++) {
      if (itemsActivos(j).length) return irEjercicio(j, 0);
    }
    if (P.cola) { cerrarRepeticion(); return; }
    P.fase = 'reto'; pintarFase(); enfocarTitulo();
  }
  function siguiente() {
    var e = P.datos.ejercicios[P.ej];
    var activos = itemsActivos(P.ej);
    if (!esPantalla(e) && P.item + 1 < activos.length) {
      P.item++; P.intento = 0; P.cerrado = false; P.orden = null; P.ultimoMal = null; P.fbCasi = null;
      pintarFase();
      return;
    }
    siguienteEjercicio();
  }
  /* final=false: primer intento fallido (queda abierto); final=true: el ítem se cierra */
  function registrar(ejIdx, itemIdx, ok, resp, correcta, final) {
    var r = P.res[ejIdx][itemIdx];
    if (P.cola) { if (r && final) r.rep = ok; return; }
    if (!r) P.res[ejIdx][itemIdx] = { ok1: ok, ok: ok, resp: resp, correcta: correcta };
    else if (final) {
      /* Auditoría 2 (AUD-08): tipo de dificultad. Lo acertado después de ver la solución nunca cuenta como logro propio. */
      if (r.dif === 'solucion' || r.dif === 'tras_solucion') { if (ok) r.dif = 'tras_solucion'; }
      else r.dif = ok ? 'segundo' : 'solucion';
      r.ok = ok;
    }
    guardarSesion();
  }

  function faseEjercicio(cont) {
    var e = P.datos.ejercicios[P.ej];
    var activos = itemsActivos(P.ej);
    var sec = h('section', { class: 'pr-fase', 'data-tipo': e.tipo, 'data-ej': P.ej });
    var cuenta = esPantalla(e) ? null :
      h('span', { class: 'pr-contador', 'aria-label': (P.item + 1) + ' / ' + activos.length, text: (P.item + 1) + ' / ' + activos.length });
    sec.appendChild(h('div', { class: 'pr-fase__cab' },
      h('span', { class: 'pr-num', 'aria-hidden': 'true', text: String(P.ej + 1) }),
      h('h1', { class: 'pr-consigna pr-consigna--h', text: txt(e.consigna) || txt(CONSIGNA_DEF[e.tipo]) }),
      cuenta));
    var tarjeta = h('div', { class: 'pr-item' });
    sec.appendChild(tarjeta);
    var fb = h('div', { class: 'pr-fb', 'aria-live': 'polite', role: 'status' });
    var acciones = h('div', { class: 'pr-acciones pr-acciones--item' });
    sec.appendChild(fb);
    sec.appendChild(acciones);
    cont.appendChild(sec);
    var ctx = { e: e, idx: activos[P.item], tarjeta: tarjeta, fb: fb, acciones: acciones };
    if (e.tipo === 'empareja') return pintarEmpareja(ctx);
    if (e.tipo === 'sopa') return pintarSopa(ctx);
    if (e.tipo === 'crucigrama') return pintarCrucigrama(ctx);
    if (e.tipo === 'video' || e.tipo === 'oir') return pintarVideo(ctx);
    if (e.tipo === 'clasifica') return pintarClasifica(ctx);
    var it = e.items[ctx.idx];
    ctx.it = it;
    sec.setAttribute('data-item', ctx.idx);
    adelantarFotos(e.items[activos[P.item + 1]]);
    /* «mezcla» (dic. 2026): cada ítem trae su propio tipo, para que no salgan dos pantallas iguales seguidas */
    var tipo = ctx.tipo = e.tipo === 'mezcla' ? (it.tipo || 'elige') : e.tipo;
    sec.setAttribute('data-tipo-item', tipo);
    if (e.tipo === 'mezcla') {
      var cab = sec.querySelector('.pr-consigna');
      var varias = tipo === 'completa' && /\s/.test(String([].concat(it.k)[0] || '').trim());   /* «debajo de»: no es una palabra */
      cab.textContent = txt(it.consigna) || txt(varias ? CONSIGNA_DEF.completa : CONSIGNA_ITEM[tipo]) || cab.textContent;
    }
    if (tipo === 'elige') pintarElige(ctx);
    else if (tipo === 'foto') pintarFoto(ctx);
    else if (tipo === 'vf') pintarVf(ctx);
    else if (tipo === 'dialogo') pintarDialogo(ctx);
    else if (tipo === 'completa' || tipo === 'transforma') pintarEscribe(ctx);
    /* Auditoría 2 (AUD-05): los antiguos ítems «escucha» se reclasificaron como «ordena» con la explicación como
       pista arriba (pista: "e"); practican construir la frase, no la comprensión auditiva, hasta que haya audios reales. */
    /* Arley 21-dic-2026 («aplica lo de los ejercicios»): si el ítem trae «p», la pista de arriba es esa y no la
       explicación, para no nombrar la forma correcta cuando hay palabras trampa; la explicación sale al responder */
    else if (tipo === 'ordena' && it.pista === 'e' && (txt(it.p) || txt(it.e))) {
      tarjeta.appendChild(h('p', { class: 'pr-frase pr-frase--l1 pr-pista-arriba', text: txt(it.p) || txt(it.e) }));
      ctx.pistaArriba = true;   /* auditoría 22-dic: pintarOrdena no repite «p» debajo */
      pintarOrdena(ctx);
    }
    else if (tipo === 'ordena') pintarOrdena(ctx);
    /* Arley 20-dic-2026: «no me gustaron los audios, suenan muy robóticos, quítalos». Sin voz: el ítem de escuchar
       se vuelve «lee la pista y arma la frase» (fichas), con la explicación del ítem como pista. */
    else if (tipo === 'escucha') {
      if (txt(it.e)) tarjeta.appendChild(h('p', { class: 'pr-frase pr-frase--l1 pr-pista-arriba', text: txt(it.e) }));
      pintarOrdena(ctx);
    }
    else { tarjeta.appendChild(h('p', { text: e.tipo })); acciones.appendChild(boton(t('b.siguiente'), 'pb--pri', siguiente, 'arrow-right', true)); }
    /* AUD4-11: al volver (o al cambiar la lengua de apoyo) tras un primer error, se ve otra vez el aviso, en la lengua
       actual, y la opción ya descartada sigue marcada; el intento gastado no se devuelve */
    if (P.intento === 1 && P.fbCasi && !P.cerrado) {
      var info = { correcta: P.fbCasi.correcta };
      try { info.diag = diagnosticar(P.fbCasi.resp, it, P.fbCasi.correcta); } catch (er) { info.diag = ''; }
      var norma = String(P.fbCasi.resp).trim().replace(/\s+/g, ' ').toLowerCase();
      tarjeta.querySelectorAll('.pr-op').forEach(function (b) {
        var esa = P.fbCasi.op != null ? +b.getAttribute('data-i') === +P.fbCasi.op
          : String(b.textContent).trim().replace(/\s+/g, ' ').toLowerCase() === norma;
        if (esa) { b.classList.add('es-mal'); b.disabled = true; }
      });
      mostrarFb(ctx, 'casi', info);
      var pb = acciones.querySelector('.pr-pista-btn'); if (pb) { pb.disabled = true; pb.style.visibility = 'hidden'; }
    }
  }

  function frasePrompt(p, lengua, hueco) {
    var partes = String(p || '').split('___');
    var f = h('p', { class: 'pr-frase', lang: lengua });
    partes.forEach(function (parte, i) {
      f.appendChild(D.createTextNode(parte));
      if (i < partes.length - 1) f.appendChild(hueco ? hueco(i) : h('span', { class: 'pr-hueco', 'aria-label': '…' }));
    });
    return f;
  }
  /* «Entregada» y, enseguida, dónde leerá la corrección (Arley, 24-dic-2026): solo la lee con su cuenta unida por el enlace personal */
  function entregadaTxt(k, o) { return t(k, o) + ' ' + t('ent.donde'); }
  function glosa(it) { var g = txt(it.g); return g ? h('p', { class: 'pr-glosa', text: g }) : null; }
  function botonPista(ctx) {
    var hint = txt(ctx.it && ctx.it.h);
    if (!hint) return null;
    var b = boton(t('b.pista'), 'pb--ghost', function () {
      b.disabled = true; b.style.visibility = 'hidden'; /* guarda su lugar: la barra no cambia de alto */
      mostrarFb(ctx, 'pista', null);
    }, 'lightbulb');
    b.classList.add('pr-pista-btn');
    return b;
  }

  /* Auditoría 3 (AUD3-02): explicación según el tipo de error. Primero manda lo que diga el ítem
     (it.err: [{si:'palabra errada', t:{es,en,pt}}], para falsos amigos, registro o casos como tengo/tiene);
     si no, se compara palabra por palabra con la respuesta y, si difiere una sola, se clasifica:
     preposición, género, número o persona del verbo. La tilde sola ya cuenta como acierto con aviso (comparar).
     La explicación señala la palabra del estudiante y el tipo de error, sin dar la solución en el primer intento. */
  var PREPS = ['a', 'al', 'de', 'del', 'en', 'con', 'por', 'para', 'sin', 'desde', 'hasta', 'hacia', 'sobre', 'entre', 'contra', 'según'];
  var DET_GEN = [['el', 'la'], ['los', 'las'], ['un', 'una'], ['unos', 'unas'], ['este', 'esta'], ['estos', 'estas'], ['ese', 'esa'], ['esos', 'esas'], ['aquel', 'aquella'], ['lo', 'la'], ['los', 'las'], ['nuestro', 'nuestra'], ['vuestro', 'vuestra'], ['mucho', 'mucha'], ['muchos', 'muchas'], ['otro', 'otra'], ['ningun', 'ninguna'], ['algun', 'alguna'], ['buen', 'buena'], ['mal', 'mala'], ['primer', 'primera']];
  var DETS = ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'esos', 'esas', 'mi', 'mis', 'tu', 'tus', 'su', 'sus', 'nuestro', 'nuestra', 'otro', 'otra', 'mucho', 'mucha', 'muchos', 'muchas', 'que', 'muy', 'mas', 'tan'];
  var SUJETOS = ['yo', 'tu', 'el', 'ella', 'usted', 'nosotros', 'nosotras', 'ellos', 'ellas', 'ustedes', 'me', 'te', 'se', 'nos', 'le', 'les', 'no', 'lo'];
  /* formas irregulares frecuentes (sin tildes): cada fila es un verbo */
  var VERBOS = [
    'soy eres es somos son fui fuiste fue fuimos fueron era eras eramos eran sea seas seamos sean',
    'estoy estas esta estamos estan estuve estuviste estuvo estuvimos estuvieron este estes estemos esten',
    'voy vas va vamos van vaya vayas vayamos vayan iba ibas ibamos iban',
    'tengo tienes tiene tenemos tienen tuve tuviste tuvo tuvimos tuvieron tenga tengas tengamos tengan',
    'quiero quieres quiere queremos quieren quise quisiste quiso quisimos quisieron quiera quieras',
    'puedo puedes puede podemos pueden pude pudiste pudo pudimos pudieron pueda puedas',
    'hago haces hace hacemos hacen hice hiciste hizo hicimos hicieron haga hagas',
    'digo dices dice decimos dicen dije dijiste dijo dijimos dijeron diga digas',
    'vengo vienes viene venimos vienen vine viniste vino vinimos vinieron venga vengas',
    'salgo sales sale salimos salen salga salgas', 'pongo pones pone ponemos ponen puse puso pusimos ponga',
    'se sabes sabe sabemos saben supe supo sepa', 'veo ves ve vemos ven vi vio vimos vieron vea',
    'doy das da damos dan di dio dimos dieron de des', 'he has ha hemos han haya hayas',
    'prefiero prefieres prefiere preferimos prefieren', 'pido pides pide pedimos piden pidio pidieron',
    'duermo duermes duerme dormimos duermen durmio', 'juego juegas juega jugamos juegan',
    'empiezo empiezas empieza empezamos empiezan', 'pienso piensas piensa pensamos piensan',
    'vuelvo vuelves vuelve volvemos vuelven', 'cuesto cuestas cuesta costamos cuestan', 'sirvo sirves sirve servimos sirven',
    'conozco conoces conoce conocemos conocen', 'traigo traes trae traemos traen', 'oigo oyes oye oimos oyen'
  ].map(function (f) { return f.split(' '); });
  var FINALES = ['o', 'as', 'a', 'amos', 'an', 'es', 'e', 'emos', 'imos', 'en', 'e', 'aste', 'iste', 'o', 'aron', 'ieron', 'aba', 'abas', 'abamos', 'aban', 'ia', 'ias', 'iamos', 'ian', 'are', 'aras', 'ara', 'aremos', 'aran', 'ere', 'eras', 'era', 'eremos', 'eran', 'ire', 'iras', 'ira', 'iremos', 'iran', 'aria', 'arias', 'ariamos', 'arian', 'eria', 'erias', 'iria', 'irias'];
  /* Lo mismo para el portugués de Brasil. El inglés no tiene listas: sus errores se explican solo por letras, orden y vocabulario. */
  var GRAMATICA = {
    es: { preps: PREPS, gen: DET_GEN, dets: DETS, sujetos: SUJETOS, verbos: VERBOS, finales: FINALES, genero: true },
    pt: {
      preps: ['a', 'ao', 'aos', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas', 'com', 'por', 'pelo', 'pela', 'para', 'pra', 'sem', 'ate', 'sobre', 'entre', 'contra'],
      gen: [['o', 'a'], ['os', 'as'], ['um', 'uma'], ['do', 'da'], ['dos', 'das'], ['no', 'na'], ['nos', 'nas'], ['pelo', 'pela'], ['pelos', 'pelas'], ['meu', 'minha'], ['meus', 'minhas'], ['seu', 'sua'], ['seus', 'suas'], ['nosso', 'nossa'], ['nossos', 'nossas'], ['dele', 'dela'], ['este', 'esta'], ['esse', 'essa'], ['esses', 'essas'], ['aquele', 'aquela'], ['muito', 'muita'], ['muitos', 'muitas'], ['outro', 'outra'], ['dois', 'duas'], ['bom', 'boa'], ['mau', 'ma']],
      dets: ['o', 'a', 'os', 'as', 'um', 'uma', 'do', 'da', 'dos', 'das', 'no', 'na', 'meu', 'minha', 'seu', 'sua', 'nosso', 'nossa', 'esse', 'essa', 'outro', 'outra', 'que', 'muito', 'mais', 'tao'],
      sujetos: ['eu', 'tu', 'voce', 'voces', 'ele', 'ela', 'eles', 'elas', 'gente', 'nos', 'me', 'te', 'se', 'nao'],
      verbos: [
        'sou es e somos sao era eram fui foi fomos foram', 'estou esta estamos estao estava estavam estive esteve', 'vou vai vamos vao ia iam',
        'tenho tem temos tinha tinham tive teve tiveram', 'quero quer queremos querem queria queriam quis', 'posso pode podemos podem podia podiam pude',
        'faco faz fazemos fazem fazia faziam fiz fez fizemos fizeram', 'digo diz dizemos dizem disse dissemos disseram', 'venho vem vimos vinha vinham veio vieram',
        'saio sai saimos saem saiu sairam', 'sei sabe sabemos sabem sabia soube', 'vejo ve vemos veem via viu viram', 'dou da damos dao dava deu deram',
        'trago traz trazemos trazem trouxe', 'prefiro prefere preferimos preferem', 'peco pede pedimos pedem pediu', 'durmo dorme dormimos dormem dormiu'
      ].map(function (f) { return f.split(' '); }),
      finales: ['o', 'a', 'amos', 'am', 'e', 'emos', 'em', 'imos', 'ei', 'ou', 'aram', 'i', 'eu', 'eram', 'iu', 'iram', 'ava', 'avam', 'avamos', 'ia', 'iam', 'iamos', 'ar', 'er', 'ir'],
      genero: true
    },
    en: { preps: ['at', 'in', 'on', 'to', 'for', 'from', 'of', 'with', 'by', 'about', 'into', 'over', 'under', 'between'], gen: [], dets: [], sujetos: [], verbos: ['am is are was were be', 'do does did', 'have has had', 'go goes went'].map(function (f) { return f.split(' '); }), finales: [], genero: false }
  };
  var PERSONAS = { pt: '(eu, você, a gente, eles…)', en: '(I, you, she, they…)' };
  function gramatica() { return GRAMATICA[lenguaMeta()] || GRAMATICA.es; }
  function mismoVerbo(a, b) {
    var VERBOS = gramatica().verbos, FINALES = gramatica().finales;
    for (var i = 0; i < VERBOS.length; i++) if (VERBOS[i].indexOf(a) >= 0 && VERBOS[i].indexOf(b) >= 0) return true;
    var n = 0; while (n < a.length && n < b.length && a[n] === b[n]) n++;
    return n >= 2 && FINALES.indexOf(a.slice(n)) >= 0 && FINALES.indexOf(b.slice(n)) >= 0;
  }
  function clasificar(a, b, antes) {
    var G = gramatica(), DET_GEN = G.gen;
    for (var i = 0; i < DET_GEN.length; i++) { var g = DET_GEN[i]; if ((g[0] === a && g[1] === b) || (g[1] === a && g[0] === b)) return 'genero'; }
    if (G.preps.indexOf(a) >= 0 && G.preps.indexOf(b) >= 0) return 'prep';   /* después del género: en portugués «do» y «da» son las dos cosas */
    if (a + 's' === b || b + 's' === a || a + 'es' === b || b + 'es' === a) return 'numero';
    var ga = /(o|a)(s?)$/.exec(a), gb = /(o|a)(s?)$/.exec(b);
    var parGen = G.genero && ga && gb && ga[2] === gb[2] && ga[1] !== gb[1] && a.slice(0, ga.index) === b.slice(0, gb.index);
    var sujeto = antes && G.sujetos.indexOf(antes) >= 0;
    if (parGen && antes && !sujeto && (G.dets.indexOf(antes) >= 0 || antes.slice(-1) === gb[1] || antes.slice(-2) === gb[1] + 's')) return 'genero';
    if (mismoVerbo(a, b)) return 'persona';
    if (parGen) return 'genero';
    return '';
  }
  function diagnosticar(resp, it, correcta) {
    var r = ' ' + sinTildes(normalizar(resp)) + ' ';
    var lista = (Array.isArray(it.k) ? it.k : [it.k]).filter(function (x) { return typeof x === 'string'; });
    if (!lista.length && correcta) lista = [correcta];
    var i, j;
    if (Array.isArray(it.err)) {
      for (i = 0; i < it.err.length; i++) {
        var e = it.err[i], si = ' ' + sinTildes(normalizar(e.si)) + ' ';
        var enLaBuena = lista.some(function (k) { return (' ' + sinTildes(normalizar(k)) + ' ').indexOf(si) >= 0; });
        if (r.indexOf(si) >= 0 && !enLaBuena) return txt(e.t);
      }
    }
    var pr = r.trim().split(' ');
    for (i = 0; i < lista.length; i++) {
      var pk = sinTildes(normalizar(lista[i])).split(' ');
      if (pk.length !== pr.length) continue;
      var dif = [];
      for (j = 0; j < pk.length; j++) if (pk[j] !== pr[j]) dif.push(j);
      if (dif.length !== 1) continue;
      var d = dif[0], tipo = clasificar(pr[d], pk[d], d ? pk[d - 1] : '');
      if (tipo) return t('err.' + tipo).replace('(yo, tú, usted, él…)', PERSONAS[lenguaMeta()] || '(yo, tú, usted, él…)').replace('{r}', String(resp).trim().split(/\s+/)[d] || pr[d]);
    }
    /* AUD5-18 (quinta auditoría): más tipos de error, sin revelar la respuesta. Orden de las palabras, palabra que
       falta o que sobra, respuesta incompleta, palabra mal escrita (1–2 letras) o palabra distinta (vocabulario). */
    var orig = String(resp).trim().split(/\s+/);
    for (i = 0; i < lista.length; i++) {
      var kk = sinTildes(normalizar(lista[i])).split(' ');
      if (kk.join(' ') === pr.join(' ')) return '';
      if (kk.length === pr.length && kk.slice().sort().join(' ') === pr.slice().sort().join(' ')) return t('err.orden');
      if (pr.length >= 1 && pr.length <= kk.length - 2 && kk.slice(0, pr.length).join(' ') === pr.join(' ')) return t('err.incompleta');
      if (pr.length === kk.length - 1 && subsecuencia(pr, kk)) return t('err.falta');
      if (pr.length === kk.length + 1 && subsecuencia(kk, pr)) {
        for (j = 0; j < pr.length; j++) if (pr[j] !== kk[j]) break;
        return t('err.sobra').replace('{r}', orig[j] || pr[j]);
      }
    }
    for (i = 0; i < lista.length; i++) {
      var pk2 = sinTildes(normalizar(lista[i])).split(' ');
      if (pk2.length !== pr.length) continue;
      var dif2 = [];
      for (j = 0; j < pk2.length; j++) if (pk2[j] !== pr[j]) dif2.push(j);
      if (dif2.length !== 1) continue;
      var a = pr[dif2[0]], b = pk2[dif2[0]];
      /* 22-dic (prueba con estudiante ficticio): en un ítem de elegir la palabra ya viene escrita, así que nunca es
         un error de letras («Cuándo» por «Cuánto» decía «hay un error de letras»): es otra palabra. */
      var escrita = !Array.isArray(it.o);
      return t(escrita && distancia(a, b) <= (b.length > 5 ? 2 : 1) ? 'err.ortografia' : 'err.vocab').replace('{r}', orig[dif2[0]] || a);
    }
    return '';
  }
  function subsecuencia(corta, larga) {
    var i = 0;
    for (var j = 0; j < larga.length && i < corta.length; j++) if (corta[i] === larga[j]) i++;
    return i === corta.length;
  }
  function distancia(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  /* en «vf» la respuesta (Sí / No) está en la lengua de las explicaciones, no en la que se aprende */
  function lenguaRespuesta(tipo) { return tipo === 'vf' ? AP : idiomaDe(P.nombre); }
  /* tipo: ok | casi | mal | pista */
  function mostrarFb(ctx, tipo, info) {
    var fb = ctx.fb, it = ctx.it || {};
    fb.innerHTML = '';
    var caja = h('div', { class: 'pr-fb__caja pr-fb--' + tipo });
    var ico = tipo === 'ok' ? 'check' : tipo === 'pista' ? 'lightbulb' : tipo === 'casi' ? 'lightbulb' : 'x';
    caja.appendChild(h('span', { class: 'pr-fb__ico' }, icono(ico, 18)));
    var cuerpo = h('div', { class: 'pr-fb__txt' });
    if (tipo === 'ok') {
      cuerpo.appendChild(h('p', null, h('strong', { text: okAlAzar() }), ' ', txt(it.e)));
      if (info && info.tilde && info.tilde.length) {
        cuerpo.appendChild(h('p', { class: 'pr-fb__tilde' }, t('tilde') + ' ', h('strong', { lang: idiomaDe(P.nombre), text: info.tilde.join(', ') })));
      }
    } else if (tipo === 'casi') {
      cuerpo.appendChild(h('p', null, h('strong', { text: t('casi') })));
      var pista = txt(it.h);
      if (info && info.diag) cuerpo.appendChild(h('p', { class: 'pr-fb__diag', text: info.diag }));
      if (pista || !(info && info.diag)) cuerpo.appendChild(h('p', { text: pista || t('casi.sin_pista') }));
    } else if (tipo === 'mal') {
      cuerpo.appendChild(h('p', null, h('strong', { text: t('respuesta') }), ' ', h('span', { class: 'pr-fb__correcta', lang: lenguaRespuesta(ctx.tipo || (ctx.e && ctx.e.tipo)), text: info && info.correcta || '' })));
      if (info && info.diag) cuerpo.appendChild(h('p', { class: 'pr-fb__diag', text: info.diag }));
      if (txt(it.e)) cuerpo.appendChild(h('p', { text: txt(it.e) }));
    } else if (tipo === 'pista') {
      cuerpo.appendChild(h('p', { text: txt(it.h) }));
    } else if (tipo === 'aviso') {
      cuerpo.appendChild(h('p', { text: info }));
    }
    caja.appendChild(cuerpo);
    fb.appendChild(caja);
    flotarFb(ctx);
  }
  /* piel 2 (Arley 20-dic-2026: «cuando le doy clic en pista… mueve todo»): el aviso flota sobre la barra
     de abajo y no empuja nada. En el celular, los botones ocupan la barra y el aviso va justo encima. */
  function flotarFb(ctx) {
    var fb = ctx.fb, ac = ctx.acciones, fase = fb && fb.parentNode;
    if (!fase || !D.body.classList.contains('pr-v2') || ac.parentNode !== fase) return;
    /* en la columna de al lado (crucigrama, sopa) el aviso tiene su sitio reservado en el CSS: no flota */
    if (fase.classList.contains('pr-lado')) return;
    /* celular (Arley 20-dic-2026: «algunos letreros tapan los ejercicios»): el aviso no flota; va en su hueco
       reservado entre el ejercicio y los botones (CSS), así no tapa nada ni empuja nada */
    /* lo mismo con el celular en horizontal (auditoría móvil, 21-dic-2026): poca altura, la barra va pegada abajo */
    if (W.innerWidth < 560 || W.innerHeight < 480) {
      fase.classList.remove('pr-fase--fbflota'); fb.style.bottom = ''; fb.style.right = '';
      /* la barra de botones va pegada abajo: si el aviso quedó detrás de ella, se sube lo justo para leerlo */
      /* (auditoría móvil) también si quedó debajo del borde de la pantalla: la pista pedida siempre se ve */
      /* se mide en el cuadro siguiente: al cerrar el ítem, los botones llegan a la barra después del aviso */
      var ver = function () {
        if (!fb.isConnected || !fb.textContent) return;
        var r = fb.getBoundingClientRect(), barra = ac.getBoundingClientRect();
        var tope = barra.height ? Math.min(barra.top, W.innerHeight) : W.innerHeight;
        if (r.height && r.bottom > tope + 1) W.scrollBy(0, Math.min(r.bottom - tope + 8, r.top - 8));
      };
      W.requestAnimationFrame(ver);
      /* si después crece la frase armada (fichas que pasan a otra línea), el aviso no se queda bajo la barra */
      if (W.ResizeObserver && !fb.__vigia) { fb.__vigia = new W.ResizeObserver(function () { W.requestAnimationFrame(ver); }); fb.__vigia.observe(fase); }
      return;
    }
    fase.classList.add('pr-fase--fbflota');
    var pon = function () {
      if (W.innerWidth >= 560 && W.innerHeight >= 480) {
        /* el aviso no tapa los botones de la barra: termina antes del primero (en la sopa están a media pantalla) */
        fb.style.bottom = ''; fb.style.right = '';
        var fr = fase.getBoundingClientRect(), izq = Infinity;
        [].forEach.call(ac.querySelectorAll('button'), function (b) { var r = b.getBoundingClientRect(); if (r.width && b.style.visibility !== 'hidden') izq = Math.min(izq, r.left); });
        if (izq < Infinity && fr.right - izq + 12 > 300) {
          if (izq - fr.left - 12 >= 280) fb.style.right = Math.round(fr.right - izq + 12) + 'px';
          else fb.style.bottom = Math.round(fr.bottom - ac.getBoundingClientRect().top + 8) + 'px';
        }
        return;
      }
      var pb = ac.querySelector('.pr-pista-btn');
      /* en el celular la pista ocupa la fila de su botón (ya oculto); si no hay, va encima de la barra */
      fb.style.bottom = pb && pb.offsetParent === fase ? (fase.clientHeight - pb.offsetTop - pb.offsetHeight) + 'px' : (ac.offsetHeight + 8) + 'px';
    };
    pon(); W.requestAnimationFrame(pon);
  }
  function cerrarItem(ctx, ok, info, resp) {
    P.cerrado = true;
    registrar(P.ej, ctx.idx, ok, resp, info.correcta, true);
    mostrarFb(ctx, ok ? 'ok' : 'mal', info);
    ctx.acciones.innerHTML = '';
    var sig = boton(t('b.siguiente'), 'pb--pri pb--main', siguiente, 'arrow-right', true);
    sig.setAttribute('data-accion', 'siguiente');
    /* Auditoría 2 (AUD-08): después de ver la solución y la explicación se puede volver a intentar (no cuenta a la primera) */
    if (!ok && !P.cola && esItemSimple(ctx)) {
      var otra = boton(t('b.otra_vez'), 'pb--ghost', function () {
        P.intento = 0; P.cerrado = false; P.orden = null; P.ultimoMal = null; P.fbCasi = null;
        pintarFase();
      }, 'refresh-cw');
      otra.setAttribute('data-accion', 'reintentar-item');
      ctx.acciones.appendChild(otra);
    }
    ctx.acciones.appendChild(sig);
    setTimeout(function () { sig.focus({ preventScroll: true }); }, 20);
  }
  function esItemSimple(ctx) {
    var tipo = ctx.tipo || (ctx.e && ctx.e.tipo);
    return ['elige', 'foto', 'vf', 'completa', 'transforma', 'ordena', 'escucha'].indexOf(tipo) >= 0;
  }
  /* primer error: queda la pista y otro intento; segundo error: se muestra la respuesta */
  function fallo(ctx, info, resp) {
    /* Auditoría 2 (AUD-07): repetir la misma respuesta errada (o un doble clic/Enter que la envía dos veces)
       no gasta el segundo intento: se avisa y se espera una respuesta distinta. */
    var clave = P.ej + ':' + ctx.idx, norma = String(resp == null ? '' : resp).trim().replace(/\s+/g, ' ').toLowerCase();
    if (P.intento === 1 && P.ultimoMal && P.ultimoMal.clave === clave && P.ultimoMal.r === norma) {
      mostrarFb(ctx, 'aviso', t('fb.misma'));
      return false;
    }
    P.ultimoMal = { clave: clave, r: norma };
    if (info && !info.diag) { try { info.diag = diagnosticar(resp, ctx.it || {}, info.correcta); } catch (e) { info.diag = ''; } }
    if (P.intento === 0) {
      registrar(P.ej, ctx.idx, false, resp, info.correcta, false);
      P.intento = 1;
      P.fbCasi = { correcta: info.correcta, resp: String(resp == null ? '' : resp) };   /* AUD4-11: se recupera al volver */
      guardarSesion();
      mostrarFb(ctx, 'casi', info);
      var pb = ctx.acciones.querySelector('.pr-pista-btn'); if (pb) { pb.disabled = true; pb.style.visibility = 'hidden'; }
      return false;
    }
    cerrarItem(ctx, false, info, resp);
    return true;
  }

  /* --- escucha (dic. 2026): la frase suena con la voz del navegador; se arma con fichas o se escribe --- */
  var VOZ = null;
  function vozEs() {
    if (VOZ || !W.speechSynthesis) return VOZ;
    /* Arley 20-dic-2026: «que no suene mecánico». Se elige la voz más natural que tenga el aparato:
       primero las neuronales («Natural», «Neural», «Online», las de Google), y entre ellas las de Latinoamérica. */
    var vs = (W.speechSynthesis.getVoices() || []).filter(function (v) { return /^es/i.test(v.lang || ''); });
    var pref = ['es-CO', 'es-MX', 'es-US', 'es-419', 'es-AR', 'es-ES'];
    var nota = function (v) {
      var n = (v.name || ''), l = (v.lang || '').replace('_', '-'), k = pref.indexOf(l);
      return (/natural|neural|online|premium|enhanced|mejorad/i.test(n) ? 40 : 0) + (/google/i.test(n) ? 25 : 0) +
        (v.localService === false ? 10 : 0) + (k >= 0 ? 12 - 2 * k : 0) + (/compact|espeak/i.test(n) ? -30 : 0);
    };
    vs.sort(function (a, b) { return nota(b) - nota(a); });
    VOZ = vs[0] || null;
    return VOZ;
  }
  if (W.speechSynthesis && W.speechSynthesis.addEventListener) W.speechSynthesis.addEventListener('voiceschanged', function () { VOZ = null; vozEs(); });
  var VOZ_ACTIVA = false; /* 20-dic-2026: sin voz del navegador (Arley: suena robótica) */
  function decir(frase, lento) {
    if (!VOZ_ACTIVA) return false;
    if (!W.speechSynthesis || !W.SpeechSynthesisUtterance) return false;
    W.speechSynthesis.cancel();
    var u = new W.SpeechSynthesisUtterance(frase);
    u.lang = 'es-CO'; var v = vozEs(); if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = lento ? 0.7 : 0.95; u.pitch = 1;
    W.speechSynthesis.speak(u);
    return true;
  }

  /* --- elige --- */
  function pintarElige(ctx, conf) {
    var it = ctx.it, lengua = idiomaDe(P.nombre);
    conf = conf || {};
    var opciones = h('div', { class: 'pr-ops' + (conf.clase ? ' ' + conf.clase : ''), role: 'group' });
    if (conf.cabeza) conf.cabeza.forEach(function (n) { ctx.tarjeta.appendChild(n); });
    else ctx.tarjeta.appendChild(frasePrompt(it.p, lengua));
    var g = glosa(it); if (g) ctx.tarjeta.appendChild(g);
    ctx.tarjeta.appendChild(opciones);
    /* el orden de las opciones se baraja en cada intento: la correcta no queda siempre en el mismo sitio */
    var ordenOps = (it.o || []).map(function (_, i) { return i; });
    if (!conf.fijo) ordenOps = mezclar(ordenOps, semillaDe(P.nombre + ':op:' + P.ej + ':' + ctx.idx + ':' + (P.sem || 0)));
    ordenOps.forEach(function (i) {
      var o = it.o[i];
      var b = h('button', { type: 'button', class: 'pr-op', lang: conf.lang || (o && typeof o === 'object' && o[lengua] !== txt(o) ? AP : lengua), 'data-i': i });
      if (conf.boton) conf.boton(b, o, i); else b.textContent = txt(o);
      b.addEventListener('click', function () {
        if (P.cerrado || b.disabled || esperaFoto(ctx.tarjeta)) return;
        var et = conf.etiqueta || function (j) { return txt(it.o[j]); }, correcta = et(it.k);
        if (i === it.k) {
          b.classList.add('es-ok');
          var hueco = ctx.tarjeta.querySelector('.pr-hueco'); if (hueco && !conf.sinHueco) { hueco.textContent = correcta; hueco.classList.add('lleno'); }
          opciones.querySelectorAll('.pr-op').forEach(function (x) { x.disabled = true; });
          cerrarItem(ctx, true, { correcta: correcta }, et(i));
        } else {
          b.classList.add('es-mal'); b.disabled = true;
          var fin = fallo(ctx, { correcta: correcta }, et(i));
          if (!fin && P.fbCasi) { P.fbCasi.op = i; guardarSesion(); }   /* AUD4-11: qué opción se descartó (las de foto no tienen texto) */
          if (fin) {
            opciones.querySelectorAll('.pr-op').forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-i') === it.k) x.classList.add('es-sol'); });
          }
        }
      });
      opciones.appendChild(b);
    });
    var pista = botonPista(ctx); if (pista) ctx.acciones.appendChild(pista);
    setTimeout(function () { var f = opciones.querySelector('.pr-op'); if (f) f.focus({ preventScroll: true }); }, 20);
  }

  /* --- tipos nuevos (dic. 2026): foto, vf y dialogo; usan el mismo motor que «elige» --- */
  /* Auditoría del 1-ene (DEV-05): sin la foto no se puede responder. Mientras llega, su sitio (que ya mide lo mismo) muestra
     que está cargando y las opciones no gastan un intento. Si falla se pide otra vez; si tampoco llega (o pasan 10 s), en su
     lugar queda escrita su descripción y se puede responder. */
  function imagen(src, alt) {
    var im = h('img', { alt: alt || '', draggable: 'false' });
    var caja = h('span', { class: 'pr-foto es-espera', 'aria-busy': 'true' }, im), otra = false, tope;
    function fin(ok) {
      W.clearTimeout(tope);
      caja.classList.remove('es-espera'); caja.removeAttribute('aria-busy');
      var nota = caja.querySelector('.pr-foto__alt');
      if (ok) { if (nota) nota.remove(); im.hidden = false; }
      else if (!nota) { im.hidden = true; caja.appendChild(h('span', { class: 'pr-foto__alt', text: alt || '' })); }
    }
    im.addEventListener('load', function () { fin(true); });
    im.addEventListener('error', function () {
      fin(false);
      if (!otra) { otra = true; W.setTimeout(function () { if (caja.isConnected) im.src = src + (src.indexOf('?') < 0 ? '?' : '&') + 'otra=1'; }, 1500); }
    });
    tope = W.setTimeout(function () { fin(false); }, 10000);
    im.src = src;
    return caja;
  }
  function esperaFoto(donde) { return !!donde.querySelector('.pr-foto.es-espera'); }
  /* las fotos del ítem que sigue se piden mientras se responde este */
  function adelantarFotos(it) { if (it && it.f) [].concat(it.f).forEach(function (u) { new W.Image().src = u; }); }
  /* foto: {p, f:[url…], alt?:[T…], k, e} → se elige la foto que va con la frase */
  function pintarFoto(ctx) {
    var it = ctx.it, alts = it.alt || [];
    ctx.it = Object.assign({}, it, { o: it.f });
    pintarElige(ctx, {
      clase: 'pr-ops--fotos', sinHueco: true, etiqueta: function (j) { return txt(alts[j]) || ('foto ' + (j + 1)); },
      cabeza: [frasePrompt(it.p, idiomaDe(P.nombre))],
      boton: function (b, url, i) { b.classList.add('pr-op--foto'); b.setAttribute('aria-label', txt(alts[i]) || String(i + 1)); b.appendChild(imagen(url, txt(alts[i]))); }
    });
    ctx.it = it;
  }
  /* vf: {f:url, alt?:T, p:'frase', k:0 sí | 1 no, e} → foto + frase + Sí / No */
  var VF = { es: ['Sí', 'No'], en: ['Yes', 'No'], pt: ['Sim', 'Não'] };
  function pintarVf(ctx) {
    var it = ctx.it, lengua = idiomaDe(P.nombre);
    ctx.it = Object.assign({}, it, { o: (VF[AP] || VF.es).slice() });
    pintarElige(ctx, {
      clase: 'pr-ops--vf', sinHueco: true, fijo: true, lang: AP,   /* Sí / No van en la lengua de las explicaciones */
      cabeza: [h('div', { class: 'pr-vf__foto' }, imagen(it.f, txt(it.alt))), h('p', { class: 'pr-frase', lang: lengua, text: it.p })]
    });
    ctx.it = it;
  }
  /* dialogo: {l:[['A','texto'],['B','… ___ …']], o, k, e} → globos de chat y se elige lo que falta */
  function pintarDialogo(ctx) {
    var it = ctx.it, lengua = idiomaDe(P.nombre);
    var chat = h('div', { class: 'pr-chat' });
    (it.l || []).forEach(function (ln, i) {
      var globo = frasePrompt(ln[1], lengua); globo.className = 'pr-chat__globo';
      chat.appendChild(h('div', { class: 'pr-chat__fila' + (i % 2 ? ' pr-chat__fila--der' : '') }, h('span', { class: 'pr-chat__quien', text: ln[0] }), globo));
    });
    pintarElige(ctx, { cabeza: [chat] });
  }

  /* --- completa y transforma (se escribe) --- */
  function pintarEscribe(ctx) {
    var it = ctx.it, e = ctx.e, lengua = idiomaDe(P.nombre);
    var input = h('input', {
      type: 'text', class: 'pr-campo', lang: lengua, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
      'aria-label': t('tu_respuesta'), enterkeyhint: 'done'
    });
    var enLinea = (ctx.tipo || e.tipo) === 'completa' && String(it.p || '').indexOf('___') >= 0;
    if (enLinea) {
      var largo = Math.max.apply(null, (Array.isArray(it.k) ? it.k : [it.k]).map(function (s) { return String(s).length; }));
      input.classList.add('pr-campo--linea');
      input.style.width = Math.min(Math.max(largo + 3, 5), 22) + 'ch';
      ctx.tarjeta.appendChild(frasePrompt(it.p, lengua, function () { return input; }));
    } else {
      if (it.p) ctx.tarjeta.appendChild(h('p', { class: 'pr-frase', lang: lengua, text: it.p }));
    }
    var g = glosa(it); if (g) ctx.tarjeta.appendChild(g);
    if (!enLinea) { input.classList.add('pr-campo--bloque'); ctx.tarjeta.appendChild(h('label', { class: 'pr-campo-label' }, h('span', { class: 'visually-hidden', text: t('tu_respuesta') }), input)); }
    if (P.borrador != null) { input.value = P.borrador; P.borrador = null; }
    input.addEventListener('input', function () { input.removeAttribute('aria-invalid'); });
    function comprobar() {
      if (P.cerrado) return;
      var res = comparar(input.value, [].concat(it.k));
      if (res.vacio) { mostrarFb(ctx, 'aviso', t('vacio.escribe')); input.focus(); return; }
      if (res.ok) {
        input.readOnly = true; input.classList.add('es-ok');
        cerrarItem(ctx, true, res, input.value.trim());
      } else {
        input.setAttribute('aria-invalid', 'true');
        var fin = fallo(ctx, res, input.value.trim());
        if (fin) { input.readOnly = true; input.classList.add('es-mal'); }
        else { input.select(); }
      }
    }
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); if (P.cerrado) siguiente(); else comprobar(); }
    });
    var pista = botonPista(ctx); if (pista) ctx.acciones.appendChild(pista);
    ctx.acciones.appendChild(boton(t('b.comprobar'), 'pb--pri pb--main', comprobar, 'check'));
    ctx.campo = input;
    setTimeout(function () { input.focus({ preventScroll: true }); }, 20);
  }

  /* --- ordena (tocar palabras) --- */
  function pintarOrdena(ctx) {
    var it = ctx.it, lengua = idiomaDe(P.nombre);
    var meta = Array.isArray(it.k) ? it.k[0] : it.k;
    var fichas = String(meta).trim().split(/\s+/).concat(Array.isArray(it.x) ? it.x : []);
    var conSobra = Array.isArray(it.x) && it.x.length > 0;
    if (!P.orden) {
      var orden = fichas.map(function (_, i) { return i; });
      var mezcla = mezclar(orden, semillaDe(P.nombre + ':' + P.ej + ':' + ctx.idx));
      if (mezcla.join() === orden.join() && mezcla.length > 1) mezcla.push(mezcla.shift());
      P.orden = { banco: mezcla, linea: [] };
    }
    var linea = h('div', { class: 'pr-linea', lang: lengua, 'aria-label': t('tu_respuesta') });
    var banco = h('div', { class: 'pr-banco', lang: lengua, role: 'group' });
    if (it.p && !ctx.pistaArriba && (ctx.tipo || ctx.e.tipo) === 'ordena') ctx.tarjeta.appendChild(h('p', { class: 'pr-frase pr-frase--l1', text: txt(it.p) }));
    var g = glosa(it); if (g) ctx.tarjeta.appendChild(g);
    ctx.tarjeta.appendChild(linea);
    ctx.tarjeta.appendChild(banco);
    function pintarFichas() {
      linea.innerHTML = ''; banco.innerHTML = '';
      if (!P.orden.linea.length) linea.appendChild(h('span', { class: 'pr-linea__vacia', 'aria-hidden': 'true' }));
      P.orden.linea.forEach(function (i, pos) {
        linea.appendChild(h('button', {
          type: 'button', class: 'pr-ficha pr-ficha--puesta', text: fichas[i], disabled: P.cerrado || null,
          onclick: function () { if (P.cerrado) return; P.orden.linea.splice(pos, 1); P.orden.banco.push(i); pintarFichas(); enfocar(banco); }
        }));
      });
      P.orden.banco.forEach(function (i, pos) {
        banco.appendChild(h('button', {
          type: 'button', class: 'pr-ficha', text: fichas[i], disabled: P.cerrado || null,
          onclick: function () { if (P.cerrado) return; P.orden.banco.splice(pos, 1); P.orden.linea.push(i); pintarFichas(); enfocar(banco.childNodes.length ? banco : linea); }
        }));
      });
    }
    function enfocar(zona) { var b = zona.querySelector('button:not([disabled])'); if (b) b.focus({ preventScroll: true }); else { var c = ctx.acciones.querySelector('[data-accion="comprobar"]'); if (c) c.focus({ preventScroll: true }); } }
    function comprobar() {
      if (P.cerrado) return;
      if (conSobra ? !P.orden.linea.length : P.orden.banco.length) { mostrarFb(ctx, 'aviso', t('vacio.ordena')); return; }
      var resp = P.orden.linea.map(function (i) { return fichas[i]; }).join(' ');
      var res = comparar(resp, Array.isArray(it.k) ? it.k : [it.k]);
      if (res.ok) {
        P.cerrado = true; pintarFichas(); linea.classList.add('es-ok');
        cerrarItem(ctx, true, { correcta: meta }, resp);
      } else {
        var fin = fallo(ctx, { correcta: meta }, resp);
        if (fin) { pintarFichas(); linea.classList.add('es-mal'); }
        else { linea.classList.add('es-mal'); setTimeout(function () { linea.classList.remove('es-mal'); }, 600); }
      }
    }
    pintarFichas();
    var pista = botonPista(ctx); if (pista) ctx.acciones.appendChild(pista);
    ctx.acciones.appendChild(boton(t('b.borrar'), 'pb--ghost', function () {
      if (P.cerrado) return; P.orden.banco = P.orden.banco.concat(P.orden.linea); P.orden.linea = []; pintarFichas(); enfocar(banco);
    }, 'rotate-ccw'));
    var bc = boton(t('b.comprobar'), 'pb--pri pb--main', comprobar, 'check');
    bc.setAttribute('data-accion', 'comprobar');
    ctx.acciones.appendChild(bc);
    setTimeout(function () { enfocar(banco); }, 20);
  }

  /* --- empareja --- */
  function pintarEmpareja(ctx) {
    var e = ctx.e, lengua = idiomaDe(P.nombre);
    var pares = e.pares || [];
    var activos = itemsActivos(P.ej);
    if (!P.emp) {
      var ronda = activos.slice();
      if (P.cola) { /* con pocos fallos, se completa la ronda con otras parejas que no cuentan */
        for (var i = 0; i < pares.length && ronda.length < Math.min(4, pares.length); i++) if (ronda.indexOf(i) < 0) ronda.push(i);
      }
      P.emp = {
        ronda: ronda, cuentan: activos.slice(),
        izq: mezclar(ronda, semillaDe(P.nombre + 'i' + P.ej)), der: mezclar(ronda, semillaDe(P.nombre + 'd' + P.ej + 'x')),
        hechas: [], fallos: {}, sel: null
      };
    }
    var E = P.emp;
    var cols = h('div', { class: 'pr-parejas' });
    var izq = h('div', { class: 'pr-parejas__col', role: 'group', lang: lengua });
    var der = h('div', { class: 'pr-parejas__col pr-parejas__col--der', role: 'group' });
    cols.appendChild(izq); cols.appendChild(der);
    ctx.tarjeta.appendChild(cols);
    var cuenta = h('span', { class: 'pr-contador' });
    ctx.tarjeta.parentNode.querySelector('.pr-fase__cab').appendChild(cuenta);
    /* 20-dic (Arley: «como el libro», sin desplazarse): si las parejas no caben en el marco, van por tandas */
    function tanda() {
      if (!E.tam || E.tam >= E.ronda.length) return null;
      for (var s0 = 0; s0 < E.ronda.length; s0 += E.tam) {
        var ch = E.ronda.slice(s0, s0 + E.tam);
        if (ch.some(function (i) { return E.hechas.indexOf(i) < 0; })) return ch;
      }
      return E.ronda.slice(-E.tam);
    }
    function ajustarTanda() {
      var it = cols.closest('.pr-item');
      if (!it || getComputedStyle(it).containerType !== 'size') return;
      var n = E.ronda.length, k = 1;
      while (it.scrollHeight > it.clientHeight + 1 && Math.ceil(n / (k + 1)) >= 2) { k++; E.tam = Math.ceil(n / k); pintarCols(); }
      if (!E.tam) E.tam = n;
    }
    function pintarCols() {
      cuenta.textContent = E.hechas.length + ' / ' + E.ronda.length;
      izq.innerHTML = ''; der.innerHTML = '';
      var vis = tanda();
      E.izq.forEach(function (i) {
        if (vis && vis.indexOf(i) < 0) return;
        var hecha = E.hechas.indexOf(i) >= 0;
        izq.appendChild(h('button', {
          type: 'button', class: 'pr-par' + (hecha ? ' es-ok' : ''), 'data-i': i, 'aria-pressed': E.sel === i ? 'true' : 'false', disabled: hecha || null,
          onclick: function () { E.sel = E.sel === i ? null : i; pintarCols(); var b = der.querySelector('button:not([disabled])'); if (E.sel != null && b) b.focus({ preventScroll: true }); }
        }, hecha ? icono('check') : null, h('span', { text: pares[i][0] })));
      });
      E.der.forEach(function (i) {
        if (vis && vis.indexOf(i) < 0) return;
        var hecha = E.hechas.indexOf(i) >= 0;
        der.appendChild(h('button', {
          type: 'button', class: 'pr-par pr-par--der' + (hecha ? ' es-ok' : ''), 'data-i': i, disabled: hecha || null,
          onclick: function () { elegirDer(i); }
        }, hecha ? icono('check') : null, h('span', { text: txt(pares[i][1]) })));
      });
    }
    function elegirDer(i) {
      if (E.sel == null) { var b = izq.querySelector('button:not([disabled])'); if (b) b.focus({ preventScroll: true }); return; }
      var izqI = E.sel;
      var cuenta1 = E.cuentan.indexOf(izqI) >= 0;
      if (i === izqI) {
        E.hechas.push(izqI); E.sel = null;
        if (cuenta1) registrar(P.ej, izqI, !E.fallos[izqI], txt(pares[izqI][1]), txt(pares[izqI][1]), true);
        pintarCols();
        if (E.hechas.length === E.ronda.length) {
          listo();
        } else {
          ctx.fb.innerHTML = '';
          var b2 = izq.querySelector('button:not([disabled])'); if (b2) b2.focus({ preventScroll: true });
        }
      } else {
        if (!E.fallos[izqI] && cuenta1) { E.fallos[izqI] = true; registrar(P.ej, izqI, false, txt(pares[i][1]), txt(pares[izqI][1]), false); }
        ctx.it = {};
        mostrarFb(ctx, 'aviso', t('empareja.no', { r: txt(pares[i][1]), l: pares[i][0] }));
        ctx.fb.querySelector('.pr-fb__caja').classList.add('pr-fb--casi');
        var btn = der.querySelector('[data-i="' + i + '"]');
        if (btn) { btn.classList.add('es-mal'); setTimeout(function () { btn.classList.remove('es-mal'); }, 650); }
      }
    }
    function listo() {
      P.cerrado = true;
      ctx.it = {};
      mostrarFb(ctx, 'ok', null);
      var caja = ctx.fb.querySelector('.pr-fb__txt');
      caja.innerHTML = '';
      caja.appendChild(h('p', null, h('strong', { text: t('empareja.listo') })));
      ctx.acciones.innerHTML = '';
      var sig = boton(t('b.siguiente'), 'pb--pri pb--main', siguiente, 'arrow-right', true);
      sig.setAttribute('data-accion', 'siguiente');
      ctx.acciones.appendChild(sig);
      setTimeout(function () { sig.focus({ preventScroll: true }); }, 20);
    }
    pintarCols();
    if (!E.tam) requestAnimationFrame(ajustarTanda);
    if (E.hechas.length && E.hechas.length === E.ronda.length) return listo();
    setTimeout(function () { var b = izq.querySelector('button:not([disabled])'); if (b) b.focus({ preventScroll: true }); }, 20);
  }

  /* =====================================================================
     Ejercicios de pantalla completa (diciembre 2026): sopa de letras,
     crucigrama, video con preguntas y clasificar. Como «empareja», cada uno
     es una sola pantalla con sus ítems dentro; registran cada ítem con registrar().
     ===================================================================== */
  function azar(semilla) {
    var s = semilla % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
  }
  /* letras de la cuadrícula: mayúsculas sin tildes, con Ñ */
  function letras(w) {
    return String(w || '').toUpperCase().replace(/Ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\u0001/g, 'Ñ').replace(/[^A-ZÑ]/g, '');
  }
  /* letras visibles de una palabra resuelta: mayúsculas con tildes */
  function letrasVisibles(w) {
    var out = [];
    String(w || '').toUpperCase().split('').forEach(function (ch) { if (letras(ch)) out.push(ch); });
    return out;
  }
  function mmss(s) { s = Math.max(0, Math.round(+s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  /* la retroalimentación y los botones van en la columna derecha del ejercicio */
  function alLado(ctx, col) { col.appendChild(ctx.fb); col.appendChild(ctx.acciones); ctx.acciones.classList.add('pr-acciones--lado'); }
  function cerrarPantalla(ctx, msg) {
    P.cerrado = true;
    ctx.it = {};
    mostrarFb(ctx, 'ok', null);
    var caja = ctx.fb.querySelector('.pr-fb__txt');
    caja.innerHTML = '';
    caja.appendChild(h('p', null, h('strong', { text: msg })));
    ctx.acciones.innerHTML = '';
    var sig = boton(t('b.siguiente'), 'pb--pri pb--main', siguiente, 'arrow-right', true);
    sig.setAttribute('data-accion', 'siguiente');
    ctx.acciones.appendChild(sig);
    setTimeout(function () { sig.focus({ preventScroll: true }); }, 20);
  }

  /* ---------- sopa de letras ---------- */
  function armarSopa(pals, semilla, diag) {
    var dirs = [[0, 1], [1, 0]]; if (diag) dirs.push([1, 1], [-1, 1]);
    var largo = Math.max.apply(null, pals.map(function (p) { return p.length; }));
    var total = pals.reduce(function (a, p) { return a + p.length; }, 0);
    var n = Math.min(Math.max(largo, Math.ceil(Math.sqrt(total * 1.9)), 8), 14);
    var relleno = 'AAAAEEEEIIIOOOUUSSSRRRNNNLLLTTCCDDMMPPBGVHYFJZQ' + (lenguaMeta() === 'pt' ? '' : 'Ñ');
    var orden = pals.map(function (_, i) { return i; }).sort(function (a, b) { return pals[b].length - pals[a].length; });
    for (var intento = 0; intento < 80; intento++) {
      if (intento && intento % 12 === 0 && n < 15) n++;
      var r = azar(semilla + intento * 7919), m = [], pos = [], ok = true, f, c;
      for (f = 0; f < n; f++) { m.push([]); for (c = 0; c < n; c++) m[f].push(''); }
      for (var o = 0; o < orden.length && ok; o++) {
        var w = pals[orden[o]], puesta = false;
        for (var tr = 0; tr < 400 && !puesta; tr++) {
          var d = dirs[Math.floor(r() * dirs.length)];
          var f0 = Math.floor(r() * n), c0 = Math.floor(r() * n);
          var f1 = f0 + d[0] * (w.length - 1), c1 = c0 + d[1] * (w.length - 1);
          if (f1 < 0 || f1 >= n || c1 < 0 || c1 >= n) continue;
          var cabe = true;
          for (var k = 0; k < w.length && cabe; k++) { var x = m[f0 + d[0] * k][c0 + d[1] * k]; if (x && x !== w[k]) cabe = false; }
          if (!cabe) continue;
          for (k = 0; k < w.length; k++) m[f0 + d[0] * k][c0 + d[1] * k] = w[k];
          pos[orden[o]] = { f: f0, c: c0, df: d[0], dc: d[1], len: w.length };
          puesta = true;
        }
        if (!puesta) ok = false;
      }
      if (!ok) continue;
      for (f = 0; f < n; f++) for (c = 0; c < n; c++) if (!m[f][c]) m[f][c] = relleno[Math.floor(r() * relleno.length)];
      return { n: n, m: m, pos: pos };
    }
    return null;
  }
  function celdasDe(p) { var out = []; for (var k = 0; k < p.len; k++) out.push((p.f + p.df * k) + ',' + (p.c + p.dc * k)); return out; }

  function pintarSopa(ctx) {
    var e = ctx.e, items = e.items || [], lengua = idiomaDe(P.nombre);
    var activos = itemsActivos(P.ej);
    if (!P.sopa) {
      var G = armarSopa(items.map(function (it) { return letras(it.k); }), semillaDe(P.nombre + 's' + P.ej), !!e.diagonal);
      var hechas = [];
      if (P.cola) items.forEach(function (_, i) { if (activos.indexOf(i) < 0) hechas.push(i); });
      P.sopa = { g: G, hechas: hechas, pistas: {}, sel: null, foco: '0,0', cuentan: activos.slice() };
    }
    var S = P.sopa, G2 = S.g;
    if (!G2) { ctx.tarjeta.appendChild(h('p', { text: '—' })); return cerrarPantalla(ctx, t('sopa.listo')); }
    var cuenta = h('span', { class: 'pr-contador' });
    ctx.tarjeta.parentNode.querySelector('.pr-fase__cab').appendChild(cuenta);
    var tablero = h('div', { class: 'pr-sopa__tablero', role: 'grid', 'aria-label': t('sopa.tablero'), style: '--n:' + G2.n });
    var lista = h('ol', { class: 'pr-sopa__lista', role: 'list' });
    ctx.tarjeta.classList.add('pr-item--pantalla');
    var ladoS = h('div', { class: 'pr-sopa__pistas pr-lado' }, h('p', { class: 'pr-mini', text: t('sopa.lista') }), lista);
    ctx.tarjeta.appendChild(h('div', { class: 'pr-sopa' }, tablero, ladoS));
    alLado(ctx, ladoS);
    /* la sopa cabe entera en la ventana: celdas tan grandes como deje el alto (sin bajar) */
    function ajustarSopa() {
      if (!tablero.isConnected) { window.removeEventListener('resize', ajustarSopa); return; }
      tablero.style.removeProperty('--cel'); lista.classList.remove('pr-sopa__lista--2');
      if (window.innerWidth <= 760) return;
      var n = G2.n, gap = parseFloat(getComputedStyle(tablero).rowGap) || 4;
      var arriba = tablero.getBoundingClientRect().top + window.scrollY;
      var abajo = parseFloat(getComputedStyle(ctx.tarjeta).paddingBottom) + 16;
      var porAlto = (window.innerHeight - arriba - abajo - gap * (n - 1)) / n;
      var porAncho = parseFloat(getComputedStyle(tablero.firstChild).gridTemplateColumns) || 72;
      tablero.style.setProperty('--cel', Math.max(26, Math.floor(Math.min(72, porAlto, porAncho))) + 'px');
      if (ladoS.getBoundingClientRect().height > tablero.getBoundingClientRect().height + 8) lista.classList.add('pr-sopa__lista--2');
    }
    window.addEventListener('resize', ajustarSopa);
    function hallada(clave) {
      for (var i = 0; i < S.hechas.length; i++) if (celdasDe(G2.pos[S.hechas[i]]).indexOf(clave) >= 0) return S.hechas[i];
      return -1;
    }
    function pintarTodo() {
      cuenta.textContent = S.hechas.length + ' / ' + items.length;
      tablero.innerHTML = '';
      var pistaCelda = null;
      Object.keys(S.pistas).forEach(function (i) { if (S.hechas.indexOf(+i) < 0) pistaCelda = celdasDe(G2.pos[i])[0]; });
      for (var f = 0; f < G2.n; f++) {
        var fila = h('div', { role: 'row', class: 'pr-sopa__fila' });
        for (var c = 0; c < G2.n; c++) {
          (function (f, c) {
            var clave = f + ',' + c, hi = hallada(clave);
            var b = h('button', {
              type: 'button', role: 'gridcell', class: 'pr-celda' + (hi >= 0 ? ' es-hallada pr-celda--c' + (hi % 6) : '') + (pistaCelda === clave ? ' es-pista' : ''),
              'aria-pressed': S.sel === clave ? 'true' : 'false', tabindex: S.foco === clave ? '0' : '-1', 'data-f': f, 'data-c': c,
              text: G2.m[f][c], onclick: function () { tocar(f, c); }
            });
            b.addEventListener('keydown', function (ev) {
              var mv = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[ev.key];
              if (!mv) return;
              ev.preventDefault();
              var nf = Math.min(G2.n - 1, Math.max(0, f + mv[0])), nc = Math.min(G2.n - 1, Math.max(0, c + mv[1]));
              S.foco = nf + ',' + nc;
              tablero.querySelectorAll('.pr-celda').forEach(function (x) { x.tabIndex = -1; });
              var dest = tablero.querySelector('[data-f="' + nf + '"][data-c="' + nc + '"]'); dest.tabIndex = 0; dest.focus({ preventScroll: true });
            });
            fila.appendChild(b);
          })(f, c);
        }
        tablero.appendChild(fila);
      }
      lista.innerHTML = '';
      items.forEach(function (it, i) {
        var ya = S.hechas.indexOf(i) >= 0;
        lista.appendChild(h('li', { class: ya ? 'es-hallada pr-celda--c' + (i % 6) : '' },
          ya ? icono('check') : h('span', { class: 'pr-sopa__n', text: String(letras(it.k).length) }),
          h('span', { class: 'pr-sopa__pista' }, ya && /___/.test(txt(it.g)) ? txt(it.g).split('___').reduce(function (acc, parte, k) {
            if (k) acc.push(h('strong', { lang: lengua, text: it.k })); acc.push(parte); return acc; }, [])
            : [txt(it.g) || '', ya ? h('strong', { lang: lengua, text: ' · ' + it.k }) : null])));
      });
    }
    function enfocar(f, c) { var b = tablero.querySelector('[data-f="' + f + '"][data-c="' + c + '"]'); if (b) b.focus({ preventScroll: true }); }
    /* arrastrar (Arley 20-dic-2026: «quedaría mejor arrastrar el dedo o el mouse por la palabra»): se marca en línea
       recta (horizontal, vertical o diagonal) desde la primera letra; al soltar se comprueba. Tocar dos letras sigue sirviendo. */
    var arr = null, sinClic = false;
    function celdaEn(x, y) {
      var el = D.elementFromPoint(x, y); el = el && el.closest ? el.closest('.pr-celda') : null;
      return el && tablero.contains(el) ? [+el.getAttribute('data-f'), +el.getAttribute('data-c')] : null;
    }
    function linea(a, b) {
      var df = b[0] - a[0], dc = b[1] - a[1], n = Math.max(Math.abs(df), Math.abs(dc));
      if (!n) return [a];
      var sf = Math.sign(df), sc = Math.sign(dc);
      /* se ajusta a la dirección recta más cercana */
      if (Math.abs(df) * 2 < Math.abs(dc)) sf = 0; else if (Math.abs(dc) * 2 < Math.abs(df)) sc = 0;
      if (!e.diagonal && sf && sc) { if (Math.abs(df) >= Math.abs(dc)) sc = 0; else sf = 0; }
      var out = [];
      for (var k = 0; k <= n; k++) { var f = a[0] + sf * k, c = a[1] + sc * k; if (f < 0 || c < 0 || f >= G2.n || c >= G2.n) break; out.push([f, c]); }
      return out;
    }
    function marcarArr() {
      tablero.querySelectorAll('.pr-celda.es-arrastre').forEach(function (x) { x.classList.remove('es-arrastre'); });
      if (!arr) return;
      arr.camino.forEach(function (q) { var b = tablero.querySelector('[data-f="' + q[0] + '"][data-c="' + q[1] + '"]'); if (b) b.classList.add('es-arrastre'); });
    }
    tablero.addEventListener('pointerdown', function (ev) {
      sinClic = false;
      if (P.cerrado || ev.button > 0) return;
      var q = celdaEn(ev.clientX, ev.clientY); if (!q) return;
      arr = { ini: q, camino: [q], id: ev.pointerId };
      if (ev.pointerType !== 'mouse') ev.preventDefault();
      try { tablero.setPointerCapture(ev.pointerId); } catch (_) { /* el navegador no lo admite: no es imprescindible */ }
      marcarArr();
    });
    tablero.addEventListener('pointermove', function (ev) {
      if (!arr || ev.pointerId !== arr.id) return;
      var q = celdaEn(ev.clientX, ev.clientY); if (!q) return;
      arr.camino = linea(arr.ini, q); marcarArr();
    });
    function soltar(ev) {
      if (!arr || ev.pointerId !== arr.id) return;
      var cam = arr.camino, ini = arr.ini; arr = null; marcarArr();
      if (cam.length < 2) {
        /* toque sin arrastrar: cuenta como tocar esa letra (el clic que llegue después se ignora) */
        sinClic = true; tocar(ini[0], ini[1]);
        return;
      }
      sinClic = true;
      var fin = cam[cam.length - 1];
      S.sel = ini[0] + ',' + ini[1];
      tocar(fin[0], fin[1]);
    }
    tablero.addEventListener('pointerup', soltar);
    tablero.addEventListener('pointercancel', function () { arr = null; marcarArr(); });
    tablero.addEventListener('click', function (ev) { if (sinClic) { ev.stopPropagation(); ev.preventDefault(); sinClic = false; } }, true);
    function tocar(f, c) {
      if (P.cerrado) return;
      var clave = f + ',' + c;
      S.foco = clave;
      if (S.sel == null) { S.sel = clave; pintarTodo(); enfocar(f, c); ctx.fb.innerHTML = ''; return; }
      if (S.sel === clave) { S.sel = null; pintarTodo(); enfocar(f, c); ctx.fb.innerHTML = ''; return; }
      var a = S.sel.split(',').map(Number);
      S.sel = null;
      var encontrada = -1;
      items.forEach(function (_, i) {
        if (encontrada >= 0 || S.hechas.indexOf(i) >= 0) return;
        var p = G2.pos[i], fin = [p.f + p.df * (p.len - 1), p.c + p.dc * (p.len - 1)];
        if ((p.f === a[0] && p.c === a[1] && fin[0] === f && fin[1] === c) || (fin[0] === a[0] && fin[1] === a[1] && p.f === f && p.c === c)) encontrada = i;
      });
      if (encontrada < 0) {
        pintarTodo(); enfocar(f, c);
        mostrarFb(ctx, 'aviso', t('sopa.no'));
        ctx.fb.querySelector('.pr-fb__caja').classList.add('pr-fb--casi');
        return;
      }
      S.hechas.push(encontrada);
      if (S.cuentan.indexOf(encontrada) >= 0) registrar(P.ej, encontrada, !S.pistas[encontrada], items[encontrada].k, items[encontrada].k, true);
      pintarTodo(); enfocar(f, c);
      if (S.hechas.length === items.length) return listo();
      ctx.fb.innerHTML = '';
      anunciar(items[encontrada].k);
    }
    function pista() {
      var i = -1;
      items.forEach(function (_, j) { if (i < 0 && S.hechas.indexOf(j) < 0 && !S.pistas[j]) i = j; });
      if (i < 0) return;
      S.pistas[i] = true;
      if (S.cuentan.indexOf(i) >= 0) registrar(P.ej, i, false, t('sopa.con_pista'), items[i].k, false);
      pintarTodo();
      ctx.it = { h: t('sopa.pista', { c: txt(items[i].g) }) };
      mostrarFb(ctx, 'pista', null);
    }
    function listo() { ctx.acciones.innerHTML = ''; cerrarPantalla(ctx, t('sopa.listo')); }
    pintarTodo();
    if (S.hechas.length === items.length) return listo();
    var pb = boton(t('b.pista'), 'pb--ghost', pista, 'lightbulb'); pb.classList.add('pr-pista-btn');
    ctx.acciones.appendChild(pb);
    ajustarSopa(); requestAnimationFrame(ajustarSopa);
    setTimeout(function () { var p = S.foco.split(','); enfocar(+p[0], +p[1]); }, 20);
  }

  /* ---------- crucigrama ---------- */
  function armarCruci(pals, semilla) {
    var mejor = null;
    for (var intento = 0; intento < 60; intento++) {
      var r = azar(semilla + intento * 104729);
      var orden = pals.map(function (_, i) { return i; }).sort(function (a, b) { return pals[b].length - pals[a].length || (r() - .5); });
      if (intento) { for (var s = 1; s < orden.length; s++) if (r() < .35) { var j = 1 + Math.floor(r() * (orden.length - 1)); var x = orden[s]; orden[s] = orden[j]; orden[j] = x; } }
      var m = {}, pos = [], puestas = 0;
      var get = function (f, c) { return m[f + ',' + c] || ''; };
      var poner = function (i, f, c, df, dc) {
        var w = pals[i]; for (var k = 0; k < w.length; k++) m[(f + df * k) + ',' + (c + dc * k)] = w[k];
        pos[i] = { f: f, c: c, df: df, dc: dc, len: w.length }; puestas++;
      };
      poner(orden[0], 0, 0, 0, 1);
      var avance = true;
      while (avance) {
        avance = false;
        for (var o = 1; o < orden.length; o++) {
          var i = orden[o]; if (pos[i]) continue;
          var w = pals[i], cand = null;
          Object.keys(m).forEach(function (clave) {
            var fc = clave.split(',').map(Number), letra = m[clave];
            for (var jj = 0; jj < w.length; jj++) {
              if (w[jj] !== letra) continue;
              [[0, 1], [1, 0]].forEach(function (d) {
                var f0 = fc[0] - d[0] * jj, c0 = fc[1] - d[1] * jj;
                if (get(f0 - d[0], c0 - d[1]) || get(f0 + d[0] * w.length, c0 + d[1] * w.length)) return;
                var cruces = 0;
                for (var k = 0; k < w.length; k++) {
                  var ff = f0 + d[0] * k, cc = c0 + d[1] * k, ya = get(ff, cc);
                  if (ya) { if (ya !== w[k]) return; cruces++; continue; }
                  if (get(ff + d[1], cc + d[0]) || get(ff - d[1], cc - d[0])) return;
                }
                if (!cruces || cruces === w.length) return;
                var nota = cruces * 10 + r();
                if (!cand || nota > cand.nota) cand = { nota: nota, f: f0, c: c0, df: d[0], dc: d[1] };
              });
            }
          });
          if (cand) { poner(i, cand.f, cand.c, cand.df, cand.dc); avance = true; }
        }
      }
      var fmin = 1e9, fmax = -1e9, cmin = 1e9, cmax = -1e9;
      Object.keys(m).forEach(function (clave) { var fc = clave.split(',').map(Number); fmin = Math.min(fmin, fc[0]); fmax = Math.max(fmax, fc[0]); cmin = Math.min(cmin, fc[1]); cmax = Math.max(cmax, fc[1]); });
      var filas = fmax - fmin + 1, cols = cmax - cmin + 1;
      var nota2 = puestas * 1000 - Math.max(filas, cols) * 10 - filas * cols / 10;
      if (!mejor || nota2 > mejor.nota) mejor = { nota: nota2, puestas: puestas, fmin: fmin, cmin: cmin, filas: filas, cols: cols, pos: pos };
      if (puestas === pals.length && Math.max(filas, cols) <= 13 && intento > 8) break;
    }
    var P2 = mejor.pos.map(function (p) { return p ? { f: p.f - mejor.fmin, c: p.c - mejor.cmin, df: p.df, dc: p.dc, len: p.len } : null; });
    var inicios = [];
    P2.forEach(function (p) { if (p && inicios.indexOf(p.f * 100 + p.c) < 0) inicios.push(p.f * 100 + p.c); });
    inicios.sort(function (a, b) { return a - b; });
    P2.forEach(function (p) { if (p) p.num = inicios.indexOf(p.f * 100 + p.c) + 1; });
    return { filas: mejor.filas, cols: mejor.cols, pos: P2 };
  }

  function pintarCrucigrama(ctx) {
    var e = ctx.e, items = e.items || [], lengua = idiomaDe(P.nombre);
    var activos = itemsActivos(P.ej);
    if (!P.cru) {
      var G = armarCruci(items.map(function (it) { return letras(it.k); }), semillaDe(P.nombre + 'c' + P.ej));
      var est = items.map(function (_, i) { return { hecho: !G.pos[i] || (!!P.cola && activos.indexOf(i) < 0), ok: (P.cola && activos.indexOf(i) < 0) ? true : null, intento: 0, pista: false }; });
      var orden = items.map(function (_, i) { return i; }).filter(function (i) { return G.pos[i]; })
        .sort(function (a, b) { var A = G.pos[a], B = G.pos[b]; return (A.dc ? 0 : 1) - (B.dc ? 0 : 1) || A.num - B.num; });
      P.cru = { g: G, est: est, orden: orden, act: null, cuentan: activos.slice() };
      P.cru.act = siguientePendiente(-1);
    }
    var C = P.cru, G2 = C.g;
    function siguientePendiente(desde) {
      var X = P.cru, o = X.orden;
      var k = o.indexOf(desde);
      for (var s = 1; s <= o.length; s++) { var i = o[(k + s + o.length) % o.length]; if (!X.est[i].hecho) return i; }
      return null;
    }
    var cuenta = h('span', { class: 'pr-contador' });
    ctx.tarjeta.parentNode.querySelector('.pr-fase__cab').appendChild(cuenta);
    ctx.tarjeta.classList.add('pr-item--pantalla');
    var tablero = h('div', { class: 'pr-cru__tablero', style: '--f:' + G2.filas + ';--c:' + G2.cols, 'aria-hidden': 'true' });
    var activa = h('div', { class: 'pr-cru__activa' });
    var lista = h('div', { class: 'pr-cru__lista' });
    var ladoC = h('div', { class: 'pr-cru__lado pr-lado' }, activa);
    var cruBox = h('div', { class: 'pr-cru' }, tablero, ladoC);
    ctx.tarjeta.appendChild(cruBox);
    alLado(ctx, ladoC);
    ladoC.appendChild(lista);
    var input = null, celEl = {};
    /* Celular y tablet (1-ene-2027, Arley: «se vuelve pequeño cuando voy a escribir, después se vuelve grande»): el
       teclado del aparato achicaba la pantalla y con ella las casillas. Como en las aplicaciones de crucigramas, el
       ejercicio ocupa la pantalla entera y trae su propio teclado: la cuadrícula nunca cambia de tamaño. La palabra
       activa va entre ‹ › encima de las teclas; tocar otra vez la misma casilla cambia de dirección. */
    var toque = !!(W.matchMedia && W.matchMedia('(pointer: coarse)').matches), zona = null, teclado = null, voz = null, ocupado = false;
    if (toque) {
      if (!C.esc) C.esc = {};
      cruBox.classList.add('pr-cru--toque');
      zona = h('div', { class: 'pr-cru__zona' }); cruBox.insertBefore(zona, tablero); zona.appendChild(h('div', { class: 'pr-cru__vista' }, tablero)); zona.appendChild(ctx.fb);
      teclado = armarTeclado();
      voz = h('p', { class: 'visually-hidden', role: 'status' });
      ladoC.removeChild(lista);
      ladoC.appendChild(h('div', { class: 'pr-cru__pie' }, teclado, ctx.acciones)); ladoC.appendChild(voz);
      var teclaFisica = function (ev) {
        if (!cruBox.isConnected) { D.removeEventListener('keydown', teclaFisica); return; }
        if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
        if (ev.key === 'Backspace') { ev.preventDefault(); borrarLetra(); }
        else if (ev.key && ev.key.length === 1 && letras(ev.key)) { ev.preventDefault(); ponerLetra(letras(ev.key)); }
      };
      D.addEventListener('keydown', teclaFisica);
    }
    function enfocar() { if (input && !toque) input.focus({ preventScroll: true }); }
    function armarTeclado() {
      var filas = ['QWERTYUIOP', 'ASDFGHJKL' + (lengua === 'es' ? 'Ñ' : ''), 'ZXCVBNM'], ultima = 0, tecla = null;
      var caja = h('div', { class: 'pr-tec', role: 'group', 'aria-label': t('cru.teclado') }, filas.map(function (f, n) {
        var fila = h('div', { class: 'pr-tec__fila' }, f.split('').map(function (l) { return h('button', { type: 'button', class: 'pr-tec__t', 'data-l': l, text: l }); }));
        if (n === 2) {
          fila.insertBefore(h('button', { type: 'button', class: 'pr-tec__t pr-tec__t--ancha pr-tec__pista', 'data-l': '?' }, icono('lightbulb', 18), h('span', { text: t('b.pista') })), fila.firstChild);
          fila.appendChild(h('button', { type: 'button', class: 'pr-tec__t pr-tec__t--ancha', 'data-l': '<', 'aria-label': t('cru.borrar') }, icono('delete', 22)));
        }
        return fila;
      }));
      function pulsar(b) { var l = b.getAttribute('data-l'); if (l === '?') pedirPista(); else if (l === '<') borrarLetra(); else ponerLetra(l); }
      /* responde al bajar el dedo (se puede escribir rápido con los dos pulgares); el clic queda para lectores de pantalla */
      caja.addEventListener('pointerdown', function (ev) {
        var b = ev.target.closest('button'); if (!b || b.disabled) return;
        ultima = Date.now(); tecla = b; pulsar(b);
      });
      caja.addEventListener('click', function (ev) {
        var b = ev.target.closest('button'); if (!b || b.disabled || (b === tecla && Date.now() - ultima < 900)) return;
        pulsar(b);
      });
      return caja;
    }
    function fija(k) { var b = celEl[k] && celEl[k].querySelector('b'); return !b || !!b.getAttribute('data-l'); }
    function vacias() { return celdasDe(G2.pos[C.act]).filter(function (k) { return !fija(k) && !C.esc[k]; }); }
    function pintarLetras() {
      var cs = C.act != null ? celdasDe(G2.pos[C.act]) : [], libres = cs.filter(function (k) { return !fija(k); });
      if (libres.indexOf(C.cur) < 0) C.cur = cs.length ? vacias()[0] || libres[libres.length - 1] || null : null;
      Object.keys(celEl).forEach(function (k) {
        celEl[k].classList.toggle('es-cursor', k === C.cur);
        if (fija(k)) return;
        var b = celEl[k].querySelector('b'); b.textContent = C.esc[k] || ''; b.classList.toggle('es-escrita', !!C.esc[k]);
      });
    }
    /* en pantallas muy pequeñas la casilla no baja de un tamaño legible: la cuadrícula se corre sola hasta la palabra activa */
    function verPalabra() {
      var v = tablero.parentNode, cs = C.act != null ? celdasDe(G2.pos[C.act]) : [];
      if (!cs.length || (v.scrollHeight <= v.clientHeight + 1 && v.scrollWidth <= v.clientWidth + 1)) return;
      var a = celEl[cs[0]].getBoundingClientRect(), b = celEl[cs[cs.length - 1]].getBoundingClientRect(), z = v.getBoundingClientRect();
      if (a.top < z.top || b.bottom > z.bottom) v.scrollTop += (a.top + b.bottom) / 2 - (z.top + z.bottom) / 2;
      if (a.left < z.left || b.right > z.right) v.scrollLeft += (a.left + b.right) / 2 - (z.left + z.right) / 2;
    }
    function decir() {
      if (C.act == null) { voz.textContent = ''; return; }
      var p = G2.pos[C.act];
      voz.textContent = p.num + ' ' + t(p.dc ? 'cru.h1' : 'cru.v1') + ', ' + t('sopa.letras', { n: p.len }) + '. ' + txt(items[C.act].c);
    }
    function ponerLetra(l) {
      if (ocupado || P.cerrado || C.act == null || !C.cur) return;
      ctx.fb.innerHTML = '';
      C.esc[C.cur] = l;
      var cs = celdasDe(G2.pos[C.act]), v = vacias(), i = cs.indexOf(C.cur);
      C.cur = v.filter(function (k) { return cs.indexOf(k) > i; })[0] || v[0] || C.cur;
      pintarLetras();
      if (!v.length) revisarLlena();
    }
    function borrarLetra() {
      if (ocupado || P.cerrado || C.act == null || !C.cur) return;
      ctx.fb.innerHTML = '';
      if (!C.esc[C.cur]) {
        var antes = celdasDe(G2.pos[C.act]).filter(function (k) { return !fija(k); });
        C.cur = antes[Math.max(0, antes.indexOf(C.cur) - 1)];
      }
      delete C.esc[C.cur]; pintarLetras();
    }
    /* la palabra llena se comprueba sola, con las letras que ya estaban por los cruces */
    function revisarLlena() {
      if (C.act == null || vacias().length) return;
      ocupado = true;
      var i = C.act;
      setTimeout(function () {
        ocupado = false;
        if (!cruBox.isConnected || C.act !== i || P.cerrado) return;
        input.value = celdasDe(G2.pos[i]).map(function (k) { return celEl[k].querySelector('b').textContent; }).join('').toLowerCase();
        comprobar();
      }, 180);
    }
    function irA(i, celda) {
      if (ocupado || i == null || P.cerrado) return;
      C.act = i; C.cur = celda || null; ctx.fb.innerHTML = ''; pintarTodo(); decir();
    }
    function vecina(paso) {
      var pend = C.orden.filter(function (i) { return !C.est[i].hecho; });
      return pend[(pend.indexOf(C.act) + paso + pend.length) % pend.length];
    }
    /* el aviso flota sobre la cuadrícula, del lado contrario a la palabra que se escribe; la tecla siguiente lo quita */
    function ladoDelAviso() {
      var p = C.act != null ? G2.pos[C.act] : null;
      zona.classList.toggle('es-aviso-arriba', !!p && p.f + p.df * (p.len - 1) / 2 >= (G2.filas - 1) / 2);
    }
    function celdas() {
      var m = {};
      items.forEach(function (it, i) {
        var p = G2.pos[i]; if (!p) return;
        var vis = letrasVisibles(it.k), st = C.est[i];
        for (var k = 0; k < p.len; k++) {
          var clave = (p.f + p.df * k) + ',' + (p.c + p.dc * k);
          var x = m[clave] || (m[clave] = { letra: '', palabras: [], num: null, estado: '' });
          x.palabras.push(i);
          if (st.hecho && st.ok != null) { x.letra = vis[k] || ''; x.estado = x.estado === 'ok' || st.ok ? 'ok' : 'sol'; }
          else if (st.pista && k === 0 && !x.letra) { x.letra = vis[0]; x.estado = x.estado || 'pista'; }
          if (k === 0) x.num = p.num;
        }
      });
      return m;
    }
    function pintarTodo() {
      var hechas = C.orden.filter(function (i) { return C.est[i].hecho; }).length;
      cuenta.textContent = hechas + ' / ' + C.orden.length;
      var m = celdas(), act = C.act;
      var deAct = act != null ? celdasDe(G2.pos[act]) : [];
      tablero.innerHTML = ''; celEl = {};
      for (var f = 0; f < G2.filas; f++) for (var c = 0; c < G2.cols; c++) {
        var clave = f + ',' + c, x = m[clave];
        if (!x) { tablero.appendChild(h('span', { class: 'pr-cru__vacia' })); continue; }
        (function (x) {
          tablero.appendChild(celEl[clave] = h('span', {
            class: 'pr-cru__celda' + (deAct.indexOf(clave) >= 0 ? ' es-activa' : '') + (x.estado ? ' es-' + x.estado : ''),
            'data-k': clave,
            onclick: function () {
              var pend = x.palabras.filter(function (i) { return !C.est[i].hecho; });
              if (!pend.length || P.cerrado) return;
              if (toque) {
                var k0 = this.getAttribute('data-k'), otra = pend.filter(function (i) { return i !== C.act; })[0];
                return irA(pend.indexOf(C.act) < 0 || (C.cur === k0 && otra != null) ? otra : C.act, k0);
              }
              C.act = pend.indexOf(C.act) >= 0 && pend.length > 1 ? pend[(pend.indexOf(C.act) + 1) % pend.length] : pend[0];
              ctx.fb.innerHTML = '';
              pintarTodo(); enfocar();
            }
          }, x.num ? h('small', { text: String(x.num) }) : null, h('b', { text: x.letra, 'data-l': x.letra || '' })));
        })(x);
      }
      /* 20-dic-2026 (Arley: «letra grande en unas partes y pequeña en otras»; modelo: crucigramas de periódico):
         las pistas se ven todas, con el mismo tamaño de letra, en «Horizontales» y «Verticales». */
      if (toque) { pintarActivaToque(); pintarLetras(); ladoDelAviso(); verPalabra(); return; }
      lista.innerHTML = '';
      if (C.act != null) lista.appendChild(h('p', { class: 'pr-cru__ayuda', text: t('cru.ayuda') }));
      [['h', 1], ['v', 0]].forEach(function (par) {
        var grupo = C.orden.filter(function (i) { return (G2.pos[i].dc === 1) === (par[1] === 1); });
        if (!grupo.length) return;
        lista.appendChild(h('div', { class: 'pr-cru__grupo' }, h('p', { class: 'pr-cru__titulo', text: t('cru.' + par[0]) }),
          h('ol', { class: 'pr-cru__pistas', role: 'list' }, grupo.map(function (i) {
            var st = C.est[i];
            return h('li', null, h('button', {
              type: 'button', class: 'pr-cru__pista' + (i === C.act ? ' es-activa' : '') + (st.hecho ? (st.ok ? ' es-ok' : ' es-sol') : ''),
              disabled: st.hecho || P.cerrado || null, 'aria-current': i === C.act ? 'true' : null,
              onclick: function () { C.act = i; ctx.fb.innerHTML = ''; pintarTodo(); enfocar(); }
            }, h('span', { class: 'pr-cru__num', text: String(G2.pos[i].num) }),
              h('span', { class: 'pr-cru__ptxt' }, st.hecho ? h('strong', { lang: lengua, text: items[i].k + ' · ' }) : null, txt(items[i].c))));
          }))));
      });
      pintarActiva();
      var lado = lista.closest('.pr-cru__lado');
      if (lado) {
        /* las dos columnas crecen a la vez: se reparten alternando Horizontales y Verticales */
        var cols2 = [].slice.call(lista.querySelectorAll('.pr-cru__pistas')).map(function (ol) { return [].slice.call(ol.children); });
        var gr = [], mx = Math.max.apply(null, cols2.map(function (c) { return c.length; }).concat(0));
        for (var r0 = 0; r0 < mx; r0++) cols2.forEach(function (c) { if (c[r0]) gr.push([c[r0]]); });
        paginar(lado, gr, null, lista.querySelector('.es-activa'));
      }
    }
    function pintarActivaToque() {
      var fin = C.act == null;
      cruBox.classList.toggle('es-fin', fin);
      if (!activa.firstChild) {
        /* todas las pistas ocupan el mismo sitio y solo se ve la activa: la franja mide lo que la más larga y no salta */
        activa.appendChild(h('button', { type: 'button', class: 'pr-cru__ir', 'aria-label': t('cru.ant'), onclick: function () { irA(vecina(-1)); } }, icono('chevron-left', 24)));
        activa.appendChild(h('div', { class: 'pr-cru__defs' }, C.orden.map(function (i) {
          var p = G2.pos[i];
          return h('div', { class: 'pr-cru__una', 'data-i': i },
            h('p', { class: 'pr-cru__rotulo', text: p.num + ' ' + t(p.dc ? 'cru.h1' : 'cru.v1') + ' · ' + t('sopa.letras', { n: p.len }) }),
            h('p', { class: 'pr-cru__def', text: txt(items[i].c) }));
        })));
        activa.appendChild(h('button', { type: 'button', class: 'pr-cru__ir', 'aria-label': t('cru.sig'), onclick: function () { irA(vecina(1)); } }, icono('chevron-right', 24)));
        input = h('input', { type: 'hidden' });
      }
      [].forEach.call(activa.querySelectorAll('.pr-cru__una'), function (d) { d.classList.toggle('es-activa', +d.getAttribute('data-i') === C.act); });
      teclado.querySelector('.pr-tec__pista').disabled = fin || C.est[C.act].pista || !!C.est[C.act].intento;
    }
    function pedirPista() {
      if (ocupado || P.cerrado || C.act == null) return;
      var st = C.est[C.act]; st.pista = true;
      var itA = items[C.act], pA = G2.pos[C.act];
      pintarTodo();
      ctx.it = itA;
      mostrarFb(ctx, 'pista', null);
      if (!txt(itA.h)) { var tx = ctx.fb.querySelector('.pr-fb__txt'); tx.innerHTML = ''; tx.appendChild(h('p', { text: t('cru.pista_auto', { l: letrasVisibles(itA.k)[0], n: pA.len }) })); }
      if (toque) revisarLlena(); else enfocar();
    }
    function pintarActiva() {
      activa.innerHTML = '';
      ctx.acciones.innerHTML = '';
      if (input && input.parentNode) input.parentNode.removeChild(input);
      input = null;
      if (C.act == null) return;
      var it = items[C.act], p = G2.pos[C.act];
      activa.appendChild(h('p', { class: 'pr-cru__rotulo' }, h('span', { class: 'pr-cru__num', text: String(p.num) }), ' ' + t(p.dc ? 'cru.h1' : 'cru.v1') + ' · ' + t('sopa.letras', { n: p.len })));
      activa.appendChild(h('p', { class: 'pr-cru__def', text: txt(it.c) }));
      /* dic. 2026 (Arley: «la letra del espacio de escritura se ve grande»): campo del tamaño de la palabra,
         y lo que se escribe aparece letra por letra en las casillas del crucigrama */
      /* se escribe directo en las casillas: el campo está escondido sobre el tablero (abre el teclado en el celular) */
      input = h('input', { type: 'text', class: 'pr-cru__oculto', lang: lengua, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off',
        spellcheck: 'false', 'aria-label': t('tu_respuesta') + ' · ' + p.num + ' ' + t(p.dc ? 'cru.h' : 'cru.v'), maxlength: p.len + 2, enterkeyhint: 'done',
        style: '--n:' + p.len });
      input.addEventListener('input', function () {
        escribirEnCeldas(p, input.value);
        if (repartir(p, input.value).llena) setTimeout(function () {
          if (!input || !input.value || C.act == null || G2.pos[C.act] !== p) return;
          var x = repartir(p, input.value); if (!x.llena) return;
          /* escrita entera, se deja tal cual (con sus tildes); si se saltaron las letras ya puestas, se completa */
          if (letras(input.value).length !== p.len) input.value = x.letras.join('').toLowerCase();
          comprobar();
        }, 180);
      });
      input.addEventListener('focus', function () { tablero.classList.add('es-foco'); escribirEnCeldas(p, input.value); });
      input.addEventListener('blur', function () { tablero.classList.remove('es-foco'); });
      input.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); comprobar(); } });
      cruBox.appendChild(input);
      if (W.matchMedia && W.matchMedia('(pointer: fine)').matches) setTimeout(function () { if (input) input.focus({ preventScroll: true }); }, 30);
      var pb = boton(t('b.pista'), 'pb--ghost', pedirPista, 'lightbulb');
      pb.classList.add('pr-pista-btn');
      if (C.est[C.act].pista || C.est[C.act].intento) pb.hidden = true;
      ctx.acciones.appendChild(pb);
      /* como en los crucigramas de periódico: al llenar la palabra se comprueba sola (solo cambia el color) */
    }
    /* lo escrito, casilla por casilla. Las letras ya puestas (pista o cruce) se pueden escribir o saltar, como indica el
       cursor: antes, tras una pista, escribir solo lo que faltaba nunca completaba la palabra (1-ene-2027) */
    function repartir(p, v) {
      var puestas = celdasDe(p).map(function (k) { return fija(k) ? letras(celEl[k].querySelector('b').getAttribute('data-l')) : ''; });
      var ls = letras(v).split(''), libres = puestas.filter(function (x) { return !x; }).length, q = 0;
      function saltando() { var n = 0; return puestas.map(function (x) { return x || ls[n++] || ''; }); }
      if (ls.length === libres && saltando().join('') === letras(items[C.act].k)) return { letras: saltando(), llena: true };
      var out = puestas.map(function (x) { if (!x) return ls[q++] || ''; if (ls[q] === x) q++; return x; });
      return { letras: out, llena: out.every(Boolean) };
    }
    function escribirEnCeldas(p, v) {
      var ls = repartir(p, v).letras;
      celdasDe(p).forEach(function (k, j) {
        var el = celEl[k], b = el && el.querySelector('b'); if (!b) return;
        var fija = b.getAttribute('data-l');
        if (fija) return;
        b.textContent = ls[j] || ''; b.classList.toggle('es-escrita', !!ls[j]);
      });
      /* la casilla que sigue lleva el cursor, como en un crucigrama de periódico */
      var claves = celdasDe(p), sig = null;
      for (var q = 0; q < claves.length; q++) { var bb = celEl[claves[q]] && celEl[claves[q]].querySelector('b'); if (bb && !bb.textContent) { sig = claves[q]; break; } }
      Object.keys(celEl).forEach(function (k) { celEl[k].classList.toggle('es-cursor', k === sig); });
    }
    function comprobar() {
      if (P.cerrado || C.act == null || !input) return;
      var i = C.act, it = items[i], st = C.est[i], cuenta1 = C.cuentan.indexOf(i) >= 0;
      var res = comparar(input.value, [it.k]);
      ctx.it = it;
      if (res.vacio) { mostrarFb(ctx, 'aviso', t('vacio.escribe')); input.focus(); return; }
      var resp = input.value.trim();
      /* este teclado no tiene tildes: no se corrige la que no se pudo escribir */
      if (toque && res.ok) { res.tilde = []; resp = it.k; }
      if (res.ok) {
        st.hecho = true; st.ok = true;
        if (cuenta1) registrar(P.ej, i, st.intento === 0 && !st.pista, resp, it.k, true);
        avanzar(); ctx.it = it; mostrarFb(ctx, 'ok', res); finSiHace();
        return;
      }
      if (st.intento === 0) {
        st.intento = 1; st.pista = true;
        if (cuenta1) registrar(P.ej, i, false, resp, it.k, false);
        pintarTodo();
        ctx.it = it;
        mostrarFb(ctx, 'casi', null);
        if (!txt(it.h)) ctx.fb.querySelector('.pr-fb__txt').appendChild(h('p', { text: t('cru.pista_auto', { l: letrasVisibles(it.k)[0], n: G2.pos[i].len }) }));
        /* las casillas de la palabra se ponen rojas un momento y se vacían para volver a intentar */
        celdasDe(G2.pos[i]).forEach(function (k) { if (celEl[k]) celEl[k].classList.add('es-malrojo'); });
        setTimeout(function () { Object.keys(celEl).forEach(function (k) { celEl[k].classList.remove('es-malrojo'); }); }, 900);
        input.value = '';
        if (toque) {
          ocupado = true;
          setTimeout(function () {
            ocupado = false;
            celdasDe(G2.pos[i]).forEach(function (k) { if (!fija(k)) delete C.esc[k]; });
            if (cruBox.isConnected) { C.cur = null; pintarLetras(); }
          }, 900);
          return;
        }
        enfocar(); escribirEnCeldas(G2.pos[i], '');
        return;
      }
      st.hecho = true; st.ok = false;
      if (cuenta1) registrar(P.ej, i, false, resp, it.k, true);
      avanzar(); ctx.it = it; mostrarFb(ctx, 'mal', { correcta: it.k }); finSiHace();
    }
    function finSiHace() {
      if (C.act != null) return;
      var sig = boton(t('b.siguiente'), 'pb--pri pb--main', siguiente, 'arrow-right', true);
      sig.setAttribute('data-accion', 'siguiente');
      ctx.acciones.innerHTML = ''; ctx.acciones.appendChild(sig);
      var tx = ctx.fb.querySelector('.pr-fb__txt'); if (tx) tx.appendChild(h('p', null, h('strong', { text: t('cru.listo') })));
      setTimeout(function () { sig.focus({ preventScroll: true }); }, 20);
    }
    function avanzar() {
      C.act = siguientePendiente(C.act);
      pintarTodo();
      if (C.act == null) { P.cerrado = true; pintarTodo(); return; }
      if (toque) { decir(); revisarLlena(); return; }
      setTimeout(enfocar, 20);
    }
    pintarTodo();
    if (C.act == null) return cerrarPantalla(ctx, t('cru.listo'));
    setTimeout(enfocar, 20);
  }

  /* ---------- video con preguntas ---------- */
  function urlVideo(v, desde, auto) {
    var q = 'rel=0&modestbranding=1&playsinline=1&hl=es&start=' + Math.max(0, Math.floor(desde != null ? desde : (+v.inicio || 0)));
    if (+v.fin) q += '&end=' + Math.floor(+v.fin);
    if (auto) q += '&autoplay=1';
    return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?' + q;
  }
  /* ---------- oir (Arley, 1-ene-2027): grabaciones de personas reales, nunca voces sintéticas ----------
     e.audio = { src, dur, quien, lugar, de: 'página del clip', dice: 'transcripción de lo que se oye' }. Comparte las preguntas con «video».
     La licencia CC BY 4.0 pide autor, fuente, licencia y cambios a la vista: van en el pie. */
  function reproductor(a, V, lengua) {
    var au = new W.Audio(), lento = false;
    SONANDO = au;
    au.preload = 'metadata'; au.src = a.src;
    try { au.preservesPitch = true; au.webkitPreservesPitch = true; } catch (er) { /* navegadores viejos */ }
    var bt = h('button', { type: 'button', class: 'pr-oir__play', onclick: function () { if (au.paused) sonar(); else au.pause(); } });
    var ya = h('span', { text: mmss(V.t || 0) });
    var barra = h('input', { type: 'range', class: 'pr-oir__barra', min: 0, max: a.dur, step: 0.1, value: V.t || 0, 'aria-label': t('oir.posicion') });
    var vel = h('button', { type: 'button', class: 'pr-oir__vel', 'aria-pressed': 'false', text: t('oir.lento'),
      onclick: function () { lento = !lento; au.playbackRate = lento ? 0.8 : 1; vel.setAttribute('aria-pressed', String(lento)); } });
    var aviso = h('p', { class: 'pr-oir__aviso', role: 'status' });
    var dice = h('div', { class: 'pr-oir__dice' }, h('h2', { class: 'pr-h3', text: t('oir.dice') }), h('p', { lang: lengua, text: a.dice }));
    function cara() {
      bt.innerHTML = ''; bt.appendChild(icono(au.paused ? 'play' : 'pause', 28));
      bt.setAttribute('aria-label', t(au.paused ? 'oir.reproducir' : 'oir.pausa'));
    }
    function pos(s) { V.t = s; barra.value = s; ya.textContent = mmss(Math.floor(s)); barra.setAttribute('aria-valuetext', mmss(Math.floor(s))); }
    function falla() { aviso.textContent = t('oir.fallo'); cara(); }
    function sonar(seg) {
      aviso.textContent = '';
      if (au.error) au.load();
      var desde = seg != null ? seg : (au.currentTime || V.t || 0);
      if (seg == null && desde >= a.dur - 0.3) desde = 0;
      var p = null;
      if (au.readyState >= 1) au.currentTime = desde;
      else au.addEventListener('loadedmetadata', function () { au.currentTime = desde; }, { once: true });
      pos(desde);
      au.playbackRate = lento ? 0.8 : 1;
      p = au.play();
      if (p && p.catch) p.catch(function (er) { if (!er || er.name !== 'AbortError') falla(); });
    }
    ['play', 'pause', 'ended'].forEach(function (n) { au.addEventListener(n, cara); });
    au.addEventListener('timeupdate', function () { if (!au.seeking) pos(au.currentTime); });
    barra.addEventListener('input', function () { pos(+barra.value); if (au.readyState >= 1) au.currentTime = +barra.value; else sonar(+barra.value); });
    cara();
    var fuera = { target: '_blank', rel: 'noopener', class: 'pr-video__abrir' };
    return {
      el: h('div', { class: 'pr-oir' },
        a.quien ? h('p', { class: 'pr-oir__quien', text: [a.quien, txt(a.lugar)].filter(Boolean).join(' · ') }) : null,
        h('div', { class: 'pr-oir__mandos' }, bt,
          h('div', { class: 'pr-oir__medio' }, barra, h('div', { class: 'pr-oir__t' }, ya, h('span', { text: mmss(a.dur) }))), vel),
        aviso),
      pie: h('p', { class: 'pr-oir__pie' }, t('oir.credito') + ' ',
          h('a', Object.assign({ href: a.de, lang: 'en' }, fuera), 'Spanish Proficiency Exercises'), ', Orlando Kelm, COERLL, University of Texas at Austin. ',
          h('a', Object.assign({ href: 'https://creativecommons.org/licenses/by/4.0/' }, fuera), t('oir.licencia') + ' CC BY 4.0'), '.'),
      sonar: sonar,
      dice: dice
    };
  }
  function pintarVideo(ctx) {
    var e = ctx.e, v = e.video || {}, items = e.items || [], lengua = idiomaDe(P.nombre);
    var activos = itemsActivos(P.ej);
    if (!P.vid) P.vid = { pos: 0, intento: 0, cerrado: false };
    var V = P.vid;
    ctx.tarjeta.classList.add('pr-item--pantalla');
    var esAudio = e.tipo === 'oir', rep = esAudio ? reproductor(e.audio, V, lengua) : null;
    var marco = esAudio ? null : h('iframe', { class: 'pr-video__marco', src: urlVideo(v), title: v.titulo || 'YouTube',
      allow: 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' });
    var ver = 'https://www.youtube.com/watch?v=' + encodeURIComponent(v.id) + (+v.inicio ? '&t=' + Math.floor(+v.inicio) + 's' : '');
    var qbox = h('div', { class: 'pr-video__q' });
    var preg = h('div', { class: 'pr-video__preg pr-lado' }, qbox);
    var cuenta = h('span', { class: 'pr-contador' });
    ctx.tarjeta.parentNode.querySelector('.pr-fase__cab').appendChild(cuenta);
    ctx.tarjeta.appendChild(h('div', { class: 'pr-video' + (esAudio ? ' pr-video--oir' : '') },
      esAudio ? h('div', { class: 'pr-oir__izq' }, rep.el, rep.pie, ctx.fb) : h('figure', { class: 'pr-video__fig' },
        h('div', { class: 'pr-video__caja' }, marco),
        h('figcaption', { class: 'pr-video__pie' },
          h('span', { text: [v.titulo, v.canal].filter(Boolean).join(' · ') }),
          h('a', { href: ver, target: '_blank', rel: 'noopener', class: 'pr-video__abrir', text: t('video.abrir') }))),
      preg));
    /* en la escucha el aviso va bajo el reproductor, en un sitio libre: ni las opciones ni los botones se mueven */
    if (esAudio) { preg.appendChild(ctx.acciones); ctx.acciones.classList.add('pr-acciones--lado'); }
    else alLado(ctx, preg);
    function irA(seg) { if (esAudio) return rep.sonar(seg); marco.src = urlVideo(v, seg, true); }
    function pintarPreg() {
      qbox.innerHTML = ''; ctx.fb.innerHTML = ''; ctx.acciones.innerHTML = '';
      if (V.pos >= activos.length) { cuenta.textContent = activos.length + ' / ' + activos.length; if (esAudio) qbox.appendChild(rep.dice); return cerrarPantalla(ctx, t(esAudio ? 'oir.listo' : 'video.listo')); }
      var idx = activos[V.pos], it = items[idx];
      ctx.it = it; ctx.idx = idx;
      cuenta.textContent = (V.pos + 1) + ' / ' + activos.length;
      var ops = h('div', { class: 'pr-ops pr-ops--col', role: 'group' });
      qbox.appendChild(h('p', { class: 'pr-video__p', lang: typeof it.p === 'string' ? lengua : null, text: txt(it.p) }));
      qbox.appendChild(ops);
      mezclar((it.o || []).map(function (_, i) { return i; }), semillaDe(P.nombre + ':vop:' + idx + ':' + (P.sem || 0))).forEach(function (i) {
        var o = it.o[i];
        var b = h('button', { type: 'button', class: 'pr-op', lang: typeof o === 'string' ? lengua : null, text: txt(o), 'data-i': i });
        b.addEventListener('click', function () {
          if (V.cerrado || b.disabled) return;
          var correcta = txt(it.o[it.k]);
          ctx.it = it;
          if (i === it.k) {
            b.classList.add('es-ok');
            ops.querySelectorAll('.pr-op').forEach(function (x) { x.disabled = true; });
            registrar(P.ej, idx, V.intento === 0, txt(o), correcta, true);
            terminarPreg(true, correcta);
          } else {
            b.classList.add('es-mal'); b.disabled = true;
            if (V.intento === 0) {
              V.intento = 1;
              registrar(P.ej, idx, false, txt(o), correcta, false);
              mostrarFb(ctx, 'casi', null);
              var pb0 = ctx.acciones.querySelector('.pr-pista-btn'); if (pb0) pb0.remove();
              if (it.seg != null) ctx.fb.querySelector('.pr-fb__txt').appendChild(h('p', null, boton(t('video.ir', { t: mmss(it.seg) }), 'pb--ghost', function () { irA(it.seg); }, 'rotate-ccw')));
            } else {
              ops.querySelectorAll('.pr-op').forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-i') === it.k) x.classList.add('es-sol'); });
              registrar(P.ej, idx, false, txt(o), correcta, true);
              terminarPreg(false, correcta);
            }
          }
        });
        ops.appendChild(b);
      });
      if (txt(it.h)) {
        var pb = boton(t('b.pista'), 'pb--ghost', function () { ctx.it = it; mostrarFb(ctx, 'pista', null); pb.remove(); }, 'lightbulb');
        pb.classList.add('pr-pista-btn'); ctx.acciones.appendChild(pb);
      }
    }
    function terminarPreg(ok, correcta) {
      V.cerrado = true;
      mostrarFb(ctx, ok ? 'ok' : 'mal', { correcta: correcta });
      ctx.acciones.innerHTML = '';
      var sig = boton(t('b.siguiente'), 'pb--pri pb--main', function () { V.pos++; V.intento = 0; V.cerrado = false; pintarPreg(); }, 'arrow-right', true);
      ctx.acciones.appendChild(sig);
      setTimeout(function () { sig.focus({ preventScroll: true }); }, 20);
    }
    pintarPreg();
  }

  /* ---------- clasificar ---------- */
  function pintarClasifica(ctx) {
    var e = ctx.e, items = e.items || [], grupos = e.grupos || [], lengua = idiomaDe(P.nombre);
    var activos = itemsActivos(P.ej);
    if (!P.cla) P.cla = { pos: 0, intento: 0, puestos: [], cerrado: false };
    var K = P.cla;
    ctx.tarjeta.classList.add('pr-item--pantalla');
    var cuenta = h('span', { class: 'pr-contador' });
    ctx.tarjeta.parentNode.querySelector('.pr-fase__cab').appendChild(cuenta);
    var carta = h('div', { class: 'pr-cla__carta' });
    var cajas = h('div', { class: 'pr-cla__cajas', role: 'group', style: '--g:' + grupos.length });
    ctx.tarjeta.appendChild(h('div', { class: 'pr-cla' }, carta, cajas));
    function pintarTodo() {
      cuenta.textContent = Math.min(K.pos + 1, activos.length) + ' / ' + activos.length;
      carta.innerHTML = '';
      var idx = activos[K.pos], it = items[idx];
      if (it && !K.cerrado) {
        carta.appendChild(h('p', { class: 'pr-cla__p', lang: typeof it.p === 'string' ? lengua : null, text: txt(it.p) }));
        if (txt(it.g)) carta.appendChild(h('p', { class: 'pr-glosa', text: txt(it.g) }));
      } else if (it) {
        carta.appendChild(h('p', { class: 'pr-cla__p pr-cla__p--hecha', lang: typeof it.p === 'string' ? lengua : null, text: txt(it.p) }));
      }
      cajas.innerHTML = '';
      grupos.forEach(function (gr, gi) {
        var dentro = K.puestos.filter(function (x) { return x.g === gi; });
        cajas.appendChild(h('button', {
          type: 'button', class: 'pr-cla__caja', disabled: !it || K.cerrado || null, 'data-g': gi,
          onclick: function () { elegir(gi); }
        }, h('span', { class: 'pr-cla__titulo', text: txt(gr) }),
          h('span', { class: 'pr-cla__dentro', lang: lengua }, dentro.map(function (x) {
            return h('span', { class: 'pr-cla__chip' + (x.ok ? '' : ' es-sol'), text: txt(items[x.i].p) });
          }))));
      });
    }
    function elegir(gi) {
      if (K.cerrado) return;
      var idx = activos[K.pos], it = items[idx], correcta = txt(grupos[it.k]);
      ctx.it = it; ctx.idx = idx;
      if (gi === it.k) {
        registrar(P.ej, idx, K.intento === 0, txt(grupos[gi]), correcta, true);
        K.puestos.push({ i: idx, g: gi, ok: K.intento === 0 });
        avanzar();
        mostrarFb(ctx, 'ok', null);
        return;
      }
      if (K.intento === 0) {
        K.intento = 1;
        registrar(P.ej, idx, false, txt(grupos[gi]), correcta, false);
        var b = cajas.querySelector('[data-g="' + gi + '"]'); if (b) { b.classList.add('es-mal'); setTimeout(function () { b.classList.remove('es-mal'); }, 650); }
        mostrarFb(ctx, 'casi', null);
        return;
      }
      registrar(P.ej, idx, false, txt(grupos[gi]), correcta, true);
      K.puestos.push({ i: idx, g: it.k, ok: false });
      avanzar();
      mostrarFb(ctx, 'mal', { correcta: correcta });
    }
    function avanzar() {
      K.cerrado = true;
      pintarTodo();
      ctx.acciones.innerHTML = '';
      var ultimo = K.pos + 1 >= activos.length;
      var sig = boton(t('b.siguiente'), 'pb--pri pb--main', function () {
        if (ultimo) { P.cla.pos = activos.length; return siguiente(); }
        K.pos++; K.intento = 0; K.cerrado = false; ctx.fb.innerHTML = ''; ctx.acciones.innerHTML = '';
        pintarTodo(); var c0 = cajas.querySelector('button'); if (c0) c0.focus({ preventScroll: true });
      }, 'arrow-right', true);
      if (ultimo) { P.cerrado = true; sig.setAttribute('data-accion', 'siguiente'); }
      ctx.acciones.appendChild(sig);
      setTimeout(function () { sig.focus({ preventScroll: true }); }, 20);
    }
    if (K.pos >= activos.length) { K.cerrado = true; pintarTodo(); return cerrarPantalla(ctx, t('clas.listo')); }
    pintarTodo();
    setTimeout(function () { var c0 = cajas.querySelector('button'); if (c0) c0.focus({ preventScroll: true }); }, 20);
  }

  /* ---------- reto de escritura ---------- */
  function faseReto(cont) {
    var r = P.datos.reto || {};
    var unidad = r.unidad === 'palabras' ? 'palabras' : 'frases';
    var lengua = idiomaDe(P.nombre);
    var area = h('textarea', { class: 'pr-texto', lang: lengua, rows: unidad === 'palabras' ? 9 : 6, spellcheck: 'false', id: 'pr-reto-texto' });
    area.value = P.reto || '';
    var contador = h('p', { class: 'pr-conteo', 'aria-live': 'polite' });
    function actualizar() {
      P.reto = area.value;
      EST.borradores[P.nombre] = area.value; guardar();
      var n = contar(area.value, unidad);
      var min = +r.min || 0, max = +r.max || 0;
      var estado = n < min ? t('reto.faltan', { n: min - n }) : (max && n > max ? t('reto.sobran', { n: n - max }) : t('reto.bien'));
      contador.textContent = '';
      contador.appendChild(h('strong', { text: t('reto.u.' + unidad, { n: n }) }));
      contador.appendChild(D.createTextNode(' · ' + t('reto.rango', { min: min, max: max }) + ' · '));
      contador.appendChild(h('span', { class: n < min ? 'pr-conteo--falta' : 'pr-conteo--ok', text: estado }));
    }
    area.addEventListener('input', actualizar);
    function insertar(frase) {
      var base = area.value.replace(/\s+$/, '');
      var limpia = String(frase).replace(/…\s*$/, '').replace(/\s*…\s*/g, ' ').trim();
      area.value = (base ? base + ' ' : '') + limpia + ' ';
      area.focus(); area.setSelectionRange(area.value.length, area.value.length);
      actualizar();
    }
    var ruta = h('div', { class: 'pr-ruta' },
      h('p', { class: 'pr-mini', text: t('reto.ideas') }),
      h('div', { class: 'pr-ruta__chips', lang: lengua }, (r.ruta || []).map(function (f) {
        return h('button', { type: 'button', class: 'pr-chip', text: txt(f, lengua), onclick: function () { insertar(txt(f, lengua)); } });
      })));
    var lista = h('ul', { class: 'pr-check', role: 'list' });
    (r.lista || []).forEach(function (l, i) {
      var id = 'pr-chk-' + i;
      var cb = h('input', { type: 'checkbox', id: id });
      cb.checked = !!P.marcas[i];
      cb.addEventListener('change', function () { P.marcas[i] = cb.checked; guardarSesion(); });
      lista.appendChild(h('li', null, cb, h('label', { for: id, text: txt(l) })));
    });
    cont.appendChild(h('section', { class: 'pr-fase pr-reto' },
      h('div', { class: 'pr-fase__cab' }, h('h1', { class: 'pr-consigna pr-consigna--h', text: txt(r.consigna) || t('pr.reto') })),
      ruta,
      h('label', { class: 'pr-mini', for: 'pr-reto-texto', text: t('reto.etiqueta') }),
      area,
      contador,
      (r.lista || []).length ? h('div', { class: 'pr-revisa' }, h('p', { class: 'pr-mini', text: t('reto.revisa') }), lista) : null,
      h('div', { class: 'pr-acciones' }, boton(t('b.terminar'), 'pb--pri pb--main', terminar, 'check'))));
    actualizar();
    /* el cuadro de texto llena lo que queda de la ventana, sin que haga falta bajar */
    function altoTexto() {
      if (!area.isConnected) { window.removeEventListener('resize', altoTexto); return; }
      area.style.height = '';
      if (window.innerWidth <= 760) return;
      var fase = area.closest('.pr-fase'), barra = fase && fase.querySelector(':scope > .pr-acciones');
      var abajo = fase && getComputedStyle(fase).overflowY === 'auto' ? fase.getBoundingClientRect().bottom - (barra ? barra.getBoundingClientRect().height : 0) - 16 : window.innerHeight - 40;
      var libre = abajo - area.getBoundingClientRect().top - contador.getBoundingClientRect().height - 8;
      area.style.height = Math.max(96, Math.floor(libre)) + 'px';
    }
    window.addEventListener('resize', altoTexto);
    requestAnimationFrame(altoTexto);
    setTimeout(function () { area.focus({ preventScroll: true }); }, 20);
  }

  /* ---------- final ---------- */
  function cifras() {
    var bien = 0, total = 0, porEj = [], errores = [], corregidos = 0, aRepetir = 0;
    P.datos.ejercicios.forEach(function (e, ej) {
      var b = 0, n = 0;
      P.res[ej].forEach(function (r, i) {
        n++;
        if (r && r.ok1) b++;
        if (!r || !r.ok1) {
          aRepetir++;
          if (r && r.rep) corregidos++;
          if (r && !r.rep) errores.push({ ej: ej, item: i, r: r });
        }
      });
      bien += b; total += n;
      porEj.push({ e: e, bien: b, total: n });
    });
    return { bien: bien, total: total, porEj: porEj, errores: errores, corregidos: corregidos, aRepetir: aRepetir };
  }
  function textoItem(ej, i) {
    var e = P.datos.ejercicios[ej];
    if (e.tipo === 'empareja') return (e.pares[i] || [''])[0];
    var it = e.items[i] || {};
    if (e.tipo === 'sopa') return txt(it.g);
    if (e.tipo === 'crucigrama') return txt(it.c);
    if (e.tipo === 'video' || e.tipo === 'oir' || e.tipo === 'clasifica') return txt(it.p);
    if (e.tipo === 'ordena') return it.g && typeof it.g === 'object' && it.g[AP] ? it.g[AP] : '';
    if (it.tipo === 'dialogo' || e.tipo === 'dialogo') return (it.l || []).map(function (x) { return x[1]; }).join(' / ');
    /* en «mezcla» cada ítem trae su consigna traducida ({es,en,pt}): antes llegaba al profe como «[object Object]» */
    return txt(it.p) || (typeof it.k === 'string' ? it.k : '');
  }
  function terminar() {
    var c = cifras();
    var reg = EST.p[P.nombre] || {};
    reg.bien = c.bien; reg.total = c.total;
    reg.fecha = new Date().toISOString().slice(0, 10);
    reg.estado = (c.total && c.bien / c.total >= 0.8) ? 'hecho' : 'repasar';
    EST.p[P.nombre] = reg;
    guardar();
    P.fase = 'fin';
    pintarFase();
    enfocarTitulo();
  }
  function cerrarRepeticion() {
    P.cola = null;
    var c = cifras();
    var reg = EST.p[P.nombre] || {};
    if (c.aRepetir && c.corregidos === c.aRepetir) reg.estado = 'hecho';
    EST.p[P.nombre] = reg; guardar();
    P.fase = 'fin';
    pintarFase();
    enfocarTitulo();
  }
  function repetirFallos() {
    var cola = [];
    P.res.forEach(function (lista, ej) { lista.forEach(function (r, i) { if ((!r || !r.ok1) && !(r && r.rep)) cola.push({ ej: ej, item: i }); }); });
    if (!cola.length) return;
    P.cola = cola;
    for (var j = 0; j < P.datos.ejercicios.length; j++) if (itemsActivos(j).length) return irEjercicio(j, 0);
  }
  function textoProfe() {
    var c = cifras(), cat = CAT[P.nombre] || {};
    var hoy = new Date();
    var fecha = String(hoy.getDate()).padStart(2, '0') + '/' + String(hoy.getMonth() + 1).padStart(2, '0') + '/' + hoy.getFullYear();
    var l = [];
    l.push('Práctica · ' + tituloDe(P.nombre) + ' (' + (cat.nivel || nivelDe(P.nombre)) + ')');
    l.push(fecha);
    l.push('A la primera: ' + c.bien + ' de ' + c.total + (c.total ? ' (' + Math.round(100 * c.bien / c.total) + ' %)' : ''));
    c.porEj.forEach(function (x) { l.push('· ' + (txt(x.e.consigna, 'es') || txt(CONSIGNA_DEF[x.e.tipo], 'es')) + ' ' + x.bien + ' de ' + x.total); });
    if (c.corregidos) l.push('Corregí después: ' + c.corregidos + ' de ' + c.aRepetir);
    if (c.errores.length) {
      l.push('');
      l.push('Para repasar:');
      c.errores.slice(0, 10).forEach(function (x) {
        var e = P.datos.ejercicios[x.ej];
        var item = textoItem(x.ej, x.item);
        var correcta = x.r.correcta || '';
        if (e.tipo === 'empareja') l.push('· ' + item + ': elegí «' + x.r.resp + '»; era «' + correcta + '»');
        else l.push('· ' + (item ? item + ' ' : '') + '→ escribí «' + x.r.resp + '»; era «' + correcta + '»');
      });
    }
    var r = P.datos.reto || {};
    if (String(P.reto || '').trim()) {
      var u = r.unidad === 'palabras' ? 'palabras' : 'frases';
      l.push('');
      l.push('Reto (' + contar(P.reto, u) + ' ' + u + '):');
      l.push(String(P.reto).trim());
    }
    l.push('');
    l.push(URL_BASE + '?t=' + P.nombre + (TAREA && TAREA.t === P.nombre ? '&tarea=' + TAREA.codigo : ''));
    return l.join('\n');
  }
  function enviar(estado, caja) {
    var texto = textoProfe();
    var tactil = W.matchMedia && W.matchMedia('(pointer: coarse)').matches;
    function aviso(msg) { estado.textContent = msg; }
    function mostrarTexto() {
      caja.hidden = false;
      var ta = caja.querySelector('textarea'); ta.value = texto; ta.focus(); ta.select();
    }
    if (tactil && W.navigator.share) {
      W.navigator.share({ title: tituloDe(P.nombre), text: texto }).then(function () { aviso(t('fin.compartido')); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copiar();
      });
      return;
    }
    copiar();
    function copiar() {
      if (W.navigator.clipboard && W.navigator.clipboard.writeText) {
        W.navigator.clipboard.writeText(texto).then(function () { aviso(t('fin.copiado')); }, function () { if (!copiarViejo()) { aviso(t('fin.no_copia')); mostrarTexto(); } else aviso(t('fin.copiado')); });
      } else if (copiarViejo()) aviso(t('fin.copiado'));
      else { aviso(t('fin.no_copia')); mostrarTexto(); }
    }
    function copiarViejo() {
      try {
        var ta = D.createElement('textarea'); ta.value = texto; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        D.body.appendChild(ta); ta.select(); var ok = D.execCommand('copy'); ta.remove(); return ok;
      } catch (e) { return false; }
    }
  }
  /* ---------- entregar la tarea (solo con ?tarea=): Firebase se carga al tocar «Entregar» ---------- */
  function cargarScript(src, listo) {
    return new Promise(function (ok, mal) {
      if (listo()) return ok();
      var s = D.createElement('script');
      s.src = src;
      s.onload = function () { listo() ? ok() : mal(new Error('red')); };
      s.onerror = function () { s.remove(); mal(new Error('red')); };
      D.head.appendChild(s);
    });
  }
  function cargarTareas() {
    return cargarScript('assets/fb.js?v=2026111801', function () { return !!W.LA_FB; })
      .then(function () { return cargarScript('assets/tareas.js?v=' + VERSION, function () { return !!W.LA_TAREAS; }); });
  }
  function datosEntrega(nombre) {
    var c = cifras(), errores = [];
    P.datos.ejercicios.forEach(function (e, ej) {
      P.res[ej].forEach(function (r, i) {
        if (r && !r.ok1) errores.push({ p: textoItem(ej, i), escrito: r.resp || '', correcto: r.correcta || '', dif: r.dif || 'solucion' });
      });
    });
    return {
      nombre: nombre,
      puntaje: { aciertos: c.bien, total: c.total },
      ejercicios: c.porEj.map(function (x) { return { tipo: x.e.tipo, aciertos: x.bien, total: x.total }; }),
      errores: errores.slice(0, 30),
      reto: String(P.reto || '').trim(),
      lengua: AP
    };
  }
  function fechaCorta(iso) {
    try { return new Date(iso).toLocaleString(AP === 'pt' ? 'pt-BR' : AP, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return String(iso).slice(0, 10); }
  }
  /* Grabación de voz para el profe (Arley 19-dic-2026): opcional, 1 minuto, va con la entrega.
     Auditoría 2 (AUD-01): estados visibles (grabando, preparando, lista, demasiado larga) y nunca se pierde en silencio. */
  /* 21-dic (Arley: «no le dejó grabar… dice que el archivo es muy pesado, pero era un audio bastante corto»):
     Safari ignora audioBitsPerSecond y graba ~200 kb/s; el tope anterior (420.000, pensado para 24 kb/s) no dejaba
     pasar ni 13 s. Ahora cabe el minuto entero en cualquier navegador (igual en database.rules.json y tareas.js). */
  /* Auditoría integral 2 (§14.2): los límites y la copia temporal viven en assets/practica-audio.js (window.LA_AUDIO) */
  /* op (perfil.js, «Escúchate»): t, lista y sin (textos propios), previo (una grabación aún sin guardar) y alCambiar(datos o null) */
  function grabador(op) {
    op = op || {};
    var cambio = op.alCambiar || function () { };
    var listo = null, rec = null, trozos = [], tope = null, fase = 'nada';
    var nota = h('p', { class: 'pr-grab__nota', role: 'status' });
    var oir = h('audio', { class: 'pr-grab__oir', controls: true, hidden: true });
    var puede = !!(W.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    var btn = boton(t('grab.empezar'), 'pb--sec', null, 'mic');
    btn.type = 'button'; btn.setAttribute('data-accion', 'grabar');
    function rot(k, ic) { btn.querySelector('span:last-child').textContent = t(k); var i = btn.querySelector('.pi'); if (i) i.replaceWith(icono(ic)); }
    function parar() { if (rec && rec.state === 'recording') { fase = 'preparando'; nota.textContent = t('grab.preparando'); rec.stop(); } }
    btn.addEventListener('click', function () {
      if (fase === 'preparando') return;
      if (rec && rec.state === 'recording') return parar();
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (flujo) {
        trozos = []; listo = null; oir.hidden = true; cambio(null);
        try { rec = new MediaRecorder(flujo, { audioBitsPerSecond: 24000 }); } catch (e) { rec = new MediaRecorder(flujo); }
        rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) trozos.push(ev.data); };
        rec.onstop = function () {
          clearTimeout(tope); flujo.getTracks().forEach(function (x) { x.stop(); });
          var b = new Blob(trozos, { type: rec.mimeType || 'audio/webm' });
          var fr = new FileReader();
          fr.onload = function () {
            var d = String(fr.result);
            if (d.length > W.LA_AUDIO.MAX_DATOS) { listo = null; fase = 'nada'; oir.hidden = true; nota.textContent = t('grab.larga'); }
            else { listo = d; fase = 'lista'; oir.src = listo; oir.hidden = false; nota.textContent = op.lista || t('grab.lista'); cambio(d); }
          };
          fr.onerror = function () { listo = null; fase = 'nada'; nota.textContent = t('grab.error'); };
          fr.readAsDataURL(b);
          rot('grab.otra', 'mic');
        };
        rec.start(); SOLTAR = parar; fase = 'grabando'; nota.textContent = t('grab.grabando'); rot('grab.parar', 'square');
        tope = setTimeout(parar, W.LA_AUDIO.MAX_MS);
      }, function () { nota.textContent = t('grab.permiso'); });
    });
    var caja = h('div', { class: 'pr-grab', 'data-grabar': '' },
      h('p', { class: 'pr-mini', text: op.t || t('grab.t') }),
      puede ? btn : h('p', { class: 'pr-grab__nota', text: op.sin || t('grab.sin') }), oir, nota);
    if (op.previo) { listo = op.previo; fase = 'lista'; oir.src = listo; oir.hidden = false; nota.textContent = op.lista || t('grab.lista'); rot('grab.otra', 'mic'); }
    return { caja: caja, audio: function () { return listo; }, ocupado: function () { return fase === 'grabando' || fase === 'preparando'; }, parar: parar };
  }
  /* ---------- Tercera auditoría (AUD3-04): el audio pendiente sobrevive a una recarga ----------
     EST.parciales[cod] = {uid, f} (localStorage, sin audio) dice que la entrega escrita llegó y su grabación no.
     La grabación misma va en sessionStorage («la-practica:audio:<código>»): sobrevive a recargar la pestaña, desaparece al
     cerrarla y auth.js la borra al salir o cambiar de cuenta (prefijo la-practica:), así no queda para otra persona
     en un equipo compartido. Si ya no está, se pide grabar otra vez. Al llegar el audio se borra todo. Mientras haya
     una grabación sin enviar, salir de la página pide confirmación. */
  /* Auditoría integral 2 (§12.2): una clave por tarea y entrega («la-practica:audio:<código>», con su uid dentro).
     Antes había UNA sola clave para todas: entregar o grabar la tarea B sustituía o borraba la grabación pendiente
     de la tarea A. Ahora cada operación toca solo el audio de su tarea, y solo se borra el confirmado. */
  var SIN_ENVIAR = [], ENTREGO = false;
  function sinEnviar() { return SIN_ENVIAR.some(function (f) { return f(); }); }
  function audioGuardado(cod, uid) { return W.LA_AUDIO.leer(cod, uid); }
  function guardarAudio(cod, v) { if (v) W.LA_AUDIO.guardar(cod, v.uid, v.d); else W.LA_AUDIO.borrar(cod); }
  function subirPendiente(cod, uid, datos) {
    EST.parciales[cod] = { uid: uid, f: Date.now() }; guardar();
    guardarAudio(cod, { cod: cod, uid: uid, d: datos, f: Date.now() });
    return cargarTareas().then(function () { return W.LA_TAREAS.audio(cod, uid, datos); }).then(function () {
      delete EST.parciales[cod]; guardar(); guardarAudio(cod, null);
    }, function (e) {
      if (e && e.message === 'audio-grande') guardarAudio(cod, null);
      if (e && e.message === 'audio-otra-cuenta') { delete EST.parciales[cod]; guardar(); guardarAudio(cod, null); }   /* era de otra persona */
      throw e;
    });
  }
  if (W.addEventListener) W.addEventListener('beforeunload', function (ev) {
    if (sinEnviar()) { ev.preventDefault(); ev.returnValue = ''; return ''; }
  });
  /* al abrir la tarea otra vez: la entrega llegó pero su grabación no → enviarla o grabarla de nuevo, sin rehacer nada */
  function bloqueAudioPendiente(cod) {
    var parcial = EST.parciales[cod]; if (!parcial || !parcial.uid) return null;
    var guardado = audioGuardado(cod, parcial.uid), datos = guardado ? guardado.d : null, voz = grabador();
    var estado = h('p', { class: 'pr-enviado pr-enviado--mal', role: 'status', 'aria-live': 'polite', text: t(datos ? 'ent.parcial' : 'ent.parcial_regraba') });
    var btn = boton(t('ent.reintentar_audio'), 'pb--sec', function () {
      var d = voz.audio() || datos;
      if (!d) { estado.textContent = t('ent.parcial_regraba'); return; }
      btn.disabled = true; estado.className = 'pr-enviado'; estado.textContent = t('ent.enviando_audio');
      subirPendiente(cod, parcial.uid, d).then(function () {
        datos = null; btn.hidden = true; voz.caja.hidden = true; estado.textContent = entregadaTxt('ent.lista_audio'); anunciar(t('ent.lista_audio'));
      }, function (e) {
        console.warn(e);
        if (e && e.message === 'audio-otra-cuenta') { btn.hidden = true; caja.remove(); return; }
        if (e && e.message === 'audio-grande') datos = null;
        estado.className = 'pr-enviado pr-enviado--mal';
        estado.textContent = t(e && e.message === 'audio-grande' ? 'ent.audio_grande' : (datos || voz.audio() ? 'ent.parcial' : 'ent.parcial_regraba'));
      }).then(function () { btn.disabled = false; });
    }, 'refresh-cw');
    btn.type = 'button'; btn.setAttribute('data-accion', 'reintentar-audio');
    SIN_ENVIAR.push(function () { return !btn.hidden && btn.isConnected && !!(datos || voz.audio()); });
    var caja = h('div', { class: 'pr-pendiente', 'data-audio-pendiente': '' },
      h('p', { class: 'pr-pendiente__t', text: t('ent.pend_t') }), estado, voz.caja, btn);
    return caja;
  }
  function bloqueEntrega(estado, caja, copiarBtn) {
    var voz = grabador();
    var cod = TAREA.codigo;
    var previa = EST.entregas[cod];
    var campo = h('input', { id: 'pr-ent-nombre', class: 'pr-campo pr-campo--nombre', type: 'text', maxlength: 60, autocomplete: 'given-name',
      autocapitalize: 'words', spellcheck: 'false', 'aria-describedby': 'pr-ent-error' });
    campo.value = (window.LA_PERFIL && LA_PERFIL.nombre && LA_PERFIL.nombre()) || EST.nombre || '';   /* el de su cuenta, si la tiene */
    var error = h('p', { class: 'pr-entrega__error', id: 'pr-ent-error', hidden: true });
    var btn = boton(t(previa ? 'ent.otra_vez' : 'ent.entregar'), 'pb--pri pb--main', null, 'send');
    btn.type = 'submit';
    btn.setAttribute('data-accion', 'entregar');
    /* «Entregar sin audio»: solo aparece si el audio aún se graba o se prepara; es la decisión explícita del estudiante */
    var sinAudio = false;
    var btnSinAudio = boton(t('ent.sin_audio'), 'pb--ghost', function () { sinAudio = true; voz.parar(); form.requestSubmit ? form.requestSubmit() : form.onsubmit(new Event('submit')); }, 'send');
    btnSinAudio.type = 'button'; btnSinAudio.hidden = true; btnSinAudio.setAttribute('data-accion', 'entregar-sin-audio');
    /* Reintentar solo el audio: la entrega escrita ya está guardada (mismo uid), no se duplica */
    var pendiente = null;
    var btnAudio = boton(t('ent.reintentar_audio'), 'pb--sec', function () { subirAudio(); }, 'refresh-cw');
    btnAudio.type = 'button'; btnAudio.hidden = true; btnAudio.setAttribute('data-accion', 'reintentar-audio');
    function rotulo(k) { btn.querySelector('span:last-child').textContent = t(k); }
    function marcar(ok, msg) {
      estado.textContent = '';
      estado.classList.toggle('pr-enviado--mal', !ok);
      if (ok) estado.appendChild(icono('circle-check'));
      estado.appendChild(h('span', { text: msg }));
    }
    function ocupar(si, k) { enviando = si; btn.disabled = si; btnAudio.disabled = si; if (si) { btn.setAttribute('aria-busy', 'true'); if (k) rotulo(k); } else btn.removeAttribute('aria-busy'); }
    function subirAudio() {
      if (!pendiente) return Promise.resolve();
      var nueva = voz.audio();   /* AUD3-04: si grabó otra vez (p. ej. tras «demasiado pesada»), se envía la nueva */
      if (nueva && nueva !== enviada) pendiente.datos = nueva;
      if (!pendiente.datos) { btnAudio.hidden = false; marcar(false, t('ent.parcial_regraba')); return Promise.resolve(); }
      ocupar(true); marcar(true, t('ent.enviando_audio'));
      enviada = pendiente.datos;
      return subirPendiente(pendiente.cod, pendiente.uid, pendiente.datos).then(function () {
        pendiente = null; btnAudio.hidden = true;
        marcar(true, entregadaTxt('ent.lista_audio')); anunciar(t('ent.lista_audio'));
      }, function (e) {
        console.warn(e);
        btnAudio.hidden = false;
        if (e && e.message === 'audio-grande') pendiente.datos = null;
        marcar(false, t(e && e.message === 'audio-grande' ? 'ent.audio_grande' : 'ent.parcial'));
        anunciar(t('ent.parcial'));
      }).then(function () { ocupar(false); rotulo('ent.otra_vez'); });
    }
    /* AUD3-04: al volver a esta pantalla con una entrega a la que le falta el audio, se ofrece enviarlo */
    var enviada = null;
    if (EST.parciales[cod] && EST.parciales[cod].uid) {
      var guardado = audioGuardado(cod, EST.parciales[cod].uid);
      pendiente = { cod: cod, uid: EST.parciales[cod].uid, datos: guardado ? guardado.d : null };
      btnAudio.hidden = false;
    }
    SIN_ENVIAR.push(function () { return form.isConnected && (voz.ocupado() || !!(pendiente && (pendiente.datos || voz.audio())) || !!(voz.audio() && voz.audio() !== enviada)); });
    if (pendiente) marcar(false, t(pendiente.datos ? 'ent.parcial' : 'ent.parcial_regraba'));
    else if (previa) marcar(true, entregadaTxt('ent.lista_el', { f: fechaCorta(previa) }));
    var enviando = false;
    var form = h('form', { class: 'pr-entrega', novalidate: true, onsubmit: function (ev) {
      ev.preventDefault();
      if (enviando) return;
      var nombre = campo.value.replace(/\s+/g, ' ').trim();
      if (!nombre) {
        campo.setAttribute('aria-invalid', 'true');
        error.textContent = t('ent.nombre_falta'); error.hidden = false;
        campo.focus();
        return;
      }
      if (voz.ocupado() && !sinAudio) {
        error.textContent = t('ent.audio_espera'); error.hidden = false; btnSinAudio.hidden = false;
        return;
      }
      campo.removeAttribute('aria-invalid'); error.hidden = true; btnSinAudio.hidden = true;
      EST.nombre = nombre.slice(0, 60); guardar();
      var datosAudio = sinAudio ? null : voz.audio();
      sinAudio = false; pendiente = null; btnAudio.hidden = true;
      ocupar(true, 'ent.entregando'); marcar(true, t('ent.enviando'));
      var datos = datosEntrega(nombre);   /* antes de esperar: el estudiante puede pasar a otra pantalla mientras se envía */
      cargarTareas().then(function () { return W.LA_TAREAS.entregar(cod, datos); }).then(function (uid) {
        EST.entregas[cod] = new Date().toISOString(); ENTREGO = true;
        delete EST.parciales[cod]; guardar(); guardarAudio(cod, null);
        W.dispatchEvent(new Event('la-entregada'));
        rotulo('ent.otra_vez');
        if (datosAudio && W.LA_TAREAS.audio) { pendiente = { cod: cod, uid: uid, datos: datosAudio }; ocupar(false); return subirAudio(); }
        enviada = voz.audio();
        marcar(true, entregadaTxt('ent.lista')); anunciar(t('ent.lista'));
      }, function (err) {
        var cerrada = W.LA_FB && W.LA_FB.denegado && W.LA_FB.denegado(err);
        marcar(false, t(cerrada ? 'ent.cerrada' : 'ent.fallo'));
        rotulo(EST.entregas[cod] ? 'ent.otra_vez' : 'ent.entregar');
        copiarBtn.hidden = false;
      }).then(function () { if (!pendiente) ocupar(false); });
    } },
      h('div', { class: 'pr-entrega__campo' }, h('label', { class: 'pr-mini', for: 'pr-ent-nombre', text: t('ent.nombre') }), campo),
      btn);
    return h('div', { class: 'pr-entrega__caja' }, voz.caja, form, error, btnSinAudio, btnAudio);
  }

  function faseFin(cont) {
    var c = cifras();
    var pct = c.total ? c.bien / c.total : 0;
    var tituloK = c.bien === c.total ? 'fin.t.todo' : pct >= 0.7 ? 'fin.t.bien' : 'fin.t.repasar';
    var lengua = idiomaDe(P.nombre);
    var bienLista = c.porEj.filter(function (x) { return x.total && x.bien === x.total; });
    var resumen = h('ul', { class: 'pr-res', role: 'list' }, c.porEj.map(function (x) {
      var completo = x.total && x.bien === x.total;
      return h('li', { class: completo ? 'completo' : '' },
        h('span', { class: 'pr-res__n', text: x.bien + '/' + x.total }),
        h('span', { class: 'pr-res__barra', 'aria-hidden': 'true' }, h('i', { style: 'width:' + (x.total ? Math.round(100 * x.bien / x.total) : 0) + '%' })),
        h('span', { class: 'pr-res__t', text: txt(x.e.consigna) || txt(CONSIGNA_DEF[x.e.tipo]) }));
    }));
    var errores = h('ul', { class: 'pr-errores', role: 'list' });
    c.errores.slice(0, 8).forEach(function (x) {
      var e = P.datos.ejercicios[x.ej];
      var item = textoItem(x.ej, x.item), lr = lenguaRespuesta(((e.items || [])[x.item] || {}).tipo || e.tipo);
      errores.appendChild(h('li', null,
        item ? h('p', { class: 'pr-errores__p', lang: e.tipo === 'ordena' ? AP : lengua, text: item }) : null,
        h('p', { class: 'pr-errores__fila' },
          h('span', { class: 'pr-errores__mal' }, icono('x'), h('span', { class: 'visually-hidden', text: t('fin.escribiste') + ': ' }), h('span', { lang: lr, text: x.r.resp || '—' })),
          h('span', { class: 'pr-errores__bien' }, icono('check'), h('span', { class: 'visually-hidden', text: t('fin.correcto') + ': ' }), h('span', { lang: lr, text: x.r.correcta || '' })))));
    });
    var r = P.datos.reto || {};
    var unidad = r.unidad === 'palabras' ? 'palabras' : 'frases';
    var n = contar(P.reto, unidad);
    var estado = h('p', { class: 'pr-enviado', role: 'status', 'aria-live': 'polite' });
    var caja = h('div', { class: 'pr-copia', hidden: true }, h('textarea', { readonly: true, rows: 8, 'aria-label': t('fin.enviar') }));
    var enTarea = !!(TAREA && TAREA.t === P.nombre);
    var copiarBtn = enTarea ? boton(t('ent.copiar'), 'pb--ghost', function () { enviar(estado, caja); }, 'copy') : null;
    if (copiarBtn) { copiarBtn.hidden = true; copiarBtn.setAttribute('data-accion', 'copiar'); }
    var acciones = h('div', { class: 'pr-acciones' },
      enTarea ? null : boton(t('fin.enviar'), 'pb--pri pb--main', function () { enviar(estado, caja); }, 'send'),
      c.errores.length ? boton(t('fin.repetir'), 'pb--sec', repetirFallos, 'repeat-2') : null,
      P.volver.tema ? boton(t('fin.volver', { t: nombreTema(P.volver.tema) }), 'pb--ghost', function () { ir(P.volver); }, 'arrow-left')
        : boton(t('tema.volver'), 'pb--ghost', function () { ir(P.volver); }, 'arrow-left'),
      copiarBtn);
    if (!enTarea) acciones.querySelector('.pb--pri').setAttribute('data-accion', 'enviar');
    cont.appendChild(h('section', { class: 'pr-fase pr-fin' },
      h('div', { class: 'pr-fin__cab' },
        h('p', { class: 'pr-fin__cifra' }, h('strong', { text: String(c.bien) }), h('span', { text: ' / ' + c.total })),
        h('div', null,
          h('h1', { class: 'pr-h2', text: t(tituloK) }),
          h('p', { class: 'pr-lead', text: t('fin.primera', { a: c.bien, b: c.total }) + (c.corregidos ? ' ' + t('fin.corregiste', { a: c.corregidos, b: c.aRepetir }) : '') }))),
      resumen,
      h('div', { class: 'pr-fin__cols' },
        h('div', { class: 'pr-fin__bloque' },
          h('h2', { class: 'pr-h3', text: t('fin.bien') }),
          bienLista.length ? h('ul', { class: 'pr-bien', role: 'list' }, bienLista.map(function (x) { return h('li', null, icono('check'), h('span', { text: txt(x.e.consigna) || txt(CONSIGNA_DEF[x.e.tipo]) })); }))
            : h('p', { class: 'pr-muted', text: t('fin.bien.nada') })),
        h('div', { class: 'pr-fin__bloque' },
          h('h2', { class: 'pr-h3', text: t('fin.repasar') }),
          c.errores.length ? errores : h('p', { class: 'pr-muted', text: t('fin.repasar.nada') }),
          errores.children.length > 3 ? (function () {
            errores.classList.add('pr-errores--corto');
            var vb = boton(t('fin.ver_todo', { n: errores.children.length }), 'pb--ghost', function () { errores.classList.remove('pr-errores--corto'); vb.remove(); }, 'chevron-down');
            return vb;
          })() : null)),
      String(P.reto || '').trim() ? h('div', { class: 'pr-fin__bloque pr-fin__reto' },
        h('h2', { class: 'pr-h3', text: t('fin.reto') }),
        h('p', { class: 'pr-fin__texto', lang: lengua, text: String(P.reto).trim() }),
        h('p', { class: 'pr-muted', text: t('reto.u.' + unidad, { n: n }) + (n < (+r.min || 0) ? ' · ' + t('fin.reto.corto', { a: n, min: r.min }) : '') })) : null,
      enTarea ? bloqueEntrega(estado, caja, copiarBtn) : null,
      enTarea ? estado : null,
      acciones, enTarea ? null : h('p', { class: 'pr-muted pr-sin-codigo', text: t('fin.sin_codigo') }), enTarea ? null : estado, caja));
  }

  /* ---------------- arranque ---------------- */
  function arrancar() {
    main = D.getElementById('pr-app');
    vivo = D.getElementById('pr-vivo');
    selApoyo = D.getElementById('pr-apoyo');
    if (!main) return;
    D.documentElement.lang = AP === 'pt' ? 'pt-BR' : AP;
    pintarSelector();
    W.addEventListener('popstate', function () { if (W.LA_PERFIL && W.LA_PERFIL.activo()) return; recordarPos(); if (params().t) TAREA = leerTarea(); pintar(params()); });
    /* Enter fuera de un campo: avanza si ya hay respuesta */
    D.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' || !P || P.fase !== 'ej' || !P.cerrado) return;
      var a = D.activeElement;
      if (a && (a.tagName === 'BUTTON' || a.tagName === 'A' || a.tagName === 'TEXTAREA' || a.tagName === 'INPUT')) return;
      ev.preventDefault(); siguiente();
    });
    /* perfil del estudiante (assets/perfil.js): con ?invita= o con sesión de estudiante, la página es suya */
    if (W.LA_PERFIL && W.LA_PERFIL.toma(main)) return;
    pintar(params());
  }

  /* para las pruebas */
  W.LinguasPractica = { normalizar: normalizar, sinTildes: sinTildes, comparar: comparar, diagnosticar: diagnosticar, contar: contar, txt: txt, ordenMezcla: ordenMezcla,
    /* perfil.js devuelve la página a la práctica, y lee la lengua de apoyo elegida */
    pintar: function () { pintar(params()); },
    /* pasar del perfil a la práctica y volver sin recargar la página (perfil.js, navegar) */
    abrir: function () { guardarSesion(); recordarPos(); P = null; TAREA = leerTarea(); releerEstado(); pintar(params()); },
    dejar: function () { if (SOLTAR) { SOLTAR(); SOLTAR = null; } guardarSesion(); recordarPos(); P = null; VISTA = null; vaciar(); },
    desdeArriba: function () { POS = {}; },   /* «Practicar» abierto desde otra sección empieza arriba */
    sinEnviar: sinEnviar, aqui: function () { return AQUI; },
    entrego: function () { var v = ENTREGO; ENTREGO = false; return v; }, apoyo: function () { return AP; }, grabador: grabador };

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
