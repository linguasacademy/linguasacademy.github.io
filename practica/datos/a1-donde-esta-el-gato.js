/* Práctica autónoma · A1 niños · ¿Dónde está el gato? (G6: está + encima de, debajo de, dentro de, detrás de, al lado de, en) · estilo libro (dic. 2026)
   Como un juego: sopa de letras, mezcla de fotos / sí o no / chat / elegir, une, mezcla de escuchar / armar / escribir, corrige y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { mesa: U("1501820488136-72669149e0d4"), caja: U("1598935888738-cd2622bcd437"), silla: U("1675962615137-da807092e2b3"), puerta: U("1699148568183-a8ddb04e52c7"), sofa: U("1765181233973-f19ae75420a4"), arbol: U("1760544802435-d2460a778240") };
  var LUGAR = t("Para un lugar: «está», no «es».", "For a place: «está», not «es».", "Para um lugar: «está», não «es».");

  (window.PRACTICA = window.PRACTICA || {})["a1-donde-esta-el-gato"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "animales",
    objetivo: t("Al terminar, podrás decir dónde está algo: está encima de, debajo de, dentro de, detrás de, al lado de, en.", "By the end, you'll be able to say where something is: está encima de, debajo de, dentro de, detrás de, al lado de, en.", "Ao terminar, você conseguirá dizer onde algo está: está encima de, debajo de, dentro de, detrás de, al lado de, en."),
    repaso: [
      t("¿Dónde está el gato? · Está encima de la mesa.", "Where is the cat? · It's on the table.", "Onde está o gato? · Está em cima da mesa."),
      t("El gato está debajo de la silla.", "The cat is under the chair.", "O gato está embaixo da cadeira."),
      t("El gato está dentro de la caja.", "The cat is inside the box.", "O gato está dentro da caixa."),
      t("El gato está detrás de la puerta.", "The cat is behind the door.", "O gato está atrás da porta."),
      t("El gato está al lado del sofá. (de + el = del)", "The cat is next to the sofa. (de + el = del)", "O gato está ao lado do sofá. (de + el = del)")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las cosas de la casa.", "Find the things in the house.", "Encontre as coisas da casa."),
        items: [
          { k: "gato", g: t("dice «miau»", "the cat", "o gato") },
          { k: "mesa", g: t("aquí comemos", "the table", "a mesa") },
          { k: "silla", g: t("aquí nos sentamos", "the chair", "a cadeira") },
          { k: "caja", g: t("guarda cosas", "the box", "a caixa") },
          { k: "puerta", g: t("por aquí entramos", "the door", "a porta") },
          { k: "sofá", g: t("un asiento grande y blando", "the sofa", "o sofá") },
          { k: "árbol", g: t("es verde y muy alto", "the tree", "a árvore") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("¿Dónde está el gato? Mira y responde.", "Where is the cat? Look and answer.", "Onde está o gato? Olhe e responda."),
        items: [
          { tipo: "foto", p: "El gato está debajo de la silla.", f: [F.silla, F.caja, F.arbol], alt: [t("debajo de la silla", "under the chair", "embaixo da cadeira"), t("dentro de la caja", "inside the box", "dentro da caixa"), t("en el árbol", "in the tree", "na árvore")], k: 0, e: t("debajo de = abajo.", "debajo de = under.", "debajo de = embaixo de.") },
          { tipo: "vf", f: F.caja, alt: t("Un gato dentro de una caja", "A cat inside a box", "Um gato dentro de uma caixa"), p: "El gato está encima de la caja.", k: 1, e: t("No: está dentro de la caja.", "No: it is inside the box.", "Não: está dentro da caixa.") },
          { tipo: "dialogo", l: [["A", "¿Dónde está el gato?"], ["B", "___ encima de la mesa."]], o: [m("Está"), m("Es"), m("Hay")], k: 0, e: LUGAR },
          { tipo: "elige", p: "El gato está ___ la puerta. (atrás)", o: [m("detrás de"), m("encima de"), m("dentro de")], k: 0, e: t("detrás de = atrás.", "detrás de = behind.", "detrás de = atrás de.") },
          { tipo: "foto", p: "El gato está al lado del sofá.", f: [F.mesa, F.sofa, F.puerta], alt: [t("encima de la mesa", "on the table", "em cima da mesa"), t("al lado del sofá", "next to the sofa", "ao lado do sofá"), t("detrás de la puerta", "behind the door", "atrás da porta")], k: 1, e: t("al lado de = junto a.", "al lado de = next to.", "al lado de = ao lado de.") },
          { tipo: "vf", f: F.arbol, alt: t("Un gato en un árbol", "A cat in a tree", "Um gato numa árvore"), p: "El gato está en el árbol.", k: 0, e: t("Sí: está en el árbol.", "Yes: it is in the tree.", "Sim: está na árvore.") },
          { tipo: "dialogo", l: [["A", "¿Dónde está mi pelota?"], ["B", "Está debajo ___ la cama."]], o: [m("de"), m("del"), m("en")], k: 0, e: t("Siempre con «de»: debajo de.", "Always with «de»: debajo de.", "Sempre com «de»: debajo de.") },
          { tipo: "elige", p: "El perro está al lado ___ sofá.", o: [m("del"), m("de el"), m("en")], k: 0, e: t("de + el = del.", "de + el = del.", "de + el = del.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada expresión con su significado.", "Match each expression with its meaning.", "Ligue cada expressão ao seu significado."),
        pares: [
["encima de", t("arriba, sobre algo", "on top of", "em cima de")],
["debajo de", t("abajo de algo", "under", "embaixo de")],
["dentro de", t("en el interior", "inside", "dentro de")],
["detrás de", t("en la parte de atrás", "behind", "atrás de")],
["al lado de", t("junto a algo", "next to", "ao lado de")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: "El gato está dentro de la caja.", x: ["es", "debajo"], p: t("Lugar: en el interior. Con «estar», no con «ser».", "Place: inside. Use «estar», not «ser».", "Lugar: no interior. Com «estar», não com «ser»."), e: t("dentro de la caja", "dentro de la caja = inside the box", "dentro de la caja = dentro da caixa") },
          { tipo: "completa", p: "El lápiz está ___ la silla. (abajo)", k: ["debajo de"], e: t("debajo de = abajo", "debajo de = under", "debajo de = embaixo de") },
          { tipo: "ordena", pista: "e", k: "La pelota está debajo de la mesa.", x: ["encima", "el"], p: t("Mira la mesa: lo que buscas no queda arriba, sino en el piso.", "Look at the table: the ball is under it, not on top.", "Olhe a mesa: a bola fica embaixo, não em cima."), e: t("debajo de = abajo", "debajo de = under", "debajo de = embaixo de") },
          { tipo: "ordena", k: "Mi oso está encima de la cama.", p: t("Mi oso está arriba de la cama.", "My teddy is on the bed.", "Meu urso está em cima da cama."), x: ["es", "dentro"], e: LUGAR },
          { tipo: "ordena", pista: "e", k: ["El perro está detrás de la puerta.", "El perro está detrás de la puerta"], e: t("detrás de = atrás", "detrás de = behind", "detrás de = atrás de") },
          { tipo: "completa", p: "La planta está al lado ___ árbol.", k: ["del"], e: t("de + el = del", "de + el = del", "de + el = del") },
          { tipo: "ordena", k: "El libro está al lado del sofá.", p: t("El libro está junto al sofá.", "The book is next to the sofa.", "O livro está ao lado do sofá."), x: ["de", "el"], e: t("de + el = del", "de + el = del", "de + el = del") },
          { tipo: "ordena", pista: "e", k: "¿Dónde está el gato?", x: ["es", "qué"], p: t("Preguntas por un lugar, y para lugares se usa «estar».", "You ask about a place; places take «estar».", "Você pergunta por um lugar; para lugares, «estar»."), e: t("Para preguntar: «¿Dónde está…?».", "To ask: «¿Dónde está…?».", "Para perguntar: «¿Dónde está…?».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige la frase. Escríbela bien.", "Fix the sentence. Write it correctly.", "Corrija a frase. Escreva certo."),
        items: [
          { p: "El gato es encima de la mesa.", k: ["El gato está encima de la mesa."], e: LUGAR, h: t("El gato está…", "El gato está…", "El gato está…") },
          { p: "El gato está debajo la silla.", k: ["El gato está debajo de la silla."], e: t("Falta «de».", "«de» is missing.", "Falta «de».") },
          { p: "El gato está al lado de el sofá.", k: ["El gato está al lado del sofá."], e: t("de + el = del.", "de + el = del.", "de + el = del."), h: t("… al lado del…", "… al lado del…", "… al lado del…") },
          { p: "El perro es dentro de la caja.", k: ["El perro está dentro de la caja."], e: LUGAR, h: t("El perro está…", "El perro está…", "El perro está…") },
          { p: "Mi oso está detrás la puerta.", k: ["Mi oso está detrás de la puerta."], e: t("Falta «de».", "«de» is missing.", "Falta «de».") },
          { p: "¿Dónde es el gato?", k: ["¿Dónde está el gato?"], e: LUGAR }
        ]
      }
    ],
    reto: {
      consigna: t("Esconde un juguete. Escribe dónde está. ¡Ups! Tu hermano movió el juguete. Escribe dónde está ahora. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Hide a toy. Write where it is. Oops! Your brother moved the toy. Write where it is now. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Esconda um brinquedo. Escreva onde está. Ops! Seu irmão mudou o brinquedo de lugar. Escreva onde ele está agora. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Mi ___ está encima de / debajo de…", "Mi ___ está al lado del…", "Ahora está…"],
      lista: [
        t("Uso «está».", "I use «está».", "Uso «está»."),
        t("Digo el lugar: encima de, debajo de, dentro de…", "I say the place: encima de, debajo de, dentro de…", "Digo o lugar: encima de, debajo de, dentro de…"),
        t("Dónde está ahora el juguete.", "Where the toy is now.", "Onde o brinquedo está agora.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
