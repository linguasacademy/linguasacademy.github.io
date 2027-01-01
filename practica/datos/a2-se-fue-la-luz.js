/* Práctica autónoma · A2 · Se fue la luz (adultos · G15 indefinido e imperfecto) · estilo libro (dic. 2026)
   Crucigrama de verbos, clasifica escena / lo que pasó, mezcla de foto / sí o no / chat / armar, transforma (dos notas, una frase con «cuando») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { vela: U("1719935114301-eac84a6591cf"), cena: U("1778694277039-5cbf0b9a1fcf"), tecnico: U("1597502310092-31cdaa35b46d") };
  var A = {
    vela: t("Una vela prendida sobre una mesa", "A lit candle on a table", "Uma vela acesa sobre uma mesa"),
    cena: t("Un grupo de amigos cena con velas", "A group of friends having dinner by candlelight", "Um grupo de amigos janta com velas"),
    tecnico: t("Un técnico arregla los cables de la luz", "A technician repairs the power lines", "Um técnico conserta os cabos de luz")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a2-se-fue-la-luz"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás contar una historia con la escena y lo que pasó: yo cocinaba cuando se fue la luz.", "By the end, you'll be able to tell a story with the scene and what happened: yo cocinaba cuando se fue la luz.", "Ao terminar, você conseguirá contar uma história com a cena e o que aconteceu: yo cocinaba cuando se fue la luz."),
    repaso: [
      t("Yo cocinaba cuando se fue la luz.", "I was cooking when the power went out.", "Eu cozinhava quando faltou luz."),
      t("Era de noche y llovía mucho.", "It was night and it was raining a lot.", "Era de noite e chovia muito."),
      t("De repente sonó el teléfono.", "Suddenly the phone rang.", "De repente o telefone tocou."),
      t("Mientras yo leía, él dormía.", "While I was reading, he was sleeping.", "Enquanto eu lia, ele dormia."),
      t("La luz volvió muy tarde.", "The power came back very late.", "A luz voltou muito tarde.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con el verbo.", "Complete the crossword with the verb.", "Complete as palavras cruzadas com o verbo."),
        items: [
          { k: "estaba", c: "estar, yo · la escena" },
          { k: "eran", c: "ser, ellos · la escena" },
          { k: "cenaban", c: "cenar, ellos · la escena" },
          { k: "hablabas", c: "hablar, tú · la escena" },
          { k: "fue", c: "irse, la luz · se… (pasó)" },
          { k: "llegaron", c: "llegar, ellos · pasó" },
          { k: "salimos", c: "salir, nosotros · pasó" },
          { k: "vieron", c: "ver, ellos · pasó" }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Es la escena o es lo que pasó? Pon cada frase en su grupo.", "Is it the scene or what happened? Put each sentence in its group.", "É a cena ou é o que aconteceu? Coloque cada frase no seu grupo."),
        grupos: [t("La escena", "The scene", "A cena"), t("Lo que pasó", "What happened", "O que aconteceu")],
        items: [
          { p: "Llovía mucho.", k: 0, e: m("llovía: la escena") },
          { p: "Se fue la luz.", k: 1, e: m("se fue: pasó en un momento") },
          { p: "Prendí dos velas.", k: 1, e: m("prendí: pasó en un momento") },
          { p: "Era de noche.", k: 0, e: m("era: la escena") },
          { p: "Mis hijos dormían.", k: 0, e: m("dormían: la escena") },
          { p: "Llegó el vecino.", k: 1, e: m("llegó: pasó en un momento") },
          { p: "No había nadie en la calle.", k: 0, e: m("había: la escena") },
          { p: "El ascensor se paró.", k: 1, e: m("se paró: pasó en un momento") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.vela, alt: A.vela, p: "En la mesa hay una vela prendida.", k: 0, e: t("Sí: la vela da luz.", "Yes: the candle gives light.", "Sim: a vela dá luz.") },
          { tipo: "dialogo", l: [["Ana", "¿Qué hacías cuando se fue la luz?"], ["Leo", "Yo ___ una película."]], o: [m("vi"), m("veía"), m("veo")], k: 1, e: t("la escena → veía", "the scene → veía", "a cena → veía") },
          { tipo: "foto", p: "Los amigos cenaban con velas.", f: [F.tecnico, F.vela, F.cena], alt: [A.tecnico, A.vela, A.cena], k: 2, e: t("Están en una mesa larga con velas.", "They are at a long table with candles.", "Estão numa mesa comprida com velas.") },
          { tipo: "ordena", p: t("Cuentas que cocinabas y, en ese momento, se fue la luz.", "You say that you were cooking and, at that moment, the power went out.", "Você conta que cozinhava e, nesse momento, faltou luz."), k: ["Yo cocinaba cuando se fue la luz.", "Cuando se fue la luz, yo cocinaba."], x: ["cociné", "iba"], e: t("escena: cocinaba · pasó: se fue", "scene: cocinaba · happened: se fue", "cena: cocinaba · aconteceu: se fue") },
          { tipo: "vf", f: F.cena, alt: A.cena, p: "En la foto hay una persona sola.", k: 1, e: t("No: es un grupo de amigos.", "No: it is a group of friends.", "Não: é um grupo de amigos.") },
          { tipo: "dialogo", l: [["Sara", "¿Y qué pasó después?"], ["Iván", "De repente ___ la luz."]], o: [m("volvió"), m("volvía"), m("vuelve")], k: 0, e: t("pasó en un momento → volvió", "happened at one moment → volvió", "aconteceu num momento → volvió") },
          { tipo: "foto", p: "Un técnico arregló los cables.", f: [F.vela, F.tecnico, F.cena], alt: [A.vela, A.tecnico, A.cena], k: 1, e: t("El técnico trabaja en los cables.", "The technician is working on the lines.", "O técnico trabalha nos cabos.") },
          { tipo: "ordena", p: t("Cuentas que era de noche y que llovía mucho.", "You say that it was night and it was raining a lot.", "Você conta que era de noite e que chovia muito."), k: ["Era de noche y llovía mucho.", "Llovía mucho y era de noche."], x: ["fue", "llovió"], e: t("la escena: era, llovía", "the scene: era, llovía", "a cena: era, llovía") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dos notas, una frase. Une con «cuando».", "Two notes, one sentence. Join them with «cuando».", "Duas notas, uma frase. Una com «cuando»."),
        items: [
          { p: "yo: cocinar · irse la luz →", k: V("Yo cocinaba cuando se fue la luz.").concat(V("Cocinaba cuando se fue la luz.")).concat(V("Yo estaba cocinando cuando se fue la luz."), V("Estaba cocinando cuando se fue la luz."), V("Cuando se fue la luz, yo cocinaba."), V("Cuando se fue la luz, cocinaba."), V("Cuando se fue la luz, yo estaba cocinando."), V("Cuando se fue la luz, estaba cocinando.")), e: m("cocinaba · se fue"), h: m("Yo cocin… cuando se f… la luz.") },
          { p: "yo: dormir · sonar el teléfono →", k: V("Yo dormía cuando sonó el teléfono.").concat(V("Dormía cuando sonó el teléfono.")).concat(V("Yo estaba durmiendo cuando sonó el teléfono."), V("Estaba durmiendo cuando sonó el teléfono."), V("Cuando sonó el teléfono, yo dormía."), V("Cuando sonó el teléfono, dormía."), V("Cuando sonó el teléfono, yo estaba durmiendo."), V("Cuando sonó el teléfono, estaba durmiendo.")), e: m("dormía · sonó"), h: m("Yo dorm… cuando son… el teléfono.") },
          { p: "nosotros: cenar · llegar el vecino →", k: V("Nosotros cenábamos cuando llegó el vecino.").concat(V("Cenábamos cuando llegó el vecino.")).concat(V("Nosotros estábamos cenando cuando llegó el vecino."), V("Estábamos cenando cuando llegó el vecino."), V("Cuando llegó el vecino, nosotros cenábamos."), V("Cuando llegó el vecino, cenábamos."), V("Cuando llegó el vecino, nosotros estábamos cenando."), V("Cuando llegó el vecino, estábamos cenando.")), e: m("cenábamos · llegó"), h: m("Nosotros cen… cuando lleg… el vecino.") },
          { p: "ella: leer · volver la luz →", k: V("Ella leía cuando volvió la luz.").concat(V("Leía cuando volvió la luz."), V("Ella estaba leyendo cuando volvió la luz."), V("Estaba leyendo cuando volvió la luz."), V("Cuando volvió la luz, ella leía."), V("Cuando volvió la luz, leía."), V("Cuando volvió la luz, ella estaba leyendo."), V("Cuando volvió la luz, estaba leyendo.")), e: m("leía · volvió"), h: m("Ella le… cuando volv… la luz.") },
          { p: "ellos: ver una película · llegar tú →", k: V("Ellos veían una película cuando llegaste.").concat(V("Ellos veían una película cuando tú llegaste."), V("Ellos veían una película cuando llegaste tú."), V("Veían una película cuando llegaste.")).concat(V("Ellos estaban viendo una película cuando llegaste."), V("Estaban viendo una película cuando llegaste."), V("Cuando llegaste, ellos veían una película."), V("Cuando llegaste, veían una película."), V("Cuando llegaste, ellos estaban viendo una película."), V("Cuando llegaste, estaban viendo una película.")), e: m("veían · llegaste"), h: m("Ellos ve… una película cuando lleg…") },
          { p: "yo: subir las escaleras · llamar mi mamá →", k: V("Yo subía las escaleras cuando llamó mi mamá.").concat(V("Subía las escaleras cuando llamó mi mamá.")).concat(V("Yo estaba subiendo las escaleras cuando llamó mi mamá."), V("Estaba subiendo las escaleras cuando llamó mi mamá."), V("Cuando llamó mi mamá, yo subía las escaleras."), V("Cuando llamó mi mamá, subía las escaleras."), V("Cuando llamó mi mamá, yo estaba subiendo las escaleras."), V("Cuando llamó mi mamá, estaba subiendo las escaleras.")), e: m("subía · llamó"), h: m("Yo sub… las escaleras cuando llam… mi mamá.") },
          { p: "tú: hablar por teléfono · entrar tu mamá →", k: V("Tú hablabas por teléfono cuando entró tu mamá.").concat(V("Hablabas por teléfono cuando entró tu mamá.")).concat(V("Tú estabas hablando por teléfono cuando entró tu mamá."), V("Estabas hablando por teléfono cuando entró tu mamá."), V("Cuando entró tu mamá, tú hablabas por teléfono."), V("Cuando entró tu mamá, hablabas por teléfono."), V("Cuando entró tu mamá, tú estabas hablando por teléfono."), V("Cuando entró tu mamá, estabas hablando por teléfono.")), e: m("hablabas · entró"), h: m("Tú habl… por teléfono cuando entr… tu mamá.") },
          { p: "él: estar en la calle · empezar a llover →", k: V("Él estaba en la calle cuando empezó a llover.").concat(V("Estaba en la calle cuando empezó a llover."), V("Cuando empezó a llover, él estaba en la calle."), V("Cuando empezó a llover, estaba en la calle.")), e: m("estaba · empezó"), h: m("Él est… en la calle cuando empez… a llover.") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta un día en que se fue la luz o el internet. Primero la escena: dónde estabas, cómo era el día, qué hacías. Después, lo que pasó. Pero ese día tenías algo importante que hacer: cuenta qué era y cómo lo hiciste al final. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tell about a day when the power or the internet went out. First the scene: where you were, what the day was like, what you were doing. Then, what happened. But that day you had something important to do: say what it was and how you did it in the end. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte um dia em que faltou luz ou internet. Primeiro a cena: onde você estava, como era o dia, o que fazia. Depois, o que aconteceu. Mas nesse dia você tinha algo importante para fazer: conte o que era e como fez no final. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Era… y yo estaba en…", "Yo… cuando se fue la luz.", "Ese día tenía que…", "Entonces…", "Al final…"],
      lista: [
        t("Cuentas la escena: estaba, era, hacía.", "You tell the scene: estaba, era, hacía.", "Você conta a cena: estaba, era, hacía."),
        t("Cuentas lo que pasó: se fue, llegó, prendí.", "You tell what happened: se fue, llegó, prendí.", "Você conta o que aconteceu: se fue, llegó, prendí."),
        t("Usas cuando, mientras o de repente.", "You use cuando, mientras or de repente.", "Você usa cuando, mientras ou de repente."),
        t("Dices qué tenías que hacer y cómo lo hiciste.", "You say what you had to do and how you did it.", "Você diz o que tinha que fazer e como fez.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
