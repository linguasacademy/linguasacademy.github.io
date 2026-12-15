/* Práctica autónoma · A1 · En el café (adultos, interacción oral · S2 pedir en un café)
   «Quiero… por favor», «¿Tienen…?», «¿Cuánto es?», «Son … mil pesos», «para llevar / para tomar aquí». */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-en-el-cafe"] = {
    tematica: "comida",
    objetivo: t("Pedir en un café, preguntar el precio y pagar", "Order at a café, ask the price and pay", "Pedir num café, perguntar o preço e pagar"),
    repaso: [
      t("el café · el té · el jugo · el agua · la leche", "coffee · tea · juice · water · milk", "o café · o chá · o suco · a água · o leite"),
      t("el pan · el croissant · el pastel · el sándwich", "bread · croissant · cake · sandwich", "o pão · o croissant · o bolo · o sanduíche"),
      t("Quiero un café, por favor.", "I want a coffee, please.", "Quero um café, por favor."),
      t("¿Tienen té? · ¿Cuánto es? · Son cinco mil pesos.", "Do you have tea? · How much is it? · It is five thousand pesos.", "Vocês têm chá? · Quanto é? · São cinco mil pesos."),
      t("para llevar · para tomar aquí · la cuenta", "to take away · to have here · the bill", "para levar · para consumir aqui · a conta")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Lee cada pista y escribe la palabra del café.", "Read each clue and write the café word.", "Leia cada pista e escreva a palavra do café."),
        items: [
          { k: "camarero", c: t("La persona que te atiende en la mesa.", "the waiter", "o garçom"), e: t("El camarero trae el café.", "El camarero trae el café.", "El camarero trae el café.") },
          { k: "cuenta", c: t("Lo que pides al final para pagar.", "the bill", "a conta"), e: t("La cuenta, por favor.", "La cuenta, por favor.", "La cuenta, por favor.") },
          { k: "pastel", c: t("Un dulce que comes con el café.", "the cake", "o bolo"), e: t("Quiero un pastel.", "Quiero un pastel.", "Quiero un pastel.") },
          { k: "jugo", c: t("La bebida de fruta.", "the juice", "o suco"), e: t("Un jugo, por favor.", "Un jugo, por favor.", "Un jugo, por favor.") },
          { k: "croissant", c: t("Un pan francés con forma de luna.", "the croissant", "o croissant"), e: t("Quiero un croissant.", "Quiero un croissant.", "Quiero un croissant.") },
          { k: "mesa", c: t("Donde pones lo que pides.", "the table", "a mesa"), e: t("La taza está en la mesa.", "La taza está en la mesa.", "La taza está en la mesa.") },
          { k: "agua", c: t("La bebida sin color.", "the water", "a água"), e: t("Un agua, por favor.", "Un agua, por favor.", "Un agua, por favor.") },
          { k: "leche", c: t("Se echa al café para el café con leche.", "the milk", "o leite"), e: t("Un café con leche.", "Un café con leche.", "Un café con leche.") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Quién lo dice? Pon cada frase en su caja.", "Who says it? Put each sentence in its box.", "Quem diz? Coloque cada frase na sua caixa."),
        grupos: [t("Camarero", "Waiter", "Garçom"), t("Cliente", "Customer", "Cliente")],
        items: [
          { p: "¿Qué quiere?", k: 0, e: t("El camarero pregunta qué quieres.", "The waiter asks what you want.", "O garçom pergunta o que você quer."), h: t("¿Quién pregunta?", "Who asks?", "Quem pergunta?") },
          { p: "Quiero un café, por favor.", k: 1, e: t("El cliente pide con «Quiero».", "The customer orders with «Quiero».", "O cliente pede com «Quiero»."), h: t("¿Quién pide?", "Who orders?", "Quem pede?") },
          { p: "¿Algo más?", k: 0, e: t("El camarero pregunta si quieres otra cosa.", "The waiter asks if you want anything else.", "O garçom pergunta se você quer mais alguma coisa."), h: t("¿Quién pregunta?", "Who asks?", "Quem pergunta?") },
          { p: "¿Tienen té?", k: 1, e: t("El cliente pregunta si hay té.", "The customer asks if there is tea.", "O cliente pergunta se há chá."), h: t("¿Quién quiere saber si hay?", "Who wants to know?", "Quem quer saber?") },
          { p: "Son cinco mil pesos.", k: 0, e: t("El camarero dice el precio.", "The waiter says the price.", "O garçom diz o preço."), h: t("¿Quién dice el precio?", "Who says the price?", "Quem diz o preço?") },
          { p: "¿Cuánto es?", k: 1, e: t("El cliente pregunta el precio.", "The customer asks the price.", "O cliente pergunta o preço."), h: t("¿Quién pregunta el precio?", "Who asks the price?", "Quem pergunta o preço?") },
          { p: "Aquí tiene.", k: 0, e: t("El camarero te da lo que pediste.", "The waiter gives you what you ordered.", "O garçom dá o que você pediu."), h: t("¿Quién da el café?", "Who gives the coffee?", "Quem dá o café?") },
          { p: "Para llevar, por favor.", k: 1, e: t("El cliente dice cómo lo quiere.", "The customer says how he wants it.", "O cliente diz como quer."), h: t("¿Quién decide?", "Who decides?", "Quem decide?") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena las palabras para formar la frase.", "Put the words in order to make the sentence.", "Ordene as palavras para formar a frase."),
        items: [
          { k: "Quiero un café con leche, por favor.", e: t("Primero lo que pides, al final «por favor».", "First what you want, «por favor» last.", "Primeiro o que pede, «por favor» no fim."), h: t("Empieza con «Quiero».", "Start with «Quiero».", "Comece com «Quiero».") },
          { k: "¿Tienen jugo y té?", e: t("¿Tienen + algo?", "¿Tienen + something?", "¿Tienen + algo?"), h: t("Es una pregunta.", "It is a question.", "É uma pergunta.") },
          { k: "Para llevar, por favor.", e: t("Cómo lo quieres + por favor.", "How you want it + por favor.", "Como quer + por favor."), h: t("Empieza con «Para».", "Start with «Para».", "Comece com «Para».") },
          { k: "¿Cuánto es el croissant?", e: t("¿Cuánto es + lo que compras?", "¿Cuánto es + what you buy?", "¿Cuánto es + o que compra?"), h: t("Empieza con «¿Cuánto».", "Start with «¿Cuánto».", "Comece com «¿Cuánto».") },
          { k: "Un jugo y un pastel, por favor.", e: t("Dos cosas con «y».", "Two things with «y».", "Duas coisas com «y»."), h: t("Empieza con «Un jugo».", "Start with «Un jugo».", "Comece com «Un jugo».") },
          { k: "La cuenta, por favor.", e: t("Así se pide para pagar.", "That is how you ask to pay.", "Assim se pede para pagar."), h: t("Empieza con «La».", "Start with «La».", "Comece com «La».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe el pedido completo con «Quiero… por favor». Cuidado con las tildes.", "Write the full order with «Quiero… por favor». Watch the accents.", "Escreva o pedido completo com «Quiero… por favor». Cuidado com os acentos."),
        items: [
          { p: "un café · un croissant", k: ["Quiero un café y un croissant, por favor."], e: t("«y» une las dos cosas; café lleva tilde.", "«y» joins the two things; café has an accent.", "«y» une as duas coisas; café leva acento."), h: t("Quiero un… y un…", "Quiero un… y un…", "Quiero un… y un…") },
          { p: "un té · un pastel", k: ["Quiero un té y un pastel, por favor."], e: t("té lleva tilde.", "té has an accent.", "té leva acento."), h: t("Quiero un… y un…", "Quiero un… y un…", "Quiero un… y un…") },
          { p: "un jugo · un sándwich", k: ["Quiero un jugo y un sándwich, por favor."], e: t("sándwich lleva tilde.", "sándwich has an accent.", "sándwich leva acento."), h: t("Quiero un… y un…", "Quiero un… y un…", "Quiero un… y un…") },
          { p: "un café con leche · para llevar", k: ["Quiero un café con leche para llevar, por favor."], e: t("pedido + «para llevar» + «por favor».", "order + «para llevar» + «por favor».", "pedido + «para llevar» + «por favor»."), h: t("Quiero un… para llevar…", "Quiero un… para llevar…", "Quiero un… para llevar…") },
          { p: "preguntar el precio", k: ["¿Cuánto es?"], e: t("La pregunta del precio.", "The price question.", "A pergunta do preço."), h: t("Dos palabras.", "Two words.", "Duas palavras.") },
          { p: "preguntar si hay té", k: ["¿Tienen té?"], e: t("¿Tienen + algo?", "¿Tienen + something?", "¿Tienen + algo?"), h: t("¿Tienen…?", "¿Tienen…?", "¿Tienen…?") }
        ]
      }
    ],
    reto: {
      consigna: t("Un café te escribe: «Hola. ¿Qué quiere pedir?». Respóndele con tu pedido.", "A café writes to you: «Hola. ¿Qué quiere pedir?». Reply with your order.", "Um café escreve para você: «Hola. ¿Qué quiere pedir?». Responda com o seu pedido."),
      ruta: ["Hola.", "Quiero un… por favor.", "¿Cuánto es?", "Para llevar. / Para tomar aquí."],
      lista: [
        t("Un saludo.", "A greeting.", "Uma saudação."),
        t("Lo que quieres con «Quiero… por favor».", "What you want with «Quiero… por favor».", "O que você quer com «Quiero… por favor»."),
        t("La pregunta «¿Cuánto es?».", "The question «¿Cuánto es?».", "A pergunta «¿Cuánto es?».")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
