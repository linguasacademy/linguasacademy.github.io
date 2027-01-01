/* Práctica autónoma · A2 · Los juegos de antes (adultos · G14 imperfecto para costumbres del pasado) · estilo libro (dic. 2026)
   Crucigrama de juegos, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (presente → imperfecto) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { golosa: U("1769515370431-bd2f3da8ba38"), canicas: U("1644732542872-ad184959392a"), trompo: U("1767775776197-2696328efcfd"), abuelo: U("1758612898846-12ca8027eb7c"), lazo: U("1482368395386-c40ff5165e15"), calle: U("1765273289967-790e8e96b913") };

  (window.PRACTICA = window.PRACTICA || {})["a2-los-juegos-de-antes"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás contar lo que hacías siempre cuando eras niño o niña: jugaba, tenía, vivía, era, iba.", "By the end, you'll be able to talk about what you used to do as a child: jugaba, tenía, vivía, era, iba.", "Ao terminar, você conseguirá contar o que você fazia sempre quando era criança: jugaba, tenía, vivía, era, iba."),
    repaso: [
      t("Cuando era niño, jugaba trompo todas las tardes.", "When I was a kid, I used to play with my spinning top every afternoon.", "Quando eu era criança, brincava de pião todas as tardes."),
      t("-ar: jugaba, jugábamos, jugaban · -er / -ir: tenía, salíamos, vivían", "-ar: jugaba, jugábamos, jugaban · -er / -ir: tenía, salíamos, vivían", "-ar: jugaba, jugábamos, jugaban · -er / -ir: tenía, salíamos, vivían"),
      t("ser → era · ir → iba · ver → veía", "ser → era · ir → iba · ver → veía", "ser → era · ir → iba · ver → veía"),
      t("Los domingos elevábamos cometa en el parque.", "On Sundays we used to fly kites in the park.", "Aos domingos soltávamos pipa no parque."),
      t("¿A qué jugaba usted? · ¡Qué chévere!", "What did you use to play? · How cool!", "Do que o senhor brincava? · Que legal!")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Escribe el nombre de cada juego.", "Write the name of each game.", "Escreva o nome de cada brincadeira."),
        items: [
          { k: "trompo", c: t("Gira con una cuerda. Es de madera.", "spinning top", "pião") },
          { k: "golosa", c: t("Saltas en cuadros con números.", "hopscotch", "amarelinha") },
          { k: "canicas", c: t("Bolitas de vidrio de colores.", "marbles", "bolinhas de gude") },
          { k: "cometa", c: t("Vuela con el viento de agosto.", "kite", "pipa") },
          { k: "lazo", c: t("Saltar ___: con una cuerda.", "jump rope: saltar ___", "pular corda: saltar ___") },
          { k: "coca", c: t("Una bola con un hueco y un palito.", "cup-and-ball toy", "bilboquê") },
          { k: "yoyo", c: t("Sube y baja con una cuerda.", "yo-yo", "ioiô") },
          { k: "escondidas", c: t("Uno cuenta y los otros se esconden.", "hide and seek", "esconde-esconde") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "foto", p: "Antes jugábamos canicas en la tierra.", f: [F.trompo, F.canicas, F.lazo], alt: [t("Un trompo de madera", "A wooden spinning top", "Um pião de madeira"), t("Una mano con canicas", "A hand with marbles", "Uma mão com bolinhas de gude"), t("Una niña salta lazo", "A girl jumps rope", "Uma menina pula corda")], k: 1, e: t("canicas = bolitas de vidrio.", "canicas = marbles.", "canicas = bolinhas de gude.") },
          { tipo: "vf", f: F.golosa, alt: t("Dos niños juegan golosa en una terraza", "Two boys play hopscotch on a rooftop", "Dois meninos brincam de amarelinha num terraço"), p: "Los niños juegan golosa.", k: 0, e: t("Sí: saltan en los cuadros.", "Yes: they jump in the squares.", "Sim: pulam nos quadrados.") },
          { tipo: "dialogo", l: [["Nieto", "Abuelo, ¿a qué jugaba usted?"], ["Abuelo", "Yo ___ trompo con mis vecinos."]], o: [m("jugaba"), m("juego"), m("jugué")], k: 0, e: t("Costumbre del pasado: «jugaba».", "Past habit: «jugaba».", "Costume do passado: «jugaba».") },
          { tipo: "ordena", p: t("Cuentas una costumbre de tu niñez.", "When I was a child, I lived in Cali.", "Quando eu era criança, morava em Cali."), k: ["Cuando era niño, vivía en Cali.", "Vivía en Cali cuando era niño."], x: ["fui", "vivo"], e: t("«era» y «vivía»: imperfecto.", "«era» and «vivía»: imperfect.", "«era» e «vivía»: imperfeito.") },
          { tipo: "elige", p: "Cuando yo era niño, los domingos ___ al río con mi familia.", o: [m("íbamos"), m("vamos"), m("ibamos a")], k: 0, e: t("ir → iba, íbamos (irregular).", "ir → iba, íbamos (irregular).", "ir → iba, íbamos (irregular).") },
          { tipo: "vf", f: F.trompo, alt: t("Un trompo de madera", "A wooden spinning top", "Um pião de madeira"), p: "Es una cometa.", k: 1, e: t("No: es un trompo.", "No: it is a spinning top.", "Não: é um pião.") },
          { tipo: "dialogo", l: [["Ana", "¿Tenían televisor en su casa?"], ["Luis", "No, no ___. Escuchábamos radio."]], o: [m("teníamos"), m("tenemos"), m("tuvimos")], k: 0, e: t("tener → teníamos.", "tener → teníamos.", "tener → teníamos.") },
          { tipo: "ordena", p: t("Dices que antes los niños jugaban en la calle.", "Children used to play in the street.", "Antes as crianças brincavam na rua."), k: ["Antes los niños jugaban en la calle.", "Los niños antes jugaban en la calle.", "Antes jugaban los niños en la calle.", "Los niños jugaban en la calle antes."], x: ["juegan", "jugaron"], e: t("Antes + imperfecto.", "Antes + imperfect.", "Antes + imperfeito.") },
          { tipo: "foto", p: "Mi abuelo y yo jugábamos ajedrez.", f: [F.calle, F.abuelo, F.golosa], alt: [t("Una calle con niños", "A street with children", "Uma rua com crianças"), t("Un abuelo y su nieto juegan ajedrez", "A grandfather and his grandson play chess", "Um avô e o neto jogam xadrez"), t("Dos niños juegan golosa", "Two boys play hopscotch", "Dois meninos brincam de amarelinha")], k: 1, e: t("El abuelo y el nieto, con el ajedrez.", "The grandfather and grandson, with the chess board.", "O avô e o neto, com o xadrez.") },
          { tipo: "elige", p: "Cuando yo ___ pequeña, no había celulares.", o: [m("era"), m("fui"), m("soy")], k: 0, e: t("Para describir el pasado: «era».", "To describe the past: «era».", "Para descrever o passado: «era».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", p: t("Cuentas a qué jugabas con tus primas.", "You say what you used to play with your cousins.", "Você conta do que brincava com as suas primas."), pista: "e", k: ["Jugaba golosa con mis primas.", "Jugaba golosa con mis primas"], e: t("jugaba: -aba con b.", "jugaba: -aba with b.", "jugaba: -aba com b.") },
          { tipo: "ordena", pista: "e", k: ["Todas las tardes salíamos a jugar.", "Salíamos a jugar todas las tardes."], x: ["salimos", "jugábamos"], p: t("Costumbre del pasado: imperfecto. Después de «a», infinitivo.", "Past habit: imperfect. After «a», infinitive.", "Costume do passado: imperfeito. Depois de «a», infinitivo."), e: t("salir → salíamos.", "salir → salíamos.", "salir → salíamos.") },
          { tipo: "ordena", p: t("Cuentas qué hacían ustedes en agosto.", "You say what you all used to do in August.", "Você conta o que vocês faziam em agosto."), pista: "e", k: ["Elevábamos cometa en agosto.", "Elevábamos cometa en agosto", "En agosto elevábamos cometa."], e: t("elevábamos lleva tilde.", "elevábamos has an accent.", "elevábamos leva acento.") },
          { tipo: "dialogo", l: [["Sofía", "¿Tú veías dibujos animados?"], ["Pedro", "Sí, los ___ todos los sábados."]], o: [m("veía"), m("vía"), m("vi")], k: 0, e: t("ver → veía (irregular).", "ver → veía (irregular).", "ver → veía (irregular).") },
          { tipo: "ordena", pista: "e", k: ["Mis hermanos jugaban trompo.", "Mis hermanos jugaban trompo"], e: t("ellos → jugaban.", "they → jugaban.", "eles → jugaban.") },
          { tipo: "ordena", pista: "e", k: "Mi mamá nos llamaba a comer.", x: ["llamó", "comíamos"], p: t("Costumbre del pasado: imperfecto. Después de «a», infinitivo.", "Past habit: imperfect. After «a», infinitive.", "Costume do passado: imperfeito. Depois de «a», infinitivo."), e: t("Costumbre: «llamaba».", "Habit: «llamaba».", "Costume: «llamaba».") },
          { tipo: "ordena", pista: "e", k: ["Yo iba al colegio a pie.", "Yo iba al colegio a pie", "Yo iba a pie al colegio."], e: t("ir → iba.", "ir → iba.", "ir → iba.") },
          { tipo: "dialogo", l: [["Abuela", "Jugábamos en la calle hasta la noche y éramos muy felices."], ["Nieta", "¡Qué ___!"]], o: [m("chévere"), m("triste"), m("aburrido")], k: 0, e: t("En Colombia: «¡Qué chévere!».", "In Colombia: «¡Qué chévere!» = how cool!", "Na Colômbia: «¡Qué chévere!» = que legal!") },
          { tipo: "ordena", pista: "e", k: ["No teníamos internet.", "No teníamos internet"], e: t("tener → teníamos.", "tener → teníamos.", "tener → teníamos.") },
          { tipo: "ordena", pista: "e", k: ["Los domingos íbamos al parque con mi abuelo.", "Íbamos al parque con mi abuelo los domingos.", "Los domingos íbamos con mi abuelo al parque."], x: ["vamos", "fuimos"], e: t("Los domingos = siempre los domingos.", "Los domingos = every Sunday.", "Los domingos = todo domingo.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Ahora y antes. Escribe la frase en imperfecto.", "Now and before. Write the sentence in the imperfect.", "Agora e antes. Escreva a frase no imperfeito."),
        items: [
          { p: "Ahora juego con el celular. (Antes… trompo)", k: ["Antes jugaba trompo.", "Antes jugaba trompo", "Antes yo jugaba trompo."], e: t("juego → jugaba", "juego → jugaba", "juego → jugaba"), h: t("Antes jug…", "Antes jug…", "Antes jug…") },
          { p: "Ahora vivo en un apartamento. (Antes… en una finca)", k: ["Antes vivía en una finca.", "Antes vivía en una finca", "Antes yo vivía en una finca."], e: t("vivo → vivía", "vivo → vivía", "vivo → vivía"), h: t("Antes viv…", "Antes viv…", "Antes viv…") },
          { p: "Ahora voy a la oficina en carro. (Antes… al colegio a pie)", k: ["Antes iba al colegio a pie.", "Antes iba al colegio a pie", "Antes yo iba al colegio a pie."], e: t("voy → iba (irregular)", "voy → iba (irregular)", "voy → iba (irregular)"), h: t("Antes i…", "Antes i…", "Antes i…") },
          { p: "Ahora tengo un celular. (Antes… una cometa)", k: ["Antes tenía una cometa.", "Antes tenía una cometa", "Antes yo tenía una cometa."], e: t("tengo → tenía", "tengo → tenía", "tengo → tenía"), h: t("Antes ten…", "Antes ten…", "Antes ten…") },
          { p: "Ahora soy profesora. (Antes… una niña tímida)", k: ["Antes era una niña tímida.", "Antes era una niña tímida", "Antes yo era una niña tímida."], e: t("soy → era (irregular)", "soy → era (irregular)", "soy → era (irregular)"), h: t("Antes e…", "Antes e…", "Antes e…") },
          { p: "Ahora vemos series. (Antes… dibujos animados)", k: ["Antes veíamos dibujos animados.", "Antes veíamos dibujos animados"], e: t("vemos → veíamos (irregular)", "vemos → veíamos (irregular)", "vemos → veíamos (irregular)"), h: t("Antes ve…", "Antes ve…", "Antes ve…") },
          { p: "Ahora mis hijos juegan en la casa. (Antes… en la calle)", k: ["Antes jugaban en la calle.", "Antes mis hijos jugaban en la calle.", "Antes ellos jugaban en la calle."], e: t("juegan → jugaban", "juegan → jugaban", "juegan → jugaban"), h: t("Antes jug…", "Antes jug…", "Antes jug…") },
          { p: "Ahora salimos poco. (Antes… todas las tardes)", k: ["Antes salíamos todas las tardes.", "Antes salíamos todas las tardes"], e: t("salimos → salíamos", "salimos → salíamos", "salimos → salíamos"), h: t("Antes sal…", "Antes sal…", "Antes sal…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo te pregunta: «¿Cómo era tu niñez?». Cuéntale. Tu amigo no conoce tu juego favorito: explícale cómo lo jugaban. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend asks you: «¿Cómo era tu niñez?». Tell them. Your friend doesn't know your favourite game: explain how you used to play it. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo pergunta: «¿Cómo era tu niñez?». Conte para ele. Seu amigo não conhece o seu jogo favorito: explique como vocês jogavam. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Cuando era niño / niña, vivía en…", "Todas las tardes jugaba…", "Los domingos íbamos…", "No tenía…, pero…", "Jugábamos así: primero…, después…"],
      lista: [
        t("«Cuando era niño / niña».", "«Cuando era niño / niña».", "«Cuando era niño / niña»."),
        t("Tres verbos en imperfecto (-aba, -ía, era, iba).", "Three verbs in the imperfect (-aba, -ía, era, iba).", "Três verbos no imperfeito (-aba, -ía, era, iba)."),
        t("Una costumbre: «todas las tardes», «los domingos», «siempre».", "A habit: «todas las tardes», «los domingos», «siempre».", "Um costume: «todas las tardes», «los domingos», «siempre»."),
        t("Cómo jugaban tu juego favorito.", "How you used to play your favourite game.", "Como vocês jogavam o seu jogo favorito.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
