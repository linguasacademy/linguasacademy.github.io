/* Práctica autónoma · B2 · ¿Casa u oficina? (adultos · clase de prueba · S29 argumentar, ceder y proponer un acuerdo) · estilo libro (dic. 2026)
   Contexto nuevo: dos socios de un café deciden si abren los domingos. Crucigrama, empareja (de la frase seca a la que negocia), mezcla (foto / sí o no / chat / elegir / armar), transforma (¿y si + -ra?) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { socios: U("1753351052617-62818ffc9173"), sola: U("1753351055056-d612233d8036"), escritorio: U("1598369614922-3ea37bd4e3f9") };
  var A = {
    socios: t("Un hombre y una mujer con delantal sonríen en un café", "A man and a woman in aprons smile in a café", "Um homem e uma mulher de avental sorriem num café"),
    sola: t("Una mujer sonríe con los brazos cruzados; detrás hay un hombre", "A woman smiles with folded arms; a man is behind her", "Uma mulher sorri de braços cruzados; atrás há um homem"),
    escritorio: t("Un hombre trabaja en el escritorio de su casa", "A man works at his desk at home", "Um homem trabalha na escrivaninha de casa")
  };
  var SUB = t("«Propongo que», «sugiero que»: subjuntivo.", "«Propongo que», «sugiero que»: subjunctive.", "«Propongo que», «sugiero que»: subjuntivo.");
  var RA = t("«¿Y si…?» con la forma en -ra: sugieres sin imponer.", "«¿Y si…?» with the -ra form: you suggest without imposing.", "«¿Y si…?» com a forma em -ra: você sugere sem impor.");
  // La misma sugerencia con las dos formas válidas del imperfecto de subjuntivo.
  var Y = function (ra, se, fin) { return ["¿Y si " + ra + " " + fin + "?", "¿Y si " + se + " " + fin + "?"]; };

  (window.PRACTICA = window.PRACTICA || {})["b2-casa-u-oficina"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás negociar con un socio: reconocer su razón, defender la tuya y proponer un acuerdo a prueba.", "By the end, you'll be able to negotiate with a business partner: acknowledge their point, defend yours and propose a trial agreement.", "Ao terminar, você conseguirá negociar com um sócio: reconhecer a razão dele, defender a sua e propor um acordo em teste."),
    repaso: [
      t("el socio", "the business partner", "o sócio"),
      t("la ganancia", "the profit", "o lucro"),
      t("el turno", "the shift", "o turno"),
      t("la clientela", "the customers", "a clientela"),
      t("ser rentable", "to be profitable", "ser rentável, dar lucro")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama del café.", "Complete the café crossword.", "Complete as palavras cruzadas do café."),
        items: [
          { k: "socio", c: "Tiene parte de un negocio contigo." },
          { k: "acuerdo", c: "Las dos partes lo aceptan." },
          { k: "ceder", c: "Dar un paso atrás para avanzar juntos." },
          { k: "turno", c: "Las horas de trabajo que te tocan." },
          { k: "ganancia", c: "Lo que queda después de pagar los gastos." },
          { k: "clientela", c: "La gente que compra siempre en un lugar." },
          { k: "imponer", c: "Decidir por los demás sin preguntar." },
          { k: "rendir", c: "Producir un buen resultado." }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Rubén habla sin rodeos. Une cada frase con la forma que mejor negocia.", "Rubén is blunt. Match each sentence with the version that negotiates best.", "O Rubén fala sem rodeios. Ligue cada frase à forma que negocia melhor."),
        pares: [
          ["Los domingos, no.", m("Entiendo tu idea, pero el domingo es mi único descanso.")],
          ["Así perdemos plata.", m("Ahora bien, habría que mirar si es rentable.")],
          ["Tú abres y punto.", m("¿Y si nos turnáramos para abrir?")],
          ["Quiero un ayudante.", m("Lo que propongo es que contratemos a alguien.")],
          ["Eso no va a servir.", m("Podríamos dejarlo a prueba un mes.")],
          ["Yo no madrugo gratis.", m("Abro temprano; a cambio, salgo primero.")],
          ["Tu plan es caro.", m("Si bien me gusta el plan, el costo me preocupa.")],
          ["No me grites.", m("Te propongo que hablemos con calma.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, lee y ayuda a los socios a decidir.", "Look, read and help the partners decide.", "Olhe, leia e ajude os sócios a decidir."),
        items: [
          { tipo: "foto", p: "Los dos socios posan juntos en su café.", f: [F.socios, F.escritorio, F.sola], alt: [A.socios, A.escritorio, A.sola], k: 0, e: t("Los dos llevan delantal y miran a la cámara.", "Both wear aprons and look at the camera.", "Os dois usam avental e olham para a câmera.") },
          { tipo: "dialogo", l: [["Elisa", "Los domingos el barrio se llena de gente."], ["Rubén", "Es cierto. ___, alguien tiene que atender."]], o: [m("A cambio"), m("Si bien"), m("Ahora bien")], k: 2, e: t("Acepta y pasa a la otra cara: ahora bien.", "He accepts and turns to the other side: ahora bien.", "Aceita e passa ao outro lado: ahora bien.") },
          { tipo: "elige", p: "Propongo que ___ solo por la mañana.", o: [m("abrimos"), m("abramos"), m("abriremos")], k: 1, e: SUB },
          { tipo: "vf", f: F.escritorio, alt: A.escritorio, p: "Este hombre atiende a la clientela de un café.", k: 1, e: t("No: trabaja solo, en un escritorio.", "No: he works alone at a desk.", "Não: trabalha sozinho, numa escrivaninha.") },
          { tipo: "ordena", p: t("Rubén reconoce algo antes de contrastar.", "Rubén concedes something before the contrast.", "O Rubén reconhece algo antes de contrastar."), k: ["Si bien es buena idea, me preocupa el costo.", "Me preocupa el costo, si bien es buena idea.", "Si bien es buena idea, el costo me preocupa."], x: ["ahora", "sea"], e: t("«Si bien» + lo que aceptas; luego, lo que te preocupa.", "«Si bien» + what you accept; then your concern.", "«Si bien» + o que você aceita; depois, o que preocupa.") },
          { tipo: "dialogo", l: [["Rubén", "Acepto abrir dos domingos al mes."], ["Elisa", "De acuerdo. ___, yo me encargo de los sábados."]], o: [m("A cambio"), m("Aunque"), m("Entiendo que")], k: 0, e: t("Uno da y el otro también: a cambio.", "One gives and so does the other: a cambio.", "Um dá e o outro também: a cambio.") },
          { tipo: "vf", f: F.sola, alt: A.sola, p: "La mujer parece segura de sí misma.", k: 0, e: t("Sí: sonríe con los brazos cruzados.", "Yes: she smiles with folded arms.", "Sim: sorri de braços cruzados.") },
          { tipo: "ordena", p: t("Elisa presenta su propuesta.", "Elisa presents her proposal.", "A Elisa apresenta a proposta dela."), k: "Lo que propongo es que nos turnemos.", x: ["turnamos", "si"], e: SUB }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Suena a orden. Conviértelo en sugerencia con «¿Y si…?» y la forma en -ra.", "It sounds like an order. Turn it into a suggestion with «¿Y si…?» and the -ra form.", "Soa como ordem. Transforme em sugestão com «¿Y si…?» e a forma em -ra."),
        items: [
          { p: "Abramos los domingos.", k: Y("abriéramos", "abriésemos", "los domingos"), e: RA, h: m("¿Y si abriéramos…?") },
          { p: "Cerremos los lunes.", k: Y("cerráramos", "cerrásemos", "los lunes"), e: RA, h: m("¿Y si cerr…?") },
          { p: "Contratemos a un estudiante.", k: Y("contratáramos", "contratásemos", "a un estudiante"), e: RA, h: m("¿Y si contrat…?") },
          { p: "Hagamos una encuesta.", k: Y("hiciéramos", "hiciésemos", "una encuesta"), e: RA, h: m("¿Y si hic…?") },
          { p: "Pongamos un horario más corto.", k: Y("pusiéramos", "pusiésemos", "un horario más corto"), e: RA, h: m("¿Y si pus…?") },
          { p: "Repartamos los turnos.", k: Y("repartiéramos", "repartiésemos", "los turnos"), e: RA, h: m("¿Y si repart…?") },
          { p: "Vendamos desayunos.", k: Y("vendiéramos", "vendiésemos", "desayunos"), e: RA, h: m("¿Y si vend…?") },
          { p: "Pidamos otra opinión.", k: Y("pidiéramos", "pidiésemos", "otra opinión"), e: RA, h: m("¿Y si pid…?") }
        ]
      }
    ],
    reto: {
      consigna: t("Tienes un café con Rubén. Tú quieres abrir los domingos; él necesita ese día para su familia. Escríbele un mensaje: reconoce su razón, defiende la tuya con dos argumentos y propón un acuerdo. ¡Ups! Antes de enviarlo, él te avisa que el arriendo del local va a subir: tenlo en cuenta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You run a café with Rubén. You want to open on Sundays; he needs that day for his family. Write him a message: acknowledge his reason, defend yours with two arguments and propose an agreement. Oops! Before you send it, he tells you the rent is going up: take it into account. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você tem um café com o Rubén. Você quer abrir aos domingos; ele precisa desse dia para a família. Escreva uma mensagem: reconheça a razão dele, defenda a sua com dois argumentos e proponha um acordo. Ops! Antes de enviar, ele avisa que o aluguel do local vai subir: leve isso em conta. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Rubén: entiendo que…", "Ahora bien…", "Si bien…, el arriendo…", "Lo que propongo es que… A cambio…"],
      lista: [
        t("Reconozco la razón de Rubén.", "I acknowledge Rubén's reason.", "Reconheço a razão do Rubén."),
        t("Defiendo mi idea con dos argumentos.", "I defend my idea with two arguments.", "Defendo a minha ideia com dois argumentos."),
        t("Propongo un acuerdo y digo en qué cedo.", "I propose an agreement and say what I give up.", "Proponho um acordo e digo em que cedo."),
        t("Tengo en cuenta el nuevo arriendo.", "I take the new rent into account.", "Levo em conta o novo aluguel.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
