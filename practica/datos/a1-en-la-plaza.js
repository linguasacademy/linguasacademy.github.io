/* Práctica autónoma · A1 · En la plaza de mercado (adultos · S4 comprar) · estilo libro (dic. 2026)
   Sopa de frutas y verduras, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (vale / valen) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { puesto: U("1729622493745-03ca9590c64a"), verduras: U("1557844352-761f2565b576"), plaza: U("1759374514091-74aa7d9d073f"), naranjas: U("1775825772601-7303b3988dee") };
  var A = {
    puesto: t("Un puesto con muchas frutas", "A stall with lots of fruit", "Uma banca com muitas frutas"),
    verduras: t("Verduras en canastas", "Vegetables in baskets", "Verduras em cestas"),
    plaza: t("Una plaza de mercado con techo", "A covered market", "Um mercado coberto"),
    naranjas: t("Una mano escoge naranjas", "A hand picks oranges", "Uma mão escolhe laranjas")
  };

  (window.PRACTICA = window.PRACTICA || {})["a1-en-la-plaza"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás pedir frutas y verduras en la plaza, preguntar el precio con «vale / valen» y pagar.", "By the end, you'll be able to ask for fruit and vegetables at the market, ask the price with «vale / valen» and pay.", "Ao terminar, você conseguirá pedir frutas e verduras na feira, perguntar o preço com «vale / valen» e pagar."),
    repaso: [
      t("A la orden. ¿Qué le doy? · Me regala una libra de tomate.", "Can I help you? What can I get you? · A pound of tomatoes, please.", "Pois não. O que vai ser? · Me vê meio quilo de tomate."),
      t("¿Cuánto vale la piña? · ¿Cuánto valen los mangos?", "How much is the pineapple? · How much are the mangoes?", "Quanto custa o abacaxi? · Quanto custam as mangas?"),
      t("una libra (medio kilo) · una docena (12) · un kilo · una bolsa", "a pound (half a kilo) · a dozen (12) · a kilo · a bag", "uma libra (meio quilo) · uma dúzia (12) · um quilo · um saco"),
      t("¿Algo más? · No, eso es todo. ¿Cuánto es todo?", "Anything else? · No, that's all. How much is it all?", "Mais alguma coisa? · Não, é só isso. Quanto deu tudo?"),
      t("la ñapa: un poco más, gratis", "la ñapa: a little extra, free", "la ñapa: um pouquinho a mais, de graça")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las frutas y las verduras.", "Find the fruit and vegetables.", "Encontre as frutas e as verduras."),
        items: [
          { k: "piña", g: t("tiene corona", "the pineapple", "o abacaxi") },
          { k: "papa", g: t("para papas fritas", "the potato", "a batata") },
          { k: "mango", g: t("amarillo y dulce", "the mango", "a manga") },
          { k: "fresa", g: t("roja y pequeña", "the strawberry", "o morango") },
          { k: "tomate", g: t("rojo, en ensalada", "the tomato", "o tomate") },
          { k: "banano", g: t("amarillo y largo", "the banana", "a banana") },
          { k: "pepino", g: t("verde y largo", "the cucumber", "o pepino") },
          { k: "uvas", g: t("verdes o moradas", "the grapes", "as uvas") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.puesto, alt: A.puesto, p: "En el puesto hay frutas.", k: 0, e: t("Sí: hay sandía, uvas, naranjas…", "Yes: watermelon, grapes, oranges…", "Sim: melancia, uvas, laranjas…") },
          { tipo: "foto", p: "Una persona escoge naranjas.", f: [F.verduras, F.naranjas, F.puesto], alt: [A.verduras, A.naranjas, A.puesto], k: 1, e: t("Una mano toma una naranja.", "A hand takes an orange.", "Uma mão pega uma laranja.") },
          { tipo: "dialogo", l: [["Vendedor", "A la orden. ¿Qué le ___?"], ["Clienta", "Me regala una libra de tomate."]], o: [m("doy"), m("das"), m("regala")], k: 0, e: t("El vendedor dice: «¿Qué le doy?».", "The seller says: «¿Qué le doy?».", "O vendedor diz: «¿Qué le doy?».") },
          { tipo: "ordena", p: t("Pides una libra de papa.", "A pound of potatoes, please.", "Me vê meio quilo de batata."), k: "Me regala una libra de papa.", x: ["doy", "docena"], e: t("Me regala + cantidad + de + cosa.", "Me regala + amount + de + thing.", "Me regala + quantidade + de + coisa.") },
          { tipo: "vf", f: F.verduras, alt: A.verduras, p: "Hay pescado y carne.", k: 1, e: t("No: hay verduras, como brócoli y zanahoria.", "No: there are vegetables, like broccoli and carrots.", "Não: há verduras, como brócolis e cenoura.") },
          { tipo: "dialogo", l: [["Cliente", "¿Cuánto ___ los mangos?"], ["Vendedora", "Mil pesos cada uno."]], o: [m("valen"), m("vale"), m("cuesta")], k: 0, e: t("Varias cosas (los mangos): «valen».", "Several things (los mangos): «valen».", "Várias coisas (los mangos): «valen».") },
          { tipo: "foto", p: "Es una plaza grande, con techo.", f: [F.naranjas, F.puesto, F.plaza], alt: [A.naranjas, A.puesto, A.plaza], k: 2, e: t("Muchos puestos y un techo alto.", "Many stalls and a high roof.", "Muitas bancas e um teto alto.") },
          { tipo: "ordena", p: t("Preguntas el precio de la piña.", "How much is the pineapple?", "Quanto custa o abacaxi?"), k: "¿Cuánto vale la piña?", x: ["valen", "los"], e: t("Una cosa (la piña): «vale».", "One thing (la piña): «vale».", "Uma coisa (la piña): «vale».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["A la orden.", "A la orden"], e: t("Lo dice el vendedor cuando llegas.", "The seller says it when you arrive.", "O vendedor diz quando você chega.") },
          { tipo: "ordena", pista: "e", k: "Me regala una docena de huevos.", x: ["libra", "doy"], p: t("Pides 12 huevos, con cortesía.", "You politely ask for 12 eggs.", "Você pede 12 ovos, com educação."), e: t("una docena = 12.", "una docena = 12.", "una docena = 12.") },
          { tipo: "completa", p: "¿Algo ___?", k: ["más"], e: t("Y tú dices: «No, eso es todo».", "And you say: «No, eso es todo».", "E você diz: «No, eso es todo»."), h: t("Y tú dices: «No, eso es todo».", "And you say: «No, eso es todo».", "E você diz: «No, eso es todo».") },
          { tipo: "dialogo", l: [["Clienta", "¿Cuánto vale la libra de fresa?"], ["Vendedor", "Vale ___ mil pesos."]], o: [m("cuatro"), m("cuatros"), m("cuarta")], k: 0, e: t("Los números no cambian: «cuatro mil».", "Numbers don't change: «cuatro mil».", "Os números não mudam: «cuatro mil».") },
          { tipo: "ordena", pista: "e", k: "¿Cuánto valen las naranjas?", x: ["vale", "la"], p: t("Son varias frutas: verbo y artículo en plural.", "Several fruits: plural verb and article.", "Várias frutas: verbo e artigo no plural."), e: t("las naranjas → valen.", "las naranjas → valen.", "las naranjas → valen.") },
          { tipo: "ordena", pista: "e", k: ["No, eso es todo.", "No, eso es todo", "No eso es todo."], e: t("Para terminar la compra.", "To finish shopping.", "Para terminar a compra.") },
          { tipo: "ordena", pista: "e", k: "¿Cuánto es todo?", x: ["valen", "cuesta"], e: t("Preguntas el total.", "You ask for the total.", "Você pergunta o total.") },
          { tipo: "dialogo", l: [["Vendedora", "Son cinco mil. Y le doy la ___."], ["Cliente", "¡Gracias!"]], o: [m("ñapa"), m("libra"), m("bolsa")], k: 0, e: t("La ñapa: un poco más, gratis.", "La ñapa: a little extra, free.", "La ñapa: um pouquinho a mais, de graça.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pregunta el precio: «¿Cuánto vale…?» o «¿Cuánto valen…?».", "Ask the price: «¿Cuánto vale…?» or «¿Cuánto valen…?».", "Pergunte o preço: «¿Cuánto vale…?» ou «¿Cuánto valen…?»."),
        items: [
          { p: "la piña", k: ["¿Cuánto vale la piña?", "Cuánto vale la piña?", "¿Cuanto vale la piña?"], e: t("una cosa → vale", "one thing → vale", "uma coisa → vale"), h: t("¿Cuánto vale…", "¿Cuánto vale…", "¿Cuánto vale…") },
          { p: "los mangos", k: ["¿Cuánto valen los mangos?", "Cuánto valen los mangos?", "¿Cuanto valen los mangos?"], e: t("varias cosas → valen", "several things → valen", "várias coisas → valen"), h: t("¿Cuánto valen…", "¿Cuánto valen…", "¿Cuánto valen…") },
          { p: "el aguacate", k: ["¿Cuánto vale el aguacate?", "Cuánto vale el aguacate?", "¿Cuanto vale el aguacate?"], e: t("el aguacate → vale", "el aguacate → vale", "el aguacate → vale"), h: t("¿Cuánto v…", "¿Cuánto v…", "¿Cuánto v…") },
          { p: "las fresas", k: ["¿Cuánto valen las fresas?", "Cuánto valen las fresas?", "¿Cuanto valen las fresas?"], e: t("las fresas → valen", "las fresas → valen", "las fresas → valen"), h: t("¿Cuánto v…", "¿Cuánto v…", "¿Cuánto v…") },
          { p: "la libra de tomate", k: ["¿Cuánto vale la libra de tomate?", "Cuánto vale la libra de tomate?", "¿Cuanto vale la libra de tomate?"], e: t("la libra (una) → vale", "la libra (one) → vale", "la libra (uma) → vale"), h: t("¿Cuánto vale la…", "¿Cuánto vale la…", "¿Cuánto vale la…") },
          { p: "los huevos", k: ["¿Cuánto valen los huevos?", "Cuánto valen los huevos?", "¿Cuanto valen los huevos?"], e: t("los huevos → valen", "los huevos → valen", "los huevos → valen"), h: t("¿Cuánto valen…", "¿Cuánto valen…", "¿Cuánto valen…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escríbele a tu vendedor de la plaza: pide dos cosas y pregunta el precio. El vendedor te dice: «Se acabaron los mangos». Tienes 15.000 pesos: pide otra fruta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, grábate al entregar.", "Write to your market seller: order two things and ask the price. The seller says: «Se acabaron los mangos». You have 15,000 pesos: order another fruit. Then say it out loud without reading. If your teacher assigned it, record yourself when you hand it in.", "Escreva ao seu vendedor da feira: peça duas coisas e pergunte o preço. O vendedor diz: «Se acabaron los mangos». Você tem 15.000 pesos: peça outra fruta. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, grave-se ao entregar."),
      ruta: ["Hola. Me regala una libra / una docena de…", "¿Cuánto es todo?", "¿No hay…? Entonces me regala…"],
      lista: [
        t("Pides con «Me regala…» y una cantidad: libra, docena, kilo o bolsa + de.", "You ask with «Me regala…» and an amount: libra, docena, kilo or bolsa + de.", "Você pede com «Me regala…» e uma quantidade: libra, docena, kilo ou bolsa + de."),
        t("Preguntas el precio: «¿Cuánto vale / valen…?» o «¿Cuánto es todo?».", "You ask the price: «¿Cuánto vale / valen…?» or «¿Cuánto es todo?».", "Você pergunta o preço: «¿Cuánto vale / valen…?» ou «¿Cuánto es todo?»."),
        t("Otra fruta, porque se acabaron los mangos.", "Another fruit, because the mangoes are sold out.", "Outra fruta, porque as mangas acabaram.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
