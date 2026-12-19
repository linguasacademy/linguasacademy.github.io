/* Práctica autónoma · A1 niños · ¿Dónde está el gato? (G6: está + encima de, debajo de, dentro de, detrás de, al lado de, en) · estilo libro (dic. 2026)
   Como un juego: sopa de letras, elige, escucha y arma, une, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var LUGAR = t("Para un lugar: «está», no «es».", "For a place: «está», not «es».", "Para um lugar: «está», não «es».");

  (window.PRACTICA = window.PRACTICA || {})["a1-donde-esta-el-gato"] = {
    estilo: "libro",
    tematica: "animales",
    objetivo: t("Decir dónde está algo: está encima de, debajo de, dentro de, detrás de, al lado de, en", "Say where something is: está encima de, debajo de, dentro de, detrás de, al lado de, en", "Dizer onde algo está: está encima de, debajo de, dentro de, detrás de, al lado de, en"),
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
        tipo: "elige",
        consigna: t("¿Dónde está el gato? Elige.", "Where is the cat? Choose.", "Onde está o gato? Escolha."),
        items: [
          { p: "El gato está ___ la caja. (adentro)", o: [m("dentro de"), m("detrás de"), m("debajo de")], k: 0, e: t("dentro de = adentro.", "dentro de = inside.", "dentro de = dentro de.") },
          { p: "El gato ___ debajo de la silla.", o: [m("está"), m("es"), m("hay")], k: 0, e: LUGAR },
          { p: "El gato está ___ la mesa. (arriba)", o: [m("encima de"), m("al lado de"), m("dentro de")], k: 0, e: t("encima de = arriba.", "encima de = on top of.", "encima de = em cima de.") },
          { p: "El gato está al lado ___ sofá.", o: [m("del"), m("de el"), m("en")], k: 0, e: t("de + el = del.", "de + el = del.", "de + el = del.") },
          { p: "El gato está ___ la puerta. (atrás)", o: [m("detrás de"), m("encima de"), m("dentro de")], k: 0, e: t("detrás de = atrás.", "detrás de = behind.", "detrás de = atrás de.") },
          { p: "El gato está debajo ___ la silla.", o: [m("de"), m("en"), m("del")], k: 0, e: t("Siempre con «de»: debajo de.", "Always with «de»: debajo de.", "Sempre com «de»: debajo de.") },
          { p: "El gato está ___ el árbol.", o: [m("en"), m("de"), m("al")], k: 0, e: t("en = en un lugar.", "en = in, on.", "en = em, no, na.") }
        ]
      },
      {
        tipo: "escucha",
        consigna: t("Escucha y arma la frase. Sobran palabras.", "Listen and build the sentence. Some words are extra.", "Ouça e monte a frase. Sobram palavras."),
        items: [
          { k: "El gato está dentro de la caja.", x: ["es", "debajo"], e: t("dentro de la caja", "dentro de la caja = inside the box", "dentro de la caja = dentro da caixa") },
          { k: "La pelota está debajo de la mesa.", x: ["encima", "el"], e: t("debajo de = abajo", "debajo de = under", "debajo de = embaixo de") },
          { k: "Mi oso está encima de la cama.", x: ["es", "dentro"], e: LUGAR },
          { k: "El perro está detrás de la puerta.", x: ["al", "silla"], e: t("detrás de = atrás", "detrás de = behind", "detrás de = atrás de") },
          { k: "El libro está al lado del sofá.", x: ["de", "el"], e: t("de + el = del", "de + el = del", "de + el = del") },
          { k: "¿Dónde está el gato?", x: ["es", "qué"], e: t("Para preguntar: «¿Dónde está…?».", "To ask: «¿Dónde está…?».", "Para perguntar: «¿Dónde está…?».") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une las dos partes.", "Match the two parts.", "Ligue as duas partes."),
        pares: [
          ["El pez está dentro", m("del agua.")],
          ["El gato está debajo", m("de la silla.")],
          ["La lámpara está encima", m("de la mesa.")],
          ["El perro está al lado", m("del sofá.")],
          ["Mi oso está en", m("la cama.")],
          ["La niña está detrás", m("de la puerta.")]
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
      consigna: t("Esconde un juguete. Escribe dónde está.", "Hide a toy. Write where it is.", "Esconda um brinquedo. Escreva onde está."),
      ruta: ["Mi ___ está encima de…", "Mi ___ está debajo de…", "Mi ___ está al lado del…"],
      lista: [
        t("Uso «está».", "I use «está».", "Uso «está»."),
        t("Digo el lugar: encima de, debajo de, dentro de…", "I say the place: encima de, debajo de, dentro de…", "Digo o lugar: encima de, debajo de, dentro de…")
      ],
      min: 1, max: 3, unidad: "frases"
    }
  };
})();
