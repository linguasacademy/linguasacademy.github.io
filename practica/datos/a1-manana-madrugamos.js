/* Práctica autónoma · A1 · Mañana madrugamos (adultos · verbos en -se con ir a, querer y tener que) · contexto nuevo: el primer día de playa de una familia · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a1-manana-madrugamos"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás contar tus planes con verbos como levantarse, ponerse, quedarse e irse.", "By the end, you'll be able to talk about your plans with verbs like levantarse, ponerse, quedarse and irse.", "Ao terminar, você conseguirá contar os seus planos com verbos como levantarse, ponerse, quedarse e irse."),
    repaso: [
      t("Voy a bañarme. = Me voy a bañar.", "I'm going to have a bath or shower.", "Vou tomar banho."),
      t("Quiero quedarme. = Me quiero quedar.", "I want to stay.", "Quero ficar."),
      t("Tienes que irte. = Te tienes que ir.", "You have to leave.", "Você tem que ir embora."),
      t("yo → me · tú → te · él, ella → se · nosotros → nos · ellos → se", "I → me · you → te · he, she → se · we → nos · they → se", "eu → me · você (tú) → te · ele, ela → se · nós → nos · eles → se")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Quién lo va a hacer? Pon cada frase en su grupo.", "Who is going to do it? Put each sentence in its group.", "Quem vai fazer? Coloque cada frase no seu grupo."),
        grupos: [m("yo"), m("tú"), m("nosotros")],
        items: [
          { p: "Voy a quitarme los zapatos.", k: 0, e: t("yo → me", "yo → me", "yo → me") },
          { p: "Nos queremos quedar en el agua.", k: 2, e: t("nosotros → nos", "nosotros → nos", "nosotros → nos") },
          { p: "Tienes que ponerte el sombrero.", k: 1, e: t("tú → te", "tú → te", "tú → te") },
          { p: "Me voy a sentar en la arena.", k: 0, e: t("yo → me", "yo → me", "yo → me") },
          { p: "¿Te vas a bañar ya?", k: 1, e: t("tú → te", "tú → te", "tú → te") },
          { p: "Vamos a irnos a las cinco.", k: 2, e: t("nosotros → nos", "nosotros → nos", "nosotros → nos") },
          { p: "Quiero acostarme en la hamaca.", k: 0, e: t("yo → me", "yo → me", "yo → me") },
          { p: "Tenemos que vestirnos rápido.", k: 2, e: t("nosotros → nos", "nosotros → nos", "nosotros → nos") }
        ]
      },
      {
        tipo: "sopa",
        consigna: t("Busca ocho palabras para un viaje de madrugada.", "Find eight words for an early-morning trip.", "Encontre oito palavras para uma viagem de madrugada."),
        items: [
          { k: "madrugar", g: t("Levantarse a las cuatro, por ejemplo.", "Getting up at four, for example.", "Levantar às quatro, por exemplo.") },
          { k: "amanecer", g: t("Es el comienzo del día.", "It is the start of the day.", "É o começo do dia.") },
          { k: "linterna", g: t("La prendes cuando no hay luz.", "You turn it on when there is no light.", "Você a acende quando não há luz.") },
          { k: "termo", g: t("Con él, el café no se enfría.", "It keeps the coffee hot.", "Com ela, o café não esfria.") },
          { k: "cobija", g: t("La necesitas para dormir cuando hace frío.", "You need it to sleep when it is cold.", "Você precisa dela para dormir quando faz frio.") },
          { k: "cima", g: t("Es el final de la subida.", "It is the end of the climb.", "É o fim da subida.") },
          { k: "quedarse", g: t("Lo contrario de irse.", "The opposite of leaving.", "O contrário de ir embora.") },
          { k: "quitarse", g: t("Lo haces con los zapatos antes de dormir.", "You do it with your shoes before sleeping.", "Você faz isso com os sapatos antes de dormir.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("El primer día de playa: elige, arma y completa.", "The first day at the beach: choose, build and complete.", "O primeiro dia de praia: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Hace mucho sol. Voy a ___ la gorra.", o: [m("ponerse"), m("ponerme"), m("ponerte")], k: 1, e: t("yo → me", "yo → me", "yo → me") },
          { tipo: "dialogo", l: [["Mamá", "¿Nos vamos ya?"], ["Niño", "¡No! Yo quiero ___ aquí."]], o: [m("quedarme"), m("irme")], k: 0, e: t("No irse = quedarse.", "Not leaving = quedarse.", "Não ir embora = quedarse.") },
          { tipo: "ordena", p: t("Papá está cansado.", "He is going to go to bed early.", "Ele vai se deitar cedo."), k: ["Se va a acostar temprano.", "Temprano se va a acostar."], x: ["me", "nos"], e: t("él, ella → se", "él, ella → se", "él, ella → se") },
          { tipo: "elige", p: "¡Qué calor! ___ otra vez en el mar.", o: [m("Vamos a nos bañar"), m("Nos vamos a bañar")], k: 1, e: t("Al principio o al final, nunca en el medio.", "At the start or at the end, never in the middle.", "No começo ou no fim, nunca no meio.") },
          { tipo: "dialogo", l: [["Papá", "Tengo arena en los zapatos."], ["Mamá", "Tienes que ___ los zapatos antes de entrar."]], o: [m("ponerte"), m("quitarte"), m("quitarse")], k: 1, e: t("tú → te", "tú → te", "tú → te") },
          { tipo: "completa", p: "Los niños no quieren ___ de la playa. (irse)", k: ["irse"], e: t("ellos, ustedes → se", "ellos, ustedes → se", "ellos, ustedes → se"), h: t("¿Quiénes? Ellos.", "Who? They.", "Quem? Eles.") },
          { tipo: "ordena", p: t("Mañana hay un paseo en lancha.", "We have to get up at five.", "Temos que levantar às cinco."), k: ["Nos tenemos que levantar a las cinco.", "A las cinco nos tenemos que levantar."], x: ["me", "se"], e: t("nosotros → nos", "nosotros → nos", "nosotros → nos") },
          { tipo: "elige", p: "Es tarde y el bus sale en cinco minutos. ¡___!", o: [m("Nos quedamos"), m("Nos vamos"), m("Nos acostamos")], k: 1, e: t("Salir de un lugar: «irse».", "To leave a place: «irse».", "Sair de um lugar: «irse».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cambia de lugar «me, te, se, nos». La frase significa lo mismo.", "Move «me, te, se, nos». The sentence means the same.", "Mude «me, te, se, nos» de lugar. A frase significa o mesmo."),
        items: [
          { p: "Voy a bañarme en el mar.", k: ["Me voy a bañar en el mar."], e: t("Al principio o al final, nunca en el medio.", "At the start or at the end, never in the middle.", "No começo ou no fim, nunca no meio."), h: m("Me voy…") },
          { p: "Te vas a poner las gafas.", k: ["Vas a ponerte las gafas.", "Tú vas a ponerte las gafas."], e: t("Al principio o al final, nunca en el medio.", "At the start or at the end, never in the middle.", "No começo ou no fim, nunca no meio."), h: m("Vas a poner…") },
          { p: "Queremos quedarnos una semana.", k: ["Nos queremos quedar una semana."], e: t("Al principio o al final, nunca en el medio.", "At the start or at the end, never in the middle.", "No começo ou no fim, nunca no meio."), h: m("Nos…") },
          { p: "Mi mamá se va a levantar tarde.", k: ["Mi mamá va a levantarse tarde."], e: t("Al principio o al final, nunca en el medio.", "At the start or at the end, never in the middle.", "No começo ou no fim, nunca no meio."), h: m("Mi mamá va a…") },
          { p: "Tengo que irme a las tres.", k: ["Me tengo que ir a las tres."], e: t("Al principio o al final, nunca en el medio.", "At the start or at the end, never in the middle.", "No começo ou no fim, nunca no meio."), h: m("Me…") },
          { p: "Los niños se quieren acostar ya.", k: ["Los niños quieren acostarse ya."], e: t("Al principio o al final, nunca en el medio.", "At the start or at the end, never in the middle.", "No começo ou no fim, nunca no meio."), h: m("Los niños quieren…") },
          { p: "Vamos a vestirnos.", k: ["Nos vamos a vestir."], e: t("Al principio o al final, nunca en el medio.", "At the start or at the end, never in the middle.", "No começo ou no fim, nunca no meio."), h: m("Nos…") }
        ]
      }
    ],
    reto: {
      consigna: t("Mañana es tu primer día de vacaciones. Escribe a qué hora vas a levantarte, qué te vas a poner y dónde vas a quedarte. Pero va a llover por la tarde: di qué cambia. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tomorrow is the first day of your holiday. Write what time you are going to get up, what you are going to put on and where you are going to stay. But it is going to rain in the afternoon: say what changes. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Amanhã é o seu primeiro dia de férias. Escreva a que horas você vai levantar, o que vai vestir e onde vai ficar. Mas vai chover à tarde: diga o que muda. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Mañana voy a levantarme a las…", "Me voy a poner…", "Por la tarde llueve: voy a quedarme en…"],
      lista: [
        t("A qué hora vas a levantarte.", "What time you are going to get up.", "A que horas você vai levantar."),
        t("Qué te vas a poner.", "What you are going to put on.", "O que você vai vestir."),
        t("Qué cambia por la lluvia.", "What changes because of the rain.", "O que muda por causa da chuva.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
