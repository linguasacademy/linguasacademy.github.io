/* Práctica autónoma · B2 · Redes sociales a debate (adultos · S26 debatir y rebatir) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: clasifica conectores, completa, arma la réplica, escucha y escribe, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-redes-a-debate"] = {
    estilo: "libro",
    tematica: "opiniones",
    objetivo: t("Debatir y rebatir: dar tu opinión, aceptar un punto del otro y rebatirlo con razones", "Debate and argue back: give your opinion, accept the other person's point and argue against it with reasons", "Debater e rebater: dar a sua opinião, aceitar um ponto do outro e rebatê-lo com razões"),
    repaso: [
      t("Creo que es útil. · No creo que sea útil.", "I think it's useful. · I don't think it's useful.", "Acho que é útil. · Não acho que seja útil."),
      t("Aunque tiene riesgos, la uso. · A pesar de los riesgos, la uso.", "Even though it has risks, I use it. · Despite the risks, I use it.", "Embora tenha riscos, eu uso. · Apesar dos riscos, eu uso."),
      t("Es verdad que distrae; sin embargo, ayuda a aprender.", "It's true that it's distracting; however, it helps you learn.", "É verdade que distrai; no entanto, ajuda a aprender."),
      t("Por un lado… por otro lado… · Además… · Por lo tanto…", "On the one hand… on the other hand… · Also… · Therefore…", "Por um lado… por outro lado… · Além disso… · Portanto…"),
      t("Estoy de acuerdo contigo. · No estoy de acuerdo con la prohibición.", "I agree with you. · I don't agree with the ban.", "Concordo com você. · Não concordo com a proibição.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Para qué sirve? Pon cada expresión en su grupo.", "What is it for? Put each expression in its group.", "Para que serve? Coloque cada expressão no seu grupo."),
        grupos: [t("Opinar", "Give an opinion", "Opinar"), t("Conceder", "Concede", "Conceder"), t("Rebatir", "Argue back", "Rebater"), t("Concluir", "Conclude", "Concluir")],
        items: [
          { p: m("en mi opinión"), k: 0, e: t("Presenta lo que piensas.", "It introduces what you think.", "Apresenta o que você pensa.") },
          { p: m("aunque"), k: 1, e: t("Aceptas algo del otro lado.", "You accept something from the other side.", "Você aceita algo do outro lado.") },
          { p: m("sin embargo"), k: 2, e: t("Presenta la idea contraria.", "It introduces the opposite idea.", "Apresenta a ideia contrária.") },
          { p: m("por lo tanto"), k: 3, e: t("Saca una consecuencia.", "It draws a consequence.", "Tira uma consequência.") },
          { p: m("me parece que"), k: 0, e: t("Otra forma de opinar.", "Another way to give an opinion.", "Outra forma de opinar.") },
          { p: m("es verdad que"), k: 1, e: t("Reconoces un punto del otro.", "You recognize the other person's point.", "Você reconhece um ponto do outro.") },
          { p: m("no obstante"), k: 2, e: t("Como «sin embargo», más formal.", "Like «sin embargo», more formal.", "Como «sin embargo», mais formal.") },
          { p: m("en conclusión"), k: 3, e: t("Cierra el argumento.", "It closes the argument.", "Fecha o argumento.") },
          { p: m("a pesar de"), k: 1, e: t("«A pesar de» + nombre: concedes.", "«A pesar de» + noun: you concede.", "«A pesar de» + substantivo: você concede.") },
          { p: m("en cambio"), k: 2, e: t("Compara dos posturas opuestas.", "It compares two opposite positions.", "Compara duas posições opostas.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Completa con la forma correcta del verbo.", "Complete with the right form of the verb.", "Complete com a forma correta do verbo."),
        items: [
          { p: "No creo que la ley ___ (ser) la solución.", k: ["sea"], e: t("«No creo que» + subjuntivo: sea.", "«No creo que» + subjunctive: sea.", "«No creo que» + subjuntivo: sea.") },
          { p: "Creo que los padres ___ (tener) que vigilar.", k: ["tienen"], e: t("«Creo que» + indicativo: tienen.", "«Creo que» + indicative: tienen.", "«Creo que» + indicativo: tienen.") },
          { p: "No me parece que ___ (ser) justo prohibirlo todo.", k: ["sea"], e: t("Negación de opinión + subjuntivo.", "Negative opinion + subjunctive.", "Opinião negativa + subjuntivo.") },
          { p: "Es verdad que las redes ___ (distraer), pero ayudan.", k: ["distraen"], e: t("«Es verdad que» + indicativo.", "«Es verdad que» + indicative.", "«Es verdad que» + indicativo.") },
          { p: "Es posible que la prohibición no ___ (funcionar).", k: ["funcione"], e: t("«Es posible que» + subjuntivo.", "«Es posible que» + subjunctive.", "«Es posible que» + subjuntivo.") },
          { p: "Me parece que los jóvenes ___ (mentir) sobre su edad.", k: ["mienten"], e: t("«Me parece que» + indicativo; mentir → mienten.", "«Me parece que» + indicative; mentir → mienten.", "«Me parece que» + indicativo; mentir → mienten.") },
          { p: "No pienso que los niños ___ (poder) controlarse solos.", k: ["puedan"], e: t("«No pienso que» + subjuntivo: puedan.", "«No pienso que» + subjunctive: puedan.", "«No pienso que» + subjuntivo: puedan.") },
          { p: "Prefiero que los colegios ___ (enseñar) a usar las redes.", k: ["enseñen", "ensenen"], e: t("«Prefiero que» + subjuntivo: enseñen.", "«Prefiero que» + subjunctive: enseñen.", "«Prefiero que» + subjuntivo: enseñen.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Rebate con las fichas. Sobran palabras.", "Argue back with the tiles. Some words are extra.", "Rebata com as peças. Sobram palavras."),
        items: [
          { p: t("Rebate: «Las redes solo traen problemas.»", "Argue back: social media only brings problems.", "Rebata: as redes só trazem problemas."), k: "Aunque tienen riesgos, también nos conectan.", x: ["A", "pesar"], e: t("«Aunque» + verbo conjugado.", "«Aunque» + conjugated verb.", "«Aunque» + verbo conjugado."), h: t("Empieza con «Aunque».", "Start with «Aunque».", "Comece com «Aunque».") },
          { p: t("Di que no crees que prohibir sea la solución.", "I don't think banning is the solution.", "Não acho que proibir seja a solução."), k: "No creo que prohibir sea la solución.", x: ["es", "pienso"], e: t("«No creo que» + subjuntivo.", "«No creo que» + subjunctive.", "«No creo que» + subjuntivo."), h: t("Empieza con «No».", "Start with «No».", "Comece com «No».") },
          { p: t("Acepta que distraen y rebate.", "It's true that they distract, but they help.", "É verdade que distraem, mas ajudam."), k: "Es verdad que distraen, pero ayudan.", x: ["sean", "aunque"], e: t("Primero concedes; después «pero».", "First you concede; then «pero».", "Primeiro você concede; depois «pero»."), h: t("Empieza con «Es».", "Start with «Es».", "Comece com «Es».") },
          { p: t("Di que no estás de acuerdo con la ley.", "I don't agree with the law.", "Não concordo com a lei."), k: "No estoy de acuerdo con la ley.", x: ["soy", "en"], e: t("«Estar de acuerdo con».", "«Estar de acuerdo con».", "«Estar de acuerdo con».") , h: t("Empieza con «No».", "Start with «No».", "Comece com «No».") },
          { p: t("Da el segundo argumento.", "On the other hand, children learn a lot.", "Por outro lado, as crianças aprendem muito."), k: "Por otro lado, los niños aprenden mucho.", x: ["otra", "mucha"], e: t("«Por otro lado» abre otro argumento.", "«Por otro lado» opens another argument.", "«Por otro lado» abre outro argumento."), h: t("Empieza con «Por».", "Start with «Por».", "Comece com «Por».") },
          { p: t("Acepta los riesgos con «a pesar de».", "Despite the risks, I use social media.", "Apesar dos riscos, eu uso as redes."), k: "A pesar de los riesgos, uso las redes.", x: ["que", "aunque"], e: t("«A pesar de» + nombre, sin «que».", "«A pesar de» + noun, no «que».", "«A pesar de» + substantivo, sem «que»."), h: t("Empieza con «A».", "Start with «A».", "Comece com «A».") },
          { p: t("Saca la conclusión.", "Therefore, it's better to educate.", "Portanto, é melhor educar."), k: "Por lo tanto, es mejor educar.", x: ["sea", "aunque"], e: t("«Por lo tanto» + consecuencia.", "«Por lo tanto» + consequence.", "«Por lo tanto» + consequência."), h: t("Empieza con «Por».", "Start with «Por».", "Comece com «Por».") },
          { p: t("Rebate con «sin embargo».", "However, the law isn't working.", "No entanto, a lei não está funcionando."), k: "Sin embargo, la ley no está funcionando.", x: ["pero", "funcione"], e: t("«Sin embargo» presenta lo contrario.", "«Sin embargo» introduces the opposite.", "«Sin embargo» apresenta o contrário."), h: t("Empieza con «Sin».", "Start with «Sin».", "Comece com «Sin».") }
        ]
      },
      {
        tipo: "escucha",
        consigna: t("Escucha y escribe lo que oyes.", "Listen and write what you hear.", "Ouça e escreva o que ouvir."),
        items: [
          { k: ["No estoy de acuerdo.", "No estoy de acuerdo"], modo: "escribe", e: t("«de acuerdo», dos palabras.", "«de acuerdo», two words.", "«de acuerdo», duas palavras.") },
          { k: ["No creo que sea justo.", "No creo que sea justo"], modo: "escribe", e: t("«sea», subjuntivo de «ser».", "«sea», subjunctive of «ser».", "«sea», subjuntivo de «ser».") },
          { k: ["Sin embargo, tiene riesgos.", "Sin embargo tiene riesgos"], modo: "escribe", e: t("«embargo» con b y g.", "«embargo» with b and g.", "«embargo» com b e g.") },
          { k: ["Aunque sea difícil, vale la pena.", "Aunque sea difícil vale la pena"], modo: "escribe", e: t("«vale la pena» = merece el esfuerzo.", "«vale la pena» = it's worth it.", "«vale la pena» = vale a pena.") },
          { k: ["Es verdad que distraen.", "Es verdad que distraen"], modo: "escribe", e: t("«distraen», con «ae».", "«distraen», with «ae».", "«distraen», com «ae».") },
          { k: ["Por lo tanto, hay que educar.", "Por lo tanto hay que educar"], modo: "escribe", e: t("«hay que» + infinitivo.", "«hay que» + infinitive.", "«hay que» + infinitivo.") },
          { k: ["Además, las multas son altas.", "Además las multas son altas"], modo: "escribe", e: t("«Además» lleva tilde.", "«Además» has an accent.", "«Además» tem acento.") },
          { k: ["En conclusión, prefiero educar.", "En conclusión prefiero educar"], modo: "escribe", e: t("«conclusión» lleva tilde.", "«conclusión» has an accent.", "«conclusión» tem acento.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Niega la opinión con «No creo que». Escribe la frase completa.", "Deny the opinion with «No creo que». Write the whole sentence.", "Negue a opinião com «No creo que». Escreva a frase completa."),
        items: [
          { p: "Creo que la ley es justa.", k: ["No creo que la ley sea justa."], e: t("es → sea.", "es → sea.", "es → sea."), h: m("No creo que la ley…") },
          { p: "Creo que los niños pueden controlarse.", k: ["No creo que los niños puedan controlarse."], e: t("pueden → puedan.", "pueden → puedan.", "pueden → puedan."), h: m("No creo que los niños…") },
          { p: "Creo que las redes tienen la culpa.", k: ["No creo que las redes tengan la culpa."], e: t("tienen → tengan.", "tienen → tengan.", "tienen → tengan."), h: m("No creo que las redes…") },
          { p: "Creo que la prohibición funciona.", k: ["No creo que la prohibición funcione."], e: t("funciona → funcione.", "funciona → funcione.", "funciona → funcione."), h: m("No creo que la prohibición…") },
          { p: "Creo que los jóvenes dicen la verdad.", k: ["No creo que los jóvenes digan la verdad."], e: t("dicen → digan.", "dicen → digan.", "dicen → digan."), h: m("No creo que los jóvenes…") },
          { p: "Creo que hay una solución fácil.", k: ["No creo que haya una solución fácil."], e: t("hay → haya.", "hay → haya.", "hay → haya."), h: m("No creo que…") },
          { p: "Creo que los padres saben qué hacer.", k: ["No creo que los padres sepan qué hacer."], e: t("saben → sepan.", "saben → sepan.", "saben → sepan."), h: m("No creo que los padres…") },
          { p: "Creo que las empresas van a cumplir.", k: ["No creo que las empresas vayan a cumplir."], e: t("van → vayan.", "van → vayan.", "van → vayan."), h: m("No creo que las empresas…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un foro pregunta: «¿Hay que prohibir las redes sociales a los menores de 16 años?». Escribe tu comentario: tu opinión, un argumento del otro lado que aceptas y rebates, y tu conclusión.", "A forum asks: «Should social media be banned for under-16s?». Write your comment: your opinion, an argument from the other side that you accept and argue back, and your conclusion.", "Um fórum pergunta: «É preciso proibir as redes sociais a menores de 16 anos?». Escreva o seu comentário: sua opinião, um argumento do outro lado que você aceita e rebate, e sua conclusão."),
      ruta: ["En mi opinión,…", "Por un lado,… Por otro lado,…", "Es verdad que…; sin embargo,…", "No creo que…", "Además,…", "Por lo tanto,… / En conclusión,…"],
      lista: [
        t("Tu opinión clara al principio.", "Your clear opinion at the start.", "Sua opinião clara no começo."),
        t("Una concesión: «aunque», «es verdad que…».", "A concession: «aunque», «es verdad que…».", "Uma concessão: «aunque», «es verdad que…»."),
        t("«No creo que» + subjuntivo.", "«No creo que» + subjunctive.", "«No creo que» + subjuntivo."),
        t("Dos conectores: «sin embargo», «además», «por otro lado»…", "Two connectors: «sin embargo», «además», «por otro lado»…", "Dois conectores: «sin embargo», «además», «por otro lado»…"),
        t("Una conclusión: «por lo tanto», «en conclusión».", "A conclusion: «por lo tanto», «en conclusión».", "Uma conclusão: «por lo tanto», «en conclusión».")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
