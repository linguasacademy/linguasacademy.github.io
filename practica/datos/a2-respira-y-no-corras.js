/* Práctica autónoma · A2 · Respira y no corras (adultos · G19 imperativo tú/usted y pedir con cortesía) · estilo libro (dic. 2026)
   Sopa (el cuerpo y el gimnasio), crucigrama (formas de usted), mezcla de foto / sí o no / chat / armar, transforma (de sí a no) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { parque: U("1780343063962-4c7ac4bae1e7"), rutina: U("1758875569414-120ebc62ada3"), estira: U("1767611094260-1f5565e6d815") };
  var A = {
    parque: t("Un hombre mayor con gorra hace ejercicio en una máquina de un parque", "An older man in a cap exercising on a machine in a park", "Um homem mais velho de boné faz exercício numa máquina de um parque"),
    rutina: t("Un entrenador y una mujer miran una rutina en una hoja, sentados en un gimnasio", "A trainer and a woman looking at a routine on a sheet, sitting in a gym", "Um treinador e uma mulher olham uma rotina numa folha, sentados numa academia"),
    estira: t("Una mujer estira una pierna sobre una colchoneta", "A woman stretching one leg on a mat", "Uma mulher estica uma perna sobre um colchonete")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a2-respira-y-no-corras"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "salud",
    objetivo: t("Al terminar, podrás dar instrucciones a un amigo y a una persona mayor, decir qué no hacer y pedir un favor: respira, no corras, haga diez, ¿puede abrir la ventana, por favor?", "By the end, you'll be able to give instructions to a friend and to an older person, say what not to do and ask a favour: respira, no corras, haga diez, ¿puede abrir la ventana, por favor?", "Ao terminar, você conseguirá dar instruções a um amigo e a uma pessoa mais velha, dizer o que não fazer e pedir um favor: respira, no corras, haga diez, ¿puede abrir la ventana, por favor?"),
    repaso: [
      t("Respira despacio.", "Breathe slowly.", "Respire devagar."),
      t("No levantes mucho peso.", "Do not lift a lot of weight.", "Não levante muito peso."),
      t("Haga diez más.", "Do ten more (usted).", "Faça mais dez (o senhor, a senhora)."),
      t("Ten cuidado con la espalda.", "Be careful with your back.", "Tenha cuidado com as costas."),
      t("¿Puede abrir la ventana, por favor?", "Can you open the window, please?", "O senhor pode abrir a janela, por favor?")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca ocho palabras del cuerpo y del gimnasio.", "Find eight words about the body and the gym.", "Encontre oito palavras do corpo e da academia."),
        items: [
          { k: "espalda", g: t("la espalda", "the back", "as costas") },
          { k: "rodillas", g: t("las rodillas", "the knees", "os joelhos") },
          { k: "brazos", g: t("los brazos", "the arms", "os braços") },
          { k: "piernas", g: t("las piernas", "the legs", "as pernas") },
          { k: "rutina", g: t("la rutina", "the routine", "a rotina") },
          { k: "salud", g: t("la salud", "health", "a saúde") },
          { k: "escaleras", g: t("las escaleras", "the stairs", "a escada") },
          { k: "pesas", g: t("las pesas", "the weights", "os pesos") }
        ]
      },
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con la forma de «usted».", "Complete the crossword with the «usted» form.", "Complete as palavras cruzadas com a forma de «usted»."),
        items: [
          { k: "respire", c: "respirar, usted" },
          { k: "levante", c: "levantar, usted" },
          { k: "camine", c: "caminar, usted" },
          { k: "suba", c: "subir, usted" },
          { k: "corra", c: "correr, usted" },
          { k: "haga", c: "hacer, usted" },
          { k: "ponga", c: "poner, usted" },
          { k: "venga", c: "venir, usted" }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.parque, alt: A.parque, p: "El hombre hace ejercicio en un parque.", k: 0, e: t("Sí: está en una máquina del parque.", "Yes: he is on a machine in the park.", "Sim: está numa máquina do parque.") },
          { tipo: "dialogo", l: [["Andrés", "Lucía, no ___ tan rápido hoy."], ["Lucía", "Listo, camino."]], o: [m("corras"), m("corres"), m("corre")], k: 0, e: m("no corras") },
          { tipo: "foto", p: "Una mujer estira una pierna.", f: [F.rutina, F.parque, F.estira], alt: [A.rutina, A.parque, A.estira], k: 2, e: t("Está sobre una colchoneta.", "She is on a mat.", "Está sobre um colchonete.") },
          { tipo: "ordena", p: t("Le dices a un amigo que no levante mucho peso hoy.", "You tell a friend not to lift a lot of weight today.", "Você diz a um amigo para não levantar muito peso hoje."), k: ["No levantes mucho peso hoy.", "Hoy no levantes mucho peso."], x: ["levanta", "levante"], e: m("no levantes") },
          { tipo: "vf", f: F.estira, alt: A.estira, p: "La mujer levanta una barra.", k: 1, e: t("No: estira una pierna.", "No: she is stretching one leg.", "Não: ela estica uma perna.") },
          { tipo: "dialogo", l: [["Andrés", "Don Hernán, ___ diez más, por favor."], ["Don Hernán", "Bueno."]], o: [m("haz"), m("haga"), m("hace")], k: 1, e: m("usted: haga") },
          { tipo: "foto", p: "Dos personas miran una rutina.", f: [F.rutina, F.estira, F.parque], alt: [A.rutina, A.estira, A.parque], k: 0, e: t("El entrenador escribe en una hoja.", "The trainer is writing on a sheet.", "O treinador escreve numa folha.") },
          { tipo: "ordena", p: t("Le pides a un señor, con cortesía, que abra la ventana.", "You politely ask a man to open the window.", "Você pede a um senhor, com cortesia, que abra a janela."), k: ["¿Puede abrir la ventana, por favor?", "Por favor, ¿puede abrir la ventana?"], x: ["puedes", "abre"], e: m("¿Puede…, por favor?") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Di que no. Escribe la frase con «no».", "Say no. Write the sentence with «no».", "Diga que não. Escreva a frase com «no»."),
        items: [
          { p: "Camina rápido. →", k: V("No camines rápido."), e: m("camina → no camines"), h: m("No camin… rápido.") },
          { p: "Usa el celular aquí. →", k: V("No uses el celular aquí."), e: m("usa → no uses"), h: m("No us… el celular aquí.") },
          { p: "Sube por las escaleras. →", k: V("No subas por las escaleras."), e: m("sube → no subas"), h: m("No sub… por las escaleras.") },
          { p: "Estira la pierna. →", k: V("No estires la pierna."), e: m("estira → no estires"), h: m("No estir… la pierna.") },
          { p: "Baje rápido. →", k: V("No baje rápido."), e: m("usted: baje, no baje"), h: m("No baj… rápido.") },
          { p: "Bebe café. →", k: V("No bebas café."), e: m("bebe → no bebas"), h: m("No beb… café.") },
          { p: "Abra la ventana. →", k: V("No abra la ventana."), e: m("usted: abra, no abra"), h: m("No abr… la ventana.") },
          { p: "Descansa hoy. →", k: V("No descanses hoy."), e: m("descansa → no descanses"), h: m("No descans… hoy.") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo empieza mañana en el gimnasio. Escríbele qué hacer el primer día. Pero hay un problema: tu amigo tiene un problema en la espalda. Dile también qué no hacer. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend starts at the gym tomorrow. Write to him what to do on the first day. But there is a problem: your friend has a back problem. Tell him what not to do as well. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo começa amanhã na academia. Escreva para ele o que fazer no primeiro dia. Mas há um problema: o seu amigo tem um problema nas costas. Diga também o que não fazer. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Primero…", "Después…", "No… porque…", "Al final…"],
      lista: [
        t("Das instrucciones: calienta, camina, estira.", "You give instructions: calienta, camina, estira.", "Você dá instruções: calienta, camina, estira."),
        t("Dices qué no hacer: no levantes, no dobles.", "You say what not to do: no levantes, no dobles.", "Você diz o que não fazer: no levantes, no dobles."),
        t("Usas «haz», «pon», «ven» o «ten».", "You use «haz», «pon», «ven» or «ten».", "Você usa «haz», «pon», «ven» ou «ten».")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
