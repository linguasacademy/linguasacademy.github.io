/* Práctica autónoma · A1 · ¿Cómo es el animal? (niño, comprensión oral)
   Animales y partes del cuerpo; «es» para cómo es y «tiene» para una parte; «son» con plural. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-como-es-el-animal"] = {
    tematica: "animales",
    objetivo: t("Decir cómo es un animal y qué tiene", "Say what an animal is like and what it has", "Dizer como é um animal e o que ele tem"),
    repaso: [
      t("la jirafa · el elefante · la cebra · el flamenco · el león", "the giraffe · the elephant · the zebra · the flamingo · the lion", "a girafa · o elefante · a zebra · o flamingo · o leão"),
      t("el cuello · las patas · la cola", "the neck · the legs · the tail", "o pescoço · as patas · o rabo"),
      t("la trompa · las orejas · las rayas", "the trunk · the ears · the stripes", "a tromba · as orelhas · as listras"),
      t("es grande · es alta · es rosado", "it is big · it is tall · it is pink", "é grande · é alta · é rosa"),
      t("tiene una trompa · tiene el cuello largo", "it has a trunk · it has a long neck", "tem uma tromba · tem o pescoço comprido")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras de los animales.", "Find the animal words.", "Ache as palavras dos animais."),
        items: [
          { k: "jirafa", g: t("la ___ tiene el cuello largo", "the giraffe", "a girafa") },
          { k: "elefante", g: t("el ___ tiene una trompa", "the elephant", "o elefante") },
          { k: "cebra", g: t("la ___ tiene rayas", "the zebra", "a zebra") },
          { k: "flamenco", g: t("el ___ es rosado", "the flamingo", "o flamingo") },
          { k: "trompa", g: t("la nariz larga del elefante", "the trunk", "a tromba") },
          { k: "cuello", g: t("la jirafa tiene el ___ largo", "the neck", "o pescoço") },
          { k: "patas", g: t("con ellas camina el animal", "the legs of an animal", "as patas") },
          { k: "cola", g: t("va detrás del cuerpo", "the tail", "o rabo") },
          { k: "orejas", g: t("con ellas oye el elefante", "the ears", "as orelhas") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿«es» o «tiene»? Pon cada frase en su caja.", "«es» or «tiene»? Put each sentence in its box.", "«es» ou «tiene»? Coloque cada frase na sua caixa."),
        grupos: [t("es (cómo es)", "es (how it is)", "es (como é)"), t("tiene (una parte)", "tiene (a part)", "tiene (uma parte)")],
        items: [
          { p: "El elefante ___ grande.", k: 0, e: t("grande: cómo es → es.", "big: how it is → es.", "grande: como é → es."), h: t("¿Dice cómo es?", "Does it say how it is?", "Diz como é?") },
          { p: "El elefante ___ una trompa.", k: 1, e: t("la trompa es una parte → tiene.", "the trunk is a part → tiene.", "a tromba é uma parte → tiene."), h: t("¿Es una parte del cuerpo?", "Is it a body part?", "É uma parte do corpo?") },
          { p: "La jirafa ___ alta.", k: 0, e: t("alta: cómo es → es.", "tall: how it is → es.", "alta: como é → es."), h: t("¿Dice cómo es?", "Does it say how it is?", "Diz como é?") },
          { p: "La jirafa ___ el cuello largo.", k: 1, e: t("el cuello es una parte → tiene.", "the neck is a part → tiene.", "o pescoço é uma parte → tiene."), h: t("¿Es una parte del cuerpo?", "Is it a body part?", "É uma parte do corpo?") },
          { p: "La cebra ___ rayas.", k: 1, e: t("las rayas: tiene.", "the stripes: tiene.", "as listras: tiene."), h: t("¿Es una parte del cuerpo?", "Is it a body part?", "É uma parte do corpo?") },
          { p: "El flamenco ___ rosado.", k: 0, e: t("rosado: es.", "pink: es.", "rosa: es."), h: t("¿Dice cómo es?", "Does it say how it is?", "Diz como é?") },
          { p: "El león ___ la cola larga.", k: 1, e: t("la cola: tiene.", "the tail: tiene.", "o rabo: tiene."), h: t("¿Es una parte del cuerpo?", "Is it a body part?", "É uma parte do corpo?") },
          { p: "La cebra ___ blanca y negra.", k: 0, e: t("blanca y negra: es.", "white and black: es.", "branca e preta: es."), h: t("¿Dice cómo es?", "Does it say how it is?", "Diz como é?") }
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige la palabra que falta.", "Choose the missing word.", "Escolha a palavra que falta."),
        items: [
          { p: "La jirafa tiene el ___ largo.", o: ["cuello", "cola", "trompa"], k: 0, e: t("El cuello de la jirafa es largo.", "The giraffe's neck is long.", "O pescoço da girafa é comprido."), h: t("Está entre la cabeza y el cuerpo.", "It is between the head and the body.", "Fica entre a cabeça e o corpo.") },
          { p: "El elefante tiene una ___.", o: ["trompa", "raya", "ala"], k: 0, e: t("La trompa es su nariz larga.", "The trunk is its long nose.", "A tromba é o nariz comprido."), h: t("Es la nariz larga.", "It is the long nose.", "É o nariz comprido.") },
          { p: "Las orejas ___ grandes.", o: ["es", "son", "tiene"], k: 1, e: t("Plural (las…): son.", "Plural (las…): son.", "Plural (las…): son."), h: t("¿Son una o dos?", "Is it one or two?", "É uma ou duas?") },
          { p: "La trompa ___ larga.", o: ["es", "son", "tienen"], k: 0, e: t("Singular (la…): es.", "Singular (la…): es.", "Singular (la…): es."), h: t("¿Es una o son dos?", "Is it one or two?", "É uma ou são duas?") },
          { p: "Las patas del flamenco ___ rosadas.", o: ["son", "es", "tiene"], k: 0, e: t("Las patas → son.", "Las patas → son.", "Las patas → son."), h: t("Mira «las».", "Look at «las».", "Olhe o «las».") },
          { p: "La cebra tiene ___ blancas y negras.", o: ["rayas", "cola", "orejas"], k: 0, e: t("Las rayas de la cebra.", "The zebra's stripes.", "As listras da zebra."), h: t("Son líneas en la piel.", "They are lines on the skin.", "São linhas na pele.") },
          { p: "El león ___ la cola larga.", o: ["es", "tiene", "son"], k: 1, e: t("La cola es una parte → tiene.", "The tail is a part → tiene.", "O rabo é uma parte → tiene."), h: t("¿Es una parte del cuerpo?", "Is it a body part?", "É uma parte do corpo?") },
          { p: "El elefante ___ muy grande.", o: ["tiene", "es", "son"], k: 1, e: t("Grande: es.", "Big: es.", "Grande: es."), h: t("Dice cómo es.", "It says how it is.", "Diz como é.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa.", "Write the full sentence.", "Escreva a frase completa."),
        items: [
          { p: "la trompa · larga", k: ["La trompa es larga."], e: t("la trompa → es.", "la trompa → es.", "la trompa → es."), h: t("La trompa es…", "La trompa es…", "La trompa es…") },
          { p: "las orejas · grandes", k: ["Las orejas son grandes."], e: t("las orejas → son.", "las orejas → son.", "las orejas → son."), h: t("Las orejas son…", "Las orejas son…", "Las orejas son…") },
          { p: "el cuello · largo", k: ["El cuello es largo."], e: t("el cuello → es.", "el cuello → es.", "el cuello → es."), h: t("El cuello es…", "El cuello es…", "El cuello es…") },
          { p: "las patas · largas", k: ["Las patas son largas."], e: t("las patas → son.", "las patas → son.", "las patas → son."), h: t("Las patas son…", "Las patas son…", "Las patas son…") },
          { p: "las rayas · negras", k: ["Las rayas son negras."], e: t("las rayas → son.", "las rayas → son.", "las rayas → son."), h: t("Las rayas son…", "Las rayas son…", "Las rayas son…") },
          { p: "las patas · rosadas", k: ["Las patas son rosadas."], e: t("las patas → son.", "las patas → son.", "las patas → son."), h: t("Las patas son…", "Las patas son…", "Las patas son…") },
          { p: "el flamenco · tiene · el cuello largo", k: ["El flamenco tiene el cuello largo."], e: t("una parte → tiene.", "a part → tiene.", "uma parte → tiene."), h: t("El flamenco tiene…", "El flamenco tiene…", "El flamenco tiene…") },
          { p: "el león · tiene · la cola larga", k: ["El león tiene la cola larga."], e: t("una parte → tiene; león con tilde.", "a part → tiene; león has an accent.", "uma parte → tiene; león com acento."), h: t("El león tiene…", "El león tiene…", "El león tiene…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe sobre tu animal favorito.", "Write about your favorite animal.", "Escreva sobre o seu animal favorito."),
      ruta: ["Mi animal es…", "Es…", "Tiene…"],
      lista: [
        t("El nombre de tu animal.", "The name of your animal.", "O nome do seu animal."),
        t("Una frase con «es» o «son».", "A sentence with «es» or «son».", "Uma frase com «es» ou «son»."),
        t("Una frase con «tiene».", "A sentence with «tiene».", "Uma frase com «tiene».")
      ],
      min: 1, max: 3, unidad: "frases"
    }
  };
})();
