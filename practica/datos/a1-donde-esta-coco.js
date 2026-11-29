/* Práctica autónoma · A1 · ¿Dónde está Coco? (niños, apoyo en inglés)
   Tema y gramática del catálogo: la casa; hay / está; encima de, debajo de, detrás de, al lado de */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-donde-esta-coco"] = {
    tematica: "casa",
    objetivo: t("Decir qué hay en la casa y dónde están las cosas", "Say what there is in a house and where things are", "Dizer o que tem na casa e onde estão as coisas"),
    repaso: [
      t("En la cocina hay una nevera.", "In the kitchen there is a fridge.", "Na cozinha tem uma geladeira."),
      t("¿Dónde está Coco? Está debajo de la cama.", "Where is Coco? He's under the bed.", "Onde está o Coco? Está debaixo da cama."),
      t("La silla está al lado de la cama.", "The chair is next to the bed.", "A cadeira está ao lado da cama."),
      t("El gato está encima de la nevera.", "The cat is on top of the fridge.", "O gato está em cima da geladeira."),
      t("La casa tiene cuatro cuartos: la sala, la cocina, el cuarto y el baño.", "The house has four rooms: the living room, the kitchen, the bedroom and the bathroom.", "A casa tem quatro cômodos: a sala, a cozinha, o quarto e o banheiro.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con su significado.", "Match each word with its meaning.", "Ligue cada palavra ao seu significado."),
        pares: [
          ["la sala", t("la sala", "the living room", "a sala")],
          ["la cocina", t("la cocina", "the kitchen", "a cozinha")],
          ["el cuarto", t("el cuarto", "the bedroom", "o quarto")],
          ["el baño", t("el baño", "the bathroom", "o banheiro")],
          ["la nevera", t("la nevera", "the fridge", "a geladeira")],
          ["la cama", t("la cama", "the bed", "a cama")],
          ["el sofá", t("el sofá", "the sofa", "o sofá")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la palabra que va.", "Tap the word that fits.", "Toque a palavra certa."),
        items: [
          { p: "En la cocina ___ una nevera.", g: g("In the kitchen there is a fridge.", "Na cozinha tem uma geladeira."), o: ["hay", "está"], k: 0,
            e: t("Cosa nueva con una: hay.", "A new thing with una: hay (there is).", "Coisa nova com una: hay."),
            h: t("there is…", "there is…", "tem…") },
          { p: "¿Dónde ___ Coco?", g: g("Where is Coco?", "Onde está o Coco?"), o: ["está", "hay"], k: 0,
            e: t("¿Dónde está…? siempre con está.", "¿Dónde…? always goes with está.", "¿Dónde…? sempre com está."),
            h: t("where is…", "where is…", "onde está…") },
          { p: "Coco está ___ la cama.", g: g("Coco is under the bed.", "O Coco está debaixo da cama."), o: ["debajo de", "encima de"], k: 0,
            e: t("debajo de = abajo.", "debajo de = under.", "debajo de = debaixo de."),
            h: t("under", "under", "debaixo") },
          { p: "El gato está ___ la nevera.", g: g("The cat is on top of the fridge.", "O gato está em cima da geladeira."), o: ["encima de", "detrás de"], k: 0,
            e: t("encima de = arriba.", "encima de = on top of.", "encima de = em cima de."),
            h: t("on top of", "on top of", "em cima de") },
          { p: "La silla está al ___ de la cama.", g: g("The chair is next to the bed.", "A cadeira está ao lado da cama."), o: ["lado", "debajo"], k: 0,
            e: t("al lado de = muy cerca.", "al lado de = next to.", "al lado de = ao lado de."),
            h: t("next to", "next to", "ao lado") },
          { p: "La cama ___ grande.", g: g("The bed is big.", "A cama é grande."), o: ["es", "tiene"], k: 0,
            e: t("Cómo es: es grande.", "What it is like: es grande (not «tiene grande»).", "Como é: es grande."),
            h: t("is", "is", "é") },
          { p: "La casa ___ cuatro cuartos.", g: g("The house has four rooms.", "A casa tem quatro cômodos."), o: ["tiene", "es"], k: 0,
            e: t("Lo que tiene: tiene cuatro cuartos.", "What it has: tiene.", "O que tem: tiene."),
            h: t("has", "has", "tem") },
          { p: "El gato está al lado ___ sofá.", g: g("The cat is next to the sofa.", "O gato está ao lado do sofá."), o: ["del", "de el"], k: 0,
            e: t("de + el = del.", "de + el = del.", "de + el = del."),
            h: t("Una sola palabra.", "One word.", "Uma palavra só.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra que falta.", "Write the missing word.", "Escreva a palavra que falta."),
        items: [
          { p: "En la cocina hay una ___.", g: g("In the kitchen there is a fridge.", "Na cozinha tem uma geladeira."), k: ["nevera"],
            e: t("la nevera = guarda la comida fría.", "la nevera = the fridge.", "la nevera = a geladeira."),
            h: t("n _ _ _ _ a", "n _ _ _ _ a", "n _ _ _ _ a") },
          { p: "En el cuarto hay una ___.", g: g("In the bedroom there is a bed.", "No quarto tem uma cama."), k: ["cama"],
            e: t("la cama.", "la cama = the bed.", "la cama = a cama."),
            h: t("c _ _ a", "c _ _ a", "c _ _ a") },
          { p: "En la sala hay un ___.", g: g("In the living room there is a sofa.", "Na sala tem um sofá."), k: ["sofá", "sofa"],
            e: t("sofá lleva tilde en la a.", "sofá has an accent on the a.", "sofá tem acento no a."),
            h: t("s _ _ á", "s _ _ á", "s _ _ á") },
          { p: "¿Dónde ___ la silla?", g: g("Where is the chair?", "Onde está a cadeira?"), k: ["está", "esta"],
            e: t("está lleva tilde.", "está has an accent: está.", "está tem acento."),
            h: t("e _ _ á", "e _ _ á", "e _ _ á") },
          { p: "En el ___ hay una ducha.", g: g("In the bathroom there is a shower.", "No banheiro tem um chuveiro."), k: ["baño", "bano"],
            e: t("baño lleva ñ.", "baño has an ñ.", "baño tem ñ."),
            h: t("b _ ñ _", "b _ ñ _", "b _ ñ _") },
          { p: "Coco está ___ de la mesa.", g: g("Coco is behind the table.", "O Coco está atrás da mesa."), k: ["detrás", "detras"],
            e: t("detrás de = atrás.", "detrás de = behind.", "detrás de = atrás de."),
            h: t("d _ _ _ á s", "d _ _ _ á s", "d _ _ _ á s") },
          { p: "En la casa ___ un gato.", g: g("In the house there is a cat.", "Na casa tem um gato."), k: ["hay"],
            e: t("hay = there is.", "hay = there is.", "hay = tem / há."),
            h: t("h _ y", "h _ y", "h _ y") },
          { p: "La pelota está ___ de la cama.", g: g("The ball is under the bed.", "A bola está debaixo da cama."), k: ["debajo"],
            e: t("debajo de = under.", "debajo de = under.", "debajo de = debaixo de."),
            h: t("d _ _ _ _ o", "d _ _ _ _ o", "d _ _ _ _ o") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "Coco está debajo de la cama.", g: g("Coco is under the bed.", "O Coco está debaixo da cama."),
            e: t("Coco + está + lugar.", "Coco + está + place.", "Coco + está + lugar."),
            h: t("Empieza con Coco.", "Start with Coco.", "Comece com Coco.") },
          { k: "En la cocina hay una nevera.", g: g("In the kitchen there is a fridge.", "Na cozinha tem uma geladeira."),
            e: t("En + cuarto + hay + cosa.", "En + room + hay + thing.", "En + cômodo + hay + coisa."),
            h: t("Empieza con En.", "Start with En.", "Comece com En.") },
          { k: "¿Dónde está el gato?", g: g("Where is the cat?", "Onde está o gato?"),
            e: t("¿Dónde está + el / la…?", "¿Dónde está + el / la…?", "¿Dónde está + el / la…?"),
            h: t("Empieza con ¿Dónde.", "Start with ¿Dónde.", "Comece com ¿Dónde.") },
          { k: "La silla está al lado de la cama.", g: g("The chair is next to the bed.", "A cadeira está ao lado da cama."),
            e: t("al lado de.", "al lado de = next to.", "al lado de = ao lado de."),
            h: t("Empieza con La silla.", "Start with La silla.", "Comece com La silla.") },
          { k: "Mi cuarto es pequeño.", g: g("My bedroom is small.", "Meu quarto é pequeno."),
            e: t("Mi cuarto + es + cómo es.", "Mi cuarto + es + what it is like.", "Mi cuarto + es + como é."),
            h: t("Empieza con Mi.", "Start with Mi.", "Comece com Mi.") },
          { k: "El gato está encima de la nevera.", g: g("The cat is on top of the fridge.", "O gato está em cima da geladeira."),
            e: t("encima de = on top of.", "encima de = on top of.", "encima de = em cima de."),
            h: t("Termina con nevera.", "It ends with nevera.", "Termina com nevera.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Haz la pregunta con ¿Dónde está…?", "Make the question with ¿Dónde está…?", "Faça a pergunta com ¿Dónde está…?"),
        items: [
          { p: "Coco está en la cocina.", k: ["¿Dónde está Coco?"],
            e: t("¿Dónde está + nombre?", "¿Dónde está + name?", "¿Dónde está + nome?"),
            h: t("Empieza con ¿Dónde.", "Start with ¿Dónde.", "Comece com ¿Dónde.") },
          { p: "La nevera está en la cocina.", k: ["¿Dónde está la nevera?"],
            e: t("¿Dónde está la nevera?", "¿Dónde está + la nevera?", "¿Dónde está la nevera?"),
            h: t("Termina con nevera?", "It ends with nevera?", "Termina com nevera?") },
          { p: "El sofá está en la sala.", k: ["¿Dónde está el sofá?", "¿Dónde está el sofa?"],
            e: t("¿Dónde está el sofá?", "¿Dónde está + el sofá?", "¿Dónde está el sofá?"),
            h: t("Termina con sofá?", "It ends with sofá?", "Termina com sofá?") },
          { p: "La pelota está debajo de la cama.", k: ["¿Dónde está la pelota?"],
            e: t("¿Dónde está la pelota?", "¿Dónde está + la pelota?", "¿Dónde está la pelota?"),
            h: t("Termina con pelota?", "It ends with pelota?", "Termina com pelota?") },
          { p: "El gato está encima de la nevera.", k: ["¿Dónde está el gato?"],
            e: t("¿Dónde está el gato?", "¿Dónde está + el gato?", "¿Dónde está el gato?"),
            h: t("Termina con gato?", "It ends with gato?", "Termina com gato?") },
          { p: "La silla está al lado de la cama.", k: ["¿Dónde está la silla?"],
            e: t("¿Dónde está la silla?", "¿Dónde está + la silla?", "¿Dónde está la silla?"),
            h: t("Termina con silla?", "It ends with silla?", "Termina com silla?") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe sobre tu cuarto: cómo es, qué hay y dónde están las cosas.", "Write about your bedroom: what it is like, what there is and where things are.", "Escreva sobre o seu quarto: como é, o que tem e onde estão as coisas."),
      ruta: ["Mi cuarto es…", "En mi cuarto hay…", "Mi cama está al lado de…", "Mi pelota está debajo de…"],
      lista: [
        t("Tiene una frase con Mi cuarto es…", "It has a sentence with Mi cuarto es…", "Tem uma frase com Mi cuarto es…"),
        t("Tiene una frase con hay.", "It has a sentence with hay.", "Tem uma frase com hay."),
        t("Tiene una frase con está + lugar (encima de, debajo de, al lado de…).", "It has a sentence with está + a place.", "Tem uma frase com está + lugar.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
