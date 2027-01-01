/* Práctica autónoma · A1 · ¿Me repite el número? (adultos · Base P3 números del 0 al 100) · estilo libro (dic. 2026)
   Sopa de números, clasifica (menos de 50 / más de 50), mezcla de foto / sí o no / chat / armar, transforma (del número a la palabra) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { moto: U("1617347454431-f49d7ff5c3b1"), caja: U("1678443316613-dbc3261c8b50"), puerta: U("1771101961103-024bf59cf4f1") };
  var A = {
    moto: t("Un domiciliario en una moto roja", "A delivery rider on a red motorbike", "Um entregador numa moto vermelha"),
    caja: t("Una caja de pizza en una mesa", "A pizza box on a table", "Uma caixa de pizza numa mesa"),
    puerta: t("Una puerta con el número 153", "A door with the number 153", "Uma porta com o número 153")
  };
  var V = function (s) { var o = [s]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-me-repite-el-numero"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "numeros",
    objetivo: t("Al terminar, podrás decir y entender números del 0 al 100: pedidos, direcciones, teléfonos y precios.", "By the end, you'll be able to say and understand numbers from 0 to 100: orders, addresses, phone numbers and prices.", "Ao terminar, você conseguirá dizer e entender números de 0 a 100: pedidos, endereços, telefones e preços."),
    repaso: [
      t("once, doce, trece, catorce, quince", "11, 12, 13, 14, 15", "11, 12, 13, 14, 15"),
      t("dieciséis, diecisiete, dieciocho, diecinueve", "16, 17, 18, 19", "16, 17, 18, 19"),
      t("veinte, treinta, cuarenta, cincuenta", "20, 30, 40, 50", "20, 30, 40, 50"),
      t("treinta y uno, cuarenta y cinco", "31, 45", "31, 45"),
      t("un jugo, una empanada", "one juice, one empanada", "um suco, uma empanada")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca los números.", "Find the numbers.", "Encontre os números."),
        items: [
          { k: "once", g: m("11") },
          { k: "quince", g: m("15") },
          { k: "veinte", g: m("20") },
          { k: "treinta", g: m("30") },
          { k: "cuarenta", g: m("40") },
          { k: "sesenta", g: m("60") },
          { k: "ochenta", g: m("80") },
          { k: "cien", g: m("100") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Menos de cincuenta o más de cincuenta? Pon cada número en su grupo.", "Less than fifty or more than fifty? Put each number in its group.", "Menos de cinquenta ou mais de cinquenta? Coloque cada número no seu grupo."),
        grupos: [t("menos de 50", "less than 50", "menos de 50"), t("más de 50", "more than 50", "mais de 50")],
        items: [
          { p: "trece", k: 0, e: m("trece = 13") },
          { p: "sesenta", k: 1, e: m("sesenta = 60") },
          { p: "dieciséis", k: 0, e: m("dieciséis = 16") },
          { p: "setenta y dos", k: 1, e: m("setenta y dos = 72") },
          { p: "noventa", k: 1, e: m("noventa = 90") },
          { p: "cuarenta y ocho", k: 0, e: m("cuarenta y ocho = 48") },
          { p: "veintiuno", k: 0, e: m("veintiuno = 21") },
          { p: "ochenta y cinco", k: 1, e: m("ochenta y cinco = 85") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.puerta, alt: A.puerta, p: "El número de la puerta tiene un uno, un cinco y un tres.", k: 0, e: t("Sí: uno, cinco, tres.", "Yes: uno, cinco, tres.", "Sim: uno, cinco, tres.") },
          { tipo: "dialogo", l: [["Restaurante", "Buenas noches. ¿Cuántas empanadas quiere?"], ["Laura", "Quiero ___ empanadas, por favor."]], o: [m("un"), m("uno"), m("tres")], k: 2, e: t("Empanadas: muchas. Tres empanadas.", "Empanadas: more than one. Tres empanadas.", "Empanadas: várias. Tres empanadas.") },
          { tipo: "foto", p: "El domiciliario llega con el pedido.", f: [F.caja, F.moto, F.puerta], alt: [A.caja, A.moto, A.puerta], k: 1, e: t("El domiciliario va en moto.", "The delivery rider goes by motorbike.", "O entregador vai de moto.") },
          { tipo: "ordena", p: t("Di tu dirección: calle 45.", "Say your address: calle 45.", "Diga o seu endereço: calle 45."), k: "Mi dirección es calle cuarenta y cinco.", x: ["cuatro", "teléfono"], e: t("45: cuarenta y cinco.", "45: cuarenta y cinco.", "45: cuarenta y cinco.") },
          { tipo: "dialogo", l: [["Laura", "¿Cuánto es el pedido completo?"], ["Restaurante", "Son ___ mil pesos."]], o: [m("veinte y ocho"), m("veintiocho"), m("veinte ocho")], k: 1, e: t("Del 21 al 29, una sola palabra: veintiocho.", "From 21 to 29, one word: veintiocho.", "Do 21 ao 29, uma palavra só: veintiocho.") },
          { tipo: "vf", f: F.caja, alt: A.caja, p: "En la mesa hay tres cajas de pizza.", k: 1, e: t("No: hay una caja.", "No: there is one box.", "Não: há uma caixa.") },
          { tipo: "ordena", p: t("Pide una bebida: 1 jugo.", "Order a drink: 1 juice.", "Peça uma bebida: 1 suco."), k: ["Quiero un jugo, por favor.", "Por favor, quiero un jugo."], x: ["uno", "una"], e: t("Uno + jugo: un jugo.", "Uno + jugo: un jugo.", "Uno + jugo: un jugo.") },
          { tipo: "dialogo", l: [["Restaurante", "¿Me repite el número del apartamento?"], ["Laura", "Claro, es el 502: ___, cero, dos."]], o: [m("cinco"), m("quince"), m("cincuenta")], k: 0, e: t("502: cinco, cero, dos.", "502: cinco, cero, dos.", "502: cinco, cero, dos.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe el número con letras.", "Write the number in words.", "Escreva o número por extenso."),
        items: [
          { p: "12", k: V("doce"), e: m("12 = doce"), h: m("do…") },
          { p: "15", k: V("quince"), e: m("15 = quince"), h: m("qui…") },
          { p: "16", k: V("dieciséis"), e: m("16 = dieciséis"), h: m("dieci…") },
          { p: "20", k: V("veinte"), e: m("20 = veinte"), h: m("ve…") },
          { p: "22", k: V("veintidós"), e: m("22 = veintidós"), h: m("veinti…") },
          { p: "31", k: V("treinta y uno"), e: m("31 = treinta y uno"), h: m("treinta y…") },
          { p: "45", k: V("cuarenta y cinco"), e: m("45 = cuarenta y cinco"), h: m("cuarenta y…") },
          { p: "100", k: V("cien"), e: m("100 = cien"), h: m("ci…") }
        ]
      }
    ],
    reto: {
      consigna: t("Llamas a un restaurante y pides un domicilio. Escribe tu pedido, tu dirección y tu teléfono. Pero no hay empanadas: pide otra cosa. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You call a restaurant and order a delivery. Write your order, your address and your phone number. But there are no empanadas: order something else. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você liga para um restaurante e pede uma entrega. Escreva o seu pedido, o seu endereço e o seu telefone. Mas não há empanadas: peça outra coisa. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Quiero… y…", "Mi dirección es…", "Mi teléfono es…"],
      lista: [
        t("Tu pedido, con números.", "Your order, with numbers.", "O seu pedido, com números."),
        t("Tu dirección.", "Your address.", "O seu endereço."),
        t("Tu teléfono.", "Your phone number.", "O seu telefone.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
