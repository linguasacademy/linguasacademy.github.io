/* Práctica autónoma · C2 · Dicho con tacto (adultos, interacción oral)
   Herramienta G40: atenuación, cortesía y registro en situaciones de trabajo.
   Combinación: crucigrama + completa + ordena + transforma (sin video: no hay transcripción real a mano). */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["c2-dicho-con-tacto"] = {
    tematica: "trabajo",
    objetivo: t("Decir «no», discrepar y criticar con tacto: condicional, imperfecto de cortesía, avisos y atenuantes", "Say «no», disagree and criticise with tact: conditional, courtesy imperfect, warnings and softeners", "Dizer «não», discordar e criticar com tato: condicional, imperfeito de cortesia, avisos e atenuantes"),
    repaso: [
      t("quería preguntarle · el imperfecto aleja la petición", "quería preguntarle · the imperfect keeps the request at a distance", "quería preguntarle · o imperfeito afasta o pedido"),
      t("¿podría enviarme…? · querría pedirle… · convendría revisar…", "¿podría enviarme…? · querría pedirle… · convendría revisar…", "¿podría enviarme…? · querría pedirle… · convendría revisar…"),
      t("me temo que… · con todo respeto… · lamento decirle que…", "me temo que… · con todo respeto… · lamento decirle que… (warn before the objection)", "me temo que… · con todo respeto… · lamento decirle que… (avise antes da objeção)"),
      t("quizá / tal vez + subjuntivo · a lo mejor + indicativo", "quizá / tal vez + subjunctive · a lo mejor + indicative", "quizá / tal vez + subjuntivo · a lo mejor + indicativo"),
      t("un poco · algo · no del todo · habría que · tenemos que", "un poco · algo · no del todo · habría que · tenemos que", "un poco · algo · no del todo · habría que · tenemos que")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Lee cada pista y escribe la palabra del mundo del trabajo.", "Read each clue and write the word.", "Leia cada pista e escreva a palavra."),
        items: [
          { k: "tacto", c: t("La habilidad de decir algo difícil sin herir a nadie.", "the skill of saying something hard without hurting anyone", "a habilidade de dizer algo difícil sem ferir ninguém"), e: t("Hay que decirlo con tacto.", "Hay que decirlo con tacto.", "Hay que decirlo con tacto.") },
          { k: "reparo", c: t("Una objeción o duda pequeña que pones a una idea.", "a small objection or doubt about an idea", "uma pequena objeção ou dúvida sobre uma ideia"), e: t("Tengo un reparo con la fecha.", "Tengo un reparo con la fecha.", "Tengo un reparo con la fecha.") },
          { k: "matizar", c: t("Hacer una afirmación menos fuerte o más precisa.", "to make a statement less strong or more precise", "tornar uma afirmação menos forte ou mais precisa"), e: t("Quisiera matizar lo que dije.", "Quisiera matizar lo que dije.", "Quisiera matizar lo que dije.") },
          { k: "aplazar", c: t("Pasar algo para otro día.", "to move something to another day", "passar algo para outro dia"), e: t("Habría que aplazar la reunión.", "Habría que aplazar la reunión.", "Habría que aplazar la reunión.") },
          { k: "discrepar", c: t("No estar de acuerdo con alguien.", "to disagree with someone", "não concordar com alguém"), e: t("Con todo respeto, discrepo.", "Con todo respeto, discrepo.", "Con todo respeto, discrepo.") },
          { k: "rechazar", c: t("Decir que no a una propuesta.", "to say no to a proposal", "dizer não a uma proposta"), e: t("Me temo que debemos rechazarla.", "Me temo que debemos rechazarla.", "Me temo que debemos rechazarla.") },
          { k: "registro", c: t("La forma de hablar que cambia según la persona y el lugar: tú, usted…", "the way of speaking that changes with the person and the place", "o modo de falar que muda conforme a pessoa e o lugar"), e: t("Con el jefe uso un registro formal.", "Con el jefe uso un registro formal.", "Con el jefe uso un registro formal.") },
          { k: "atenuar", c: t("Hacer más suave lo que dices.", "to make what you say softer", "tornar mais suave o que você diz"), e: t("El condicional sirve para atenuar.", "El condicional sirve para atenuar.", "El condicional sirve para atenuar.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra que falta para suavizar el mensaje.", "Write the missing word to soften the message.", "Escreva a palavra que falta para suavizar a mensagem."),
        items: [
          { p: "___ preguntarle si tiene un momento.", k: ["Quería"], e: t("El imperfecto «quería» aleja la petición.", "The imperfect «quería» keeps the request at a distance.", "O imperfeito «quería» afasta o pedido."), h: t("No es presente: es el imperfecto de querer.", "Not the present: the imperfect of querer.", "Não é o presente: é o imperfeito de querer.") },
          { p: "¿___ enviarme el archivo hoy?", k: ["Podría"], e: t("El condicional de cortesía: podría.", "The conditional of courtesy: podría.", "O condicional de cortesia: podría."), h: t("Condicional de poder.", "Conditional of poder.", "Condicional de poder.") },
          { p: "Me ___ que no es posible.", k: ["temo"], e: t("«Me temo que» avisa de que viene algo difícil.", "«Me temo que» warns that something hard is coming.", "«Me temo que» avisa que vem algo difícil."), h: t("Es un aviso: «me … que».", "A warning: «me … que».", "É um aviso: «me … que».") },
          { p: "___ respeto, no comparto su opinión.", k: ["Con todo"], e: t("«Con todo respeto» abre el reparo con cortesía.", "«Con todo respeto» opens the objection politely.", "«Con todo respeto» abre a objeção com cortesia."), h: t("Son dos palabras.", "Two words.", "São duas palavras.") },
          { p: "Tal vez ___ revisar el presupuesto.", k: ["convenga"], e: t("«Tal vez» + subjuntivo: convenga.", "«Tal vez» + subjunctive: convenga.", "«Tal vez» + subjuntivo: convenga."), h: t("Subjuntivo de convenir.", "Subjunctive of convenir.", "Subjuntivo de convenir.") },
          { p: "Es ___ largo; habría que recortarlo.", k: ["un poco", "algo", "un poquito"], e: t("«Un poco» o «algo» rebajan la crítica.", "«Un poco» or «algo» tone the criticism down.", "«Un poco» ou «algo» rebaixam a crítica."), h: t("Una palabra o dos que bajan la intensidad.", "One or two words that lower the intensity.", "Uma ou duas palavras que diminuem a intensidade.") },
          { p: "___ que decidirlo cuanto antes.", k: ["Habría", "Tenemos", "Hay"], e: t("Sin «tú»: nadie es señalado.", "Without «tú»: nobody is singled out.", "Sem «tú»: ninguém é apontado."), h: t("Impersonal o «nosotros».", "Impersonal or «nosotros».", "Impessoal ou «nosotros».") },
          { p: "A lo mejor ___ mejor esperar.", k: ["es"], e: t("«A lo mejor» siempre va con indicativo.", "«A lo mejor» always takes the indicative.", "«A lo mejor» sempre leva indicativo."), h: t("No lleva subjuntivo.", "It doesn’t take the subjunctive.", "Não leva subjuntivo.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena las palabras para formar el mensaje con tacto.", "Put the words in order to make the tactful message.", "Ordene as palavras para formar a mensagem com tato."),
        items: [
          { k: "Me temo que no es posible.", e: t("Aviso + mensaje: me temo que + frase.", "Warning + message: me temo que + sentence.", "Aviso + mensagem: me temo que + frase."), h: t("Empieza con el aviso.", "Start with the warning.", "Comece com o aviso.") },
          { k: "Quería preguntarle si podría ayudarme.", e: t("Imperfecto + condicional.", "Imperfect + conditional.", "Imperfeito + condicional."), h: t("Empieza con «Quería».", "Start with «Quería».", "Comece com «Quería».") },
          { k: "Con todo respeto, creo que no es del todo cierto.", e: t("Aviso + duda + «no… del todo».", "Warning + doubt + «no… del todo».", "Aviso + dúvida + «no… del todo»."), h: t("El aviso va primero.", "The warning goes first.", "O aviso vai primeiro.") },
          { k: "Quizá convendría revisar los datos otra vez.", e: t("Quizá + condicional.", "Quizá + conditional.", "Quizá + condicional."), h: t("Empieza con «Quizá».", "Start with «Quizá».", "Comece com «Quizá».") },
          { k: "¿Podría repetir la última cifra, por favor?", e: t("Condicional de cortesía en pregunta.", "Conditional of courtesy in a question.", "Condicional de cortesia em pergunta."), h: t("Es una pregunta.", "It is a question.", "É uma pergunta.") },
          { k: "Habría que decidirlo antes del viernes.", e: t("Impersonal con condicional.", "Impersonal with the conditional.", "Impessoal com condicional."), h: t("Empieza con «Habría».", "Start with «Habría».", "Comece com «Habría».") },
          { k: "Tal vez me equivoque, pero no lo veo así.", e: t("Duda propia + reparo.", "Your own doubt + objection.", "Dúvida própria + objeção."), h: t("Primero la duda, después «pero».", "First the doubt, then «pero».", "Primeiro a dúvida, depois «pero».") },
          { k: "Lamento decirle que hoy no puedo quedarme.", e: t("Aviso + rechazo.", "Warning + refusal.", "Aviso + recusa."), h: t("Empieza con «Lamento».", "Start with «Lamento».", "Comece com «Lamento».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Reescribe el mensaje con el recurso que se indica.", "Rewrite the message with the tool shown.", "Reescreva a mensagem com o recurso indicado."),
        items: [
          { p: "Dame el informe hoy. · condicional", k: ["¿Podría darme el informe hoy?", "¿Podrías darme el informe hoy?", "Querría el informe hoy.", "Me gustaría tener el informe hoy."], e: t("Condicional de cortesía: podría / querría.", "Conditional of courtesy: podría / querría.", "Condicional de cortesia: podría / querría."), h: t("¿Podría…?", "¿Podría…?", "¿Podría…?") },
          { p: "Quiero hablar contigo. · imperfecto", k: ["Quería hablar contigo."], e: t("Imperfecto que aleja: quería.", "Imperfect that keeps distance: quería.", "Imperfeito que afasta: quería."), h: t("Quería…", "Quería…", "Quería…") },
          { p: "Tu plan no funciona. · quizá", k: ["Quizá tu plan no funcione.", "Quizás tu plan no funcione.", "Tal vez tu plan no funcione."], e: t("Quizá + subjuntivo: funcione.", "Quizá + subjunctive: funcione.", "Quizá + subjuntivo: funcione."), h: t("Quizá + subjuntivo.", "Quizá + subjunctive.", "Quizá + subjuntivo.") },
          { p: "Tu propuesta no es viable. · me temo que", k: ["Me temo que tu propuesta no es viable.", "Me temo que la propuesta no es viable."], e: t("Aviso antes del reparo.", "Warning before the objection.", "Aviso antes da objeção."), h: t("Me temo que…", "Me temo que…", "Me temo que…") },
          { p: "El texto es largo. · un poco", k: ["El texto es un poco largo."], e: t("«Un poco» rebaja la crítica.", "«Un poco» tones the criticism down.", "«Un poco» rebaixa a crítica."), h: t("Es un poco…", "Es un poco…", "Es un poco…") },
          { p: "Tienes que decidirlo hoy. · nosotros", k: ["Tenemos que decidirlo hoy.", "Habría que decidirlo hoy.", "Deberíamos decidirlo hoy."], e: t("«Nosotros» o impersonal: nadie es señalado.", "«Nosotros» or impersonal: nobody is singled out.", "«Nosotros» ou impessoal: ninguém é apontado."), h: t("Tenemos que… / Habría que…", "Tenemos que… / Habría que…", "Tenemos que… / Habría que…") },
          { p: "No quiero ir a la reunión. · me temo que + condicional", k: ["Me temo que no podría ir a la reunión."], e: t("Aviso + condicional.", "Warning + conditional.", "Aviso + condicional."), h: t("Me temo que no podría…", "Me temo que no podría…", "Me temo que no podría…") },
          { p: "Estás equivocado. · quizá + un poco", k: ["Quizá estés un poco equivocado.", "Quizás estés un poco equivocado.", "Tal vez estés un poco equivocado."], e: t("Duda + rebaja: quizá… un poco.", "Doubt + toning down: quizá… un poco.", "Dúvida + rebaixa: quizá… un poco."), h: t("Quizá + subjuntivo + un poco.", "Quizá + subjunctive + un poco.", "Quizá + subjuntivo + un poco.") }
        ]
      }
    ],
    reto: {
      consigna: t("Un cliente te pide por correo un cambio imposible para mañana. Respóndele con tacto: dile que no, ofrécele una alternativa y despídete bien.", "A client emails you an impossible change for tomorrow. Reply with tact: say no, offer an alternative and sign off well.", "Um cliente lhe pede por e-mail uma mudança impossível para amanhã. Responda com tato: diga que não, ofereça uma alternativa e se despeça bem."),
      ruta: ["Estimado cliente: Le agradezco…", "Me temo que…", "Quizá convendría… / Podríamos…", "Quedo a su disposición."],
      lista: [
        t("Un rechazo claro, abierto con un aviso («me temo que…», «lamento decirle que…»).", "A clear refusal, opened with a warning («me temo que…», «lamento decirle que…»).", "Uma recusa clara, aberta com um aviso («me temo que…», «lamento decirle que…»)."),
        t("Una alternativa con condicional o duda («podríamos…», «quizá convendría…»).", "An alternative with the conditional or doubt («podríamos…», «quizá convendría…»).", "Uma alternativa com condicional ou dúvida («podríamos…», «quizá convendría…»)."),
        t("Un agradecimiento y una despedida, siempre con «usted».", "Thanks and a sign-off, always with «usted».", "Um agradecimento e uma despedida, sempre com «usted».")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
