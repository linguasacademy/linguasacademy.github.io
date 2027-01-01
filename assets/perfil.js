/* =====================================================================
   perfil.js · Lingua's Academy
   Perfil del estudiante en estudiantes.html. Toma la página (en lugar
   de la práctica) cuando:
     ?invita=<código>  invitación de un profe: entrar con Google y unirse
     sin parámetros, si este navegador ya tiene un estudiante («la-estudiante»)
   Si al final no hay estudiante, devuelve la página a la práctica.
   Datos con window.LA_ESPACIO (assets/espacio.js). Iconos: Lucide (ISC).
   ===================================================================== */
(() => {
  'use strict';

  const W = window, D = document;
  let q, INVITA, ENLACE, LIBRE, PEDIR;
  function leerUrl() {
  q = new URLSearchParams(location.search);
  INVITA = q.has('invita') ? (q.get('invita') || '') : null;
  ENLACE = q.has('enlace') ? (q.get('enlace') || '') : null;   /* enlace personal del estudiante (su profe se lo manda) */
  LIBRE = ['t', 'tema', 'nivel', 'repaso', 'tarea'].some(k => q.get(k));
  PEDIR = q.get('perfil') === '1';   /* «Mi perfil» desde la cabecera: entrar con Google si hace falta */
  }
  leerUrl();
  const PISTA = 'la-estudiante';
  const pista = () => { try { return localStorage.getItem(PISTA); } catch (e) { return null; } };
  const ponerPista = v => { try { v ? localStorage.setItem(PISTA, v) : localStorage.removeItem(PISTA); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };

  /* el nombre de su cuenta: las iniciales de la barra y la firma de sus tareas (se borra al salir, auth.js) */
  const NOMBRE = 'la-nombre';
  const nombreCuenta = () => { try { return pista() ? localStorage.getItem(NOMBRE) || '' : ''; } catch (e) { return ''; } };
  const ponerNombre = v => { try { v ? localStorage.setItem(NOMBRE, v) : localStorage.removeItem(NOMBRE); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };

  /* ---------- textos (lengua de apoyo de la práctica) ---------- */
  const TX = {
    es: {
      cargando: 'Cargando tu perfil…',
      inv_kicker: 'tu clase',
      inv_titulo: '{profe} te invita a su clase',
      inv_texto: 'Entra con Google para ver tus clases y tus tareas en un solo lugar.',
      inv_google: 'Entrar con Google para unirte a la clase de {profe}',
      inv_unirme: 'Unirme a la clase de {profe}',
      inv_vencida: 'Este enlace ya no sirve',
      inv_vencida_texto: 'Pídele a tu profe su enlace nuevo.',
      enl_kicker: 'tu progreso',
      enl_titulo: 'Hola, {nombre}',
      enl_texto: '{profe} guardó aquí tus clases y tus tareas. Entra con Google para ver tu progreso y repasar los temas.',
      enl_google: 'Entrar con Google',
      enl_ver: 'Ver mi progreso',
      enl_usado: 'Este enlace ya se usó con otra cuenta de Google. Pídele a tu profe uno nuevo.',
      rub_claro: 'Se entiende',
      rub_gram: 'Gramática',
      rub_voc: 'Vocabulario',
      rub_fluidez: 'Fluidez',
      rub_pron: 'Pronunciación',
      rub_n1: 'Todavía no',
      rub_n2: 'Casi',
      rub_n3: 'Logrado',
      com_escrito: 'Tu profe sobre tu escritura',
      com_oral: 'Tu profe sobre tu expresión oral',
      rub_enc: 'La misión',
      rub_her: 'Lo que practicamos en clase',
      rub_ent: 'Se entiende',
      rub_imp: 'El imprevisto',
      rubf_enc1: 'Todavía faltan varias partes de la misión. Lee otra vez qué te pedía.',
      rubf_enc2: 'Hiciste casi todo lo que pedía la misión; te faltó una parte.',
      rubf_enc3: 'Hiciste todo lo que pedía la misión.',
      rubf_her1: 'Todavía no usas lo que practicamos en clase donde hace falta.',
      rubf_her2: 'Usas lo que practicamos en clase, pero algunas formas todavía no salen bien.',
      rubf_her3: 'Usas bien lo que practicamos en clase.',
      rubf_ent1: 'Cuesta entender tu mensaje: usa frases más cortas.',
      rubf_ent2: 'Tu mensaje se entiende, aunque algunas frases hay que leerlas dos veces.',
      rubf_ent3: 'Tu mensaje se entiende a la primera.',
      rubf_imp1: 'No respondiste al imprevisto de la situación.',
      rubf_imp2: 'Reaccionaste al imprevisto, pero no terminaste de resolverlo.',
      rubf_imp3: 'Resolviste el imprevisto con tus propias palabras.',
      rub_marca: 'Tu profe marcó esta frase. Algo hay que cambiar: ¿lo encuentras?',
      rub_marca2: 'Tu profe marcó estas frases. En cada una hay algo que cambiar: ¿lo encuentras?',
      rub_paso: 'Tu próximo paso',
      rub_paso_a: 'Reescribe la frase marcada y tráela a la próxima clase.',
      rub_paso_a2: 'Reescribe las frases marcadas y tráelas a la próxima clase.',
      rub_paso_b: 'Prepara otra respuesta al imprevisto y dila en la próxima clase.',
      rub_paso_c: 'Repasa «Para recordar» de la clase y repite la práctica.',
      rub_paso_d: 'Vas bien: sigue con la próxima clase.',
      rub_puntos: 'Puntos: {a} de {b}',
      com_mensaje: 'Mensaje de tu profe',
      app_titulo: 'Abre tu clase en el navegador',
      app_aviso: 'Estás dentro de otra aplicación (Instagram, Facebook, TikTok…). Ahí Google no deja entrar. Copia el enlace y ábrelo en Chrome o Safari.',
      app_reintentar: 'Volver a intentar',
      app_como: 'Cómo abrirlo en el navegador',
      app_paso1: 'Toca el menú de la aplicación (los tres puntos ⋯ o ⋮, arriba o abajo).',
      app_paso2: 'Elige «Abrir en el navegador», «Abrir en Chrome» o «Abrir en Safari».',
      app_paso3: 'Si no aparece esa opción, copia el enlace, abre Chrome o Safari y pégalo en la barra de direcciones.',
      bloqueada: 'Tu navegador bloqueó la ventana de Google. Pulsa otra vez el botón; si vuelve a pasar, permite las ventanas emergentes para esta página.',
      app_copiar: 'Copiar el enlace',
      app_copiado: 'Enlace copiado. Pégalo en Chrome o Safari.',
      enl_otra: 'Tu cuenta ya está unida a otra ficha de {profe}. Pídele que te dé un solo enlace.',
      enl_propio: 'Este enlace es de tu estudiante y esta es tu cuenta de profe. Envíaselo: lo abre con su propia cuenta de Google.',
      enl_vencido: 'Este enlace ya no funciona',
      enl_vencido_texto: 'Tu profe lo cambió. Pídele el nuevo.',
      hola: 'Hola, {nombre}',
      proxima: 'Tu próxima clase',
      vivo_titulo: 'Tu clase está abierta',
      vivo_texto: '{tablero} con {profe}. Tu profe ya abrió la sala.',
      vivo_entrar: 'Entrar a la clase',
      con: 'con {profe}',
      entrar: 'Entrar a la clase',
      siguientes: 'Después',
      tareas: 'Tus tareas',
      sin_tareas: 'Sin tareas por ahora.',
      hacer: 'Hacer la tarea',
      entregada: 'Entregada · {a}/{b}',
      revisada: 'Revisada por tu profe · {a}/{b}',
      en_curso: 'Tableros que vas trabajando',
      va: 'Vas en la {a} de {b}',
      vistos: 'Tableros vistos',
      sin_vistos: 'Aquí aparecen los tableros de tus clases.',
      dejar: 'Dejar a este profe',
      dejar_texto: 'Dejarás de ver sus clases y sus tareas. Puedes volver con su enlace.',
      dejar_si: 'Sí, dejar a {profe}',
      cta_nombre_p: 'Así te saluda la página y así firmas tus tareas.',
      cta_nombre: 'Tu nombre',
      cta_nombre_a: 'Cambiar tu nombre',
      cta_nombre_falta: 'Escribe tu nombre.',
      cta_cambiar: 'Cambiar',
      cta_escribir: 'Escribir',
      cta_guardar: 'Guardar',
      cta_guardando: 'Guardando…',
      cta_error: 'No se pudo guardar. Revisa tu conexión e inténtalo otra vez.',
      cta_contador: '{a} de {b} caracteres',
      cta_sobre: 'Sobre mí',
      cta_sobre_a: 'Cambiar el texto sobre mí',
      cta_sobre_p: 'Solo lo lee {profe}. Le sirve para preparar clases que hablen de tu vida.',
      cta_sobre_ps: 'Solo lo leen tus profes. Les sirve para preparar clases que hablen de tu vida.',
      cta_sobre_ej: 'Por ejemplo: qué te gusta, para qué aprendes y qué te cuesta más.',
      cta_profe: 'Tu profe',
      cta_ensena: 'Enseña {l}',
      cta_l_es: 'español',
      cta_l_en: 'inglés',
      cta_l_pt: 'portugués',
      cta_y: ' y ',
      cta_google: 'Cuenta de Google',
      cta_salir: 'Cerrar sesión',
      cta_eliminar: 'Eliminar mi cuenta',
      cta_dlg_t: '¿Eliminar tu cuenta?',
      cta_dlg_si: 'Se borra para siempre:',
      cta_dlg_si_x: 'tu nombre, lo que escribiste sobre ti, tus tareas y sus correcciones, tus grabaciones y tu progreso. También desaparece para tu profe, con las notas que tenga sobre ti.',
      cta_dlg_no: 'No se borra:',
      cta_dlg_no_x: 'tu cuenta de Google. Puedes volver a entrar con ella, pero empezarás de cero.',
      cta_dlg_g: 'Google te pedirá elegir tu cuenta para confirmar que eres tú.',
      cta_dlg_conf: 'Confirma tu cuenta en la ventana de Google…',
      cta_dlg_borr: 'Borrando tus datos…',
      cta_e_cerrada: 'Cerraste la ventana de Google y no se borró nada.',
      cta_e_otra: 'Elegiste otra cuenta de Google y no se borró nada. Elige {correo}.',
      cta_e_profe: 'Con esta cuenta también enseñas y no se borró nada. Pide la eliminación a la administración.',
      cta_e_red: 'No pudimos confirmar el borrado. Revisa tu conexión e inténtalo otra vez.',
      cta_falta: 'Tus datos ya se borraron. Falta quitar tu acceso.',
      cta_terminar: 'Terminar',
      cta_fin_t: 'Tu cuenta quedó eliminada',
      cta_fin_x: 'Tus datos se borraron. Si algún día vuelves, tu profe tendrá que invitarte otra vez.',
      cta_fin_b: 'Ir al inicio',
      cancelar: 'Cancelar',
      aviso_vencida: 'Ese enlace ya no sirve, pero ya estás en la clase.',
      mi_perfil: 'Mi clase',
      practicar_nav: 'Practicar',
      'est_presentado': 'Presentado',
      'est_practicado': 'Practicado',
      'est_consolidacion': 'En consolidación',
      'est_consolidado': 'Consolidado',
      'destrezas': 'Tus destrezas',
      'dest_tema1': '1 tema',
      'dest_temas': '{n} temas',
      'est_que': '¿Qué significa cada estado?',
      'est_ayuda': 'Presentado: lo viste en clase. Practicado: entregaste la tarea. En consolidación: ya te salió bien una vez. Consolidado: te sale bien en días distintos o tu profe lo validó.',
      'puedo': 'Lo que ya puedo hacer',
      'hab_interaccion-oral': 'Interacción oral',
      'hab_expresion-oral': 'Expresión oral',
      'hab_comprension-lectora': 'Comprensión lectora',
      'hab_comprension-oral': 'Comprensión oral',
      'hab_expresion-escrita': 'Expresión escrita',
      rep_titulo: 'Repasa tus errores',
      rep_lead: 'Salen de tus tareas. Cada error pasa por tres pasos en días distintos: reconocerlo, completarlo y usarlo en una frase tuya. Ahí queda consolidado.',
      rep_paso1: 'Paso 1 de 3 · Reconócela',
      rep_paso2: 'Paso 2 de 3 · Complétala',
      rep_paso3: 'Paso 3 de 3 · Úsala en otra frase',
      rep_pista: 'Empieza por «{l}» · {n} letras',
      rep_usa_q: 'Escribe una frase nueva, tuya, con «{c}».',
      rep_usa_ej: 'Por ejemplo, sobre tu día, tu ciudad o tu familia.',
      rep_usa_falta: 'Tu frase tiene que llevar «{c}».',
      rep_usa_corta: 'Escribe una frase un poco más larga (al menos 4 palabras).',
      rep_usa_igual: 'Esa es la frase del ejercicio. Inventa otra.',
      rep_usa_bien: 'Bien usada. Ya pasaste los tres pasos con esta forma.',
      rep_cifras: '{a} para hoy · {c} consolidados',
      rep_elige: '¿Cuál es la forma correcta?',
      rep_escribe: 'Escribe la forma correcta',
      rep_comprobar: 'Comprobar',
      rep_siguiente: 'Siguiente',
      rep_bien: 'Correcto.',
      rep_mal: 'Era: {c}',
      rep_fin: 'Acertaste {a} de {b}',
      rep_fin_texto: 'Los que aún no están consolidados vuelven en los próximos días.',
      esc_t: 'Escúchate: antes y ahora',
      esc_intro: 'Tu profe eligió una misión que grabaste el {f}. Grábala otra vez, como te salga hoy.',
      esc_ir: 'Grabar la misión',
      esc_mision: 'La misión',
      esc_grab: 'Graba tu voz. Un minuto como máximo.',
      esc_lista: 'Tu grabación está lista. Puedes oírla o grabarla de nuevo.',
      esc_sin: 'Este navegador no deja grabar. Abre esta página en otro navegador o en tu celular.',
      esc_cierra: 'La grabación de antes se abre cuando guardes la nueva.',
      esc_guardar: 'Guardar y escuchar las dos',
      esc_guardando: 'Guardando tu grabación…',
      esc_fallo: 'Tu grabación no se guardó. Sigue aquí: inténtalo otra vez.',
      esc_antes: 'Antes',
      esc_ahora: 'Ahora',
      esc_cargando: 'Abriendo las grabaciones…',
      esc_noabre: 'No se pudieron abrir las grabaciones.',
      esc_nohay: 'Esta grabación ya no está.',
      esc_preg: '¿Qué dices ahora que antes no podías?',
      esc_cuenta: 'Piénsalo y cuéntaselo a tu profe en la próxima clase.',
      esc_oir: 'Escuchar mis dos grabaciones',
      esc_nada: 'Esta misión ya no está propuesta.',
      rep_volver: 'Volver al inicio',
      rep_nada: 'Hoy no tienes errores por repasar. Vuelve mañana.',
      rep_sin: 'Cuando entregues tareas, aquí repasarás tus errores.',
      rep_ir: 'Repasar mis errores',
      rep_inicio: 'Tienes {n} errores para repasar hoy.',
      rep_inicio1: 'Tienes un error para repasar hoy.',
      rep_paso: '{a} de {b}',
      rep_de: 'De «{t}»',
      nav_inicio: 'Inicio',
      nav_tareas: 'Mis tareas',
      nav_progreso: 'Mi progreso',
      nav_cuenta: 'Mi cuenta',
      nav_vistas: 'Secciones de tu perfil',
      saltar: 'Saltar al contenido',
      ini_sigue: 'Continúa aprendiendo',
      ini_pct: 'Llevas el {p} %',
      ini_practicar: 'Practicar este tema',
      ini_verTareas: 'Ver todas mis tareas',
      ini_correccion: 'Tu profe revisó tu tarea',
      ini_correccion1: 'Ya puedes leer sus comentarios sobre «{tablero}».',
      ini_correccionN: 'Tienes {n} correcciones nuevas para leer.',
      ini_verCom: 'Leer la corrección',
      ini_recom: 'Para practicar hoy',
      ini_recomTexto: 'Repasa «{titulo}» para no olvidarlo.',
      ini_recomLibre: 'Haz un repaso corto de lo que has visto en clase.',
      ini_empezar: 'Para empezar',
      ini_empezarTexto: 'Cuando tu profe te deje una tarea o tengan su primera clase, aparecerá aquí. Mientras tanto, puedes probar las prácticas de tu nivel.',
      ini_empezarBtn: 'Ver las prácticas',
      ini_aprendes: 'Aprendes {idioma} · Nivel {nivel}',
      ini_aprendesSin: 'Aprendes {idioma}',
      idioma_es: 'español', idioma_en: 'inglés', idioma_pt: 'portugués',

      mis_clases: 'Mis clases',
      entrar_titulo: 'Tu perfil',
      entrar_texto: 'Usa tu cuenta de Google. Si es tu primera vez, abre primero el enlace personal que te dio tu profe.',
      entrar_google: 'Entrar con Google',
      sin_perfil: 'Esta cuenta aún no está en ninguna clase',
      sin_perfil_texto: 'Abre el enlace que te dio tu profe para unirte.',
      practicar: 'Practicar por tu cuenta',
      error: 'No se pudo cargar. Revisa tu conexión e inténtalo otra vez.',
      reintentar: 'Volver a intentarlo',
      cifra_clases: 'clases tomadas',
      cifra_temas: 'temas vistos',
      cifra_tareas: 'tareas hechas',
      cifra_aciertos: 'de aciertos',
      de: '{a} de {b}',
      por_hacer: 'Por hacer',
      salir_grab: 'Tu grabación no se ha enviado. Si sales, se pierde. ¿Quieres salir?',
      hechas: 'Hechas',
      repasar_fallos: 'Repasar mis errores',
      repetir_act: 'Repetir actividad',
      ini_seguirP: 'Continúa donde lo dejaste',
      ini_seguirBtn: 'Continuar la práctica',
      ini_meta: 'Tu meta:',
      ini_tareaDe: 'Tarea de {profe}',
      ini_enClase: 'En clase van en la actividad {a} de {b}',
      ini_temaClase: 'En clase están viendo:',
      ini_escribio: '{profe} te escribió',
      ini_sobre: 'Sobre tu tarea de',
      ini_acuerdas: '¿Te acuerdas?',
      ini_verProgreso: 'Ver mi progreso',
      camino: 'Tu camino en {nivel}',
      cam_ayuda: 'Los temas de tu nivel, en orden. Tu profe decide el ritmo en clase.',
      cam_encurso: 'En clase',
      cam_siguiente: 'El siguiente',
      cam_pendiente: 'Más adelante',
      cam_asignado: 'Tarea de tu profe',
      cam_continuar: 'Continuar',
      cam_comenzar: 'Comenzar la tarea',
      cam_practicar: 'Practicar',
      cam_volver: 'Volver a practicar',
      cam_reforzar: 'Reforzar',
      cam_repasar: 'Repasar',
      cam_verObj: 'Ver el objetivo',
      cam_consultar: 'Qué vas a ver',
      cam_objetivo: 'Al terminar podrás:',
      rep_solo: 'Solo los errores de «{t}».',
      sin_tareas_det: 'Cuando tu profe te deje una tarea, aparece aquí.',
      avance: 'Tu avance',
      avance_una: 'Tu primera tarea: {a} %.',
      avance_desc: '{n} tareas: de {a} % a {b} %.',
      manejas: 'Lo que ya manejas',
      manejas_texto: 'Frases de los temas que viste. Las marcadas ya te salen bien.',
      sin_frases: 'Cuando veas tus primeros temas, aquí aparecen sus frases para repasar.',
      dominada: 'Ya te sale',
      mejorar: 'Para mejorar',
      mejorar_texto: 'Tus últimos errores, con la forma correcta.',
      escribiste: 'Escribiste',
      correcto: 'Lo correcto',
      cuesta: 'Lo que más te cuesta: {tipo} ({pct} % de aciertos).',
      sin_mejorar: 'Cuando entregues tareas, aquí verás qué repasar.',
      repasar: 'Repasar',
      tipo_elige: 'elegir la forma correcta', tipo_completa: 'completar', tipo_empareja: 'emparejar', tipo_ordena: 'ordenar', tipo_transforma: 'transformar frases', tipo_sopa: 'la sopa de letras', tipo_crucigrama: 'el crucigrama', tipo_oir: 'entender la grabación', tipo_video: 'entender el video', tipo_clasifica: 'clasificar'
    },
    en: {
      cargando: 'Loading your profile…',
      inv_kicker: 'your class',
      inv_titulo: '{profe} invites you to their class',
      inv_texto: 'Sign in with Google to see your lessons and your homework in one place.',
      inv_google: 'Sign in with Google to join {profe}’s class',
      inv_unirme: 'Join {profe}’s class',
      inv_vencida: 'This link no longer works',
      inv_vencida_texto: 'Ask your teacher for their new link.',
      enl_kicker: 'your progress',
      enl_titulo: 'Hi, {nombre}',
      enl_texto: '{profe} saved your lessons and homework here. Sign in with Google to see your progress and review your topics.',
      enl_google: 'Sign in with Google',
      enl_ver: 'See my progress',
      enl_usado: 'This link was already used with another Google account. Ask your teacher for a new one.',
      rub_claro: 'Clear',
      rub_gram: 'Grammar',
      rub_voc: 'Vocabulary',
      rub_fluidez: 'Fluency',
      rub_pron: 'Pronunciation',
      rub_n1: 'Not yet',
      rub_n2: 'Almost',
      rub_n3: 'Achieved',
      com_escrito: 'Your teacher on your writing',
      com_oral: 'Your teacher on your speaking',
      rub_enc: 'The mission',
      rub_her: 'What we practised in class',
      rub_ent: 'Clarity',
      rub_imp: 'The unexpected part',
      rubf_enc1: 'Several parts of the mission are still missing. Read again what it asked for.',
      rubf_enc2: 'You did almost everything the mission asked; one part is missing.',
      rubf_enc3: 'You did everything the mission asked.',
      rubf_her1: 'You are not yet using what we practised in class where it is needed.',
      rubf_her2: 'You use what we practised in class, but some forms are still not right.',
      rubf_her3: 'You use what we practised in class well.',
      rubf_ent1: 'Your message is hard to follow: try shorter sentences.',
      rubf_ent2: 'Your message is clear, although some sentences need a second read.',
      rubf_ent3: 'Your message is clear on the first read.',
      rubf_imp1: 'You did not respond to the unexpected part of the situation.',
      rubf_imp2: 'You reacted to the unexpected part, but did not fully solve it.',
      rubf_imp3: 'You solved the unexpected part in your own words.',
      rub_marca: 'Your teacher marked this sentence. Something needs to change: can you find it?',
      rub_marca2: 'Your teacher marked these sentences. Something needs to change in each one: can you find it?',
      rub_paso: 'Your next step',
      rub_paso_a: 'Rewrite the marked sentence and bring it to the next class.',
      rub_paso_a2: 'Rewrite the marked sentences and bring them to the next class.',
      rub_paso_b: 'Prepare another answer to the unexpected part and say it in the next class.',
      rub_paso_c: 'Review «Para recordar» from the class and do the practice again.',
      rub_paso_d: 'You are doing well: move on to the next class.',
      rub_puntos: 'Points: {a} of {b}',
      com_mensaje: 'Message from your teacher',
      app_titulo: 'Open your lesson in the browser',
      app_aviso: 'You are inside another app (Instagram, Facebook, TikTok…). Google sign-in does not work there. Copy the link and open it in Chrome or Safari.',
      app_reintentar: 'Try again',
      app_como: 'How to open it in the browser',
      app_paso1: 'Tap the app menu (the three dots ⋯ or ⋮, at the top or bottom).',
      app_paso2: 'Choose “Open in browser”, “Open in Chrome” or “Open in Safari”.',
      app_paso3: 'If that option is not there, copy the link, open Chrome or Safari and paste it in the address bar.',
      bloqueada: 'Your browser blocked the Google window. Press the button again; if it happens again, allow pop-ups for this page.',
      app_copiar: 'Copy the link',
      app_copiado: 'Link copied. Paste it in Chrome or Safari.',
      enl_otra: 'Your account is already linked to another record of {profe}. Ask them for a single link.',
      enl_propio: 'This link belongs to your student and this is your teacher account. Send it to them: they open it with their own Google account.',
      enl_vencido: 'This link no longer works',
      enl_vencido_texto: 'Your teacher changed it. Ask them for the new one.',
      cifra_clases: 'lessons taken',
      cifra_temas: 'topics seen',
      cifra_tareas: 'homework done',
      cifra_aciertos: 'correct',
      de: '{a} of {b}',
      por_hacer: 'To do',
      salir_grab: 'Your recording has not been sent. If you leave, you will lose it. Do you want to leave?',
      hechas: 'Done',
      repasar_fallos: 'Review my mistakes',
      repetir_act: 'Do the activity again',
      ini_seguirP: 'Pick up where you left off',
      ini_seguirBtn: 'Continue the practice',
      ini_meta: 'Your goal:',
      ini_tareaDe: 'Homework from {profe}',
      ini_enClase: 'In class you are on activity {a} of {b}',
      ini_temaClase: 'In class you are working on:',
      ini_escribio: '{profe} wrote to you',
      ini_sobre: 'About your homework on',
      ini_acuerdas: 'Do you remember?',
      ini_verProgreso: 'See my progress',
      camino: 'Your path in {nivel}',
      cam_ayuda: 'The topics of your level, in order. Your teacher sets the pace in class.',
      cam_encurso: 'In class',
      cam_siguiente: 'Next',
      cam_pendiente: 'Later',
      cam_asignado: 'Homework from your teacher',
      cam_continuar: 'Continue',
      cam_comenzar: 'Start the homework',
      cam_practicar: 'Practise',
      cam_volver: 'Practise again',
      cam_reforzar: 'Reinforce',
      cam_repasar: 'Review',
      cam_verObj: 'See the goal',
      cam_consultar: 'What you will see',
      cam_objetivo: 'When you finish you will be able to:',
      rep_solo: 'Only your mistakes from “{t}”.',
      sin_tareas_det: 'When your teacher gives you homework, it shows up here.',
      avance: 'Your progress',
      avance_una: 'Your first homework: {a} %.',
      avance_desc: '{n} homework: from {a} % to {b} %.',
      manejas: 'What you already know',
      manejas_texto: 'Phrases from the topics you saw. The marked ones you already get right.',
      sin_frases: 'When you see your first topics, their phrases show up here to review.',
      dominada: 'Got it',
      mejorar: 'To improve',
      mejorar_texto: 'Your latest mistakes, with the correct form.',
      escribiste: 'You wrote',
      correcto: 'Correct',
      cuesta: 'What you find hardest: {tipo} ({pct} % correct).',
      sin_mejorar: 'When you hand in homework, you will see here what to review.',
      repasar: 'Review',
      tipo_elige: 'choosing the right form', tipo_completa: 'filling in', tipo_empareja: 'matching', tipo_ordena: 'ordering', tipo_transforma: 'transforming sentences', tipo_sopa: 'the word search', tipo_crucigrama: 'the crossword', tipo_oir: 'understanding the recording', tipo_video: 'understanding the video', tipo_clasifica: 'sorting',
      hola: 'Hi, {nombre}',
      proxima: 'Your next lesson',
      vivo_titulo: 'Your lesson is open',
      vivo_texto: '{tablero} with {profe}. Your teacher has opened the room.',
      vivo_entrar: 'Join the lesson',
      con: 'with {profe}',
      entrar: 'Join the lesson',
      siguientes: 'After that',
      tareas: 'Your homework',
      sin_tareas: 'No homework for now.',
      hacer: 'Do the homework',
      entregada: 'Handed in · {a}/{b}',
      revisada: 'Reviewed by your teacher · {a}/{b}',
      en_curso: 'Boards in progress',
      va: 'You are on {a} of {b}',
      vistos: 'Boards covered',
      sin_vistos: 'The boards from your lessons show up here.',
      dejar: 'Leave this teacher',
      dejar_texto: 'You will stop seeing their lessons and homework. You can come back with their link.',
      dejar_si: 'Yes, leave {profe}',
      cta_nombre_p: 'This is how the page greets you and how you sign your homework.',
      cta_nombre: 'Your name',
      cta_nombre_a: 'Change your name',
      cta_nombre_falta: 'Write your name.',
      cta_cambiar: 'Change',
      cta_escribir: 'Write',
      cta_guardar: 'Save',
      cta_guardando: 'Saving…',
      cta_error: 'It could not be saved. Check your connection and try again.',
      cta_contador: '{a} of {b} characters',
      cta_sobre: 'About me',
      cta_sobre_a: 'Change the text about me',
      cta_sobre_p: 'Only {profe} reads it. It helps to prepare lessons about your life.',
      cta_sobre_ps: 'Only your teachers read it. It helps them prepare lessons about your life.',
      cta_sobre_ej: 'For example: what you like, why you are learning and what you find hardest.',
      cta_profe: 'Your teacher',
      cta_ensena: 'Teaches {l}',
      cta_l_es: 'Spanish',
      cta_l_en: 'English',
      cta_l_pt: 'Portuguese',
      cta_y: ' and ',
      cta_google: 'Google account',
      cta_salir: 'Sign out',
      cta_eliminar: 'Delete my account',
      cta_dlg_t: 'Delete your account?',
      cta_dlg_si: 'Erased for good:',
      cta_dlg_si_x: 'your name, what you wrote about yourself, your homework and its corrections, your recordings and your progress. It also disappears for your teacher, along with any notes about you.',
      cta_dlg_no: 'Not erased:',
      cta_dlg_no_x: 'your Google account. You can sign in with it again, but you will start from zero.',
      cta_dlg_g: 'Google will ask you to choose your account to confirm it is you.',
      cta_dlg_conf: 'Confirm your account in the Google window…',
      cta_dlg_borr: 'Erasing your data…',
      cta_e_cerrada: 'You closed the Google window and nothing was erased.',
      cta_e_otra: 'You chose another Google account and nothing was erased. Choose {correo}.',
      cta_e_profe: 'You also teach with this account, so nothing was erased. Ask the administration to delete it.',
      cta_e_red: 'We could not confirm the deletion. Check your connection and try again.',
      cta_falta: 'Your data has been erased. Your sign-in still has to be removed.',
      cta_terminar: 'Finish',
      cta_fin_t: 'Your account has been deleted',
      cta_fin_x: 'Your data was erased. If you ever come back, your teacher will have to invite you again.',
      cta_fin_b: 'Go to the home page',
      cancelar: 'Cancel',
      aviso_vencida: 'That link no longer works, but you’re already in the class.',
      mi_perfil: 'My class',
      practicar_nav: 'Practice',
      'est_presentado': 'Introduced',
      'est_practicado': 'Practised',
      'est_consolidacion': 'Consolidating',
      'est_consolidado': 'Consolidated',
      'destrezas': 'Your skills',
      'dest_tema1': '1 topic',
      'dest_temas': '{n} topics',
      'est_que': 'What does each stage mean?',
      'est_ayuda': 'Introduced: you saw it in class. Practised: you handed in the homework. Consolidating: you got it right once. Consolidated: you get it right on different days or your teacher validated it.',
      'puedo': 'What I can already do',
      'hab_interaccion-oral': 'Spoken interaction',
      'hab_expresion-oral': 'Speaking',
      'hab_comprension-lectora': 'Reading',
      'hab_comprension-oral': 'Listening',
      'hab_expresion-escrita': 'Writing',
      rep_titulo: 'Review your mistakes',
      rep_lead: 'They come from your homework. Each mistake goes through three steps on different days: recognise it, complete it and use it in a sentence of your own. Then it is consolidated.',
      rep_paso1: 'Step 1 of 3 · Recognise it',
      rep_paso2: 'Step 2 of 3 · Complete it',
      rep_paso3: 'Step 3 of 3 · Use it in another sentence',
      rep_pista: 'Starts with “{l}” · {n} letters',
      rep_usa_q: 'Write a new sentence of your own with “{c}”.',
      rep_usa_ej: 'For example, about your day, your city or your family.',
      rep_usa_falta: 'Your sentence needs “{c}”.',
      rep_usa_corta: 'Write a slightly longer sentence (at least 4 words).',
      rep_usa_igual: 'That is the sentence from the exercise. Make up another one.',
      rep_usa_bien: 'Well used. You have done all three steps with this form.',
      rep_cifras: '{a} for today · {c} consolidated',
      rep_elige: 'Which one is correct?',
      rep_escribe: 'Write the correct form',
      rep_comprobar: 'Check',
      rep_siguiente: 'Next',
      rep_bien: 'Correct.',
      rep_mal: 'It was: {c}',
      rep_fin: 'You got {a} out of {b}',
      rep_fin_texto: 'The ones not yet consolidated come back over the next few days.',
      esc_t: 'Listen to yourself: then and now',
      esc_intro: 'Your teacher chose a mission you recorded on {f}. Record it again, the way it comes out today.',
      esc_ir: 'Record the mission',
      esc_mision: 'The mission',
      esc_grab: 'Record your voice. One minute at most.',
      esc_lista: 'Your recording is ready. You can listen to it or record it again.',
      esc_sin: "This browser can't record. Open this page in another browser or on your phone.",
      esc_cierra: 'Your earlier recording opens once you save the new one.',
      esc_guardar: 'Save and listen to both',
      esc_guardando: 'Saving your recording…',
      esc_fallo: "Your recording wasn't saved. It's still here: try again.",
      esc_antes: 'Then',
      esc_ahora: 'Now',
      esc_cargando: 'Opening the recordings…',
      esc_noabre: "The recordings couldn't be opened.",
      esc_nohay: 'This recording is no longer available.',
      esc_preg: "What can you say now that you couldn't say before?",
      esc_cuenta: 'Think about it and tell your teacher in your next class.',
      esc_oir: 'Listen to my two recordings',
      esc_nada: 'This mission is no longer suggested.',
      rep_volver: 'Back to home',
      rep_nada: 'No mistakes to review today. Come back tomorrow.',
      rep_sin: 'Once you hand in homework, you will review your mistakes here.',
      rep_ir: 'Review my mistakes',
      rep_inicio: 'You have {n} mistakes to review today.',
      rep_inicio1: 'You have one mistake to review today.',
      rep_paso: '{a} of {b}',
      rep_de: 'From “{t}”',
      nav_inicio: 'Home',
      nav_tareas: 'My homework',
      nav_progreso: 'My progress',
      nav_cuenta: 'My account',
      nav_vistas: 'Sections of your profile',
      saltar: 'Skip to content',
      ini_sigue: 'Keep learning',
      ini_pct: '{p} % done',
      ini_practicar: 'Practise this topic',
      ini_verTareas: 'See all my homework',
      ini_correccion: 'Your teacher reviewed your homework',
      ini_correccion1: 'You can now read their comments on “{tablero}”.',
      ini_correccionN: 'You have {n} new corrections to read.',
      ini_verCom: 'Read the feedback',
      ini_recom: 'To practise today',
      ini_recomTexto: 'Review “{titulo}” so it sticks.',
      ini_recomLibre: 'Do a short review of what you have seen in class.',
      ini_empezar: 'To get started',
      ini_empezarTexto: 'When your teacher gives you homework or you have your first class, it will show up here. Meanwhile, you can try the practices for your level.',
      ini_empezarBtn: 'See the practices',
      ini_aprendes: 'You are learning {idioma} · Level {nivel}',
      ini_aprendesSin: 'You are learning {idioma}',
      idioma_es: 'Spanish', idioma_en: 'English', idioma_pt: 'Portuguese',

      mis_clases: 'My lessons',
      entrar_titulo: 'Your profile',
      entrar_texto: 'Use your Google account. If it’s your first time, open the personal link your teacher gave you first.',
      entrar_google: 'Sign in with Google',
      sin_perfil: 'This account isn’t in any class yet',
      sin_perfil_texto: 'Open the link your teacher gave you to join.',
      practicar: 'Practice on your own',
      error: 'Couldn’t load. Check your connection and try again.',
      reintentar: 'Try again'
    },
    pt: {
      cargando: 'Carregando seu perfil…',
      inv_kicker: 'sua aula',
      inv_titulo: '{profe} convida você para a aula',
      inv_texto: 'Entre com o Google para ver suas aulas e suas tarefas em um só lugar.',
      inv_google: 'Entrar com o Google para participar da aula de {profe}',
      inv_unirme: 'Participar da aula de {profe}',
      inv_vencida: 'Este link não funciona mais',
      inv_vencida_texto: 'Peça ao seu professor o link novo.',
      enl_kicker: 'seu progresso',
      enl_titulo: 'Oi, {nombre}',
      enl_texto: '{profe} guardou aqui suas aulas e suas tarefas. Entre com o Google para ver seu progresso e revisar os temas.',
      enl_google: 'Entrar com o Google',
      enl_ver: 'Ver meu progresso',
      enl_usado: 'Este link já foi usado com outra conta do Google. Peça um novo ao seu professor.',
      rub_claro: 'Dá para entender',
      rub_gram: 'Gramática',
      rub_voc: 'Vocabulário',
      rub_fluidez: 'Fluência',
      rub_pron: 'Pronúncia',
      rub_n1: 'Ainda não',
      rub_n2: 'Quase',
      rub_n3: 'Conseguiu',
      com_escrito: 'Seu professor sobre a sua escrita',
      com_oral: 'Seu professor sobre a sua fala',
      rub_enc: 'A missão',
      rub_her: 'O que praticamos na aula',
      rub_ent: 'Dá para entender',
      rub_imp: 'O imprevisto',
      rubf_enc1: 'Ainda faltam várias partes da missão. Leia de novo o que ela pedia.',
      rubf_enc2: 'Você fez quase tudo o que a missão pedia; faltou uma parte.',
      rubf_enc3: 'Você fez tudo o que a missão pedia.',
      rubf_her1: 'Você ainda não usa o que praticamos na aula onde é preciso.',
      rubf_her2: 'Você usa o que praticamos na aula, mas algumas formas ainda não saem bem.',
      rubf_her3: 'Você usa bem o que praticamos na aula.',
      rubf_ent1: 'É difícil entender sua mensagem: use frases mais curtas.',
      rubf_ent2: 'Sua mensagem dá para entender, mas algumas frases precisam ser lidas duas vezes.',
      rubf_ent3: 'Sua mensagem se entende de primeira.',
      rubf_imp1: 'Você não respondeu ao imprevisto da situação.',
      rubf_imp2: 'Você reagiu ao imprevisto, mas não chegou a resolvê-lo.',
      rubf_imp3: 'Você resolveu o imprevisto com suas próprias palavras.',
      rub_marca: 'Seu professor marcou esta frase. Algo precisa mudar: você encontra?',
      rub_marca2: 'Seu professor marcou estas frases. Em cada uma, algo precisa mudar: você encontra?',
      rub_paso: 'Seu próximo passo',
      rub_paso_a: 'Reescreva a frase marcada e traga para a próxima aula.',
      rub_paso_a2: 'Reescreva as frases marcadas e traga para a próxima aula.',
      rub_paso_b: 'Prepare outra resposta ao imprevisto e diga na próxima aula.',
      rub_paso_c: 'Revise «Para recordar» da aula e refaça a prática.',
      rub_paso_d: 'Você está indo bem: siga para a próxima aula.',
      rub_puntos: 'Pontos: {a} de {b}',
      com_mensaje: 'Mensagem do seu professor',
      app_titulo: 'Abra sua aula no navegador',
      app_aviso: 'Você está dentro de outro aplicativo (Instagram, Facebook, TikTok…). Ali o Google não deixa entrar. Copie o link e abra no Chrome ou no Safari.',
      app_reintentar: 'Tentar de novo',
      app_como: 'Como abrir no navegador',
      app_paso1: 'Toque no menu do aplicativo (os três pontos ⋯ ou ⋮, em cima ou embaixo).',
      app_paso2: 'Escolha “Abrir no navegador”, “Abrir no Chrome” ou “Abrir no Safari”.',
      app_paso3: 'Se essa opção não aparecer, copie o link, abra o Chrome ou o Safari e cole na barra de endereço.',
      bloqueada: 'Seu navegador bloqueou a janela do Google. Toque no botão de novo; se acontecer outra vez, permita janelas pop-up para esta página.',
      app_copiar: 'Copiar o link',
      app_copiado: 'Link copiado. Cole no Chrome ou no Safari.',
      enl_otra: 'Sua conta já está unida a outra ficha de {profe}. Peça um link só.',
      enl_propio: 'Este link é do seu aluno e esta é a sua conta de professor. Envie para ele: ele abre com a própria conta do Google.',
      enl_vencido: 'Este link não funciona mais',
      enl_vencido_texto: 'Seu professor trocou o link. Peça o novo.',
      cifra_clases: 'aulas feitas',
      cifra_temas: 'temas vistos',
      cifra_tareas: 'tarefas feitas',
      cifra_aciertos: 'de acertos',
      de: '{a} de {b}',
      por_hacer: 'A fazer',
      salir_grab: 'Sua gravação não foi enviada. Se você sair, ela se perde. Quer sair?',
      hechas: 'Feitas',
      repasar_fallos: 'Revisar meus erros',
      repetir_act: 'Repetir a atividade',
      ini_seguirP: 'Continue de onde parou',
      ini_seguirBtn: 'Continuar a prática',
      ini_meta: 'Sua meta:',
      ini_tareaDe: 'Tarefa de {profe}',
      ini_enClase: 'Na aula vocês estão na atividade {a} de {b}',
      ini_temaClase: 'Na aula vocês estão vendo:',
      ini_escribio: '{profe} escreveu para você',
      ini_sobre: 'Sobre a sua tarefa de',
      ini_acuerdas: 'Você se lembra?',
      ini_verProgreso: 'Ver meu progresso',
      camino: 'Seu caminho no {nivel}',
      cam_ayuda: 'Os temas do seu nível, em ordem. Seu professor define o ritmo na aula.',
      cam_encurso: 'Na aula',
      cam_siguiente: 'O próximo',
      cam_pendiente: 'Mais adiante',
      cam_asignado: 'Tarefa do seu professor',
      cam_continuar: 'Continuar',
      cam_comenzar: 'Começar a tarefa',
      cam_practicar: 'Praticar',
      cam_volver: 'Praticar de novo',
      cam_reforzar: 'Reforçar',
      cam_repasar: 'Revisar',
      cam_verObj: 'Ver o objetivo',
      cam_consultar: 'O que você vai ver',
      cam_objetivo: 'Ao terminar você vai poder:',
      rep_solo: 'Só os erros de “{t}”.',
      sin_tareas_det: 'Quando seu professor deixar uma tarefa, ela aparece aqui.',
      avance: 'Seu progresso',
      avance_una: 'Sua primeira tarefa: {a} %.',
      avance_desc: '{n} tarefas: de {a} % a {b} %.',
      manejas: 'O que você já domina',
      manejas_texto: 'Frases dos temas que você viu. As marcadas você já acerta.',
      sin_frases: 'Quando você vir os primeiros temas, as frases aparecem aqui para revisar.',
      dominada: 'Já sabe',
      mejorar: 'Para melhorar',
      mejorar_texto: 'Seus últimos erros, com a forma correta.',
      escribiste: 'Você escreveu',
      correcto: 'O correto',
      cuesta: 'O que mais custa: {tipo} ({pct} % de acertos).',
      sin_mejorar: 'Quando você entregar tarefas, aqui verá o que revisar.',
      repasar: 'Revisar',
      tipo_elige: 'escolher a forma certa', tipo_completa: 'completar', tipo_empareja: 'relacionar', tipo_ordena: 'ordenar', tipo_transforma: 'transformar frases', tipo_sopa: 'o caça-palavras', tipo_crucigrama: 'as palavras cruzadas', tipo_oir: 'entender a gravação', tipo_video: 'entender o vídeo', tipo_clasifica: 'classificar',
      hola: 'Olá, {nombre}',
      proxima: 'Sua próxima aula',
      vivo_titulo: 'Sua aula está aberta',
      vivo_texto: '{tablero} com {profe}. Seu professor já abriu a sala.',
      vivo_entrar: 'Entrar na aula',
      con: 'com {profe}',
      entrar: 'Entrar na aula',
      siguientes: 'Depois',
      tareas: 'Suas tarefas',
      sin_tareas: 'Nenhuma tarefa por enquanto.',
      hacer: 'Fazer a tarefa',
      entregada: 'Entregue · {a}/{b}',
      revisada: 'Corrigida pelo seu professor · {a}/{b}',
      en_curso: 'Quadros em andamento',
      va: 'Você está na {a} de {b}',
      vistos: 'Quadros vistos',
      sin_vistos: 'Os quadros das suas aulas aparecem aqui.',
      dejar: 'Deixar este professor',
      dejar_texto: 'Você deixará de ver as aulas e as tarefas dele. Pode voltar com o link dele.',
      dejar_si: 'Sim, sair da turma de {profe}',
      cta_nombre_p: 'É assim que a página cumprimenta você e que você assina suas tarefas.',
      cta_nombre: 'Seu nome',
      cta_nombre_a: 'Alterar seu nome',
      cta_nombre_falta: 'Escreva seu nome.',
      cta_cambiar: 'Alterar',
      cta_escribir: 'Escrever',
      cta_guardar: 'Salvar',
      cta_guardando: 'Salvando…',
      cta_error: 'Não foi possível salvar. Verifique sua conexão e tente de novo.',
      cta_contador: '{a} de {b} caracteres',
      cta_sobre: 'Sobre mim',
      cta_sobre_a: 'Alterar o texto sobre mim',
      cta_sobre_p: 'Só {profe} lê. Serve para preparar aulas que falem da sua vida.',
      cta_sobre_ps: 'Só seus professores leem. Serve para preparar aulas que falem da sua vida.',
      cta_sobre_ej: 'Por exemplo: do que você gosta, para que aprende e o que acha mais difícil.',
      cta_profe: 'Seu professor',
      cta_ensena: 'Ensina {l}',
      cta_l_es: 'espanhol',
      cta_l_en: 'inglês',
      cta_l_pt: 'português',
      cta_y: ' e ',
      cta_google: 'Conta do Google',
      cta_salir: 'Sair da conta',
      cta_eliminar: 'Excluir minha conta',
      cta_dlg_t: 'Excluir sua conta?',
      cta_dlg_si: 'Apagado para sempre:',
      cta_dlg_si_x: 'seu nome, o que você escreveu sobre si, suas tarefas e as correções, suas gravações e seu progresso. Também desaparece para seu professor, com as anotações sobre você.',
      cta_dlg_no: 'Não é apagado:',
      cta_dlg_no_x: 'sua conta do Google. Você pode entrar com ela de novo, mas vai começar do zero.',
      cta_dlg_g: 'O Google vai pedir que você escolha sua conta para confirmar que é você.',
      cta_dlg_conf: 'Confirme sua conta na janela do Google…',
      cta_dlg_borr: 'Apagando seus dados…',
      cta_e_cerrada: 'Você fechou a janela do Google e nada foi apagado.',
      cta_e_otra: 'Você escolheu outra conta do Google e nada foi apagado. Escolha {correo}.',
      cta_e_profe: 'Com esta conta você também ensina e nada foi apagado. Peça a exclusão à administração.',
      cta_e_red: 'Não conseguimos confirmar a exclusão. Verifique sua conexão e tente de novo.',
      cta_falta: 'Seus dados já foram apagados. Falta remover seu acesso.',
      cta_terminar: 'Terminar',
      cta_fin_t: 'Sua conta foi excluída',
      cta_fin_x: 'Seus dados foram apagados. Se um dia você voltar, seu professor terá de convidar você de novo.',
      cta_fin_b: 'Ir para o início',
      cancelar: 'Cancelar',
      aviso_vencida: 'Esse link não funciona mais, mas você já está na turma.',
      mi_perfil: 'Minha aula',
      practicar_nav: 'Praticar',
      'est_presentado': 'Apresentado',
      'est_practicado': 'Praticado',
      'est_consolidacion': 'Em consolidação',
      'est_consolidado': 'Consolidado',
      'destrezas': 'Suas habilidades',
      'dest_tema1': '1 tema',
      'dest_temas': '{n} temas',
      'est_que': 'O que significa cada etapa?',
      'est_ayuda': 'Apresentado: você viu na aula. Praticado: você entregou a tarefa. Em consolidação: você já acertou uma vez. Consolidado: você acerta em dias diferentes ou seu professor validou.',
      'puedo': 'O que eu já consigo fazer',
      'hab_interaccion-oral': 'Interação oral',
      'hab_expresion-oral': 'Expressão oral',
      'hab_comprension-lectora': 'Compreensão leitora',
      'hab_comprension-oral': 'Compreensão oral',
      'hab_expresion-escrita': 'Expressão escrita',
      rep_titulo: 'Revise seus erros',
      rep_lead: 'Eles vêm das suas tarefas. Cada erro passa por três passos em dias diferentes: reconhecer, completar e usar numa frase sua. Aí fica consolidado.',
      rep_paso1: 'Passo 1 de 3 · Reconheça',
      rep_paso2: 'Passo 2 de 3 · Complete',
      rep_paso3: 'Passo 3 de 3 · Use em outra frase',
      rep_pista: 'Começa com “{l}” · {n} letras',
      rep_usa_q: 'Escreva uma frase nova, sua, com “{c}”.',
      rep_usa_ej: 'Por exemplo, sobre o seu dia, a sua cidade ou a sua família.',
      rep_usa_falta: 'Sua frase precisa ter “{c}”.',
      rep_usa_corta: 'Escreva uma frase um pouco mais longa (pelo menos 4 palavras).',
      rep_usa_igual: 'Essa é a frase do exercício. Invente outra.',
      rep_usa_bien: 'Bem usada. Você completou os três passos com esta forma.',
      rep_cifras: '{a} para hoje · {c} consolidados',
      rep_elige: 'Qual é a forma correta?',
      rep_escribe: 'Escreva a forma correta',
      rep_comprobar: 'Verificar',
      rep_siguiente: 'Próximo',
      rep_bien: 'Certo.',
      rep_mal: 'Era: {c}',
      rep_fin: 'Você acertou {a} de {b}',
      rep_fin_texto: 'Os que ainda não estão consolidados voltam nos próximos dias.',
      esc_t: 'Escute-se: antes e agora',
      esc_intro: 'Seu professor escolheu uma missão que você gravou em {f}. Grave de novo, do jeito que sair hoje.',
      esc_ir: 'Gravar a missão',
      esc_mision: 'A missão',
      esc_grab: 'Grave sua voz. Um minuto no máximo.',
      esc_lista: 'Sua gravação está pronta. Você pode ouvir ou gravar de novo.',
      esc_sin: 'Este navegador não permite gravar. Abra esta página em outro navegador ou no seu celular.',
      esc_cierra: 'A gravação de antes abre quando você salvar a nova.',
      esc_guardar: 'Salvar e ouvir as duas',
      esc_guardando: 'Salvando sua gravação…',
      esc_fallo: 'Sua gravação não foi salva. Ela continua aqui: tente de novo.',
      esc_antes: 'Antes',
      esc_ahora: 'Agora',
      esc_cargando: 'Abrindo as gravações…',
      esc_noabre: 'Não foi possível abrir as gravações.',
      esc_nohay: 'Esta gravação não está mais aqui.',
      esc_preg: 'O que você diz agora que antes não conseguia?',
      esc_cuenta: 'Pense nisso e conte ao seu professor na próxima aula.',
      esc_oir: 'Ouvir minhas duas gravações',
      esc_nada: 'Esta missão não está mais proposta.',
      rep_volver: 'Voltar ao início',
      rep_nada: 'Hoje você não tem erros para revisar. Volte amanhã.',
      rep_sin: 'Quando você entregar tarefas, vai revisar seus erros aqui.',
      rep_ir: 'Revisar meus erros',
      rep_inicio: 'Você tem {n} erros para revisar hoje.',
      rep_inicio1: 'Você tem um erro para revisar hoje.',
      rep_paso: '{a} de {b}',
      rep_de: 'De «{t}»',
      nav_inicio: 'Início',
      nav_tareas: 'Minhas tarefas',
      nav_progreso: 'Meu progresso',
      nav_cuenta: 'Minha conta',
      nav_vistas: 'Seções do seu perfil',
      saltar: 'Pular para o conteúdo',
      ini_sigue: 'Continue aprendendo',
      ini_pct: 'Você já fez {p} %',
      ini_practicar: 'Praticar este tema',
      ini_verTareas: 'Ver todas as minhas tarefas',
      ini_correccion: 'Seu professor corrigiu sua tarefa',
      ini_correccion1: 'Você já pode ler os comentários sobre «{tablero}».',
      ini_correccionN: 'Você tem {n} correções novas para ler.',
      ini_verCom: 'Ler a correção',
      ini_recom: 'Para praticar hoje',
      ini_recomTexto: 'Revise «{titulo}» para não esquecer.',
      ini_recomLibre: 'Faça uma revisão curta do que você viu na aula.',
      ini_empezar: 'Para começar',
      ini_empezarTexto: 'Quando seu professor deixar uma tarefa ou vocês tiverem a primeira aula, ela aparece aqui. Enquanto isso, você pode experimentar as práticas do seu nível.',
      ini_empezarBtn: 'Ver as práticas',
      ini_aprendes: 'Você aprende {idioma} · Nível {nivel}',
      ini_aprendesSin: 'Você aprende {idioma}',
      idioma_es: 'espanhol', idioma_en: 'inglês', idioma_pt: 'português',

      mis_clases: 'Minhas aulas',
      entrar_titulo: 'Seu perfil',
      entrar_texto: 'Use sua conta do Google. Se for sua primeira vez, abra antes o link pessoal que seu professor te deu.',
      entrar_google: 'Entrar com o Google',
      sin_perfil: 'Esta conta ainda não está em nenhuma turma',
      sin_perfil_texto: 'Abra o link que seu professor te deu para entrar.',
      practicar: 'Praticar por conta própria',
      error: 'Não foi possível carregar. Confira sua conexão e tente de novo.',
      reintentar: 'Tentar de novo'
    }
  };
  const lengua = () => { const l = W.LinguasPractica && W.LinguasPractica.apoyo(); return TX[l] ? l : 'es'; };
  const t = (k, v) => String(TX[lengua()][k] != null ? TX[lengua()][k] : TX.es[k]).replace(/\{(\w+)\}/g, (m, p) => (v && p in v ? v[p] : m));

  /* h('div.clase', {attr}, ...hijos): el texto siempre como textContent */
  function h(tag, attrs, ...hijos) {
    const [nombre, ...clases] = tag.split('.');
    const e = D.createElement(nombre);
    if (clases.length) e.className = clases.join(' ');
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'text') e.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : String(v));
    }
    for (const c of hijos.flat()) if (c != null && c !== false) e.append(typeof c === 'string' ? c : c);
    return e;
  }
  const GOOGLE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.4c-.5 2.8-2.1 5.2-4.5 6.8l7.3 5.7c4.3-4 6.9-9.9 6.9-16.5z"/><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-2.9-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.3-5.7c-2 1.4-4.7 2.3-8.6 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';

  /* ---------- estado ---------- */
  let main = null, activo = false, pintarVista = null;
  let turno = 0, visita = 0, ultimo = null;   /* turno: descarta una carga del perfil que ya se dejó atrás; ultimo: { uid, p } lo último pintado */
  function poner(fn) {
    if (!activo) return;
    pintarVista = fn;
    main.textContent = '';
    fn();
    const t1 = main.querySelector('h1');
    if (t1) { t1.tabIndex = -1; t1.focus({ preventScroll: true }); }
  }
  function soltar() {
    activo = false; pintarVista = null; ultimo = null; ponerPista(null); soltarOyentes(); firma = '';
    letra();
    rotularEnlace();
    main.textContent = '';
    if (W.LinguasPractica) W.LinguasPractica.pintar();
  }
  function cargando() {
    pintarVista = () => main.append(h('div.pr-wrap.pr-col.pr-cargando', { 'aria-busy': 'true' }, h('p.pr-muted', { text: t('cargando') })));
    main.textContent = ''; pintarVista();
    W.LA_FB.tarda(main.querySelector('.pr-cargando'), 'pb pb--sec');
  }
  function vistaError(reintento) {
    poner(() => main.append(h('section.pr-wrap.pr-col.perfil', null,
      h('h1.pr-h1', { text: t('error') }),
      h('p', null, h('button.pb.pb--pri', { type: 'button', text: t('reintentar'), onclick: reintento })))));
  }
  /* Auditoría de acceso 4.4: solo un permiso negado quiere decir «no existe / no es tuyo»; cualquier otro fallo de lectura
     sube como error (vista «No se pudo cargar» + «Volver a intentarlo»), nunca como invitación vencida o cuenta sin vincular */
  const soloNegado = valor => e => { if (/permission/i.test((e && (e.code || e.message)) || '')) return valor; throw e; };
  const leerUna = (ref, ms = 15000) => Promise.race([ref.once('value'),
    new Promise((ok, ko) => setTimeout(() => ko(new Error('sin-conexion')), ms))]);
  const sinInvita = () => { try { history.replaceState(null, '', location.pathname); } catch (e) { /* el navegador no lo admite: no es imprescindible */ } };

  /* Navegadores dentro de otras apps (Instagram, Facebook, TikTok, vistas web de Android): Google no deja entrar
     ahí (error disallowed_useragent en su propia página, que la nuestra no ve). Se avisa antes de intentarlo. */
  const EN_APP = /FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|Snapchat|Pinterest|; wv\)/i.test(navigator.userAgent || '');
  /* Auditoría de acceso 4.3: solo si hay una incompatibilidad real (vista web de otra app detectada, o Firebase dice que
     este navegador no sirve para entrar). Copiar enlace, Volver a intentar y los pasos para abrirlo en el navegador. */
  function avisoApp(forzar) {
    if (!EN_APP && !forzar) return null;
    const nota = h('p.perfil__app-ok', { role: 'status' });
    return h('div.perfil__app', { 'data-en-app': '' },
      h('p', null, h('b', { text: t('app_titulo') })),
      h('p', { text: t('app_aviso') }),
      h('div.perfil__acc', null,
        h('button.pb.pb--pri', { type: 'button', 'data-app-copiar': '', text: t('app_copiar'), onclick: () => {
          const url = location.href;
          (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => { nota.textContent = t('app_copiado'); }, () => { nota.textContent = url; });
        } }),
        h('button.pb.pb--sec', { type: 'button', 'data-app-reintentar': '', text: t('app_reintentar'), onclick: () => location.reload() })),
      nota,
      h('details', null, h('summary', { text: t('app_como') }),
        h('ol', null, ['app_paso1', 'app_paso2', 'app_paso3'].map(k => h('li', { text: t(k) })))));
  }
  /* Si Google tuvo que usar la redirección (ventana bloqueada, frecuente en celulares), al volver se termina
     sola la unión que el estudiante ya había pedido: antes tenía que pulsar otra vez y creía que había fallado */
  const PEND = 'la-union-pendiente';
  const pendiente = () => { try { return sessionStorage.getItem(PEND); } catch (e) { return null; } };
  const ponerPendiente = v => { try { v ? sessionStorage.setItem(PEND, v) : sessionStorage.removeItem(PEND); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };
  async function volvioDeGoogle(F) {
    try { if (F.auth.getRedirectResult) await F.auth.getRedirectResult(); return null; }
    catch (e) { console.warn(e); return /^auth\//.test((e && e.code) || '') ? e : null; }
  }

  /* ---------- invitación ---------- */
  async function invitacion() {
    const F = await W.LA.app();
    const errG = await volvioDeGoogle(F);
    const u = await W.LA.usuario();
    const inv = /^[0-9a-z]{12}$/.test(INVITA) ? await leerUna(F.db.ref('invitaciones/' + INVITA)).then(s => s.val()).catch(soloNegado(null)) : null;
    if (!inv || !inv.profe) return vencida(u);
    const conCuenta = !!u && !u.isAnonymous;
    if (conCuenta && await leerUna(F.db.ref('alumnos/' + inv.profe + '/' + u.uid)).then(s => s.exists()).catch(soloNegado(false))) {
      await W.LA_ESPACIO.unirse(INVITA);
      sinInvita();
      return perfil();
    }
    const profe = inv.nombreProfe || '';
    let estado = null, btn = null;
    const unirme = async () => {
      btn.disabled = true; estado.textContent = '';
      ponerPendiente('i:' + INVITA);
      try {
        await W.LA_ESPACIO.unirse(INVITA);
        ponerPendiente(null);
        sinInvita();
        await perfil();
      } catch (e) {
        ponerPendiente(null);
        btn.disabled = false;
        if (e && e.message === 'invitacion-vencida') return vencida();
        console.warn(e);
        estado.textContent = W.LA && W.LA.motivo ? W.LA.motivo(e) : t('error');
      }
    };
    poner(() => {
      btn = h('button.pb.pb--pri.perfil__google', { type: 'button', onclick: unirme });
      if (!conCuenta) btn.insertAdjacentHTML('afterbegin', GOOGLE);
      btn.append(h('span', { text: t(conCuenta ? 'inv_unirme' : 'inv_google', { profe }) }));
      estado = h('p.perfil__estado', { role: 'status' });
      main.append(h('section.pr-wrap.pr-col.perfil.perfil--inv', null,
        h('p.pr-kicker', { text: t('inv_kicker') }),
        h('h1.pr-h1', { text: t('inv_titulo', { profe }) }),
        h('p.pr-lead', { text: t('inv_texto') }),
        avisoApp(),
        h('div.perfil__acc', null, btn),
        estado));
    });
    if (errG) estado.textContent = W.LA.motivo ? W.LA.motivo(errG) : t('error');
    else if (conCuenta && pendiente() === 'i:' + INVITA) unirme();
  }
  /* ---------- enlace personal: entrar con Google y unir la cuenta a la ficha ---------- */
  async function porEnlace() {
    const F = await W.LA.app();
    const errG = await volvioDeGoogle(F);
    let u = await W.LA.usuario();
    if (!u) { await F.auth.signInAnonymously().catch(() => null); u = await W.LA.usuario(); }
    const en = /^[0-9a-z]{16}$/.test(ENLACE) ? await leerUna(F.db.ref('enlaces/' + ENLACE)).then(s => s.val()).catch(soloNegado(null)) : null;
    if (!en || !en.profe) {
      return poner(() => main.append(h('section.pr-wrap.pr-col.perfil', null,
        h('h1.pr-h1', { text: t('enl_vencido') }),
        h('p.pr-lead', { text: t('enl_vencido_texto') }))));
    }
    const conCuenta = !!u && !u.isAnonymous;
    const profe = en.nombreProfe || '';
    let estado = null, btn = null;
    const entrar = async () => {
      btn.disabled = true; estado.textContent = '';
      ponerPendiente('e:' + ENLACE);
      try {
        await W.LA_ESPACIO.unirseConEnlace(ENLACE);
        ponerPendiente(null);
        sinInvita();
        await perfil();
      } catch (e) {
        ponerPendiente(null);
        btn.disabled = false;
        const m = e && e.message;
        if (m === 'enlace-vencido') { estado.textContent = t('enl_vencido_texto'); return; }
        if (m === 'enlace-usado') { estado.textContent = t('enl_usado'); return; }
        if (m === 'otra-ficha') { estado.textContent = t('enl_otra', { profe }); return; }
        if (m === 'enlace-propio') { estado.textContent = t('enl_propio'); return; }
        console.warn(e);
        estado.textContent = W.LA && W.LA.motivo ? W.LA.motivo(e) : t('error');
      }
    };
    poner(() => {
      btn = h('button.pb.pb--pri.perfil__google', { type: 'button', onclick: entrar });
      if (!conCuenta) btn.insertAdjacentHTML('afterbegin', GOOGLE);
      btn.append(h('span', { text: t(conCuenta ? 'enl_ver' : 'enl_google') }));
      estado = h('p.perfil__estado', { role: 'status' });
      main.append(h('section.pr-wrap.pr-col.perfil.perfil--inv', { 'data-enlace': '' },
        h('p.pr-kicker', { text: t('enl_kicker') }),
        h('h1.pr-h1', { text: t('enl_titulo', { nombre: String(en.nombre || '').split(' ')[0] }) }),
        h('p.pr-lead', { text: t('enl_texto', { profe }) }),
        avisoApp(),
        h('div.perfil__acc', null, btn),
        estado));
    });
    if (errG) estado.textContent = W.LA.motivo ? W.LA.motivo(errG) : t('error');
    else if (conCuenta && pendiente() === 'e:' + ENLACE) entrar();
  }

  /* Enlace viejo: quien ya está en una clase ve su perfil con un aviso; los demás, el mensaje y nada más */
  let aviso = '';
  async function vencida(u) {
    if (u === undefined) u = await W.LA.usuario().catch(() => null);
    if (u && !u.isAnonymous && await W.LA_ESPACIO.miPerfil()) {
      aviso = t('aviso_vencida'); sinInvita();
      return perfil();
    }
    poner(() => main.append(h('section.pr-wrap.pr-col.perfil', null,
      h('h1.pr-h1', { text: t('inv_vencida') }),
      h('p.pr-lead', { text: t('inv_vencida_texto') }))));
  }

  /* ---------- perfil ---------- */
  async function perfil() {
    const n = ++turno, sigue = () => activo && n === turno;
    const u = await W.LA.usuario();
    if (!sigue()) return;
    if (!u || u.isAnonymous) return PEDIR ? vistaEntrar() : soltar();
    const p = await W.LA_ESPACIO.miPerfil();
    if (!sigue()) return;
    if (!p) return PEDIR ? vistaSinPerfil() : soltar();
    ponerPista(u.uid);
    await completar(p);
    if (!sigue()) return;
    ultimo = { uid: u.uid, p }; ponerNombre(p.nombre); ponerBaja(false); rotularEnlace();
    poner(() => vistaPerfil(p));
    firma = firmaDe(p);
    vigilar(u.uid, p);
  }
  async function completar(p) {
    const [agenda, tareas, enCurso, repaso] = await Promise.all([W.LA_ESPACIO.miAgenda(), W.LA_ESPACIO.misTareas(),
      W.LA_ESPACIO.miAvance().catch(() => []), W.LA_ESPACIO.miRepaso ? W.LA_ESPACIO.miRepaso().catch(() => ({})) : {}]);
    Object.assign(p, { agenda, tareas, enCurso, repaso });
    /* las frases de «lo que ya manejas» salen de la práctica de cada tablero visto */
    const pr = W.LA_PROGRESO ? W.LA_PROGRESO.calcular({ agenda, tareas, catalogo: W.CATALOGO || [], ahora: Date.now() }) : null;
    if (pr) await Promise.all(pr.vistos.filter(conPractica).map(cargarPractica));
    return p;
  }

  /* ---------- Auditoría de acceso 5.3: el perfil se pone al día solo ----------
     Escucha lo que cambia cuando el profe abre o cierra la sala (clasesDe, clases/<p>/<id>/sala, salas/<id>/cerrada), deja o
     archiva una tarea (tareasDe, tareasPara) o publica una corrección (tareas/<cod>/comentario), y vuelve a leer al volver a
     la pestaña. Solo se repinta si algo cambió de verdad, sin mover el foco ni la altura de la página, y nunca mientras el
     estudiante escribe o hace el repaso (queda pendiente para cuando termine). Si la lectura falla, se conserva lo que se ve. */
  let firma = '', oyentes = [], pendienteAlDia = false, temporizadorAlDia = null, alDiaEnCurso = false, otraVez = false, relojSala = null;
  const firmaDe = p => JSON.stringify([p.nombre, p.sobre, (p.profes || []).map(x => [x.uid, x.ficha, x.nombre, x.idiomas, x.sobre]),
    (p.agenda || []).map(c => [c.id, c.tablero, c.inicio, c.hecha, c.sala, c.salaAbierta]),
    /* la corrección entera: una corrección vieja que el profe edita también cuenta como cambio (§8.3) */
    (p.tareas || []).map(x => [x.tarea, x.entregada, x.comentario || 0, x.aciertos, x.total, x.escucha || 0])]);
  function soltarOyentes() { oyentes.forEach(off => { try { off(); } catch (e) { /* ya estaba quitado: nada que hacer */ } }); oyentes = []; clearTimeout(relojSala); relojSala = null; }
  const terminados = v => JSON.stringify(Object.keys(v || {}).filter(k => v[k] && v[k].de && v[k].paso >= v[k].de).sort());
  async function vigilar(uid, p) {
    soltarOyentes();
    const n = turno;
    let F; try { F = await W.LA.app(); } catch (e) { return; }
    if (!activo || n !== turno) return;
    /* El primer aviso de cada oyente trae el valor de ese momento. Si no es el que se leyó para pintar (cambió en el hueco
       entre leer y escuchar), se vuelve a leer; si no se sabe qué se leyó, también. Los siguientes avisos son cambios. */
    const oir = (ruta, igual) => {
      const ref = F.db.ref(ruta);
      let primera = true;
      const cb = s => {
        if (!primera) return alDia();
        primera = false;
        const v = s && s.val ? s.val() : null;
        const antes = W.LA_ESPACIO.leido ? W.LA_ESPACIO.leido(ruta) : undefined;
        if (igual ? !igual(v) : antes === undefined || antes !== JSON.stringify(v == null ? null : v)) alDia();
      };
      ref.on('value', cb, () => {});
      oyentes.push(() => ref.off('value', cb));
    };
    oir('tareasDe/' + uid);
    (p.profes || []).forEach(x => {
      oir('clasesDe/' + x.ficha + '/' + x.uid);
      if (x.ficha !== uid) oir('tareasPara/' + x.uid + '/' + x.ficha);
      /* el tablero terminado hace aparecer su tarea; pasar de página en clase no vuelve a leer nada */
      const ref = F.db.ref('avance/' + x.uid + '/' + x.ficha);
      let antes = null;
      const cb = s => {
        const ya = terminados(s && s.val ? s.val() : null);
        if (antes !== null ? antes !== ya : JSON.parse(ya).some(k => !(p.enCurso || []).some(y => y.tablero === k && y.de && y.paso >= y.de))) alDia();
        antes = ya;
      };
      ref.on('value', cb, () => {});
      oyentes.push(() => ref.off('value', cb));
    });
    const ahora = Date.now();
    (p.agenda || []).filter(c => c.profe && c.id && (c.salaAbierta || Math.abs(ahora - (c.inicio || 0)) < 12 * 3600 * 1000))
      /* sala: lo pintado («abierta») y «cerrada» no pueden decir cosas opuestas */
      .forEach(c => { oir('clases/' + c.profe + '/' + c.id + '/sala'); if (c.sala) oir('salas/' + c.sala + '/cerrada', v => !(v === true && c.salaAbierta)); });
    /* Todas las entregas, con corrección o sin ella (antes solo las 20 primeras sin corregir): así llega la corrección
       de cualquier tarea y también la que el profe edita después. El tope solo protege de un historial desmedido. */
    (p.tareas || []).filter(x => x.entregada).slice(0, 300).forEach(x => oir('tareas/' + x.tarea + '/comentario'));
    /* Una sala vence a las 12 h sin que nada cambie en la base: a esa hora se vuelve a leer (pestaña abierta mucho tiempo) */
    const vence = (p.agenda || []).filter(c => c.salaAbierta && c.salaVence).map(c => c.salaVence).sort((a, b) => a - b)[0];
    if (vence) relojSala = setTimeout(alDia, Math.min(Math.max(vence - Date.now(), 0) + 1500, 2147000000));
  }
  /* ---------- Auditoría integral §8.2: se cambia solo lo que cambió ----------
     La vista nueva se arma aparte y se compara con la que está en pantalla, nodo por nodo: lo que quedó igual no se toca
     (conserva el foco, los desplegables abiertos y su lugar); solo se reemplaza la tarjeta, la fila o la cifra distinta. */
  const claveNodo = e => e.nodeType !== 1 ? '#' + e.nodeType : e.tagName + '|' +
    [...e.attributes].filter(a => /^data-pf-|^data-en|^data-perfil/.test(a.name)).map(a => a.name + '=' + a.value).join(',') + '|' + (e.getAttribute('class') || '');
  const conTexto = e => [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim());
  function parchar(viejo, nuevo, prof) {
    if (viejo.isEqualNode(nuevo)) return viejo;
    if (prof <= 0 || viejo.nodeType !== 1 || nuevo.nodeType !== 1 || viejo.tagName !== nuevo.tagName || claveNodo(viejo) !== claveNodo(nuevo) ||
        !viejo.firstElementChild || !nuevo.firstElementChild || conTexto(viejo) || conTexto(nuevo)) { viejo.replaceWith(nuevo); return nuevo; }
    /* atributos (menos «open»: el desplegable queda como lo dejó el estudiante) */
    [...viejo.attributes].forEach(a => { if (a.name !== 'open' && !nuevo.hasAttribute(a.name)) viejo.removeAttribute(a.name); });
    [...nuevo.attributes].forEach(a => { if (a.name !== 'open' && viejo.getAttribute(a.name) !== a.value) viejo.setAttribute(a.name, a.value); });
    const libres = [...viejo.children];
    let cursor = viejo.firstElementChild;
    [...nuevo.children].forEach(n => {
      const k = claveNodo(n), i = libres.findIndex(v => claveNodo(v) === k);
      if (i < 0) { viejo.insertBefore(n, cursor); return; }
      const v = libres.splice(i, 1)[0];
      /* un nodo que sigue más adelante se deja donde está (moverlo le quitaría el foco): lo que hay antes de él
         se reubica o se quita después. Solo se mueve el que quedó atrás. */
      const adelante = cursor && (cursor === v || (cursor.compareDocumentPosition(v) & 4));
      const queda = parchar(v, n, prof - 1);
      if (!adelante) viejo.insertBefore(queda, cursor);
      else cursor = queda.nextElementSibling;
    });
    libres.forEach(v => v.remove());
    return viejo;
  }
  function repintarPorPartes(p) {
    const real = main, aparte = D.createElement('div');
    const pintar = () => vistaPerfil(p);
    main = aparte;
    try { pintar(); } finally { main = real; }
    pintarVista = pintar;
    const viejo = real.querySelector(':scope > [data-perfil]'), nuevo = aparte.querySelector(':scope > [data-perfil]');
    if (!viejo || !nuevo || real.children.length !== 1 || aparte.children.length !== 1 ||
        viejo.getAttribute('data-pf-vista') !== nuevo.getAttribute('data-pf-vista')) { real.textContent = ''; real.append(...aparte.childNodes); return false; }
    parchar(viejo, nuevo, 8);
    return true;
  }
  function alDia() { clearTimeout(temporizadorAlDia); temporizadorAlDia = setTimeout(ponerAlDia, 700); }
  const escribiendo = () => { const a = D.activeElement; return !!(a && main && main.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)); };
  async function ponerAlDia() {
    if (!activo || !main) return;
    /* §8.3: un cambio que llega mientras se lee no se pierde: al terminar se comprueba una vez más */
    if (alDiaEnCurso) { otraVez = true; return; }
    if (D.visibilityState === 'hidden' || escribiendo() || enFoco(vista)) { pendienteAlDia = true; return; }
    pendienteAlDia = false; alDiaEnCurso = true;
    try {
      const u = await W.LA.usuario();
      if (!u || u.isAnonymous) return;
      const p = await W.LA_ESPACIO.miPerfil();
      if (!p) return;
      await completar(p);
      const f = firmaDe(p);
      if (f === firma || !activo || escribiendo() || enFoco(vista)) return;
      firma = f; ultimo = { uid: u.uid, p }; ponerNombre(p.nombre); rotularEnlace();
      const y = W.scrollY, enMain = main.contains(D.activeElement);
      repintarPorPartes(p);
      W.scrollTo(0, y);
      /* el foco solo se mueve si lo que lo tenía ya no existe */
      if (enMain && !main.contains(D.activeElement)) { const t1 = main.querySelector('h1'); if (t1) { t1.tabIndex = -1; t1.focus({ preventScroll: true }); } }
      vigilar(u.uid, p);
    } catch (e) { console.warn(e); pendienteAlDia = true; }   /* la lectura falló: se reintenta al volver a la pestaña o al soltar un campo */
    finally { alDiaEnCurso = false; if (otraVez) { otraVez = false; alDia(); } }
  }
  D.addEventListener('visibilitychange', () => { if (D.visibilityState === 'visible' && firma) alDia(); });
  D.addEventListener('focusout', () => { if (pendienteAlDia) setTimeout(() => { if (pendienteAlDia && !escribiendo()) alDia(); }, 300); });
  /* practica/datos/<n>.js define window.PRACTICA[n]; si no llega en 8 s, el panel sigue sin esas frases */
  function cargarPractica(n) {
    if (W.PRACTICA && W.PRACTICA[n]) return Promise.resolve();
    return new Promise(ok => {
      const sc = D.createElement('script');
      sc.src = 'practica/datos/' + n + '.js';
      sc.onload = sc.onerror = () => ok();
      setTimeout(ok, 8000);
      D.head.appendChild(sc);
    });
  }
  const CAT = {};
  (W.CATALOGO || []).forEach(c => { CAT[String(c.archivo || '').replace(/\.html$/, '')] = c; });
  const titulo = n => (CAT[n] && CAT[n].titulo) || n;
  const lenguaDe = n => (CAT[n] && CAT[n].idioma) || 'es';
  const conPractica = n => (W.PRACTICA_INDICE || []).indexOf(n) >= 0;
  const cuando = c => W.LA_ESPACIO.fechaLocal(c.inicio, c.zona);
  const EN_CURSO = 2 * 3600 * 1000;   /* una clase empezada hace menos de 2 h sigue siendo «la próxima» */
  let dejando = null;                 /* uid del profe con la confirmación de «Dejar» abierta */

  /* La clase con la sala abierta va arriba, en su bloque; su tarjeta no repite «Entrar» */
  let vivaActual = null;
  const fotosHechas = {};   /* la foto ya cargada se reutiliza al volver al Inicio: no parpadea */
  function clase(c, grande) {
    return h(grande ? 'div.pf__proxima' : 'li.pf__clase', grande ? { 'data-pf-proxima': '' } : null,
      h('span.pf__cuando', { text: cuando(c) }),
      h('span.pf__tablero', { lang: lenguaDe(c.tablero), text: titulo(c.tablero) }),
      h('span.pf__con', { text: t('con', { profe: c.nombreProfe || '—' }) }),
      c.sala && c.salaAbierta && c !== vivaActual ? h('a.pb.pb--pri.pf__entrar', { href: c.tablero + '.html?sala=' + c.sala, text: t('entrar') }) : null);
  }
  function vistaEntrar() {
    let estado = null, btn = null;
    poner(() => {
      btn = h('button.pb.pb--pri.perfil__google', { type: 'button', onclick: async () => {
        btn.disabled = true; estado.textContent = '';
        try { await W.LA.conGoogle(); await perfil(); }
        catch (e) {
          btn.disabled = false; console.warn(e);
          const c = (e && e.code) || '';
          if (/operation-not-supported-in-this-environment|web-storage-unsupported/.test(c) && !main.querySelector('[data-en-app]')) {
            estado.textContent = ''; btn.closest('.perfil__acc').before(avisoApp(true)); return;
          }
          estado.textContent = /popup-blocked/.test(c) ? t('bloqueada') : W.LA.motivo ? W.LA.motivo(e) : t('error');
        }
      } });
      btn.insertAdjacentHTML('afterbegin', GOOGLE);
      btn.append(h('span', { text: t('entrar_google') }));
      estado = h('p.perfil__estado', { role: 'status' });
      main.append(h('section.pr-wrap.pr-col.perfil', null,
        h('h1.pr-h1', { text: t('entrar_titulo') }),
        h('p.pr-lead', { text: t('entrar_texto') }),
        avisoApp(),
        h('div.perfil__acc', null, btn), estado));
    });
  }
  function vistaSinPerfil() {
    /* sus datos ya se borraron, pero su acceso no: se ofrece terminar */
    if (enBaja()) return poner(() => main.append(h('section.pr-wrap.pr-col.perfil', { 'data-cta-falta': '' },
      h('h1.pr-h1', { text: t('cta_eliminar') }), h('p.pr-lead', { text: t('cta_falta') }),
      h('div.perfil__acc', null, h('button.pb.pb--pri', { type: 'button', text: t('cta_terminar'), onclick: () => preguntarEliminar('') })))));
    poner(() => main.append(h('section.pr-wrap.pr-col.perfil', null,
      h('h1.pr-h1', { text: t('sin_perfil') }),
      h('p.pr-lead', { text: t('sin_perfil_texto') }),
      h('div.perfil__acc', null, h('a.pb.pb--sec', { href: 'estudiantes.html?repaso=1', text: t('practicar') })))));
  }
  /* Gráfica de línea del puntaje de cada tarea (una sola serie, eje rotulado, alternativa en texto) */
  const SVG = 'http://www.w3.org/2000/svg';
  function s(tag, attrs, ...hijos) {
    const e = D.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs || {})) if (v != null) e.setAttribute(k, String(v));
    hijos.flat(Infinity).forEach(c => c != null && e.append(typeof c === 'string' ? D.createTextNode(c) : c));
    return e;
  }
  const fechaCorta = ms => { try { return new Date(ms).toLocaleDateString(lengua() === 'es' ? 'es' : lengua() === 'pt' ? 'pt-BR' : 'en', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } };
  function grafica(serie) {
    const W2 = 420, H = 160, L = 44, R = 14, A = 12, B = 28, n = serie.length;
    const x0 = serie[0].fecha, x1 = serie[n - 1].fecha;
    const X = f => x1 === x0 ? (L + W2 - R) / 2 : L + (W2 - L - R) * (f - x0) / (x1 - x0);
    const Y = v => A + (H - A - B) * (1 - v / 100);
    const desc = t('avance_desc', { n, a: serie[0].pct, b: serie[n - 1].pct });
    return h('figure.pf__graf', null,
      s('svg', { viewBox: `0 0 ${W2} ${H}`, role: 'img', 'aria-labelledby': 'pf-graf-desc', class: 'pf__svg' },
        [0, 50, 100].map(v => [s('line', { x1: L, x2: W2 - R, y1: Y(v), y2: Y(v), class: 'pf__rejilla' }),
          s('text', { x: L - 8, y: Y(v) + 4, 'text-anchor': 'end', class: 'pf__eje' }, v + ' %')]),
        s('polyline', { points: serie.map(d => X(d.fecha) + ',' + Y(d.pct)).join(' '), class: 'pf__linea' }),
        serie.map(d => s('circle', { cx: X(d.fecha), cy: Y(d.pct), r: 5, class: 'pf__punto' },
          s('title', null, fechaCorta(d.fecha) + ' · ' + titulo(d.tablero) + ': ' + d.pct + ' %'))),
        s('text', { x: X(x0), y: H - 8, 'text-anchor': 'start', class: 'pf__eje' }, fechaCorta(x0)),
        s('text', { x: X(x1), y: H - 8, 'text-anchor': 'end', class: 'pf__eje' }, fechaCorta(x1))),
      h('figcaption.pr-muted', { id: 'pf-graf-desc', text: desc }));
  }
  function cifra(clave, valor, rotulo) {
    return h('div.pf__cifra', { 'data-cifra': clave }, h('span.pf__num', { text: valor }), h('span.pf__rot', { text: rotulo }));
  }
  /* ===== Perfil del estudiante en cuatro vistas (revisión del 20-dic-2026) =====
     Inicio · Mis tareas · Practicar (la práctica, en practica.js) · Mi progreso, y Mi cuenta (el círculo de la barra).
     Inicio muestra solo lo que tiene algo que hacer; Mis tareas reúne entregas y correcciones;
     Mi progreso reúne cifras, avance, lo que ya maneja, lo que debe mejorar y sus clases. */
  const VISTAS = ['inicio', 'tareas', 'progreso', 'cuenta'];
  const VALIDAS = VISTAS.concat('repaso', 'escucha');   /* el repaso de errores y «Escúchate» se abren desde Inicio y otras vistas */
  const enFoco = v => v === 'repaso' || v === 'escucha';   /* a mitad de un ejercicio o de una grabación no se repinta */
  let vista = VALIDAS.includes(q.get('v')) ? q.get('v') : 'inicio';
  const urlVista = v => 'estudiantes.html?perfil=1' + (v === 'inicio' ? '' : '&v=' + v);
  /* correcciones ya vistas: se guarda la fecha de la última que abrió (se borra al salir, prefijo la-practica:) */
  const VISTO = 'la-practica:com-visto';
  const comVisto = () => { try { return +localStorage.getItem(VISTO) || 0; } catch (e) { return 0; } };
  const marcarComVisto = ms => { try { if (ms) localStorage.setItem(VISTO, String(ms)); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };
  const fechaCom = x => (x.comentario && x.comentario.fecha) || x.fecha || x.creada || 0;
  function irVista(v, empujar) {
    if (!VALIDAS.includes(v)) v = 'inicio';
    if (v === 'repaso' && vista !== 'repaso') sesionRep = null;
    if (v !== 'repaso') repTarea = null;
    if (v !== 'escucha' && escGrab) { escGrab.parar(); escGrab = null; }   /* lo grabado queda en escSin */
    vista = v;
    if (pendienteAlDia && !enFoco(v)) alDia();
    if (empujar) { try { history.pushState({ pf: v }, '', urlVista(v)); } catch (e) { /* el navegador no lo admite: no es imprescindible */ } }
    if (activo && pintarVista) { main.textContent = ''; pintarVista(); const t1 = main.querySelector('h1'); if (t1) { t1.tabIndex = -1; t1.focus({ preventScroll: true }); } W.scrollTo(0, 0); }
    rotularEnlace();
  }
  /* ---------- Del perfil a la práctica y de vuelta sin recargar (Arley, 27-dic-2026) ----------
     Las dos viven en estudiantes.html, pero los enlaces entre ellas volvían a cargar la página, Firebase y todos los datos.
     Ahora solo cambia el contenido; al volver se pinta al momento lo último leído y se pone al día por detrás. */
  const letra = () => { if (activo) delete D.documentElement.dataset.fuente; else D.documentElement.dataset.fuente = 'arial'; };
  const TITULO = D.title;
  /* sin parámetros, la página es del perfil si aquí hay un estudiante; la práctica deja su marca ({}) en el historial */
  function esDelPerfil(busca, estado) {
    const u = new URLSearchParams(busca);
    if (u.get('perfil') === '1' || u.has('invita') || u.has('enlace')) return true;
    if (['t', 'tema', 'nivel', 'repaso', 'tarea'].some(k => u.get(k))) return false;
    return !!pista() && !(estado && !estado.pf);
  }
  function vistaDeUrl() {
    const v = q.get('v');
    repTarea = COD_T.test(q.get('rt') || '') ? q.get('rt') : null;
    if (v === 'escucha') escCod = COD_T.test(q.get('ec') || '') ? q.get('ec') : null;
    return VALIDAS.includes(v) ? v : 'inicio';
  }
  function dejarPerfil() {
    activo = false; pintarVista = null; turno++; visita++; soltarOyentes(); firma = '';
    pendienteAlDia = false; clearTimeout(temporizadorAlDia);
    if (escGrab) { escGrab.parar(); escGrab = null; }
    main.textContent = '';
  }
  function aplicarUrl(alPerfil) {
    const LP = W.LinguasPractica;
    leerUrl();
    if (!alPerfil) {
      if (activo) dejarPerfil();
      letra(); LP.abrir(); rotularEnlace(); W.scrollTo(0, 0);
      return;
    }
    if (activo) { sesionRep = null; irVista(vistaDeUrl(), false); return; }
    LP.dejar();
    main = main || D.getElementById('pr-app'); activo = true; letra(); D.title = TITULO;
    sesionRep = null; vista = vistaDeUrl();
    if (LP.entrego()) ultimo = null;   /* acaba de entregar: se lee de nuevo, para no enseñar la tarea como pendiente */
    if (ultimo && ultimo.uid === pista() && INVITA == null && ENLACE == null) {
      const { uid, p } = ultimo;
      firma = firmaDe(p); poner(() => vistaPerfil(p)); vigilar(uid, p); alDia();
    } else arrancar();
    rotularEnlace(); W.scrollTo(0, 0);
  }
  W.addEventListener('popstate', e => {
    const alPerfil = esDelPerfil(location.search, history.state);
    /* «Atrás» con una grabación sin enviar: ya no hay recarga que lo pregunte, así que se pregunta aquí */
    if (!activo && W.LinguasPractica.sinEnviar() && !W.confirm(t('salir_grab'))) {
      e.stopImmediatePropagation();
      try { history.pushState({}, '', W.LinguasPractica.aqui()); } catch (er) { /* el navegador no lo admite: sigue en la práctica */ }
      return;
    }
    if (!activo && !alPerfil) return;   /* de una práctica a otra: practica.js */
    e.stopImmediatePropagation(); aplicarUrl(alPerfil);
  });
  /* la entrega terminó de llegar cuando el estudiante ya había vuelto a su perfil */
  W.addEventListener('la-entregada', () => { if (activo && W.LinguasPractica.entrego()) alDia(); });
  /* los enlaces de la fila de arriba cambian de vista sin recargar cuando el perfil ya está en pantalla */
  D.addEventListener('click', e => {
    const a = e.target.closest('[data-pf-v]');
    if (!a || !activo || !pintarVista || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); irVista(a.dataset.pfV, true);
  });
  D.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || !W.LinguasPractica || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname !== location.pathname || !u.search || u.hash) return;
    if (u.searchParams.has('invita') || u.searchParams.has('enlace')) return;
    if (W.LinguasPractica.sinEnviar()) return;   /* hay una grabación sin enviar: el navegador pregunta antes de salir */
    e.preventDefault();
    const alPerfil = esDelPerfil(u.search, null);
    if (activo && a.closest('.pr-nav, .pf-vistas')) W.LinguasPractica.desdeArriba();
    if (!activo) W.LinguasPractica.dejar();   /* guarda dónde iba antes de cambiar la dirección */
    try { history.pushState(alPerfil ? { pf: u.searchParams.get('v') || 'inicio' } : {}, '', u.pathname + u.search); } catch (er) { location.href = u.href; return; }
    aplicarUrl(alPerfil);
  });
  const bloque = (clave, titulo, ...cuerpo) => h('section.pf__sec.pf__bloque', { ['data-pf-' + clave]: '' }, h('h2.pf__h', { text: titulo }), ...cuerpo);
  const enlaceVista = (v, texto) => h('a.pb.pb--sec', { href: urlVista(v), 'data-pf-v': v, text: texto });

  /* ===== Repaso de sus errores (paso 6 de la revisión, 20-dic-2026) =====
     Cada error de sus tareas entregadas es una tarjeta. Sale hoy si nunca la acertó; tras acertarla un día vuelve
     al día siguiente, y tras acertarla en dos días distintos, a los tres días. Acertada en tres días distintos queda
     consolidada y no vuelve. Un fallo la devuelve a cero. Se guarda en estudiantes/<uid>/repaso (espacio.js). */
  const COD_T = /^[0-9a-z]{10}$/;
  const REP_META = 3, REP_ESPERA = [0, 1, 3], DIA = 86400000;
  const claveRep = s => { let a = 5381, b = 52711; for (const ch of s) { const c = ch.codePointAt(0); a = Math.imul(a, 33) ^ c; b = Math.imul(b, 31) ^ c; } return ((a >>> 0).toString(36) + (b >>> 0).toString(36)).slice(0, 14); };
  const diaDe = ms => { const d = new Date(ms); return d.getFullYear() * 10000 + d.getMonth() * 100 + d.getDate(); };
  function tarjetasRepaso(tareas, guardado, ahora) {
    const m = {}, nrm = W.LA_ESPACIO.norm;
    (tareas || []).filter(x => x.entregada).forEach(x => (x.errores || []).forEach(e => {
      const correcto = String((e && e.correcto) || '').trim();
      if (!correcto || correcto.length > 120) return;
      const p = String(e.p || '').trim(), escrito = String(e.escrito || '').trim();
      const k = claveRep(nrm(p) + '|' + nrm(correcto));
      const it = m[k] || (m[k] = { k, p, correcto, escrito: '', tablero: x.tablero, veces: 0, fecha: 0 });
      it.veces++;
      if ((x.fecha || 0) >= it.fecha) { it.fecha = x.fecha || 0; if (escrito && nrm(escrito) !== nrm(correcto)) it.escrito = escrito; }
    }));
    return Object.values(m).map(it => {
      const g = (guardado || {})[it.k] || {};
      it.n = Math.max(0, +g.n || 0); it.t = +g.t || 0;
      it.consolidada = it.n >= REP_META;
      it.toca = !it.consolidada && (!it.t || it.n === 0 || ahora - it.t >= REP_ESPERA[it.n] * DIA - 3 * 3600000);
      return it;
    }).sort((x, y) => (y.toca - x.toca) || (y.veces - x.veces) || (y.fecha - x.fecha));
  }
  const repasoHoy = p => tarjetasRepaso(p.tareas, p.repaso, Date.now()).filter(x => x.toca);
  let sesionRep = null;   /* { lista, i, bien, resp } mientras repasa */
  /* AUD-06 (segunda auditoría): «Repasar mis errores» de una tarea abre SOLO los errores de esa entrega (?v=repaso&rt=<tarea>),
     aunque hoy no les toque; «Repetir actividad» es otra acción (la práctica completa). */
  let repTarea = COD_T.test(q.get('rt') || '') ? q.get('rt') : null;
  function clavesDeTarea(p, cod) {
    const x = (p.tareas || []).find(y => y.tarea === cod), nrm = W.LA_ESPACIO.norm, ks = new Set();
    if (x) (x.errores || []).forEach(e => { const c = String((e && e.correcto) || '').trim(); if (c && c.length <= 120) ks.add(claveRep(nrm(String(e.p || '').trim()) + '|' + nrm(c))); });
    return { x, ks };
  }
  function anotarRep(p, it, ok) {
    const nuevo = ok ? (it.t && diaDe(it.t) === diaDe(Date.now()) ? it.n : it.n + 1) : 0;
    it.n = nuevo; it.t = Date.now();
    p.repaso = Object.assign({}, p.repaso, { [it.k]: { n: nuevo, t: it.t } });
    W.LA_ESPACIO.guardarRepaso(it.k, nuevo).catch(e => console.warn(e));
  }
  /* paso 1: elegir entre su respuesta de entonces y la correcta; el resultado se ve por color en la misma opción */
  const reconoce = it => it.n === 0 && !!it.escrito;
  function opcionesRep(caja, it, alResponder) {
    const ops = claveRep(it.k + 'o') < 'm' ? [it.correcto, it.escrito] : [it.escrito, it.correcto];
    return h('div.pf-rep__ops', { role: 'group', 'aria-label': t('rep_elige') }, ops.map(o => {
      const b = h('button.pf-rep__op', { type: 'button', lang: lenguaDe(it.tablero), text: o, onclick: () => {
        const ok = o === it.correcto;
        b.dataset.r = ok ? 'bien' : 'mal';
        caja.querySelectorAll('.pf-rep__op').forEach(x => { if (!ok && x.textContent === it.correcto) x.dataset.r = 'bien'; x.disabled = true; });
        alResponder(ok, o);
      } });
      return b;
    }));
  }
  function vistaRepaso(p, cab) {
    const todas = tarjetasRepaso(p.tareas, p.repaso, Date.now());
    const cons = todas.filter(x => x.consolidada).length;
    const solo = repTarea ? clavesDeTarea(p, repTarea) : null;
    if (!sesionRep) sesionRep = { lista: solo && solo.x ? todas.filter(x => solo.ks.has(x.k) && !x.consolidada).slice(0, 12) : todas.filter(x => x.toca).slice(0, 8), i: 0, bien: 0, resp: null };
    const S = sesionRep, it = S.lista[S.i];
    const sec = h('section.pr-wrap.pr-col.perfil', { 'data-perfil': '', 'data-pf-vista': 'repaso', 'data-pf-rt': solo && solo.x ? repTarea : null }, ...cab(t('rep_titulo')));
    if (solo && solo.x) sec.append(h('p.pr-muted', { 'data-pf-rep-solo': '', text: t('rep_solo', { t: titulo(solo.x.tablero) }) }));
    main.append(sec);
    if (!todas.length) { sec.append(h('p.pr-muted', { 'data-pf-repaso': '', text: t('rep_sin') }), h('div.perfil__acc', null, enlaceVista('inicio', t('rep_volver')))); return; }
    if (!S.lista.length || S.i >= S.lista.length) {
      sec.append(h('div.pf__bloque', { 'data-pf-repaso': 'fin' },
        S.lista.length ? h('h2.pf__h', { text: t('rep_fin', { a: S.bien, b: S.lista.length }) }) : null,
        h('p.pr-muted', { text: S.lista.length ? t('rep_fin_texto') : t('rep_nada') }),
        h('p.pr-muted', { text: t('rep_cifras', { a: todas.filter(x => x.toca).length, c: cons }) }),
        h('div.perfil__acc', null, h('a.pb.pb--pri', { href: urlVista('inicio'), 'data-pf-v': 'inicio', text: t('rep_volver'), onclick: () => { sesionRep = null; } }))));
      return;
    }
    sec.append(h('p.pr-muted', { text: t('rep_lead') }));
    const tarjeta = h('div.pf-rep', { 'data-pf-repaso': it.k },
      h('p.pf-rep__paso', { text: t('rep_paso', { a: S.i + 1, b: S.lista.length }) + ' · ' + t('rep_de', { t: titulo(it.tablero) }) }),
      it.p ? h('p.pf-rep__p', { lang: lenguaDe(it.tablero), text: it.p }) : null);
    const estado = h('p.pf-rep__estado', { role: 'status' });
    const sig = h('button.pb.pb--pri', { type: 'button', text: t('rep_siguiente'), hidden: S.resp == null,
      onclick: () => { S.i++; S.resp = null; main.textContent = ''; pintarVista(); const b = main.querySelector('.pf-rep button, .pf-rep input, .pb--pri'); if (b) b.focus(); } });
    function responder(ok, texto) {
      if (S.resp != null) return;
      S.resp = { ok, texto }; if (ok) S.bien++;
      anotarRep(p, it, ok);
      estado.textContent = ok ? t('rep_bien') : t('rep_mal', { c: it.correcto });
      estado.dataset.ok = ok ? '1' : '0';
      sig.hidden = false; sig.focus();
    }
    /* AUD3-03 (tercera auditoría): el repaso sube por pasos, uno por día acertado. 1 reconocer (elegir entre su respuesta
       de entonces y la correcta), 2 completar (escribir lo que falta, con pista), 3 usar la forma en una frase nueva suya.
       Solo tras el paso 3 queda consolidada: elegir entre dos ya no basta. Sin respuesta de entonces, empieza en el paso 2. */
    const nrm = W.LA_ESPACIO.norm;
    const modo = it.n >= 2 ? 'usa' : (reconoce(it) ? 'reconoce' : 'completa');
    tarjeta.dataset.paso = modo;
    tarjeta.insertBefore(h('p.pf-rep__nivel', { 'data-rep-paso': modo, text: t(modo === 'reconoce' ? 'rep_paso1' : modo === 'completa' ? 'rep_paso2' : 'rep_paso3') }), tarjeta.children[1] || null);
    if (modo === 'reconoce') {
      tarjeta.append(h('p.pf-rep__q', { text: t('rep_elige') }), opcionesRep(tarjeta, it, responder));
    } else if (modo === 'completa') {
      const campo = h('input.pf-rep__campo', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', lang: lenguaDe(it.tablero), 'aria-label': t('rep_escribe') });
      const comprobar = h('button.pb.pb--sec', { type: 'button', text: t('rep_comprobar'), onclick: () => {
        const v = campo.value.trim(); if (!v) { campo.focus(); return; }
        const C = W.LinguasPractica && W.LinguasPractica.comparar;
        const ok = C ? C(v, it.correcto).ok : nrm(v) === nrm(it.correcto);
        campo.dataset.r = ok ? 'bien' : 'mal'; campo.readOnly = true; comprobar.hidden = true;
        responder(ok, v);
      } });
      campo.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); comprobar.click(); } });
      const c0 = it.correcto.trim();
      tarjeta.append(h('label.pf-rep__q', { text: t('rep_escribe') }),
        h('p.pf-rep__pista', { text: t('rep_pista', { l: c0.charAt(0), n: c0.replace(/\s/g, '').length }) }),
        h('div.pf-rep__fila', null, campo, comprobar));
    } else {
      /* usar: una frase nueva que lleve la forma; se comprueba que la use, que no sea la del ejercicio y que tenga cuerpo */
      const campo = h('textarea.pf-rep__campo.pf-rep__frase', { rows: 2, maxlength: 240, lang: lenguaDe(it.tablero), 'aria-label': t('rep_usa_q', { c: it.correcto }) });
      const aviso = h('p.pf-rep__aviso', { 'aria-live': 'polite' });
      const comprobar = h('button.pb.pb--sec', { type: 'button', text: t('rep_comprobar'), onclick: () => {
        const limpio = x => ' ' + nrm(x).replace(/[^\p{L}\p{N}']+/gu, ' ').trim() + ' ';
        const v = campo.value.trim(), nv = limpio(v), nc = limpio(it.correcto);
        const orig = limpio(String(it.p || '').replace(/_{2,}/g, it.correcto));
        const palabras = nv.trim().split(' ').filter(Boolean).length;
        let falta = null;
        if (!nv.includes(nc)) falta = t('rep_usa_falta', { c: it.correcto });
        else if (nv === orig) falta = t('rep_usa_igual');
        else if (palabras < 4) falta = t('rep_usa_corta');
        if (falta) { aviso.textContent = falta; campo.focus(); return; }
        aviso.textContent = '';
        campo.dataset.r = 'bien'; campo.readOnly = true; comprobar.hidden = true;
        responder(true, v);
        estado.textContent = t('rep_usa_bien');
      } });
      tarjeta.append(h('label.pf-rep__q', { text: t('rep_usa_q', { c: it.correcto }) }),
        h('p.pf-rep__pista', { text: t('rep_usa_ej') }),
        campo, h('div.pf-rep__fila', null, comprobar), aviso);
    }
    tarjeta.append(estado, h('div.perfil__acc', null, sig));
    sec.append(tarjeta);
  }

  /* ===== «Escúchate: antes y ahora» (Arley, 25-dic-2026) =====
     El profe propone regrabar una misión que el estudiante ya grabó. La graba sin oír antes la anterior; al guardarla se
     abren las dos. Sin nota ni puntos: queda una pregunta para hablar en clase. (?perfil=1&v=escucha&ec=<tarea>) */
  let escCod = COD_T.test(q.get('ec') || '') ? q.get('ec') : null, escGrab = null;
  const escSin = {}, escPar = {};   /* grabadas y aún sin guardar; las dos ya leídas */
  const fechaLarga = ms => { try { return new Date(ms).toLocaleDateString(lengua() === 'pt' ? 'pt-BR' : lengua(), { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } };
  const urlEsc = cod => urlVista('escucha') + '&ec=' + cod;
  const enlaceEsc = (sel, x, texto) => h(sel, { href: urlEsc(x.tarea), 'data-pf-esc': x.tarea, text: texto,
    onclick: e => { if (!activo || !pintarVista || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); escCod = x.tarea; irVista('escucha', false);
      try { history.pushState({ pf: 'escucha' }, '', urlEsc(x.tarea)); } catch (er) { /* el navegador no lo admite: no es imprescindible */ } } });
  W.addEventListener('beforeunload', ev => { if (Object.keys(escSin).length || (escGrab && escGrab.ocupado())) { ev.preventDefault(); ev.returnValue = ''; } });
  function vistaEscucha(p, cab) {
    if (escGrab) { escGrab.parar(); escGrab = null; }
    const x = (p.tareas || []).find(y => y.tarea === escCod && y.escucha);
    const sec = h('section.pr-wrap.pr-col.perfil', { 'data-perfil': '', 'data-pf-vista': 'escucha' }, ...cab(t('esc_t')));
    main.append(sec);
    const volver = () => h('div.perfil__acc', null, enlaceVista('inicio', t('rep_volver')));
    if (!x) { sec.append(h('p.pr-muted', { text: t('esc_nada') }), volver()); return; }
    const cod = x.tarea, L = lenguaDe(x.tablero);
    if (x.escucha.hecha) {
      const caja = h('div.pf-esc', { 'data-pf-esc-dos': cod });
      sec.append(h('p.pr-lead', { lang: L, text: titulo(x.tablero) }), caja,
        h('div.pf-esc__preg', null, h('p', { text: t('esc_preg') }), h('p.pr-muted', { text: t('esc_cuenta') })), volver());
      const voz = (k, ms, src) => h('div.pf-esc__voz', { 'data-esc-voz': k }, h('h2.pf__sub', null, h('span', { text: t('esc_' + k) }), h('small', { text: fechaLarga(ms) })),
        src ? h('audio', { controls: true, preload: 'metadata', src, 'aria-label': t('esc_' + k) + ', ' + fechaLarga(ms) }) : h('p.pr-muted', { text: t('esc_nohay') }));
      const ver = () => { const v = escPar[cod]; caja.replaceChildren(voz('antes', x.escucha.fecha, v.antes), voz('ahora', x.escucha.hecha, v.ahora)); };
      const leer = () => {
        caja.replaceChildren(h('p.pr-muted', { role: 'status', text: t('esc_cargando') }));
        W.LA_ESPACIO.dosAudios(cod, x.escucha.quien).then(v => { escPar[cod] = v; ver(); }, e => { console.warn(e);
          caja.replaceChildren(h('p.pr-muted', { role: 'status', text: t('esc_noabre') }), h('button.pb.pb--sec', { type: 'button', text: t('reintentar'), onclick: leer })); });
      };
      if (escPar[cod]) ver(); else leer();
      return;
    }
    const mision = h('p', { 'data-pf-esc-mision': '' });
    const ponerMision = () => {
      const r = ((W.PRACTICA || {})[x.tablero] || {}).reto, c = r && r.consigna;
      /* la última frase de la consigna habla de grabarse al entregar la tarea: aquí sobra */
      mision.textContent = String(c ? c[lengua()] || c.es || c : '').replace(/\s*(Si es una tarea de tu profe|If your teacher assigned it|If this is homework from your teacher|Se for uma tarefa do seu professor),[^.]*\.\s*$/, '');
      mision.hidden = !mision.textContent;
    };
    ponerMision();
    if (mision.hidden && conPractica(x.tablero)) cargarPractica(x.tablero).then(ponerMision);
    const estado = h('p.perfil__estado', { role: 'status' });
    const guardar = h('button.pb.pb--pri', { type: 'button', 'data-pf-esc-guardar': '', text: t('esc_guardar'), hidden: !escSin[cod], onclick: async () => {
      const d = escSin[cod]; if (!d) return;
      guardar.disabled = true; estado.textContent = t('esc_guardando');
      const boton = g.caja.querySelector('button'); if (boton) boton.disabled = true;
      try {
        await W.LA_ESPACIO.guardarEscucha(cod, d);
        delete escSin[cod]; x.escucha.hecha = Date.now(); escGrab = null;
        if (vista === 'escucha' && escCod === cod) { main.textContent = ''; pintarVista(); const t1 = main.querySelector('h1'); if (t1) { t1.tabIndex = -1; t1.focus({ preventScroll: true }); } W.scrollTo(0, 0); }
      } catch (e) { console.warn(e); estado.textContent = t('esc_fallo'); guardar.disabled = false; if (boton) boton.disabled = false; }
    } });
    const g = W.LinguasPractica.grabador({ t: t('esc_grab'), lista: t('esc_lista'), sin: t('esc_sin'), previo: escSin[cod], alCambiar: d => {
      if (d) escSin[cod] = d; else delete escSin[cod];
      guardar.hidden = !d; estado.textContent = '';
      /* cambió de lengua o de vista mientras grababa: lo grabado se conserva y se muestra en la vista actual */
      if (d && g !== escGrab && vista === 'escucha' && escCod === cod && pintarVista) { main.textContent = ''; pintarVista(); }
    } });
    escGrab = g;
    sec.append(h('p.pr-lead', { text: t('esc_intro', { f: fechaLarga(x.escucha.fecha) }) }),
      h('div.pf-esc__mision', null, h('h2.pf__sub', null, h('span', { text: t('esc_mision') + ': ' }), h('span', { lang: L, text: titulo(x.tablero) })), mision),
      g.caja, h('div.perfil__acc', null, guardar), estado, h('p.pr-muted', { text: t('esc_cierra') }));
  }
  function vistaPerfil(p) {
    const pila = (p.nombre || '').split(' ')[0];
    const P = W.LA_PROGRESO.calcular({ agenda: p.agenda, tareas: p.tareas, catalogo: W.CATALOGO || [], ahora: Date.now() });
    const ahora = Date.now();
    const proximas = p.agenda.filter(c => !c.hecha && c.inicio >= ahora - EN_CURSO);
    const vistos = P.vistos;
    const c = P.cifras;
    /* rúbrica de su profe (auditoría PED-08): «Gramática: Casi · Vocabulario: Logrado» */
    const RUBK = { e: ['claro', 'gram', 'voc'], o: ['fluidez', 'gram', 'pron'] };
    const rubLinea = (r, d) => r && r[d] ? h('p.pf__rub', { 'data-pf-rub': d,
      text: RUBK[d].filter(k => r[d][k]).map(k => t('rub_' + k) + ': ' + t('rub_n' + r[d][k])).join(' · ') }) : null;
    const comentarioAntes = x => h('div.pf__com', { 'data-pf-com': '' },
      x.comentario.escrito ? h('p', null, h('b', { text: t('com_escrito') + ': ' }), h('span', { text: x.comentario.escrito })) : null,
      rubLinea(x.comentario.rubrica, 'e'),
      x.comentario.oral ? h('p', null, h('b', { text: t('com_oral') + ': ' }), h('span', { text: x.comentario.oral })) : null,
      rubLinea(x.comentario.rubrica, 'o'));
    /* rúbrica de la misión (Arley, 24-dic-2026): una frase por criterio que dice dónde está, la frase que su profe marcó,
       el próximo paso y, al final y en pequeño, los puntos. Las correcciones anteriores se leen como antes. */
    const CRITM = ['enc', 'her', 'ent', 'imp'];
    const comentario = x => {
      const cm = x.comentario, m = (cm.rubrica && cm.rubrica.m) || null, fr = cm.frases || [];
      const ks = CRITM.filter(k => m && m[k]);
      if (!ks.length && !fr.length) return comentarioAntes(x);
      return h('div.pf__com.pf__com--rub', { 'data-pf-com': '' },
        ks.map(k => h('div.pf__crit', { 'data-pf-crit': k, 'data-n': m[k] },
          h('p.pf__crit-h', null, h('span', { text: t('rub_' + k) }),
            h('span.pf__niv', null, h('span.pf__pts', { 'aria-hidden': 'true' }, [1, 2, 3].map(i => h(i <= m[k] ? 'i.on' : 'i'))), h('span', { text: t('rub_n' + m[k]) }))),
          h('p', { text: t('rubf_' + k + m[k]) }))),
        fr.length ? h('div.pf__marca', { 'data-pf-marca': '' }, fr.map(f => h('q', { lang: lenguaDe(x.tablero), text: f })), h('span', { text: t(fr.length > 1 ? 'rub_marca2' : 'rub_marca') })) : null,
        cm.paso ? h('div.pf__paso', { 'data-pf-paso': cm.paso }, h('b', { text: t('rub_paso') }), h('p', { text: t('rub_paso_' + (cm.paso === 'a' && fr.length > 1 ? 'a2' : cm.paso)) })) : null,
        cm.escrito ? h('div.pf__msj', { 'data-pf-msj': '' }, h('b', { text: t('com_mensaje') }), h('p', { text: cm.escrito })) : null,
        ks.length ? h('p.pf__total', { 'data-pf-puntos': '', text: t('rub_puntos', { a: ks.reduce((s0, k) => s0 + m[k], 0), b: ks.length * 3 }) }) : null);
    };
    const itemTarea = x => h('li.pf__tarea', { 'data-pf-tarea': x.tarea },
      h('span.pf__tablero', { lang: lenguaDe(x.tablero), text: titulo(x.tablero) }),
      h('span.pf__con', { text: t('con', { profe: x.nombreProfe || '—' }) }),
      x.entregada
        /* EST-07: pendiente (botón), entregada, o revisada cuando el profe ya dejó su corrección */
        ? h('span.pf__hecha', { 'data-estado': x.comentario ? 'revisada' : 'entregada', text: t(x.comentario ? 'revisada' : 'entregada', { a: x.aciertos, b: x.total }) })
        : h('a.pb.pb--pri.pf__hacer', { href: 'estudiantes.html?t=' + x.tablero + '&tarea=' + x.tarea, text: t('hacer') }),
      x.entregada && (x.errores || []).some(e => e && e.correcto)
        ? h('a.pf__repasar', { href: urlVista('repaso') + '&rt=' + x.tarea, 'data-pf-rep-tarea': x.tarea,
            onclick: e => { if (!activo || !pintarVista || e.metaKey || e.ctrlKey) return; e.preventDefault(); repTarea = x.tarea; sesionRep = null; vista = 'tareas'; irVista('repaso', false); try { history.pushState({ pf: 'repaso' }, '', urlVista('repaso') + '&rt=' + x.tarea); } catch (er) { /* el navegador no lo admite: no es imprescindible */ } },
            text: t('repasar_fallos') }) : null,
      x.entregada && conPractica(x.tablero)
        ? h('a.pf__repasar', { href: 'estudiantes.html?t=' + x.tablero, 'data-pf-repetir': x.tablero, text: t('repetir_act') }) : null,
      x.escucha ? enlaceEsc('a.pf__repasar', x, t(x.escucha.hecha ? 'esc_oir' : 'esc_ir')) : null,
      x.comentario ? comentario(x) : null);
    /* en el celular las secciones van aquí, arriba del título, y no en la barra (cuenta.css): una sola vez */
    const NAVV = { inicio: 'nav_inicio', tareas: 'nav_tareas', progreso: 'nav_progreso' };
    const aVer = v => h('a', { href: urlVista(v), 'data-pf-v': v, 'aria-current': v === vista ? 'page' : null, text: t(NAVV[v]) });
    const navVistas = () => h('nav.pf-vistas', { 'aria-label': t('nav_vistas') }, aVer('inicio'), aVer('tareas'),
      h('a', { href: 'estudiantes.html?repaso=1', text: t('practicar_nav') }), aVer('progreso'));
    const cab = titulo1 => [navVistas(), aviso ? h('p.perfil__aviso', { role: 'status', 'data-perfil-aviso': '', text: aviso }) : null, h('h1.pr-h1', typeof titulo1 === 'string' ? { text: titulo1 } : null, typeof titulo1 === 'string' ? null : titulo1)];

    if (vista === 'repaso') return vistaRepaso(p, cab);
    if (vista === 'escucha') return vistaEscucha(p, cab);
    const escP = (p.tareas || []).filter(x => x.escucha && !x.escucha.hecha).sort((a, b) => b.escucha.pedida - a.escucha.pedida)[0];
    const pasoRep = repasoHoy(p), hoyRep = pasoRep.length;   /* también lo usa «Mi progreso» */
    /* ---------- Inicio «Tu siguiente paso» (Arley, 25-dic-2026): una acción principal, lo que le escribió su profe,
       un error para recordar ahí mismo y lo que ya puede hacer. Cada bloque solo aparece si tiene algo. ---------- */
    if (vista === 'inicio') {
      const curso = (p.enCurso || []).filter(x => x.paso && x.de && x.paso < x.de).sort((a, b) => (b.t || 0) - (a.t || 0))[0];
      const pend = P.porHacer;
      const nuevas = p.tareas.filter(x => x.comentario && fechaCom(x) > comVisto()).sort((a, b) => fechaCom(b) - fechaCom(a));
      const pilaDe = n => String(n || '').trim().split(/\s+/)[0] || '—';
      /* la práctica que dejó a medias por su cuenta (si es la de una tarea pendiente, manda la tarea) */
      let ultP = null; try { const ep = JSON.parse(localStorage.getItem('la-practica') || '{}'); const u = ep && ep.ult && ep.ult.t; const r = u && ep.p && ep.p[u];
        if (u && conPractica(u) && !(r && r.estado === 'hecho') && !pend.some(x => x.tablero === u)) ultP = u; } catch (e) { /* dato ilegible: se ignora */ }
      /* Auditoría de acceso 5.1/5.3: la clase con la sala abierta va primero, con «Entrar a la clase»; se va al cerrarla */
      const viva = vivaActual = (p.agenda || []).filter(x => x.sala && x.salaAbierta).sort((a, b) => (b.inicio || 0) - (a.inicio || 0))[0] || null;
      const avanceClase = x => h('div.pf-paso__clase', { 'data-pf-sigue': x.tablero },
        h('span.pr-muted', { text: t('ini_enClase', { a: x.paso, b: x.de }) }),
        h('div.pf__barra', { role: 'img', 'aria-label': t('ini_pct', { p: Math.round(100 * x.paso / x.de) }) },
          h('span', { style: 'width:' + Math.round(Math.min(1, x.paso / x.de) * 100) + '%' })));
      const foto = n => {
        if (fotosHechas[n] && !fotosHechas[n].isConnected) return fotosHechas[n];
        const c0 = CAT[n], caja = h('div.pf-paso__foto', { 'aria-hidden': 'true' });
        if (!c0 || !c0.foto) return null;
        const u = (w, q) => c0.foto.split('?')[0] + '?auto=format&fit=crop&w=' + w + '&q=' + (q || 70);
        /* en computador la foto mide 400 px de ancho (perfiles.css) */
        const img = h('img', { alt: '', decoding: 'async', srcset: u(480) + ' 480w, ' + u(800) + ' 800w, ' + u(1200, 60) + ' 1200w, ' + u(1600, 60) + ' 1600w', sizes: '(max-width: 759px) calc(100vw - 40px), 400px', src: u(800) });
        img.addEventListener('error', () => { img.remove(); delete fotosHechas[n]; }, { once: true });
        caja.append(img); fotosHechas[n] = caja; return caja;
      };
      const metaDe = n => { const c0 = CAT[n]; return c0 ? c0.puedo || String(c0.objetivo || '').split(/\. |; /)[0].replace(/\.$/, '') : ''; };
      /* la acción principal: un título, para qué sirve, por dónde van en clase y un solo botón */
      const paso = o => {
        const f = foto(o.n), meta = metaDe(o.n);
        return h('section.pf-paso' + (f ? '' : '.pf-paso--sin'), Object.assign({ 'data-pf-paso1': o.tipo, 'aria-labelledby': 'pf-paso-t' }, o.attrs), f,
          h('div.pf-paso__tx', null,
            h('p.pf-paso__que', { 'data-tipo': o.tipo, text: o.que }),
            h('h2.pf-paso__t', { id: 'pf-paso-t', lang: lenguaDe(o.n), text: titulo(o.n) }),
            o.texto ? h('p', { text: o.texto }) : null,
            meta && !o.texto ? h('p.pf-paso__meta', null, h('span.pr-muted', { text: t('ini_meta') + ' ' }), h('span', { lang: lenguaDe(o.n), text: meta })) : null,
            curso && curso.tablero === o.n ? avanceClase(curso) : null,
            h('div.perfil__acc', null, h('a.pb.pb--pri', { href: o.href, text: o.boton }))));
      };
      /* 1 la tarea de su profe · 2 la práctica a medias · 3 el tema que ven en clase · 4 un tema ya visto, si nada más pide algo */
      const visto = vistos.find(conPractica), T1 = pend[0];
      let principal = null;
      if (T1) principal = paso({ tipo: 'tarea', n: T1.tablero, que: t('ini_tareaDe', { profe: pilaDe(T1.nombreProfe) }), boton: t('hacer'),
        href: 'estudiantes.html?t=' + T1.tablero + '&tarea=' + T1.tarea, attrs: { 'data-pf-pendiente': '', 'data-pf-tarea': T1.tarea } });
      else if (ultP) principal = paso({ tipo: 'seguir', n: ultP, que: t('ini_seguirP'), boton: t('ini_seguirBtn'), href: 'estudiantes.html?t=' + ultP, attrs: { 'data-pf-seguir': ultP } });
      else if (curso && conPractica(curso.tablero)) principal = paso({ tipo: 'curso', n: curso.tablero, que: t('ini_sigue'), boton: t('ini_practicar'), href: 'estudiantes.html?t=' + curso.tablero });
      else if (!hoyRep && visto) principal = paso({ tipo: 'repasar', n: visto, que: t('ini_recom'), texto: t('ini_recomTexto', { titulo: titulo(visto) }), boton: t('ini_practicar'), href: 'estudiantes.html?t=' + visto, attrs: { 'data-pf-practica': '' } });
      /* Quinta auditoría AUD5-07: un estudiante recién llegado ve qué va a aparecer aquí y las prácticas de su nivel */
      else if (!hoyRep && !curso && !vistos.length) principal = h('section.pf-paso', { 'data-pf-practica': '', 'aria-labelledby': 'pf-paso-t' },
        h('div.pf-paso__foto', { 'aria-hidden': 'true' }, h('img', { alt: '', decoding: 'async', src: 'assets/img/hero-estudiante-1100.webp' })),
        h('div.pf-paso__tx', null,
          h('h2.pf-paso__t', { id: 'pf-paso-t', text: t('ini_empezar') }),
          h('p', { text: t('ini_empezarTexto') }),
          h('div.perfil__acc', null, h('a.pb.pb--pri', { href: 'estudiantes.html?repaso=1', 'data-pf-explorar': '', text: t('ini_empezarBtn') }))));
      else if (!hoyRep && !curso) principal = bloque('practica', t('ini_recom'),
        h('p.pr-muted', { text: t('ini_recomLibre') }),
        h('div.perfil__acc', null, h('a.pb.pb--pri', { href: 'estudiantes.html?repaso=1', 'data-pf-explorar': '', text: t('ini_empezarBtn') })));
      const enPaso = T1 ? T1.tablero : ultP || (curso && conPractica(curso.tablero) ? curso.tablero : null);
      const fila = (attrs, rotulo, n, extra, enlace) => h('div.pf-paso__fila', attrs, h('p', null, h('span.pr-muted', { text: rotulo + ' ' }), h('b', { lang: lenguaDe(n), text: titulo(n) })), extra, enlace);
      const enlace = (href, texto) => h('a.pf-enlace', { href, text: texto });
      const aVista = (v, texto) => h('a.pf-enlace', { href: urlVista(v), 'data-pf-v': v, text: texto });
      const otras = [
        pend.length > 1 ? h('p.pf-paso__mas', null, aVista('tareas', t('ini_verTareas') + ' (' + pend.length + ')')) : null,
        T1 && ultP ? fila({ 'data-pf-seguir': ultP }, t('ini_seguirP') + ':', ultP, null, enlace('estudiantes.html?t=' + ultP, t('ini_seguirBtn'))) : null,
        curso && curso.tablero !== enPaso ? fila({}, t('ini_temaClase'), curso.tablero, avanceClase(curso),
          conPractica(curso.tablero) ? enlace('estudiantes.html?t=' + curso.tablero, t('ini_practicar')) : null) : null
      ].filter(Boolean);

      /* lo que le escribió su profe, con sus palabras; si no escribió, se dice que ya la revisó */
      const N1 = nuevas[0], dicho = N1 ? String(N1.comentario.escrito || N1.comentario.oral || '').trim() : '';
      const correccion = N1 ? bloque('correccion', dicho ? t('ini_escribio', { profe: pilaDe(N1.nombreProfe) }) : t('ini_correccion'),
        dicho ? h('blockquote.pf-cita', { text: dicho }) : null,
        h('p.pr-muted', null, dicho ? [h('span', { text: t('ini_sobre') + ' ' }), h('span', { lang: lenguaDe(N1.tablero), text: titulo(N1.tablero) })] : t('ini_correccion1', { tablero: titulo(N1.tablero) })),
        nuevas.length > 1 ? h('p.pr-muted', { text: t('ini_correccionN', { n: nuevas.length }) }) : null,
        h('p', null, aVista('tareas', t('ini_verCom')))) : null;

      /* un error suyo para recordar ahí mismo; los demás, en el repaso */
      const cuantos = hoyRep === 1 ? t('rep_inicio1') : t('rep_inicio', { n: hoyRep });
      const R1 = pasoRep.find(x => reconoce(x) && x.p);
      const repaso = hoyRep ? bloque('repaso', R1 ? t('ini_acuerdas') : t('rep_titulo')) : null;
      if (repaso) {
        if (R1) {
          const estado = h('p.pf-rep__estado', { role: 'status' });
          const caja = h('div.pf-rep.pf-rep--ini', { 'data-pf-rep-ini': R1.k }, h('p.pf-rep__p', { lang: lenguaDe(R1.tablero), text: R1.p }));
          caja.append(opcionesRep(caja, R1, ok => {
            anotarRep(p, R1, ok); sesionRep = null;
            estado.textContent = ok ? t('rep_bien') : t('rep_mal', { c: R1.correcto }); estado.dataset.ok = ok ? '1' : '0';
          }), estado);
          repaso.append(caja);
        }
        repaso.append(h('p.pr-muted', { text: cuantos }), principal ? h('p', null, aVista('repaso', t('rep_ir')))
          : h('div.perfil__acc', null, h('a.pb.pb--pri', { href: urlVista('repaso'), 'data-pf-v': 'repaso', text: t('rep_ir') })));
      }

      /* lo que ya puede hacer: solo temas con evidencia (en consolidación o consolidados) */
      const PG = W.LA_PROGRESO, est0 = PG.estados ? PG.estados(vistos, p.tareas, tarjetasRepaso(p.tareas, p.repaso, Date.now())) : {};
      const logros = vistos.filter(n => (est0[n] === 'consolidacion' || est0[n] === 'consolidado') && metaDe(n)).slice(0, 3);
      const dos = [correccion, repaso].filter(Boolean);
      const bloques = [
        viva ? bloque('envivo', t('vivo_titulo'),
          h('p.pr-muted', { text: t('vivo_texto', { tablero: titulo(viva.tablero), profe: viva.nombreProfe || '—' }) }),
          h('div.perfil__acc', null, h('a.pb.pb--pri', { href: viva.tablero + '.html?sala=' + viva.sala, 'data-pf-entrar-sala': viva.sala, text: t('vivo_entrar') }))) : null,
        principal, ...otras,
        escP ? bloque('escucha', t('esc_t'),
          h('p.pr-muted', { text: t('esc_intro', { f: fechaLarga(escP.escucha.fecha) }) }),
          h('div.perfil__acc', null, enlaceEsc('a.pb.pb--sec', escP, t('esc_ir')))) : null,
        dos.length ? h('div.pf-dos' + (dos.length === 1 ? '.pf-dos--1' : ''), null, dos) : null,
        proximas.length ? bloque('clases', t('proxima'), clase(proximas[0], true),
          proximas.length > 1 ? h('h3.pf__sub', { text: t('siguientes') }) : null,
          proximas.length > 1 ? h('ul.pf__lista', null, proximas.slice(1).map(x => clase(x, false))) : null) : null,
        logros.length ? bloque('logros', t('puedo'),
          h('ul.pf-logros', null, logros.map(n => h('li', { 'data-pf-logro': n, lang: lenguaDe(n) }, h('span', { text: metaDe(n).charAt(0).toLocaleUpperCase() + metaDe(n).slice(1) }), h('span.pr-muted', { text: titulo(n) })))),
          h('p', null, aVista('progreso', t('ini_verProgreso')))) : null
      ].filter(Boolean);
      /* AUD5-07: qué idioma aprende (y su nivel), a la vista desde el primer día */
      const cat0 = T1 && CAT[T1.tablero];
      const idL = P.idioma || (cat0 && cat0.idioma) || '', nvL = P.nivel || (cat0 && cat0.nivel) || '';
      const idiomaM = TX.es['idioma_' + idL] ? t('idioma_' + idL) : '';
      const aprende = idiomaM ? h('p.pr-muted.pf__aprende', { 'data-pf-aprende': '', text: nvL ? t('ini_aprendes', { idioma: idiomaM, nivel: nvL }) : t('ini_aprendesSin', { idioma: idiomaM }) }) : null;
      /* el saludo va sobre la franja azul y lo primero que toca hacer, en la hoja que sobresale (Arley, 31-dic-2026) */
      const [vistasIni, ...saludoIni] = cab([t('hola', { nombre: '\u0001' }).split('\u0001')[0], h('em', { text: pila })]);
      if (principal) principal.classList.add('hoja');
      if (bloques[0]) bloques[0].classList.add('hoja');
      main.append(h('section.pr-wrap.pr-col.perfil', { 'data-perfil': '', 'data-pf-vista': 'inicio' }, vistasIni, h('div.franja', null, ...saludoIni, aprende), ...bloques));
      return;
    }

    /* ---------- Mis tareas: por hacer, y entregadas con la corrección de su profe ---------- */
    if (vista === 'tareas') {
      const ult = Math.max(0, ...p.tareas.filter(x => x.comentario).map(fechaCom));
      marcarComVisto(ult);
      main.append(h('section.pr-wrap.pr-col.perfil', { 'data-perfil': '', 'data-pf-vista': 'tareas' }, ...cab(t('nav_tareas')),
        h('div', { 'data-pf-tareas': '' }, p.tareas.length ? [
          P.porHacer.length ? bloque('porhacer', t('por_hacer'), h('ul.pf__lista', null, P.porHacer.map(itemTarea))) : null,
          P.hechas.length ? bloque('hechas', t('hechas'), h('ul.pf__lista', null, P.hechas.map(itemTarea))) : null]
          : h('p.pr-muted', { text: t('sin_tareas_det') }))));
      return;
    }

    /* ---------- Mi cuenta: una fila por dato (Arley, 27-dic-2026); piezas en assets/cuenta.js ---------- */
    if (vista === 'cuenta') {
      const C = W.LA_CUENTA, profes = p.profes || [], uno = profes.length === 1 ? profes[0].nombre || t('cta_profe') : null;
      const txt = (aria, mas) => Object.assign({ cambiar: t('cta_cambiar'), escribir: t('cta_escribir'), guardar: t('cta_guardar'), cancelar: t('cancelar'), guardando: t('cta_guardando'),
        error: t('cta_error'), cuenta: (a, b) => t('cta_contador', { a, b }), aria: t(aria) }, mas);
      const guardar = campo => async v => {
        await W.LA_ESPACIO.guardarMiCuenta({ [campo]: v });
        p[campo] = v; firma = firmaDe(p);
        if (campo === 'nombre') { ponerNombre(v); rotularEnlace(); }
      };
      const lenguas = l => l.map(x => t('cta_l_' + x)).join(', ').replace(/, ([^,]*)$/, t('cta_y') + '$1');
      const filaProfe = x => {
        const abierta = dejando === x.uid;
        const f = C.fila({ clave: 'profe', titulo: t('cta_profe'), abierta,
          valor: [h('p.cta-dato', null, x.nombre || '—', (x.idiomas || []).length ? h('span.cta-sec', { text: ' · ' + t('cta_ensena', { l: lenguas(x.idiomas) }) }) : null),
            abierta ? h('div.pf__dejar', { role: 'group' }, h('p', { text: t('dejar_texto') }),
              h('div.cta-pie', null,
                h('button.btn.btn--sm.cta-borrar', { type: 'button', text: t('dejar_si', { profe: x.nombre || '' }), onclick: () => dejar(x) }),
                h('button.btn.btn--secondary.btn--sm', { type: 'button', 'data-pf-no': '', text: t('cancelar'), onclick: () => { dejando = null; repintarYFoco('[data-pf-profe="' + x.uid + '"] .cta-cambiar'); } })))
              : x.sobre ? h('p.cta-bio', { text: x.sobre }) : null],
          accion: abierta ? null : C.accion(t('dejar'), t('dejar') + ': ' + (x.nombre || ''), () => { dejando = x.uid; repintarYFoco('[data-pf-profe="' + x.uid + '"] [data-pf-no]'); }, '.cta-cambiar--gris') });
        f.setAttribute('data-pf-profe', x.uid); return f;
      };
      main.append(h('section.pr-wrap.pr-col.perfil.cta-vista', { 'data-perfil': '', 'data-pf-vista': 'cuenta' }, ...cab(t('nav_cuenta')),
        h('div.cta', null,
          C.editable({ clave: 'nombre', nombre: true, titulo: t('cta_nombre'), para: t('cta_nombre_p'), valor: p.nombre || '', max: 60, guardar: guardar('nombre'), txt: txt('cta_nombre_a', { vacio: t('cta_nombre_falta') }) }),
          C.editable({ clave: 'sobre', titulo: t('cta_sobre'), para: uno ? t('cta_sobre_p', { profe: uno }) : t('cta_sobre_ps'), valor: p.sobre || '', max: 300, largo: true, ejemplo: t('cta_sobre_ej'),
            guardar: guardar('sobre'), txt: txt('cta_sobre_a') }),
          ...profes.map(filaProfe),
          C.fila({ clave: 'acceso', titulo: t('cta_google'), valor: h('p.cta-dato', { text: p.correo || '' }),
            accion: h('button.btn.btn--secondary.btn--sm.cta-salir', { type: 'button', 'data-salir-est': '', text: t('cta_salir') }) }),
          C.filaEliminar(t('cta_eliminar'), () => preguntarEliminar(p.correo)))));
      return;
    }

    /* ---------- Mi progreso ---------- */
    /* paso 7: estado de cada tema por evidencia (presentado → consolidado) y su resumen por destreza */
    const temasEst = vistos.concat((p.enCurso || []).map(x => x.tablero).filter(n => n && vistos.indexOf(n) < 0));   /* el que va trabajando con su profe ya está presentado */
    const est = W.LA_PROGRESO.estados ? W.LA_PROGRESO.estados(temasEst, p.tareas, tarjetasRepaso(p.tareas, p.repaso, Date.now())) : null;
    const dest = est ? W.LA_PROGRESO.destrezas(est, W.CATALOGO || []) : {};
    const chipEst = n => est && est[n] ? h('span.pf-est', { 'data-e': est[n], text: t('est_' + est[n]) }) : null;
    const puedo = est ? vistos.filter(n => (est[n] === 'consolidacion' || est[n] === 'consolidado') && CAT[n] && CAT[n].objetivo) : [];
    const manejas = W.LA_PROGRESO.manejas(vistos, W.PRACTICA || {}, p.tareas, W.CATALOGO || [], est);
    const mej = W.LA_PROGRESO.mejorar(p.tareas);
    const serie = W.LA_PROGRESO.serie(p.tareas);
    const enCursoL = (p.enCurso || []).filter(x => x.paso && x.de);
    /* «Tu camino» (rutas de aprendizaje, 21-dic-2026): los temas de su nivel en orden, dónde va y cuál sigue */
    function caminoBloque() {
      const PG = W.LA_PROGRESO; if (!PG.ruta || !P.nivel) return null;
      const l = PG.ruta({ catalogo: W.CATALOGO || [], nivel: P.nivel, idioma: P.idioma, publico: P.publico, est: est || {}, enCurso: (p.enCurso || []).filter(x => !(x.paso && x.de && x.paso >= x.de)).map(x => x.tablero) });
      if (!l.length) return null;
      const LBL = { consolidado: 'est_consolidado', consolidacion: 'est_consolidacion', practicado: 'est_practicado', presentado: 'est_presentado', encurso: 'cam_encurso', siguiente: 'cam_siguiente', pendiente: 'cam_pendiente' };
      /* AUD3-08 (tercera auditoría): cada tema trae UNA acción según su estado, sin pasar por encima del profe:
         lo que el profe asignó (una tarea pendiente) va primero; la práctica solo se abre en temas ya vistos en clase;
         los temas que vienen solo se consultan (objetivo y de qué trata), no se empiezan por cuenta propia. */
      const tareaDe = n => (P.porHacer || []).find(x => x.tablero === n);
      const conErrores = n => p.tareas.filter(x => x.tablero === n && x.entregada && (x.errores || []).length).sort((a, b) => (b.fecha || 0) - (a.fecha || 0))[0];
      const previsto = n => { const c = CAT[n]; if (!c) return null; const L = lengua();
        const nota = (L === 'en' && c.notaEn) || (L === 'pt' && c.notaPt) || c.nota, obj = c.puedo || c.objetivo;
        return [nota ? h('p', { text: nota }) : null, obj ? h('p', null, h('b', { text: t('cam_objetivo') + ' ' }), h('span', { lang: lenguaDe(n), text: obj })) : null]; };
      const accion = x => {
        const n = x.tablero, tk = tareaDe(n), ir = (txt, href, k) => h('a.pb.pb--sec.pf-camino__acc', { href, 'data-cam-acc': k, text: txt });
        if (tk) return ir(x.estado === 'siguiente' || x.estado === 'pendiente' ? t('cam_comenzar') : t('cam_continuar'), 'estudiantes.html?t=' + n + '&tarea=' + tk.tarea, 'tarea');
        if (x.estado === 'siguiente' || x.estado === 'pendiente') {
          const d = previsto(n); if (!d || !d.some(Boolean)) return null;
          return h('details.pf-camino__ver', { 'data-cam-acc': x.estado === 'siguiente' ? 'objetivo' : 'consultar' },
            h('summary', { text: x.estado === 'siguiente' ? t('cam_verObj') : t('cam_consultar') }), h('div.pf-camino__prev', null, ...d));
        }
        if (x.estado === 'consolidacion') { const tr = conErrores(n);
          if (tr) return ir(t('cam_reforzar'), urlVista('repaso') + '&rt=' + tr.tarea, 'reforzar'); }
        if (!conPractica(n)) return null;
        const k = { encurso: 'cam_continuar', presentado: 'cam_practicar', practicado: 'cam_volver', consolidacion: 'cam_reforzar', consolidado: 'cam_repasar' }[x.estado];
        return k ? ir(t(k), 'estudiantes.html?t=' + n, x.estado) : null;
      };
      return bloque('camino', t('camino', { nivel: P.nivel }),
        h('p.pr-muted', { text: t('cam_ayuda') }),
        h('ol.pf-camino', null, l.map((x, i) => {
          const acc = accion(x), abierto = x.estado !== 'siguiente' && x.estado !== 'pendiente';
          return h('li.pf-camino__paso', { 'data-e': x.estado, 'data-cam': x.tablero },
            h('span.pf-camino__n', { 'aria-hidden': 'true', text: String(i + 1) }),
            h('span.pf-camino__t', null, h('span', { lang: lenguaDe(x.tablero), text: titulo(x.tablero) }),
              abierto && CAT[x.tablero] && (CAT[x.tablero].puedo || CAT[x.tablero].objetivo) ? h('span.pf-camino__o', { lang: lenguaDe(x.tablero), text: CAT[x.tablero].puedo || CAT[x.tablero].objetivo }) : null),
            (x.estado === 'siguiente' || x.estado === 'pendiente') && tareaDe(x.tablero)
              ? h('span.pf-est.pf-camino__e', { 'data-e': 'siguiente', 'data-cam-asignado': '', text: t('cam_asignado') })
              : h('span.pf-est.pf-camino__e', { 'data-e': x.estado, text: t(LBL[x.estado]) }),
            acc ? h('div.pf-camino__accion', null, acc) : null);
        })));
    }
    main.append(h('section.pr-wrap.pr-col.perfil', { 'data-perfil': '', 'data-pf-vista': 'progreso' }, ...cab(t('nav_progreso')),
      h('div.pf__cifras', { 'data-pf-cifras': '' },
        cifra('clases', String(c.clases), t('cifra_clases')),
        cifra('temas', String(c.temas), t('cifra_temas')),
        cifra('tareas', c.tareasTotal ? t('de', { a: c.tareasHechas, b: c.tareasTotal }) : '0', t('cifra_tareas')),
        cifra('aciertos', c.aciertos == null ? '—' : c.aciertos + ' %', t('cifra_aciertos'))),
      caminoBloque(),
      Object.keys(dest).length ? bloque('destrezas', t('destrezas'),
        h('ul.pf-dest', null, Object.keys(dest).map(k => h('li.pf-dest__fila', null,
          h('span.pf-dest__h', { text: t('hab_' + k) }),
          h('span.pf-dest__n', { text: dest[k].temas === 1 ? t('dest_tema1') : t('dest_temas', { n: dest[k].temas }) }),
          h('span.pf-dest__est', null, W.LA_PROGRESO.ESTADOS.slice().reverse().filter(e => dest[k][e]).map(e =>
            h('span.pf-est', { 'data-e': e, text: dest[k][e] + ' ' + t('est_' + e).toLowerCase() })))))),
        h('details.pf-ayuda', null, h('summary', { text: t('est_que') }), h('p.pr-muted', { text: t('est_ayuda') }))) : null,
      puedo.length ? bloque('puedo', t('puedo'), h('ul.pf__frases', null, puedo.map(n => h('li.pf__frase.pf__frase--ok', null,
        h('span', { lang: lenguaDe(n), text: (x => x.charAt(0).toUpperCase() + x.slice(1))(CAT[n].puedo || CAT[n].objetivo) }),
        h('span.pf__ok', { text: titulo(n) }))))) : null,
      serie.length >= 2 ? bloque('serie', t('avance'), grafica(serie)) : null,
      bloque('manejas', t('manejas'), manejas.length
        ? [h('p.pr-muted', { text: t('manejas_texto') }),
           h('ul.pf__frases', null, manejas.map(x => h('li.pf__frase' + (x.dominada ? '.pf__frase--ok' : ''), null,
             h('q', { lang: lenguaDe(x.tablero), text: x.frase }),
             x.dominada ? h('span.pf__ok', { text: t('dominada') }) : null)))]
        : h('p.pr-muted', { text: t('sin_frases') })),
      bloque('mejorar', t('mejorar'), mej.errores.length || mej.tipo
        ? [mej.errores.length ? h('p.pr-muted', { text: t('mejorar_texto') }) : null,
           mej.errores.length ? h('ul.pf__errores', null, mej.errores.map(e => h('li.pf__error', null,
             h('span.pf__mal', null, h('span.visually-hidden', { text: t('escribiste') + ': ' }), h('del', { lang: lenguaDe(e.tablero), text: e.escrito || '—' })),
             h('span.pf__bien', null, h('span.visually-hidden', { text: t('correcto') + ': ' }), h('ins', { lang: lenguaDe(e.tablero), text: e.correcto }))))) : null,
           mej.tipo ? h('p.pf__cuesta', { text: t('cuesta', { tipo: TX.es['tipo_' + mej.tipo.tipo] ? t('tipo_' + mej.tipo.tipo) : mej.tipo.tipo, pct: mej.tipo.pct }) }) : null,
           hoyRep ? h('div.perfil__acc', null, enlaceVista('repaso', t('rep_ir'))) : null]
        : h('p.pr-muted', { text: t('sin_mejorar') })),
      /* Mis clases: los tableros que va trabajando (lo guarda avance.js) y los que ya vio, en un solo bloque */
      bloque('clases-vistas', t('mis_clases'), vistos.length || enCursoL.length
        ? [enCursoL.length ? h('ul.pf__lista', { 'data-pf-encurso': '' }, enCursoL.map(x => h('li.pf__curso', null,
            h('span.pf__curso-t', { lang: lenguaDe(x.tablero), text: titulo(x.tablero) + ' ' }, chipEst(x.tablero)),
            h('div.pf__barra', { role: 'img', 'aria-label': t('va', { a: x.paso, b: x.de }) },
              h('span', { style: 'width:' + Math.round(Math.min(1, x.paso / x.de) * 100) + '%' })),
            h('span.pr-muted', { text: t('va', { a: x.paso, b: x.de }) })))) : null,
          ...Object.keys(P.vistosPorNivel).map(nv => {
            const v = P.vistosPorNivel[nv];
            return h('div.pf__nivel', null,
              h('p.pf__nivel-cab', null, h('b', { text: nv }), ' ', h('span.pr-muted', { text: t('de', { a: v.vistos.length, b: v.total }) })),
              h('div.pf__barra', { role: 'presentation' }, h('span', { style: 'width:' + Math.round(100 * v.vistos.length / Math.max(1, v.total)) + '%' })));
          }),
          vistos.length ? h('ul.pf__vistos', { 'data-pf-vistos': '' }, vistos.map(n => h('li', null, conPractica(n)
            ? h('a', { href: 'estudiantes.html?t=' + n, lang: lenguaDe(n), text: titulo(n) })
            : h('span', { lang: lenguaDe(n), text: titulo(n) }), chipEst(n)))) : null]
        : h('p.pr-muted', { text: t('sin_vistos') }))));
  }
  function repintarYFoco(sel) {
    main.textContent = ''; pintarVista();
    const e = main.querySelector(sel); if (e) e.focus();
  }
  /* ---------- Eliminar la cuenta (Arley, 27-dic-2026: «Se borra todo») ----------
     1 confirmar con Google (directo desde el clic, para que no se bloquee la ventana) · 2 borrar todos sus datos de una sola
     vez · 3 quitar el acceso. Si se corta entre 2 y 3, la marca «la-baja» permite terminar, también al volver a entrar. */
  const BAJA = 'la-baja';
  const enBaja = () => { try { return localStorage.getItem(BAJA) === '1'; } catch (e) { return false; } };
  const ponerBaja = v => { try { v ? localStorage.setItem(BAJA, '1') : localStorage.removeItem(BAJA); } catch (e) { /* sin almacenamiento del navegador: se sigue sin guardar */ } };
  function preguntarEliminar(correo) {
    W.LA_CUENTA.dialogo({ titulo: t('cta_dlg_t'), si: t('cta_eliminar'), no: t('cancelar'),
      parrafos: [[t('cta_dlg_si'), t('cta_dlg_si_x')], [t('cta_dlg_no'), t('cta_dlg_no_x')], t('cta_dlg_g')], alSi: api => eliminar(api, correo) });
  }
  async function eliminar(api, correo) {
    const confirmada = W.LA.confirmarIdentidad();
    api.espera(t('cta_dlg_conf'));
    try { await confirmada; }
    catch (e) {
      console.warn(e);
      const c = (e && e.code) || '';
      return api.falla(/popup-closed|cancelled-popup|user-cancelled/.test(c) ? t('cta_e_cerrada') : /user-mismatch/.test(c) ? t('cta_e_otra', { correo: correo || '' })
        : /popup-blocked/.test(c) ? t('bloqueada') : t('cta_e_red'));
    }
    api.espera(t('cta_dlg_borr'));
    try { if (!enBaja()) { soltarOyentes(); await W.LA_ESPACIO.borrarMisDatos(); ponerBaja(true); } }
    catch (e) { console.warn(e); alDia(); return api.falla(t(e && e.message === 'es-profe' ? 'cta_e_profe' : 'cta_e_red')); }
    try { await W.LA.eliminarAcceso(); }
    catch (e) { console.warn(e); return api.falla(t('cta_falta'), t('cta_terminar')); }
    ponerBaja(false); ponerPista(null); dejando = null; aviso = '';
    api.cerrar(); dejarPerfil(); ultimo = null; rotularEnlace();
    try { history.replaceState({}, '', 'estudiantes.html'); } catch (e) { /* el navegador no lo admite: no es imprescindible */ }
    const t1 = h('h1.pr-h1', { tabindex: '-1', text: t('cta_fin_t') });
    main.append(h('section.pr-wrap.pr-col.perfil', { 'data-cta-fin': '' }, t1, h('p.pr-lead', { text: t('cta_fin_x') }),
      h('div.perfil__acc', null, h('a.pb.pb--sec', { href: './', text: t('cta_fin_b') }))));
    t1.focus({ preventScroll: true }); W.scrollTo(0, 0);
  }

  async function dejar(x) {
    try { await W.LA_ESPACIO.dejarProfe(x.uid); dejando = null; await perfil(); }
    catch (e) { console.warn(e); vistaError(arrancar); }
  }

  function arrancar() {
    cargando();
    const n = ++visita;   /* si ya salió del perfil o volvió a entrar, el fallo de esta carga no pisa lo que se ve */
    (ENLACE != null ? porEnlace() : INVITA != null ? invitacion() : perfil()).catch(e => { console.warn(e); if (n === visita) vistaError(arrancar); });
  }

  /* «Mi perfil» en la cabecera de estudiantes.html */
  /* Fila de arriba del lado estudiante (19-dic-2026): Mi clase · Practicar · el círculo de «Mi cuenta»,
     donde se cierra la sesión (27-dic-2026) */
  function rotularEnlace() {
    const a = D.querySelector('[data-perfil-link]'), b = D.querySelector('[data-practicar-link]'), cu = D.querySelector('.pr-nav .cta-ini');
    const NAV = { inicio: 'nav_inicio', tareas: 'nav_tareas', progreso: 'nav_progreso' };
    D.querySelectorAll('.pr-nav [data-pf-v]').forEach(el => { if (el !== cu) el.textContent = t(NAV[el.dataset.pfV] || 'nav_inicio'); el.removeAttribute('aria-current'); });
    if (b) { b.textContent = t('practicar_nav'); b.removeAttribute('aria-current'); }
    /* sin sesión, «Mis tareas» y «Mi progreso» no llevan a nada: el menú sale al entrar */
    const fila = D.querySelector('.pr-nav .est-fila'); if (fila) fila.hidden = !!(PEDIR && activo && !pista());
    const sk = D.querySelector('.skip-link'); if (sk) sk.textContent = t('saltar');
    if (cu) { cu.hidden = !pista(); W.LA_CUENTA.circulo(cu, nombreCuenta(), t('nav_cuenta')); }
    const en = activo && vista !== 'repaso' ? D.querySelector('.pr-nav [data-pf-v="' + vista + '"]') || a : b;
    if (en) en.setAttribute('aria-current', 'page');
  }
  D.addEventListener('click', async e => {
    if (!e.target.closest('[data-salir-est]')) return;
    ponerPista(null); await W.LA.salir().catch(() => {}); location.replace('estudiantes.html');
  });
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', rotularEnlace); else rotularEnlace();

  W.LA_PERFIL = {
    toma(m) {
      if (INVITA == null && ENLACE == null && !PEDIR && (LIBRE || !pista())) return false;
      main = m; activo = true; letra();
      arrancar(); rotularEnlace();
      return true;
    },
    activo: () => activo,
    /* en el celular, «Practicar» lleva la misma fila de secciones que el perfil (perfil.css la esconde en computador) */
    pestanas() {
      if (!pista()) return null;
      const a = (v, texto) => h('a', { href: v ? urlVista(v) : 'estudiantes.html?repaso=1', 'data-pf-v': v, 'aria-current': v ? null : 'page', text: t(texto) });
      return h('nav.pf-vistas', { 'aria-label': t('nav_vistas') }, a('inicio', 'nav_inicio'), a('tareas', 'nav_tareas'), a(null, 'practicar_nav'), a('progreso', 'nav_progreso'));
    },
    nombre: nombreCuenta,
    repintar() { if (pintarVista) { main.textContent = ''; pintarVista(); } rotularEnlace(); }
  };
})();
