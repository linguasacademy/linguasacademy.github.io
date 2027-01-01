/* Práctica autónoma · A2 · ¿Le dejo un recado? (adultos · pasar un recado: dice que, quiere saber si, pregunta cuándo) · contexto nuevo: un taller de bicicletas · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a2-le-dejo-un-recado"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás pasar un recado: quién llamó, qué dice y qué pregunta.", "By the end, you'll be able to pass on a message: who called, what they say and what they ask.", "Ao terminar, você conseguirá passar um recado: quem ligou, o que diz e o que pergunta."),
    repaso: [
      t("«Mi bicicleta está rota». → Dice que su bicicleta está rota.", "He says his bicycle is broken.", "Ele diz que a bicicleta dele está quebrada."),
      t("«¿Abren el sábado?» → Quiere saber si abrimos el sábado.", "She wants to know if we open on Saturday.", "Ela quer saber se abrimos no sábado."),
      t("«¿Cuánto cuesta?» → Pregunta cuánto cuesta.", "He asks how much it costs.", "Ele pergunta quanto custa."),
      t("¿De parte de quién?", "Who's calling?", "Quem fala?")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Cómo empieza el recado? Pon cada mensaje en su grupo.", "How does the message begin? Put each one in its group.", "Como começa o recado? Coloque cada mensagem no seu grupo."),
        grupos: [m("Dice que…"), m("Quiere saber si…"), m("Pregunta…")],
        items: [
          { p: "Ya pagué el arreglo.", k: 0, e: t("Cuenta algo: «dice que».", "They tell something: «dice que».", "Conta algo: «dice que».") },
          { p: "¿Está lista mi bicicleta?", k: 1, e: t("Pregunta de sí o no: «quiere saber si».", "A yes/no question: «quiere saber si».", "Pergunta de sim ou não: «quiere saber si».") },
          { p: "¿Cuánto cuesta una llanta?", k: 2, e: t("Con cuándo, dónde, cuánto: se queda la misma palabra.", "With when, where, how much: keep the same word.", "Com quando, onde, quanto: fica a mesma palavra.") },
          { p: "No puedo ir hoy.", k: 0, e: t("Cuenta algo: «dice que».", "They tell something: «dice que».", "Conta algo: «dice que».") },
          { p: "¿A qué hora cierran?", k: 2, e: t("Con cuándo, dónde, cuánto: se queda la misma palabra.", "With when, where, how much: keep the same word.", "Com quando, onde, quanto: fica a mesma palavra.") },
          { p: "¿Arreglan bicicletas de niños?", k: 1, e: t("Pregunta de sí o no: «quiere saber si».", "A yes/no question: «quiere saber si».", "Pergunta de sim ou não: «quiere saber si».") },
          { p: "¿Dónde queda el taller?", k: 2, e: t("Con cuándo, dónde, cuánto: se queda la misma palabra.", "With when, where, how much: keep the same word.", "Com quando, onde, quanto: fica a mesma palavra.") },
          { p: "Mi hija perdió el casco.", k: 0, e: t("Cuenta algo: «dice que».", "They tell something: «dice que».", "Conta algo: «dice que».") },
          { p: "¿Puedo pagar con tarjeta?", k: 1, e: t("Pregunta de sí o no: «quiere saber si».", "A yes/no question: «quiere saber si».", "Pergunta de sim ou não: «quiere saber si».") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada frase del teléfono con su significado.", "Match each phone phrase with its meaning.", "Ligue cada frase do telefone ao seu significado."),
        pares: [
          ["¿De parte de quién?", t("¿Quién llama?", "Who is calling?", "Quem está ligando?")],
          ["Se cortó la llamada.", t("La llamada terminó sola.", "The call dropped.", "A ligação caiu.")],
          ["Es un número equivocado.", t("Llamó a otro lugar sin querer.", "Wrong number.", "É engano.")],
          ["Le devuelvo la llamada.", t("Yo llamo después.", "I will call back.", "Eu ligo de volta.")],
          ["Está ocupada.", t("Ahora no puede hablar.", "She can't talk now.", "Ela não pode falar agora.")],
          ["¿Le dejo un recado?", t("¿Le digo algo de su parte?", "Shall I give them a message?", "Quer deixar um recado?")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Las llamadas del taller: elige, arma y completa.", "Calls to the workshop: choose, build and complete.", "As ligações da oficina: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Taller", "Taller de bicicletas, buenas tardes."], ["Señor", "Buenas. ¿Está Yolanda?"], ["Taller", "Está ocupada. ¿___?"]], o: [m("De parte de quién"), m("Quién es usted de parte"), m("Qué parte es")], k: 0, e: t("Para saber quién llama: «¿De parte de quién?».", "To find out who is calling: «¿De parte de quién?».", "Para saber quem liga: «¿De parte de quién?».") },
          { tipo: "elige", p: "El señor Niño: «¿Está lista mi bicicleta?». → Quiere saber ___ lista.", o: [m("que su bicicleta está"), m("si su bicicleta está"), m("si mi bicicleta está")], k: 1, e: t("Pregunta de sí o no: «quiere saber si».", "A yes/no question: «quiere saber si».", "Pergunta de sim ou não: «quiere saber si».") },
          { tipo: "ordena", p: t("Llamó Paola: «No tengo casco».", "She says she doesn't have a helmet.", "Ela diz que não tem capacete."), k: ["Dice que no tiene casco."], x: ["tengo", "si"], e: t("Cambia la persona: mi → su, puedo → puede.", "The person changes: mi → su, puedo → puede.", "A pessoa muda: mi → su, puedo → puede.") },
          { tipo: "dialogo", l: [["Yolanda", "¿Qué quería la señora Díaz?"], ["Taller", "Pregunta ___ cuesta cambiar una llanta."]], o: [m("que"), m("cuánto"), m("si")], k: 1, e: t("Con cuándo, dónde, cuánto: se queda la misma palabra.", "With when, where, how much: keep the same word.", "Com quando, onde, quanto: fica a mesma palavra.") },
          { tipo: "completa", p: "«Voy mañana con mi hijo». → Dice que va mañana con ___ hijo.", k: ["su"], e: t("Cambia la persona: mi → su, puedo → puede.", "The person changes: mi → su, puedo → puede.", "A pessoa muda: mi → su, puedo → puede."), h: t("El hijo es de la persona que llamó.", "The son is the caller's.", "O filho é da pessoa que ligou.") },
          { tipo: "ordena", p: t("Llamó un turista.", "He wants to know if we rent bicycles.", "Ele quer saber se alugamos bicicletas."), k: ["Quiere saber si alquilamos bicicletas."], x: ["que", "cuándo"], e: t("Pregunta de sí o no: «quiere saber si».", "A yes/no question: «quiere saber si».", "Pergunta de sim ou não: «quiere saber si».") },
          { tipo: "elige", p: "«El lunes no, perdón: el martes». → Dice que viene ___.", o: [m("el lunes"), m("el martes")], k: 1, e: t("El dato final es el que vale.", "The last detail is the one that counts.", "Vale o último dado.") },
          { tipo: "dialogo", l: [["Yolanda", "¿Y el señor del número equivocado?"], ["Taller", "Quería una pizza. ¡Dice ___ tiene hambre!"]], o: [m("que"), m("si"), m("cuándo")], k: 0, e: t("Cuenta algo: «dice que».", "They tell something: «dice que».", "Conta algo: «dice que».") }
        ]
      },
      {
        tipo: "oir",
        consigna: t("Irma cuenta cómo se deja un recado. Escucha y responde.", "Irma explains how to leave a message. Listen and answer.", "Irma conta como se deixa um recado. Ouça e responda."),
        audio: {
          src: "assets/audio/recado-telefono.mp3", dur: 27.7, quien: "Irma C.", lugar: t("México", "Mexico", "México"),
          de: "https://laits.utexas.edu/spe/vid/adv09b.html",
          dice: "Bueno, generalmente, cuando una persona no está en casa y uno ha llamado preguntando por esta persona, te dicen, por ejemplo: «María no está. ¿Gustas dejar un mensaje?» o «¿Quieres dejar un recado?». Y tú puedes decir: «¡Ay, sí, por favor! Le dices que llamé a las tres de la tarde y que, en cuanto llegue, se comunique conmigo. Bueno, nos vemos, adiós»."
        },
        items: [
          { p: t("¿Por qué no contesta María?", "Why doesn't María answer?", "Por que a María não atende?"), o: ["Está ocupada", "No está en la casa", "No quiere hablar"], k: 1, seg: 0,
            e: t("Dice: «María no está».", "She says: «María no está».", "Ela diz: «María no está»."),
            h: t("Escucha la frase corta después del nombre.", "Listen for the short phrase after the name.", "Ouça a frase curta depois do nome.") },
          { p: t("¿Qué le ofrecen a la persona que llama?", "What is the caller offered?", "O que oferecem à pessoa que liga?"), o: ["Esperar un momento", "Llamar más tarde", "Dejar un mensaje"], k: 2, seg: 9.9,
            e: t("Le preguntan: «¿Gustas dejar un mensaje?». En México se oye «gustas»; en Colombia, «¿quieres?» o «¿desea?».", "They ask: «¿Gustas dejar un mensaje?». In Mexico you hear «gustas»; in Colombia, «¿quieres?» or «¿desea?».", "Perguntam: «¿Gustas dejar un mensaje?». No México se ouve «gustas»; na Colômbia, «¿quieres?» ou «¿desea?»."),
            h: t("Otra palabra para eso es «recado».", "Another word for it is «recado».", "Outra palavra para isso é «recado».") },
          { p: t("¿A qué hora llamó?", "What time did the person call?", "A que horas a pessoa ligou?"), o: ["A las tres de la tarde", "A las dos de la tarde", "A las seis de la tarde"], k: 0, seg: 15.8,
            e: t("Dice: «Le dices que llamé a las tres de la tarde».", "She says: «Le dices que llamé a las tres de la tarde».", "Ela diz: «Le dices que llamé a las tres de la tarde»."),
            h: t("Escucha el número después de «llamé».", "Listen for the number after «llamé».", "Ouça o número depois de «llamé».") },
          { p: t("¿Cuándo tiene que llamar María?", "When does María have to call?", "Quando a María tem que ligar?"), o: ["Al día siguiente", "Apenas llegue", "Antes de las tres"], k: 1, seg: 15.8,
            e: t("«En cuanto llegue» es lo mismo que «apenas llegue»: en ese momento.", "«En cuanto llegue» means the same as «apenas llegue»: as soon as she arrives.", "«En cuanto llegue» é o mesmo que «apenas llegue»: assim que ela chegar."),
            h: t("Busca la frase «en cuanto…».", "Look for the phrase «en cuanto…».", "Procure a frase «en cuanto…».") },
          { p: t("María llega. ¿Cómo le pasas el recado?", "María arrives. How do you pass on the message?", "A María chega. Como você passa o recado?"), o: ["Pregunta a qué hora llegas.", "Dice que te llama a las tres.", "Dice que la llames, por favor."], k: 2, seg: 15.8,
            e: t("La persona quiere que María la llame: «dice que la llames».", "The caller wants María to call: «dice que la llames».", "A pessoa quer que a María ligue: «dice que la llames»."),
            h: t("¿Quién tiene que llamar ahora: María o la otra persona?", "Who has to call now: María or the other person?", "Quem tem que ligar agora: a María ou a outra pessoa?") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pasa el recado con la frase completa.", "Pass on the message in a full sentence.", "Passe o recado com a frase completa."),
        items: [
          { p: "Elisa: «Mi bicicleta es azul». (dice)", k: ["Dice que su bicicleta es azul.", "Elisa dice que su bicicleta es azul."], e: t("Cambia la persona: mi → su, puedo → puede.", "The person changes: mi → su, puedo → puede.", "A pessoa muda: mi → su, puedo → puede."), h: m("Dice que su…") },
          { p: "Raúl: «No puedo ir el lunes». (dice)", k: ["Dice que no puede ir el lunes.", "Raúl dice que no puede ir el lunes.", "Dice que no puede venir el lunes.", "Raúl dice que no puede venir el lunes.", "Dice que el lunes no puede ir.", "Dice que el lunes no puede venir."], e: t("Cambia la persona: mi → su, puedo → puede.", "The person changes: mi → su, puedo → puede.", "A pessoa muda: mi → su, puedo → puede."), h: m("Dice que no…") },
          { p: "Paola: «¿Hay cascos rojos?». (quiere saber)", k: ["Quiere saber si hay cascos rojos.", "Paola quiere saber si hay cascos rojos."], e: t("Pregunta de sí o no: «quiere saber si».", "A yes/no question: «quiere saber si».", "Pergunta de sim ou não: «quiere saber si»."), h: m("Quiere saber…") },
          { p: "El señor Niño: «¿Cuándo está lista?». (pregunta)", k: ["Pregunta cuándo está lista.", "El señor Niño pregunta cuándo está lista."], e: t("Con cuándo, dónde, cuánto: se queda la misma palabra.", "With when, where, how much: keep the same word.", "Com quando, onde, quanto: fica a mesma palavra."), h: m("Pregunta…") },
          { p: "Elisa: «Necesito una llanta». (dice)", k: ["Dice que necesita una llanta.", "Elisa dice que necesita una llanta."], e: t("Cambia la persona: mi → su, puedo → puede.", "The person changes: mi → su, puedo → puede.", "A pessoa muda: mi → su, puedo → puede."), h: m("Dice que…") },
          { p: "Raúl: «¿Dónde queda el taller?». (pregunta)", k: ["Pregunta dónde queda el taller.", "Raúl pregunta dónde queda el taller."], e: t("Con cuándo, dónde, cuánto: se queda la misma palabra.", "With when, where, how much: keep the same word.", "Com quando, onde, quanto: fica a mesma palavra."), h: m("Pregunta…") },
          { p: "Paola: «Tengo mucha prisa». (dice)", k: ["Dice que tiene mucha prisa.", "Paola dice que tiene mucha prisa."], e: t("Cambia la persona: mi → su, puedo → puede.", "The person changes: mi → su, puedo → puede.", "A pessoa muda: mi → su, puedo → puede."), h: m("Dice que…") },
          { p: "Un cliente: «¿Es caro?». (quiere saber)", k: ["Quiere saber si es caro.", "Un cliente quiere saber si es caro.", "El cliente quiere saber si es caro."], e: t("Pregunta de sí o no: «quiere saber si».", "A yes/no question: «quiere saber si».", "Pergunta de sim ou não: «quiere saber si»."), h: m("Quiere saber…") }
        ]
      }
    ],
    reto: {
      consigna: t("Llamó don Efraín al taller: «Mi bicicleta hace un ruido raro. ¿Puedo llevarla el jueves? ¿Cuánto cuesta?… ¡Ay, no! El jueves no, el sábado». Yolanda no está: escríbele el recado y dile qué tiene que hacer. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Don Efraín called the workshop: «Mi bicicleta hace un ruido raro. ¿Puedo llevarla el jueves? ¿Cuánto cuesta?… ¡Ay, no! El jueves no, el sábado». Yolanda is out: write her the message and tell her what she has to do. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "O seu Efraín ligou para a oficina: «Mi bicicleta hace un ruido raro. ¿Puedo llevarla el jueves? ¿Cuánto cuesta?… ¡Ay, no! El jueves no, el sábado». A Yolanda não está: escreva o recado e diga o que ela tem que fazer. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, Yolanda. Llamó…", "Dice que… y quiere saber si…", "Pregunta cuánto… Tienes que…"],
      lista: [
        t("Quién llamó y qué dice.", "Who called and what they say.", "Quem ligou e o que diz."),
        t("Las dos preguntas, con el día correcto.", "The two questions, with the right day.", "As duas perguntas, com o dia certo."),
        t("Qué tiene que hacer Yolanda.", "What Yolanda has to do.", "O que a Yolanda tem que fazer.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
