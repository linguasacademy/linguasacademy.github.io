/* Práctica autónoma · C2 · ¡Qué maravilla! (adultos · G41 ironía y humor: decir lo contrario, como si / ni que + subjuntivo, fórmulas irónicas, mamar gallo) · estilo libro (dic. 2026)
   Crucigrama de expresiones, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (literal → irónico) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { lluvia: U("1513172128806-2d00531a9f20"), chat: U("1758525225276-7e13bce4569a"), amigos: U("1582298538104-fe2e74c27f59"), sombrilla: U("1519692933481-e162a57d6721"), vela: U("1601922046210-41e129a3e64a") };
  var A = {
    lluvia: t("Tres personas con sombrillas bajo la lluvia", "Three people with umbrellas in the rain", "Três pessoas com guarda-chuvas na chuva"),
    chat: t("Dos mujeres se ríen mirando el celular", "Two women laughing at their phones", "Duas mulheres rindo olhando o celular"),
    amigos: t("Amigos que se ríen y chocan las manos", "Friends laughing and high-fiving", "Amigos rindo e batendo as mãos"),
    sombrilla: t("Un hombre con sombrilla en una calle de noche", "A man with an umbrella on a street at night", "Um homem de guarda-chuva numa rua à noite"),
    vela: t("Una vela encendida en la oscuridad", "A lit candle in the dark", "Uma vela acesa no escuro")
  };

  (window.PRACTICA = window.PRACTICA || {})["c2-que-maravilla"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "opiniones",
    objetivo: t("Al terminar, podrás entender y usar la ironía: decir lo contrario con el tono justo, «como si» y «ni que» + subjuntivo, y fórmulas como «lo que faltaba» o «sí, cómo no».", "By the end, you'll be able to understand and use irony: saying the opposite with the right tone, «como si» and «ni que» + subjunctive, and formulas like «lo que faltaba» or «sí, cómo no».", "Ao terminar, você conseguirá entender e usar a ironia: dizer o contrário com o tom certo, «como si» e «ni que» + subjuntivo, e fórmulas como «lo que faltaba» ou «sí, cómo no»."),
    repaso: [
      t("¡Qué maravilla! (se fue la luz) · ¡Tan puntual! (llegó tarde)", "¡Qué maravilla! (the power's out) · ¡Tan puntual! (he's late)", "¡Qué maravilla! (acabou a luz) · ¡Tan puntual! (chegou atrasado)"),
      t("Habla como si fuera el jefe. · Me miró como si le hubiera robado algo.", "He talks as if he were the boss. · She looked at me as if I'd stolen something.", "Fala como se fosse o chefe. · Me olhou como se eu tivesse roubado algo."),
      t("¡Ni que fuera millonario! = no lo soy, no exageres.", "¡Ni que fuera millonario! = it's not as if I were a millionaire.", "¡Ni que fuera millonario! = até parece que sou milionário."),
      t("Lo que faltaba · Sí, cómo no · ¡Uy, qué miedo! · ¡Ah, bueno!", "Just what I needed · Yeah, right · Oh, I'm so scared · Oh, great", "Só faltava essa · Ah, tá bom · Nossa, que medo · Ah, ótimo"),
      t("mamar gallo = tomar el pelo (Colombia, Venezuela)", "mamar gallo = to tease, pull someone's leg (Colombia, Venezuela)", "mamar gallo = zoar, tirar sarro (Colômbia, Venezuela)")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la ironía.", "Complete the irony crossword.", "Complete as palavras cruzadas da ironia."),
        items: [
          { k: "ironia", c: "Decir lo contrario de lo que se piensa, confiando en que el otro lo entienda." },
          { k: "sarcasmo", c: "Ironía con mala intención, que busca herir o burlarse." },
          { k: "faltaba", c: "«¡Lo que ___!»: otro problema más." },
          { k: "gallo", c: "Mamar ___: tomar el pelo, en Colombia." },
          { k: "tono", c: "Lo que más delata la ironía al hablar." },
          { k: "maravilla", c: "«¡Qué ___!», dicho cuando se va la luz." },
          { k: "descifrar", c: "Entender un mensaje escondido o en clave." },
          { k: "ofensa", c: "Lo que puede ser una broma para un desconocido." },
          { k: "fuera", c: "«¡Ni que ___ millonario!»" }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.lluvia, alt: A.lluvia, p: "Alguien dice aquí «¡Qué día tan soleado!». Es ironía.", k: 0, e: t("Sí: llueve, así que dice lo contrario.", "Yes: it's raining, so it's the opposite.", "Sim: está chovendo, então é o contrário.") },
          { tipo: "dialogo", l: [["Jefe", "Mañana le doy el aumento, sin falta."], ["Empleada", "Sí, cómo ___. Como el año pasado."]], o: [m("no"), m("sí"), m("nada")], k: 0, e: t("«Sí, cómo no» con tono seco = no le creo.", "«Sí, cómo no» in a dry tone = I don't believe you.", "«Sí, cómo no» com tom seco = não acredito.") },
          { tipo: "foto", p: "Se fue la luz: «¡Qué maravilla!».", f: [F.amigos, F.vela, F.chat], alt: [A.amigos, A.vela, A.chat], k: 1, e: t("La vela: no hay luz.", "The candle: there's no power.", "A vela: não há luz.") },
          { tipo: "ordena", p: t("Tu vecino se cree el dueño del edificio. Dilo con ironía.", "Your neighbour thinks he owns the building. Say it ironically.", "Seu vizinho se acha o dono do prédio. Diga com ironia."), k: "Habla como si fuera el dueño.", x: ["era", "es"], e: t("como si + imperfecto de subjuntivo.", "como si + imperfect subjunctive.", "como si + imperfeito do subjuntivo.") },
          { tipo: "vf", f: F.amigos, alt: A.amigos, p: "Entre estos amigos, mamar gallo es casi una caricia.", k: 0, e: t("Sí: entre amigos hay confianza.", "Yes: friends trust each other.", "Sim: entre amigos há confiança.") },
          { tipo: "dialogo", l: [["Camilo", "Me quedan cinco minutos para entregar y se cayó el internet."], ["Paula", "¡Uy, lo que ___!"]], o: [m("faltaba"), m("falta"), m("faltó")], k: 0, e: t("«Lo que faltaba» = otro problema más.", "«Lo que faltaba» = just what I needed.", "«Lo que faltaba» = só faltava essa.") },
          { tipo: "foto", p: "«¡Tan seco que está el día!»", f: [F.sombrilla, F.amigos, F.vela], alt: [A.sombrilla, A.amigos, A.vela], k: 0, e: t("La calle mojada con lluvia.", "The wet street in the rain.", "A rua molhada na chuva.") },
          { tipo: "ordena", p: t("No exageres: no eres tan importante.", "Don't overdo it: you're not that important.", "Não exagere: você não é tão importante."), k: "¡Ni que fueras el presidente!", x: ["eres", "seas"], e: t("ni que + imperfecto de subjuntivo.", "ni que + imperfect subjunctive.", "ni que + imperfeito do subjuntivo.") },
          { tipo: "vf", f: F.chat, alt: A.chat, p: "En un chat, sin tono de voz, la ironía se entiende siempre.", k: 1, e: t("No: sin tono es fácil malinterpretarla.", "No: without tone it's easy to misread.", "Não: sem tom é fácil interpretar mal.") },
          { tipo: "ordena", pista: "e", k: ["Ni que fuera tan difícil.", "Ni que fuera tan difícil", "¡Ni que fuera tan difícil!"], e: t("ni que + fuera.", "ni que + fuera.", "ni que + fuera.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["¡Qué maravilla, otra vez sin agua!", "Qué maravilla, otra vez sin agua", "¡Qué maravilla! Otra vez sin agua."], e: t("Ironía: dice lo contrario.", "Irony: the opposite.", "Ironia: o contrário.") },
          { tipo: "ordena", pista: "e", k: "Me miró como si me hubiera visto antes.", x: ["había", "viera"], e: t("como si + pluscuamperfecto de subjuntivo.", "como si + pluperfect subjunctive.", "como si + mais-que-perfeito do subjuntivo.") },
          { tipo: "dialogo", l: [["Hermano", "¡Le voy a contar a mamá!"], ["Hermana", "¡Uy, qué ___! Estoy temblando."]], o: [m("miedo"), m("susto"), m("pena")], k: 0, e: t("«¡Uy, qué miedo!» = no me asustas.", "«¡Uy, qué miedo!» = you don't scare me.", "«¡Uy, qué miedo!» = não me assusta.") },
          { tipo: "ordena", pista: "e", k: "Deja de mamarme gallo, que es en serio.", x: ["mamando", "broma"], p: t("Expresión colombiana: tomar del pelo. Después de «deja de», infinitivo con pronombre.", "Colombian expression: to tease. After «deja de», infinitive + pronoun.", "Expressão colombiana: zoar. Depois de «deja de», infinitivo + pronome."), e: t("mamar gallo = tomar el pelo.", "mamar gallo = to tease.", "mamar gallo = zoar.") },
          { tipo: "dialogo", l: [["Locutora", "¿Y el estudio qué encontró?"], ["Invitado", "Que el sarcasmo aumentaba la creatividad, pero también el ___."]], o: [m("conflicto"), m("cariño"), m("silencio")], k: 0, e: t("Más creatividad y más conflicto.", "More creativity and more conflict.", "Mais criatividade e mais conflito.") },
          { tipo: "ordena", pista: "e", k: ["Sí, claro, y yo soy la reina de Inglaterra.", "Sí, claro, y yo soy la reina de Inglaterra"], e: t("Hipérbole irónica: no te creo.", "Ironic hyperbole: I don't believe you.", "Hipérbole irônica: não acredito.") },
          { tipo: "ordena", pista: "e", k: "Gasta como si tuviera una mina de oro.", x: ["tiene", "tenga"], p: t("Después de «como si», imperfecto de subjuntivo.", "After «como si», imperfect subjunctive.", "Depois de «como si», imperfeito do subjuntivo."), e: t("como si + tuviera.", "como si + tuviera.", "como si + tuviera.") },
          { tipo: "ordena", pista: "e", k: ["Lo que faltaba: ahora llueve.", "Lo que faltaba: ahora llueve", "Lo que faltaba, ahora llueve."], e: t("«Lo que faltaba» = otro problema.", "«Lo que faltaba» = just what I needed.", "«Lo que faltaba» = só faltava essa.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo con ironía: usa «como si» o «ni que».", "Say it ironically: use «como si» or «ni que».", "Diga com ironia: use «como si» ou «ni que»."),
        items: [
          { p: "No es millonario, pero gasta muchísimo. (como si)", k: ["Gasta como si fuera millonario.", "Gasta como si fuera millonario", "Gasta como si fuese millonario."], e: t("como si + fuera", "como si + fuera", "como si + fuera"), h: t("Gasta como si fu…", "Gasta como si fu…", "Gasta como si fu…") },
          { p: "No soy tu empleado. (ni que)", k: ["¡Ni que fuera tu empleado!", "Ni que fuera tu empleado", "Ni que fuera tu empleado!", "¡Ni que fuese tu empleado!"], e: t("ni que + fuera", "ni que + fuera", "ni que + fuera"), h: t("¡Ni que fu…", "¡Ni que fu…", "¡Ni que fu…") },
          { p: "No vio un fantasma, pero tiene esa cara. (como si)", k: ["Tiene cara como si hubiera visto un fantasma.", "Tiene cara como si hubiera visto un fantasma", "Tiene una cara como si hubiera visto un fantasma.", "Parece como si hubiera visto un fantasma."], e: t("como si + hubiera visto", "como si + hubiera visto", "como si + hubiera visto"), h: t("…como si hubiera vis…", "…como si hubiera vis…", "…como si hubiera vis…") },
          { p: "No tienes cinco años. (ni que)", k: ["¡Ni que tuvieras cinco años!", "Ni que tuvieras cinco años", "Ni que tuvieras cinco años!", "¡Ni que tuvieses cinco años!"], e: t("ni que + tuvieras", "ni que + tuvieras", "ni que + tuvieras"), h: t("¡Ni que tuv…", "¡Ni que tuv…", "¡Ni que tuv…") },
          { p: "No pasó nada, según él. (como si)", k: ["Actúa como si no hubiera pasado nada.", "Actúa como si no hubiera pasado nada", "Sigue como si no hubiera pasado nada.", "Como si no hubiera pasado nada."], e: t("como si + no hubiera pasado", "como si + no hubiera pasado", "como si + no hubiera pasado"), h: t("…como si no hubiera…", "…como si no hubiera…", "…como si no hubiera…") },
          { p: "No es tan difícil. (ni que)", k: ["¡Ni que fuera tan difícil!", "Ni que fuera tan difícil", "Ni que fuera tan difícil!"], e: t("ni que + fuera", "ni que + fuera", "ni que + fuera"), h: t("¡Ni que fu… tan…", "¡Ni que fu… tan…", "¡Ni que fu… tan…") },
          { p: "No sabe de todo, pero habla así. (como si)", k: ["Habla como si supiera de todo.", "Habla como si supiera de todo", "Habla como si lo supiera todo.", "Habla como si supiese de todo."], e: t("como si + supiera", "como si + supiera", "como si + supiera"), h: t("Habla como si sup…", "Habla como si sup…", "Habla como si sup…") },
          { p: "No vamos a la guerra. (ni que)", k: ["¡Ni que fuéramos a la guerra!", "Ni que fuéramos a la guerra", "Ni que fuéramos a la guerra!", "¡Ni que fuésemos a la guerra!"], e: t("ni que + fuéramos", "ni que + fuéramos", "ni que + fuéramos"), h: t("¡Ni que fué…", "¡Ni que fué…", "¡Ni que fué…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe una reseña irónica de un servicio que te hizo pasar un mal rato. Imprevisto: la empresa te responde muy amable y te ofrece una compensación. Contéstale: decide si sigues con la ironía o cambias de tono, y que se note. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, grábalo al entregar.", "Write an ironic review of a service that gave you a hard time. Unexpected turn: the company replies very kindly and offers you compensation. Answer: decide whether you keep the irony or change your tone, and make it show. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, record it when you hand it in.", "Escreva uma resenha irônica de um serviço que fez você passar um mau bocado. Imprevisto: a empresa responde muito gentil e oferece uma compensação. Responda: decida se continua com a ironia ou muda de tom, e que isso fique claro. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, grave ao entregar."),
      ruta: ["¡Qué maravilla de…!", "…como si…", "Sí, cómo no.", "¡Ni que fuera…!", "Lo que faltaba:…", "Muy amables… aunque, claro, ni que fuera…"],
      lista: [
        t("«como si» + subjuntivo.", "«como si» + subjunctive.", "«como si» + subjuntivo."),
        t("«ni que» + subjuntivo.", "«ni que» + subjunctive.", "«ni que» + subjuntivo."),
        t("Una fórmula irónica: «¡qué maravilla!», «sí, cómo no», «lo que faltaba».", "An ironic formula: «¡qué maravilla!», «sí, cómo no», «lo que faltaba».", "Uma fórmula irônica: «¡qué maravilla!», «sí, cómo no», «lo que faltaba»."),
        t("Tu respuesta a la compensación, con el tono que elijas.", "Your reply to the compensation, in the tone you choose.", "A sua resposta à compensação, com o tom que você escolher.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
