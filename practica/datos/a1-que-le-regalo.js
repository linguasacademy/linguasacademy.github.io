/* Práctica autónoma · A1 · ¿Qué le regalo? (adultos · me, te, le, nos, les) · contexto nuevo: un puesto de flores en la plaza · escucha por escrito · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a1-que-le-regalo"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás decir a quién le das, le mandas o le compras algo.", "By the end, you'll be able to say who you give, send or buy something for.", "Ao terminar, você conseguirá dizer a quem você dá, manda ou compra algo."),
    repaso: [
      t("a mí → me · Me mandan flores.", "a mí → me · They send me flowers.", "a mí → me · Me mandam flores."),
      t("a ti → te · Te doy la tarjeta.", "a ti → te · I give you the card.", "a ti → te · Dou o cartão para você."),
      t("a él, a ella, a usted → le · Le doy una flor.", "a él, a ella, a usted → le · I give him / her / you a flower.", "a él, a ella, a usted → le · Dou uma flor para ele / ela / o senhor."),
      t("a nosotros → nos · Nos compran plantas.", "a nosotros → nos · They buy plants from us.", "a nosotros → nos · Compram plantas de nós."),
      t("a ellos, a ustedes → les · Les mando el pedido.", "a ellos, a ustedes → les · I send them / you the order.", "a ellos, a ustedes → les · Mando o pedido para eles / vocês.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca ocho palabras de regalos y familia.", "Find eight words about presents and family.", "Encontre oito palavras de presentes e família."),
        items: [
          { k: "planta", g: t("Vive en una maceta.", "It lives in a pot.", "Vive num vaso.") },
          { k: "tarjeta", g: t("Ahí escribes «feliz cumpleaños».", "You write «happy birthday» on it.", "Ali você escreve «feliz aniversário».") },
          { k: "vela", g: t("La pones en una torta.", "You put it on a cake.", "Você a põe num bolo.") },
          { k: "taza", g: t("Para el café o el té.", "For coffee or tea.", "Para o café ou o chá.") },
          { k: "aretes", g: t("Son dos: uno para cada oreja.", "There are two: one for each ear.", "São dois: um para cada orelha.") },
          { k: "juguete", g: t("Un tren pequeño, por ejemplo.", "A little train, for example.", "Um trenzinho, por exemplo.") },
          { k: "suegra", g: t("La mamá de tu pareja.", "Your partner's mother.", "A mãe do seu par.") },
          { k: "sobrino", g: t("Tú eres su tío o su tía.", "You are his uncle or aunt.", "Você é o tio ou a tia dele.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("El puesto de flores de Amparo. Completa con me, te, le, nos o les.", "Amparo's flower stall. Complete with me, te, le, nos or les.", "A banca de flores da Amparo. Complete com me, te, le, nos ou les."),
        items: [
          { p: "A la señora del café ___ mando rosas los lunes.", k: ["le"], e: t("a él, a ella, a usted → le", "a él, a ella, a usted → le", "a él, a ella, a usted → le"), h: t("¿A quién? Es una persona.", "To whom? One person.", "A quem? É uma pessoa.") },
          { p: "A los novios ___ preparo un ramo grande.", k: ["les"], e: t("a ellos, a ustedes → les", "a ellos, a ustedes → les", "a ellos, a ustedes → les"), h: t("¿A quién? Son varias personas.", "To whom? More than one person.", "A quem? São várias pessoas.") },
          { p: "Mi hijo ___ trae el almuerzo, porque yo no puedo salir.", k: ["me"], e: t("a mí → me", "a mí → me", "a mí → me"), h: t("¿A quién? A la persona que habla: yo.", "To whom? To the person speaking: «yo».", "A quem? À pessoa que fala: «yo».") },
          { p: "¿Tú tienes afán? Entonces ___ doy el ramo ahora mismo.", k: ["te"], e: t("a ti → te", "a ti → te", "a ti → te"), h: t("Hablo contigo: a ti.", "I'm talking to you: a ti.", "Falo com você: a ti.") },
          { p: "A usted ___ doy un precio especial, señora.", k: ["le"], e: t("a él, a ella, a usted → le", "a él, a ella, a usted → le", "a él, a ella, a usted → le"), h: t("Es «usted».", "It is «usted».", "É «usted».") },
          { p: "Mi hijo y yo vendemos mucho: las vecinas ___ compran flores todos los días.", k: ["nos"], e: t("a nosotros → nos", "a nosotros → nos", "a nosotros → nos"), h: t("Mi hijo y yo = nosotros.", "Mi hijo y yo = nosotros.", "Mi hijo y yo = nosotros.") },
          { p: "A mis papás ___ guardo siempre las flores amarillas.", k: ["les"], e: t("a ellos, a ustedes → les", "a ellos, a ustedes → les", "a ellos, a ustedes → les"), h: t("¿A quién? Son varias personas.", "To whom? More than one person.", "A quem? São várias pessoas.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Un sábado en el puesto: elige, arma y completa.", "A Saturday at the stall: choose, build and complete.", "Um sábado na banca: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Cliente", "Quiero algo para mi mamá."], ["Amparo", "¿A ella ___ gustan las rosas?"]], o: [m("les"), m("le"), m("te")], k: 1, e: t("a él, a ella, a usted → le", "a él, a ella, a usted → le", "a él, a ella, a usted → le") },
          { tipo: "elige", p: "El cliente ___ escribe a su mamá una tarjeta.", o: [m("le"), m("les")], k: 0, e: t("a él, a ella, a usted → le", "a él, a ella, a usted → le", "a él, a ella, a usted → le") },
          { tipo: "ordena", p: t("Amparo habla de sus dos hijas.", "I give my daughters a plant.", "Dou uma planta às minhas filhas."), k: ["A mis hijas les doy una planta.", "Les doy una planta a mis hijas."], x: ["le", "me"], e: t("a ellos, a ustedes → les", "a ellos, a ustedes → les", "a ellos, a ustedes → les") },
          { tipo: "dialogo", l: [["Niña", "Señora, ¿cuánto cuesta esta flor?"], ["Amparo", "Para ti, nada. ___ regalo una."]], o: [m("Me"), m("Le"), m("Te")], k: 2, e: t("a ti → te", "a ti → te", "a ti → te") },
          { tipo: "elige", p: "Estamos felices: un vecino ___ trae café a las dos.", o: [m("le"), m("nos"), m("les")], k: 1, e: t("a nosotros → nos", "a nosotros → nos", "a nosotros → nos") },
          { tipo: "completa", p: "A don Luis ___ mando el pedido a la oficina.", k: ["le"], e: t("a él, a ella, a usted → le", "a él, a ella, a usted → le", "a él, a ella, a usted → le"), h: t("¿A quién? Es una persona.", "To whom? One person.", "A quem? É uma pessoa.") },
          { tipo: "ordena", p: t("Amparo tiene una pregunta.", "Can you lend me a pen?", "Você me empresta uma caneta?"), k: ["¿Me prestas un lapicero?"], x: ["te", "le"], e: t("a mí → me", "a mí → me", "a mí → me") },
          { tipo: "elige", p: "«Le doy flores». Las flores son para ___.", o: [m("mis abuelas"), m("mi abuela")], k: 1, e: t("«Le» = una persona; «les» = varias.", "«Le» = one person; «les» = more than one.", "«Le» = uma pessoa; «les» = várias.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa con le, les, me, te o nos.", "Write the full sentence with le, les, me, te or nos.", "Escreva a frase completa com le, les, me, te ou nos."),
        items: [
          { p: "yo · dar una flor · a mi vecina", k: ["Le doy una flor a mi vecina.", "A mi vecina le doy una flor.", "Yo le doy una flor a mi vecina."], e: t("a él, a ella, a usted → le", "a él, a ella, a usted → le", "a él, a ella, a usted → le"), h: m("Le doy…") },
          { p: "yo · mandar un paquete · a mis tíos", k: ["Les mando un paquete a mis tíos.", "A mis tíos les mando un paquete.", "Yo les mando un paquete a mis tíos."], e: t("a ellos, a ustedes → les", "a ellos, a ustedes → les", "a ellos, a ustedes → les"), h: m("Les mando…") },
          { p: "mi hermana · prestar su carro · a mí", k: ["Mi hermana me presta su carro.", "A mí mi hermana me presta su carro.", "Mi hermana me presta su carro a mí."], e: t("a mí → me", "a mí → me", "a mí → me"), h: m("Mi hermana…") },
          { p: "yo · comprar un helado · a ti", k: ["Te compro un helado.", "Yo te compro un helado.", "A ti te compro un helado.", "Te compro un helado a ti."], e: t("a ti → te", "a ti → te", "a ti → te"), h: m("Te compro…") },
          { p: "la profe · dar libros · a nosotros", k: ["La profe nos da libros.", "A nosotros la profe nos da libros.", "La profe nos da libros a nosotros."], e: t("a nosotros → nos", "a nosotros → nos", "a nosotros → nos"), h: m("La profe…") },
          { p: "yo · escribir una tarjeta · a mi jefe", k: ["Le escribo una tarjeta a mi jefe.", "A mi jefe le escribo una tarjeta.", "Yo le escribo una tarjeta a mi jefe."], e: t("a él, a ella, a usted → le", "a él, a ella, a usted → le", "a él, a ella, a usted → le"), h: m("Le escribo…") },
          { p: "ellos · comprar juguetes · a sus hijos", k: ["Les compran juguetes a sus hijos.", "Ellos les compran juguetes a sus hijos.", "A sus hijos les compran juguetes.", "A sus hijos ellos les compran juguetes."], e: t("a ellos, a ustedes → les", "a ellos, a ustedes → les", "a ellos, a ustedes → les"), h: m("Les compran…") }
        ]
      }
    ],
    reto: {
      consigna: t("Amparo tiene flores para ti y te pregunta: «¿A quién le mandas estas flores?». Di a qué dos personas y por qué. Una vive lejos: di qué le mandas a esa persona. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Amparo has flowers for you and asks: «¿A quién le mandas estas flores?». Say which two people and why. One lives far away: say what you send that person. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "A Amparo tem flores para você e pergunta: «¿A quién le mandas estas flores?». Diga a que duas pessoas e por quê. Uma mora longe: diga o que você manda a essa pessoa. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["A mi… le mando…, porque…", "A mis… les doy…", "… vive lejos: le mando…"],
      lista: [
        t("«Le» para una persona.", "«Le» for one person.", "«Le» para uma pessoa."),
        t("Por qué: «porque…».", "Why: «porque…».", "Por quê: «porque…»."),
        t("Qué mandas lejos.", "What you send far away.", "O que você manda para longe.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
