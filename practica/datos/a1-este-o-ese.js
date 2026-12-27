/* Práctica autónoma · A1 · ¿Este o ese? (adultos · Base P5 demostrativos y colores) · estilo libro (dic. 2026)
   Crucigrama de la ropa, clasifica (aquí / ahí), mezcla de foto / sí o no / chat / armar, transforma (el color en su forma) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { sombrero: U("1509005382670-7281764d8d9a"), colores: U("1581112105372-894a39d04cc1"), pared: U("1490481651871-ab68de25d43d") };
  var A = {
    sombrero: t("Sombreros blancos y negros", "Black and white hats", "Chapéus brancos e pretos"),
    colores: t("Camisetas de muchos colores", "T-shirts in many colours", "Camisetas de muitas cores"),
    pared: t("Camisas claras en una pared blanca", "Light-coloured shirts on a white wall", "Camisas claras numa parede branca")
  };
  var V = function (s) { var may = s.charAt(0).toUpperCase() + s.slice(1); return [s, may]; };

  (window.PRACTICA = window.PRACTICA || {})["a1-este-o-ese"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás señalar cosas con este y ese y decir su color en un almacén de ropa.", "By the end, you'll be able to point at things with este and ese and say their colour in a clothes shop.", "Ao terminar, você conseguirá indicar coisas com este e ese e dizer a cor numa loja de roupa."),
    repaso: [
      t("este sombrero, esta camisa", "this hat, this shirt", "este chapéu, esta camisa"),
      t("estos zapatos, estas chaquetas", "these shoes, these jackets", "estes sapatos, estas jaquetas"),
      t("ese sombrero, esa camisa", "that hat, that shirt", "esse chapéu, essa camisa"),
      t("esos zapatos, esas chaquetas", "those shoes, those jackets", "esses sapatos, essas jaquetas"),
      t("la camisa blanca, los zapatos negros", "the white shirt, the black shoes", "a camisa branca, os sapatos pretos")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la ropa.", "Complete the clothes crossword.", "Complete as palavras cruzadas da roupa."),
        items: [
          { k: "camisa", c: "Ropa con botones para la parte de arriba." },
          { k: "zapatos", c: "Van en los pies." },
          { k: "sombrero", c: "Va en la cabeza." },
          { k: "vestido", c: "Ropa de mujer de una sola pieza." },
          { k: "chaqueta", c: "Ropa para el frío, encima de la camisa." },
          { k: "bolso", c: "Aquí llevas tus cosas." },
          { k: "talla", c: "S, M o L." },
          { k: "blanco", c: "El color de la leche." }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Aquí o ahí? Pon cada palabra en su grupo.", "Here or there? Put each word in its group.", "Aqui ou aí? Coloque cada palavra no seu grupo."),
        grupos: [t("aquí, cerca de mí", "here, near me", "aqui, perto de mim"), t("ahí, cerca de ti", "there, near you", "aí, perto de você")],
        items: [
          { p: "esta camisa", k: 0, e: m("esta = aquí") },
          { p: "esos zapatos", k: 1, e: m("esos = ahí") },
          { p: "ese sombrero", k: 1, e: m("ese = ahí") },
          { p: "estos pantalones", k: 0, e: m("estos = aquí") },
          { p: "esa chaqueta", k: 1, e: m("esa = ahí") },
          { p: "este bolso", k: 0, e: m("este = aquí") },
          { p: "estas camisetas", k: 0, e: m("estas = aquí") },
          { p: "esas camisas", k: 1, e: m("esas = ahí") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.sombrero, alt: A.sombrero, p: "Estos sombreros son blancos y negros.", k: 0, e: t("Sí: son sombreros vueltiaos.", "Yes: they are vueltiao hats.", "Sim: são chapéus vueltiaos.") },
          { tipo: "dialogo", l: [["Sara", "Buenas tardes. ¿Cuánto cuesta ___ camisa?"], ["Vendedor", "Esa camisa cuesta cincuenta mil pesos."]], o: [m("este"), m("esta"), m("estos")], k: 1, e: t("La camisa: esta camisa.", "La camisa: esta camisa.", "La camisa: esta camisa.") },
          { tipo: "foto", p: "Aquí hay ropa de muchos colores.", f: [F.pared, F.colores, F.sombrero], alt: [A.pared, A.colores, A.sombrero], k: 1, e: t("Rojo, amarillo, verde, azul…", "Red, yellow, green, blue…", "Vermelho, amarelo, verde, azul…") },
          { tipo: "ordena", p: t("Pide los zapatos negros que tienes aquí.", "Ask for the black shoes you have here.", "Peça os sapatos pretos que estão aqui."), k: "Quiero estos zapatos negros.", x: ["esta", "negro"], e: t("Los zapatos: estos, negros.", "Los zapatos: estos, negros.", "Los zapatos: estos, negros.") },
          { tipo: "dialogo", l: [["Sara", "¿Y esos zapatos ___?"], ["Vendedor", "¿Estos? Cien mil pesos."]], o: [m("negros"), m("negro"), m("negras")], k: 0, e: t("Los zapatos: negros.", "Los zapatos: negros.", "Los zapatos: negros.") },
          { tipo: "vf", f: F.pared, alt: A.pared, p: "En esta foto hay zapatos rojos.", k: 1, e: t("No: hay camisas.", "No: there are shirts.", "Não: há camisas.") },
          { tipo: "ordena", p: t("Di el color de la camisa que tienes aquí: blanco.", "Say the colour of the shirt you have here: white.", "Diga a cor da camisa que está aqui: branco."), k: "Esta camisa es blanca.", x: ["Este", "blanco"], e: t("La camisa: esta, blanca.", "La camisa: esta, blanca.", "La camisa: esta, blanca.") },
          { tipo: "dialogo", l: [["Vendedor", "¿Quiere este sombrero o ___ sombrero?"], ["Sara", "Quiero ese, gracias."]], o: [m("esa"), m("esos"), m("ese")], k: 2, e: t("El sombrero: ese sombrero.", "El sombrero: ese sombrero.", "El sombrero: ese sombrero.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe el color en su forma.", "Write the colour in the right form.", "Escreva a cor na forma certa."),
        items: [
          { p: "la camisa · blanco", k: V("blanca"), e: m("la camisa blanca"), h: m("blanc…") },
          { p: "los zapatos · negro", k: V("negros"), e: m("los zapatos negros"), h: m("negr…") },
          { p: "las chaquetas · rojo", k: V("rojas"), e: m("las chaquetas rojas"), h: m("roj…") },
          { p: "los pantalones · azul", k: V("azules"), e: m("los pantalones azules"), h: m("azul…") },
          { p: "la camiseta · verde", k: V("verde"), e: m("la camiseta verde"), h: m("verd…") },
          { p: "el vestido · amarillo", k: V("amarillo"), e: m("el vestido amarillo"), h: m("amarill…") },
          { p: "las camisas · verde", k: V("verdes"), e: m("las camisas verdes"), h: m("verd…") },
          { p: "los sombreros · blanco", k: V("blancos"), e: m("los sombreros blancos"), h: m("blanc…") }
        ]
      }
    ],
    reto: {
      consigna: t("Estás en un almacén de ropa. Escribe qué quieres: dos cosas que tienes aquí y una cosa que está ahí, con su color. Pero no hay tu talla de una cosa: pide otra. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are in a clothes shop. Write what you want: two things you have here and one thing that is there, with their colour. But one thing is not available in your size: ask for another. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você está numa loja de roupa. Escreva o que você quer: duas coisas que estão aqui e uma coisa que está aí, com a cor. Mas não há o seu tamanho de uma coisa: peça outra. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Quiero esta… y estos…", "¿Cuánto cuesta ese…?", "Entonces quiero…"],
      lista: [
        t("Dos cosas con este, esta, estos o estas.", "Two things with este, esta, estos or estas.", "Duas coisas com este, esta, estos ou estas."),
        t("Una cosa con ese, esa, esos o esas.", "One thing with ese, esa, esos or esas.", "Uma coisa com ese, esa, esos ou esas."),
        t("Los colores en su forma.", "Colours in the right form.", "As cores na forma certa.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
