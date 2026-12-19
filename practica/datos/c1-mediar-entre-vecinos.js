/* Práctica autónoma · C1 · Mediar entre vecinos (adultos · S32 mediar entre personas) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: clasifica, empareja, elige, escucha y arma, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["c1-mediar-entre-vecinos"] = {
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Mediar entre dos personas: reformular lo que dice cada una, atenuar y proponer un acuerdo", "Mediate between two people: rephrase what each one says, soften and propose an agreement", "Mediar entre duas pessoas: reformular o que cada uma diz, atenuar e propor um acordo"),
    repaso: [
      t("Si no entiendo mal, … · O sea, que… · Lo que usted dice es…", "If I understand correctly, … · So… · What you're saying is…", "Se entendi bem, … · Ou seja, … · O que o senhor está dizendo é…"),
      t("¿No sería mejor que habláramos? · Quizás podríamos…", "Wouldn't it be better if we talked? · Maybe we could…", "Não seria melhor que conversássemos? · Talvez pudéssemos…"),
      t("Propongo que / Sugiero que + presente de subjuntivo: Propongo que firmen.", "I suggest that + present subjunctive: Propongo que firmen.", "Proponho que / Sugiro que + presente do subjuntivo: Propongo que firmen."),
      t("Lo ideal sería que + imperfecto de subjuntivo: Lo ideal sería que todos respetaran el horario.", "Ideally + imperfect subjunctive: Lo ideal sería que todos respetaran el horario.", "O ideal seria que + imperfeito do subjuntivo: Lo ideal sería que todos respetaran el horario."),
      t("¿Qué les parece si…? · ¿Estarían dispuestos a…?", "How about…? · Would you be willing to…?", "Que tal se…? · Vocês estariam dispostos a…?")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Qué hace el mediador con cada frase? Ponla en su grupo.", "What does the mediator do with each sentence? Put it in its group.", "O que o mediador faz com cada frase? Coloque-a no seu grupo."),
        grupos: [t("Reformular", "Rephrase", "Reformular"), t("Atenuar", "Soften", "Atenuar"), t("Proponer", "Propose", "Propor"), t("Cerrar el acuerdo", "Close the deal", "Fechar o acordo")],
        items: [
          { p: m("si no entiendo mal"), k: 0, e: t("Repites lo que dijo el otro para comprobarlo.", "You repeat what the other person said to check it.", "Você repete o que o outro disse para conferir.") },
          { p: m("o sea, que…"), k: 0, e: t("Resumes con otras palabras.", "You sum up in other words.", "Você resume com outras palavras.") },
          { p: m("lo que le preocupa es…"), k: 0, e: t("Nombras el interés, no la queja.", "You name the interest, not the complaint.", "Você nomeia o interesse, não a queixa.") },
          { p: m("¿no sería mejor que…?"), k: 1, e: t("Una pregunta suaviza la propuesta.", "A question softens the proposal.", "Uma pergunta suaviza a proposta.") },
          { p: m("quizás podríamos…"), k: 1, e: t("«Quizás» y el condicional bajan el tono.", "«Quizás» and the conditional lower the tone.", "«Quizás» e o condicional baixam o tom.") },
          { p: m("propongo que…"), k: 2, e: t("Presentas una solución.", "You present a solution.", "Você apresenta uma solução.") },
          { p: m("¿qué les parece si…?"), k: 2, e: t("Propones a los dos a la vez.", "You propose to both at once.", "Você propõe aos dois ao mesmo tempo.") },
          { p: m("entonces, quedamos en que…"), k: 3, e: t("Repites lo acordado.", "You repeat what was agreed.", "Você repete o que foi combinado.") },
          { p: m("¿estamos de acuerdo?"), k: 3, e: t("Pides el sí de los dos.", "You ask both for a yes.", "Você pede o sim dos dois.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada queja con la reformulación neutral del mediador.", "Match each complaint with the mediator's neutral rephrasing.", "Ligue cada queixa com a reformulação neutra do mediador."),
        pares: [
          ["¡Esos turistas no dejan dormir!", m("Lo que le molesta es el ruido de noche.")],
          ["¡Es mi apartamento y hago lo que quiero!", m("O sea, que para usted es importante decidir sobre lo suyo.")],
          ["¡La escalera huele a basura!", m("Lo que necesita es una escalera limpia.")],
          ["¡Nadie me avisa de nada!", m("Si no entiendo mal, quiere que la informen.")],
          ["¡Sin ese dinero no llego a fin de mes!", m("O sea, que ese ingreso es importante para vivir.")],
          ["¡Ya me quejé tres veces y nada!", m("Lo que usted dice es que nadie la ha escuchado.")],
          ["¡Yo no puedo vigilar a cada huésped!", m("Si no entiendo mal, no puede controlar a todos.")],
          ["¡Llevo treinta años en este edificio!", m("O sea, que este es su hogar desde hace mucho.")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige la forma correcta.", "Choose the right form.", "Escolha a forma correta."),
        items: [
          { p: "Propongo que los huéspedes ___ las normas.", o: [m("firmen"), m("firman"), m("firmaran")], k: 0, e: t("«Propongo que» + presente de subjuntivo.", "«Propongo que» + present subjunctive.", "«Propongo que» + presente do subjuntivo.") },
          { p: "Lo ideal sería que nadie ___ ruido después de las diez.", o: [m("hiciera"), m("hace"), m("haga")], k: 0, e: t("«Sería» pide imperfecto de subjuntivo.", "«Sería» takes the imperfect subjunctive.", "«Sería» pede imperfeito do subjuntivo.") },
          { p: "¿No sería mejor que ___ cada mes?", o: [m("habláramos"), m("hablamos"), m("hablemos")], k: 0, e: t("Condicional + imperfecto de subjuntivo.", "Conditional + imperfect subjunctive.", "Condicional + imperfeito do subjuntivo.") },
          { p: "¿Qué les parece si ___ una caneca en el patio?", o: [m("ponemos"), m("pongamos"), m("pusiéramos")], k: 0, e: t("Después de «si» va el indicativo.", "After «si» comes the indicative.", "Depois de «si» vem o indicativo.") },
          { p: "Sugiero que Andrés ___ su teléfono en la portería.", o: [m("deje"), m("deja"), m("dejaría")], k: 0, e: t("«Sugiero que» + subjuntivo: deje.", "«Sugiero que» + subjunctive: deje.", "«Sugiero que» + subjuntivo: deje.") },
          { p: "Si no ___ mal, el problema es la hora.", o: [m("entiendo"), m("entienda"), m("entendiera")], k: 0, e: t("Fórmula fija: «si no entiendo mal».", "Fixed phrase: «si no entiendo mal».", "Fórmula fixa: «si no entiendo mal».") },
          { p: "¿Estarían ___ a probar un mes?", o: [m("dispuestos"), m("disponibles"), m("dispuesto")], k: 0, e: t("«Estar dispuesto a» = aceptar hacer algo.", "«Estar dispuesto a» = be willing to.", "«Estar dispuesto a» = estar disposto a.") },
          { p: "Me alegra que ___ llegado a un acuerdo.", o: [m("hayan"), m("han"), m("habían")], k: 0, e: t("Emoción + que + subjuntivo.", "Emotion + que + subjunctive.", "Emoção + que + subjuntivo.") }
        ]
      },
      {
        tipo: "escucha",
        consigna: t("Escucha y arma la frase. Sobran palabras.", "Listen and build the sentence. Some words are extra.", "Ouça e monte a frase. Sobram palavras."),
        items: [
          { k: "Si no entiendo mal, usted necesita dormir.", x: ["bien", "necesite"], e: t("«Si no entiendo mal» abre la reformulación.", "«Si no entiendo mal» opens the rephrasing.", "«Si no entiendo mal» abre a reformulação.") },
          { k: "Propongo que hablen con calma.", x: ["hablan", "propone"], e: t("«Propongo que» + subjuntivo.", "«Propongo que» + subjunctive.", "«Propongo que» + subjuntivo.") },
          { k: "¿Qué les parece si firmamos un acuerdo?", x: ["firmemos", "le"], e: t("«Les», porque hablas a dos personas.", "«Les», because you speak to two people.", "«Les», porque você fala com duas pessoas.") },
          { k: "Lo ideal sería que todos respetaran el horario.", x: ["respetan", "es"], e: t("«Sería que» + imperfecto de subjuntivo.", "«Sería que» + imperfect subjunctive.", "«Sería que» + imperfeito do subjuntivo.") },
          { k: "O sea, que el problema es la basura.", x: ["dice", "son"], e: t("«O sea, que» resume.", "«O sea, que» sums up.", "«O sea, que» resume.") },
          { k: "¿Estarían dispuestos a probar un mes?", x: ["dispuesto", "en"], e: t("Plural: «estarían dispuestos».", "Plural: «estarían dispuestos».", "Plural: «estarían dispuestos».") },
          { k: "Quizás podríamos buscar otra solución.", x: ["podemos", "otro"], e: t("«Quizás» + condicional suaviza.", "«Quizás» + conditional softens.", "«Quizás» + condicional suaviza.") },
          { k: "Entonces, quedamos en que no habrá ruido.", x: ["quedan", "hay"], e: t("«Quedar en» = acordar.", "«Quedar en» = agree on.", "«Quedar en» = combinar.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Suaviza la orden con «¿No sería mejor que…?». Escribe la frase completa.", "Soften the order with «¿No sería mejor que…?». Write the whole sentence.", "Suavize a ordem com «¿No sería mejor que…?». Escreva a frase completa."),
        items: [
          { p: "¡Hablen con el dueño!", k: ["¿No sería mejor que hablaran con el dueño?", "¿No sería mejor que hablasen con el dueño?"], e: t("hablen → hablaran.", "hablen → hablaran.", "hablen → hablaran."), h: m("¿No sería mejor que…?") },
          { p: "¡Cierre el apartamento!", k: ["¿No sería mejor que cerrara el apartamento?", "¿No sería mejor que cerrase el apartamento?"], e: t("cierre → cerrara.", "cierre → cerrara.", "cierre → cerrara."), h: m("¿No sería mejor que…?") },
          { p: "¡Saquen la basura temprano!", k: ["¿No sería mejor que sacaran la basura temprano?", "¿No sería mejor que sacasen la basura temprano?"], e: t("saquen → sacaran.", "saquen → sacaran.", "saquen → sacaran."), h: m("¿No sería mejor que…?") },
          { p: "¡Ponga un horario!", k: ["¿No sería mejor que pusiera un horario?", "¿No sería mejor que pusiese un horario?"], e: t("ponga → pusiera (irregular).", "ponga → pusiera (irregular).", "ponga → pusiera (irregular)."), h: m("¿No sería mejor que…?") },
          { p: "¡Vengan a la reunión!", k: ["¿No sería mejor que vinieran a la reunión?", "¿No sería mejor que viniesen a la reunión?"], e: t("vengan → vinieran (irregular).", "vengan → vinieran (irregular).", "vengan → vinieran (irregular)."), h: m("¿No sería mejor que…?") },
          { p: "¡Hagan menos ruido!", k: ["¿No sería mejor que hicieran menos ruido?", "¿No sería mejor que hiciesen menos ruido?"], e: t("hagan → hicieran (irregular).", "hagan → hicieran (irregular).", "hagan → hicieran (irregular)."), h: m("¿No sería mejor que…?") },
          { p: "¡Dé su teléfono a los vecinos!", k: ["¿No sería mejor que diera su teléfono a los vecinos?", "¿No sería mejor que diese su teléfono a los vecinos?"], e: t("dé → diera.", "dé → diera.", "dé → diera."), h: m("¿No sería mejor que…?") },
          { p: "¡Lean las normas del edificio!", k: ["¿No sería mejor que leyeran las normas del edificio?", "¿No sería mejor que leyesen las normas del edificio?"], e: t("lean → leyeran (con y).", "lean → leyeran (with y).", "lean → leyeran (com y)."), h: m("¿No sería mejor que…?") }
        ]
      }
    ],
    reto: {
      consigna: t("Dos vecinos de tu edificio no se ponen de acuerdo (ruido, mascotas, el parqueadero…). Escribe a la administración como mediador: resume la postura de cada uno, sus intereses y tu propuesta de acuerdo.", "Two neighbours in your building can't agree (noise, pets, parking…). Write to the building management as a mediator: sum up each side's position, their interests and your proposed agreement.", "Dois vizinhos do seu prédio não chegam a um acordo (barulho, animais, estacionamento…). Escreva à administração como mediador: resuma a posição de cada um, os interesses e a sua proposta de acordo."),
      ruta: ["Estimada administración:", "Les escribo para contarles…", "Por un lado,… Si no entiendo mal, lo que le preocupa es…", "Por otro lado,… O sea, que…", "Propongo que… / Lo ideal sería que…", "Cordialmente,"],
      lista: [
        t("Un saludo y una despedida formales.", "A formal greeting and goodbye.", "Uma saudação e uma despedida formais."),
        t("Una reformulación neutral de cada parte.", "A neutral rephrasing of each side.", "Uma reformulação neutra de cada parte."),
        t("«Propongo que / sugiero que» + subjuntivo.", "«Propongo que / sugiero que» + subjunctive.", "«Propongo que / sugiero que» + subjuntivo."),
        t("Una propuesta atenuada: «lo ideal sería que…», «¿no sería mejor que…?».", "A softened proposal: «lo ideal sería que…», «¿no sería mejor que…?».", "Uma proposta atenuada: «lo ideal sería que…», «¿no sería mejor que…?»."),
        t("Conectores: «por un lado», «por otro», «además».", "Connectors: «por un lado», «por otro», «además».", "Conectores: «por un lado», «por otro», «además».")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
