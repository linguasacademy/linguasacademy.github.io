/* Práctica autónoma · A1 · ¿Lo guardo o lo regalo? (adultos · lo, la, los, las) · contexto nuevo: las compras de la semana entre dos compañeros de apartamento · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a1-lo-guardo-o-lo-regalo"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás hablar de tus compras sin repetir el nombre de las cosas.", "By the end, you'll be able to talk about your shopping without repeating the names of things.", "Ao terminar, você conseguirá falar das suas compras sem repetir o nome das coisas."),
    repaso: [
      t("el arroz → lo · Lo compro.", "el arroz → lo · I buy it.", "el arroz → lo · Compro (o arroz)."),
      t("la leche → la · La necesito.", "la leche → la · I need it.", "la leche → la · Preciso (do leite)."),
      t("los huevos → los · Los tengo.", "los huevos → los · I have them.", "los huevos → los · Tenho (os ovos)."),
      t("las papas → las · No las veo.", "las papas → las · I don't see them.", "las papas → las · Não vejo (as batatas).")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Hoy vas al mercado. Une cada pregunta con su respuesta.", "You are going to the market today. Match each question with its answer.", "Hoje você vai ao mercado. Ligue cada pergunta à sua resposta."),
        pares: [
          ["¿Dónde compras las papas?", m("Las compro en la plaza.")],
          ["¿Cómo preparas el arroz?", m("Lo preparo con coco.")],
          ["¿Quién hace la lista?", m("La hace mi hermana.")],
          ["¿Cuándo comes los huevos?", m("Los como en el desayuno.")],
          ["¿Necesitas las bolsas?", m("Sí, las llevo siempre.")],
          ["¿Conoces al señor de la tienda?", m("Sí, lo conozco: es mi vecino.")]
        ]
      },
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "gorra", c: "La llevas en la cabeza cuando hace sol." },
          { k: "falda", c: "Ropa sin mangas ni piernas: va en la cintura." },
          { k: "corbata", c: "La usan en una oficina, con camisa." },
          { k: "talla", c: "Es un número o una letra: 40, S, XL." },
          { k: "vender", c: "Lo contrario de comprar." },
          { k: "guardar", c: "Lo contrario de botar." },
          { k: "tenis", c: "Los usas para correr." },
          { k: "arreglar", c: "Se hace con una cosa rota." }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("En la tienda: elige, arma y completa.", "At the shop: choose, build and complete.", "Na loja: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "El queso está barato. ___ compro.", o: [m("La"), m("Lo"), m("Los")], k: 1, e: t("«el queso»: «lo».", "«el queso»: «lo».", "«el queso»: «lo».") },
          { tipo: "dialogo", l: [["Iván", "¿Y la fruta?"], ["Tú", "___ compro mañana: hoy está muy cara."]], o: [m("La"), m("Lo"), m("Las")], k: 0, e: t("«la fruta»: «la».", "«la fruta»: «la».", "«la fruta»: «la».") },
          { tipo: "ordena", p: t("Hablas de las cebollas.", "I don't need them today.", "Não preciso delas hoje."), k: ["No las necesito hoy.", "Hoy no las necesito."], x: ["los", "la"], e: t("«No» + las + verbo.", "«No» + las + verb.", "«No» + las + verbo.") },
          { tipo: "elige", p: "Los tomates están feos. No ___.", o: [m("compro los"), m("los compro")], k: 1, e: t("Va antes del verbo.", "It goes before the verb.", "Vai antes do verbo.") },
          { tipo: "dialogo", l: [["Cajera", "¿Quiere la bolsa?"], ["Tú", "No, gracias. No ___ necesito."]], o: [m("lo"), m("las"), m("la")], k: 2, e: t("«la bolsa»: «la».", "«la bolsa»: «la».", "«la bolsa»: «la».") },
          { tipo: "completa", p: "¿El pan? ___ tengo en el morral.", k: ["Lo"], e: t("«el pan»: «lo».", "«el pan»: «lo».", "«el pan»: «lo»."), h: t("Es «el pan».", "It is «el pan».", "É «el pan».") },
          { tipo: "ordena", p: t("Hablas de los dulces.", "I keep them in the drawer.", "Guardo na gaveta."), k: ["Los guardo en el cajón.", "En el cajón los guardo."], x: ["las", "lo"], e: t("«los dulces»: «los».", "«los dulces»: «los».", "«los dulces»: «los».") },
          { tipo: "elige", p: "¿Las naranjas? Iván ___ quiere para el jugo.", o: [m("las"), m("la")], k: 0, e: t("«las naranjas»: «las».", "«las naranjas»: «las».", "«las naranjas»: «las».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("No repitas la cosa: usa lo, la, los o las.", "Don't repeat the thing: use lo, la, los or las.", "Não repita a coisa: use lo, la, los ou las."),
        items: [
          { p: "Compro la leche en la tienda.", k: ["La compro en la tienda.", "En la tienda la compro."], e: t("«la leche»: «la».", "«la leche»: «la».", "«la leche»: «la»."), h: m("La…") },
          { p: "No tengo el dinero.", k: ["No lo tengo."], e: t("«el dinero»: «lo».", "«el dinero»: «lo».", "«el dinero»: «lo»."), h: m("No…") },
          { p: "Iván lleva las bolsas.", k: ["Iván las lleva.", "Las lleva Iván."], e: t("«las bolsas»: «las».", "«las bolsas»: «las».", "«las bolsas»: «las»."), h: m("Iván…") },
          { p: "Guardo los huevos en la nevera.", k: ["Los guardo en la nevera.", "En la nevera los guardo."], e: t("«los huevos»: «los».", "«los huevos»: «los».", "«los huevos»: «los»."), h: m("Los…") },
          { p: "No como la carne.", k: ["No la como."], e: t("«la carne»: «la».", "«la carne»: «la».", "«la carne»: «la»."), h: m("No…") },
          { p: "Pago el arroz con tarjeta.", k: ["Lo pago con tarjeta."], e: t("«el arroz»: «lo».", "«el arroz»: «lo».", "«el arroz»: «lo»."), h: m("Lo…") },
          { p: "Lavo las frutas en casa.", k: ["Las lavo en casa.", "En casa las lavo."], e: t("«las frutas»: «las».", "«las frutas»: «las».", "«las frutas»: «las»."), h: m("Las…") }
        ]
      }
    ],
    reto: {
      consigna: t("Tu compañero de apartamento va a la tienda y pregunta: «¿Compro el café, las papas y la leche?». Contéstale. Pero la nevera está dañada: di qué no puede comprar hoy. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Your flatmate is going to the shop and asks: «¿Compro el café, las papas y la leche?». Answer. But the fridge is broken: say what they can't buy today. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "O seu colega de apartamento vai à loja e pergunta: «¿Compro el café, las papas y la leche?». Responda. Mas a geladeira está quebrada: diga o que ele não pode comprar hoje. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["¿El café? Lo…", "¿Las papas? No las…, porque…", "La nevera está dañada: la leche no la…"],
      lista: [
        t("«Lo» para el café.", "«Lo» for «el café».", "«Lo» para «el café»."),
        t("«Las» para las papas.", "«Las» for «las papas».", "«Las» para «las papas»."),
        t("«La» para la leche, y por qué no.", "«La» for «la leche», and why not.", "«La» para «la leche», e por que não.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
