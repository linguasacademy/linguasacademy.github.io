/* Práctica autónoma · A2 · El día del trasteo (adultos · G13 pretérito indefinido) · estilo libro (dic. 2026)
   Crucigrama de verbos en pasado, une pregunta y respuesta, mezcla de foto / sí o no / chat / armar, transforma (de hoy a ayer) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { sala: U("1714647211902-bb711d643a17"), cajas: U("1730154838368-c37b1fdebcf6"), ventana: U("1663625318264-695d2d04f11a") };
  var A = {
    sala: t("Una mujer pone una caja en una sala llena de cajas", "A woman puts down a box in a living room full of boxes", "Uma mulher coloca uma caixa numa sala cheia de caixas"),
    cajas: t("Muchas cajas y plantas en una sala", "Many boxes and plants in a living room", "Muitas caixas e plantas numa sala"),
    ventana: t("Cajas al lado de una ventana con cortina", "Boxes next to a window with a curtain", "Caixas ao lado de uma janela com cortina")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a2-el-dia-del-trasteo"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás contar en pasado qué hiciste un día: subí, comí, fui, hice, tuve.", "By the end, you'll be able to tell in the past what you did one day: subí, comí, fui, hice, tuve.", "Ao terminar, você conseguirá contar no passado o que fez num dia: subí, comí, fui, hice, tuve."),
    repaso: [
      t("El camión llegó temprano.", "The truck arrived early.", "O caminhão chegou cedo."),
      t("Subí las cajas por las escaleras.", "I carried the boxes up the stairs.", "Subi as caixas pela escada."),
      t("Mis amigos me ayudaron.", "My friends helped me.", "Meus amigos me ajudaram."),
      t("El sábado fue el trasteo.", "The move was on Saturday.", "A mudança foi no sábado."),
      t("No pudimos usar el ascensor.", "We could not use the lift.", "Não pudemos usar o elevador.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con el verbo en pasado.", "Complete the crossword with the verb in the past.", "Complete as palavras cruzadas com o verbo no passado."),
        items: [
          { k: "fuimos", c: "ir, nosotros" },
          { k: "hicieron", c: "hacer, ellos" },
          { k: "tuvo", c: "tener, ella" },
          { k: "pudimos", c: "poder, nosotros" },
          { k: "puse", c: "poner, yo" },
          { k: "estuvo", c: "estar, él" },
          { k: "subieron", c: "subir, ellos" },
          { k: "comimos", c: "comer, nosotros" }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada pregunta con su respuesta.", "Match each question with its answer.", "Ligue cada pergunta com a resposta."),
        pares: [
          ["¿Cuándo fue el trasteo?", m("Fue el sábado pasado.")],
          ["¿Quién te ayudó?", m("Me ayudaron dos amigos.")],
          ["¿Qué se rompió?", m("Se rompió un plato.")],
          ["¿Subiste las cajas?", m("Sí, subí veinte.")],
          ["¿Dónde pusiste las llaves?", m("Las puse en la mesa.")],
          ["¿Qué comieron al final?", m("Comimos empanadas.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.sala, alt: A.sala, p: "La mujer tiene una caja en las manos.", k: 0, e: t("Sí: es una caja grande.", "Yes: it is a big box.", "Sim: é uma caixa grande.") },
          { tipo: "dialogo", l: [["Ana", "¿Fuiste al apartamento nuevo?"], ["Leo", "Sí, ___ ayer con mi hermano."]], o: [m("fue"), m("fui"), m("voy")], k: 1, e: t("yo → fui", "yo → fui", "yo → fui") },
          { tipo: "foto", p: "Las cajas están al lado de una ventana.", f: [F.ventana, F.sala, F.cajas], alt: [A.ventana, A.sala, A.cajas], k: 0, e: t("Hay una ventana grande con cortina.", "There is a big window with a curtain.", "Há uma janela grande com cortina.") },
          { tipo: "ordena", p: t("Cuentas que el camión llegó temprano.", "You say that the truck arrived early.", "Você conta que o caminhão chegou cedo."), k: "El camión llegó temprano.", x: ["llega", "tarde"], e: t("llegar → llegó (ayer, él)", "llegar → llegó (yesterday, it)", "llegar → llegó (ontem, ele)") },
          { tipo: "vf", f: F.cajas, alt: A.cajas, p: "En la sala hay un camión.", k: 1, e: t("No: hay cajas y plantas.", "No: there are boxes and plants.", "Não: há caixas e plantas.") },
          { tipo: "dialogo", l: [["Sara", "¿Quién hizo el almuerzo?"], ["Iván", "Lo ___ mis papás."]], o: [m("hizo"), m("hacen"), m("hicieron")], k: 2, e: t("ellos → hicieron", "ellos → hicieron", "ellos → hicieron") },
          { tipo: "foto", p: "Hay muchas plantas sobre las cajas.", f: [F.sala, F.cajas, F.ventana], alt: [A.sala, A.cajas, A.ventana], k: 1, e: t("Las plantas están arriba de las cajas.", "The plants are on top of the boxes.", "As plantas estão em cima das caixas.") },
          { tipo: "ordena", p: t("Cuentas que no pudieron usar el ascensor.", "You say that you (all) could not use the lift.", "Você conta que vocês não puderam usar o elevador."), k: "No pudimos usar el ascensor.", x: ["podemos", "escaleras"], e: t("poder → pudimos (nosotros)", "poder → pudimos (we)", "poder → pudimos (nós)") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("De hoy a ayer. Escribe la frase en pasado.", "From today to yesterday. Write the sentence in the past.", "De hoje a ontem. Escreva a frase no passado."),
        items: [
          { p: "Hoy llevo las cajas. → Ayer…", k: V("Ayer llevé las cajas."), e: t("llevo → llevé", "llevo → llevé", "llevo → llevé"), h: t("Ayer llev…", "Ayer llev…", "Ayer llev…") },
          { p: "Hoy el camión llega tarde. → Ayer…", k: V("Ayer el camión llegó tarde."), e: t("llega → llegó", "llega → llegó", "llega → llegó"), h: t("Ayer el camión lleg…", "Ayer el camión lleg…", "Ayer el camión lleg…") },
          { p: "Hoy comemos pizza. → Ayer…", k: V("Ayer comimos pizza."), e: t("comemos → comimos", "comemos → comimos", "comemos → comimos"), h: t("Ayer com…", "Ayer com…", "Ayer com…") },
          { p: "Hoy mis amigos suben el sofá. → Ayer…", k: V("Ayer mis amigos subieron el sofá."), e: t("suben → subieron", "suben → subieron", "suben → subieron"), h: t("Ayer mis amigos sub…", "Ayer mis amigos sub…", "Ayer mis amigos sub…") },
          { p: "Hoy voy al banco. → Ayer…", k: V("Ayer fui al banco."), e: t("voy → fui", "voy → fui", "voy → fui"), h: t("Ayer f…", "Ayer f…", "Ayer f…") },
          { p: "Hoy Camila hace el almuerzo. → Ayer…", k: V("Ayer Camila hizo el almuerzo."), e: t("hace → hizo", "hace → hizo", "hace → hizo"), h: t("Ayer Camila h…", "Ayer Camila h…", "Ayer Camila h…") },
          { p: "Hoy tengo mucho trabajo. → Ayer…", k: V("Ayer tuve mucho trabajo."), e: t("tengo → tuve", "tengo → tuve", "tengo → tuve"), h: t("Ayer t…", "Ayer t…", "Ayer t…") },
          { p: "Hoy pongo la nevera aquí. → Ayer…", k: V("Ayer puse la nevera aquí."), e: t("pongo → puse", "pongo → puse", "pongo → puse"), h: t("Ayer p…", "Ayer p…", "Ayer p…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta un día de mucho trabajo: un trasteo, un viaje o una fiesta. Di qué hiciste primero, después y al final. Pero ese día tuviste un problema: cuenta también qué pasó y qué hiciste. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tell the story of a day of hard work: a move, a trip or a party. Say what you did first, next and at the end. But something went wrong that day: say what happened and what you did. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte um dia de muito trabalho: uma mudança, uma viagem ou uma festa. Diga o que você fez primeiro, depois e no final. Mas nesse dia algo deu errado: conte também o que aconteceu e o que você fez. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["El sábado pasado…", "Primero…", "Después…", "Pero… y entonces…", "Al final…"],
      lista: [
        t("Dices cuándo fue: ayer, el sábado, hace un mes.", "You say when it was: ayer, el sábado, hace un mes.", "Você diz quando foi: ayer, el sábado, hace un mes."),
        t("Usas verbos en pasado: subí, comimos, fui, hice.", "You use verbs in the past: subí, comimos, fui, hice.", "Você usa verbos no passado: subí, comimos, fui, hice."),
        t("Ordenas con primero, después y al final.", "You put things in order with primero, después and al final.", "Você ordena com primero, después e al final."),
        t("Cuentas el problema y qué hiciste.", "You tell the problem and what you did.", "Você conta o problema e o que fez.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
