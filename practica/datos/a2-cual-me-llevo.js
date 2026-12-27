/* Práctica autónoma · A2 · ¿Cuál me llevo? (adultos · G17 comparativos y superlativos) · estilo libro (dic. 2026)
   Clasifica (más, igual, menos), empareja dos formas de decir lo mismo, mezcla de foto / sí o no / chat / armar, transforma (compara con «más… que») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { pared: U("1785741612674-965f99d5c38f"), amigas: U("1758520388212-04b4d36e1364"), mano: U("1759505210684-7e9bbdecbd40") };
  var A = {
    pared: t("Muchas fundas de celular de colores en una pared de madera", "Many colourful phone cases on a wooden wall", "Muitas capas de celular coloridas numa parede de madeira"),
    amigas: t("Dos mujeres miran un celular y se ríen en un centro comercial", "Two women looking at a phone and laughing in a shopping centre", "Duas mulheres olham um celular e riem num shopping"),
    mano: t("Una mano sostiene un celular con la pantalla en blanco", "A hand holding a phone with a blank screen", "Uma mão segura um celular com a tela em branco")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a2-cual-me-llevo"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás comparar dos o tres cosas y elegir una: es más barato que el otro, no es tan pesado y es el mejor de los tres.", "By the end, you'll be able to compare two or three things and choose one: es más barato que el otro, no es tan pesado y es el mejor de los tres.", "Ao terminar, você conseguirá comparar duas ou três coisas e escolher uma: es más barato que el otro, no es tan pesado y es el mejor de los tres."),
    repaso: [
      t("Es más barato que el otro.", "It is cheaper than the other one.", "É mais barato do que o outro."),
      t("No es tan pesado como ese.", "It is not as heavy as that one.", "Não é tão pesado quanto esse."),
      t("La cámara es mejor.", "The camera is better.", "A câmera é melhor."),
      t("Es el más caro de los tres.", "It is the most expensive of the three.", "É o mais caro dos três."),
      t("¿Cuál me llevo?", "Which one do I take?", "Qual eu levo?")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿La frase dice más, igual o menos? Pon cada frase en su grupo.", "Does the sentence say more, the same or less? Put each sentence in its group.", "A frase diz mais, igual ou menos? Coloque cada frase no seu grupo."),
        grupos: [t("Más", "More", "Mais"), t("Igual", "The same", "Igual"), t("Menos", "Less", "Menos")],
        items: [
          { p: "Pesa más que el otro.", k: 0, e: m("más que") },
          { p: "Es tan liviano como el otro.", k: 1, e: m("tan… como: igual") },
          { p: "Es menos rápido que el otro.", k: 2, e: m("menos… que") },
          { p: "Es más grande que el otro.", k: 0, e: m("más… que") },
          { p: "No es tan grande como el otro.", k: 2, e: m("no es tan… como: menos") },
          { p: "Es tan bueno como el otro.", k: 1, e: m("tan… como: igual") },
          { p: "Dura menos que el otro.", k: 2, e: m("menos que") },
          { p: "Es más nuevo que el otro.", k: 0, e: m("más… que") },
          { p: "Es tan caro como el otro.", k: 1, e: m("tan… como: igual") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une las dos frases que dicen lo mismo.", "Match the two sentences that say the same thing.", "Ligue as duas frases que dizem a mesma coisa."),
        pares: [
          ["El tren es más caro que el bus.", m("El bus es más barato que el tren.")],
          ["Es más pesado.", m("Es menos liviano.")],
          ["El bus es más lento que el metro.", m("El metro es más rápido que el bus.")],
          ["La maleta es más grande que el morral.", m("El morral es más pequeño que la maleta.")],
          ["Este celular es mejor que ese.", m("Ese celular es peor que este.")],
          ["Hoy hace tanto calor como ayer.", m("Ayer y hoy hace el mismo calor.")],
          ["Es más nuevo.", m("Es menos viejo.")],
          ["Es más largo.", m("Es menos corto.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.pared, alt: A.pared, p: "En la pared hay cosas de muchos colores.", k: 0, e: t("Sí: hay muchos colores.", "Yes: there are many colours.", "Sim: há muitas cores.") },
          { tipo: "dialogo", l: [["Ana", "¿Cuál es ___ barato de los dos?"], ["Leo", "El Sol."]], o: [m("más"), m("tan"), m("que")], k: 0, e: t("¿cuál es más barato?", "¿cuál es más barato?", "¿cuál es más barato?") },
          { tipo: "foto", p: "Dos amigas miran un celular.", f: [F.mano, F.pared, F.amigas], alt: [A.mano, A.pared, A.amigas], k: 2, e: t("Las dos miran la pantalla.", "They are both looking at the screen.", "As duas olham a tela.") },
          { tipo: "ordena", p: t("Dices que tu celular es más rápido que el celular de tu hermano.", "You say that your phone is faster than your brother's phone.", "Você diz que o seu celular é mais rápido do que o celular do seu irmão."), k: "Mi celular es más rápido que el celular de mi hermano.", x: ["como", "tan"], e: t("más… que", "más… que", "más… que") },
          { tipo: "vf", f: F.mano, alt: A.mano, p: "En la foto hay dos celulares.", k: 1, e: t("No: hay un celular.", "No: there is one phone.", "Não: há um celular.") },
          { tipo: "dialogo", l: [["Sara", "¿Este es tan bueno ___ ese?"], ["Iván", "No, es peor."]], o: [m("que"), m("como"), m("de")], k: 1, e: t("tan… como", "tan… como", "tan… como") },
          { tipo: "foto", p: "Una mano tiene un celular.", f: [F.mano, F.amigas, F.pared], alt: [A.mano, A.amigas, A.pared], k: 0, e: t("La pantalla está en blanco.", "The screen is blank.", "A tela está em branco.") },
          { tipo: "ordena", p: t("Dices que el Sol es el más barato de los tres.", "You say that the Sol is the cheapest of the three.", "Você diz que o Sol é o mais barato dos três."), k: "El Sol es el más barato de los tres.", x: ["que", "tan"], e: t("el más… de", "el más… de", "el más… de") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Compara. Empieza con la primera cosa y usa «más… que», «mejor que» o «peor que».", "Compare. Start with the first thing and use «más… que», «mejor que» or «peor que».", "Compare. Comece com a primeira coisa e use «más… que», «mejor que» ou «peor que»."),
        items: [
          { p: "el Luna / el Sol · caro →", k: V("El Luna es más caro que el Sol."), e: m("más caro que"), h: m("El Luna es más… que el Sol.") },
          { p: "el Sol / el Luna · liviano →", k: V("El Sol es más liviano que el Luna."), e: m("más liviano que"), h: m("El Sol es más… que el Luna.") },
          { p: "el Luna / el Sol · grande →", k: V("El Luna es más grande que el Sol."), e: m("más grande que"), h: m("El Luna es más… que el Sol.") },
          { p: "mi celular / tu celular · viejo →", k: V("Mi celular es más viejo que tu celular."), e: m("más viejo que"), h: m("Mi celular es más… que tu celular.") },
          { p: "esta cámara / la otra · bueno →", k: V("Esta cámara es mejor que la otra."), e: m("bueno → mejor"), h: m("Esta cámara es m… que la otra.") },
          { p: "esta batería / la otra · malo →", k: V("Esta batería es peor que la otra."), e: m("malo → peor"), h: m("Esta batería es p… que la otra.") },
          { p: "el plan Total / el plan Básico · caro →", k: V("El plan Total es más caro que el plan Básico."), e: m("más caro que"), h: m("El plan Total es más… que el plan Básico.") },
          { p: "esta pantalla / esa · pequeño →", k: V("Esta pantalla es más pequeña que esa."), e: m("la pantalla: más pequeña"), h: m("Esta pantalla es más pequeñ… que esa.") }
        ]
      }
    ],
    reto: {
      consigna: t("Compara dos cosas que conoces bien: dos celulares, dos ciudades o dos trabajos. Pero hay un problema: un amigo dice que las dos son iguales. Explícale en qué son diferentes y cuál es mejor para ti. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Compare two things you know well: two phones, two cities or two jobs. But there is a problem: a friend says the two are the same. Explain how they are different and which one is better for you. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Compare duas coisas que você conhece bem: dois celulares, duas cidades ou dois trabalhos. Mas há um problema: um amigo diz que as duas são iguais. Explique em que são diferentes e qual é melhor para você. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["… es más… que…", "No es tan… como…", "Pero… es mejor porque…", "Para mí, el mejor es…"],
      lista: [
        t("Comparas con «más… que» o «menos… que».", "You compare with «más… que» or «menos… que».", "Você compara com «más… que» ou «menos… que»."),
        t("Usas «tan… como».", "You use «tan… como».", "Você usa «tan… como»."),
        t("Dices cuál es mejor y por qué.", "You say which one is better and why.", "Você diz qual é melhor e por quê.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
