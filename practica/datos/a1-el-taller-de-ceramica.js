/* Práctica autónoma · A1 · El taller de cerámica (adultos · clase de prueba · S1 presentarse) · estilo libro (dic. 2026)
   Contexto nuevo: el chat de un grupo de caminantes. Crucigrama, mezcla (foto / sí o no / chat / armar), completa verbos, transforma (de la respuesta a la pregunta) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { cuatro: U("1629185752152-fe65698ddee4"), prado: U("1660314002642-77bbfe3e9b48"), fila: U("1627289496743-8a9a08bb228a"), taller: U("1508269151431-a34449ca161d") };
  var A = {
    cuatro: t("Cuatro caminantes con mochila frente a una montaña con nieve", "Four hikers with backpacks facing a snowy mountain", "Quatro caminhantes de mochila diante de uma montanha com neve"),
    prado: t("Un grupo de personas camina por la hierba, al lado de unos árboles", "A group of people walk through the grass beside some trees", "Um grupo de pessoas caminha pela grama, ao lado de umas árvores"),
    fila: t("Muchos caminantes van en fila por una montaña verde", "Many hikers walk in a line on a green mountain", "Muitos caminhantes vão em fila por uma montanha verde"),
    taller: t("Una mano trabaja el barro en una mesa", "A hand works the clay at a table", "Uma mão trabalha o barro numa mesa")
  };

  (window.PRACTICA = window.PRACTICA || {})["a1-el-taller-de-ceramica"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "presentaciones",
    objetivo: t("Al terminar, podrás presentarte en un grupo nuevo: decir quién eres, de dónde eres y por qué estás ahí, y preguntar lo mismo.", "By the end, you'll be able to introduce yourself to a new group: say who you are, where you are from and why you are there, and ask the same.", "Ao terminar, você conseguirá se apresentar a um grupo novo: dizer quem é, de onde é e por que está ali, e perguntar o mesmo."),
    repaso: [
      t("el grupo de caminantes", "the hiking group", "o grupo de caminhada"),
      t("Quiero caminar.", "I want to walk.", "Quero caminhar."),
      t("la montaña", "the mountain", "a montanha"),
      t("la mochila", "the backpack", "a mochila"),
      t("Mucho gusto.", "Nice to meet you.", "Muito prazer.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "nombre", c: "«Inés» es un…" },
          { k: "ciudad", c: "Quito es una…" },
          { k: "idioma", c: "El francés es un…" },
          { k: "familia", c: "Mi mamá, mi papá y mis hermanos." },
          { k: "despacio", c: "No rápido." },
          { k: "aprender", c: "Voy a clase porque quiero…" },
          { k: "mochila", c: "Llevas tus cosas en ella." },
          { k: "grupo", c: "Muchas personas juntas." }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.cuatro, alt: A.cuatro, p: "En la foto hay cuatro personas.", k: 0, e: t("Sí: son cuatro caminantes.", "Yes: there are four hikers.", "Sim: são quatro caminhantes.") },
          { tipo: "dialogo", l: [["Inés", "¡Hola, grupo! Soy Inés."], ["Pablo", "Hola, Inés. ¿De ___ eres?"], ["Inés", "De Ecuador."]], o: [m("cómo"), m("dónde"), m("qué")], k: 1, e: t("Inés dice su país: «¿De dónde eres?».", "Inés says her country: «¿De dónde eres?».", "Inés diz o país dela: «¿De dónde eres?».") },
          { tipo: "foto", p: "Hay muchos caminantes en una montaña verde.", f: [F.fila, F.cuatro, F.taller], alt: [A.fila, A.cuatro, A.taller], k: 0, e: t("Van uno detrás de otro por la montaña.", "They walk one behind another on the mountain.", "Eles vão um atrás do outro pela montanha.") },
          { tipo: "ordena", p: t("Pregunta a Pablo dónde vive.", "Ask Pablo where he lives.", "Pergunte ao Pablo onde ele mora."), k: ["¿Dónde vives, Pablo?", "Pablo, ¿dónde vives?"], x: ["eres", "cómo"], e: t("Preguntas por su casa: «¿Dónde vives?».", "You ask about his home: «¿Dónde vives?».", "Você pergunta onde ele mora: «¿Dónde vives?».") },
          { tipo: "dialogo", l: [["Pablo", "¿Por qué quieres caminar con nosotros?"], ["Inés", "___ me gusta mucho la montaña."]], o: [m("Por qué"), m("Para"), m("Porque")], k: 2, e: t("Para responder: «porque», en una palabra.", "To answer: «porque», in one word.", "Para responder: «porque», numa palavra só.") },
          { tipo: "vf", f: F.prado, alt: A.prado, p: "Estas personas están en una oficina.", k: 1, e: t("No: caminan por la montaña.", "No: they are walking in the mountains.", "Não: caminham pela montanha.") },
          { tipo: "ordena", p: t("Di por qué estás en el grupo.", "Say why you are in the group.", "Diga por que você está no grupo."), k: "Quiero hacer amigos en el grupo.", x: ["es", "llamo"], e: t("«Quiero» + una acción: hacer.", "«Quiero» + an action: hacer.", "«Quiero» + uma ação: hacer.") },
          { tipo: "dialogo", l: [["Pablo", "Yo soy de México, pero vivo en Quito. ¿Y ___?"], ["Inés", "Yo también vivo en Quito."]], o: [m("tú"), m("yo"), m("mi")], k: 0, e: t("Devuelves la pregunta: «¿Y tú?».", "You return the question: «¿Y tú?».", "Você devolve a pergunta: «¿Y tú?».") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe el verbo en su forma.", "Verb gym. Write the verb in its form.", "Academia de verbos. Escreva o verbo na sua forma."),
        items: [
          { p: "(llamarse) Hola a todos. Yo me ___ Inés.", k: ["llamo"], e: m("yo → me llamo") },
          { p: "(ser) Yo ___ de Ecuador.", k: ["soy"], e: m("yo → soy") },
          { p: "(vivir) Yo ___ cerca de la montaña.", k: ["vivo"], e: m("yo → vivo") },
          { p: "(querer) Yo ___ caminar los sábados.", k: ["quiero"], e: m("yo → quiero") },
          { p: "(llamarse) Y tú, ¿cómo te ___?", k: ["llamas"], e: m("tú → te llamas") },
          { p: "(ser) ¿Tú ___ de México?", k: ["eres"], e: m("tú → eres") },
          { p: "(vivir) ¿Tú ___ en Quito?", k: ["vives"], e: m("tú → vives") },
          { p: "(querer) ¿Tú ___ caminar mañana?", k: ["quieres"], e: m("tú → quieres") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pablo responde en el chat. ¿Qué le preguntas? Escribe la pregunta con «tú».", "Pablo answers in the chat. What do you ask him? Write the question with «tú».", "Pablo responde no chat. O que você pergunta? Escreva a pergunta com «tú»."),
        items: [
          { p: "Me llamo Pablo.", k: ["¿Cómo te llamas?", "¿Cómo te llamas tú?", "¿Tú cómo te llamas?", "¿Y tú cómo te llamas?", "¿Cuál es tu nombre?"], e: m("¿Cómo te llamas?"), h: m("¿Cómo…") },
          { p: "Soy de México.", k: ["¿De dónde eres?", "¿De dónde eres tú?", "¿Tú de dónde eres?", "¿Y tú de dónde eres?", "¿De qué país eres?", "¿Cuál es tu país?"], e: m("¿De dónde eres?"), h: m("¿De dónde…") },
          { p: "Vivo en Quito.", k: ["¿Dónde vives?", "¿Dónde vives tú?", "¿Tú dónde vives?", "¿Y tú dónde vives?", "¿En dónde vives?", "¿Dónde vives ahora?", "¿En qué ciudad vives?"], e: m("¿Dónde vives?"), h: m("¿Dónde…") },
          { p: "Hablo español y francés.", k: ["¿Qué idiomas hablas?", "¿Qué idiomas hablas tú?", "¿Tú qué idiomas hablas?", "¿Y tú qué idiomas hablas?", "¿Qué lenguas hablas?", "¿Cuáles idiomas hablas?"], e: m("¿Qué idiomas hablas?"), h: m("¿Qué idiomas…") },
          { p: "Sí, me gusta mucho caminar.", k: ["¿Te gusta caminar?", "¿Te gusta caminar mucho?", "¿Te gusta mucho caminar?", "¿A ti te gusta caminar?", "¿Y a ti te gusta caminar?"], e: m("¿Te gusta caminar?"), h: m("¿Te gusta…") },
          { p: "Vivo con mi hermana.", k: ["¿Con quién vives?", "¿Con quién vives tú?", "¿Tú con quién vives?", "¿Y tú con quién vives?", "¿Con quién vives ahora?"], e: m("¿Con quién vives?"), h: m("¿Con quién…") }
        ]
      }
    ],
    reto: {
      consigna: t("Es tu primer día en el chat de un grupo de caminantes. Escribe quién eres, de dónde eres y por qué quieres caminar con ellos. Pero una persona te pregunta: «¿Puedes venir el sábado?». Respóndele y hazle una pregunta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "It is your first day in a hiking group's chat. Write who you are, where you are from and why you want to walk with them. But someone asks you: «¿Puedes venir el sábado?». Answer and ask them a question. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "É o seu primeiro dia no chat de um grupo de caminhada. Escreva quem você é, de onde é e por que quer caminhar com eles. Mas uma pessoa pergunta: «¿Puedes venir el sábado?». Responda e faça uma pergunta para ela. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, me llamo… Soy de…", "Quiero caminar porque…", "El sábado… ¿Y tú?"],
      lista: [
        t("Tu nombre y tu país.", "Your name and your country.", "O seu nome e o seu país."),
        t("Por qué quieres caminar.", "Why you want to walk.", "Por que você quer caminhar."),
        t("Tu respuesta sobre el sábado y una pregunta.", "Your answer about Saturday and a question.", "A sua resposta sobre o sábado e uma pergunta.")
      ],
      min: 2, max: 4, unidad: "frases"
    }
  };
})();
