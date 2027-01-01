/* Práctica autónoma · A2 · Se busca probador de dulces (adultos · escribir para un trabajo) · contexto nuevo: un refugio de animales · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a2-se-busca-probador-de-dulces"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás escribir un mensaje corto para ofrecerte a un puesto, con datos concretos.", "By the end, you'll be able to write a short message offering yourself for a job, with specific facts.", "Ao terminar, você conseguirá escrever uma mensagem curta para se oferecer a uma vaga, com dados concretos."),
    repaso: [
      t("Trabajé dos años en una tienda.", "I worked in a shop for two years.", "Trabalhei dois anos numa loja."),
      t("Tengo experiencia en ventas.", "I have experience in sales.", "Tenho experiência em vendas."),
      t("Sé cocinar.", "I can cook.", "Sei cozinhar."),
      t("Soy bueno para escribir.", "I'm good at writing.", "Sou bom em escrever."),
      t("Me gustaría trabajar con ustedes.", "I would like to work with you.", "Eu gostaria de trabalhar com vocês.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del trabajo.", "Find the work words.", "Procure as palavras do trabalho."),
        items: [
          { k: "anuncio", g: t("el anuncio", "the advert", "o anúncio") },
          { k: "puesto", g: t("el puesto", "the position", "a vaga") },
          { k: "empresa", g: t("la empresa", "the company", "a empresa") },
          { k: "sueldo", g: t("el sueldo", "the salary", "o salário") },
          { k: "horario", g: t("el horario", "the working hours", "o horário") },
          { k: "requisito", g: t("el requisito", "the requirement", "o requisito") },
          { k: "contratar", g: t("contratar", "to hire", "contratar") },
          { k: "puntual", g: t("puntual", "punctual", "pontual") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Un refugio busca ayudante para sus perros. ¿La frase da un dato o no dice nada?", "A shelter is looking for a helper for its dogs. Does the sentence give a fact, or say nothing?", "Um abrigo procura ajudante para os cachorros. A frase dá um dado ou não diz nada?"),
        grupos: [t("da un dato", "gives a fact", "dá um dado"), t("no dice nada", "says nothing", "não diz nada")],
        items: [
          { p: "Cuidé tres perros durante un año.", k: 0, e: t("Tiene un dato: dónde, cuánto tiempo o qué.", "It has a fact: where, how long or what.", "Tem um dado: onde, quanto tempo ou o quê.") },
          { p: "Soy la persona perfecta.", k: 1, e: t("No dice nada concreto: falta un dato.", "It says nothing specific: a fact is missing.", "Não diz nada concreto: falta um dado.") },
          { p: "Sé bañar perros grandes.", k: 0, e: t("Tiene un dato: dónde, cuánto tiempo o qué.", "It has a fact: where, how long or what.", "Tem um dado: onde, quanto tempo ou o quê.") },
          { p: "Puedo trabajar los sábados por la mañana.", k: 0, e: t("Tiene un dato: dónde, cuánto tiempo o qué.", "It has a fact: where, how long or what.", "Tem um dado: onde, quanto tempo ou o quê.") },
          { p: "Trabajé en varias partes.", k: 1, e: t("No dice nada concreto: falta un dato.", "It says nothing specific: a fact is missing.", "Não diz nada concreto: falta um dado.") },
          { p: "Hago bien todas las cosas.", k: 1, e: t("No dice nada concreto: falta un dato.", "It says nothing specific: a fact is missing.", "Não diz nada concreto: falta um dado.") },
          { p: "Tengo experiencia en una veterinaria.", k: 0, e: t("Tiene un dato: dónde, cuánto tiempo o qué.", "It has a fact: where, how long or what.", "Tem um dado: onde, quanto tempo ou o quê.") },
          { p: "Me gustan las cosas bonitas.", k: 1, e: t("No dice nada concreto: falta un dato.", "It says nothing specific: a fact is missing.", "Não diz nada concreto: falta um dado.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mateo le escribe al refugio. Elige, arma y completa.", "Mateo writes to the shelter. Choose, build and complete.", "Mateo escreve ao abrigo. Escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Para empezar: «Hola, ___ su anuncio en internet».", o: [m("vi"), m("sé"), m("soy")], k: 0, e: t("Lo leyó ayer: «vi», de «ver».", "He read it yesterday: «vi», from «ver».", "Ele leu ontem: «vi», de «ver».") },
          { tipo: "completa", p: "«El año pasado ___ en una tienda de mascotas». (trabajar)", k: ["trabajé", "trabaje"], e: t("Ya terminó: «trabajé», en pasado.", "It is over: «trabajé», in the past.", "Já terminou: «trabajé», no passado."), h: t("Yo, en pasado.", "«Yo», in the past.", "«Yo», no passado.") },
          { tipo: "ordena", p: t("Cuenta qué sabe.", "I can give medicine to dogs.", "Sei dar remédio aos cachorros."), k: ["Sé dar medicina a los perros.", "Sé dar a los perros medicina."], x: ["soy", "doy"], e: t("De «saber», para yo: «sé», con tilde.", "From «saber», for «yo»: «sé», with an accent.", "De «saber», para «yo»: «sé», com acento.") },
          { tipo: "dialogo", l: [["Refugio", "¿Eres paciente?"], ["Mateo", "Sí. Soy ___ calmar perros con miedo."]], o: [m("bueno a"), m("bueno para"), m("bien para")], k: 1, e: t("«Soy bueno para» o «soy buena para» + lo que haces bien.", "«Soy bueno para» or «soy buena para» + what you do well.", "«Soy bueno para» ou «soy buena para» + o que você faz bem.") },
          { tipo: "elige", p: "«Tengo experiencia ___ animales pequeños y grandes».", o: [m("con"), m("a"), m("por")], k: 0, e: t("Con personas o animales: «experiencia con». Con un tema: «experiencia en».", "With people or animals: «experiencia con». With a field: «experiencia en».", "Com pessoas ou animais: «experiencia con». Com uma área: «experiencia en».") },
          { tipo: "ordena", p: t("Dice qué quiere.", "I would like to help you.", "Eu gostaria de ajudar vocês."), k: ["Me gustaría ayudar en el refugio.", "En el refugio me gustaría ayudar."], x: ["ayudo", "para"], e: t("Después de «sé», «para» y «me gustaría», el verbo termina en -r.", "After «sé», «para» and «me gustaría», the verb ends in -r.", "Depois de «sé», «para» e «me gustaría», o verbo termina em -r.") },
          { tipo: "dialogo", l: [["Refugio", "El trabajo empieza a las seis de la mañana."], ["Mateo", "No hay problema: soy muy ___."]], o: [m("alérgico"), m("opcional"), m("puntual")], k: 2, e: t("Llega siempre a la hora.", "He always arrives on time.", "Ele chega sempre na hora.") },
          { tipo: "completa", p: "Al final pregunta: «¿Cuál es el ___? ¿Todos los días o solo el sábado?».", k: ["horario"], e: t("Los días y las horas del trabajo.", "The days and hours of the job.", "Os dias e as horas do trabalho."), h: t("Días y horas.", "Days and hours.", "Dias e horas.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe una frase completa con los datos.", "Write a full sentence with the facts.", "Escreva uma frase completa com os dados."),
        items: [
          { p: "trabajar / yo / un año / en una panadería (pasado)", k: ["Trabajé un año en una panadería.", "Yo trabajé un año en una panadería.", "Trabajé en una panadería un año.", "Trabajé en una panadería durante un año.", "Trabajé durante un año en una panadería."], e: t("Ya terminó: «trabajé», en pasado.", "It is over: «trabajé», in the past.", "Já terminou: «trabajé», no passado."), h: m("Trabajé…") },
          { p: "saber / yo / nadar", k: ["Sé nadar.", "Yo sé nadar."], e: t("De «saber», para yo: «sé», con tilde.", "From «saber», for «yo»: «sé», with an accent.", "De «saber», para «yo»: «sé», com acento."), h: m("Sé…") },
          { p: "experiencia / yo / en ventas", k: ["Tengo experiencia en ventas.", "Yo tengo experiencia en ventas."], e: t("«Tengo experiencia en» + tema o lugar.", "«Tengo experiencia en» + field or place.", "«Tengo experiencia en» + área ou lugar."), h: m("Tengo…") },
          { p: "ella / buena / dibujar", k: ["Es buena para dibujar.", "Ella es buena para dibujar.", "Es buena dibujando.", "Ella es buena dibujando."], e: t("«Soy bueno para» o «soy buena para» + lo que haces bien.", "«Soy bueno para» or «soy buena para» + what you do well.", "«Soy bueno para» ou «soy buena para» + o que você faz bem."), h: m("Es buena…") },
          { p: "gustaría / yo / aprender", k: ["Me gustaría aprender.", "A mí me gustaría aprender."], e: t("Después de «sé», «para» y «me gustaría», el verbo termina en -r.", "After «sé», «para» and «me gustaría», the verb ends in -r.", "Depois de «sé», «para» e «me gustaría», o verbo termina em -r."), h: m("Me gustaría…") },
          { p: "ver / yo / su anuncio (pasado)", k: ["Vi su anuncio.", "Yo vi su anuncio."], e: t("«Ver», yo, en pasado: «vi», sin tilde.", "«Ver», «yo», in the past: «vi», without an accent.", "«Ver», «yo», no passado: «vi», sem acento."), h: m("Vi…") },
          { p: "¿? / el sueldo", k: ["¿Cuál es el sueldo?", "¿Cuánto es el sueldo?", "¿De cuánto es el sueldo?"], e: t("Una pregunta al final muestra interés.", "A question at the end shows interest.", "Uma pergunta no fim mostra interesse."), h: m("¿Cuál es…?") },
          { p: "hablar / saber / yo / dos lenguas", k: ["Sé hablar dos lenguas.", "Yo sé hablar dos lenguas.", "Hablo dos lenguas.", "Yo hablo dos lenguas."], e: t("De «saber», para yo: «sé», con tilde.", "From «saber», for «yo»: «sé», with an accent.", "De «saber», para «yo»: «sé», com acento."), h: m("Sé…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un refugio de animales busca ayudante para los fines de semana. Escribe tu mensaje, con datos reales o inventados. El problema: eres alérgico a los gatos. Dilo y propón una solución. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "An animal shelter is looking for a weekend helper. Write your message, with real or invented facts. The problem: you are allergic to cats. Say so and suggest a solution. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um abrigo de animais procura ajudante para os fins de semana. Escreva sua mensagem, com dados reais ou inventados. O problema: você é alérgico a gatos. Diga isso e proponha uma solução. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, vi su anuncio. Me gustaría…", "Trabajé en… Sé… y soy bueno para…", "Soy alérgico a los gatos, pero puedo…"],
      lista: [
        t("Un dato sobre mi experiencia.", "A fact about my experience.", "Um dado sobre a minha experiência."),
        t("«Sé» o «soy bueno para» + verbo en -r.", "«Sé» or «soy bueno para» + verb in -r.", "«Sé» ou «soy bueno para» + verbo em -r."),
        t("El problema y mi solución.", "The problem and my solution.", "O problema e a minha solução.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
