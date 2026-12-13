/* Práctica autónoma · A1 · ¿Qué llevo en la maleta? (adultos, apoyo en inglés)
   El clima y la ropa para un viaje: hace / está / hay y el verbo llevar. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-que-llevo-en-la-maleta"] = {
    tematica: "ropa-y-tiempo",
    objetivo: t("Decir qué tiempo hace en un lugar y qué llevas en la maleta", "Say what the weather is like in a place and what you pack", "Dizer como está o tempo num lugar e o que você leva na mala"),
    repaso: [
      t("hace calor · hace frío · hace sol · hace viento", "it’s hot · it’s cold · it’s sunny · it’s windy", "faz calor · faz frio · faz sol · está ventando (em espanhol: hace, nunca «está calor»)"),
      t("está nublado · está lloviendo", "it’s cloudy · it’s raining", "está nublado · está chovendo"),
      t("hay niebla · hay nubes · hay tormenta", "there’s fog · there are clouds · there’s a storm", "tem neblina · tem nuvens · tem tempestade (em espanhol: hay, nunca «tiene»)"),
      t("la chaqueta · la bufanda · las botas · la sombrilla", "the jacket · the scarf · the boots · the umbrella", "a jaqueta · o cachecol · as botas · o guarda-chuva"),
      t("el sombrero · las gafas de sol · el vestido de baño · la camiseta", "the hat · the sunglasses · the swimsuit · the T-shirt", "o chapéu · os óculos de sol · o maiô ou biquíni · a camiseta"),
      t("el granizo · la tormenta · las calles están blancas", "hail · the storm · the streets are white", "o granizo · a tempestade · as ruas estão brancas"),
      t("yo llevo · tú llevas · ella lleva", "I pack/wear · you pack/wear · she packs/wears", "eu levo · você leva · ela leva")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada clima con la ropa que sirve.", "Match each kind of weather with useful clothes.", "Ligue cada tempo à roupa útil."),
        pares: [
          ["Hace frío.", t("la chaqueta", "the jacket", "a jaqueta")],
          ["Está lloviendo.", t("la sombrilla", "the umbrella", "o guarda-chuva")],
          ["Hace sol.", t("las gafas de sol", "the sunglasses", "os óculos de sol")],
          ["Hace calor.", t("el vestido de baño", "the swimsuit", "a roupa de banho")],
          ["Hace viento.", t("la bufanda", "the scarf", "o cachecol")],
          ["Hay tormenta.", t("las botas", "the boots", "as botas")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige el verbo: hace, está o hay.", "Choose the verb: hace, está or hay.", "Escolha o verbo: hace, está ou hay."),
        items: [
          { p: "En Cartagena ___ calor.", g: g("It’s hot in Cartagena.", "Está calor em Cartagena."), o: ["hace", "está", "hay"], k: 0,
            e: t("Calor es algo que sientes: hace.", "Calor is something you feel: hace.", "Calor é algo que você sente: hace."), h: t("Temperatura → hace.", "Temperature → hace.", "Temperatura → hace.") },
          { p: "Hoy ___ nublado.", g: g("It’s cloudy today.", "Hoje está nublado."), o: ["está", "hace", "hay"], k: 0,
            e: t("Nublado dice cómo está el cielo: está.", "Nublado says how the sky is: está.", "Nublado diz como está o céu: está."), h: t("Termina en -ado.", "It ends in -ado.", "Termina em -ado.") },
          { p: "Por la mañana ___ niebla.", g: g("There’s fog in the morning.", "De manhã há neblina."), o: ["hay", "hace", "está"], k: 0,
            e: t("Niebla es una cosa: hay.", "Niebla is a thing: hay.", "Niebla é uma coisa: hay."), h: t("There is → hay.", "There is → hay.", "Há → hay.") },
          { p: "En Manizales ___ lloviendo.", g: g("It’s raining in Manizales.", "Está chovendo em Manizales."), o: ["está", "hay", "hace"], k: 0,
            e: t("Algo que pasa ahora: está lloviendo.", "Something happening now: está lloviendo.", "Algo acontecendo agora: está lloviendo."), h: t("Termina en -ndo.", "It ends in -ndo.", "Termina em -ndo.") },
          { p: "En San Andrés ___ viento.", g: g("It’s windy in San Andrés.", "Está ventando em San Andrés."), o: ["hace", "hay", "está"], k: 0,
            e: t("Viento va con hace.", "Viento goes with hace.", "Viento vai com hace."), h: t("Como calor y sol.", "Like calor and sol.", "Como calor e sol.") },
          { p: "En Leticia ___ tormenta.", g: g("There’s a storm in Leticia.", "Há tempestade em Leticia."), o: ["hay", "está", "hace"], k: 0,
            e: t("Tormenta es una cosa: hay.", "Tormenta is a thing: hay.", "Tormenta é uma coisa: hay."), h: t("Como niebla.", "Like niebla.", "Como niebla.") },
          { p: "Hoy ___ mucho sol.", g: g("It’s very sunny today.", "Hoje faz muito sol."), o: ["hace", "hay", "está"], k: 0,
            e: t("Sol va con hace.", "Sol goes with hace.", "Sol vai com hace."), h: t("Hace calor, hace sol.", "Hace calor, hace sol.", "Hace calor, hace sol.") },
          { p: "En Medellín ___ nubes.", g: g("There are clouds in Medellín.", "Há nuvens em Medellín."), o: ["hay", "está", "hace"], k: 0,
            e: t("Nubes son cosas: hay.", "Nubes are things: hay.", "Nubes são coisas: hay."), h: t("No es nublado: es nubes.", "Not nublado: nubes.", "Não é nublado: é nubes.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la forma de llevar.", "Write the form of llevar.", "Escreva a forma de llevar."),
        items: [
          { p: "Yo ___ una chaqueta.", g: g("I’m bringing a jacket.", "Eu levo uma jaqueta."), k: ["llevo"],
            e: t("yo → llevo.", "yo → llevo.", "yo → llevo."), h: t("Termina en -o.", "It ends in -o.", "Termina em -o.") },
          { p: "¿Qué ___ tú en la maleta?", g: g("What are you packing?", "O que você leva na mala?"), k: ["llevas"],
            e: t("tú → llevas.", "tú → llevas.", "tú → llevas."), h: t("Termina en -as.", "It ends in -as.", "Termina em -as.") },
          { p: "Marta ___ botas.", g: g("Marta is wearing boots.", "Marta leva botas."), k: ["lleva"],
            e: t("ella → lleva.", "she → lleva.", "ela → lleva."), h: t("Termina en -a.", "It ends in -a.", "Termina em -a.") },
          { p: "Hace sol. Yo ___ gafas de sol.", g: g("It’s sunny. I’m wearing sunglasses.", "Faz sol. Eu levo óculos de sol."), k: ["llevo"],
            e: t("yo → llevo.", "yo → llevo.", "yo → llevo."), h: t("Yo…", "Yo…", "Yo…") },
          { p: "¿Tú ___ sombrilla? Está lloviendo.", g: g("Do you have an umbrella? It’s raining.", "Você leva guarda-chuva? Está chovendo."), k: ["llevas"],
            e: t("tú → llevas.", "tú → llevas.", "tú → llevas."), h: t("Tú…", "Tú…", "Tú…") },
          { p: "Mi amigo ___ una bufanda porque hace frío.", g: g("My friend wears a scarf because it’s cold.", "Meu amigo leva um cachecol porque está frio."), k: ["lleva"],
            e: t("él → lleva.", "he → lleva.", "ele → lleva."), h: t("Mi amigo = él.", "Mi amigo = él.", "Mi amigo = él.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the sentence in order.", "Coloque a frase em ordem."),
        items: [
          { k: "Hoy hace mucho frío.", g: g("It’s very cold today.", "Hoje está muito frio."), e: t("Hoy + hace + mucho + frío.", "Hoy + hace + mucho + frío.", "Hoy + hace + mucho + frío."), h: t("Empieza con Hoy.", "Start with Hoy.", "Comece com Hoy.") },
          { k: "En Bogotá está nublado.", g: g("It’s cloudy in Bogotá.", "Está nublado em Bogotá."), e: t("El lugar va primero.", "The place goes first.", "O lugar vem primeiro."), h: t("Empieza con En.", "Start with En.", "Comece com En.") },
          { k: "Por la mañana hay niebla.", g: g("There’s fog in the morning.", "De manhã há neblina."), e: t("Por la mañana + hay + niebla.", "Por la mañana + hay + niebla.", "Por la mañana + hay + niebla."), h: t("Empieza con Por.", "Start with Por.", "Comece com Por.") },
          { k: "Llevo una chaqueta y botas.", g: g("I’m bringing a jacket and boots.", "Levo uma jaqueta e botas."), e: t("Llevo + lo que llevas.", "Llevo + what you pack.", "Llevo + o que você leva."), h: t("Empieza con Llevo.", "Start with Llevo.", "Comece com Llevo.") },
          { k: "¿Qué llevas en la maleta?", g: g("What are you packing?", "O que você leva na mala?"), e: t("La pregunta empieza con Qué.", "The question starts with Qué.", "A pergunta começa com Qué."), h: t("Empieza con ¿Qué.", "Start with ¿Qué.", "Comece com ¿Qué.") },
          { k: "En Cartagena hace calor y sol.", g: g("It’s hot and sunny in Cartagena.", "Em Cartagena faz calor e sol."), e: t("Un hace para calor y sol.", "One hace for heat and sun.", "Um hace para calor e sol."), h: t("Empieza con En.", "Start with En.", "Comece com En.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe el clima con hace, está o hay.", "Write the weather with hace, está or hay.", "Escreva o tempo com hace, está ou hay."),
        items: [
          { p: "sol", k: ["Hace sol."], e: t("hace + sol.", "hace + sol.", "hace + sol."), h: t("Hace…", "Hace…", "Hace…") },
          { p: "frío", k: ["Hace frío."], e: t("hace + frío.", "hace + frío.", "hace + frío."), h: t("Hace…", "Hace…", "Hace…") },
          { p: "nublado", k: ["Está nublado."], e: t("está + nublado. Ojo con la tilde.", "está + nublado. Watch the accent.", "está + nublado. Atenção ao acento."), h: t("Está…", "Está…", "Está…") },
          { p: "lloviendo", k: ["Está lloviendo."], e: t("está + lloviendo.", "está + lloviendo.", "está + lloviendo."), h: t("Está…", "Está…", "Está…") },
          { p: "niebla", k: ["Hay niebla."], e: t("hay + niebla.", "hay + niebla.", "hay + niebla."), h: t("Hay…", "Hay…", "Hay…") },
          { p: "tormenta", k: ["Hay tormenta."], e: t("hay + tormenta.", "hay + tormenta.", "hay + tormenta."), h: t("Hay…", "Hay…", "Hay…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe a un amigo: adónde vas, qué tiempo hace allí y qué llevas.", "Write to a friend: where you are going, what the weather is like there and what you pack.", "Escreva a um amigo: para onde você vai, como está o tempo lá e o que você leva."),
      ruta: ["Voy a…", "Allí hace… / está… / hay…", "Llevo…, … y …"],
      lista: [
        t("Dice el lugar.", "It says the place.", "Diz o lugar."),
        t("Usa hace, está o hay.", "It uses hace, está or hay.", "Usa hace, está ou hay."),
        t("Usa llevo con dos cosas.", "It uses llevo with two things.", "Usa llevo com duas coisas.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
