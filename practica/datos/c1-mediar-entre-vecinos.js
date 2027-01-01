/* Práctica autónoma · C1 · Mediar entre vecinos (adultos · S32 mediar entre personas) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: clasifica, empareja, elige, escucha y arma, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { vecinas: U("1673746213987-dd46edd18be8") };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["c1-mediar-entre-vecinos"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás mediar entre dos personas: reformular lo que dice cada una, atenuar y proponer un acuerdo.", "By the end, you'll be able to mediate between two people: rephrase what each one says, soften and propose an agreement.", "Ao terminar, você conseguirá mediar entre duas pessoas: reformular o que cada uma diz, atenuar e propor um acordo."),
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
        tipo: "mezcla",
        consigna: t("Lee, elige y media.", "Read, choose and mediate.", "Leia, escolha e faça a mediação."),
        items: [
          { tipo: "ordena", pista: "e", k: "Si no entiendo mal, usted necesita dormir.", x: ["bien", "necesite"], p: t("Fórmula prudente para reformular, en negativo. Después, un hecho: indicativo.", "A cautious formula to rephrase, in the negative. Then a fact: indicative.", "Fórmula cautelosa para reformular, na negativa. Depois, um fato: indicativo."), e: t("«Si no entiendo mal» abre la reformulación.", "«Si no entiendo mal» opens the rephrasing.", "«Si no entiendo mal» abre a reformulação.") },
          { tipo: "elige", p: "Propongo que los dueños ___ las mascotas con correa.", o: [m("saquen"), m("sacan"), m("sacaran")], k: 0, e: t("«Propongo que» + presente de subjuntivo.", "«Propongo que» + present subjunctive.", "«Propongo que» + presente do subjuntivo.") },
          { tipo: "dialogo", l: [["Vecina", "¡Los turistas hacen ruido toda la noche!"], ["Mediador", "Si no entiendo mal, lo que le ___ es poder dormir."]], o: [m("preocupa"), m("preocupe"), m("preocupara")], k: 0, e: t("Reformulas un hecho: indicativo, «preocupa».", "You rephrase a fact: indicative, «preocupa».", "Você reformula um fato: indicativo, «preocupa».") },
          { tipo: "ordena", pista: "e", k: "¿Qué les parece si firmamos un acuerdo?", x: ["firmemos", "le"], p: t("Hablas a dos personas a la vez. Después de «si», indicativo.", "You speak to two people at once. After «si», indicative.", "Você fala com duas pessoas ao mesmo tempo. Depois de «si», indicativo."), e: t("«Les», porque hablas a dos personas.", "«Les», because you speak to two people.", "«Les», porque você fala com duas pessoas.") },
          { tipo: "elige", p: "¿No sería mejor que ___ turnos para el parqueadero?", o: [m("hiciéramos"), m("hacemos"), m("haríamos")], k: 0, e: t("Condicional + imperfecto de subjuntivo.", "Conditional + imperfect subjunctive.", "Condicional + imperfeito do subjuntivo.") },
          { tipo: "vf", f: F.vecinas, alt: t("Dos vecinas conversan frente a sus puertas", "Two neighbours talk in front of their doors", "Duas vizinhas conversam diante das portas"), p: "Las vecinas conversan dentro de un ascensor.", k: 1, e: t("No: hablan frente a sus puertas.", "No: they are talking in front of their doors.", "Não: conversam diante das portas.") },
          { tipo: "elige", p: "¿Qué les parece si ___ el salón comunal por turnos?", o: [m("usamos"), m("usemos"), m("usar")], k: 0, e: t("Después de «si» va el indicativo.", "After «si» comes the indicative.", "Depois de «si» vem o indicativo.") },
          { tipo: "ordena", pista: "e", k: ["Lo ideal sería que todos respetaran el horario.", "Lo ideal sería que respetaran todos el horario."], x: ["respetan", "es"], p: t("Ideal hipotético: condicional + que + imperfecto de subjuntivo.", "Hypothetical ideal: conditional + que + imperfect subjunctive.", "Ideal hipotético: condicional + que + imperfeito do subjuntivo."), e: t("«Sería que» + imperfecto de subjuntivo.", "«Sería que» + imperfect subjunctive.", "«Sería que» + imperfeito do subjuntivo.") },
          { tipo: "dialogo", l: [["Mediador", "¿___ dispuestos a probar un mes?"], ["Vecinos", "Sí, probemos."]], o: [m("Estarían"), m("Serían"), m("Habrían")], k: 0, e: t("«Estar dispuesto a»; el condicional suaviza.", "«Estar dispuesto a»; the conditional softens.", "«Estar dispuesto a»; o condicional suaviza.") },
          { tipo: "elige", p: "Me alegra que ___ encontrado una solución.", o: [m("hayan"), m("han"), m("habían")], k: 0, e: t("Emoción + que + subjuntivo.", "Emotion + que + subjunctive.", "Emoção + que + subjuntivo.") }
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
      consigna: t("Dos vecinos de tu edificio no se ponen de acuerdo (ruido, mascotas, el parqueadero…). Escribe a la administración como mediador: resume la postura de cada uno, sus intereses y tu propuesta de acuerdo. Imprevisto: uno de los dos acaba de mandar una queja formal a la administración. Propón cómo desactivar el conflicto antes de la asamblea. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Two neighbours in your building can't agree (noise, pets, parking…). Write to the building management as a mediator: sum up each side's position, their interests and your proposed agreement. Unexpected turn: one of them has just sent a formal complaint to the management. Propose how to defuse the conflict before the residents' meeting. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Dois vizinhos do seu prédio não chegam a um acordo (barulho, animais, estacionamento…). Escreva à administração como mediador: resuma a posição de cada um, os interesses e a sua proposta de acordo. Imprevisto: um dos dois acaba de enviar uma queixa formal à administração. Proponha como desarmar o conflito antes da assembleia. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Estimada administración:", "Les escribo para contarles…", "Por un lado,… Si no entiendo mal, lo que le preocupa es…", "Por otro lado,… O sea, que…", "Propongo que… / Lo ideal sería que…", "Cordialmente,", "Antes de la asamblea, ¿no sería mejor que…?"],
      lista: [
        t("Un saludo y una despedida formales.", "A formal greeting and goodbye.", "Uma saudação e uma despedida formais."),
        t("Una reformulación neutral de cada parte.", "A neutral rephrasing of each side.", "Uma reformulação neutra de cada parte."),
        t("«Propongo que / sugiero que» + subjuntivo.", "«Propongo que / sugiero que» + subjunctive.", "«Propongo que / sugiero que» + subjuntivo."),
        t("Una propuesta atenuada: «lo ideal sería que…», «¿no sería mejor que…?».", "A softened proposal: «lo ideal sería que…», «¿no sería mejor que…?».", "Uma proposta atenuada: «lo ideal sería que…», «¿no sería mejor que…?»."),
        t("Conectores: «por un lado», «por otro», «además».", "Connectors: «por un lado», «por otro», «además».", "Conectores: «por un lado», «por otro», «además»."),
        t("Qué hacer con la queja formal antes de la asamblea.", "What to do about the formal complaint before the meeting.", "O que fazer com a queixa formal antes da assembleia.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
