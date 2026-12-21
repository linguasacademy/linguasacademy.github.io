/* Práctica autónoma · A1 · En el café (adultos · S2 pedir en un café) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: escucha y arma, dilo con fichas, une, escucha y escribe, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { jugos: U("1760623681430-9224e69d9683"), termo: U("1561667600-3475b32d30b8"), arepas: U("1619683909099-03814b162136"), datafono: U("1753351055179-3aeb172826f4"), mesero: U("1753351055117-f24d8baa682e") };

  (window.PRACTICA = window.PRACTICA || {})["a1-en-el-cafe"] = {
    repasoTipo: "huecos",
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
        tipo: "mezcla",
        consigna: t("Mira, lee y arma.", "Look, read and build.", "Olhe, leia e monte."),
        items: [
          { tipo: "foto", p: "Un jugo, por favor.", f: [F.jugos, F.termo, F.arepas], alt: [t("Dos jugos en la mesa", "Two juices on the table", "Dois sucos na mesa"), t("Café de un termo", "Coffee from a flask", "Café de uma garrafa térmica"), t("Dos arepas", "Two arepas", "Duas arepas")], k: 0, e: t("un jugo = bebida de fruta.", "un jugo = a fruit juice.", "un jugo = um suco.") },
          { tipo: "ordena", pista: "e", k: "Quiero un tinto, por favor.", x: ["quieres", "jugo"], e: t("Para pedir: «Quiero» + lo que quieres + «por favor».", "To order: «Quiero» + what you want + «por favor».", "Para pedir: «Quiero» + o que você quer + «por favor».") },
          { tipo: "vf", f: F.datafono, alt: t("Una clienta paga con tarjeta", "A customer pays by card", "Uma cliente paga com cartão"), p: "La clienta paga la cuenta.", k: 0, e: t("Sí: paga con el datáfono.", "Yes: she pays with the card machine.", "Sim: ela paga com a maquininha.") },
          { tipo: "ordena", p: t("Pides un café con leche con amabilidad.", "I'd like a coffee with milk, please.", "Quero um café com leite, por favor."), k: "Quiero un café con leche, por favor.", x: ["tengo", "agua"], e: t("café con leche = café + leche.", "café con leche = coffee with milk.", "café con leche = café com leite."), h: t("Empieza con «Quiero».", "Start with «Quiero».", "Comece com «Quiero».") },
          { tipo: "dialogo", l: [["Mesero", "¿Qué desea?"], ["Cliente", "___ un tinto, por favor."]], o: [m("Quiero"), m("Quieres"), m("Tiene")], k: 0, e: t("Tú pides: «Quiero».", "You order: «Quiero».", "Você pede: «Quiero».") },
          { tipo: "ordena", pista: "e", k: "¿Tiene empanadas hoy?", x: ["tengo", "hay"], e: t("Le preguntas al mesero: «¿Tiene…?».", "You ask the waiter: «¿Tiene…?».", "Você pergunta ao garçom: «¿Tiene…?».") },
          { tipo: "ordena", p: t("Preguntas el precio de todo.", "How much is everything?", "Quanto é tudo?"), k: "¿Cuánto es todo?", x: ["son", "cuántos"], e: t("«¿Cuánto es?» y «todo» al final.", "«¿Cuánto es?» and «todo» at the end.", "«¿Cuánto es?» e «todo» no final."), h: t("Tres palabras.", "Three words.", "Três palavras.") },
          { tipo: "vf", f: F.termo, alt: t("Una persona sirve café de un termo", "Someone pours coffee from a flask", "Uma pessoa serve café de uma garrafa térmica"), p: "Es un jugo de mora.", k: 1, e: t("No: es café, un tinto.", "No: it is coffee, a tinto.", "Não: é café, um tinto.") }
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
        tipo: "mezcla",
        consigna: t("Lee, arma y contesta.", "Read, build and answer.", "Leia, monte e responda."),
        items: [
          { tipo: "completa", p: "¿___ es?", k: ["Cuánto"], e: t("«Cuánto» lleva tilde.", "«Cuánto» has an accent.", "«Cuánto» leva acento."), h: t("«Cuánto» lleva tilde.", "«Cuánto» has an accent.", "«Cuánto» leva acento.") },
          { tipo: "dialogo", l: [["Cliente", "¿Cuánto es?"], ["Mesero", "___ cuatro mil pesos."]], o: [m("Son"), m("Es"), m("Hay")], k: 0, e: t("Para el precio: «Son… mil pesos».", "For the price: «Son… mil pesos».", "Para o preço: «Son… mil pesos».") },
          { tipo: "completa", p: "Para ___.", k: ["llevar"], e: t("«llevar» se escribe con ll.", "«llevar» is spelled with ll.", "«llevar» se escreve com ll."), h: t("«llevar» se escribe con ll.", "«llevar» is spelled with ll.", "«llevar» se escreve com ll.") },
          { tipo: "ordena", p: t("Te quedas en el café para tomarlo.", "For here, please.", "Para consumir aqui, por favor."), k: "Para tomar aquí, por favor.", x: ["llevar", "allá"], e: t("«Para tomar aquí»: te quedas en el café.", "«Para tomar aquí»: you stay at the café.", "«Para tomar aquí»: você fica no café."), h: t("Empieza con «Para».", "Start with «Para».", "Comece com «Para».") },
          { tipo: "dialogo", l: [["Mesero", "¿Algo más?"], ["Cliente", "No, gracias, ___ más."]], o: [m("nada"), m("algo"), m("todo")], k: 0, e: t("«Nada más» = no quieres otra cosa.", "«Nada más» = nothing else.", "«Nada más» = mais nada.") },
          { tipo: "ordena", pista: "e", k: ["Son dos mil pesos.", "Son dos mil pesos", "Son 2000 pesos", "Son 2.000 pesos"], e: t("Son + número + mil pesos.", "Son + number + mil pesos.", "Son + número + mil pesos.") },
          { tipo: "foto", p: "¿Me regala una arepa?", f: [F.termo, F.arepas, F.mesero], alt: [t("Café de un termo", "Coffee from a flask", "Café de uma garrafa térmica"), t("Dos arepas", "Two arepas", "Duas arepas"), t("Un mesero anota", "A waiter writes", "Um garçom anota")], k: 1, e: t("una arepa = pan redondo de maíz.", "una arepa = round corn bread.", "una arepa = pão redondo de milho.") },
          { tipo: "ordena", pista: "e", k: ["¿Tiene jugo de mora?", "Tiene jugo de mora"], e: t("¿Tiene + lo que buscas?", "¿Tiene + what you want?", "¿Tiene + o que você procura?") }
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
      consigna: t("Un café te escribe por WhatsApp: «Hola. ¿Qué desea?». Responde con tu pedido. El café responde: «Se acabó el pandebono». Tienes 10.000 pesos: pide otra cosa.", "A café writes to you on WhatsApp: «Hola. ¿Qué desea?». Reply with your order. The café replies: «Se acabó el pandebono». You have 10,000 pesos: order something else.", "Um café escreve para você no WhatsApp: «Hola. ¿Qué desea?». Responda com o seu pedido. O café responde: «Se acabó el pandebono». Você tem 10.000 pesos: peça outra coisa."),
      ruta: ["Hola.", "¿Me regala… / Quiero…, por favor.", "¿Tiene…?", "¿Cuánto es?", "Para llevar. Gracias.", "¿No hay…? Entonces me regala…"],
      lista: [
        t("Un saludo.", "A greeting.", "Uma saudação."),
        t("Lo que quieres con «Quiero…» o «¿Me regala…?».", "What you want with «Quiero…» or «¿Me regala…?».", "O que você quer com «Quiero…» ou «¿Me regala…?»."),
        t("Una pregunta: «¿Tiene…?» o «¿Cuánto es?».", "A question: «¿Tiene…?» or «¿Cuánto es?».", "Uma pergunta: «¿Tiene…?» ou «¿Cuánto es?»."),
        t("«por favor» y «gracias».", "«por favor» and «gracias».", "«por favor» e «gracias»."),
        t("Otra cosa, porque se acabó el pandebono.", "Something else, because the pandebono is sold out.", "Outra coisa, porque o pandebono acabou.")
      ],
      min: 1, max: 3, unidad: "frases"
    }
  };
})();
