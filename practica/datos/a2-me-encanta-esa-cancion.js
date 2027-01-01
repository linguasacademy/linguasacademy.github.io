/* Práctica autónoma · A2 · ¡Me encanta esa canción! (adultos · G21 verbos como gustar: me encanta, me aburre, me molesta, me interesa, me da pereza; música colombiana) · estilo libro (dic. 2026)
   Crucigrama de la música, clasifica (encanta / encantan), mezcla de foto / sí o no / chat / elegir / armar, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { parque: U("1758613171867-26c566faf3ed"), audifonos: U("1625786682948-2168238883d2"), acordeon: U("1570825249508-1165536981ce"), celular: U("1758598304520-75c10cfaf89a"), concierto: U("1470229722913-7c0e2dbbafd3") };
  var UNA = t("Una cosa o un verbo → encanta, aburre, molesta.", "One thing or a verb → encanta, aburre, molesta.", "Uma coisa ou um verbo → encanta, aburre, molesta.");
  var MUCHAS = t("Muchas cosas → encantan, aburren, molestan.", "Many things → encantan, aburren, molestan.", "Muitas coisas → encantan, aburren, molestan.");
  var PERS = t("A él / a ella → le. A ellos / a ustedes → les.", "To him / her → le. To them / you all → les.", "A ele / a ela → le. A eles / a vocês → les.");

  (window.PRACTICA = window.PRACTICA || {})["a2-me-encanta-esa-cancion"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás decir qué música te encanta, qué te aburre o te molesta, y preguntar a otros por sus gustos.", "By the end, you'll be able to say what music you love, what bores or bothers you, and ask others about their taste.", "Ao terminar, você conseguirá dizer que música você adora, o que te entedia ou incomoda, e perguntar aos outros sobre seus gostos."),
    repaso: [
      t("Me encanta el vallenato.", "I love vallenato.", "Eu adoro vallenato."),
      t("Me aburren las canciones lentas.", "Slow songs bore me.", "As músicas lentas me entediam."),
      t("¿A ustedes les gusta la salsa?", "Do you all like salsa?", "Vocês gostam de salsa?"),
      t("—No me gusta bailar. —A mí tampoco.", "—I don't like dancing. —Me neither.", "—Não gosto de dançar. —Eu também não."),
      t("Hoy me da pereza salir.", "Today I can't be bothered to go out.", "Hoje me dá preguiça de sair.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Escribe las palabras de la música.", "Write the music words.", "Escreva as palavras da música."),
        items: [
          { k: "acordeon", c: t("Tiene botones. Se abre y se cierra.", "accordion", "acordeão") },
          { k: "caja", c: t("En el vallenato: un tambor pequeño.", "small drum", "tambor pequeno") },
          { k: "letra", c: t("Las palabras de una canción.", "lyrics", "letra") },
          { k: "ritmo", c: t("Lo que te hace bailar.", "beat", "ritmo") },
          { k: "emisora", c: t("Estación de radio.", "radio station", "emissora") },
          { k: "guitarra", c: t("Instrumento de seis cuerdas.", "guitar", "violão") },
          { k: "puya", c: t("El aire más rápido del vallenato.", "the fastest vallenato rhythm", "o ritmo mais rápido do vallenato") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Encanta o encantan? Pon cada cosa en su grupo.", "Encanta or encantan? Put each thing in its group.", "Encanta ou encantan? Coloque cada coisa no seu grupo."),
        grupos: [m("Me encanta…"), m("Me encantan…")],
        items: [
          { p: "el vallenato", k: 0, e: UNA },
          { p: "los conciertos", k: 1, e: MUCHAS },
          { p: "bailar salsa", k: 0, e: UNA },
          { p: "las canciones de amor", k: 1, e: MUCHAS },
          { p: "la letra de esta canción", k: 0, e: UNA },
          { p: "los instrumentos", k: 1, e: MUCHAS },
          { p: "cantar en el carro", k: 0, e: UNA },
          { p: "las emisoras de música", k: 1, e: MUCHAS }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, lee y responde.", "Look, read and answer.", "Olhe, leia e responda."),
        items: [
          { tipo: "foto", p: "A él le encanta el acordeón.", f: [F.celular, F.parque, F.acordeon], alt: [t("una mujer con audífonos y un celular", "a woman with headphones and a phone", "uma mulher de fones e celular"), t("cuatro amigos con una guitarra", "four friends with a guitar", "quatro amigos com um violão"), t("un señor toca el acordeón", "a man plays the accordion", "um senhor toca acordeão")], k: 2, e: t("el acordeón: tiene botones.", "el acordeón = accordion.", "el acordeón = acordeão.") },
          { tipo: "vf", f: F.audifonos, alt: t("Una mujer escucha música con los ojos cerrados", "A woman listens to music with her eyes closed", "Uma mulher ouve música de olhos fechados"), p: "A ella le aburre esta canción.", k: 1, e: t("No: le encanta, está feliz.", "No: she loves it, she is happy.", "Não: ela adora, está feliz.") },
          { tipo: "dialogo", l: [["A", "No me gusta el rock."], ["B", "A mí ___. Prefiero la salsa."]], o: [m("también"), m("tampoco"), m("sí")], k: 1, e: t("No + no → tampoco.", "No + no → tampoco.", "Não + não → tampoco.") },
          { tipo: "elige", p: "A mis padres ___ gusta la música clásica.", o: [m("le"), m("los"), m("les")], k: 2, e: PERS },
          { tipo: "ordena", k: ["Me aburren las canciones lentas", "Las canciones lentas me aburren"], x: ["aburre", "yo"], p: t("Las canciones lentas no son interesantes para mí.", "Slow songs are boring to me.", "As músicas lentas me entediam."), e: MUCHAS },
          { tipo: "vf", f: F.concierto, alt: t("Mucha gente frente a las luces de un concierto", "A big crowd facing concert lights", "Muita gente diante das luzes de um show"), p: "Hay mucha gente en el concierto.", k: 0, e: t("Sí: mucha gente.", "Yes: a lot of people.", "Sim: muita gente.") },
          { tipo: "dialogo", l: [["A", "¿Vamos a bailar esta noche?"], ["B", "Ay, no, me da ___."]], o: [m("pereza"), m("aburre"), m("molesta")], k: 0, e: t("me da pereza = no tengo ganas.", "me da pereza = I can't be bothered.", "me da pereza = me dá preguiça.") },
          { tipo: "elige", p: "¿A ti ___ interesa la historia del vallenato?", o: [m("te"), m("tú"), m("le")], k: 0, e: t("A ti → te.", "A ti → te.", "A ti → te.") },
          { tipo: "ordena", k: ["A mi hermana le interesa la cumbia", "La cumbia le interesa a mi hermana"], x: ["les", "interesan"], p: t("Mi hermana quiere saber más de la cumbia.", "My sister wants to know more about cumbia.", "Minha irmã quer saber mais sobre a cumbia."), e: PERS },
          { tipo: "foto", p: "A ellos les encanta tocar música en el parque.", f: [F.parque, F.concierto, F.audifonos], alt: [t("cuatro amigos con una guitarra en el parque", "four friends with a guitar in the park", "quatro amigos com um violão no parque"), t("un concierto de noche", "a concert at night", "um show à noite"), t("una mujer con audífonos", "a woman with headphones", "uma mulher de fones")], k: 0, e: t("en el parque, con una guitarra.", "in the park, with a guitar.", "no parque, com um violão.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige la frase. Escríbela bien.", "Fix the sentence. Write it correctly.", "Corrija a frase. Escreva certo."),
        items: [
          { p: "Mi mamá gusta la cumbia.", k: ["A mi mamá le gusta la cumbia.", "A mi mamá le gusta la cumbia"], e: t("El verbo va con la cosa: a mi mamá le gusta.", "The verb goes with the thing: a mi mamá le gusta.", "O verbo vai com a coisa: a mi mamá le gusta.") },
          { p: "Me interesa las letras de esas canciones.", k: ["Me interesan las letras de esas canciones.", "Me interesan las letras de esas canciones"], e: MUCHAS },
          { p: "A Pedro lo gusta el jazz.", k: ["A Pedro le gusta el jazz.", "A Pedro le gusta el jazz"], e: PERS },
          { p: "A mis amigos le molesta el ruido.", k: ["A mis amigos les molesta el ruido.", "A mis amigos les molesta el ruido"], e: PERS },
          { p: "—No me gusta el rock. —A mí también.", k: ["—No me gusta el rock. —A mí tampoco.", "A mí tampoco.", "A mí tampoco"], e: t("No + no → tampoco.", "No + no → tampoco.", "Não + não → tampoco.") },
          { p: "Me aburren bailar.", k: ["Me aburre bailar.", "Me aburre bailar"], e: UNA },
          { p: "¿A ustedes os gusta la cumbia?", k: ["¿A ustedes les gusta la cumbia?", "A ustedes les gusta la cumbia"], e: t("Con ustedes: les (en Colombia no se usa «os»).", "With ustedes: les.", "Com ustedes: les.") },
          { p: "Me da perezoso salir hoy.", k: ["Me da pereza salir hoy.", "Me da pereza salir hoy", "Hoy me da pereza salir."], e: t("me da pereza", "me da pereza", "me da pereza") }
        ]
      }
    ],
    reto: {
      consigna: t("Escríbele a un amigo sobre tu música: qué te encanta, qué te aburre y qué le gusta a otra persona de tu familia. ¡Ups! Tu amigo te invita a un concierto de una música que no te gusta: respóndele con amabilidad. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write to a friend about your music: what you love, what bores you and what someone in your family likes. Oops! Your friend invites you to a concert of music you don't like: reply kindly. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva a um amigo sobre a sua música: o que você adora, o que te entedia e do que alguém da sua família gosta. Ops! Seu amigo te convida para um show de uma música de que você não gosta: responda com gentileza. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Me encanta ___ porque ___.", "Me aburren ___.", "A mi ___ le gusta ___.", "Gracias por la invitación, pero ___."],
      lista: [
        t("Digo qué me encanta y por qué.", "I say what I love and why.", "Digo o que adoro e por quê."),
        t("Digo qué me aburre o me molesta.", "I say what bores or bothers me.", "Digo o que me entedia ou incomoda."),
        t("Hablo de otra persona con «le».", "I talk about someone else with «le».", "Falo de outra pessoa com «le»."),
        t("Respondo a la invitación con amabilidad.", "I reply to the invitation kindly.", "Respondo ao convite com gentileza.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
