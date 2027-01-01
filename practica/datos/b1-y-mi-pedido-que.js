/* Práctica autónoma · B1 · ¿Y mi pedido qué? (adultos · futuro para suponer, deber de) · contexto nuevo: una bicicleta que no está donde la dejaron · estilo libro (ene. 2027) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-y-mi-pedido-que"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás suponer qué está pasando cuando algo no aparece y explicar por qué lo crees.", "By the end, you'll be able to guess what is happening when something is missing and explain why you think so.", "Ao terminar, você conseguirá supor o que está acontecendo quando algo some e explicar por que acha isso."),
    repaso: [
      t("¿Dónde estará?", "I wonder where it is.", "Onde será que está?"),
      t("Serán las dos.", "It must be about two.", "Devem ser umas duas."),
      t("Debe de estar cerca.", "It must be nearby.", "Deve estar perto."),
      t("¿Quién será?", "Who could it be?", "Quem será?"),
      t("Ya voy en camino.", "I'm on my way.", "Já estou a caminho.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "pedido", c: t("Lo que compras y te traen", "What you buy and they bring you", "O que você compra e trazem") },
          { k: "esquina", c: t("Donde se juntan dos calles", "Where two streets meet", "Onde duas ruas se encontram") },
          { k: "timbre", c: t("Suena cuando alguien llega", "It rings when someone arrives", "Toca quando alguém chega") },
          { k: "propina", c: t("Plata extra para dar las gracias", "Extra money to say thank you", "Dinheiro extra para agradecer") },
          { k: "invitados", c: t("Personas que vienen a tu casa", "People who come to your home", "Pessoas que vêm à sua casa") },
          { k: "tormenta", c: t("Mucha lluvia y mucho viento", "Heavy rain and wind", "Muita chuva e muito vento") },
          { k: "flotar", c: t("Quedarse encima del agua", "To stay on top of the water", "Ficar em cima da água") },
          { k: "suponer", c: t("Creer algo sin estar seguro", "To believe something without being sure", "Achar algo sem ter certeza") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("La bicicleta de Lina no está donde la dejó. Une la pista y la idea.", "Lina's bike isn't where she left it. Match the clue and the idea.", "A bicicleta da Lina não está onde ela deixou. Una a pista e a ideia."),
        pares: [
          ["Hay una cadena rota en el piso.", t("Será la de la bicicleta.", "Será la de la bicicleta.", "Será la de la bicicleta.")],
          ["El vigilante no contesta.", t("Estará almorzando.", "Estará almorzando.", "Estará almorzando.")],
          ["Su hermano tampoco está en la casa.", t("La tendrá él.", "La tendrá él.", "La tendrá él.")],
          ["Las luces de la tienda están apagadas.", t("Será muy temprano.", "Será muy temprano.", "Será muy temprano.")],
          ["Hay una luz prendida en el garaje.", t("Habrá alguien adentro.", "Habrá alguien adentro.", "Habrá alguien adentro.")],
          ["Hay cuatro bicicletas iguales.", t("¿Cuál será la de ella?", "¿Cuál será la de ella?", "¿Cuál será la de ella?")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lina pregunta en la calle. Elige, arma y completa.", "Lina asks around. Choose, build and complete.", "A Lina pergunta na rua. Escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Lina", "¿Qué hora es? No tengo reloj."], ["Vendedor", "No sé… ___ las seis."]], o: [m("Fueron"), m("Serán"), m("Sean")], k: 1, e: t("Es una suposición sobre ahora: va en futuro.", "It is a guess about now: use the future.", "É uma suposição sobre agora: vai no futuro.") },
          { tipo: "elige", p: "Mira, ahí la veo: la bicicleta ___ detrás del árbol.", o: [m("está"), m("estará"), m("debe de estar")], k: 0, e: t("Lo ve o lo sabe: va en presente.", "They can see it or know it: use the present.", "Está vendo ou sabe: vai no presente.") },
          { tipo: "ordena", p: t("Lina piensa en su hermano.", "He must have my bike.", "Ele deve estar com a minha bicicleta."), k: ["Debe de tener mi bicicleta.", "Él debe de tener mi bicicleta."], x: ["tendrá", "que"], e: t("Casi seguro: «debe de» + verbo entero.", "Almost sure: «debe de» + whole verb.", "Quase certo: «debe de» + verbo inteiro.") },
          { tipo: "completa", p: "¿Cuántas personas ___ en el parque a esta hora? (haber, suposición)", k: ["habrá", "habra"], e: t("Cambia un poco: tendrá, habrá, podrá, sabrá, hará.", "It changes slightly: tendrá, habrá, podrá, sabrá, hará.", "Muda um pouco: tendrá, habrá, podrá, sabrá, hará."), h: t("habr-", "habr-", "habr-") },
          { tipo: "dialogo", l: [["Lina", "Mi hermano no contesta."], ["Vendedor", "___ sin batería."]], o: [m("Estuvo"), m("Estando"), m("Estará")], k: 2, e: t("Es una suposición sobre ahora: va en futuro.", "It is a guess about now: use the future.", "É uma suposição sobre agora: vai no futuro.") },
          { tipo: "ordena", p: t("Lina no tiene idea.", "I wonder who took it.", "Quem será que está com ela?"), k: ["¿Quién la tendrá?"], x: ["tuvo", "lo"], e: t("Es una suposición sobre ahora: va en futuro.", "It is a guess about now: use the future.", "É uma suposição sobre agora: vai no futuro.") },
          { tipo: "elige", p: "El vigilante ___ algo: siempre está en la puerta.", o: [m("sabrá"), m("supiera")], k: 0, e: t("Cambia un poco: tendrá, habrá, podrá, sabrá, hará.", "It changes slightly: tendrá, habrá, podrá, sabrá, hará.", "Muda um pouco: tendrá, habrá, podrá, sabrá, hará.") },
          { tipo: "completa", p: "Ese señor ___ unos setenta años. (tener, suposición)", k: ["tendrá", "tendra"], e: t("Cambia un poco: tendrá, habrá, podrá, sabrá, hará.", "It changes slightly: tendrá, habrá, podrá, sabrá, hará.", "Muda um pouco: tendrá, habrá, podrá, sabrá, hará."), h: t("tendr-", "tendr-", "tendr-") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("No estás seguro. Dilo con el verbo en futuro.", "You are not sure. Say it with the verb in the future.", "Você não tem certeza. Diga com o verbo no futuro."),
        items: [
          { p: "Creo que está en la casa.", k: ["Estará en la casa.", "En la casa estará."], e: t("Es una suposición sobre ahora: va en futuro.", "It is a guess about now: use the future.", "É uma suposição sobre agora: vai no futuro."), h: m("Estará…") },
          { p: "Creo que son las cinco.", k: ["Serán las cinco."], e: t("Es una suposición sobre ahora: va en futuro.", "It is a guess about now: use the future.", "É uma suposição sobre agora: vai no futuro."), h: m("Serán…") },
          { p: "Seguro tiene frío.", k: ["Tendrá frío."], e: t("Cambia un poco: tendrá, habrá, podrá, sabrá, hará.", "It changes slightly: tendrá, habrá, podrá, sabrá, hará.", "Muda um pouco: tendrá, habrá, podrá, sabrá, hará."), h: m("Tendrá…") },
          { p: "Me pregunto dónde vive.", k: ["¿Dónde vivirá?"], e: t("Es una suposición sobre ahora: va en futuro.", "It is a guess about now: use the future.", "É uma suposição sobre agora: vai no futuro."), h: m("¿Dónde…?") },
          { p: "Creo que hay un error.", k: ["Habrá un error."], e: t("Cambia un poco: tendrá, habrá, podrá, sabrá, hará.", "It changes slightly: tendrá, habrá, podrá, sabrá, hará.", "Muda um pouco: tendrá, habrá, podrá, sabrá, hará."), h: m("Habrá…") },
          { p: "Me pregunto cuánto cuesta.", k: ["¿Cuánto costará?"], e: t("Es una suposición sobre ahora: va en futuro.", "It is a guess about now: use the future.", "É uma suposição sobre agora: vai no futuro."), h: m("¿Cuánto…?") },
          { p: "Creo que ellos vienen en bus.", k: ["Vendrán en bus.", "Ellos vendrán en bus."], e: t("Cambia un poco: tendrá, habrá, podrá, sabrá, hará.", "It changes slightly: tendrá, habrá, podrá, sabrá, hará.", "Muda um pouco: tendrá, habrá, podrá, sabrá, hará."), h: m("Vendrán…") },
          { p: "Me pregunto qué quieren.", k: ["¿Qué querrán?", "¿Qué querrán ellos?"], e: t("querer: querrán, con dos erres.", "querer: querrán, with double r.", "querer: querrán, com dois erres."), h: m("¿Qué…?") }
        ]
      }
    ],
    reto: {
      consigna: t("La bicicleta apareció esta mañana en tu puerta, limpia y con una flor. Nadie dejó un mensaje. Escríbele a un amigo: cuenta qué pasó y supón quién fue y por qué. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "The bike turned up at your door this morning, clean and with a flower. Nobody left a message. Write to a friend: tell what happened and guess who it was and why. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "A bicicleta apareceu hoje de manhã na sua porta, limpa e com uma flor. Ninguém deixou mensagem. Escreva a um amigo: conte o que aconteceu e suponha quem foi e por quê. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["No sabes lo que me pasó: …", "¿Quién será…? Debe de ser…", "Tendrá…, porque…"],
      lista: [
        t("Qué había pasado antes.", "What had happened before.", "O que tinha acontecido antes."),
        t("Tres suposiciones, con futuro o «debe de».", "Three guesses, with the future or «debe de».", "Três suposições, com futuro ou «debe de»."),
        t("Una razón para cada una.", "A reason for each one.", "Um motivo para cada uma.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
