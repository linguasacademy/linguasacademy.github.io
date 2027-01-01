/* Práctica autónoma · A1 · En el hostal (adultos · G1 + G2 ser y estar) · estilo libro (dic. 2026)
   Sopa de palabras del hostal, clasifica (soy / estoy), mezcla de foto / sí o no / chat / armar, transforma (yo → él, ella, ellos) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { calle: U("1778782781994-a205e680a30b"), camas: U("1709805619372-40de3f158e83"), mesa: U("1790693208997-884d6a2ed715") };
  var A = {
    calle: t("Dos viajeras hablan en la calle con sus maletas", "Two travellers talk in the street with their bags", "Duas viajantes conversam na rua com as malas"),
    camas: t("Una habitación de hostal con camarotes", "A hostel room with bunk beds", "Um quarto de hostel com beliches"),
    mesa: t("Dos viajeros sentados en una mesa frente a las montañas", "Two travellers sitting at a table facing the mountains", "Dois viajantes sentados numa mesa de frente para as montanhas")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-en-el-hostal"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "presentaciones",
    objetivo: t("Al terminar, podrás presentarte y presentar a otra persona: quién es y de dónde es con «ser», dónde está y cómo está hoy con «estar».", "By the end, you'll be able to introduce yourself and someone else: who they are and where they are from with «ser», where they are and how they are today with «estar».", "Ao terminar, você conseguirá se apresentar e apresentar outra pessoa: quem é e de onde é com «ser», onde está e como está hoje com «estar»."),
    repaso: [
      t("ser: soy, eres, es, somos, son", "ser: I am, you are, he/she is, we are, they are", "ser: eu sou, você é, ele é, nós somos, eles são"),
      t("estar: estoy, estás, está, estamos, están", "estar: I am, you are, he/she is, we are, they are", "estar: eu estou, você está, ele está, nós estamos, eles estão"),
      t("Soy de Colombia. Soy enfermera.", "I am from Colombia. I am a nurse.", "Sou da Colômbia. Sou enfermeira."),
      t("Estoy en la recepción. Estoy cansado.", "I am at reception. I am tired.", "Estou na recepção. Estou cansado."),
      t("¿De dónde eres? · ¿Cómo estás?", "Where are you from? · How are you?", "De onde você é? · Como você está?")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del hostal.", "Find the hostel words.", "Encontre as palavras do hostel."),
        items: [
          { k: "hostal", g: t("hotel barato", "a hostel", "o hostel") },
          { k: "mochila", g: t("bolso de viaje", "the backpack", "a mochila") },
          { k: "viajero", g: t("persona que viaja", "the traveller", "o viajante") },
          { k: "cansado", g: t("quiere dormir", "tired", "cansado") },
          { k: "barato", g: t("cuesta poco", "cheap", "barato") },
          { k: "estamos", g: t("estar · nosotros", "estar · we", "estar · nós") },
          { k: "somos", g: t("ser · nosotros", "ser · we", "ser · nós") },
          { k: "estoy", g: t("estar · yo", "estar · I", "estar · eu") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿«Soy» o «estoy»? Pon cada final en su grupo.", "«Soy» or «estoy»? Put each ending in its group.", "«Soy» ou «estoy»? Coloque cada final no seu grupo."),
        grupos: [m("Soy…"), m("Estoy…")],
        items: [
          { p: "de Brasil", k: 0, e: t("País: ser.", "Country: ser.", "País: ser.") },
          { p: "cansado", k: 1, e: t("Cómo estás hoy: estar.", "How you are today: estar.", "Como você está hoje: estar.") },
          { p: "enfermera", k: 0, e: t("Profesión: ser.", "Job: ser.", "Profissão: ser.") },
          { p: "en la recepción", k: 1, e: t("Lugar: estar.", "Place: estar.", "Lugar: estar.") },
          { p: "de vacaciones", k: 1, e: t("«Estar de vacaciones».", "«Estar de vacaciones».", "«Estar de vacaciones».") },
          { p: "Ana", k: 0, e: t("Nombre: ser.", "Name: ser.", "Nome: ser.") },
          { p: "simpático", k: 0, e: t("Cómo eres siempre: ser.", "What you are like: ser.", "Como você é sempre: ser.") },
          { p: "contenta", k: 1, e: t("Cómo estás hoy: estar.", "How you are today: estar.", "Como você está hoje: estar.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.camas, alt: A.camas, p: "Las camas están en una habitación.", k: 0, e: t("Sí: es una habitación de hostal.", "Yes: it is a hostel room.", "Sim: é um quarto de hostel.") },
          { tipo: "dialogo", l: [["Leo", "¿De dónde eres?"], ["Ana", "___ de Colombia."]], o: [m("Estoy"), m("Eres"), m("Soy")], k: 2, e: t("País, con «yo»: soy.", "Country, with «yo»: soy.", "País, com «yo»: soy.") },
          { tipo: "foto", p: "Dos viajeros están en una mesa, frente a las montañas.", f: [F.calle, F.mesa, F.camas], alt: [A.calle, A.mesa, A.camas], k: 1, e: t("Están sentados afuera.", "They are sitting outside.", "Estão sentados do lado de fora.") },
          { tipo: "ordena", p: t("Di que hoy estás muy cansado.", "Say that you are very tired today.", "Diga que hoje você está muito cansado."), k: ["Hoy estoy muy cansado.", "Estoy muy cansado hoy."], x: ["soy", "es"], e: t("Cómo estás hoy: estoy.", "How you are today: estoy.", "Como você está hoje: estoy.") },
          { tipo: "vf", f: F.calle, alt: A.calle, p: "Las viajeras están en una playa.", k: 1, e: t("No: están en la calle.", "No: they are in the street.", "Não: estão na rua.") },
          { tipo: "dialogo", l: [["Greta", "¿Dónde está el baño?"], ["Leo", "___ al lado de tu habitación."]], o: [m("Está"), m("Es"), m("Estoy")], k: 0, e: t("Lugar: está.", "Place: está.", "Lugar: está.") },
          { tipo: "ordena", p: t("Pregunta a un viajero de dónde es.", "Ask a traveller where they are from.", "Pergunte a um viajante de onde ele é."), k: "¿De dónde eres?", x: ["estás", "en"], e: t("País, con «tú»: eres.", "Country, with «tú»: eres.", "País, com «tú»: eres.") },
          { tipo: "dialogo", l: [["Ana", "¿Ustedes son estudiantes?"], ["Mia", "Sí, ___ estudiantes."]], o: [m("estamos"), m("somos"), m("son")], k: 1, e: t("Profesión, con «nosotros»: somos.", "Job, with «nosotros»: somos.", "Profissão, com «nosotros»: somos.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe el verbo en su forma.", "Verb gym. Write the verb in its form.", "Academia de verbos. Escreva o verbo na sua forma."),
        items: [
          { p: "(ser) Yo ___ de Cali.", k: ["soy"], e: m("yo → soy") },
          { p: "(estar) Yo ___ en el hostal.", k: ["estoy"], e: m("yo → estoy") },
          { p: "(ser) Leo ___ viajero.", k: ["es"], e: m("él → es") },
          { p: "(estar) Ana ___ cansada.", k: ["está"], e: m("ella → está") },
          { p: "(ser) Nosotros ___ estudiantes.", k: ["somos"], e: m("nosotros → somos") },
          { p: "(estar) Nosotros ___ de vacaciones.", k: ["estamos"], e: m("nosotros → estamos") },
          { p: "(ser) Tú ___ de Brasil.", k: ["eres"], e: m("tú → eres") },
          { p: "(estar) Mia y Tom ___ en la recepción.", k: ["están"], e: m("ellos → están") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Presenta a la persona. Cambia «yo» por el nombre.", "Introduce the person. Change «yo» to the name.", "Apresente a pessoa. Troque «yo» pelo nome."),
        items: [
          { p: "Leo: «Soy de Brasil».", k: V("Leo es de Brasil."), e: t("soy → es", "soy → es", "soy → es"), h: t("Leo e…", "Leo e…", "Leo e…") },
          { p: "Ana: «Estoy contenta».", k: V("Ana está contenta."), e: t("estoy → está", "estoy → está", "estoy → está"), h: t("Ana est…", "Ana est…", "Ana est…") },
          { p: "Mia y Tom: «Somos estudiantes».", k: V("Mia y Tom son estudiantes."), e: t("somos → son", "somos → son", "somos → son"), h: t("Mia y Tom s…", "Mia y Tom s…", "Mia y Tom s…") },
          { p: "Greta: «Soy profesora».", k: V("Greta es profesora."), e: t("soy → es", "soy → es", "soy → es"), h: t("Greta e…", "Greta e…", "Greta e…") },
          { p: "Leo: «Estoy en la recepción».", k: V("Leo está en la recepción."), e: t("estoy → está", "estoy → está", "estoy → está"), h: t("Leo est…", "Leo est…", "Leo est…") },
          { p: "Mia y Tom: «Estamos de vacaciones».", k: V("Mia y Tom están de vacaciones."), e: t("estamos → están", "estamos → están", "estamos → están"), h: t("Mia y Tom est…", "Mia y Tom est…", "Mia y Tom est…") },
          { p: "Ana: «Soy de Cali».", k: V("Ana es de Cali."), e: t("soy → es", "soy → es", "soy → es"), h: t("Ana e…", "Ana e…", "Ana e…") },
          { p: "Greta: «Estoy cansada».", k: V("Greta está cansada."), e: t("estoy → está", "estoy → está", "estoy → está"), h: t("Greta est…", "Greta est…", "Greta est…") }
        ]
      }
    ],
    reto: {
      consigna: t("Llegas a un hostal y te presentas a otro viajero: quién eres, de dónde eres y cómo estás hoy. Pero tu mochila no está en tu habitación: di también dónde está. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You arrive at a hostel and introduce yourself to another traveller: who you are, where you are from and how you are today. But your backpack is not in your room: also say where it is. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você chega a um hostel e se apresenta a outro viajante: quem você é, de onde é e como está hoje. Mas a sua mochila não está no quarto: diga também onde ela está. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, soy… Soy de…", "Hoy estoy…", "Mi mochila no está en la habitación: está en…"],
      lista: [
        t("Quién eres y de dónde eres: «soy».", "Who you are and where you are from: «soy».", "Quem você é e de onde é: «soy»."),
        t("Cómo estás hoy: «estoy».", "How you are today: «estoy».", "Como você está hoje: «estoy»."),
        t("Dónde está tu mochila: «está en…».", "Where your backpack is: «está en…».", "Onde está a sua mochila: «está en…».")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
