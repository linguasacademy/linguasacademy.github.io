/* Práctica autónoma · A1 · En el café (adultos · S2 pedir en un café) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: escucha y arma, dilo con fichas, une, escucha y escribe, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-en-el-cafe"] = {
    estilo: "libro",
    tematica: "comida",
    objetivo: t("Pedir en un café, preguntar si hay algo, preguntar el precio y pagar", "Order at a café, ask if they have something, ask the price and pay", "Pedir num café, perguntar se tem algo, perguntar o preço e pagar"),
    repaso: [
      t("¿Me regala un tinto, por favor?", "Can I have a black coffee, please?", "Me vê um cafezinho, por favor?"),
      t("¿Tiene empanadas? · Sí, sí hay. / No, no hay.", "Do you have empanadas? · Yes, we do. / No, we don't.", "Tem empanadas? · Sim, tem. / Não, não tem."),
      t("¿Cuánto es? · Son cinco mil pesos.", "How much is it? · It's five thousand pesos.", "Quanto é? · São cinco mil pesos."),
      t("¿Algo más? · No, gracias.", "Anything else? · No, thank you.", "Mais alguma coisa? · Não, obrigado."),
      t("Para llevar. / Para tomar aquí. · La cuenta, por favor.", "To go. / For here. · The bill, please.", "Para levar. / Para consumir aqui. · A conta, por favor.")
    ],
    ejercicios: [
      {
        tipo: "escucha",
        consigna: t("Escucha y arma la frase. Sobran palabras.", "Listen and build the sentence. Some words are extra.", "Ouça e monte a frase. Sobram palavras."),
        items: [
          { k: "Quiero un tinto, por favor.", x: ["quieres", "jugo"], e: t("Para pedir: «Quiero» + lo que quieres + «por favor».", "To order: «Quiero» + what you want + «por favor».", "Para pedir: «Quiero» + o que você quer + «por favor».") },
          { k: "¿Me regala un pandebono?", x: ["regalo", "una"], e: t("«¿Me regala…?» es la forma amable de Colombia.", "«¿Me regala…?» is the polite Colombian way.", "«¿Me regala…?» é o jeito educado da Colômbia.") },
          { k: "¿Tiene empanadas hoy?", x: ["tengo", "hay"], e: t("Le preguntas al mesero: «¿Tiene…?».", "You ask the waiter: «¿Tiene…?».", "Você pergunta ao garçom: «¿Tiene…?».") },
          { k: "No, no hay.", x: ["tiene", "sí"], e: t("Cuando no hay algo: «No, no hay».", "When they don't have it: «No, no hay».", "Quando não tem: «No, no hay».") },
          { k: "Son cuatro mil pesos.", x: ["es", "cinco"], e: t("Para el precio: «Son… mil pesos».", "For the price: «Son… mil pesos».", "Para o preço: «Son… mil pesos».") },
          { k: "Un jugo de mora para llevar.", x: ["tomar", "aquí"], e: t("«Para llevar»: no te lo tomas en el café.", "«Para llevar»: you don't drink it at the café.", "«Para llevar»: você não toma no café.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Dilo en español con las fichas. Sobran palabras.", "Say it in Spanish with the tiles. Some words are extra.", "Diga em espanhol com as peças. Sobram palavras."),
        items: [
          { p: t("Pides un café con leche con amabilidad.", "I'd like a coffee with milk, please.", "Quero um café com leite, por favor."), k: "Quiero un café con leche, por favor.", x: ["tengo", "agua"], e: t("café con leche = café + leche.", "café con leche = coffee with milk.", "café con leche = café com leite."), h: t("Empieza con «Quiero».", "Start with «Quiero».", "Comece com «Quiero».") },
          { p: t("Preguntas si hay arepas con queso.", "Do you have cheese arepas?", "Tem arepas com queijo?"), k: "¿Tiene arepas con queso?", x: ["hay", "de"], e: t("¿Tiene + lo que buscas?", "¿Tiene + what you want?", "¿Tiene + o que você procura?"), h: t("Es una pregunta: «¿Tiene…».", "It's a question: «¿Tiene…».", "É uma pergunta: «¿Tiene…».") },
          { p: t("Preguntas el precio de todo.", "How much is everything?", "Quanto é tudo?"), k: "¿Cuánto es todo?", x: ["son", "cuántos"], e: t("«¿Cuánto es?» y «todo» al final.", "«¿Cuánto es?» and «todo» at the end.", "«¿Cuánto es?» e «todo» no final."), h: t("Tres palabras.", "Three words.", "Três palavras.") },
          { p: t("El mesero dice «¿Algo más?» y no quieres nada más.", "No, thank you, nothing else.", "Não, obrigado, mais nada."), k: "No, gracias, nada más.", x: ["sí", "algo"], e: t("«Nada más» = no quieres otra cosa.", "«Nada más» = nothing else.", "«Nada más» = mais nada."), h: t("Empieza con «No».", "Start with «No».", "Comece com «No».") },
          { p: t("Te quedas en el café para tomarlo.", "For here, please.", "Para consumir aqui, por favor."), k: "Para tomar aquí, por favor.", x: ["llevar", "allá"], e: t("«Para tomar aquí»: te quedas en el café.", "«Para tomar aquí»: you stay at the café.", "«Para tomar aquí»: você fica no café."), h: t("Empieza con «Para».", "Start with «Para».", "Comece com «Para».") },
          { p: t("Quieres pagar.", "The bill, please.", "A conta, por favor."), k: "La cuenta, por favor.", x: ["el", "cuánto"], e: t("Así pides la cuenta al final.", "That's how you ask for the bill.", "Assim você pede a conta no final."), h: t("Empieza con «La».", "Start with «La».", "Comece com «La».") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada frase del café con lo que significa.", "Match each café phrase with its meaning.", "Ligue cada frase do café ao que significa."),
        pares: [
          ["¿Qué desea?", t("el mesero pregunta qué quieres", "What would you like?", "O que deseja?")],
          ["¿Algo más?", t("el mesero pregunta si quieres otra cosa", "Anything else?", "Mais alguma coisa?")],
          ["un tinto", t("un café negro pequeño", "a small black coffee", "um cafezinho preto")],
          ["la cuenta", t("el papel con lo que pagas", "the bill", "a conta")],
          ["para llevar", t("no lo tomas en el café", "to go", "para levar")],
          ["la propina", t("dinero extra para el mesero", "the tip", "a gorjeta")]
        ]
      },
      {
        tipo: "escucha",
        consigna: t("Escucha y escribe lo que oyes.", "Listen and write what you hear.", "Ouça e escreva o que ouvir."),
        items: [
          { k: ["¿Cuánto es?", "Cuánto es"], modo: "escribe", e: t("«Cuánto» lleva tilde.", "«Cuánto» has an accent.", "«Cuánto» leva acento.") },
          { k: ["No, gracias.", "No gracias"], modo: "escribe", e: t("Para decir que no quieres más.", "To say you don't want more.", "Para dizer que não quer mais.") },
          { k: ["Para llevar.", "Para llevar"], modo: "escribe", e: t("«llevar» se escribe con ll.", "«llevar» is spelled with ll.", "«llevar» se escreve com ll.") },
          { k: ["Un tinto, por favor.", "Un tinto por favor"], modo: "escribe", e: t("El pedido más corto de Colombia.", "The shortest order in Colombia.", "O pedido mais curto da Colômbia.") },
          { k: ["Son dos mil pesos.", "Son dos mil pesos", "Son 2000 pesos", "Son 2.000 pesos"], modo: "escribe", e: t("Son + número + mil pesos.", "Son + number + mil pesos.", "Son + número + mil pesos.") },
          { k: ["¿Tiene jugo de mora?", "Tiene jugo de mora"], modo: "escribe", e: t("¿Tiene + lo que buscas?", "¿Tiene + what you want?", "¿Tiene + o que você procura?") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pide con «¿Me regala…?». Escribe la frase completa.", "Order with «¿Me regala…?». Write the whole sentence.", "Peça com «¿Me regala…?». Escreva a frase completa."),
        items: [
          { p: "Quiero un tinto.", k: ["¿Me regala un tinto?", "¿Me regala un tinto, por favor?"], e: t("Quiero un… → ¿Me regala un…?", "Quiero un… → ¿Me regala un…?", "Quiero un… → ¿Me regala un…?"), h: t("¿Me regala…?", "¿Me regala…?", "¿Me regala…?") },
          { p: "Quiero una empanada.", k: ["¿Me regala una empanada?", "¿Me regala una empanada, por favor?"], e: t("«una» con empanada.", "«una» with empanada.", "«una» com empanada."), h: t("¿Me regala una…?", "¿Me regala una…?", "¿Me regala una…?") },
          { p: "Quiero un jugo de mora.", k: ["¿Me regala un jugo de mora?", "¿Me regala un jugo de mora, por favor?"], e: t("Lo que pides no cambia.", "What you order doesn't change.", "O que você pede não muda."), h: t("¿Me regala un…?", "¿Me regala un…?", "¿Me regala un…?") },
          { p: "Quiero un café con leche y un buñuelo.", k: ["¿Me regala un café con leche y un buñuelo?", "¿Me regala un café con leche y un buñuelo, por favor?"], e: t("Dos cosas con «y».", "Two things with «y».", "Duas coisas com «y»."), h: t("… y un buñuelo?", "… y un buñuelo?", "… y un buñuelo?") },
          { p: "Quiero una aromática.", k: ["¿Me regala una aromática?", "¿Me regala una aromática, por favor?"], e: t("aromática lleva tilde.", "aromática has an accent.", "aromática leva acento."), h: t("¿Me regala una…?", "¿Me regala una…?", "¿Me regala una…?") },
          { p: "Quiero la cuenta.", k: ["¿Me regala la cuenta?", "¿Me regala la cuenta, por favor?"], e: t("También para pedir la cuenta.", "Also to ask for the bill.", "Também para pedir a conta."), h: t("¿Me regala la…?", "¿Me regala la…?", "¿Me regala la…?") }
        ]
      }
    ],
    reto: {
      consigna: t("Un café te escribe por WhatsApp: «Hola. ¿Qué desea?». Responde con tu pedido.", "A café writes to you on WhatsApp: «Hola. ¿Qué desea?». Reply with your order.", "Um café escreve para você no WhatsApp: «Hola. ¿Qué desea?». Responda com o seu pedido."),
      ruta: ["Hola.", "¿Me regala… / Quiero…, por favor.", "¿Tiene…?", "¿Cuánto es?", "Para llevar. Gracias."],
      lista: [
        t("Un saludo.", "A greeting.", "Uma saudação."),
        t("Lo que quieres con «Quiero…» o «¿Me regala…?».", "What you want with «Quiero…» or «¿Me regala…?».", "O que você quer com «Quiero…» ou «¿Me regala…?»."),
        t("Una pregunta: «¿Tiene…?» o «¿Cuánto es?».", "A question: «¿Tiene…?» or «¿Cuánto es?».", "Uma pergunta: «¿Tiene…?» ou «¿Cuánto es?»."),
        t("«por favor» y «gracias».", "«por favor» and «gracias».", "«por favor» e «gracias».")
      ],
      min: 1, max: 3, unidad: "frases"
    }
  };
})();
