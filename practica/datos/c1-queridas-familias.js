/* Práctica autónoma · C1 · Queridas familias (adultos · G45 registros sociales y lenguaje inclusivo: un mismo aviso para públicos distintos; oficio, circular y WhatsApp; colectivos y «quienes») · estilo libro (dic. 2026)
   Une cercano y formal, clasifica (oficio / mensaje cercano / forma inclusiva), mezcla de foto / sí o no / chat / elegir / armar, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { lab: U("1758685734030-a31d96462eec"), carta: U("1758523419155-9436f8715a94"), diccionario: U("1543165796-5426273eaab3"), clase: U("1758270704021-361c165d68fd"), pasillo: U("1791477515808-20301fe8e7dc") };
  var FORMAL = t("Oficio: fórmulas fijas, «se» impersonal y sustantivos (el aplazamiento).", "Official letter: set phrases, impersonal «se» and nouns (el aplazamiento).", "Ofício: fórmulas fixas, «se» impessoal e substantivos (el aplazamiento).");
  var CERCA = t("Mensaje cercano: «les cuento», «qué pena», «mil gracias».", "Friendly message: «les cuento», «qué pena», «mil gracias».", "Mensagem próxima: «les cuento», «qué pena», «mil gracias».");
  var INCL = t("Inclusivo sin alargar: colectivos (las familias, el profesorado) y «quienes».", "Inclusive without lengthening: collective nouns (las familias, el profesorado) and «quienes».", "Inclusivo sem alongar: coletivos (las familias, el profesorado) e «quienes».");

  (window.PRACTICA = window.PRACTICA || {})["c1-queridas-familias"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás escribir y decir un mismo aviso para públicos distintos: un oficio formal, un mensaje cercano y una circular con lenguaje inclusivo.", "By the end, you'll be able to write and say the same notice for different audiences: a formal official letter, a friendly message and an inclusive circular.", "Ao terminar, você conseguirá escrever e dizer o mesmo aviso para públicos diferentes: um ofício formal, uma mensagem próxima e uma circular com linguagem inclusiva."),
    repaso: [
      t("Nos permitimos informar que la feria se aplaza.", "We wish to inform you that the fair is postponed.", "Informamos que a feira foi adiada."),
      t("Les cuento que la feria se corre para el jueves.", "Just letting you know the fair is moved to Thursday.", "Conto para vocês que a feira mudou para quinta."),
      t("Queridas familias:", "Dear families,", "Queridas famílias,"),
      t("Agradecemos su atención. Cordialmente,", "Thank you for your attention. Kind regards,", "Agradecemos a atenção. Atenciosamente,"),
      t("Qué pena con ustedes por el cambio.", "Sorry for the change, everyone.", "Desculpem pela mudança.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une la frase cercana con su versión formal.", "Match the friendly sentence with its formal version.", "Ligue a frase próxima à sua versão formal."),
        pares: [
          ["Les cuento que…", m("Nos permitimos informar que…")],
          ["Porfa, confirmen.", m("Se ruega confirmar la asistencia.")],
          ["¡Mil gracias!", m("Agradecemos su atención.")],
          ["Como corrimos la feria…", m("Debido al aplazamiento de la feria…")],
          ["¡Nos vemos!", m("Cordialmente,")],
          ["Qué pena con ustedes.", m("Ofrecemos disculpas por el cambio.")]
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿De qué texto es cada frase? Ponla en su grupo.", "Which text is each phrase from? Put it in its group.", "De que texto é cada frase? Coloque-a no seu grupo."),
        grupos: [m("oficio"), m("mensaje cercano"), m("forma inclusiva")],
        items: [
          { p: "Respetada doctora Gómez:", k: 0, e: FORMAL },
          { p: "¡Hola, once! No se les olvide…", k: 1, e: CERCA },
          { p: "el profesorado", k: 2, e: INCL },
          { p: "Se ruega confirmar", k: 0, e: FORMAL },
          { p: "quienes se inscribieron", k: 2, e: INCL },
          { p: "Qué pena con ustedes", k: 1, e: CERCA },
          { p: "Por medio de la presente", k: 0, e: FORMAL },
          { p: "las familias de once", k: 2, e: INCL },
          { p: "¡Mil gracias y nos vemos!", k: 1, e: CERCA }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, lee y responde.", "Look, read and answer.", "Olhe, leia e responda."),
        items: [
          { tipo: "foto", p: "Una mamá lee la circular del colegio.", f: [F.lab, F.pasillo, F.carta], alt: [t("un profesor y un niño en un laboratorio", "a teacher and a boy in a lab", "um professor e um menino num laboratório"), t("un pasillo vacío", "an empty hallway", "um corredor vazio"), t("una mujer lee una carta en la cocina", "a woman reads a letter in the kitchen", "uma mulher lê uma carta na cozinha")], k: 2, e: t("la carta: la lee en la cocina.", "the letter: she reads it in the kitchen.", "a carta: ela lê na cozinha.") },
          { tipo: "dialogo", l: [["A", "¿Cómo empiezo el oficio para la Secretaría?"], ["B", "Con «___ doctora Gómez:»."]], o: ["Hola,", m("Respetada"), m("Querida")], k: 1, e: FORMAL },
          { tipo: "vf", f: F.pasillo, alt: t("Un pasillo de colegio vacío", "An empty school hallway", "Um corredor de escola vazio"), p: "El pasillo está lleno de estudiantes.", k: 1, e: t("No: está vacío.", "No: it's empty.", "Não: está vazio.") },
          { tipo: "elige", p: "Invitamos a ___ de grado once a la reunión.", o: [m("las familias"), "todo el mundo", m("los parceros")], k: 0, e: INCL },
          { tipo: "ordena", k: "Nos permitimos informar que la feria se aplaza", x: ["cuento", "corre"], p: t("Escribe la primera línea del oficio.", "Write the first line of the official letter.", "Escreva a primeira linha do ofício."), e: FORMAL },
          { tipo: "vf", f: F.lab, alt: t("Un profesor y un niño con bata hacen un experimento", "A teacher and a boy in lab coats do an experiment", "Um professor e um menino de jaleco fazem um experimento"), p: "El niño y el profesor llevan bata y guantes.", k: 0, e: t("Sí: bata blanca y guantes azules.", "Yes: white coats and blue gloves.", "Sim: jaleco branco e luvas azuis.") },
          { tipo: "dialogo", l: [["A", "¿Qué le pongo al final del mensaje a las familias?"], ["B", "Algo cercano: «¡Mil gracias y ___!»."]], o: ["cordialmente", m("nos vemos"), m("se ruega")], k: 1, e: CERCA },
          { tipo: "elige", p: "Pueden participar ___ se hayan inscrito.", o: ["los que todos", m("quienes"), m("cuales")], k: 1, e: INCL },
          { tipo: "ordena", k: "Les cuento que la feria se corre para el jueves", x: ["permitimos", "aplazamiento"], p: t("Escribe el mensaje de WhatsApp para las familias.", "Write the WhatsApp message for the families.", "Escreva a mensagem de WhatsApp para as famílias."), e: CERCA },
          { tipo: "foto", p: "En este texto se buscan palabras y su significado.", f: [F.clase, F.diccionario, F.carta], alt: [t("un profesor con su clase", "a teacher with his class", "um professor com a turma"), t("un diccionario abierto", "an open dictionary", "um dicionário aberto"), t("una mujer lee una carta", "a woman reads a letter", "uma mulher lê uma carta")], k: 1, e: t("el diccionario.", "the dictionary.", "o dicionário.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cambia el registro como se pide. Escríbelo bien.", "Change the register as asked. Write it correctly.", "Mude o registro como se pede. Escreva certo."),
        items: [
          { p: "Formal: «Les cuento que la reunión se corre.» (Nos permitimos…)", k: ["Nos permitimos informar que la reunión se aplaza.", "Nos permitimos informarles que la reunión se aplaza.", "Nos permitimos informar que la reunión se pospone.", "Nos permitimos informarles que la reunión se pospone."], e: FORMAL },
          { p: "Cercano: «Nos permitimos informar que habrá torta.» (Les cuento…)", k: ["Les cuento que habrá torta.", "Les cuento que va a haber torta.", "Les cuento que hay torta."], e: CERCA },
          { p: "Inclusivo, sin desdoblar: «los ciudadanos» (la ciud…)", k: ["la ciudadanía"], e: INCL },
          { p: "Inclusivo: «los que llegaron tarde»", k: ["quienes llegaron tarde", "quienes hayan llegado tarde", "las personas que llegaron tarde"], e: INCL },
          { p: "Formal: «Porfa, lleguen temprano.» (Se ruega…)", k: ["Se ruega llegar temprano.", "Se les ruega llegar temprano.", "Se ruega puntualidad."], e: FORMAL },
          { p: "Formal: «Como cambiamos el horario…» (Debido al…)", k: ["Debido al cambio de horario", "Debido al cambio del horario"], e: FORMAL },
          { p: "Cercano y colombiano: «Ofrecemos disculpas por la demora.» (Qué…)", k: ["Qué pena con ustedes por la demora.", "Qué pena la demora.", "Qué pena por la demora."], e: CERCA },
          { p: "Corrige el calco: «Sinceramente, Patricia Ruiz»", k: ["Cordialmente, Patricia Ruiz", "Cordialmente, Patricia Ruiz.", "Atentamente, Patricia Ruiz"], e: t("En Colombia, una carta formal cierra con «Cordialmente».", "In Colombia, a formal letter closes with «Cordialmente».", "Na Colômbia, uma carta formal termina com «Cordialmente».") }
        ]
      }
    ],
    reto: {
      consigna: t("Tu empresa cambia la fecha de su fiesta de fin de año. Escribe el aviso dos veces: un correo formal para la gerencia y un mensaje cercano para el grupo de compañeros, con lenguaje inclusivo. ¡Ups! Justo antes de enviarlo, te avisan que también cambia el lugar: inclúyelo en los dos textos sin mezclar registros. Para terminar, di los dos en voz alta, cada uno con su tono. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Your company is changing the date of its end-of-year party. Write the notice twice: a formal email to management and a friendly message to your colleagues' group, with inclusive language. Oops! Just before you send it, you hear the venue is changing too: include it in both texts without mixing registers. To finish, say both out loud, each in its own tone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Sua empresa muda a data da festa de fim de ano. Escreva o aviso duas vezes: um e-mail formal para a gerência e uma mensagem próxima para o grupo de colegas, com linguagem inclusiva. Ops! Logo antes de enviar, avisam que o lugar também muda: inclua isso nos dois textos sem misturar registros. Para terminar, diga os dois em voz alta, cada um no seu tom. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Respetada gerencia: nos permitimos informar que ___.", "Debido a ___, ___. Agradecemos su atención. Cordialmente, ___.", "¡Hola, equipo! Les cuento que ___.", "Qué pena con ustedes por el cambio: ___. ¡Nos vemos!"],
      lista: [
        t("El correo usa fórmulas de oficio: «nos permitimos», «cordialmente».", "The email uses official phrases: «nos permitimos», «cordialmente».", "O e-mail usa fórmulas de ofício: «nos permitimos», «cordialmente»."),
        t("El mensaje es cercano: «les cuento», «qué pena», «nos vemos».", "The message is friendly: «les cuento», «qué pena», «nos vemos».", "A mensagem é próxima: «les cuento», «qué pena», «nos vemos»."),
        t("Incluyo a todo el grupo sin alargar: «el equipo», «quienes».", "I include the whole group without lengthening: «el equipo», «quienes».", "Incluo todo o grupo sem alongar: «el equipo», «quienes»."),
        t("Cuento el cambio de lugar en los dos textos, cada uno en su registro.", "I mention the change of venue in both texts, each in its register.", "Conto a mudança de lugar nos dois textos, cada um no seu registro.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
