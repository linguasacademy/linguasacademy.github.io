/* Práctica autónoma · A2 · Antes había fábricas (adultos, apoyo en inglés y portugués)
   Describir cómo era un lugar antes y cómo es ahora: imperfecto (había, era, estaba, tenía, iba, vivía)
   frente al presente, con Barcelona antes y después de 1992. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-antes-habia-fabricas"] = {
    tematica: "ciudad",
    objetivo: t("Contar cómo era un lugar antes y cómo es ahora", "Say what a place was like before and what it is like now", "Contar como era um lugar antes e como é agora"),
    repaso: [
      t("Antes había fábricas. Ahora hay playas.", "Before there were factories. Now there are beaches.", "Antes havia fábricas. Agora há praias."),
      t("La Barceloneta era un barrio de pescadores.", "The Barceloneta was a fishermen’s neighbourhood.", "A Barceloneta era um bairro de pescadores."),
      t("Había chiringuitos con las mesas en la arena.", "There were beach bars with the tables on the sand.", "Havia quiosques de praia com as mesas na areia."),
      t("Junto al mar había vías del tren.", "Next to the sea there were railway tracks.", "Junto ao mar havia trilhos do trem."),
      t("Ahora hay un paseo marítimo y muchos vecinos están contentos.", "Now there is a seafront promenade and many residents are happy.", "Agora há um calçadão e muitos moradores estão contentes."),
      t("la fábrica · el puerto · la arena · los vecinos", "factory · port · sand · neighbours", "fábrica · porto · areia · vizinhos")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con lo que significa.", "Match each word with its meaning.", "Ligue cada palavra ao seu significado."),
        pares: [
          ["la fábrica", t("lugar donde se hacen cosas", "factory", "fábrica")],
          ["el puerto", t("donde llegan los barcos", "port", "porto")],
          ["la arena", t("el piso de la playa", "sand", "areia")],
          ["el chiringuito", t("restaurante pequeño en la playa", "beach bar", "quiosque de praia")],
          ["los vecinos", t("las personas del barrio", "neighbours, residents", "vizinhos, moradores")],
          ["el paseo marítimo", t("camino junto al mar", "seafront promenade", "calçadão")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la forma que va.", "Tap the form that fits.", "Toque a forma certa."),
        items: [
          { p: "En 1985 ___ fábricas junto al mar.", g: g("In 1985 there were factories by the sea.", "Em 1985 havia fábricas junto ao mar."), o: ["había", "habían"], k: 0,
            e: t("Había no cambia en plural.", "Había never changes in the plural.", "Había não muda no plural."), h: t("una o muchas: igual", "one or many: the same", "um ou muitos: igual") },
          { p: "Hoy ___ hoteles en la playa.", g: g("Today there are hotels on the beach.", "Hoje há hotéis na praia."), o: ["hay", "había"], k: 0,
            e: t("Hoy → presente: hay.", "Today → present: hay.", "Hoje → presente: hay."), h: t("mira «hoy»", "look at «hoy»", "olhe «hoy»") },
          { p: "El barrio ___ muy tranquilo.", g: g("The neighbourhood was very quiet.", "O bairro era muito tranquilo."), o: ["era", "fue"], k: 0,
            e: t("Describir el pasado → era.", "Describing the past → era.", "Descrever o passado → era."), h: t("una descripción", "a description", "uma descrição") },
          { p: "Los vecinos ___ pescado los domingos.", g: g("The neighbours used to eat fish on Sundays.", "Os vizinhos comiam peixe aos domingos."), o: ["comían", "comió"], k: 0,
            e: t("Una costumbre, ellos → comían.", "A habit, they → comían.", "Um costume, eles → comían."), h: t("cada domingo", "every Sunday", "todo domingo") },
          { p: "Cuando ___ niño, iba a la playa en bus.", g: g("When I was a child, I went to the beach by bus.", "Quando eu era criança, ia à praia de ônibus."), o: ["era", "fui"], k: 0,
            e: t("Una etapa de la vida → era.", "A stage of life → era.", "Uma fase da vida → era."), h: t("de niño", "as a child", "quando criança") },
          { p: "Antes nosotros ___ al cine los sábados.", g: g("We used to go to the cinema on Saturdays.", "Antes nós íamos ao cinema aos sábados."), o: ["íbamos", "fuimos"], k: 0,
            e: t("Costumbre → íbamos.", "Habit → íbamos.", "Costume → íbamos."), h: t("los sábados", "on Saturdays", "aos sábados") },
          { p: "La ciudad ___ de espaldas al mar.", g: g("The city had its back to the sea.", "A cidade estava de costas para o mar."), o: ["estaba", "era"], k: 0,
            e: t("estar de espaldas → estaba.", "estar de espaldas → estaba.", "estar de espaldas → estaba."), h: t("verbo estar", "verb estar", "verbo estar") },
          { p: "Mi abuelo ___ en una fábrica.", g: g("My grandfather worked in a factory.", "Meu avô trabalhava numa fábrica."), o: ["trabajaba", "trabajaban"], k: 0,
            e: t("Él → -aba.", "He → -aba.", "Ele → -aba."), h: t("una persona", "one person", "uma pessoa") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra que falta.", "Write the missing word.", "Escreva a palavra que falta."),
        items: [
          { p: "Antes ___ chiringuitos en la arena.", g: g("Before there were beach bars on the sand.", "Antes havia quiosques na areia."), k: ["había", "habia"],
            e: t("hay → había.", "hay → había.", "hay → había."), h: t("hay en pasado", "hay in the past", "hay no passado") },
          { p: "La Barceloneta ___ un barrio de pescadores.", g: g("The Barceloneta was a fishermen’s neighbourhood.", "A Barceloneta era um bairro de pescadores."), k: ["era"],
            e: t("ser → era.", "ser → era.", "ser → era."), h: t("ser, irregular", "ser, irregular", "ser, irregular") },
          { p: "Mi familia ___ cerca del puerto.", g: g("My family lived near the port.", "Minha família morava perto do porto."), k: ["vivía", "vivia"],
            e: t("vivir → vivía.", "vivir → vivía.", "vivir → vivía."), h: t("-ía", "-ía", "-ía") },
          { p: "Yo ___ al trabajo en bus.", g: g("I used to go to work by bus.", "Eu ia ao trabalho de ônibus."), k: ["iba"],
            e: t("ir → iba.", "ir → iba.", "ir → iba."), h: t("ir, irregular", "ir, irregular", "ir, irregular") },
          { p: "El barrio ___ muchas fábricas.", g: g("The neighbourhood had many factories.", "O bairro tinha muitas fábricas."), k: ["tenía", "tenia"],
            e: t("tener → tenía.", "tener → tenía.", "tener → tenía."), h: t("-ía", "-ía", "-ía") },
          { p: "Antes el barrio era ___ tranquilo.", g: g("Before the neighbourhood was very quiet.", "Antes o bairro era muito tranquilo."), k: ["muy"],
            e: t("muy + adjetivo.", "muy + adjective.", "muy + adjetivo."), h: t("no «mucho»", "not «mucho»", "não «mucho»") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "Antes había fábricas junto al mar.", g: g("Before there were factories by the sea.", "Antes havia fábricas junto ao mar."),
            e: t("Antes + había + fábricas…", "Antes + había + fábricas…", "Antes + había + fábricas…"), h: t("Empieza con Antes.", "Start with Antes.", "Comece com Antes.") },
          { k: "Ahora hay un paseo marítimo.", g: g("Now there is a seafront promenade.", "Agora há um calçadão."),
            e: t("Ahora + hay…", "Ahora + hay…", "Ahora + hay…"), h: t("Empieza con Ahora.", "Start with Ahora.", "Comece com Ahora.") },
          { k: "Cuando era niño vivía cerca del puerto.", g: g("When I was a child I lived near the port.", "Quando eu era criança morava perto do porto."),
            e: t("Cuando era niño + vivía…", "Cuando era niño + vivía…", "Cuando era niño + vivía…"), h: t("Empieza con Cuando.", "Start with Cuando.", "Comece com Cuando.") },
          { k: "Los vecinos iban a los chiringuitos.", g: g("The neighbours used to go to the beach bars.", "Os vizinhos iam aos quiosques."),
            e: t("Los vecinos + iban…", "Los vecinos + iban…", "Los vecinos + iban…"), h: t("Empieza con Los.", "Start with Los.", "Comece com Los.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe cómo era antes.", "Write what it was like before.", "Escreva como era antes."),
        items: [
          { p: "Ahora hay hoteles. (fábricas) → Antes…", k: ["Antes había fábricas."],
            e: t("hay → había.", "hay → había.", "hay → había."), h: t("Antes había…", "Antes había…", "Antes había…") },
          { p: "Ahora la playa está limpia. (sucia) → Antes…", k: ["Antes la playa estaba sucia."],
            e: t("está → estaba.", "está → estaba.", "está → estaba."), h: t("Antes la playa estaba…", "Antes la playa estaba…", "Antes la playa estaba…") },
          { p: "Ahora voy en bici. (en bus) → Antes…", k: ["Antes iba en bus."],
            e: t("voy → iba; en bus.", "voy → iba; en bus.", "voy → iba; en bus."), h: t("Antes iba…", "Antes iba…", "Antes iba…") },
          { p: "Ahora el barrio es turístico. (tranquilo) → Antes…", k: ["Antes el barrio era tranquilo."],
            e: t("es → era.", "es → era.", "es → era."), h: t("Antes el barrio era…", "Antes el barrio era…", "Antes el barrio era…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe cómo era tu ciudad o tu barrio antes y cómo es ahora.", "Write what your city or neighbourhood was like before and what it is like now.", "Escreva como era a sua cidade ou o seu bairro antes e como é agora."),
      ruta: ["Cuando era niño, mi ciudad…", "Antes había…", "La gente iba…", "Ahora hay…", "Me gusta más… porque…"],
      lista: [
        t("Usa había una vez.", "It uses había once.", "Usa había uma vez."),
        t("Usa otro verbo en imperfecto (era, estaba, tenía, iba…).", "It uses another verb in the imperfect (era, estaba, tenía, iba…).", "Usa outro verbo no imperfeito (era, estaba, tenía, iba…)."),
        t("Dice cómo es ahora, en presente.", "It says what it is like now, in the present.", "Diz como é agora, no presente."),
        t("Tiene pero o porque.", "It has pero or porque.", "Tem pero ou porque.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
