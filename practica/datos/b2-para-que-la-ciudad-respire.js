/* Práctica autónoma · B2 · Para que la ciudad respire (adultos, apoyo en inglés y portugués)
   Tránsito y movilidad: leer noticias y opiniones sobre la ciudad y distinguir
   para / para que y antes de / antes de que (+ subjuntivo con dos sujetos). */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };
  var S2 = t("Dos sujetos: que + subjuntivo.", "Two subjects: que + subjunctive.", "Dois sujeitos: que + subjuntivo.");
  var S1 = t("Un solo sujeto: infinitivo, sin «que».", "One subject: infinitive, no «que».", "Um sujeito só: infinitivo, sem «que».");
  var H2 = t("¿quién hace cada acción?", "who does each action?", "quem faz cada ação?");

  (window.PRACTICA = window.PRACTICA || {})["b2-para-que-la-ciudad-respire"] = {
    tematica: "ciudad",
    objetivo: t("Leer textos sobre el tráfico de una ciudad y explicar para qué sirve cada cambio con para / para que y antes de / antes de que", "Read texts about city traffic and explain what each change is for with para / para que and antes de / antes de que", "Ler textos sobre o trânsito de uma cidade e explicar para que serve cada mudança com para / para que e antes de / antes de que"),
    repaso: [
      t("el trancón · el pico y placa", "the traffic jam · the plate-number driving ban", "o engarrafamento · o rodízio de placas"),
      t("la ciclovía · el carril exclusivo", "the bike lane · the dedicated lane", "a ciclovia · a faixa exclusiva"),
      t("el andén · la calle peatonal · las cebras", "the sidewalk · the pedestrian street · the zebra crossings", "a calçada · a rua de pedestres · as faixas de pedestres"),
      t("los comerciantes · las obras · la alcaldía", "the shop owners · the roadworks · the city hall", "os comerciantes · as obras · a prefeitura"),
      t("Pintaron las cebras para que los niños crucen seguros.", "They painted the zebra crossings so that children cross safely.", "Pintaram as faixas para que as crianças atravessem seguras.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con lo que significa.", "Match each word with its meaning.", "Ligue cada palavra ao seu significado."),
        pares: [
          ["el trancón", t("muchos carros parados en la calle", "traffic jam", "engarrafamento")],
          ["la ciclovía", t("camino solo para bicicletas", "bike lane", "ciclovia")],
          ["el andén", t("la parte de la calle para caminar", "sidewalk", "calçada")],
          ["peatonal", t("solo para gente a pie", "pedestrian only", "só para pedestres")],
          ["las obras", t("trabajos de construcción en la calle", "roadworks", "obras")],
          ["los comerciantes", t("personas que tienen tiendas", "shop owners", "comerciantes")],
          ["el parqueadero", t("lugar para dejar el carro o la bici", "parking lot", "estacionamento")],
          ["arriesgar", t("poner en peligro", "to put at risk", "arriscar")],
          ["la alcaldía", t("el gobierno de la ciudad", "city hall", "prefeitura")],
          ["la temporada de lluvias", t("la época del año en que llueve mucho", "rainy season", "época de chuvas")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige la forma correcta.", "Choose the correct form.", "Escolha a forma correta."),
        items: [
          { p: "Habrá ciclovía nueva para que los estudiantes ___ seguros.", g: g("There will be a new bike lane so that students arrive safely.", "Vai ter ciclovia nova para que os estudantes cheguem seguros."), o: ["lleguen", "llegan", "llegar"], k: 0, e: S2, h: H2 },
          { p: "Salgo temprano para no ___ trancón.", g: g("I leave early so I don't run into traffic.", "Saio cedo para não pegar engarrafamento."), o: ["encuentre", "encontrar", "encuentro"], k: 1, e: S1, h: H2 },
          { p: "Arreglen el andén antes de que ___.", g: g("Fix the sidewalk before it rains.", "Arrumem a calçada antes que chova."), o: ["llueve", "llover", "llueva"], k: 2, e: t("La lluvia todavía no llega: antes de que + subjuntivo.", "The rain has not come yet: antes de que + subjunctive.", "A chuva ainda não chegou: antes de que + subjuntivo."), h: t("¿ya pasó?", "has it happened yet?", "já aconteceu?") },
          { p: "Revisa el pico y placa antes de ___ el carro.", g: g("Check the driving ban before you take the car out.", "Confira o rodízio antes de tirar o carro."), o: ["sacar", "que saques", "sacas"], k: 0, e: S1, h: H2 },
          { p: "Te mando el mapa para que no te ___.", g: g("I'm sending you the map so you don't get lost.", "Te mando o mapa para que você não se perca."), o: ["pierdes", "pierdas", "perder"], k: 1, e: S2, h: H2 },
          { p: "Compré una bici para no ___ del bus.", g: g("I bought a bike so I don't depend on the bus.", "Comprei uma bicicleta para não depender do ônibus."), o: ["depender", "dependa", "dependo"], k: 0, e: S1, h: H2 },
          { p: "La alcaldía hablará con los vecinos antes de que ___ la calle.", g: g("City hall will talk with the neighbours before the street is closed.", "A prefeitura vai falar com os vizinhos antes que fechem a rua."), o: ["cierran", "cerrar", "cierren"], k: 2, e: S2, h: H2 },
          { p: "Pongan un bus escolar para que los papás no ___ que manejar.", g: g("Put on a school bus so that parents don't have to drive.", "Coloquem um ônibus escolar para que os pais não precisem dirigir."), o: ["tengan", "tienen", "tener"], k: 0, e: S2, h: H2 },
          { p: "Llevo sombrilla para no ___.", g: g("I carry an umbrella so I don't get wet.", "Levo guarda-chuva para não me molhar."), o: ["me moje", "mojarme", "me mojo"], k: 1, e: S1, h: H2 },
          { p: "Pintamos las cebras antes de que ___ las clases.", g: g("We paint the zebra crossings before classes start.", "Pintamos as faixas antes que as aulas comecem."), o: ["empiecen", "empiezan", "empezar"], k: 0, e: S2, h: H2 }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en la forma correcta.", "Write the verb in the correct form.", "Escreva o verbo na forma correta."),
        items: [
          { p: "Necesitamos parqueaderos para que la gente ___ la bici. (usar)", g: g("We need parking so that people use their bikes.", "Precisamos de estacionamentos para que as pessoas usem a bicicleta."), k: ["use"], e: S2, h: H2 },
          { p: "Los buses tendrán carril exclusivo para ___ tiempo. (ahorrar)", g: g("Buses will have their own lane to save time.", "Os ônibus vão ter faixa exclusiva para economizar tempo."), k: ["ahorrar"], e: S1, h: H2 },
          { p: "Hablaremos con los comerciantes para que nadie ___ clientes. (perder)", g: g("We will talk with the shop owners so that nobody loses customers.", "Vamos falar com os comerciantes para que ninguém perca clientes."), k: ["pierda"], e: S2, h: H2 },
          { p: "Terminen las obras antes de que ___ las lluvias. (llegar)", g: g("Finish the works before the rains arrive.", "Terminem as obras antes que cheguem as chuvas."), k: ["lleguen"], e: S2, h: H2 },
          { p: "Lea el aviso antes de ___ la calle. (cruzar)", g: g("Read the notice before crossing the street.", "Leia o aviso antes de atravessar a rua."), k: ["cruzar"], e: S1, h: H2 },
          { p: "Escribamos a la alcaldía para que ___ un semáforo. (poner)", g: g("Let's write to city hall so that they put up a traffic light.", "Vamos escrever à prefeitura para que coloquem um semáforo."), k: ["ponga", "pongan"], e: S2, h: H2 },
          { p: "Avísame antes de que ___ el bus. (salir)", g: g("Let me know before the bus leaves.", "Me avise antes que o ônibus saia."), k: ["salga"], e: S2, h: H2 },
          { p: "Cerrarán la calle para que los niños ___ jugar. (poder)", g: g("They will close the street so that children can play.", "Vão fechar a rua para que as crianças possam brincar."), k: ["puedan"], e: S2, h: H2 },
          { p: "Fui en bici para ___ a tiempo. (llegar)", g: g("I went by bike to arrive on time.", "Fui de bicicleta para chegar a tempo."), k: ["llegar"], e: S1, h: H2 }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena las palabras.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "Pintaron las cebras para que los niños crucen seguros.", g: g("They painted the zebra crossings so that children cross safely.", "Pintaram as faixas para que as crianças atravessem seguras."), e: S2, h: H2 },
          { k: "Salgo temprano para no encontrar trancón.", g: g("I leave early so I don't run into traffic.", "Saio cedo para não pegar engarrafamento."), e: S1, h: H2 },
          { k: "Arreglen el andén antes de que llueva.", g: g("Fix the sidewalk before it rains.", "Arrumem a calçada antes que chova."), e: S2, h: H2 },
          { k: "Revisa el pico y placa antes de salir.", g: g("Check the driving ban before going out.", "Confira o rodízio antes de sair."), e: S1, h: H2 },
          { k: "Te mando el mapa para que no te pierdas.", g: g("I'm sending you the map so you don't get lost.", "Te mando o mapa para que você não se perca."), e: S2, h: H2 },
          { k: "La calle será peatonal los domingos.", g: g("The street will be pedestrian-only on Sundays.", "A rua vai ser só para pedestres aos domingos."), e: t("Ser + adjetivo para una característica de la calle.", "Ser + adjective for a feature of the street.", "Ser + adjetivo para uma característica da rua."), h: t("empieza con el sujeto", "start with the subject", "comece pelo sujeito") },
          { k: "Hablaremos con los vecinos antes de decidir.", g: g("We will talk with the neighbours before deciding.", "Vamos falar com os vizinhos antes de decidir."), e: S1, h: H2 },
          { k: "Pongan buses para que los papás no manejen.", g: g("Put on buses so that parents don't drive.", "Coloquem ônibus para que os pais não dirijam."), e: S2, h: H2 }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases en una con el conector.", "Join the two sentences into one with the connector.", "Junte as duas frases em uma com o conector."),
        items: [
          { p: "Habrá más buses. La gente deja el carro. → para que", k: ["Habrá más buses para que la gente deje el carro."], e: S2, h: H2 },
          { p: "Compré una bici. (Yo) No dependo del bus. → para", k: ["Compré una bici para no depender del bus."], e: S1, h: H2 },
          { p: "Arreglen el andén. Llueve. → antes de que", k: ["Arreglen el andén antes de que llueva."], e: S2, h: H2 },
          { p: "Salgo temprano. (Yo) No encuentro trancón. → para", k: ["Salgo temprano para no encontrar trancón."], e: S1, h: H2 },
          { p: "Te mando el mapa. (Tú) No te pierdes. → para que", k: ["Te mando el mapa para que no te pierdas."], e: S2, h: H2 },
          { p: "Hablemos con los papás. Cierran la calle. → antes de que", k: ["Hablemos con los papás antes de que cierren la calle."], e: S2, h: H2 },
          { p: "Revisa el pico y placa. (Tú) Sacas el carro. → antes de", k: ["Revisa el pico y placa antes de sacar el carro."], e: S1, h: H2 },
          { p: "Pintamos las cebras. Los carros paran. → para que", k: ["Pintamos las cebras para que los carros paren."], e: S2, h: H2 }
        ]
      }
    ],
    reto: {
      consigna: t("Escríbele una carta al periódico de tu ciudad: un problema de tránsito, tu propuesta y para qué serviría.", "Write a letter to your city's newspaper: a traffic problem, your proposal and what it would be for.", "Escreva uma carta ao jornal da sua cidade: um problema de trânsito, sua proposta e para que serviria."),
      ruta: ["Señores del periódico: En mi ciudad, cada vez que…", "Propongo… para que…", "Así la gente podrá… para…", "Es verdad que…; sin embargo,…", "Antes de que…, la alcaldía debería…"],
      lista: [
        t("Cuenta un problema con un ejemplo concreto.", "It describes a problem with a concrete example.", "Conta um problema com um exemplo concreto."),
        t("Usa dos veces para que + subjuntivo.", "It uses para que + subjunctive twice.", "Usa duas vezes para que + subjuntivo."),
        t("Usa una vez antes de que + subjuntivo.", "It uses antes de que + subjunctive once.", "Usa uma vez antes de que + subjuntivo."),
        t("Responde a una objeción y termina con tu opinión.", "It answers an objection and ends with your opinion.", "Responde a uma objeção e termina com a sua opinião.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
