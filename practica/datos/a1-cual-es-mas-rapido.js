/* Práctica autónoma · A1 · ¿Cuál es más rápido? (niños, apoyo en inglés)
   Tema y gramática del catálogo: los transportes; comparar con más … que; -o / -a; es / tiene */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-cual-es-mas-rapido"] = {
    tematica: "ciudad",
    objetivo: t("Nombrar los transportes y comparar con más … que", "Name ways to travel and compare them with más … que", "Nomear os meios de transporte e comparar com más … que"),
    repaso: [
      t("El avión es más rápido que el tren.", "The plane is faster than the train.", "O avião é mais rápido que o trem."),
      t("La bicicleta es más lenta que la moto.", "The bike is slower than the motorbike.", "A bicicleta é mais lenta que a moto."),
      t("El barco es más grande que el carro.", "The ship is bigger than the car.", "O navio é maior que o carro."),
      t("El avión tiene alas. El avión es rápido.", "The plane has wings. The plane is fast.", "O avião tem asas. O avião é rápido."),
      t("Voy al colegio en bus.", "I go to school by bus.", "Vou para a escola de ônibus.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con su significado.", "Match each word with its meaning.", "Ligue cada palavra ao seu significado."),
        pares: [
          ["el carro", t("el carro", "the car", "o carro")],
          ["el bus", t("el bus", "the bus", "o ônibus")],
          ["el tren", t("el tren", "the train", "o trem")],
          ["el avión", t("el avión", "the plane", "o avião")],
          ["el barco", t("el barco", "the ship / boat", "o barco / navio")],
          ["la bicicleta", t("la bicicleta", "the bike", "a bicicleta")],
          ["la moto", t("la moto", "the motorbike", "a moto")],
          ["el cohete", t("el cohete", "the rocket", "o foguete")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la palabra que va.", "Tap the word that fits.", "Toque a palavra certa."),
        items: [
          { p: "El avión es más rápido ___ el tren.", g: g("The plane is faster than the train.", "O avião é mais rápido que o trem."), o: ["que", "como"], k: 0,
            e: t("más + palabra + que.", "After «más rápido» we always say que.", "Depois de «más rápido» vem que."),
            h: t("than = que", "than = que", "que") },
          { p: "La bicicleta es más ___ que el carro.", g: g("The bike is slower than the car.", "A bicicleta é mais lenta que o carro."), o: ["lenta", "lento"], k: 0,
            e: t("la bicicleta → lenta, con -a.", "bicicleta is a «la» word → lenta.", "la bicicleta → lenta, com -a."),
            h: t("Mira: la bicicleta.", "Look: la bicicleta.", "Olhe: la bicicleta.") },
          { p: "El cohete es más ___ que el avión.", g: g("The rocket is faster than the plane.", "O foguete é mais rápido que o avião."), o: ["rápido", "rápida"], k: 0,
            e: t("el cohete → rápido, con -o.", "cohete is an «el» word → rápido.", "el cohete → rápido, com -o."),
            h: t("Mira: el cohete.", "Look: el cohete.", "Olhe: el cohete.") },
          { p: "El barco ___ grande.", g: g("The ship is big.", "O navio é grande."), o: ["es", "tiene"], k: 0,
            e: t("Cómo es → es grande.", "What it is like → es grande (not «tiene grande»).", "Como é → es grande."),
            h: t("is", "is", "é") },
          { p: "El avión ___ alas.", g: g("The plane has wings.", "O avião tem asas."), o: ["tiene", "es"], k: 0,
            e: t("Lo que tiene → tiene alas.", "Something it has → tiene.", "O que tem → tiene."),
            h: t("has", "has", "tem") },
          { p: "La moto es más ___ que el bus.", g: g("The motorbike is smaller than the bus.", "A moto é menor que o ônibus."), o: ["pequeña", "pequeño"], k: 0,
            e: t("la moto → pequeña, con -a.", "moto is a «la» word → pequeña.", "la moto → pequeña, com -a."),
            h: t("Mira: la moto.", "Look: la moto.", "Olhe: la moto.") },
          { p: "El tren es más grande que ___ bicicleta.", g: g("The train is bigger than the bike.", "O trem é maior que a bicicleta."), o: ["la", "el"], k: 0,
            e: t("la bicicleta.", "bicicleta is a «la» word.", "la bicicleta."),
            h: t("bicicleta termina en -a.", "bicicleta ends in -a.", "bicicleta termina em -a.") },
          { p: "Voy al colegio ___ bus.", g: g("I go to school by bus.", "Vou para a escola de ônibus."), o: ["en", "el"], k: 0,
            e: t("Voy en bus, en carro, en tren.", "by bus = en bus.", "de ônibus = en bus."),
            h: t("by = en", "by = en", "de = en") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra que falta.", "Write the missing word.", "Escreva a palavra que falta."),
        items: [
          { p: "El avión es ___ rápido que el barco.", g: g("The plane is faster than the ship.", "O avião é mais rápido que o navio."), k: ["más", "mas"],
            e: t("más lleva tilde.", "más has an accent.", "más tem acento."),
            h: t("m _ s", "m _ s", "m _ s") },
          { p: "El barco es más grande ___ el bus.", g: g("The ship is bigger than the bus.", "O navio é maior que o ônibus."), k: ["que"],
            e: t("más grande que.", "than = que.", "que."),
            h: t("q _ e", "q _ e", "q _ e") },
          { p: "La bicicleta es ___. (slow)", g: g("The bike is slow.", "A bicicleta é lenta."), k: ["lenta"],
            e: t("la bicicleta → lenta.", "a «la» word → lenta.", "la bicicleta → lenta."),
            h: t("l _ _ _ a", "l _ _ _ a", "l _ _ _ a") },
          { p: "La moto es ___. (fast)", g: g("The motorbike is fast.", "A moto é rápida."), k: ["rápida", "rapida"],
            e: t("la moto → rápida.", "a «la» word → rápida.", "la moto → rápida."),
            h: t("r _ p _ _ a", "r _ p _ _ a", "r _ p _ _ a") },
          { p: "El carro ___ rojo.", g: g("The car is red.", "O carro é vermelho."), k: ["es"],
            e: t("El color: es rojo.", "Colour → es.", "A cor: es rojo."),
            h: t("e _", "e _", "e _") },
          { p: "El avión ___ alas.", g: g("The plane has wings.", "O avião tem asas."), k: ["tiene"],
            e: t("Lo que tiene: tiene alas.", "Something it has → tiene.", "O que tem: tiene."),
            h: t("t _ _ _ e", "t _ _ _ e", "t _ _ _ e") },
          { p: "El ___ vuela. (plane)", g: g("The plane flies.", "O avião voa."), k: ["avión", "avion"],
            e: t("el avión, con tilde.", "avión has an accent.", "avión tem acento."),
            h: t("a _ _ ó n", "a _ _ ó n", "a _ _ ó n") },
          { p: "Voy al colegio en ___. (bike)", g: g("I go to school by bike.", "Vou para a escola de bicicleta."), k: ["bicicleta", "bici"],
            e: t("en bicicleta.", "by bike = en bicicleta.", "de bicicleta = en bicicleta."),
            h: t("b _ _ _ _ _ _ _ a", "b _ _ _ _ _ _ _ a", "b _ _ _ _ _ _ _ a") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "El avión es más rápido que el tren.", g: g("The plane is faster than the train.", "O avião é mais rápido que o trem."),
            e: t("El + cosa + es más + palabra + que + cosa.", "thing + es más + word + que + thing.", "coisa + es más + palavra + que + coisa."),
            h: t("Empieza con El avión.", "Start with El avión.", "Comece com El avión.") },
          { k: "La bicicleta es más lenta que la moto.", g: g("The bike is slower than the motorbike.", "A bicicleta é mais lenta que a moto."),
            e: t("la bicicleta → lenta.", "la bicicleta → lenta.", "la bicicleta → lenta."),
            h: t("Empieza con La bicicleta.", "Start with La bicicleta.", "Comece com La bicicleta.") },
          { k: "El barco es más grande que el carro.", g: g("The ship is bigger than the car.", "O navio é maior que o carro."),
            e: t("grande no cambia.", "grande does not change.", "grande não muda."),
            h: t("Termina con carro.", "It ends with carro.", "Termina com carro.") },
          { k: "El cohete es más rápido que el avión.", g: g("The rocket is faster than the plane.", "O foguete é mais rápido que o avião."),
            e: t("más rápido que.", "más rápido que = faster than.", "más rápido que."),
            h: t("Empieza con El cohete.", "Start with El cohete.", "Comece com El cohete.") },
          { k: "El avión tiene alas.", g: g("The plane has wings.", "O avião tem asas."),
            e: t("Lo que tiene → tiene.", "Something it has → tiene.", "O que tem → tiene."),
            h: t("Termina con alas.", "It ends with alas.", "Termina com alas.") },
          { k: "Voy al colegio en bus.", g: g("I go to school by bus.", "Vou para a escola de ônibus."),
            e: t("Voy al colegio + en + transporte.", "Voy al colegio + en + way to travel.", "Voy al colegio + en + transporte."),
            h: t("Empieza con Voy.", "Start with Voy.", "Comece com Voy.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Compara las dos cosas con más … que.", "Compare the two things with más … que.", "Compare as duas coisas com más … que."),
        items: [
          { p: "el avión / el tren (rápido)", k: ["El avión es más rápido que el tren."],
            e: t("El avión es más rápido que el tren.", "El avión es más rápido que el tren.", "El avión es más rápido que el tren."),
            h: t("Empieza con El avión es más…", "Start with El avión es más…", "Comece com El avión es más…") },
          { p: "la bicicleta / el carro (lento)", k: ["La bicicleta es más lenta que el carro."],
            e: t("la bicicleta → lenta.", "la bicicleta → lenta.", "la bicicleta → lenta."),
            h: t("Ojo: lenta, con -a.", "Watch out: lenta, with -a.", "Atenção: lenta, com -a.") },
          { p: "el barco / el bus (grande)", k: ["El barco es más grande que el bus."],
            e: t("grande no cambia.", "grande does not change.", "grande não muda."),
            h: t("Empieza con El barco es más…", "Start with El barco es más…", "Comece com El barco es más…") },
          { p: "la moto / el bus (pequeño)", k: ["La moto es más pequeña que el bus."],
            e: t("la moto → pequeña.", "la moto → pequeña.", "la moto → pequeña."),
            h: t("Ojo: pequeña, con -a.", "Watch out: pequeña, with -a.", "Atenção: pequeña, com -a.") },
          { p: "el cohete / el avión (rápido)", k: ["El cohete es más rápido que el avión."],
            e: t("El cohete es más rápido que el avión.", "El cohete es más rápido que el avión.", "El cohete es más rápido que el avión."),
            h: t("Termina con que el avión.", "It ends with que el avión.", "Termina com que el avión.") },
          { p: "el tren / la bicicleta (rápido)", k: ["El tren es más rápido que la bicicleta."],
            e: t("que la bicicleta.", "que la bicicleta.", "que la bicicleta."),
            h: t("Empieza con El tren es más…", "Start with El tren es más…", "Comece com El tren es más…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe sobre tu transporte favorito: cuál es, cómo es y compáralo con otro.", "Write about your favourite way to travel: what it is, what it is like, and compare it with another one.", "Escreva sobre o seu transporte favorito: qual é, como é e compare com outro."),
      ruta: ["Mi transporte favorito es el / la…", "Es más rápido / rápida que…", "Es más grande que…", "Voy al colegio en…"],
      lista: [
        t("Tiene una frase con Mi transporte favorito es…", "It has a sentence with Mi transporte favorito es…", "Tem uma frase com Mi transporte favorito es…"),
        t("Tiene una frase con más … que.", "It has a sentence with más … que.", "Tem uma frase com más … que."),
        t("La terminación va bien: el carro rápido / la moto rápida.", "The ending is right: el … -o / la … -a.", "A terminação está certa: el … -o / la … -a.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
