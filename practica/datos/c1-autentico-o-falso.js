/* Práctica autónoma · C1 · ¿Auténtico o falso? (adultos · relativos: cuyo, el cual, preposición + el que) · contexto nuevo: dos primos vacían la casa de la bisabuela · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["c1-autentico-o-falso"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás describir con precisión de quién es algo, de dónde viene y por qué importa.", "By the end, you'll be able to describe precisely whose something is, where it comes from and why it matters.", "Ao terminar, você conseguirá descrever com precisão de quem é algo, de onde vem e por que importa."),
    repaso: [
      t("un tío cuyo nombre nadie recuerda", "an uncle whose name nobody remembers", "um tio cujo nome ninguém lembra"),
      t("el cuarto en el que dormía", "the room where she slept", "o quarto em que ela dormia"),
      t("la prima con la que viajé", "the cousin I travelled with", "a prima com quem viajei"),
      t("Se fue sin despedirse, lo cual sorprendió a todos.", "She left without saying goodbye, which surprised everyone.", "Foi embora sem se despedir, o que surpreendeu todos."),
      t("Se salió con la suya.", "She got her own way.", "Ela conseguiu o que queria.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "grieta", c: "La pared tiene una línea abierta desde el temblor." },
          { k: "perito", c: "Examina la firma y dice si es auténtica." },
          { k: "lienzo", c: "Ahí pinta quien no pinta en papel." },
          { k: "jurado", c: "Oye a las dos partes y decide." },
          { k: "estafa", c: "Te vendieron una casa que no existía." },
          { k: "rastro", c: "Lo que sigue un perro hasta encontrarte." },
          { k: "condena", c: "Cinco años de cárcel, por ejemplo." },
          { k: "delatar", c: "Contarle al jefe quién rompió la impresora." }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Dos primos hacen la lista de lo que hay en la casa. Une las dos partes.", "Two cousins list what is in the house. Match the two halves.", "Dois primos fazem a lista do que há na casa. Una as duas partes."),
        pares: [
          ["Una cómoda cuyos", t("cajones no abren.", "cajones no abren.", "cajones no abren.")],
          ["Un espejo cuya", t("esquina está rota.", "esquina está rota.", "esquina está rota.")],
          ["Un baúl cuyas", t("llaves se perdieron.", "llaves se perdieron.", "llaves se perdieron.")],
          ["Un reloj cuyo", t("dueño fue un cura.", "dueño fue un cura.", "dueño fue un cura.")],
          ["Las cartas en las que", t("la abuela pedía perdón.", "la abuela pedía perdón.", "la abuela pedía perdón.")],
          ["La vecina a la que", t("le debíamos una olla.", "le debíamos una olla.", "le debíamos una olla.")],
          ["No hay testamento, lo cual", t("complica las cosas.", "complica las cosas.", "complica las cosas.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Paula y Andrés vacían la casa: elige, arma y completa.", "Paula and Andrés are clearing the house: choose, build and complete.", "Paula e Andrés esvaziam a casa: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Paula", "¿De quién era esta silla?"], ["Andrés", "De un tío ___ nombre nadie recuerda."]], o: [m("que su"), m("cuyo"), m("del cual")], k: 1, e: t("«Cuyo» concuerda con lo que viene después.", "«Cuyo» agrees with the noun that follows.", "«Cuyo» concorda com o que vem depois.") },
          { tipo: "elige", p: "La vajilla, sin ___ no había Navidad, se la quedó Paula.", o: [m("la cual"), m("lo cual"), m("cual")], k: 0, e: t("Concuerda con «la vajilla»: «la cual». «Lo cual» retoma una frase entera.", "It agrees with «la vajilla»: «la cual». «Lo cual» refers to a whole clause.", "Concorda com «la vajilla»: «la cual». «Lo cual» retoma uma frase inteira.") },
          { tipo: "ordena", p: t("Andrés encuentra una foto.", "This is the woman my grandfather used to write to.", "Esta é a mulher para quem o meu avô escrevia."), k: ["Esta es la mujer a la que le escribía mi abuelo.", "Esta es la mujer a la que mi abuelo le escribía."], x: ["cuya", "lo"], e: t("La preposición va delante: «en el que», «con la que».", "The preposition goes first: «en el que», «con la que».", "A preposição vai na frente: «en el que», «con la que».") },
          { tipo: "elige", p: "Nadie había firmado nada, ___ complicó el reparto.", o: [m("el cual"), m("cual"), m("lo cual")], k: 2, e: t("Retoma toda la frase: «lo que», «lo cual».", "It refers to the whole clause: «lo que», «lo cual».", "Retoma a frase inteira: «lo que», «lo cual».") },
          { tipo: "completa", p: "Hay un cuarto en ___ no entra nadie hace años.", k: ["el que", "el cual", "donde", "que"], e: t("La preposición va delante: «en el que», «con la que».", "The preposition goes first: «en el que», «con la que».", "A preposição vai na frente: «en el que», «con la que»."), h: t("Habla del cuarto.", "It refers to the room.", "Refere-se ao quarto.") },
          { tipo: "dialogo", l: [["Paula", "¿Y quién les vendió el jarrón?"], ["Andrés", "Uno que se ___ por experto."]], o: [m("dejaba pasar"), m("ponía"), m("hacía pasar")], k: 2, e: t("Fingía ser experto: «hacerse pasar por».", "He pretended to be an expert: «hacerse pasar por».", "Fingia ser especialista: «hacerse pasar por».") },
          { tipo: "ordena", p: t("Paula se ríe.", "They are receipts whose shop no longer exists.", "São recibos cuja loja já não existe."), k: ["Son recibos cuya tienda ya no existe.", "Son recibos cuya tienda no existe ya."], x: ["cuyo", "que"], e: t("«Cuyo» concuerda con lo que viene después.", "«Cuyo» agrees with the noun that follows.", "«Cuyo» concorda com o que vem depois.") },
          { tipo: "completa", p: "Al final, Paula se llevó el piano: siempre se sale con la ___.", k: ["suya"], e: t("Consigue lo que quiere: «salirse con la suya».", "She gets what she wants: «salirse con la suya».", "Consegue o que quer: «salirse con la suya»."), h: m("s…") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases en una sola.", "Join the two sentences into one.", "Una as duas frases em uma só."),
        items: [
          { p: "Tengo un vecino. Su perro canta.", k: ["Tengo un vecino cuyo perro canta."], e: t("«Cuyo» concuerda con lo que viene después.", "«Cuyo» agrees with the noun that follows.", "«Cuyo» concorda com o que vem depois."), h: m("Tengo un vecino cuyo…") },
          { p: "Este es el sofá. Yo dormía en el sofá.", k: ["Este es el sofá en el que dormía.", "Este es el sofá en el que yo dormía.", "Este es el sofá en el cual dormía.", "Este es el sofá en el cual yo dormía.", "Este es el sofá donde dormía.", "Este es el sofá donde yo dormía.", "Este es el sofá en que dormía.", "Este es el sofá en donde dormía.", "Este es el sofá en que yo dormía.", "Este es el sofá en donde yo dormía."], e: t("La preposición va delante: «en el que», «con la que».", "The preposition goes first: «en el que», «con la que».", "A preposição vai na frente: «en el que», «con la que»."), h: m("Este es el sofá en…") },
          { p: "Te presento a la prima. Viajé con ella.", k: ["Te presento a la prima con la que viajé.", "Te presento a la prima con quien viajé.", "Te presento a la prima con la cual viajé."], e: t("La preposición va delante: «en el que», «con la que».", "The preposition goes first: «en el que», «con la que».", "A preposição vai na frente: «en el que», «con la que»."), h: m("Te presento a la prima con…") },
          { p: "Es un libro. Sus páginas huelen a humo.", k: ["Es un libro cuyas páginas huelen a humo."], e: t("«Cuyo» concuerda con lo que viene después.", "«Cuyo» agrees with the noun that follows.", "«Cuyo» concorda com o que vem depois."), h: m("Es un libro…") },
          { p: "Llegó tarde. Eso molestó a mi tía.", k: ["Llegó tarde, lo que molestó a mi tía.", "Llegó tarde, lo cual molestó a mi tía.", "Llegó tarde, cosa que molestó a mi tía.", "Llegó tarde, algo que molestó a mi tía.", "Llegó tarde, lo que le molestó a mi tía.", "Llegó tarde, lo cual le molestó a mi tía."], e: t("Retoma toda la frase: «lo que», «lo cual».", "It refers to the whole clause: «lo que», «lo cual».", "Retoma a frase inteira: «lo que», «lo cual»."), h: m("Llegó tarde, lo…") },
          { p: "Ese es el motivo. Me fui por ese motivo.", k: ["Ese es el motivo por el que me fui.", "Ese es el motivo por el cual me fui."], e: t("La preposición va delante: «en el que», «con la que».", "The preposition goes first: «en el que», «con la que».", "A preposição vai na frente: «en el que», «con la que»."), h: m("Ese es el motivo por…") },
          { p: "Conozco a una pintora. Sus cuadros se venden caros.", k: ["Conozco a una pintora cuyos cuadros se venden caros."], e: t("«Cuyo» concuerda con lo que viene después.", "«Cuyo» agrees with the noun that follows.", "«Cuyo» concorda com o que vem depois."), h: m("Conozco a una pintora…") },
          { p: "Trajo la llave. Sin la llave no podíamos entrar.", k: ["Trajo la llave, sin la cual no podíamos entrar.", "Trajo la llave, sin la que no podíamos entrar."], e: t("La preposición va delante: «en el que», «con la que».", "The preposition goes first: «en el que», «con la que».", "A preposição vai na frente: «en el que», «con la que»."), h: m("Trajo la llave, sin…") }
        ]
      }
    ],
    reto: {
      consigna: t("Heredaste un objeto de tu familia. Descríbelo para un inventario: de quién era, qué historia tiene y por qué lo conservas. Pero una prima asegura que es suyo: contéstale en el mismo texto (150 a 220 palabras). Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You inherited an object from your family. Describe it for an inventory: whose it was, its story and why you keep it. But a cousin claims it is hers: answer her in the same text (150 to 220 words). Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você herdou um objeto da família. Descreva-o para um inventário: de quem era, que história tem e por que o conserva. Mas uma prima garante que é dela: responda no mesmo texto (150 a 220 palavras). Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Es un objeto cuyo…", "Perteneció a…, a quien…", "Mi prima asegura que…, lo cual…"],
      lista: [
        t("Uso «cuyo» o «cuya».", "I use «cuyo» or «cuya».", "Uso «cuyo» ou «cuya»."),
        t("Dos frases con preposición: «en el que», «con la que»…", "Two clauses with a preposition: «en el que», «con la que»…", "Duas frases com preposição: «en el que», «con la que»…"),
        t("Respondo a mi prima con una razón.", "I answer my cousin with a reason.", "Respondo à minha prima com uma razão.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
