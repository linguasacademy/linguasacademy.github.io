/* Práctica autónoma · A1 · Los domingos de ciclovía (adultos · G4 + G7 presente) · estilo libro (dic. 2026)
   Crucigrama de verbos, clasifica (¿quién?), mezcla de foto / sí o no / chat / armar, transforma (persona + verbo → frase) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { avenida: U("1631726412042-46e2ec29385b"), patines: U("1793032918976-11eabf497ed3"), ciudad: U("1588777930357-fb171e43f7ae") };
  var A = {
    avenida: t("Personas en bicicleta por una avenida con árboles", "People on bikes along an avenue with trees", "Pessoas de bicicleta por uma avenida com árvores"),
    patines: t("Tres personas patinan por una calle", "Three people skate along a street", "Três pessoas patinam por uma rua"),
    ciudad: t("Muchas bicicletas en una calle de la ciudad", "Many bikes on a city street", "Muitas bicicletas numa rua da cidade")
  };

  (window.PRACTICA = window.PRACTICA || {})["a1-los-domingos-de-ciclovia"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás contar qué haces tú y qué hace la gente un domingo, con verbos en presente.", "By the end, you'll be able to say what you and other people do on a Sunday, with verbs in the present tense.", "Ao terminar, você conseguirá contar o que você e as pessoas fazem num domingo, com verbos no presente."),
    repaso: [
      t("montar: monto, montas, monta, montamos, montan", "montar: I ride, you ride, he/she rides, we ride, they ride", "montar: eu ando, você anda, ele anda, nós andamos, eles andam"),
      t("comer: como, comes, come, comemos, comen", "comer: I eat, you eat, he/she eats, we eat, they eat", "comer: eu como, você come, ele come, nós comemos, eles comem"),
      t("vivir: vivo, vives, vive, vivimos, viven", "vivir: I live, you live, he/she lives, we live, they live", "vivir: eu moro, você mora, ele mora, nós moramos, eles moram"),
      t("ir: voy, vas, va, vamos, van · Voy al parque.", "ir: I go, you go, he/she goes, we go, they go · I go to the park.", "ir: eu vou, você vai, ele vai, nós vamos, eles vão · Vou ao parque."),
      t("hacer: hago · salir: salgo", "hacer: I do · salir: I go out", "hacer: eu faço · salir: eu saio")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con el verbo en presente.", "Complete the crossword with the verb in the present tense.", "Complete as palavras cruzadas com o verbo no presente."),
        items: [
          { k: "monto", c: "Yo ___ en bicicleta. (montar)" },
          { k: "trotas", c: "¿Tú ___ los domingos? (trotar)" },
          { k: "patina", c: "Mi amiga ___ muy bien. (patinar)" },
          { k: "comemos", c: "Nosotros ___ fruta. (comer)" },
          { k: "viven", c: "Mis papás ___ en Bogotá. (vivir)" },
          { k: "vendo", c: "Yo ___ jugo. (vender)" },
          { k: "salgo", c: "Yo ___ a las siete. (salir)" },
          { k: "vamos", c: "Nosotros ___ al parque. (ir)" }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Quién lo hace? Pon cada verbo en su grupo.", "Who does it? Put each verb in its group.", "Quem faz isso? Coloque cada verbo no seu grupo."),
        grupos: [m("yo"), m("él / ella"), m("nosotros"), m("ellos")],
        items: [
          { p: "camino", k: 0, e: t("-o: yo.", "-o: yo (I).", "-o: yo (eu).") },
          { p: "trota", k: 1, e: t("-a: él o ella.", "-a: he or she.", "-a: ele ou ela.") },
          { p: "tomamos", k: 2, e: t("-amos: nosotros.", "-amos: we.", "-amos: nós.") },
          { p: "venden", k: 3, e: t("-en: ellos.", "-en: they.", "-en: eles.") },
          { p: "vive", k: 1, e: t("-e: él o ella.", "-e: he or she.", "-e: ele ou ela.") },
          { p: "salgo", k: 0, e: t("salir, con «yo»: salgo.", "salir, with «yo»: salgo.", "salir, com «yo»: salgo.") },
          { p: "patinan", k: 3, e: t("-an: ellos.", "-an: they.", "-an: eles.") },
          { p: "vivimos", k: 2, e: t("-imos: nosotros.", "-imos: we.", "-imos: nós.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.patines, alt: A.patines, p: "Las personas patinan en la calle.", k: 0, e: t("Sí: tienen patines.", "Yes: they are on skates.", "Sim: estão de patins.") },
          { tipo: "dialogo", l: [["Luis", "¿Qué haces los domingos?"], ["Ana", "___ a la ciclovía con mi hermana."]], o: [m("Vas"), m("Voy"), m("Va")], k: 1, e: t("Con «yo»: voy.", "With «yo»: voy.", "Com «yo»: voy.") },
          { tipo: "foto", p: "La gente monta en bicicleta por una avenida con árboles.", f: [F.patines, F.ciudad, F.avenida], alt: [A.patines, A.ciudad, A.avenida], k: 2, e: t("Hay árboles grandes y bicicletas.", "There are big trees and bikes.", "Há árvores grandes e bicicletas.") },
          { tipo: "ordena", p: t("Di qué haces tú los domingos.", "Say what you do on Sundays.", "Diga o que você faz aos domingos."), k: ["Los domingos monto en bicicleta.", "Monto en bicicleta los domingos."], x: ["monta", "en"], e: t("Con «yo»: monto. «Los domingos», sin «en».", "With «yo»: monto. «Los domingos», no «en».", "Com «yo»: monto. «Los domingos», sem «en».") },
          { tipo: "vf", f: F.ciudad, alt: A.ciudad, p: "La gente patina.", k: 1, e: t("No: montan en bicicleta.", "No: they ride bikes.", "Não: andam de bicicleta.") },
          { tipo: "dialogo", l: [["Marta", "¿Ustedes toman jugo después?"], ["Jorge", "Sí, ___ jugo de mango."]], o: [m("tomamos"), m("toman"), m("tomo")], k: 0, e: t("Nosotros: tomamos.", "We: tomamos.", "Nós: tomamos.") },
          { tipo: "ordena", p: t("Pregunta a un amigo si trota.", "Ask a friend if they jog.", "Pergunte a um amigo se ele corre."), k: "¿Tú trotas por la mañana?", x: ["trota", "haces"], e: t("Con «tú»: trotas. La pregunta no necesita otra palabra.", "With «tú»: trotas. The question needs no extra word.", "Com «tú»: trotas. A pergunta não precisa de outra palavra.") },
          { tipo: "dialogo", l: [["Sara", "¿A qué hora sales de tu casa?"], ["Pablo", "___ a las ocho."]], o: [m("Sale"), m("Sales"), m("Salgo")], k: 2, e: t("Con «yo»: salgo.", "With «yo»: salgo.", "Com «yo»: salgo.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe el verbo en su forma.", "Verb gym. Write the verb in its form.", "Academia de verbos. Escreva o verbo na sua forma."),
        items: [
          { p: "(montar) Mi hermana ___ en bicicleta.", k: ["monta"], e: m("ella → monta") },
          { p: "(trotar) Yo ___ por la mañana.", k: ["troto"], e: m("yo → troto") },
          { p: "(comer) Mis amigos ___ fruta.", k: ["comen"], e: m("ellos → comen") },
          { p: "(patinar) Ana ___ en la calle.", k: ["patina"], e: m("ella → patina") },
          { p: "(vivir) Yo ___ en Bogotá.", k: ["vivo"], e: m("yo → vivo") },
          { p: "(ir) Tú ___ a la ciclovía.", k: ["vas"], e: m("tú → vas") },
          { p: "(salir) Mi mamá ___ a las ocho.", k: ["sale"], e: m("ella → sale") },
          { p: "(vender) Ellos ___ jugo.", k: ["venden"], e: m("ellos → venden") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase con el verbo en presente.", "Write the sentence with the verb in the present tense.", "Escreva a frase com o verbo no presente."),
        items: [
          { p: "yo · montar en bicicleta", k: ["Monto en bicicleta.", "Yo monto en bicicleta.", "Monto en bicicleta", "Yo monto en bicicleta"], e: t("yo → -o: monto", "yo → -o: monto", "yo → -o: monto"), h: t("Mont…", "Mont…", "Mont…") },
          { p: "mi hermano · trotar", k: ["Mi hermano trota.", "Mi hermano trota"], e: t("él → -a: trota", "he → -a: trota", "ele → -a: trota"), h: t("Mi hermano trot…", "Mi hermano trot…", "Mi hermano trot…") },
          { p: "nosotros · tomar jugo", k: ["Tomamos jugo.", "Nosotros tomamos jugo."], e: t("nosotros → -amos: tomamos", "nosotros → -amos: tomamos", "nosotros → -amos: tomamos"), h: t("Tom…", "Tom…", "Tom…") },
          { p: "mis amigos · patinar", k: ["Mis amigos patinan.", "Mis amigos patinan"], e: t("ellos → -an: patinan", "they → -an: patinan", "eles → -an: patinan"), h: t("Mis amigos patin…", "Mis amigos patin…", "Mis amigos patin…") },
          { p: "tú · vivir en Bogotá", k: ["Vives en Bogotá.", "Tú vives en Bogotá.", "Vives en Bogotá", "Tú vives en Bogotá"], e: t("tú → -es: vives", "you → -es: vives", "você (tú) → -es: vives"), h: t("Viv…", "Viv…", "Viv…") },
          { p: "yo · ir al parque", k: ["Voy al parque.", "Yo voy al parque.", "Voy al parque", "Yo voy al parque"], e: t("ir, con «yo»: voy", "ir, with «yo»: voy", "ir, com «yo»: voy"), h: t("V…", "V…", "V…") },
          { p: "yo · salir a las ocho", k: ["Salgo a las ocho.", "Yo salgo a las ocho.", "Salgo a las ocho", "Yo salgo a las ocho"], e: t("salir, con «yo»: salgo", "salir, with «yo»: salgo", "salir, com «yo»: salgo"), h: t("Sal…", "Sal…", "Sal…") },
          { p: "mi mamá · vender jugo", k: ["Mi mamá vende jugo.", "Mi mamá vende jugo"], e: t("ella → -e: vende", "she → -e: vende", "ela → -e: vende"), h: t("Mi mamá vend…", "Mi mamá vend…", "Mi mamá vend…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta tu domingo: qué haces tú por la mañana y qué hace otra persona de tu familia. Pero este domingo llueve mucho y no sales: di también qué haces en casa. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Describe your Sunday: what you do in the morning and what someone else in your family does. But this Sunday it rains a lot and you don't go out: also say what you do at home. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte o seu domingo: o que você faz de manhã e o que outra pessoa da sua família faz. Mas neste domingo chove muito e você não sai: diga também o que faz em casa. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Los domingos por la mañana…", "Mi… (mamá, hermano, amiga)…", "Si llueve, en casa…"],
      lista: [
        t("Un verbo con «yo»: -o (monto, como, salgo…).", "A verb with «yo»: -o (monto, como, salgo…).", "Um verbo com «yo»: -o (monto, como, salgo…)."),
        t("Un verbo de otra persona: -a o -e (trota, lee…).", "A verb for another person: -a or -e (trota, lee…).", "Um verbo de outra pessoa: -a ou -e (trota, lee…)."),
        t("Qué haces en casa, porque llueve.", "What you do at home, because it rains.", "O que você faz em casa, porque chove.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
