/* Práctica autónoma · A1 · ¿Qué te gusta hacer? (adultos · G5 gustar) · estilo libro (dic. 2026)
   Crucigrama del tiempo libre, clasifica (me gusta / me gustan), mezcla de foto / sí o no / chat / armar, transforma (yo → él, ella, ellos) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { ajedrez: U("1565096413625-af1d38174759"), baile: U("1785835394980-8c395e26ebdb"), partido: U("1780840918250-8e1c6c363a94") };
  var A = {
    ajedrez: t("Tres señores juegan ajedrez en un parque", "Three men play chess in a park", "Três senhores jogam xadrez num parque"),
    baile: t("Muchas personas bailan en parejas en una plaza", "Many people dance in pairs in a square", "Muitas pessoas dançam em pares numa praça"),
    partido: t("Un partido de fútbol en un parque grande", "A football match in a large park", "Uma partida de futebol num parque grande")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-que-te-gusta-hacer"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás decir qué te gusta y qué no te gusta hacer en tu tiempo libre, preguntar a otra persona y responder «a mí también» o «a mí tampoco».", "By the end, you'll be able to say what you like and don't like to do in your free time, ask someone else and answer «a mí también» or «a mí tampoco».", "Ao terminar, você conseguirá dizer do que gosta e do que não gosta de fazer no tempo livre, perguntar a outra pessoa e responder «a mí también» ou «a mí tampoco»."),
    repaso: [
      t("Me gusta el fútbol. · Me gusta bailar.", "I like football. · I like dancing.", "Eu gosto de futebol. · Eu gosto de dançar."),
      t("Me gustan los deportes.", "I like sports.", "Eu gosto de esportes."),
      t("me, te, le, nos, les + gusta / gustan", "me, te, le, nos, les + gusta / gustan", "me, te, le, nos, les + gusta / gustan"),
      t("¿Te gusta nadar? · No, no me gusta nada.", "Do you like swimming? · No, I don't like it at all.", "Você gosta de nadar? · Não, não gosto nada."),
      t("A mí también. · A mí tampoco.", "Me too. · Me neither.", "Eu também. · Eu também não.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama del tiempo libre.", "Complete the free-time crossword.", "Complete as palavras cruzadas do tempo livre."),
        items: [
          { k: "nadar", c: "Lo haces en el agua." },
          { k: "bailar", c: "Lo haces con música." },
          { k: "equipo", c: "Un grupo que juega junto." },
          { k: "partido", c: "Dos equipos juegan." },
          { k: "ajedrez", c: "Juego de mesa con piezas blancas y negras." },
          { k: "salsa", c: "Música para bailar, muy famosa en Cali." },
          { k: "parque", c: "Lugar con árboles y pasto en la ciudad." },
          { k: "deporte", c: "El fútbol es un…" }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿«Me gusta» o «me gustan»? Pon cada final en su grupo.", "«Me gusta» or «me gustan»? Put each ending in its group.", "«Me gusta» ou «me gustan»? Coloque cada final no seu grupo."),
        grupos: [m("Me gusta…"), m("Me gustan…")],
        items: [
          { p: "los partidos", k: 1, e: t("Dos o más cosas: gustan.", "Two or more things: gustan.", "Duas ou mais coisas: gustan.") },
          { p: "nadar", k: 0, e: t("Una acción: gusta.", "An action: gusta.", "Uma ação: gusta.") },
          { p: "el ajedrez", k: 0, e: t("Una cosa: gusta.", "One thing: gusta.", "Uma coisa: gusta.") },
          { p: "los parques", k: 1, e: t("Dos o más cosas: gustan.", "Two or more things: gustan.", "Duas ou mais coisas: gustan.") },
          { p: "bailar y caminar", k: 0, e: t("Acciones: siempre gusta.", "Actions: always gusta.", "Ações: sempre gusta.") },
          { p: "las bicicletas", k: 1, e: t("Dos o más cosas: gustan.", "Two or more things: gustan.", "Duas ou mais coisas: gustan.") },
          { p: "la salsa", k: 0, e: t("Una cosa: gusta.", "One thing: gusta.", "Uma coisa: gusta.") },
          { p: "los sábados", k: 1, e: t("Dos o más cosas: gustan.", "Two or more things: gustan.", "Duas ou mais coisas: gustan.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.ajedrez, alt: A.ajedrez, p: "A estos señores les gusta el ajedrez.", k: 0, e: t("Sí: juegan ajedrez en el parque.", "Yes: they play chess in the park.", "Sim: eles jogam xadrez no parque.") },
          { tipo: "dialogo", l: [["Sofi", "¿Te gusta el fútbol?"], ["Andrés", "Sí, ___ gusta mucho."]], o: [m("te"), m("le"), m("me")], k: 2, e: t("Con «yo»: me gusta.", "With «yo»: me gusta.", "Com «yo»: me gusta.") },
          { tipo: "foto", p: "A estas personas les gusta bailar.", f: [F.partido, F.baile, F.ajedrez], alt: [A.partido, A.baile, A.ajedrez], k: 1, e: t("Bailan en parejas en una plaza.", "They dance in pairs in a square.", "Dançam em pares numa praça.") },
          { tipo: "ordena", p: t("Di que no te gusta nadar.", "Say that you don't like swimming.", "Diga que você não gosta de nadar."), k: "No me gusta nadar.", x: ["gustan", "yo"], e: t("«No» va antes de «me».", "«No» goes before «me».", "«No» vai antes de «me».") },
          { tipo: "dialogo", l: [["Sofi", "No me gustan los lunes."], ["Andrés", "A mí ___."]], o: [m("tampoco"), m("también"), m("gusta")], k: 0, e: t("Igual, con «no»: tampoco.", "The same, with «no»: tampoco.", "Igual, com «no»: tampoco.") },
          { tipo: "vf", f: F.partido, alt: A.partido, p: "Las personas de la foto nadan.", k: 1, e: t("No: juegan fútbol.", "No: they play football.", "Não: eles jogam futebol.") },
          { tipo: "ordena", p: t("Pregunta a un amigo si le gustan los deportes.", "Ask a friend if they like sports.", "Pergunte a um amigo se ele gosta de esportes."), k: "¿Te gustan los deportes?", x: ["gusta", "tú"], e: t("Dos o más cosas: gustan.", "Two or more things: gustan.", "Duas ou mais coisas: gustan.") },
          { tipo: "dialogo", l: [["Andrés", "¿A Sofi le gusta bailar?"], ["Ramiro", "Sí, ___ gusta mucho la salsa."]], o: [m("le"), m("les"), m("te")], k: 0, e: t("A ella: le gusta.", "She: le gusta.", "Ela: le gusta.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe «me», «te», «le», «nos» o «les».", "Verb gym. Write «me», «te», «le», «nos» or «les».", "Academia de verbos. Escreva «me», «te», «le», «nos» ou «les»."),
        items: [
          { p: "A mí ___ gusta leer.", k: ["me"], e: m("a mí → me") },
          { p: "A nosotros ___ gustan las fiestas.", k: ["nos"], e: m("a nosotros → nos") },
          { p: "A mi hermana ___ gusta la música.", k: ["le"], e: m("a mi hermana → le") },
          { p: "¿A ti ___ gusta trotar?", k: ["te"], e: m("a ti → te") },
          { p: "A mis papás no ___ gustan los lunes.", k: ["les"], e: m("a mis papás → les") },
          { p: "A Ramiro ___ gusta el café.", k: ["le"], e: m("a Ramiro → le") },
          { p: "A los niños ___ gusta el fútbol.", k: ["les"], e: m("a los niños → les") },
          { p: "A mí no ___ gustan los deportes.", k: ["me"], e: m("a mí → me") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cuenta qué le gusta a la persona. Cambia «me» por «le» o «les».", "Say what the person likes. Change «me» to «le» or «les».", "Conte do que a pessoa gosta. Troque «me» por «le» ou «les»."),
        items: [
          { p: "Sofi: «Me gusta nadar».", k: V("A Sofi le gusta nadar."), e: t("me → le", "me → le", "me → le"), h: t("A Sofi le…", "A Sofi le…", "A Sofi le…") },
          { p: "Andrés: «Me gusta el ajedrez».", k: V("A Andrés le gusta el ajedrez."), e: t("me → le", "me → le", "me → le"), h: t("A Andrés le…", "A Andrés le…", "A Andrés le…") },
          { p: "Ramiro: «Me gustan los parques».", k: V("A Ramiro le gustan los parques."), e: t("me gustan → le gustan", "me gustan → le gustan", "me gustan → le gustan"), h: t("A Ramiro le…", "A Ramiro le…", "A Ramiro le…") },
          { p: "Los niños: «Nos gusta el fútbol».", k: V("A los niños les gusta el fútbol."), e: t("nos → les", "nos → les", "nos → les"), h: t("A los niños les…", "A los niños les…", "A los niños les…") },
          { p: "Sofi: «No me gusta el fútbol».", k: V("A Sofi no le gusta el fútbol."), e: t("no me → no le", "no me → no le", "no me → no le"), h: t("A Sofi no le…", "A Sofi no le…", "A Sofi no le…") },
          { p: "Camila: «Me gusta bailar».", k: V("A Camila le gusta bailar."), e: t("me → le", "me → le", "me → le"), h: t("A Camila le…", "A Camila le…", "A Camila le…") },
          { p: "Los caleños: «Nos gusta la salsa».", k: V("A los caleños les gusta la salsa."), e: t("nos → les", "nos → les", "nos → les"), h: t("A los caleños les…", "A los caleños les…", "A los caleños les…") },
          { p: "Andrés: «No me gusta bailar».", k: V("A Andrés no le gusta bailar."), e: t("no me → no le", "no me → no le", "no me → no le"), h: t("A Andrés no le…", "A Andrés no le…", "A Andrés no le…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo te invita el sábado a jugar fútbol en el parque. Dile qué te gusta y qué no te gusta hacer en tu tiempo libre. Pero el sábado llueve y el parque está cerrado: di qué otra cosa te gusta hacer en casa. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend invites you to play football in the park on Saturday. Tell them what you like and don't like to do in your free time. But on Saturday it rains and the park is closed: say what else you like to do at home. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo convida você para jogar futebol no parque no sábado. Diga a ele do que você gosta e do que não gosta de fazer no tempo livre. Mas no sábado chove e o parque está fechado: diga que outra coisa você gosta de fazer em casa. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["En mi tiempo libre me gusta…", "No me gusta… / No me gustan…", "El sábado llueve: en casa me gusta…"],
      lista: [
        t("Algo que te gusta: «me gusta» o «me gustan».", "Something you like: «me gusta» or «me gustan».", "Algo de que você gosta: «me gusta» ou «me gustan»."),
        t("Algo que no te gusta: «no me gusta».", "Something you don't like: «no me gusta».", "Algo de que você não gosta: «no me gusta»."),
        t("Qué te gusta hacer en casa cuando llueve.", "What you like to do at home when it rains.", "O que você gosta de fazer em casa quando chove.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
