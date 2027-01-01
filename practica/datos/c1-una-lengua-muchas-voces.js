/* Práctica autónoma · C1 · Una lengua, muchas voces (adultos · G46 variedades del español: léxico por país, voseo, falsos amigos internos, mediación) · estilo libro (dic. 2026)
   Clasifica por país, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (otra variedad → Colombia) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { calle: U("1651782979877-c42a879a55d7"), radio: U("1779223473083-6192fc1900ff"), dicc: U("1524639064490-254e0a1db723"), anden: U("1566254900834-725c05a97f89") };
  var A = {
    calle: t("Una calle de barrio con casas de ladrillo", "A neighbourhood street with brick houses", "Uma rua de bairro com casas de tijolo"),
    radio: t("Dos personas en un estudio de radio", "Two people in a radio studio", "Duas pessoas num estúdio de rádio"),
    dicc: t("Un diccionario abierto", "An open dictionary", "Um dicionário aberto"),
    anden: t("Una mujer en el andén de una calle antigua", "A woman on the pavement of an old street", "Uma mulher na calçada de uma rua antiga")
  };

  (window.PRACTICA = window.PRACTICA || {})["c1-una-lengua-muchas-voces"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "viajes",
    objetivo: t("Al terminar, podrás reconocer palabras y formas de otras variedades del español (voseo, léxico por país) y pasarlas al español de Colombia.", "By the end, you'll be able to recognise words and forms from other varieties of Spanish (voseo, vocabulary by country) and put them into Colombian Spanish.", "Ao terminar, você conseguirá reconhecer palavras e formas de outras variedades do espanhol (voseo, vocabulário por país) e passá-las para o espanhol da Colômbia."),
    repaso: [
      t("bus = colectivo (Argentina) = camión (México) = guagua (Caribe)", "bus = colectivo (Argentina) = camión (Mexico) = guagua (Caribbean)", "ônibus = colectivo (Argentina) = camión (México) = guagua (Caribe)"),
      t("vos tenés · vos sos · vos querés · vení · mirá", "vos (= tú): vos tenés · vos sos · vos querés · vení · mirá", "vos (= tú): vos tenés · vos sos · vos querés · vení · mirá"),
      t("trabajo = camello (Colombia) = chamba (México) = laburo (Argentina) = curro (España)", "work = camello (Colombia) = chamba (Mexico) = laburo (Argentina) = curro (Spain)", "trabalho = camello (Colômbia) = chamba (México) = laburo (Argentina) = curro (Espanha)"),
      t("un tinto = un café negro · ¡qué pena! = disculpa · estar bravo = estar enojado", "un tinto = a black coffee · ¡qué pena! = sorry · estar bravo = to be angry", "un tinto = um cafezinho · ¡qué pena! = desculpe · estar bravo = estar zangado"),
      t("En América: ustedes. «Vosotros» es de España.", "In Latin America: ustedes. «Vosotros» is only used in Spain.", "Na América: ustedes. «Vosotros» é da Espanha.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿De dónde es quien habla? Pon cada frase en su país.", "Where is the speaker from? Put each sentence in its country.", "De onde é quem fala? Coloque cada frase no seu país."),
        grupos: [m("Colombia"), m("México"), m("Argentina"), m("España")],
        items: [
          { p: "Me voy a la chamba en camión.", k: 1, e: t("chamba y camión (bus): México.", "chamba and camión (bus): Mexico.", "chamba e camión (ônibus): México.") },
          { p: "Che, ¿vos querés venir al laburo?", k: 2, e: t("che, vos querés, laburo: Argentina.", "che, vos querés, laburo: Argentina.", "che, vos querés, laburo: Argentina.") },
          { p: "¿Me regala un tinto, por favor?", k: 0, e: t("Así se pide un café en Colombia.", "That's how you order a coffee in Colombia.", "Assim se pede um café na Colômbia.") },
          { p: "Mi móvil se quedó sin batería en el coche.", k: 3, e: t("móvil y coche: España.", "móvil and coche: Spain.", "móvil e coche: Espanha.") },
          { p: "Parce, ese plan está muy bacano.", k: 0, e: t("parce y bacano: Colombia.", "parce and bacano: Colombia.", "parce e bacano: Colômbia.") },
          { p: "Ahorita no traigo lana, cuate.", k: 1, e: t("lana (dinero) y cuate (amigo): México.", "lana (money) and cuate (friend): Mexico.", "lana (dinheiro) e cuate (amigo): México.") },
          { p: "Tomamos el colectivo en la vereda.", k: 2, e: t("colectivo y vereda: Argentina.", "colectivo and vereda: Argentina.", "colectivo e vereda: Argentina.") },
          { p: "¿Vosotros tenéis ordenador en casa?", k: 3, e: t("vosotros y ordenador: España.", "vosotros and ordenador: Spain.", "vosotros e ordenador: Espanha.") },
          { p: "Estoy enguayabado; anoche nos fuimos de rumba.", k: 0, e: t("enguayabado y rumba: Colombia.", "enguayabado and rumba: Colombia.", "enguayabado e rumba: Colômbia.") },
          { p: "¡Qué padre está tu casa!", k: 1, e: t("¡Qué padre! = ¡qué chévere! en México.", "¡Qué padre! = how cool! in Mexico.", "¡Qué padre! = que legal! no México.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.calle, alt: A.calle, p: "En esta calle hay un carro antiguo; en España dirían «un coche».", k: 0, e: t("Sí: carro (Colombia) = coche (España).", "Yes: carro (Colombia) = coche (Spain).", "Sim: carro (Colômbia) = coche (Espanha).") },
          { tipo: "dialogo", l: [["Valeria", "¿Vos ___ de Medellín?"], ["Camila", "Sí, ¿y vos?"]], o: [m("sos"), m("eres"), m("sois")], k: 0, e: t("vos + ser = vos sos.", "vos + ser = vos sos.", "vos + ser = vos sos.") },
          { tipo: "foto", p: "Aquí se buscan las 70.000 entradas del español de América.", f: [F.radio, F.dicc, F.anden], alt: [A.radio, A.dicc, A.anden], k: 1, e: t("El diccionario.", "The dictionary.", "O dicionário.") },
          { tipo: "ordena", p: t("Pide un café en una tienda de Bogotá.", "Order a coffee in a shop in Bogotá.", "Peça um café numa loja de Bogotá."), k: ["¿Me regala un tinto, por favor?", "Por favor, ¿me regala un tinto?"], x: ["vino", "regalo"], e: t("«¿Me regala…?» es la forma amable de pedir.", "«¿Me regala…?» is the polite way to ask.", "«¿Me regala…?» é a forma educada de pedir.") },
          { tipo: "vf", f: F.anden, alt: A.anden, p: "La mujer está en el andén; en Argentina dirían «en la vereda».", k: 0, e: t("Sí: andén = vereda (Argentina) = acera (España).", "Yes: andén = vereda (Argentina) = acera (Spain).", "Sim: andén = vereda (Argentina) = acera (Espanha).") },
          { tipo: "dialogo", l: [["Turista", "¿Dónde tomo el camión para el centro?"], ["Guía", "Aquí en Colombia le decimos ___. Se toma en ese paradero de la esquina."]], o: [m("bus"), m("guagua"), m("micro")], k: 0, e: t("En Colombia: el bus.", "In Colombia: el bus.", "Na Colômbia: el bus.") },
          { tipo: "foto", p: "Aquí se graban las entrevistas para la radio.", f: [F.calle, F.anden, F.radio], alt: [A.calle, A.anden, A.radio], k: 2, e: t("El estudio de radio.", "The radio studio.", "O estúdio de rádio.") },
          { tipo: "ordena", p: t("Pídele disculpas a un señor en Bogotá.", "Apologise to a man in Bogotá.", "Peça desculpas a um senhor em Bogotá."), k: "¡Qué pena con usted, señor!", x: ["tristeza", "tú"], e: t("«Qué pena con usted» = disculpe.", "«Qué pena con usted» = I'm sorry.", "«Qué pena con usted» = desculpe.") },
          { tipo: "vf", f: F.radio, alt: A.radio, p: "En la foto, dos personas se toman un tinto en una cafetería.", k: 1, e: t("No: están en un estudio de radio.", "No: they're in a radio studio.", "Não: estão num estúdio de rádio.") },
          { tipo: "ordena", pista: "e", k: ["Vos tenés razón.", "Vos tenés razón"], e: t("vos tenés = tú tienes.", "vos tenés = tú tienes.", "vos tenés = tú tienes.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "dialogo", l: [["Diego", "Uy, ¿por qué estás tan ___?"], ["Sofía", "Porque me dejaron plantada otra vez."]], o: [m("brava"), m("valiente"), m("fresca")], k: 0, e: t("Estar bravo = estar enojado.", "Estar bravo = to be angry.", "Estar bravo = estar zangado.") },
          { tipo: "ordena", pista: "e", k: ["En México el bus se llama camión.", "El bus en México se llama camión.", "El bus se llama camión en México."], x: ["colectivo", "llaman"], p: t("En México el bus urbano tiene otro nombre; en Colombia esa palabra es un vehículo de carga.", "In Mexico the city bus has another name; in Colombia that word means a cargo vehicle.", "No México o ônibus urbano tem outro nome; na Colômbia essa palavra é um veículo de carga."), e: t("camión = bus (México).", "camión = bus (Mexico).", "camión = ônibus (México).") },
          { tipo: "ordena", pista: "e", k: ["Me toca camellar todo el fin de semana.", "Me toca camellar todo el fin de semana", "Todo el fin de semana me toca camellar."], e: t("camellar = trabajar mucho (Colombia).", "camellar = to work hard (Colombia).", "camellar = trabalhar muito (Colômbia).") },
          { tipo: "ordena", pista: "e", k: "Mirá lo que encontré en la vereda.", x: ["Mira", "acera"], p: t("Habla una persona de Argentina (voseo). Usa su palabra para el andén.", "An Argentine speaker (voseo). Use their word for the pavement.", "Fala uma pessoa da Argentina (voseo). Use a palavra dela para a calçada."), e: t("mirá (vos) · vereda (andén).", "mirá (vos) · vereda (pavement).", "mirá (vos) · vereda (calçada).") },
          { tipo: "dialogo", l: [["Martín", "Anoche tomé mucho y hoy tengo una resaca…"], ["Lucía", "Ah, estás ___. Tómate un caldo."]], o: [m("enguayabado"), m("enamorado"), m("fresco")], k: 0, e: t("enguayabado = con resaca.", "enguayabado = hungover.", "enguayabado = de ressaca.") },
          { tipo: "ordena", pista: "e", k: ["Fresco, no pasa nada.", "Fresco, no pasa nada"], e: t("fresco = tranquilo.", "fresco = relax, don't worry.", "fresco = tranquilo.") },
          { tipo: "ordena", pista: "e", k: "El diccionario describe cómo se habla.", x: ["corrige", "debe"], p: t("El diccionario registra el uso real; no da órdenes.", "The dictionary records real use; it doesn't give orders.", "O dicionário registra o uso real; não dá ordens."), e: t("Describe, no corrige.", "It describes, it doesn't correct.", "Descreve, não corrige.") },
          { tipo: "ordena", pista: "e", k: ["Ustedes son de Cali, ¿cierto?", "Ustedes son de Cali, ¿cierto?", "Ustedes son de Cali, cierto"], e: t("En América: ustedes.", "In Latin America: ustedes.", "Na América: ustedes.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pásalo al español de Colombia.", "Put it into Colombian Spanish.", "Passe para o espanhol da Colômbia."),
        items: [
          { p: "Vos tenés el auto en la vereda.", k: ["Tú tienes el carro en el andén.", "Tú tienes el carro en el andén", "Usted tiene el carro en el andén.", "Tienes el carro en el andén."], e: t("vos tenés → tú tienes · auto → carro · vereda → andén", "vos tenés → tú tienes · auto → carro · vereda → andén", "vos tenés → tú tienes · auto → carro · vereda → andén"), h: t("Tú tienes el ca…", "Tú tienes el ca…", "Tú tienes el ca…") },
          { p: "Me voy a la chamba en camión.", k: ["Me voy al trabajo en bus.", "Me voy al trabajo en bus", "Me voy al camello en bus.", "Me voy al trabajo en buseta."], e: t("chamba → trabajo · camión → bus", "chamba → trabajo · camión → bus", "chamba → trabajo · camión → bus"), h: t("Me voy al trab…", "Me voy al trab…", "Me voy al trab…") },
          { p: "¿Vosotros queréis venir?", k: ["¿Ustedes quieren venir?", "¿Quieren venir?", "¿Quieren venir ustedes?", "¿Quieren ustedes venir?"], e: t("vosotros queréis → ustedes quieren", "vosotros queréis → ustedes quieren", "vosotros queréis → ustedes quieren"), h: t("¿Ustedes qui…", "¿Ustedes qui…", "¿Ustedes qui…") },
          { p: "Se me acabó la batería del móvil.", k: ["Se me acabó la batería del celular.", "Se me acabó la batería del celular", "Se me descargó el celular."], e: t("móvil → celular", "móvil → celular", "móvil → celular"), h: t("…del cel…", "…del cel…", "…del cel…") },
          { p: "Vení, mirá esto.", k: ["Ven, mira esto.", "Ven, mira esto", "Venga, mire esto."], e: t("vení → ven · mirá → mira", "vení → ven · mirá → mira", "vení → ven · mirá → mira"), h: t("Ven, mi…", "Ven, mi…", "Ven, mi…") },
          { p: "No traigo lana, cuate.", k: ["No tengo plata, parce.", "No tengo plata, parce", "No traigo plata, parce.", "No tengo plata, amigo.", "No traigo plata, amigo."], e: t("lana → plata · cuate → parce / amigo", "lana → plata · cuate → parce / amigo", "lana → plata · cuate → parce / amigo"), h: t("No tengo pla…", "No tengo pla…", "No tengo pla…") },
          { p: "El ordenador está en mi curro.", k: ["El computador está en mi trabajo.", "El computador está en mi trabajo", "El computador está en mi camello."], e: t("ordenador → computador · curro → trabajo", "ordenador → computador · curro → trabajo", "ordenador → computador · curro → trabajo"), h: t("El computa…", "El computa…", "El computa…") },
          { p: "¡Qué padre está la fiesta!", k: ["¡Qué chévere está la fiesta!", "¡Qué chévere está la fiesta", "¡Qué bacana está la fiesta!", "¡Qué bacano está la fiesta!"], e: t("¡qué padre! → ¡qué chévere! / ¡qué bacana!", "¡qué padre! → ¡qué chévere! / ¡qué bacana!", "¡qué padre! → ¡qué chévere! / ¡qué bacana!"), h: t("¡Qué chév…", "¡Qué chév…", "¡Qué chév…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe a un amigo extranjero que viene a Colombia: explícale qué palabras va a oír y cómo se dicen en su país. Imprevisto: tu amigo te cuenta que usó una palabra de su país que aquí significa otra cosa y se armó un malentendido. Explícale qué pasó, con tacto. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a esa persona. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write to a foreign friend coming to Colombia: explain what words they'll hear and how they're said in their country. Unexpected turn: your friend tells you they used a word from their country that means something else here, and there was a misunderstanding. Explain what happened, tactfully. To finish, say it out loud without looking at the text, as if you were telling that person. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva a um amigo estrangeiro que vem à Colômbia: explique que palavras ele vai ouvir e como se dizem no país dele. Imprevisto: seu amigo conta que usou uma palavra do país dele que aqui significa outra coisa e houve um mal-entendido. Explique o que aconteceu, com tato. Para terminar, diga em voz alta sem olhar o texto, como se contasse a essa pessoa. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Te cuento lo que vas a oír…", "Si alguien te ofrece un tinto…", "«Qué pena» quiere decir…", "En tu país se dice…, en cambio aquí…", "No te sorprendas si…", "Lo que pasó es que aquí «…» quiere decir…"],
      lista: [
        t("Explica el sentido: «significa», «quiere decir».", "Explain the meaning: «significa», «quiere decir».", "Explique o sentido: «significa», «quiere decir»."),
        t("Compara: «en cambio», «mientras que».", "Compare: «en cambio», «mientras que».", "Compare: «en cambio», «mientras que»."),
        t("Al menos cuatro palabras o expresiones de Colombia.", "At least four Colombian words or expressions.", "Pelo menos quatro palavras ou expressões da Colômbia."),
        t("Le explicas el malentendido con tacto.", "You explain the misunderstanding tactfully.", "Você explica o mal-entendido com tato.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
