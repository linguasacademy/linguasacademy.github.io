/* Práctica autónoma · A1 · La oficina nueva (adultos · G6 hay y está) · estilo libro (dic. 2026)
   Crucigrama de la oficina, clasifica (hay / está / están), mezcla de foto / sí o no / chat / armar, transforma (hay → está) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { silla: U("1511362328651-90cc517fbe31"), mesas: U("1770816307817-2fa6131e3a9b"), escr: U("1654356709115-3f68998bead4") };
  var A = {
    silla: t("Una silla de oficina al lado de una ventana", "An office chair next to a window", "Uma cadeira de escritório ao lado de uma janela"),
    mesas: t("Una sala grande con mesas largas y muchas sillas", "A large room with long tables and many chairs", "Uma sala grande com mesas compridas e muitas cadeiras"),
    escr: t("Un escritorio blanco con plantas y libros", "A white desk with plants and books", "Uma mesa branca com plantas e livros")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-la-oficina-nueva"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás decir qué hay en un lugar y dónde está cada cosa.", "By the end, you'll be able to say what there is in a place and where each thing is.", "Ao terminar, você conseguirá dizer o que há num lugar e onde está cada coisa."),
    repaso: [
      t("Hay una cocina. Hay dos baños.", "There is a kitchen. There are two bathrooms.", "Tem uma cozinha. Tem dois banheiros."),
      t("La cocina está al fondo.", "The kitchen is at the back.", "A cozinha fica no fundo."),
      t("Los baños están a la derecha.", "The bathrooms are on the right.", "Os banheiros ficam à direita."),
      t("No hay televisor.", "There is no television.", "Não tem televisão."),
      t("¿Dónde están las llaves?", "Where are the keys?", "Onde estão as chaves?")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la oficina.", "Complete the office crossword.", "Complete as palavras cruzadas do escritório."),
        items: [
          { k: "escritorio", c: "La mesa donde trabajas." },
          { k: "impresora", c: "Pone tu texto en papel." },
          { k: "cocina", c: "Aquí hay café y agua." },
          { k: "llaves", c: "Abres la puerta con ellas." },
          { k: "reloj", c: "Dice la hora." },
          { k: "tapete", c: "Está en el piso." },
          { k: "planta", c: "Es verde y necesita agua." },
          { k: "estante", c: "Aquí pones los libros." }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿«Hay», «está» o «están»? Pon cada cosa en su grupo.", "«Hay», «está» or «están»? Put each thing in its group.", "«Hay», «está» ou «están»? Coloque cada coisa no seu grupo."),
        grupos: [m("Hay… en la oficina."), m("… está en la oficina."), m("… están en la oficina.")],
        items: [
          { p: "una impresora", k: 0, e: t("Con «una»: hay.", "With «una»: hay.", "Com «una»: hay.") },
          { p: "la impresora", k: 1, e: t("Con «la»: está.", "With «la»: está.", "Com «la»: está.") },
          { p: "las llaves", k: 2, e: t("Con «las»: están.", "With «las»: están.", "Com «las»: están.") },
          { p: "los escritorios", k: 2, e: t("Con «los»: están.", "With «los»: están.", "Com «los»: están.") },
          { p: "dos baños", k: 0, e: t("Con un número: hay.", "With a number: hay.", "Com um número: hay.") },
          { p: "mi computador", k: 1, e: t("Con «mi»: está.", "With «mi»: está.", "Com «mi»: está.") },
          { p: "muchas plantas", k: 0, e: t("Con «muchas»: hay.", "With «muchas»: hay.", "Com «muchas»: hay.") },
          { p: "las sillas", k: 2, e: t("Con «las»: están.", "With «las»: están.", "Com «las»: están.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.mesas, alt: A.mesas, p: "En esta sala hay muchas sillas.", k: 0, e: t("Sí: hay muchas sillas y mesas largas.", "Yes: there are many chairs and long tables.", "Sim: há muitas cadeiras e mesas compridas.") },
          { tipo: "dialogo", l: [["Sara", "¿Dónde ___ el baño?"], ["Lina", "Al fondo, a la derecha."]], o: [m("está"), m("hay"), m("están")], k: 0, e: t("Con «el baño»: está.", "With «el baño»: está.", "Com «el baño»: está.") },
          { tipo: "foto", p: "Hay libros en el escritorio.", f: [F.silla, F.mesas, F.escr], alt: [A.silla, A.mesas, A.escr], k: 2, e: t("Los libros están en el escritorio blanco.", "The books are on the white desk.", "Os livros estão na mesa branca.") },
          { tipo: "ordena", p: t("Di que hay dos baños en la oficina.", "Say that there are two bathrooms in the office.", "Diga que há dois banheiros no escritório."), k: ["Hay dos baños en la oficina.", "En la oficina hay dos baños."], x: ["están", "los"], e: t("Hay + dos baños.", "Hay + dos baños.", "Hay + dos baños.") },
          { tipo: "dialogo", l: [["Sara", "¿___ una impresora?"], ["Lina", "Sí, está al lado de la puerta."]], o: [m("Está"), m("Hay"), m("Están")], k: 1, e: t("Con «una»: hay.", "With «una»: hay.", "Com «una»: hay.") },
          { tipo: "vf", f: F.escr, alt: A.escr, p: "En este escritorio hay un computador.", k: 1, e: t("No: hay libros y plantas.", "No: there are books and plants.", "Não: há livros e plantas.") },
          { tipo: "ordena", p: t("Pregunta dónde están las llaves.", "Ask where the keys are.", "Pergunte onde estão as chaves."), k: "¿Dónde están las llaves?", x: ["hay", "está"], e: t("Con «las llaves»: están.", "With «las llaves»: están.", "Com «las llaves»: están.") },
          { tipo: "dialogo", l: [["Sara", "¿Y los escritorios?"], ["Lina", "___ enfrente de la cocina."]], o: [m("Hay"), m("Está"), m("Están")], k: 2, e: t("Con «los escritorios»: están.", "With «los escritorios»: están.", "Com «los escritorios»: están.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe «hay», «está» o «están».", "Verb gym. Write «hay», «está» or «están».", "Academia de verbos. Escreva «hay», «está» ou «están»."),
        items: [
          { p: "En la oficina ___ una cocina.", k: ["hay"], e: m("una cocina → hay") },
          { p: "La mesa ___ entre las sillas.", k: ["está"], e: m("la mesa → está") },
          { p: "Las plantas ___ en la cocina.", k: ["están"], e: m("las plantas → están") },
          { p: "En la oficina ___ seis escritorios.", k: ["hay"], e: m("seis escritorios → hay") },
          { p: "Las llaves ___ en el estante.", k: ["están"], e: m("las llaves → están") },
          { p: "El tapete ___ en la sala.", k: ["está"], e: m("el tapete → está") },
          { p: "¿___ una planta en la oficina?", k: ["hay"], e: m("una planta → hay") },
          { p: "¿Dónde ___ los sillones?", k: ["están"], e: m("los sillones → están") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Di dónde está cada cosa. Usa «el, la, los, las» y «está» o «están».", "Say where each thing is. Use «el, la, los, las» and «está» or «están».", "Diga onde está cada coisa. Use «el, la, los, las» e «está» ou «están»."),
        items: [
          { p: "Hay una cocina. (al fondo)", k: V("La cocina está al fondo."), e: t("una cocina → la cocina está", "una cocina → la cocina está", "una cocina → la cocina está"), h: t("La cocina está…", "La cocina está…", "La cocina está…") },
          { p: "Hay una impresora. (al lado de la puerta)", k: V("La impresora está al lado de la puerta."), e: t("una impresora → la impresora está", "una impresora → la impresora está", "una impresora → la impresora está"), h: t("La impresora está…", "La impresora está…", "La impresora está…") },
          { p: "Hay dos baños. (a la derecha)", k: V("Los baños están a la derecha."), e: t("dos baños → los baños están", "dos baños → los baños están", "dos baños → los baños están"), h: t("Los baños están…", "Los baños están…", "Los baños están…") },
          { p: "Hay un reloj. (en la pared)", k: V("El reloj está en la pared."), e: t("un reloj → el reloj está", "un reloj → el reloj está", "un reloj → el reloj está"), h: t("El reloj está…", "El reloj está…", "El reloj está…") },
          { p: "Hay seis escritorios. (enfrente de la cocina)", k: V("Los escritorios están enfrente de la cocina."), e: t("seis escritorios → los escritorios están", "seis escritorios → los escritorios están", "seis escritorios → los escritorios están"), h: t("Los escritorios están…", "Los escritorios están…", "Los escritorios están…") },
          { p: "Hay una planta. (al lado de la ventana)", k: V("La planta está al lado de la ventana."), e: t("una planta → la planta está", "una planta → la planta está", "una planta → la planta está"), h: t("La planta está…", "La planta está…", "La planta está…") },
          { p: "Hay dos sillones. (al fondo)", k: V("Los sillones están al fondo."), e: t("dos sillones → los sillones están", "dos sillones → los sillones están", "dos sillones → los sillones están"), h: t("Los sillones están…", "Los sillones están…", "Los sillones están…") },
          { p: "Hay una sala de reuniones. (a la izquierda)", k: V("La sala de reuniones está a la izquierda."), e: t("una sala → la sala está", "una sala → la sala está", "una sala → la sala está"), h: t("La sala de reuniones está…", "La sala de reuniones está…", "La sala de reuniones está…") }
        ]
      }
    ],
    reto: {
      consigna: t("Describe a una persona nueva tu lugar de trabajo o tu casa: qué hay y dónde está cada cosa. Pero hoy no hay internet: di también dónde hay internet cerca. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Describe your workplace or your home to a new person: what there is and where each thing is. But today there is no internet: also say where there is internet nearby. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Descreva para uma pessoa nova o seu lugar de trabalho ou a sua casa: o que há e onde está cada coisa. Mas hoje não tem internet: diga também onde tem internet por perto. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["En mi oficina hay… y hay…", "… está al lado de… y … están al fondo.", "Hoy no hay internet, pero hay internet en…"],
      lista: [
        t("Qué hay: «hay un…», «hay dos…».", "What there is: «hay un…», «hay dos…».", "O que há: «hay un…», «hay dos…»."),
        t("Dónde está cada cosa: «está…», «están…».", "Where each thing is: «está…», «están…».", "Onde está cada coisa: «está…», «están…»."),
        t("Dónde hay internet hoy.", "Where there is internet today.", "Onde tem internet hoje.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
