/* Práctica autónoma · A1 · El puente festivo (adultos · G9 ir a + infinitivo) · estilo libro (dic. 2026)
   Sopa de letras del puente, clasifica (ahora / plan), mezcla de foto / sí o no / chat / armar, transforma (hoy → mañana) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { maleta: U("1779364815236-923ed8e77f5d"), pueblo: U("1780981730518-126593ec063f"), hamaca: U("1773179656433-9b43c389f0c0") };
  var A = {
    maleta: t("Una maleta abierta, llena de ropa", "An open suitcase full of clothes", "Uma mala aberta, cheia de roupa"),
    pueblo: t("Una calle de un pueblo con casas blancas", "A street in a small town with white houses", "Uma rua de uma cidade pequena com casas brancas"),
    hamaca: t("Una hamaca entre dos árboles", "A hammock between two trees", "Uma rede entre duas árvores")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-el-puente-festivo"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás contar tus planes con «voy a» + verbo y preguntar a otra persona «¿qué vas a hacer?».", "By the end, you'll be able to talk about your plans with «voy a» + verb and ask someone «¿qué vas a hacer?».", "Ao terminar, você conseguirá contar os seus planos com «voy a» + verbo e perguntar a outra pessoa «¿qué vas a hacer?»."),
    repaso: [
      t("voy a viajar, vas a viajar, va a viajar", "I'm going to travel, you're going to travel, he/she is going to travel", "vou viajar, você vai viajar, ele vai viajar"),
      t("vamos a viajar, van a viajar", "we're going to travel, they're going to travel", "vamos viajar, eles vão viajar"),
      t("No voy a trabajar el lunes.", "I'm not going to work on Monday.", "Não vou trabalhar na segunda."),
      t("¿Qué vas a hacer este puente?", "What are you going to do on the long weekend?", "O que você vai fazer no feriado prolongado?"),
      t("Va a llover.", "It's going to rain.", "Vai chover.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del puente.", "Find the long-weekend words.", "Encontre as palavras do feriado prolongado."),
        items: [
          { k: "puente", g: t("tres días sin trabajo", "long weekend", "feriado prolongado") },
          { k: "festivo", g: t("día sin trabajo", "public holiday", "feriado") },
          { k: "viajar", g: t("ir a otra ciudad", "to travel", "viajar") },
          { k: "pueblo", g: t("ciudad muy pequeña", "small town", "cidade pequena") },
          { k: "finca", g: t("casa en el campo", "country house", "sítio") },
          { k: "maleta", g: t("para llevar la ropa", "suitcase", "mala") },
          { k: "llover", g: t("cae agua", "to rain", "chover") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Pasa ahora o es un plan? Pon cada frase en su grupo.", "Is it happening now or is it a plan? Put each sentence in its group.", "Acontece agora ou é um plano? Coloque cada frase no seu grupo."),
        grupos: [t("Ahora", "Now", "Agora"), t("Plan", "Plan", "Plano")],
        items: [
          { p: "Voy a descansar.", k: 1, e: t("«Voy a» + verbo: es un plan.", "«Voy a» + verb: it's a plan.", "«Voy a» + verbo: é um plano.") },
          { p: "Descanso en casa.", k: 0, e: t("Presente: pasa ahora.", "Present: it happens now.", "Presente: acontece agora.") },
          { p: "Marta cocina.", k: 0, e: t("Presente: pasa ahora.", "Present: it happens now.", "Presente: acontece agora.") },
          { p: "Vamos a viajar.", k: 1, e: t("«Vamos a» + verbo: es un plan.", "«Vamos a» + verb: it's a plan.", "«Vamos a» + verbo: é um plano.") },
          { p: "Va a llover.", k: 1, e: t("«Va a» + verbo: todavía no llueve.", "«Va a» + verb: it isn't raining yet.", "«Va a» + verbo: ainda não chove.") },
          { p: "Los niños juegan.", k: 0, e: t("Presente: pasa ahora.", "Present: it happens now.", "Presente: acontece agora.") },
          { p: "Van a visitar el pueblo.", k: 1, e: t("«Van a» + verbo: es un plan.", "«Van a» + verb: it's a plan.", "«Van a» + verbo: é um plano.") },
          { p: "Llueve mucho.", k: 0, e: t("Presente: pasa ahora.", "Present: it happens now.", "Presente: acontece agora.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.maleta, alt: A.maleta, p: "Esta persona va a viajar.", k: 0, e: t("Sí: la maleta está llena de ropa.", "Yes: the suitcase is full of clothes.", "Sim: a mala está cheia de roupa.") },
          { tipo: "dialogo", l: [["Marta", "¿Qué vas a hacer este puente?"], ["Óscar", "___ a descansar."]], o: [m("Vas"), m("Voy"), m("Va")], k: 1, e: t("Con «yo»: voy a descansar.", "With «yo»: voy a descansar.", "Com «yo»: voy a descansar.") },
          { tipo: "foto", p: "Aquí voy a descansar.", f: [F.hamaca, F.maleta, F.pueblo], alt: [A.hamaca, A.maleta, A.pueblo], k: 0, e: t("La hamaca es para descansar.", "The hammock is for resting.", "A rede é para descansar.") },
          { tipo: "ordena", p: t("Di que mañana vas a viajar.", "Say that you are going to travel tomorrow.", "Diga que amanhã você vai viajar."), k: ["Mañana voy a viajar.", "Voy a viajar mañana."], x: ["viajo", "vas"], e: t("Voy + a + viajar.", "Voy + a + viajar.", "Voy + a + viajar.") },
          { tipo: "dialogo", l: [["Abuela", "¿Los niños vienen al pueblo?"], ["Marta", "Sí. ___ a visitar a la abuela."]], o: [m("Van"), m("Va"), m("Vamos")], k: 0, e: t("Con «ellos»: van a visitar.", "With «ellos»: van a visitar.", "Com «ellos»: van a visitar.") },
          { tipo: "vf", f: F.pueblo, alt: A.pueblo, p: "En la foto hay una ciudad muy grande.", k: 1, e: t("No: es un pueblo.", "No: it's a small town.", "Não: é uma cidade pequena.") },
          { tipo: "ordena", p: t("Pregunta a un amigo por su plan.", "Ask a friend about their plan.", "Pergunte a um amigo pelo plano dele."), k: "¿Qué vas a hacer?", x: ["voy", "haces"], e: t("Con «tú»: vas a hacer.", "With «tú»: vas a hacer.", "Com «tú»: vas a hacer.") },
          { tipo: "dialogo", l: [["Óscar", "¿Y nosotros?"], ["Marta", "Nosotros ___ a viajar en carro."]], o: [m("van"), m("voy"), m("vamos")], k: 2, e: t("Con «nosotros»: vamos a viajar.", "With «nosotros»: vamos a viajar.", "Com «nosotros»: vamos a viajar.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe la forma de «ir».", "Verb gym. Write the form of «ir».", "Academia de verbos. Escreva a forma de «ir»."),
        items: [
          { p: "Mañana yo ___ a viajar.", k: ["voy"], e: m("yo → voy") },
          { p: "Mañana tú ___ a descansar.", k: ["vas"], e: m("tú → vas") },
          { p: "Mañana Marta ___ a cocinar.", k: ["va"], e: m("ella → va") },
          { p: "Mañana nosotros ___ a caminar.", k: ["vamos"], e: m("nosotros → vamos") },
          { p: "Mañana los niños ___ a jugar.", k: ["van"], e: m("ellos → van") },
          { p: "El lunes yo ___ a trabajar.", k: ["voy"], e: m("yo → voy") },
          { p: "Mañana ___ a llover.", k: ["va"], e: m("va a llover") },
          { p: "¿Tú ___ a leer mañana?", k: ["vas"], e: m("tú → vas") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("De hoy a mañana. Escribe el plan con «ir a».", "From today to tomorrow. Write the plan with «ir a».", "De hoje para amanhã. Escreva o plano com «ir a»."),
        items: [
          { p: "Hoy visito a mi mamá. Mañana…", k: ["Mañana voy a visitar a mi mamá."], e: t("visito → voy a visitar", "visito → voy a visitar", "visito → voy a visitar"), h: t("Mañana voy a…", "Mañana voy a…", "Mañana voy a…") },
          { p: "Hoy comes en la finca. Mañana…", k: ["Mañana vas a comer en la finca."], e: t("comes → vas a comer", "comes → vas a comer", "comes → vas a comer"), h: t("Mañana vas a…", "Mañana vas a…", "Mañana vas a…") },
          { p: "Hoy llueve. Mañana…", k: ["Mañana va a llover."], e: t("llueve → va a llover", "llueve → va a llover", "llueve → va a llover"), h: t("Mañana va a…", "Mañana va a…", "Mañana va a…") },
          { p: "Hoy jugamos fútbol. Mañana…", k: ["Mañana vamos a jugar fútbol."], e: t("jugamos → vamos a jugar", "jugamos → vamos a jugar", "jugamos → vamos a jugar"), h: t("Mañana vamos a…", "Mañana vamos a…", "Mañana vamos a…") },
          { p: "Hoy mis papás viajan. Mañana…", k: ["Mañana mis papás van a viajar.", "Mañana van a viajar.", "Mis papás van a viajar mañana."], e: t("viajan → van a viajar", "viajan → van a viajar", "viajan → van a viajar"), h: t("Mañana mis papás van a…", "Mañana mis papás van a…", "Mañana mis papás van a…") },
          { p: "Hoy duermo en el pueblo. Mañana…", k: ["Mañana voy a dormir en el pueblo."], e: t("duermo → voy a dormir", "duermo → voy a dormir", "duermo → voy a dormir"), h: t("Mañana voy a…", "Mañana voy a…", "Mañana voy a…") },
          { p: "Hoy viajas. Mañana…", k: V("Mañana vas a viajar."), e: t("viajas → vas a viajar", "viajas → vas a viajar", "viajas → vas a viajar"), h: t("Mañana vas a…", "Mañana vas a…", "Mañana vas a…") },
          { p: "Hoy comemos en casa. Mañana…", k: V("Mañana vamos a comer en casa."), e: t("comemos → vamos a comer", "comemos → vamos a comer", "comemos → vamos a comer"), h: t("Mañana vamos a…", "Mañana vamos a…", "Mañana vamos a…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta a un amigo tu plan para el próximo puente: adónde vas a ir, con quién y qué vas a hacer. Pero el lunes va a llover todo el día: di también qué vas a hacer ese día. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tell a friend your plan for the next long weekend: where you are going to go, who with and what you are going to do. But on Monday it is going to rain all day: also say what you are going to do that day. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte a um amigo o seu plano para o próximo feriado prolongado: aonde você vai, com quem e o que vai fazer. Mas na segunda vai chover o dia todo: diga também o que você vai fazer nesse dia. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Este puente voy a ir a…", "Voy a… con…", "El lunes va a llover: voy a…"],
      lista: [
        t("Adónde vas a ir y con quién: «voy a ir a…».", "Where you are going and who with: «voy a ir a…».", "Aonde você vai e com quem: «voy a ir a…»."),
        t("Qué vas a hacer: «voy a…», «vamos a…».", "What you are going to do: «voy a…», «vamos a…».", "O que você vai fazer: «voy a…», «vamos a…»."),
        t("Qué vas a hacer el lunes, porque va a llover.", "What you are going to do on Monday, because it is going to rain.", "O que você vai fazer na segunda, porque vai chover.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
