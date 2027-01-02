/* Práctica autónoma · A1 · El paseo de olla (adultos · pasado A1: indefinido de verbos muy usados) · estilo libro (dic. 2026)
   Sopa de verbos en pasado, empareja (pregunta ↔ respuesta), mezcla de foto / sí o no / chat / armar, transforma (hoy → ayer) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { olla: U("1768883578384-b920c90a3e83"), rio: U("1762931669617-9562b36d4bf3"), familia: U("1606269889762-d50e7b1827c1") };
  var A = {
    olla: t("Una olla sobre un fuego de leña, al lado de un río", "A pot over a wood fire, beside a river", "Uma panela sobre um fogo de lenha, ao lado de um rio"),
    rio: t("Unos amigos en un río entre piedras", "Some friends in a river among rocks", "Uns amigos num rio entre pedras"),
    familia: t("Un papá y sus dos hijos sentados en las piedras de un río", "A father and his two children sitting on river rocks", "Um pai e seus dois filhos sentados nas pedras de um rio")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-el-paseo-de-olla"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás contar qué hiciste ayer o el fin de semana: adónde fuiste, qué hiciste, qué comiste y cómo estuvo.", "By the end, you'll be able to say what you did yesterday or at the weekend: where you went, what you did, what you ate and how it was.", "Ao terminar, você conseguirá contar o que fez ontem ou no fim de semana: aonde foi, o que fez, o que comeu e como foi."),
    repaso: [
      t("ir: fui, fuiste, fue, fuimos", "ir: I went, you went, he/she went, we went", "ir: eu fui, você foi, ele foi, nós fomos"),
      t("hacer: hice, hiciste, hizo, hicimos", "hacer: I did, you did, he/she did, we did", "hacer: eu fiz, você fez, ele fez, nós fizemos"),
      t("llevar: llevé, llevaste, llevó, llevamos", "llevar: I took, you took, he/she took, we took", "llevar: eu levei, você levou, ele levou, nós levamos"),
      t("comer: comí, comiste, comió, comimos", "comer: I ate, you ate, he/she ate, we ate", "comer: eu comi, você comeu, ele comeu, nós comemos"),
      t("¿Cómo estuvo? Estuvo delicioso.", "How was it? It was lovely.", "Como foi? Foi uma delícia.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca los verbos en pasado.", "Find the verbs in the past.", "Encontre os verbos no passado."),
        items: [
          { k: "fuiste", g: t("ir · tú", "ir · you", "ir · você") },
          { k: "fuimos", g: t("ir · nosotros", "ir · we", "ir · nós") },
          { k: "hiciste", g: t("hacer · tú", "hacer · you", "hacer · você") },
          { k: "hicimos", g: t("hacer · nosotros", "hacer · we", "hacer · nós") },
          { k: "comiste", g: t("comer · tú", "comer · you", "comer · você") },
          { k: "comimos", g: t("comer · nosotros", "comer · we", "comer · nós") },
          { k: "estuvo", g: t("estar · él", "estar · he", "estar · ele") },
          { k: "nadaste", g: t("nadar · tú", "nadar · you", "nadar · você") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada pregunta con su respuesta.", "Match each question with its answer.", "Ligue cada pergunta com a resposta."),
        pares: [
          ["¿Adónde fuiste ayer?", m("Fui al río.")],
          ["¿Con quién fuiste?", m("Fui con mi familia.")],
          ["¿Qué llevaste?", m("Llevé una olla grande.")],
          ["¿Quién hizo el fuego?", m("Mi papá hizo el fuego.")],
          ["¿Qué comiste?", m("Comí sancocho.")],
          ["¿Cómo estuvo el paseo?", m("Estuvo delicioso.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.olla, alt: A.olla, p: "La olla está en el fuego.", k: 0, e: t("Sí: el fuego es de leña.", "Yes: it is a wood fire.", "Sim: o fogo é de lenha.") },
          { tipo: "dialogo", l: [["Luis", "¿Adónde fuiste el domingo?"], ["Ana", "___ al río con mi familia."]], o: [m("Fue"), m("Fui"), m("Voy")], k: 1, e: t("Con «yo», ayer: fui.", "With «yo», yesterday: fui.", "Com «yo», ontem: fui.") },
          { tipo: "foto", p: "Unos amigos nadan en un río.", f: [F.rio, F.olla, F.familia], alt: [A.rio, A.olla, A.familia], k: 0, e: t("Están en el agua, entre las piedras.", "They are in the water, among the rocks.", "Estão na água, entre as pedras.") },
          { tipo: "ordena", p: t("Di que ayer cocinaste una sopa.", "Say that you cooked a soup yesterday.", "Diga que ontem você cozinhou uma sopa."), k: ["Ayer cociné una sopa.", "Cociné una sopa ayer."], x: ["cocinó", "en"], e: t("Con «yo»: cociné. «Cocinó» es él o ella.", "With «yo»: cociné. «Cocinó» is he or she.", "Com «yo»: cociné. «Cocinó» é ele ou ela.") },
          { tipo: "vf", f: F.familia, alt: A.familia, p: "La familia está en una cocina.", k: 1, e: t("No: está en un río.", "No: they are at a river.", "Não: está num rio.") },
          { tipo: "dialogo", l: [["Marta", "¿Qué hizo tu papá?"], ["Julián", "___ el fuego con leña."]], o: [m("Hice"), m("Hace"), m("Hizo")], k: 2, e: t("Él, ayer: hizo.", "He, yesterday: hizo.", "Ele, ontem: hizo.") },
          { tipo: "ordena", p: t("Pregunta a un amigo qué hizo ayer.", "Ask a friend what they did yesterday.", "Pergunte a um amigo o que ele fez ontem."), k: "¿Qué hiciste ayer?", x: ["hizo", "haces"], e: t("Con «tú», ayer: hiciste.", "With «tú», yesterday: hiciste.", "Com «tú», ontem: hiciste.") },
          { tipo: "dialogo", l: [["Sara", "¿Cómo estuvo el paseo?"], ["Pablo", "___ delicioso."]], o: [m("Estuvo"), m("Estuve"), m("Estuviste")], k: 0, e: t("El paseo (él): estuvo.", "The trip (it): estuvo.", "O passeio (ele): estuvo.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe el verbo en su forma.", "Verb gym. Write the verb in its form.", "Academia de verbos. Escreva o verbo na sua forma."),
        items: [
          { p: "(ir) Ayer yo ___ al río.", k: ["fui"], e: m("yo → fui") },
          { p: "(ir) Ayer nosotros ___ al río.", k: ["fuimos"], e: m("nosotros → fuimos") },
          { p: "(hacer) Ayer tú ___ el almuerzo.", k: ["hiciste"], e: m("tú → hiciste") },
          { p: "(comer) Ayer yo ___ sopa.", k: ["comí"], e: m("yo → comí") },
          { p: "(nadar) Ayer tú ___ en el río.", k: ["nadaste"], e: m("tú → nadaste") },
          { p: "(llevar) Ayer mi papá ___ una olla.", k: ["llevó"], e: m("él → llevó") },
          { p: "(cocinar) Ayer yo ___ la sopa.", k: ["cociné"], e: m("yo → cociné") },
          { p: "(hacer) Ayer nosotros ___ el fuego.", k: ["hicimos"], e: m("nosotros → hicimos") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("De hoy a ayer. Escribe la frase en pasado.", "From today to yesterday. Write the sentence in the past.", "De hoje para ontem. Escreva a frase no passado."),
        items: [
          { p: "Hoy voy al parque.", k: ["Ayer fui al parque."], e: t("voy → fui", "voy → fui", "voy → fui"), h: t("Ayer f…", "Ayer f…", "Ayer f…") },
          { p: "Hoy llevo una olla.", k: V("Ayer llevé una olla."), e: t("llevo → llevé", "llevo → llevé", "llevo → llevé"), h: t("Ayer llev…", "Ayer llev…", "Ayer llev…") },
          { p: "Hoy mi hermana nada.", k: ["Ayer mi hermana nadó."], e: t("nada → nadó", "nada → nadó", "nada → nadó"), h: t("Ayer mi hermana nad…", "Ayer mi hermana nad…", "Ayer mi hermana nad…") },
          { p: "Hoy comemos sopa.", k: V("Ayer comimos sopa."), e: t("comemos → comimos", "comemos → comimos", "comemos → comimos"), h: t("Ayer com…", "Ayer com…", "Ayer com…") },
          { p: "Hoy mi mamá hace la sopa.", k: ["Ayer mi mamá hizo la sopa."], e: t("hace → hizo", "hace → hizo", "hace → hizo"), h: t("Ayer mi mamá h…", "Ayer mi mamá h…", "Ayer mi mamá h…") },
          { p: "Hoy nado en el río.", k: V("Ayer nadé en el río."), e: t("nado → nadé", "nado → nadé", "nado → nadé"), h: t("Ayer nad…", "Ayer nad…", "Ayer nad…") },
          { p: "Hoy estoy en casa.", k: ["Ayer estuve en casa."], e: t("estoy → estuve", "estoy → estuve", "estoy → estuve"), h: t("Ayer est…", "Ayer est…", "Ayer est…") },
          { p: "Hoy salgo con mis amigos.", k: ["Ayer salí con mis amigos."], e: t("salgo → salí", "salgo → salí", "salgo → salí"), h: t("Ayer sal…", "Ayer sal…", "Ayer sal…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta una salida de un fin de semana: adónde fuiste y qué hiciste. Pero ese día el lugar estuvo cerrado: di también adónde fuiste después. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Describe a weekend outing: where you went and what you did. But that day the place was closed: also say where you went afterwards. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte um passeio de fim de semana: aonde você foi e o que fez. Mas nesse dia o lugar estava fechado: diga também aonde você foi depois. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["El sábado fui a…", "Pero… estuvo cerrado.", "Después fui a… y comí…"],
      lista: [
        t("El verbo «ir» en pasado: fui o fuimos.", "The verb «ir» in the past: fui or fuimos.", "O verbo «ir» no passado: fui ou fuimos."),
        t("Otro verbo en pasado: comí, hice, llevé…", "Another verb in the past: comí, hice, llevé…", "Outro verbo no passado: comí, hice, llevé…"),
        t("Adónde fuiste después, porque el lugar estuvo cerrado.", "Where you went afterwards, because the place was closed.", "Aonde você foi depois, porque o lugar estava fechado.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
