/* Práctica autónoma · B1 · Cambio de vida (adultos · clase de prueba · S21 explicar una decisión, opinar y responder a una objeción) · estilo libro (dic. 2026)
   Contexto nuevo: Camilo, contador, quiere ser carpintero. Clasifica (razón / ejemplo / objeción), completa (su historia), mezcla (foto / sí o no / chat / elegir / armar), transforma (de la opinión a su negación) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { duda: U("1758876019211-e713dc156eb0"), clase: U("1758270704349-1ad411aa1281"), taller: U("1779031242515-205111711b23") };
  var A = {
    duda: t("Una persona con gafas piensa, con la mano en la barbilla", "A person with glasses thinks, hand on chin", "Uma pessoa de óculos pensa, com a mão no queixo"),
    clase: t("Varios estudiantes escuchan en un salón grande", "Several students listen in a large lecture hall", "Vários estudantes escutam numa sala grande"),
    taller: t("Un carpintero trabaja una tabla de madera", "A carpenter works on a wooden board", "Um carpinteiro trabalha uma tábua de madeira")
  };
  var RAZ = t("Explica por qué: es una razón.", "It explains why: it is a reason.", "Explica por quê: é uma razão.");
  var EJE = t("Cuenta un caso concreto: es un ejemplo.", "It gives a specific case: it is an example.", "Conta um caso concreto: é um exemplo.");
  var OBJ = t("Pone un problema al plan: es una objeción.", "It raises a problem with the plan: it is an objection.", "Põe um problema no plano: é uma objeção.");
  var NEG = t("Si niegas la opinión, el segundo verbo va en subjuntivo.", "When you negate the opinion, the second verb goes in the subjunctive.", "Se você nega a opinião, o segundo verbo vai no subjuntivo.");

  (window.PRACTICA = window.PRACTICA || {})["b1-cambio-de-vida"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás aconsejar a alguien que quiere cambiar de carrera: decir qué te parece, dar razones y un ejemplo, y responder a su miedo.", "By the end, you'll be able to advise someone who wants to change careers: say what you think, give reasons and an example, and respond to their fear.", "Ao terminar, você conseguirá aconselhar alguém que quer mudar de carreira: dizer o que acha, dar razões e um exemplo, e responder ao medo dessa pessoa."),
    repaso: [
      t("la carrera", "the career; the degree", "a carreira; o curso superior"),
      t("el carpintero", "the carpenter", "o carpinteiro"),
      t("los ahorros", "the savings", "as economias"),
      t("empezar de cero", "to start from scratch", "começar do zero"),
      t("dar el paso", "to take the step", "dar o passo")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("Camilo es contador y quiere ser carpintero. ¿Qué es cada frase? Ponla en su grupo.", "Camilo is an accountant and wants to be a carpenter. What is each sentence? Put it in its group.", "O Camilo é contador e quer ser carpinteiro. O que é cada frase? Ponha no seu grupo."),
        grupos: [t("razón", "reason", "razão"), t("ejemplo", "example", "exemplo"), t("objeción", "objection", "objeção")],
        items: [
          { p: "Quiero cambiar porque los números me aburren.", k: 0, e: RAZ },
          { p: "Sí, pero vas a ganar menos.", k: 2, e: OBJ },
          { p: "Mi tía, por ejemplo, abrió su panadería a los cincuenta.", k: 1, e: EJE },
          { p: "No es tan fácil: hay que comprar herramientas.", k: 2, e: OBJ },
          { p: "Lo hago porque necesito trabajar con las manos.", k: 0, e: RAZ },
          { p: "El mes pasado, por ejemplo, vendí una mesa.", k: 1, e: EJE },
          { p: "Tienes razón, pero no tienes clientes todavía.", k: 2, e: OBJ },
          { p: "Como paso ocho horas sentado, me duele la espalda.", k: 0, e: RAZ },
          { p: "Un vecino mío hizo lo mismo y hoy tiene su taller.", k: 1, e: EJE }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Completa la historia de Camilo.", "Complete Camilo's story.", "Complete a história do Camilo."),
        items: [
          { p: "(hacer) De niño, Camilo siempre ___ juguetes de madera con su abuelo.", k: ["hacía"], e: t("Costumbre del pasado: hacía.", "A past habit: hacía.", "Costume do passado: hacía.") },
          { p: "(estudiar) Después ___ Contaduría cinco años.", k: ["estudió"], e: t("Tiempo cerrado, cinco años: estudió.", "A closed period, five years: estudió.", "Tempo fechado, cinco anos: estudió.") },
          { p: "En la oficina se aburría: no era feliz, ___ ganaba bien.", k: ["aunque", "pero", "y eso que"], e: t("Contraste: aunque.", "Contrast: aunque.", "Contraste: aunque.") },
          { p: "(decidir) Un día ___ hacer un curso de carpintería.", k: ["decidió"], e: t("Un hecho, un día: decidió.", "One event, one day: decidió.", "Um fato, um dia: decidió.") },
          { p: "Gracias ___ ese curso, conoció a su socio.", k: ["a"], e: m("gracias a + algo") },
          { p: "Su hermano prefiere lo seguro; él, en ___, se arriesga.", k: ["cambio"], e: t("Contrastas a dos personas: en cambio.", "You contrast two people: en cambio.", "Você contrasta duas pessoas: en cambio.") },
          { p: "¿Es buena idea renunciar ya? Depende ___ sus ahorros.", k: ["de"], e: t("Siempre «depende de».", "Always «depende de».", "Sempre «depende de».") },
          { p: "(arrepentirse) Hoy dice: «No me ___ de nada».", k: ["arrepiento"], e: m("yo → me arrepiento") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, lee y aconseja a Camilo.", "Look, read and advise Camilo.", "Olhe, leia e aconselhe o Camilo."),
        items: [
          { tipo: "foto", p: "Camilo sueña con esto: trabajar con las manos.", f: [F.clase, F.duda, F.taller], alt: [A.clase, A.duda, A.taller], k: 2, e: t("Quiere trabajar la madera.", "He wants to work with wood.", "Ele quer trabalhar a madeira.") },
          { tipo: "dialogo", l: [["Camilo", "Me da miedo empezar de cero."], ["Tú", "Te entiendo. ___ creo que puedes empezar los sábados."]], o: [m("Por eso"), m("De eso"), m("Con eso que")], k: 0, e: t("«Por eso» une su miedo con tu consejo.", "«Por eso» links his fear with your advice.", "«Por eso» liga o medo dele ao seu conselho.") },
          { tipo: "vf", f: F.duda, alt: A.duda, p: "Parece que esta persona no ha tomado una decisión.", k: 0, e: t("Sí: está pensando.", "Yes: the person is thinking.", "Sim: está pensando.") },
          { tipo: "elige", p: "A mí me parece ___ deberías probar primero.", o: [m("que"), m("de"), m("a")], k: 0, e: m("me parece que…") },
          { tipo: "ordena", p: t("Acepta su idea y pon un pero.", "Accept his idea and add a «but».", "Aceite a ideia dele e ponha um porém."), k: "Tienes razón, pero necesitas ahorros.", x: ["eres", "porque"], e: t("«Tener razón», no «ser razón».", "«Tener razón», not «ser».", "«Tener razón», não «ser».") },
          { tipo: "dialogo", l: [["Camilo", "¿Es mejor renunciar ya o esperar?"], ["Tú", "___. ¿Cuánto dinero tienes guardado?"]], o: [m("Gracias a eso"), m("Depende"), m("En cambio")], k: 1, e: t("Todavía falta un dato para responder.", "You still need a piece of information.", "Ainda falta um dado para responder.") },
          { tipo: "vf", f: F.clase, alt: A.clase, p: "Estas personas trabajan en un taller de madera.", k: 1, e: t("No: están en clase, en un salón.", "No: they are in class, in a lecture hall.", "Não: estão em aula, numa sala.") },
          { tipo: "ordena", p: t("Di la razón de su decisión.", "Give the reason for his decision.", "Diga a razão da decisão dele."), k: "Lo decidió porque se aburría mucho.", x: ["aburre", "gracias"], e: t("Lo decidió (un hecho) porque se aburría (cómo estaba).", "Lo decidió (an event) because se aburría (how he felt).", "Lo decidió (um fato) porque se aburría (como estava).") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Tú no lo ves así. Niega la opinión: empieza con «No».", "You don't see it that way. Negate the opinion: start with «No».", "Você não vê assim. Negue a opinião: comece com «No»."),
        items: [
          { p: "Me parece que es tarde para cambiar.", k: ["No me parece que sea tarde para cambiar."], e: NEG, h: m("No me parece que sea…") },
          { p: "Creo que gana poco.", k: ["No creo que gane poco."], e: NEG, h: m("No creo que…") },
          { p: "Creo que vale la pena.", k: ["No creo que valga la pena."], e: NEG, h: m("No creo que valga…") },
          { p: "Me parece que tiene muchas dudas.", k: ["No me parece que tenga muchas dudas."], e: NEG, h: m("No me parece que tenga…") },
          { p: "Creo que su familia está de acuerdo.", k: ["No creo que su familia esté de acuerdo.", "No creo que esté de acuerdo su familia."], e: NEG, h: m("No creo que su familia…") },
          { p: "Me parece que hay demasiado riesgo.", k: ["No me parece que haya demasiado riesgo."], e: NEG, h: m("No me parece que haya…") },
          { p: "Creo que puede vivir de eso.", k: ["No creo que pueda vivir de eso."], e: NEG, h: m("No creo que pueda…") },
          { p: "Me parece que necesita otro título.", k: ["No me parece que necesite otro título."], e: NEG, h: m("No me parece que necesite…") }
        ]
      }
    ],
    reto: {
      consigna: t("Camilo te escribe: «Llevo diez años de contador y quiero ser carpintero. ¿Tú qué harías?». Aconséjalo: di qué te parece, da dos razones y un ejemplo tuyo o de alguien que conoces. ¡Ups! Responde también a esto: «Mis papás dicen que estoy loco». Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Camilo writes to you: «Llevo diez años de contador y quiero ser carpintero. ¿Tú qué harías?». Advise him: say what you think, give two reasons and an example from your life or someone you know. Oops! Answer this too: «Mis papás dicen que estoy loco». Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "O Camilo escreve para você: «Llevo diez años de contador y quiero ser carpintero. ¿Tú qué harías?». Aconselhe-o: diga o que acha, dê duas razões e um exemplo seu ou de alguém que você conhece. Ops! Responda também a isto: «Mis papás dicen que estoy loco». Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["A mí me parece que… porque…", "Además…", "Por ejemplo, yo… / conozco a alguien que…", "Tus papás tienen razón en…, pero…"],
      lista: [
        t("Digo qué me parece y doy dos razones.", "I say what I think and give two reasons.", "Digo o que acho e dou duas razões."),
        t("Cuento un ejemplo real.", "I give a real example.", "Conto um exemplo real."),
        t("Respondo a lo que dicen sus papás.", "I respond to what his parents say.", "Respondo ao que os pais dele dizem."),
        t("Uso «depende de», «en cambio» o «gracias a».", "I use «depende de», «en cambio» or «gracias a».", "Uso «depende de», «en cambio» ou «gracias a».")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
