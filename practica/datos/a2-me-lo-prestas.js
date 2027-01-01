/* Práctica autónoma · A2 · ¿Me lo prestas? (adultos · G18 pronombres de objeto en préstamos entre vecinos) · estilo libro (dic. 2026)
   Sopa de herramientas, une pregunta y respuesta, mezcla de foto / sí o no / chat / armar, transforma (sin repetir la cosa) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { mesa: U("1624905917904-4afb5105b5ae"), puerta: U("1761839256545-4268b03606c0"), pared: U("1426927308491-6380b6a9936f"), escalera: U("1771339140295-b6a27c33a30f"), calle: U("1781149340122-58886a4143b2") };
  var A = {
    mesa: t("Herramientas sobre una mesa de madera", "Tools on a wooden table", "Ferramentas sobre uma mesa de madeira"),
    puerta: t("Una mujer abre la puerta a dos vecinas", "A woman opens the door to two neighbours", "Uma mulher abre a porta para duas vizinhas"),
    pared: t("Herramientas colgadas en una pared", "Tools hanging on a wall", "Ferramentas penduradas numa parede"),
    escalera: t("Un hombre sube por una escalera", "A man climbs a ladder", "Um homem sobe numa escada"),
    calle: t("Dos mujeres hablan en la puerta de una casa", "Two women talk at the door of a house", "Duas mulheres conversam na porta de uma casa")
  };

  (window.PRACTICA = window.PRACTICA || {})["a2-me-lo-prestas"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás pedir y prestar cosas a los vecinos sin repetir el nombre de la cosa: lo, la, los, las y se lo.", "By the end, you'll be able to borrow and lend things with neighbours without repeating the thing: lo, la, los, las and se lo.", "Ao terminar, você conseguirá pedir e emprestar coisas aos vizinhos sem repetir o nome da coisa: lo, la, los, las e se lo."),
    repaso: [
      t("¿Me prestas el taladro? · Sí, te lo presto.", "Can you lend me the drill? · Yes, I'll lend it to you.", "Você me empresta a furadeira? · Sim, te empresto."),
      t("¿Me presta la escalera? · Claro, se la presto.", "Could you lend me the ladder? · Sure, I'll lend it to you.", "O senhor me empresta a escada? · Claro, empresto."),
      t("Te lo devuelvo mañana. · Se la devuelvo esta tarde.", "I'll give it back tomorrow. · I'll return it this afternoon.", "Devolvo amanhã. · Devolvo hoje à tarde."),
      t("¡Qué pena con usted! · ¡De una!", "Sorry to bother you! · Sure thing!", "Desculpe o incômodo! · Claro!"),
      t("Qué pena, se la presté a mi hermano.", "Sorry, I lent it to my brother.", "Desculpe, emprestei para o meu irmão.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las cosas que se prestan los vecinos.", "Find the things neighbours lend each other.", "Encontre as coisas que os vizinhos emprestam."),
        items: [
          { k: "taladro", g: t("hace huecos", "the drill", "a furadeira") },
          { k: "escalera", g: t("para subir", "the ladder", "a escada") },
          { k: "martillo", g: t("para clavos", "the hammer", "o martelo") },
          { k: "tijeras", g: t("cortan papel", "the scissors", "a tesoura") },
          { k: "carpa", g: t("para acampar", "the tent", "a barraca") },
          { k: "alicate", g: t("agarra alambres", "the pliers", "o alicate") },
          { k: "regla", g: t("mide y raya", "the ruler", "a régua") },
          { k: "sillas", g: t("para sentarse", "the chairs", "as cadeiras") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada pregunta con su respuesta.", "Match each question with its answer.", "Ligue cada pergunta com a resposta."),
        pares: [
          ["¿Me prestas el martillo?", m("Sí, claro, te lo presto.")],
          ["¿Me prestas la carpa?", m("Qué pena, la tiene mi hermano.")],
          ["¿Me prestas los vasos?", m("De una, te los llevo ya.")],
          ["¿Me prestas las tijeras?", m("Sí, pero me las devuelves hoy.")],
          ["¿Le prestaste el taladro a Juan?", m("Sí, se lo presté ayer.")],
          ["¿Cuándo me devuelves la escalera?", m("Te la devuelvo mañana.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.mesa, alt: A.mesa, p: "Hay unas tijeras en la mesa.", k: 0, e: t("Sí: son anaranjadas.", "Yes: they are orange.", "Sim: são laranja.") },
          { tipo: "dialogo", l: [["Ana", "¿Me prestas la escalera?"], ["Leo", "Sí, claro, te ___ presto."]], o: [m("lo"), m("la"), m("las")], k: 1, e: t("la escalera → la", "la escalera → la", "la escalera → la") },
          { tipo: "foto", p: "Un hombre sube por una escalera.", f: [F.pared, F.escalera, F.puerta], alt: [A.pared, A.escalera, A.puerta], k: 1, e: t("Está arriba, en la escalera.", "He is up on the ladder.", "Ele está lá em cima, na escada.") },
          { tipo: "ordena", p: t("Le dices a la vecina que le devuelves el taladro mañana.", "You tell your neighbour you'll return the drill tomorrow.", "Você diz à vizinha que devolve a furadeira amanhã."), k: ["Se lo devuelvo mañana.", "Mañana se lo devuelvo."], x: ["le", "la"], e: t("le + lo → se lo", "le + lo → se lo", "le + lo → se lo") },
          { tipo: "vf", f: F.pared, alt: A.pared, p: "Las herramientas están en una caja.", k: 1, e: t("No: están colgadas en la pared.", "No: they are hanging on the wall.", "Não: estão penduradas na parede.") },
          { tipo: "dialogo", l: [["Sara", "¿Y los platos?"], ["Iván", "Mañana te ___ devuelvo."]], o: [m("las"), m("lo"), m("los")], k: 2, e: t("los platos → los", "los platos → los", "los platos → los") },
          { tipo: "foto", p: "Una mujer abre la puerta a sus vecinas.", f: [F.calle, F.mesa, F.puerta], alt: [A.calle, A.mesa, A.puerta], k: 2, e: t("Las vecinas llegan a la puerta.", "The neighbours come to the door.", "As vizinhas chegam à porta.") },
          { tipo: "ordena", p: t("Le pides la carpa a tu amigo.", "You ask your friend for the tent.", "Você pede a barraca ao seu amigo."), k: "¿Me prestas la carpa?", x: ["lo", "se"], e: t("me + prestas + la cosa", "me + prestas + the thing", "me + prestas + a coisa") },
          { tipo: "dialogo", l: [["Don Luis", "Vecina, ¿y las sillas?"], ["Carla", "Qué pena, ya ___ presté a mi mamá."]], o: [m("se las"), m("le las"), m("me las")], k: 0, e: t("le + las → se las", "le + las → se las", "le + las → se las") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Responde sin repetir la cosa. Usa lo, la, los, las o se lo.", "Answer without repeating the thing. Use lo, la, los, las or se lo.", "Responda sem repetir a coisa. Use lo, la, los, las ou se lo."),
        items: [
          { p: "¿Me prestas el martillo? → Sí, …", k: ["Sí, te lo presto.", "Sí, te lo presto"], e: t("el martillo → lo", "el martillo → lo", "el martillo → lo"), h: t("Sí, te…", "Sí, te…", "Sí, te…") },
          { p: "¿Me prestas la carpa? → Sí, …", k: ["Sí, te la presto.", "Sí, te la presto"], e: t("la carpa → la", "la carpa → la", "la carpa → la"), h: t("Sí, te…", "Sí, te…", "Sí, te…") },
          { p: "¿Cuándo me devuelves los vasos? → mañana", k: ["Te los devuelvo mañana.", "Mañana te los devuelvo.", "Te los devuelvo mañana"], e: t("los vasos → los", "los vasos → los", "los vasos → los"), h: t("Te…", "Te…", "Te…") },
          { p: "¿Me presta las sillas? (usted) → Sí, …", k: ["Sí, se las presto.", "Sí, se las presto"], e: t("le + las → se las", "le + las → se las", "le + las → se las"), h: t("Sí, se…", "Sí, se…", "Sí, se…") },
          { p: "¿Le prestaste el taladro a Juan? → Sí, … ayer", k: ["Sí, se lo presté ayer.", "Sí, ayer se lo presté.", "Sí, se lo presté ayer"], e: t("le + lo → se lo", "le + lo → se lo", "le + lo → se lo"), h: t("Sí, se…", "Sí, se…", "Sí, se…") },
          { p: "¿Me prestas las tijeras? → No, …", k: ["No, no te las presto.", "No, no te las puedo prestar.", "No, no te las presto"], e: t("no + te las + verbo", "no + te las + verb", "no + te las + verbo"), h: t("No, no te…", "No, no te…", "No, no te…") },
          { p: "¿Me devuelve la escalera? (usted) → Sí, hoy…", k: ["Sí, hoy se la devuelvo.", "Sí, hoy se la devuelvo"], e: t("le + la → se la", "le + la → se la", "le + la → se la"), h: t("Sí, hoy se…", "Sí, hoy se…", "Sí, hoy se…") },
          { p: "¿Me prestas el coche de bebé? → Sí, …", k: ["Sí, te lo presto.", "Sí, te lo presto"], e: t("el coche → lo", "el coche → lo", "el coche → lo"), h: t("Sí, te…", "Sí, te…", "Sí, te…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escríbele a un vecino: pídele algo prestado y dile para qué lo necesitas y cuándo se lo devuelves. Él te responde: «Qué pena, se lo presté a mi hermano». Pídele otra cosa que te sirva o pregúntale quién más lo tiene. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write to a neighbour: ask to borrow something, say what you need it for and when you'll return it. They answer: «Qué pena, se lo presté a mi hermano». Ask for something else that works or ask who else has one. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva a um vizinho: peça algo emprestado, diga para que precisa e quando devolve. Ele responde: «Qué pena, se lo presté a mi hermano». Peça outra coisa que sirva ou pergunte quem mais tem. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, vecino, qué pena con usted. ¿Me presta…?", "Es para…", "Se lo devuelvo…", "Entonces, ¿me presta…? / ¿Quién más…?"],
      lista: [
        t("Pides con «¿Me presta…?» o «¿Me prestas…?» y dices para qué.", "You ask with «¿Me presta…?» or «¿Me prestas…?» and say what for.", "Você pede com «¿Me presta…?» ou «¿Me prestas…?» e diz para quê."),
        t("Usas un pronombre: «se lo», «te la», «los»…", "You use a pronoun: «se lo», «te la», «los»…", "Você usa um pronome: «se lo», «te la», «los»…"),
        t("Dices cuándo lo devuelves.", "You say when you'll return it.", "Você diz quando devolve."),
        t("Buscas otra opción, porque tu vecino ya lo prestó.", "You look for another option, because your neighbour already lent it.", "Você busca outra opção, porque o vizinho já emprestou.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
