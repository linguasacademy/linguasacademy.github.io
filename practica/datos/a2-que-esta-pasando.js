/* Práctica autónoma · A2 · ¿Qué está pasando? (adultos · estar + gerundio) · estilo libro (dic. 2026)
   Mezcla de fotos del parque, crucigrama de gerundios, completa (ahora, siempre o mañana) y una videollamada entera (dialogo).
   No termina en «transforma», como las demás de A2: el último ejercicio es una conversación seguida y prepara el audio del reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { periodico: U("1686496008309-e66ef8cdca23"), guitarra: U("1782111624020-944d4ed925f1"), palomas: U("1758363815504-7128cd6fa838"), balon: U("1502086223501-7ea6ecd79368"), perros: U("1782218950117-e47d3b455938") };
  var A = {
    periodico: t("Un hombre con un periódico en una silla amarilla", "A man with a newspaper on a yellow chair", "Um homem com um jornal numa cadeira amarela"),
    guitarra: t("Un muchacho con una guitarra en un parque", "A young man with a guitar in a park", "Um rapaz com um violão num parque"),
    palomas: t("Un señor junto a un lago, con muchas palomas", "A man by a lake, with many pigeons", "Um senhor junto a um lago, com muitas pombas"),
    balon: t("Cuatro niños con un balón entre los árboles", "Four children with a ball among the trees", "Quatro crianças com uma bola entre as árvores"),
    perros: t("Un grupo de personas con perros en un camino", "A group of people with dogs on a path", "Um grupo de pessoas com cachorros num caminho")
  };

  (window.PRACTICA = window.PRACTICA || {})["a2-que-esta-pasando"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás contar por teléfono lo que está pasando: está tocando, están jugando, me estoy riendo.", "By the end, you'll be able to tell someone over the phone what is happening: está tocando, están jugando, me estoy riendo.", "Ao terminar, você conseguirá contar por telefone o que está acontecendo: está tocando, están jugando, me estoy riendo."),
    repaso: [
      t("¿Qué está pasando?", "What is happening?", "O que está acontecendo?"),
      t("Los niños están jugando.", "The children are playing.", "As crianças estão brincando."),
      t("Estoy leyendo.", "I am reading.", "Estou lendo."),
      t("No está lloviendo.", "It is not raining.", "Não está chovendo."),
      t("Sigue bailando.", "He or she is still dancing.", "Continua dançando.")
    ],
    ejercicios: [
      {
        tipo: "mezcla",
        consigna: t("Una tarde en el parque. Mira, toca y arma.", "An afternoon in the park. Look, tap and build.", "Uma tarde no parque. Olhe, toque e monte."),
        items: [
          { tipo: "foto", p: "Está leyendo el periódico.", f: [F.guitarra, F.periodico, F.palomas], alt: [A.guitarra, A.periodico, A.palomas], k: 1, e: t("leer → leyendo", "leer (to read) → leyendo", "leer (ler) → leyendo") },
          { tipo: "vf", f: F.balon, alt: A.balon, p: "Los niños están durmiendo.", k: 1, e: t("No: están jugando y saltando.", "No: they are playing and jumping.", "Não: estão brincando e pulando.") },
          { tipo: "ordena", p: t("Dices qué hace el muchacho en este momento, con la guitarra.", "You say what the young man is doing right now, with the guitar.", "Você diz o que o rapaz está fazendo agora, com o violão."), k: "El muchacho está tocando la guitarra.", x: ["es", "tocar"], e: t("está + tocando: pasa ahora", "está + tocando: it is happening now", "está + tocando: acontece agora") },
          { tipo: "vf", f: F.perros, alt: A.perros, p: "Unas personas están caminando con sus perros.", k: 0, e: t("Sí: van por un camino del parque.", "Yes: they are on a path in the park.", "Sim: vão por um caminho do parque.") },
          { tipo: "foto", p: "Hay muchas palomas y un señor está al lado del lago.", f: [F.palomas, F.perros, F.balon], alt: [A.palomas, A.perros, A.balon], k: 0, e: t("hay: qué existe · está: dónde", "hay: what there is · está: where", "hay: o que há · está: onde") },
          { tipo: "vf", f: F.periodico, alt: A.periodico, p: "La silla del hombre es amarilla.", k: 0, e: t("color → es", "colour → es", "cor → es") },
          { tipo: "ordena", p: t("Dices que los niños se divierten con un balón ahora.", "You say that the children are having fun with a ball now.", "Você diz que as crianças se divertem com uma bola agora."), k: "Los niños están jugando con un balón.", x: ["son", "juegan"], e: t("ellos → están + jugando", "they → están + jugando", "eles → están + jugando") },
          { tipo: "vf", f: F.guitarra, alt: A.guitarra, p: "En la foto está lloviendo.", k: 1, e: t("No: hace sol.", "No: it is sunny.", "Não: faz sol.") }
        ]
      },
      {
        tipo: "crucigrama",
        consigna: t("¿Qué está haciendo cada persona?", "What is each person doing?", "O que cada pessoa está fazendo?"),
        items: [
          { k: "leyendo", c: "Tiene un libro abierto: está…" },
          { k: "durmiendo", c: "Tiene los ojos cerrados en la cama: está…" },
          { k: "cocinando", c: "Está en la cocina, con el arroz y el pollo: está…" },
          { k: "comiendo", c: "Está en la mesa, con un plato de sopa: está…" },
          { k: "corriendo", c: "Va muy rápido por el parque: está…" },
          { k: "pidiendo", c: "«Un jugo de mora, por favor»: está…" },
          { k: "hablando", c: "Tiene el celular en la oreja: está…" },
          { k: "esperando", c: "El bus no llega: está…" }
        ]
      },
      {
        tipo: "completa",
        consigna: t("¿Pasa ahora, siempre o mañana? Escribe el verbo. Si pasa ahora, usa «estar» + -ando / -iendo.", "Is it now, always or tomorrow? Write the verb. If it is happening now, use «estar» + -ando / -iendo.", "É agora, sempre ou amanhã? Escreva o verbo. Se está acontecendo agora, use «estar» + -ando / -iendo."),
        items: [
          { p: "(llover) No salgas ahora: ___ mucho.", k: ["está lloviendo"], e: t("ahora → está lloviendo", "now → está lloviendo", "agora → está lloviendo") },
          { p: "(correr) Mi vecina ___ en el parque todos los domingos.", k: ["corre"], e: t("todos los domingos → corre", "every Sunday → corre", "todos os domingos → corre") },
          { p: "(viajar) Mañana yo ___ a Cartagena.", k: ["viajo", "voy a viajar"], e: t("mañana → viajo o voy a viajar", "tomorrow → viajo or voy a viajar", "amanhã → viajo ou voy a viajar") },
          { p: "(ser) El concierto ___ en el parque.", k: ["es"], e: t("un concierto, una fiesta: es", "a concert, a party: es", "um show, uma festa: es") },
          { p: "(dormir) Habla más bajo: los niños ___.", k: ["están durmiendo"], e: t("ahora → están durmiendo", "now → están durmiendo", "agora → están durmiendo") },
          { p: "(estar) Mis primos ___ cerca del lago.", k: ["están"], e: t("lugar → están", "place → están", "lugar → están") },
          { p: "(comer) Ahora nosotros ___ un helado. ¿Quieres uno?", k: ["estamos comiendo"], e: t("ahora → estamos comiendo", "now → estamos comiendo", "agora → estamos comiendo") },
          { p: "(leer) Por la noche yo siempre ___ un rato.", k: ["leo"], e: t("siempre → leo", "always → leo", "sempre → leo") }
        ]
      },
      {
        tipo: "dialogo",
        consigna: t("Tu abuela te llama. Sigue la llamada hasta el final.", "Your grandmother calls you. Keep the call going to the end.", "Sua avó liga para você. Siga a ligação até o fim."),
        items: [
          { l: [["Abuela", "¿Aló? ¿Dónde estás?"], ["Tú", "Hola, abuela. ___ en el parque."]], o: [m("Soy"), m("Estoy"), m("Hay")], k: 1, e: t("lugar → estoy", "place → estoy", "lugar → estoy") },
          { l: [["Abuela", "¿Y esa música?"], ["Tú", "Un muchacho ___ la guitarra."]], o: [m("está tocando"), m("está tocado"), m("es tocando")], k: 0, e: t("ahora → está + tocando", "now → está + tocando", "agora → está + tocando") },
          { l: [["Abuela", "¿Hay mucha gente?"], ["Tú", "Sí, ___ familias y muchos niños."]], o: [m("están"), m("son"), m("hay")], k: 2, e: t("qué existe → hay", "what there is → hay", "o que existe → hay") },
          { l: [["Abuela", "¿Y qué están haciendo los niños?"], ["Tú", "Están ___ con un balón."]], o: [m("juegan"), m("jugando"), m("jugar")], k: 1, e: t("están + jugando", "están + jugando", "están + jugando") },
          { l: [["Abuela", "¿Tu hermano está ahí?"], ["Tú", "Sí, pero está ___ en el pasto."]], o: [m("durmiendo"), m("dormiendo"), m("dormido y")], k: 0, e: t("dormir → durmiendo", "dormir → durmiendo", "dormir → durmiendo") },
          { l: [["Abuela", "¡Ay, ese muchacho! ¿Siempre duerme tanto?"], ["Tú", "Sí, ___ mucho todos los fines de semana."]], o: [m("está durmiendo"), m("dormía"), m("duerme")], k: 2, e: t("todos los fines de semana → duerme", "every weekend → duerme", "todos os fins de semana → duerme") },
          { l: [["Abuela", "¿Y por qué te ríes?"], ["Tú", "Porque una paloma se está ___ su pan."]], o: [m("comiendo"), m("comendo"), m("comido")], k: 0, e: t("comer → comiendo", "comer → comiendo", "comer → comiendo") },
          { l: [["Abuela", "¡Pobre! ¿Vienes a almorzar mañana?"], ["Tú", "¡Claro! Mañana ___ temprano."]], o: [m("estoy llegando"), m("llego"), m("llegué")], k: 1, e: t("mañana → llego", "tomorrow → llego", "amanhã → llego") }
        ]
      }
    ],
    reto: {
      consigna: t("Mira por tu ventana, o un video de tu familia sin sonido. Cuéntale a alguien que no está ahí qué está pasando. Mientras hablas, algo cambia: cuéntalo también. Escribe tus ideas y después dilo sin leer.", "Look out of your window, or watch a family video with no sound. Tell someone who is not there what is happening. While you talk, something changes: tell that too. Write your ideas, then say it without reading.", "Olhe pela janela, ou veja um vídeo da sua família sem som. Conte para alguém que não está lá o que está acontecendo. Enquanto você fala, algo muda: conte também. Escreva as suas ideias e depois diga sem ler."),
      ruta: ["Estoy en…", "Hay…", "Una persona está…", "¡Uy, espera! Ahora…"],
      lista: [
        t("Cuentas qué está pasando: está… -ando / -iendo.", "You say what is happening: está… -ando / -iendo.", "Você conta o que está acontecendo: está… -ando / -iendo."),
        t("Dices dónde estás y qué hay.", "You say where you are and what there is.", "Você diz onde está e o que há."),
        t("Describes a una persona: cómo es y qué está haciendo.", "You describe one person: what they are like and what they are doing.", "Você descreve uma pessoa: como é e o que está fazendo."),
        t("Cuentas algo que cambia.", "You tell something that changes.", "Você conta algo que muda.")
      ],
      min: 5, max: 7, unidad: "frases"
    }
  };
})();
