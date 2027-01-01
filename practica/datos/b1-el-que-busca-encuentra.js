/* Práctica autónoma · B1 · El que busca encuentra (adultos · G30 relativos: que, donde / en el que, preposición + quien, lo que; objetos perdidos en el aeropuerto) · estilo libro (dic. 2026)
   Crucigrama de definiciones, une principio y final, mezcla de elegir / chat / armar, une dos frases y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var QUE = t("«Que» une una cosa o una persona con lo que dices de ella: «la maleta que perdí».", "«Que» links a thing or a person to what you say about it: «la maleta que perdí».", "«Que» liga uma coisa ou uma pessoa ao que você diz dela: «la maleta que perdí».");
  var DON = t("Para un lugar: «donde» o «en el que / en la que».", "For a place: «donde» or «en el que / en la que».", "Para um lugar: «donde» ou «en el que / en la que».");
  var QUI = t("Persona después de una preposición (a, con, de): «quien».", "A person after a preposition (a, con, de): «quien».", "Pessoa depois de uma preposição (a, con, de): «quien».");
  var LOQ = t("«Lo que» = «la cosa que», cuando no dices el nombre.", "«Lo que» = «the thing that», when you do not name it.", "«Lo que» = «a coisa que», quando você não diz o nome.");
  var NOQ = t("En español «que» nunca se quita.", "In Spanish «que» is never left out.", "Em espanhol o «que» nunca se tira.");

  (window.PRACTICA = window.PRACTICA || {})["b1-el-que-busca-encuentra"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "viajes",
    objetivo: t("Al terminar, podrás describir un objeto, un lugar o una persona sin decir su nombre para que otra persona lo encuentre: la maleta que…, el lugar donde…, la persona con quien…, lo que…", "By the end, you'll be able to describe an object, a place or a person without naming it so that someone else can find it: la maleta que…, el lugar donde…, la persona con quien…, lo que…", "Ao terminar, você conseguirá descrever um objeto, um lugar ou uma pessoa sem dizer o nome para que outra pessoa o encontre: la maleta que…, el lugar donde…, la persona con quien…, lo que…"),
    repaso: [
      t("Busco la maleta que dejé en la sala de espera.", "I'm looking for the suitcase I left in the waiting area.", "Procuro a mala que deixei na sala de espera."),
      t("Este es el mostrador donde se reclaman los objetos perdidos.", "This is the desk where lost property is claimed.", "Este é o balcão onde se retiram os objetos perdidos."),
      t("La empleada con quien hablé fue muy amable.", "The employee I spoke to was very kind.", "A funcionária com quem falei foi muito gentil."),
      t("No encuentro lo que guardé en el bolsillo.", "I can't find what I put in my pocket.", "Não encontro o que guardei no bolso."),
      t("Esa es la silla en la que estaba sentado.", "That is the seat I was sitting in.", "Essa é a cadeira em que eu estava sentado.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama del aeropuerto. Cada pista describe sin decir el nombre.", "Complete the airport crossword. Each clue describes without naming.", "Complete as palavras cruzadas do aeroporto. Cada pista descreve sem dizer o nome."),
        items: [
          { k: "maleta", c: "Es lo que llenas de ropa antes de un viaje." },
          { k: "pasaporte", c: "Es el documento que muestras para entrar a otro país." },
          { k: "mostrador", c: "Es el lugar donde un empleado te atiende de pie." },
          { k: "cargador", c: "Es lo que necesitas cuando el celular no tiene batería." },
          { k: "billetera", c: "Es el objeto en el que guardas la plata y las tarjetas." },
          { k: "piloto", c: "Es la persona que maneja el avión." },
          { k: "paraguas", c: "Es lo que abres cuando llueve." },
          { k: "gafas", c: "Es lo que te pones para ver mejor." }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une el principio con su final.", "Match the beginning with its ending.", "Ligue o começo ao seu final."),
        pares: [
          ["Esa es la señora", m("a quien le entregué el formulario.")],
          ["Este es el mostrador", m("donde se reclaman los objetos perdidos.")],
          ["Perdí el cargador", m("que compré ayer en una tienda del centro.")],
          ["Todavía no encuentro", m("lo que guardé en el bolsillo de la chaqueta.")],
          ["¿Cómo se llama el empleado", m("con quien hablé esta mañana por teléfono?")],
          ["Esa es la silla", m("en la que dejé mi chaqueta y mi paraguas.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, elige y arma.", "Read, choose and build.", "Leia, escolha e monte."),
        items: [
          { tipo: "elige", p: "Perdí una maleta ___ tiene una cinta roja.", o: ["donde", m("que"), m("quien")], k: 1, e: QUE },
          { tipo: "dialogo", l: [["A", "¿Dónde dejó la billetera?"], ["B", "En la cafetería ___ desayuné."]], o: ["donde", m("lo que"), m("quien")], k: 0, e: DON },
          { tipo: "ordena", k: "Esa es la empleada con quien hablé", x: ["que", "donde"], p: t("Señalas a la persona que te atendió antes.", "You point at the person who helped you earlier.", "Você aponta para a pessoa que atendeu você antes."), e: QUI },
          { tipo: "elige", p: "No recuerdo ___ había en el bolsillo de afuera.", o: ["quien", m("donde"), m("lo que")], k: 2, e: LOQ },
          { tipo: "dialogo", l: [["A", "¿Cómo es su paraguas?"], ["B", "Es el paraguas ___ compré en Cartagena: azul y pequeño."]], o: ["que", m("quien"), m("donde")], k: 0, e: NOQ },
          { tipo: "elige", p: "El señor a ___ le di mis datos ya no está.", o: ["que", m("donde"), m("quien")], k: 2, e: QUI },
          { tipo: "ordena", k: ["Lo que busco es un cargador negro", "Un cargador negro es lo que busco"], x: ["quien", "donde"], p: t("No recuerdas todo lo que perdiste, pero sí una cosa.", "You don't remember everything you lost, but you do remember one thing.", "Você não lembra tudo o que perdeu, mas lembra de uma coisa."), e: LOQ },
          { tipo: "dialogo", l: [["A", "¿En qué fila estaba sentada?"], ["B", "En la fila en la ___ hay una ventana grande."]], o: ["quien", m("que"), m("donde")], k: 1, e: DON },
          { tipo: "elige", p: "Esta es la sala ___ esperé el vuelo tres horas.", o: ["quien", m("donde"), m("lo que")], k: 1, e: DON },
          { tipo: "ordena", k: "Busco las gafas que dejé en el baño", x: ["quien", "lo"], p: t("Explicas qué perdiste y en qué lugar.", "You explain what you lost and where.", "Você explica o que perdeu e em que lugar."), e: NOQ }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases en una. Empieza igual que la primera.", "Join the two sentences into one. Start like the first one.", "Una as duas frases em uma. Comece igual à primeira."),
        items: [
          { p: "Busco una maleta. La maleta tiene una cinta roja.", k: ["Busco una maleta que tiene una cinta roja.", "Busco una maleta que tiene una cinta roja", "Busco la maleta que tiene una cinta roja.", "Busco la maleta que tiene una cinta roja"], e: QUE },
          { p: "Esta es la cafetería. En la cafetería dejé mi billetera.", k: ["Esta es la cafetería donde dejé mi billetera.", "Esta es la cafetería donde dejé mi billetera", "Esta es la cafetería en la que dejé mi billetera.", "Esta es la cafetería en la que dejé mi billetera", "Esta es la cafetería en donde dejé mi billetera."], e: DON },
          { p: "Ese es el empleado. Hablé con el empleado.", k: ["Ese es el empleado con quien hablé.", "Ese es el empleado con quien hablé", "Ese es el empleado con el que hablé.", "Ese es el empleado con el que hablé"], e: QUI },
          { p: "Necesito una cosa. Esa cosa está en mi maleta.", k: ["Necesito lo que está en mi maleta.", "Necesito una cosa que está en mi maleta.", "Lo que necesito está en mi maleta.", "Lo que necesito está en mi maleta", "Necesito lo que está en mi maleta.", "Necesito lo que está en mi maleta"], e: LOQ },
          { p: "Tengo el recibo. Me dieron el recibo en el mostrador.", k: ["Tengo el recibo que me dieron en el mostrador.", "Tengo el recibo que me dieron en el mostrador"], e: NOQ },
          { p: "Esa es la señora. Le entregué mi pasaporte a la señora.", k: ["Esa es la señora a quien le entregué mi pasaporte.", "Esa es la señora a quien le entregué mi pasaporte", "Esa es la señora a la que le entregué mi pasaporte.", "Esa es la señora a la que le entregué mi pasaporte", "Esa es la señora a quien entregué mi pasaporte.", "Esa es la señora a quien le entregue mi pasaporte"], e: QUI },
          { p: "Esta es la puerta. Por la puerta salen los pasajeros.", k: ["Esta es la puerta por donde salen los pasajeros.", "Esta es la puerta por donde salen los pasajeros", "Esta es la puerta por la que salen los pasajeros.", "Esta es la puerta por la que salen los pasajeros"], e: DON },
          { p: "Encontré unas gafas. Las gafas no son mías.", k: ["Encontré unas gafas que no son mías.", "Encontré unas gafas que no son mías"], e: QUE }
        ]
      }
    ],
    reto: {
      consigna: t("Perdiste algo en el aeropuerto El Dorado de Bogotá y no recuerdas cómo se llama en español. Escribe un correo a la oficina de objetos perdidos: describe el objeto, el lugar donde lo dejaste y la persona con quien hablaste. ¡Ups! Te responden que tienen dos objetos iguales: añade un detalle para que sepan cuál es el tuyo. Para terminar, dilo en voz alta sin mirar el texto, como si llamaras por teléfono. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You lost something at El Dorado airport in Bogotá and you can't remember what it is called in Spanish. Write an email to the lost property office: describe the object, the place where you left it and the person you spoke to. Oops! They reply that they have two identical objects: add a detail so they know which one is yours. To finish, say it out loud without looking at the text, as if you were phoning. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você perdeu algo no aeroporto El Dorado de Bogotá e não lembra como se chama em espanhol. Escreva um e-mail para o setor de achados e perdidos: descreva o objeto, o lugar onde você o deixou e a pessoa com quem falou. Ops! Respondem que têm dois objetos iguais: acrescente um detalhe para saberem qual é o seu. Para terminar, diga em voz alta sem olhar o texto, como se estivesse ligando. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Buenos días. Ayer perdí una cosa que ___.", "La dejé en el lugar donde ___.", "La persona con quien hablé ___.", "El mío es el que ___. Lo que más me preocupa es ___."],
      lista: [
        t("Describo el objeto sin decir su nombre, con «que».", "I describe the object without naming it, with «que».", "Descrevo o objeto sem dizer o nome, com «que»."),
        t("Digo el lugar con «donde» o «en el que».", "I say the place with «donde» or «en el que».", "Digo o lugar com «donde» ou «en el que»."),
        t("Hablo de una persona con «con quien» o «a quien».", "I mention a person with «con quien» or «a quien».", "Falo de uma pessoa com «con quien» ou «a quien»."),
        t("Doy un detalle que distingue el mío del otro.", "I give a detail that tells mine from the other one.", "Dou um detalhe que distingue o meu do outro.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
