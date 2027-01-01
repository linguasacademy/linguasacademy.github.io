/* Práctica autónoma · B1 · Yo pensé que ya sabías (adultos · sabía/supe, conocía/conocí, quería/quise, podía/pude) · contexto nuevo: dos compañeros que prepararon la misma presentación · estilo libro (ene. 2027) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-yo-pense-que-ya-sabias"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Al terminar, podrás aclarar un malentendido: qué sabías, cómo lo supiste y qué hiciste.", "By the end, you'll be able to clear up a misunderstanding: what you knew, how you found out and what you did.", "Ao terminar, você conseguirá esclarecer um mal-entendido: o que sabia, como ficou sabendo e o que fez."),
    repaso: [
      t("Yo pensé que ya sabías.", "I thought you already knew.", "Eu achei que você já sabia."),
      t("Lo supe ayer.", "I found out yesterday.", "Fiquei sabendo ontem."),
      t("Lo di por hecho.", "I took it for granted.", "Dei como certo."),
      t("No quise contestar.", "I refused to answer.", "Não quis responder."),
      t("Cuando llegué, ya había empezado.", "When I arrived, it had already started.", "Quando cheguei, já tinha começado.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras.", "Find the words.", "Encontre as palavras."),
        items: [
          { k: "malentendido", g: t("los dos entendieron cosas distintas", "misunderstanding", "mal-entendido") },
          { k: "culpa", g: t("ser el responsable de algo malo", "fault", "culpa") },
          { k: "noticia", g: t("algo nuevo que te cuentan", "news", "notícia") },
          { k: "sorpresa", g: t("algo que no esperas", "surprise", "surpresa") },
          { k: "ceremonia", g: t("un acto serio, con discursos", "ceremony", "cerimônia") },
          { k: "avisar", g: t("decir algo antes de que pase", "to let someone know", "avisar") },
          { k: "aclarar", g: t("explicar para que se entienda", "to clear up", "esclarecer") },
          { k: "ofenderse", g: t("sentir que te trataron mal", "to take offence", "ofender-se") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Dos compañeros hicieron la misma presentación. Une las dos partes.", "Two colleagues made the same presentation. Match the two halves.", "Dois colegas fizeram a mesma apresentação. Una as duas partes."),
        pares: [
          ["Dani leyó el correo y así", t("supo quién era la clienta.", "supo quién era la clienta.", "supo quién era la clienta.")],
          ["Sofi no contestó porque", t("no sabía que era urgente.", "no sabía que era urgente.", "no sabía que era urgente.")],
          ["Los dos llegaron a la sala y", t("se conocieron ese mismo día.", "se conocieron ese mismo día.", "se conocieron ese mismo día.")],
          ["Dani llamó tres veces, pero", t("ella no quiso hablar.", "ella no quiso hablar.", "ella no quiso hablar.")],
          ["El computador falló y", t("no pudieron mostrar nada.", "no pudieron mostrar nada.", "no pudieron mostrar nada.")],
          ["Cuando entró la clienta,", t("ya habían empezado a discutir.", "ya habían empezado a discutir.", "ya habían empezado a discutir.")]
        ]
      },
      {
        tipo: "completa",
        consigna: t("Sofi lo cuenta en la casa. Escribe el verbo en pasado.", "Sofi tells the story at home. Write the verb in the past.", "A Sofi conta em casa. Escreva o verbo no passado."),
        items: [
          { p: "Yo no ___ que Dani tenía el mismo tema. (saber)", k: ["sabía", "sabia"], e: t("Ya estaba en su cabeza, o no estaba: «sabía».", "It was already in their head, or not: «sabía».", "Já estava na cabeça, ou não: «sabía»."), h: t("-ía", "-ía", "-ía") },
          { p: "Lo ___ cuando él abrió su archivo. (yo, saber)", k: ["supe"], e: t("Recibió la noticia en ese momento: «supe».", "The news arrived at that moment: «supe».", "A notícia chegou naquele momento: «supe»."), h: t("sup-", "sup-", "sup-") },
          { p: "Ese día ___ a la clienta: es muy seria. (yo, conocer)", k: ["conocí", "conoci"], e: t("Fue la primera vez: «conocí».", "It was the first time: «conocí».", "Foi a primeira vez: «conocí»."), h: t("-í", "-í", "-í") },
          { p: "Dani ya la ___ de otra empresa. (conocer)", k: ["conocía", "conocia"], e: t("Ya era conocida: «conocía».", "He already knew her: «conocía».", "Já a conhecia: «conocía»."), h: t("-ía", "-ía", "-ía") },
          { p: "Él ___ explicar el error tres veces, pero nadie lo oyó. (querer)", k: ["quiso"], e: t("Lo intentó, o se negó: «quise», «no quise».", "They tried, or refused: «quise», «no quise».", "Tentou, ou se negou: «quise», «no quise»."), h: t("quis-", "quis-", "quis-") },
          { p: "Trabajamos hasta tarde y ___ arreglarlo. (nosotros, poder)", k: ["pudimos"], e: t("Lo logró, o no, esa vez: «pude».", "It worked, or not, that time: «pude».", "Conseguiu, ou não, daquela vez: «pude»."), h: t("pud-", "pud-", "pud-") },
          { p: "Yo estaba cansada: solo ___ dormir. (querer)", k: ["quería", "queria"], e: t("Eran ganas, no una acción: «quería».", "It was a wish, not an action: «quería».", "Era vontade, não uma ação: «quería»."), h: t("-ía", "-ía", "-ía") },
          { p: "La jefa dijo que ya nos ___ avisado. (haber)", k: ["había", "habia"], e: t("Pasó antes que lo otro: «había» + participio.", "It happened before the other thing: «había» + participle.", "Aconteceu antes do resto: «había» + particípio."), h: t("hab-", "hab-", "hab-") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Di lo mismo con el verbo entre paréntesis.", "Say the same with the verb in brackets.", "Diga o mesmo com o verbo entre parênteses."),
        items: [
          { p: "Me enteré el lunes. (saber)", k: ["Lo supe el lunes.", "El lunes lo supe.", "Yo lo supe el lunes."], e: t("Recibió la noticia en ese momento: «supe».", "The news arrived at that moment: «supe».", "A notícia chegou naquele momento: «supe»."), h: m("Lo…") },
          { p: "Ella se negó a contestar. (querer)", k: ["Ella no quiso contestar.", "No quiso contestar."], e: t("Lo intentó, o se negó: «quise», «no quise».", "They tried, or refused: «quise», «no quise».", "Tentou, ou se negou: «quise», «no quise»."), h: m("Ella no…") },
          { p: "Logré entrar a las ocho. (poder)", k: ["Pude entrar a las ocho.", "Yo pude entrar a las ocho.", "A las ocho pude entrar."], e: t("Lo logró, o no, esa vez: «pude».", "It worked, or not, that time: «pude».", "Conseguiu, ou não, daquela vez: «pude»."), h: m("Pude…") },
          { p: "Vi a Dani por primera vez en marzo. (conocer)", k: ["Conocí a Dani en marzo.", "Yo conocí a Dani en marzo.", "En marzo conocí a Dani.", "A Dani lo conocí en marzo."], e: t("Fue la primera vez: «conocí».", "It was the first time: «conocí».", "Foi a primeira vez: «conocí»."), h: m("Conocí a…") },
          { p: "Intenté llamarte. (querer)", k: ["Quise llamarte.", "Te quise llamar.", "Yo quise llamarte."], e: t("Lo intentó, o se negó: «quise», «no quise».", "They tried, or refused: «quise», «no quise».", "Tentou, ou se negou: «quise», «no quise»."), h: m("Quise…") },
          { p: "No tenía idea de la fecha. (saber)", k: ["No sabía la fecha.", "Yo no sabía la fecha."], e: t("Ya estaba en su cabeza, o no estaba: «sabía».", "It was already in their head, or not: «sabía».", "Já estava na cabeça, ou não: «sabía»."), h: m("No…") },
          { p: "Llegué. La reunión terminó antes. (cuando, haber)", k: ["Cuando llegué, la reunión ya había terminado.", "Cuando llegué, la reunión había terminado.", "Cuando llegué, ya había terminado la reunión.", "La reunión ya había terminado cuando llegué."], e: t("Pasó antes que lo otro: «había» + participio.", "It happened before the other thing: «había» + participle.", "Aconteceu antes do resto: «había» + particípio."), h: m("Cuando llegué,…") },
          { p: "Tenía ganas de irme. (querer)", k: ["Quería irme.", "Me quería ir.", "Yo quería irme."], e: t("Eran ganas, no una acción: «quería».", "It was a wish, not an action: «quería».", "Era vontade, não uma ação: «quería»."), h: m("Quería…") }
        ]
      }
    ],
    reto: {
      consigna: t("La clienta te escribe: «Recibí dos presentaciones iguales. ¿Ustedes no hablan?». Contéstale: aclara qué sabías, cómo lo supiste y qué van a hacer. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "The client writes to you: «Recibí dos presentaciones iguales. ¿Ustedes no hablan?». Reply: explain what you knew, how you found out and what you will do. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "A cliente escreve a você: «Recibí dos presentaciones iguales. ¿Ustedes no hablan?». Responda: esclareça o que você sabia, como ficou sabendo e o que vão fazer. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Quería aclararle algo: yo no sabía que…", "Lo supe cuando…", "Quise…, pero…"],
      lista: [
        t("Qué sabías y qué no.", "What you knew and what you didn't.", "O que você sabia e o que não."),
        t("Cómo y cuándo lo supiste.", "How and when you found out.", "Como e quando ficou sabendo."),
        t("Algo que ya había pasado, con «había».", "Something that had already happened, with «había».", "Algo que já tinha acontecido, com «había».")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
