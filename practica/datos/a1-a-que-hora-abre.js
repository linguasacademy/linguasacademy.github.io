/* Práctica autónoma · A1 · ¿A qué hora abre? (adultos · S8 pedir información: horarios y precios; un fin de semana en la ciudad: cine, piscina, zoológico) · estilo libro (dic. 2026)
   Empareja pregunta y respuesta, clasifica (hora / precio / día), mezcla de elegir / chat / armar, transforma (del cartel a la frase) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var ALAS = t("Para la hora de un lugar: «a las» + la hora. Solo con la una: «a la una».", "For a place's times: «a las» + the time. Only with one o'clock: «a la una».", "Para o horário de um lugar: «a las» + a hora. Só com a uma: «a la una».");
  var HORA = t("Para preguntar la hora de un lugar: «¿A qué hora…?», con «a».", "To ask about a place's times: «¿A qué hora…?», with «a».", "Para perguntar o horário de um lugar: «¿A qué hora…?», com «a».");
  var CUES = t("Para el precio: «¿Cuánto cuesta?» y «Cuesta…». Sin precio: «Es gratis».", "For the price: «¿Cuánto cuesta?» and «Cuesta…». No price: «Es gratis».", "Para o preço: «¿Cuánto cuesta?» e «Cuesta…». Sem preço: «Es gratis».");
  var LOS = t("Todos los lunes = «los lunes», sin «en».", "Every Monday = «los lunes», without «en».", "Todas as segundas = «los lunes», sem «en».");
  var DEA = t("De un punto a otro: «de… a…».", "From one point to another: «de… a…».", "De um ponto a outro: «de… a…».");
  var CERR = t("«Abierto» = puedes entrar. «Cerrado» = no puedes entrar. Con «está».", "«Abierto» = you can go in. «Cerrado» = you cannot. With «está».", "«Abierto» = você pode entrar. «Cerrado» = não pode. Com «está».");

  (window.PRACTICA = window.PRACTICA || {})["a1-a-que-hora-abre"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás preguntar y decir a qué hora abre y cierra un lugar, qué días está cerrado y cuánto cuesta la entrada.", "By the end, you'll be able to ask and say what time a place opens and closes, which days it is closed and how much the ticket costs.", "Ao terminar, você conseguirá perguntar e dizer a que horas um lugar abre e fecha, em que dias está fechado e quanto custa o ingresso."),
    repaso: [
      t("¿A qué hora abre el cine?", "What time does the cinema open?", "A que horas o cinema abre?"),
      t("La piscina abre a las siete y cierra a la una.", "The swimming pool opens at seven and closes at one.", "A piscina abre às sete e fecha à uma."),
      t("¿Cuánto cuesta la entrada al zoológico?", "How much is the ticket to the zoo?", "Quanto custa o ingresso do zoológico?"),
      t("Los martes el cine está cerrado.", "On Tuesdays the cinema is closed.", "Às terças o cinema está fechado."),
      t("El parque abre de seis a seis y es gratis.", "The park is open from six to six and it is free.", "O parque abre das seis às seis e é de graça.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada pregunta con su respuesta.", "Match each question with its answer.", "Ligue cada pergunta à sua resposta."),
        pares: [
          ["¿A qué hora abre la piscina?", m("Abre a las siete de la mañana.")],
          ["¿Cuánto cuesta la entrada al cine?", m("Cuesta doce mil pesos.")],
          ["¿El parque es gratis?", m("Sí, no pagas nada.")],
          ["¿Qué día está cerrado el zoológico?", m("Los lunes.")],
          ["¿A qué hora cierra el cine?", m("Cierra a las once de la noche.")],
          ["¿Cuál es el horario de la piscina?", m("De martes a domingo, de siete a una.")]
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿De qué habla la frase: de la hora, del precio o del día? Pon cada una en su grupo.", "What is the sentence about: the time, the price or the day? Put each one in its group.", "De que fala a frase: da hora, do preço ou do dia? Coloque cada uma no seu grupo."),
        grupos: [t("la hora", "the time", "a hora"), t("el precio", "the price", "o preço"), t("el día", "the day", "o dia")],
        items: [
          { p: "Abre a las diez.", k: 0, e: ALAS },
          { p: "Cuesta quince mil pesos.", k: 1, e: CUES },
          { p: "Los martes está cerrado.", k: 2, e: LOS },
          { p: "Es gratis.", k: 1, e: CUES },
          { p: "Cierra a la una.", k: 0, e: ALAS },
          { p: "De miércoles a domingo.", k: 2, e: DEA },
          { p: "Los niños pagan seis mil.", k: 1, e: CUES },
          { p: "De nueve a cuatro.", k: 0, e: DEA }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, elige y arma.", "Read, choose and build.", "Leia, escolha e monte."),
        items: [
          { tipo: "elige", p: "El zoológico abre a ___ nueve.", o: ["la", m("las"), m("los")], k: 1, e: ALAS },
          { tipo: "dialogo", l: [["A", "¿___ cuesta la entrada?"], ["B", "Diez mil pesos."]], o: ["Cuánto", m("Cuándo"), m("Cuál")], k: 0, e: CUES },
          { tipo: "ordena", k: "¿A qué hora cierra la piscina?", x: ["cuesta", "en"], p: t("Quieres saber hasta qué hora puedes nadar.", "You want to know until what time you can swim.", "Você quer saber até que horas pode nadar."), e: HORA },
          { tipo: "elige", p: "___ lunes el museo está cerrado.", o: ["En", m("A"), m("Los")], k: 2, e: LOS },
          { tipo: "dialogo", l: [["A", "¿Puedo entrar ahora al cine?"], ["B", "No, ahora está ___. Abre a las tres."]], o: ["gratis", m("cerrado"), m("abierto")], k: 1, e: CERR },
          { tipo: "elige", p: "La piscina cierra a ___ una.", o: ["la", m("las"), m("el")], k: 0, e: ALAS },
          { tipo: "ordena", k: "El zoológico abre de martes a domingo.", x: ["en", "los"], p: t("Dices qué días puedes ir al zoológico.", "You say which days you can go to the zoo.", "Você diz em que dias pode ir ao zoológico."), e: DEA },
          { tipo: "dialogo", l: [["A", "¿Cuánto cuesta el parque?"], ["B", "Nada. Es ___."]], o: ["cerrado", m("abierto"), m("gratis")], k: 2, e: CUES }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Lee el cartel y escribe la frase completa.", "Read the sign and write the full sentence.", "Leia o cartaz e escreva a frase completa."),
        items: [
          { p: "El cine · abre · 3:00", k: ["El cine abre a las tres.", "El cine abre a las tres", "El cine abre a las 3.", "El cine abre a las 3", "El cine abre a las 3:00.", "El cine abre a las 3:00"], e: ALAS },
          { p: "La piscina · cierra · 1:00", k: ["La piscina cierra a la una.", "La piscina cierra a la una", "La piscina cierra a la 1.", "La piscina cierra a la 1", "La piscina cierra a la 1:00.", "La piscina cierra a la 1:00"], e: ALAS },
          { p: "El zoológico · entrada · $ 15.000", k: ["La entrada al zoológico cuesta quince mil pesos.", "La entrada al zoológico vale quince mil pesos.", "La entrada vale quince mil pesos.", "El zoológico vale quince mil pesos.", "La entrada al zoológico cuesta quince mil.", "La entrada cuesta quince mil.", "La entrada cuesta 15.000 pesos.", "La entrada al zoológico cuesta quince mil pesos", "La entrada del zoológico cuesta quince mil pesos.", "La entrada del zoológico cuesta quince mil pesos", "El zoológico cuesta quince mil pesos.", "El zoológico cuesta quince mil pesos", "La entrada al zoológico cuesta 15.000 pesos.", "La entrada al zoológico cuesta 15.000 pesos", "La entrada al zoológico cuesta 15000 pesos", "El zoológico cuesta 15.000 pesos.", "El zoológico cuesta 15.000 pesos", "La entrada cuesta quince mil pesos.", "La entrada cuesta quince mil pesos"], e: CUES },
          { p: "El parque · $ 0", k: ["El parque es gratis.", "El parque es gratis", "La entrada al parque es gratis.", "La entrada al parque es gratis", "La entrada es gratis.", "La entrada es gratis"], e: CUES },
          { p: "El cine · martes · cerrado", k: ["Los martes el cine está cerrado.", "Los martes el cine está cerrado", "El cine está cerrado los martes.", "El cine está cerrado los martes", "El martes el cine está cerrado.", "El cine está cerrado el martes."], e: LOS },
          { p: "La piscina · 7:00 – 1:00", k: ["La piscina abre de siete a una.", "La piscina abre de siete a una", "La piscina abre de 7 a 1.", "La piscina abre de 7 a 1", "La piscina abre a las siete y cierra a la una.", "La piscina abre a las siete y cierra a la una", "La piscina abre a las 7 y cierra a la 1.", "La piscina abre a las 7 y cierra a la 1"], e: DEA }
        ]
      }
    ],
    reto: {
      consigna: t("Una amiga quiere ir contigo a un lugar de tu ciudad el fin de semana. Escríbele un mensaje: qué lugar es, a qué hora abre, a qué hora cierra y cuánto cuesta. ¡Ups! Ella solo puede el lunes: dile si el lunes está abierto o cerrado. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend wants to go with you to a place in your city at the weekend. Write her a message: which place it is, what time it opens, what time it closes and how much it costs. Oops! She can only go on Monday: tell her if it is open or closed on Monday. Then say it aloud without reading. If this is homework from your teacher, you can record yourself when you hand it in, or hand it in without audio.", "Uma amiga quer ir com você a um lugar da sua cidade no fim de semana. Escreva uma mensagem para ela: que lugar é, a que horas abre, a que horas fecha e quanto custa. Ops! Ela só pode na segunda: diga se na segunda está aberto ou fechado. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola. Vamos a…", "Abre a las… y cierra a…", "La entrada cuesta…", "Los lunes está…"],
      lista: [
        t("La hora de abrir y la de cerrar, con «a las» o «a la».", "Opening and closing time, with «a las» or «a la».", "A hora de abrir e a de fechar, com «a las» ou «a la»."),
        t("El precio: «cuesta…» o «es gratis».", "The price: «cuesta…» or «es gratis».", "O preço: «cuesta…» ou «es gratis»."),
        t("El lunes: «está abierto» o «está cerrado».", "Monday: «está abierto» or «está cerrado».", "A segunda: «está abierto» ou «está cerrado».")
      ],
      min: 2, max: 5, unidad: "frases"
    }
  };
})();
