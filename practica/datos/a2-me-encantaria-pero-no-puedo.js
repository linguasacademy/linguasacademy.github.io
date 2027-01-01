/* Práctica autónoma · A2 · Me encantaría, pero no puedo (adultos · invitar, aceptar y rechazar) · contexto nuevo: los planes de unos compañeros de trabajo · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a2-me-encantaria-pero-no-puedo"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás invitar, aceptar y decir que no sin ofender, con una razón y otra propuesta.", "By the end, you'll be able to invite, accept and say no without offending, with a reason and another suggestion.", "Ao terminar, você conseguirá convidar, aceitar e dizer não sem ofender, com um motivo e outra proposta."),
    repaso: [
      t("¿Te gustaría venir?", "Would you like to come?", "Você gostaria de vir?"),
      t("Me encantaría, pero no puedo.", "I'd love to, but I can't.", "Eu adoraria, mas não posso."),
      t("Es que tengo un compromiso.", "It's just that I already have something on.", "É que eu tenho um compromisso."),
      t("¿Y si lo dejamos para el lunes?", "How about leaving it for Monday?", "E se deixarmos para segunda?"),
      t("¡Listo, cuenta conmigo!", "Great, count me in!", "Fechado, pode contar comigo!")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("Un compañero invita a almorzar. ¿Qué contestan los demás?", "A colleague invites everyone to lunch. What do the others answer?", "Um colega convida para almoçar. O que os outros respondem?"),
        grupos: [t("acepta", "accepts", "aceita"), t("rechaza", "turns it down", "recusa"), t("no se sabe", "we can't tell", "não se sabe")],
        items: [
          { p: "¡Listo! ¿A qué hora?", k: 0, e: t("Dice que sí.", "It says yes.", "Diz que sim.") },
          { p: "Gracias, pero hoy traje mi almuerzo.", k: 1, e: t("Dice que no y da una razón o las gracias.", "It says no and gives a reason or thanks.", "Diz não e dá um motivo ou agradece.") },
          { p: "Déjame mirar mi agenda y te digo.", k: 2, e: t("No contesta: deja la puerta abierta.", "It doesn't answer: it leaves the door open.", "Não responde: deixa a porta aberta.") },
          { p: "Qué pena, es que tengo una reunión.", k: 1, e: t("Dice que no y da una razón o las gracias.", "It says no and gives a reason or thanks.", "Diz não e dá um motivo ou agradece.") },
          { p: "Claro, cuenten conmigo.", k: 0, e: t("Dice que sí.", "It says yes.", "Diz que sim.") },
          { p: "Ahí te aviso, ¿sí?", k: 2, e: t("No contesta: deja la puerta abierta.", "It doesn't answer: it leaves the door open.", "Não responde: deixa a porta aberta.") },
          { p: "Me encantaría, pero hoy salgo temprano.", k: 1, e: t("Dice que no y da una razón o las gracias.", "It says no and gives a reason or thanks.", "Diz não e dá um motivo ou agradece.") },
          { p: "Voy, y llevo el postre.", k: 0, e: t("Dice que sí.", "It says yes.", "Diz que sim.") }
        ]
      },
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "compromiso", c: t("Algo que ya tienes que hacer ese día.", "Something you already have to do that day.", "Algo que você já tem que fazer nesse dia.") },
          { k: "estreno", c: t("La primera noche de una obra.", "The first night of a play.", "A primeira noite de uma peça.") },
          { k: "excusa", c: t("La razón que das, verdadera o no.", "The reason you give, true or not.", "O motivo que você dá, verdadeiro ou não.") },
          { k: "entrada", c: t("La compras para ir a un concierto.", "You buy it to go to a concert.", "Você compra para ir a um show.") },
          { k: "aplazar", c: t("Dejar algo para otro día.", "To leave something for another day.", "Deixar algo para outro dia.") },
          { k: "insistir", c: t("Pedir lo mismo otra vez, y otra.", "To ask for the same thing again and again.", "Pedir a mesma coisa de novo e de novo.") },
          { k: "aceptar", c: t("Decir que sí.", "To say yes.", "Dizer que sim.") },
          { k: "ofender", c: t("Hacer sentir mal a alguien.", "To make someone feel bad.", "Fazer alguém se sentir mal.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("La oficina tiene muchos planes. Elige, arma y completa.", "The office has a lot of plans. Choose, build and complete.", "O escritório tem muitos planos. Escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Sandra", "Oye, ¿te ___ jugar fútbol con nosotros el jueves?"], ["Óscar", "¿Con mi rodilla? ¡Uy, no!"]], o: [m("gustaría"), m("encanta"), m("gusta de")], k: 0, e: t("Para invitar: «¿Te gustaría…?» + verbo en -r. A varios, «¿Les gustaría…?».", "To invite: «¿Te gustaría…?» + verb in -r. To several people, «¿Les gustaría…?».", "Para convidar: «¿Te gustaría…?» + verbo em -r. A várias pessoas, «¿Les gustaría…?».") },
          { tipo: "completa", p: "Óscar no quiere ofender: «Me ___, pero no puedo correr».", k: ["encantaría", "encantaria", "gustaría", "gustaria"], e: t("«Me encantaría» + verbo en -r. Después, «pero…» y la razón.", "«Me encantaría» + verb in -r. Then «pero…» and the reason.", "«Me encantaría» + verbo em -r. Depois, «pero…» e o motivo."), h: t("Quieres, pero no puedes.", "You want to, but you can't.", "Você quer, mas não pode.") },
          { tipo: "ordena", p: t("Da una razón.", "It's just that my knee hurts.", "É que meu joelho dói."), k: ["Es que me duele la rodilla.", "Es que la rodilla me duele."], x: ["porque", "duelo"], e: t("La razón empieza con «es que».", "The reason starts with «es que».", "O motivo começa com «es que».") },
          { tipo: "elige", p: "Sandra pide lo mismo tres veces. Sandra ___.", o: [m("rechaza"), m("avisa"), m("insiste")], k: 2, e: t("Pedir otra vez, y otra, es insistir.", "Asking again and again is «insistir».", "Pedir de novo e de novo é «insistir».") },
          { tipo: "dialogo", l: [["Sandra", "¿Y si vienes solo a mirar?"], ["Óscar", "¡Listo, ___ conmigo! Yo llevo el agua."]], o: [m("cuenta"), m("cuento"), m("contar")], k: 0, e: t("Se lo dice a Sandra, de tú: «cuenta conmigo».", "He says it to Sandra, using «tú»: «cuenta conmigo».", "Ele diz a Sandra, com «tú»: «cuenta conmigo».") },
          { tipo: "ordena", p: t("Llueve el jueves. Sandra propone otro día.", "How about leaving it for Friday?", "E se deixarmos para sexta?"), k: ["¿Y si lo dejamos para el viernes?"], x: ["dejar", "es"], e: t("Para otro día: «¿Y si lo dejamos para…?».", "For another day: «¿Y si lo dejamos para…?».", "Para outro dia: «¿Y si lo dejamos para…?».") },
          { tipo: "completa", p: "Óscar todavía no sabe si puede el viernes: «Ahí te ___».", k: ["aviso", "digo", "cuento", "escribo", "llamo", "confirmo"], e: t("«Ahí te aviso»: contestas después.", "«Ahí te aviso»: you will answer later.", "«Ahí te aviso»: você responde depois."), h: t("De «avisar», yo.", "From «avisar», «yo».", "De «avisar», «yo».") },
          { tipo: "elige", p: "Sandra escribe al grupo: «¿Les ___ almorzar juntos después del partido?».", o: [m("gustarían"), m("gustaría"), m("gustan")], k: 1, e: t("Con un verbo, siempre «gustaría», también para varios.", "With a verb it is always «gustaría», for several people too.", "Com um verbo, sempre «gustaría», também para vários.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo sin ofender. Empieza como en la ayuda.", "Say it without offending. Start as in the hint.", "Diga sem ofender. Comece como na ajuda."),
        items: [
          { p: "Ven al cine conmigo. (invita)", k: ["¿Te gustaría ir al cine conmigo?", "¿Te gustaría venir al cine conmigo?", "¿Quieres ir al cine conmigo?", "¿Quieres venir al cine conmigo?"], e: t("Para invitar: «¿Te gustaría…?» + verbo en -r. A varios, «¿Les gustaría…?».", "To invite: «¿Te gustaría…?» + verb in -r. To several people, «¿Les gustaría…?».", "Para convidar: «¿Te gustaría…?» + verbo em -r. A várias pessoas, «¿Les gustaría…?»."), h: m("¿Te gustaría…?") },
          { p: "No puedo ir.", k: ["Me encantaría ir, pero no puedo.", "Me encantaría, pero no puedo ir.", "Me encantaría, pero no puedo.", "Me gustaría ir, pero no puedo.", "Me gustaría, pero no puedo ir.", "Me gustaría, pero no puedo."], e: t("«Me encantaría» + verbo en -r. Después, «pero…» y la razón.", "«Me encantaría» + verb in -r. Then «pero…» and the reason.", "«Me encantaría» + verbo em -r. Depois, «pero…» e o motivo."), h: m("Me encantaría…") },
          { p: "Tengo clase. (es tu razón)", k: ["Es que tengo clase."], e: t("La razón empieza con «es que».", "The reason starts with «es que».", "O motivo começa com «es que»."), h: m("Es que…") },
          { p: "El lunes no. El martes. (propón)", k: ["¿Y si lo dejamos para el martes?", "¿Lo dejamos para el martes?", "¿Y si lo aplazamos para el martes?"], e: t("Para otro día: «¿Y si lo dejamos para…?».", "For another day: «¿Y si lo dejamos para…?».", "Para outro dia: «¿Y si lo dejamos para…?»."), h: m("¿Y si…?") },
          { p: "Sí, voy.", k: ["¡Listo, cuenta conmigo!", "¡Claro, cuenta conmigo!", "¡Cuenta conmigo!", "Cuenta conmigo, voy.", "Sí, cuenta conmigo."], e: t("Suena con más ganas que un «sí».", "It sounds keener than a plain «sí».", "Soa com mais vontade do que um «sí»."), h: m("¡… cuenta…!") },
          { p: "Tengo un compromiso. (es tu razón)", k: ["Es que tengo un compromiso.", "Es que ya tengo un compromiso."], e: t("La razón empieza con «es que».", "The reason starts with «es que».", "O motivo começa com «es que»."), h: m("Es que…") },
          { p: "Coman en mi casa. (invita a tus compañeros)", k: ["¿Les gustaría comer en mi casa?", "¿Les gustaría venir a comer a mi casa?", "¿Quieren comer en mi casa?", "¿Quieren venir a comer a mi casa?"], e: t("Para invitar: «¿Te gustaría…?» + verbo en -r. A varios, «¿Les gustaría…?».", "To invite: «¿Te gustaría…?» + verb in -r. To several people, «¿Les gustaría…?».", "Para convidar: «¿Te gustaría…?» + verbo em -r. A várias pessoas, «¿Les gustaría…?»."), h: m("¿Les gustaría…?") },
          { p: "No sé. Mañana te digo.", k: ["Ahí te aviso.", "Mañana te aviso.", "Ahí te aviso mañana.", "No sé, ahí te aviso.", "No sé, mañana te aviso.", "No sé. Mañana te aviso."], e: t("«Avisar»: decirlo después, para que lo sepan.", "«Avisar»: to let people know later.", "«Avisar»: dizer depois, para que saibam."), h: m("Ahí te…") }
        ]
      }
    ],
    reto: {
      consigna: t("Tu compañero de trabajo te invita a cantar en su cumpleaños, el sábado. No puedes, y él ya les dijo a todos que ibas a cantar. Escríbele un mensaje: agradece, di que no, da una razón y propón otra cosa para la fiesta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Your colleague invites you to sing at his birthday on Saturday. You can't, and he has already told everyone you were going to sing. Write him a message: thank him, say no, give a reason and suggest something else for the party. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Seu colega de trabalho convida você para cantar no aniversário dele, no sábado. Você não pode, e ele já disse a todos que você ia cantar. Escreva uma mensagem: agradeça, diga que não, dê um motivo e proponha outra coisa para a festa. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, gracias por la invitación.", "Me encantaría…, pero no puedo. Es que…", "¿Y si…?"],
      lista: [
        t("Las gracias y un «no» claro.", "Thanks and a clear «no».", "O agradecimento e um «não» claro."),
        t("Una razón con «es que».", "A reason with «es que».", "Um motivo com «es que»."),
        t("Otra propuesta para la fiesta.", "Another suggestion for the party.", "Outra proposta para a festa.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
