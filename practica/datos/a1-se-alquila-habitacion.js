/* Práctica autónoma · A1 · Se arrienda habitación (adultos, apoyo en inglés)
   Buscar una habitación para arrendar: los espacios y las cosas de la casa,
   hay (algo nuevo) frente a está / están (dónde está algo conocido) y las palabras de lugar. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-se-alquila-habitacion"] = {
    tematica: "casa",
    objetivo: t("Decir qué hay en una casa y dónde está cada cosa", "Say what there is in a home and where each thing is", "Dizer o que há numa casa e onde está cada coisa"),
    repaso: [
      t("el cuarto · la cocina · la sala · el baño", "the bedroom · the kitchen · the living room · the bathroom", "o quarto · a cozinha · a sala · o banheiro"),
      t("la cama · la silla · la mesa · la lámpara", "the bed · the chair · the table · the lamp", "a cama · a cadeira · a mesa · a luminária"),
      t("la nevera · la ducha · el sofá · la llave", "the fridge · the shower · the sofa · the key", "a geladeira · o chuveiro · o sofá · a chave"),
      t("encima de · debajo de · al lado de", "on · under · next to", "em cima de · embaixo de · ao lado de"),
      t("delante de · detrás de · entre", "in front of · behind · between", "na frente de · atrás de · entre")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada cosa con el lugar de la casa.", "Match each thing with its room.", "Ligue cada coisa ao cômodo da casa."),
        pares: [
          ["la cama", "el cuarto"],
          ["la nevera", "la cocina"],
          ["la ducha", "el baño"],
          ["el sofá", "la sala"],
          ["el escritorio", "el estudio"],
          ["la lavadora", "el patio de ropas"]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige hay, está o están.", "Choose hay, está or están.", "Escolha hay, está ou están."),
        items: [
          { p: "En el cuarto ___ una cama.", g: g("There is a bed in the bedroom.", "No quarto há uma cama."), o: ["hay", "está", "están"], k: 0,
            e: t("Algo nuevo con una: hay.", "Something new with una: hay.", "Algo novo com una: hay."), h: t("¿Es algo nuevo?", "Is it something new?", "É algo novo?") },
          { p: "La cama ___ al lado de la ventana.", g: g("The bed is next to the window.", "A cama está ao lado da janela."), o: ["hay", "está", "están"], k: 1,
            e: t("Una cosa conocida (la cama): está.", "One known thing (la cama): está.", "Uma coisa conhecida (la cama): está."), h: t("¿Dónde está la cama?", "Where is the bed?", "Onde está a cama?") },
          { p: "Las llaves ___ en la mesa.", g: g("The keys are on the table.", "As chaves estão na mesa."), o: ["hay", "está", "están"], k: 2,
            e: t("Dos o más cosas conocidas: están.", "Two or more known things: están.", "Duas ou mais coisas conhecidas: están."), h: t("Las llaves = plural.", "Las llaves = plural.", "Las llaves = plural.") },
          { p: "¿___ wifi en el apartamento?", g: g("Is there wifi in the flat?", "Tem wifi no apartamento?"), o: ["Hay", "Está", "Están"], k: 0,
            e: t("Preguntar si algo existe: ¿Hay…?", "Asking if something exists: ¿Hay…?", "Perguntar se algo existe: ¿Hay…?"), h: t("¿Existe o no?", "Does it exist?", "Existe ou não?") },
          { p: "El baño ___ al lado del cuarto.", g: g("The bathroom is next to the bedroom.", "O banheiro fica ao lado do quarto."), o: ["hay", "está", "están"], k: 1,
            e: t("El baño: una cosa conocida → está.", "El baño: one known thing → está.", "El baño: uma coisa conhecida → está."), h: t("Mira el artículo: el.", "Look at the article: el.", "Olhe o artigo: el.") },
          { p: "En la sala ___ dos sofás.", g: g("There are two sofas in the living room.", "Na sala há dois sofás."), o: ["hay", "está", "están"], k: 0,
            e: t("Hay también sirve para el plural: hay dos sofás.", "Hay also works for plural: hay dos sofás.", "Hay também serve para o plural: hay dos sofás."), h: t("Algo nuevo con dos.", "Something new with dos.", "Algo novo com dos.") },
          { p: "La lámpara está ___ la cama y la silla.", g: g("The lamp is between the bed and the chair.", "A luminária está entre a cama e a cadeira."), o: ["entre", "debajo", "encima"], k: 0,
            e: t("Entre … y …: en medio de dos cosas.", "Entre … y …: between two things.", "Entre … e …: no meio de duas coisas."), h: t("Hay dos cosas: la cama y la silla.", "There are two things.", "Há duas coisas.") },
          { p: "El gato está ___ sofá.", g: g("The cat is under the sofa.", "O gato está embaixo do sofá."), o: ["debajo del", "debajo de el", "debajo"], k: 0,
            e: t("de + el = del.", "de + el = del.", "de + el = del."), h: t("Une de + el.", "Join de + el.", "Junte de + el.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra que falta.", "Write the missing word.", "Escreva a palavra que falta."),
        items: [
          { p: "En la cocina ___ una nevera grande.", g: g("There is a big fridge in the kitchen.", "Na cozinha há uma geladeira grande."), k: ["hay"],
            e: t("Algo nuevo: hay.", "Something new: hay.", "Algo novo: hay."), h: t("Tres letras.", "Three letters.", "Três letras.") },
          { p: "La nevera ___ al lado de la mesa.", g: g("The fridge is next to the table.", "A geladeira está ao lado da mesa."), k: ["está"],
            e: t("Una cosa conocida: está, con tilde.", "One known thing: está, with an accent.", "Uma coisa conhecida: está, com acento."), h: t("Lleva tilde.", "It has an accent.", "Tem acento.") },
          { p: "Las sillas ___ en la cocina.", g: g("The chairs are in the kitchen.", "As cadeiras estão na cozinha."), k: ["están"],
            e: t("Plural conocido: están.", "Known plural: están.", "Plural conhecido: están."), h: t("Plural y con tilde.", "Plural, with an accent.", "Plural e com acento.") },
          { p: "La mochila está ___ de la mesa. (under)", g: g("The backpack is under the table.", "A mochila está embaixo da mesa."), k: ["debajo"],
            e: t("debajo de = under.", "debajo de = under.", "debajo de = embaixo de."), h: t("Empieza con deb…", "It starts with deb…", "Começa com deb…") },
          { p: "El celular está ___ de la puerta. (behind)", g: g("The phone is behind the door.", "O celular está atrás da porta."), k: ["detrás"],
            e: t("detrás de = behind, con tilde.", "detrás de = behind, with an accent.", "detrás de = atrás de, com acento."), h: t("Lleva tilde en la a.", "Accent on the a.", "Acento no a.") },
          { p: "La lámpara está al lado ___ sofá.", g: g("The lamp is next to the sofa.", "A luminária está ao lado do sofá."), k: ["del"],
            e: t("de + el = del.", "de + el = del.", "de + el = del."), h: t("Tres letras.", "Three letters.", "Três letras.") },
          { p: "El libro está ___ de la cama. (on)", g: g("The book is on the bed.", "O livro está em cima da cama."), k: ["encima"],
            e: t("encima de = on top of.", "encima de = on top of.", "encima de = em cima de."), h: t("Empieza con enc…", "It starts with enc…", "Começa com enc…") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Responde con una frase completa.", "Answer with a full sentence.", "Responda com uma frase completa."),
        items: [
          { p: "¿Qué hay en el baño? (una ducha)", k: ["Hay una ducha.", "En el baño hay una ducha."], e: t("Hay + una + cosa.", "Hay + una + thing.", "Hay + una + coisa."), h: t("Hay una…", "Hay una…", "Hay una…") },
          { p: "¿Dónde está el sofá? (en la sala)", k: ["El sofá está en la sala.", "Está en la sala."], e: t("El sofá está…", "El sofá está…", "El sofá está…"), h: t("Está en…", "Está en…", "Está en…") },
          { p: "¿Dónde están las llaves? (debajo del tapete)", k: ["Las llaves están debajo del tapete.", "Están debajo del tapete."], e: t("Plural: están.", "Plural: están.", "Plural: están."), h: t("Están debajo…", "Están debajo…", "Están debajo…") },
          { p: "¿Hay wifi? (sí)", k: ["Sí, hay wifi.", "Sí hay wifi."], e: t("Sí, hay…", "Sí, hay…", "Sí, hay…"), h: t("Sí, hay…", "Sí, hay…", "Sí, hay…") },
          { p: "¿Dónde está la lámpara? (al lado de la cama)", k: ["La lámpara está al lado de la cama.", "Está al lado de la cama."], e: t("Está al lado de…", "Está al lado de…", "Está al lado de…"), h: t("Está al lado…", "Está al lado…", "Está al lado…") },
          { p: "¿Hay una lavadora? (no)", k: ["No, no hay lavadora.", "No, no hay una lavadora.", "No hay lavadora."], e: t("No, no hay…", "No, no hay…", "No, no hay…"), h: t("No, no hay…", "No, no hay…", "No, no hay…") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase del anuncio.", "Put the sentence from the ad in order.", "Coloque a frase do anúncio em ordem."),
        items: [
          { k: "Se arrienda habitación en el tercer piso.", g: g("Room for rent on the third floor.", "Aluga-se quarto no terceiro andar."), e: t("Así empieza un anuncio.", "This is how an ad starts.", "Assim começa um anúncio."), h: t("Empieza con Se.", "Start with Se.", "Comece com Se.") },
          { k: "En la habitación hay una cama doble.", g: g("There is a double bed in the room.", "No quarto há uma cama de casal."), e: t("Lugar + hay + cosa.", "Place + hay + thing.", "Lugar + hay + coisa."), h: t("Empieza con En.", "Start with En.", "Comece com En.") },
          { k: "El baño está al lado de la habitación.", g: g("The bathroom is next to the room.", "O banheiro fica ao lado do quarto."), e: t("Cosa conocida + está + lugar.", "Known thing + está + place.", "Coisa conhecida + está + lugar."), h: t("Empieza con El baño.", "Start with El baño.", "Comece com El baño.") },
          { k: "Las llaves están debajo del tapete.", g: g("The keys are under the doormat.", "As chaves estão embaixo do tapete."), e: t("Plural: están.", "Plural: están.", "Plural: están."), h: t("Empieza con Las llaves.", "Start with Las llaves.", "Comece com Las llaves.") },
          { k: "El supermercado está a dos cuadras.", g: g("The supermarket is two blocks away.", "O supermercado fica a duas quadras."), e: t("Está + distancia.", "Está + distance.", "Está + distância."), h: t("Empieza con El.", "Start with El.", "Comece com El.") },
          { k: "¿Hay un parque cerca de la casa?", g: g("Is there a park near the house?", "Tem um parque perto da casa?"), e: t("¿Hay…? para preguntar si existe.", "¿Hay…? to ask if it exists.", "¿Hay…? para perguntar se existe."), h: t("Empieza con ¿Hay.", "Start with ¿Hay.", "Comece com ¿Hay.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe un anuncio corto para arrendar una habitación de tu casa.", "Write a short ad to rent a room in your home.", "Escreva um anúncio curto para alugar um quarto da sua casa."),
      ruta: ["Se arrienda habitación en…", "En la habitación hay…", "El baño está…", "No hay…", "Escribir a…"],
      lista: [
        t("Tiene una frase con hay.", "It has a sentence with hay.", "Tem uma frase com hay."),
        t("Tiene una frase con está o están.", "It has a sentence with está or están.", "Tem uma frase com está ou están."),
        t("Usa una palabra de lugar.", "It uses a place word.", "Usa uma palavra de lugar."),
        t("Dice dónde está la casa.", "It says where the home is.", "Diz onde fica a casa.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
