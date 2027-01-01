/* Práctica autónoma · A2 · ¿Todavía está disponible? (adultos · G11 ser y estar) · estilo libro (dic. 2026)
   Sopa de palabras del anuncio, empareja pregunta y respuesta, mezcla de foto / sí o no / chat / armar, transforma (corrige el verbo) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { sofa: U("1790148575001-57ea6083f0f8"), mercado: U("1780849327862-fc62c0cc7620"), sillas: U("1548126761-75bb795a7d42") };
  var A = {
    sofa: t("Un sofá antiguo y dañado junto a una pared roja", "An old, damaged sofa next to a red wall", "Um sofá antigo e estragado ao lado de uma parede vermelha"),
    mercado: t("Dos personas miran objetos usados en un mercado", "Two people looking at second-hand objects at a market", "Duas pessoas olham objetos usados numa feira"),
    sillas: t("Una mano toma una foto de dos sillas con el celular", "A hand taking a photo of two chairs with a phone", "Uma mão tira uma foto de duas cadeiras com o celular")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a2-todavia-esta-disponible"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás describir y vender una cosa usada: es de madera, está como nueva y está en mi casa.", "By the end, you'll be able to describe and sell a second-hand thing: es de madera, está como nueva y está en mi casa.", "Ao terminar, você conseguirá descrever e vender uma coisa usada: es de madera, está como nueva y está en mi casa."),
    repaso: [
      t("La mesa es de madera.", "The table is made of wood.", "A mesa é de madeira."),
      t("Está en buen estado.", "It is in good condition.", "Está em bom estado."),
      t("Está un poco rayada.", "It is a bit scratched.", "Está um pouco riscada."),
      t("¿Todavía está disponible?", "Is it still available?", "Ainda está disponível?"),
      t("La entrega es el sábado.", "The handover is on Saturday.", "A entrega é no sábado.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del anuncio.", "Find the words of the ad.", "Encontre as palavras do anúncio."),
        items: [
          { k: "anuncio", g: t("texto para vender", "the ad", "o anúncio") },
          { k: "precio", g: t("cuánto es", "the price", "o preço") },
          { k: "entrega", g: t("dar la cosa", "the handover", "a entrega") },
          { k: "usado", g: t("no es nuevo", "used", "usado") },
          { k: "vendido", g: t("ya tiene comprador", "sold", "vendido") },
          { k: "rayado", g: t("con líneas feas", "scratched", "riscado") },
          { k: "antiguo", g: t("de hace muchos años", "old, antique", "antigo") },
          { k: "madera", g: t("material del árbol", "wood", "madeira") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada pregunta con su respuesta.", "Match each question with its answer.", "Ligue cada pergunta com a resposta."),
        pares: [
          ["¿De qué es la mesa?", m("Es de madera.")],
          ["¿Cómo está el sofá?", m("Está como nuevo.")],
          ["¿Dónde está la bicicleta?", m("Está en mi casa.")],
          ["¿Cuánto es?", m("Son 80.000 pesos.")],
          ["¿Cuándo es la entrega?", m("Es el sábado.")],
          ["¿De quién era el espejo?", m("Era de mi abuela.")],
          ["¿De qué color es?", m("Es roja y negra.")],
          ["¿Todavía está disponible?", m("No, ya está vendida.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.sofa, alt: A.sofa, p: "El sofá está dañado.", k: 0, e: t("Sí: está en mal estado.", "Yes: it is in bad condition.", "Sim: está em mau estado.") },
          { tipo: "dialogo", l: [["Ana", "¿La nevera todavía ___ disponible?"], ["Leo", "Sí, claro."]], o: [m("es"), m("está"), m("son")], k: 1, e: t("disponible → está", "disponible → está", "disponible → está") },
          { tipo: "foto", p: "Una persona toma una foto de dos sillas.", f: [F.mercado, F.sofa, F.sillas], alt: [A.mercado, A.sofa, A.sillas], k: 2, e: t("Toma la foto con el celular.", "The photo is taken with a phone.", "Tira a foto com o celular.") },
          { tipo: "ordena", p: t("Dices que la mesa es de madera y que está como nueva.", "You say that the table is made of wood and that it is like new.", "Você diz que a mesa é de madeira e que está como nova."), k: ["La mesa es de madera y está como nueva.", "La mesa está como nueva y es de madera."], x: ["son", "están"], e: t("material: es · estado: está", "material: es · state: está", "material: es · estado: está") },
          { tipo: "vf", f: F.mercado, alt: A.mercado, p: "En la foto hay una sola persona.", k: 1, e: t("No: hay varias personas.", "No: there are several people.", "Não: há várias pessoas.") },
          { tipo: "dialogo", l: [["Sara", "¿De qué ___ la mesa?"], ["Iván", "De madera."]], o: [m("es"), m("está"), m("están")], k: 0, e: t("material → es", "material → es", "material → es") },
          { tipo: "foto", p: "El sofá está al lado de una pared roja.", f: [F.sofa, F.sillas, F.mercado], alt: [A.sofa, A.sillas, A.mercado], k: 0, e: t("Es un sofá antiguo y está dañado.", "It is an old sofa and it is damaged.", "É um sofá antigo e está estragado.") },
          { tipo: "ordena", p: t("Dices que la entrega es el sábado, en tu casa.", "You say that the handover is on Saturday, at your place.", "Você diz que a entrega é no sábado, na sua casa."), k: ["La entrega es el sábado en mi casa.", "La entrega es en mi casa el sábado."], x: ["está", "estoy"], e: t("una entrega, una cita, una fiesta: es", "a handover, an appointment, a party: es", "uma entrega, um encontro, uma festa: es") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("El verbo está mal. Escribe la frase bien.", "The verb is wrong. Write the sentence correctly.", "O verbo está errado. Escreva a frase certa."),
        items: [
          { p: "La lámpara está de metal. →", k: V("La lámpara es de metal."), e: m("material → es"), h: m("La lámpara e… de metal.") },
          { p: "El espejo es en el baño. →", k: V("El espejo está en el baño."), e: m("lugar → está"), h: m("El espejo est… en el baño.") },
          { p: "La nevera es rayada. →", k: V("La nevera está rayada."), e: m("estado → está"), h: m("La nevera est… rayada.") },
          { p: "La cita está el lunes. →", k: V("La cita es el lunes."), e: m("cuándo es → es"), h: m("La cita e… el lunes.") },
          { p: "Las llantas son como nuevas. →", k: V("Las llantas están como nuevas."), e: m("estado → están"), h: m("Las llantas est… como nuevas.") },
          { p: "El precio está 50.000 pesos. →", k: V("El precio es 50.000 pesos."), e: m("precio → es"), h: m("El precio e… 50.000 pesos.") },
          { p: "Yo soy en mi casa hoy. →", k: V("Yo estoy en mi casa hoy."), e: m("lugar → estoy"), h: m("Yo est… en mi casa hoy.") },
          { p: "La reunión está en mi oficina. →", k: V("La reunión es en mi oficina."), e: m("una reunión → es"), h: m("La reunión e… en mi oficina.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe el anuncio de una cosa tuya que quieres vender: qué es, cómo es, cómo está, dónde está y cuánto es. Pero hay un problema: la cosa tiene un daño pequeño. Dilo en el anuncio y di por qué el precio es bueno. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write the ad for something of yours that you want to sell: what it is, what it is like, its state, where it is and how much it is. But there is a problem: the thing has a small flaw. Say so in the ad and say why the price is good. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva o anúncio de uma coisa sua que você quer vender: o que é, como é, como está, onde está e quanto é. Mas há um problema: a coisa tem um defeito pequeno. Diga isso no anúncio e diga por que o preço é bom. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Vendo…", "Es… y es de…", "Está…, pero…", "Está en…", "El precio es…"],
      lista: [
        t("Dices qué es y cómo es: es…, es de…", "You say what it is and what it is like: es…, es de…", "Você diz o que é e como é: es…, es de…"),
        t("Dices cómo está y dónde está.", "You say its state and where it is.", "Você diz como está e onde está."),
        t("Cuentas el daño pequeño.", "You mention the small flaw.", "Você conta o defeito pequeno."),
        t("Dices el precio.", "You say the price.", "Você diz o preço.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
