/* Práctica autónoma · B2 · Redes sociales a debate (adultos · S26 debatir y rebatir) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: clasifica conectores, completa, arma la réplica, escucha y escribe, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { ninos: U("1635243180684-7f2c8cea1906"), anden: U("1610070835787-e209e94b56e2"), sofa: U("1690656111993-9e57cf407923"), mesa: U("1764391801025-9cee2194f564") };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-redes-a-debate"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "opiniones",
    objetivo: t("Al terminar, podrás debatir y rebatir: dar tu opinión, aceptar un punto del otro y rebatirlo con razones.", "By the end, you'll be able to debate and argue back: give your opinion, accept the other person's point and argue against it with reasons.", "Ao terminar, você conseguirá debater e rebater: dar a sua opinião, aceitar um ponto do outro e rebatê-lo com razões."),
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
        tipo: "mezcla",
        consigna: t("Completa y rebate.", "Complete and argue back.", "Complete e rebata."),
        items: [
          { tipo: "completa", p: "No creo que la ley ___ (resolver) el problema.", k: ["resuelva"], e: t("«No creo que» + subjuntivo: resuelva.", "«No creo que» + subjunctive: resuelva.", "«No creo que» + subjuntivo: resuelva.") },
          { tipo: "ordena", p: t("Rebate: «Las redes solo traen problemas.»", "Argue back: social media only brings problems.", "Rebata: as redes só trazem problemas."), k: ["Aunque tienen riesgos, también nos conectan.", "También nos conectan, aunque tienen riesgos."], x: ["A", "pesar"], e: t("«Aunque» + verbo conjugado.", "«Aunque» + conjugated verb.", "«Aunque» + verbo conjugado."), h: t("Empieza con «Aunque».", "Start with «Aunque».", "Comece com «Aunque».") },
          { tipo: "dialogo", l: [["A", "Las redes son malas para los niños y punto."], ["B", "No creo que ___ tan simple."]], o: [m("sea"), m("es"), m("será")], k: 0, e: t("«No creo que» + subjuntivo: sea.", "«No creo que» + subjunctive: sea.", "«No creo que» + subjuntivo: sea.") },
          { tipo: "completa", p: "Creo que los padres ___ (tener) que vigilar.", k: ["tienen"], e: t("«Creo que» + indicativo: tienen.", "«Creo que» + indicative: tienen.", "«Creo que» + indicativo: tienen.") },
          { tipo: "ordena", p: t("Acepta que distraen y rebate.", "It's true that they distract, but they help.", "É verdade que distraem, mas ajudam."), k: "Es verdad que distraen, pero ayudan.", x: ["sean", "aunque"], e: t("Primero concedes; después «pero».", "First you concede; then «pero».", "Primeiro você concede; depois «pero»."), h: t("Empieza con «Es».", "Start with «Es».", "Comece com «Es».") },
          { tipo: "vf", f: F.ninos, alt: t("Dos niños en una cama miran sus celulares", "Two children on a bed look at their phones", "Duas crianças na cama olham o celular"), p: "Los niños leen un libro en la cama.", k: 1, e: t("No: miran sus celulares.", "No: they are looking at their phones.", "Não: estão olhando o celular.") },
          { tipo: "completa", p: "Es posible que la prohibición no ___ (funcionar).", k: ["funcione"], e: t("«Es posible que» + subjuntivo.", "«Es posible que» + subjunctive.", "«Es posible que» + subjuntivo.") },
          { tipo: "ordena", p: t("Saca la conclusión.", "Therefore, it's better to educate.", "Portanto, é melhor educar."), k: "Por lo tanto, es mejor educar.", x: ["sea", "aunque"], e: t("«Por lo tanto» + consecuencia.", "«Por lo tanto» + consequence.", "«Por lo tanto» + consequência."), h: t("Empieza con «Por».", "Start with «Por».", "Comece com «Por».") },
          { tipo: "dialogo", l: [["A", "Hay que prohibirlas."], ["B", "Es verdad que tienen riesgos; ___, prohibir no educa."]], o: [m("sin embargo"), m("por lo tanto"), m("además")], k: 0, e: t("Concedes y luego rebates: «sin embargo».", "You concede, then argue back: «sin embargo».", "Você concede e depois rebate: «sin embargo».") },
          { tipo: "completa", p: "Prefiero que los colegios ___ (enseñar) a usar las redes.", k: ["enseñen"], e: t("«Prefiero que» + subjuntivo: enseñen.", "«Prefiero que» + subjunctive: enseñen.", "«Prefiero que» + subjuntivo: enseñen.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, arma y opina.", "Read, build and give your view.", "Leia, monte e opine."),
        items: [
          { tipo: "ordena", pista: "e", k: ["No estoy de acuerdo.", "No estoy de acuerdo"], e: t("«de acuerdo», dos palabras.", "«de acuerdo», two words.", "«de acuerdo», duas palavras.") },
          { tipo: "foto", p: "Tres amigas miran el celular en la calle.", f: [F.anden, F.sofa, F.mesa], alt: [t("Tres jóvenes en el andén con sus celulares", "Three young women on the sidewalk with their phones", "Três jovens na calçada com o celular"), t("Un joven en un sofá con su celular", "A young man on a sofa with his phone", "Um jovem no sofá com o celular"), t("Cuatro personas conversan en una mesa", "Four people talk at a table", "Quatro pessoas conversam numa mesa")], k: 0, e: t("el andén = la acera de la calle.", "el andén = the sidewalk.", "el andén = a calçada.") },
          { tipo: "ordena", pista: "e", k: ["No creo que sea justo.", "No creo que sea justo"], e: t("«sea», subjuntivo de «ser».", "«sea», subjunctive of «ser».", "«sea», subjuntivo de «ser».") },
          { tipo: "ordena", pista: "e", k: ["Aunque es difícil, vale la pena.", "Aunque es difícil vale la pena", "Vale la pena, aunque es difícil."], e: t("«vale la pena» = merece el esfuerzo.", "«vale la pena» = it's worth it.", "«vale la pena» = vale a pena.") },
          { tipo: "ordena", pista: "e", k: ["Es verdad que distraen.", "Es verdad que distraen"], e: t("«distraen», con «ae».", "«distraen», with «ae».", "«distraen», com «ae».") },
          { tipo: "dialogo", l: [["A", "¿Crees que la ley va a funcionar?"], ["B", "Me parece que no ___: muchos mienten sobre su edad."]], o: [m("funciona"), m("funcione"), m("funcionara")], k: 0, e: t("«Me parece que» + indicativo, aunque haya «no» después.", "«Me parece que» + indicative, even with «no» after it.", "«Me parece que» + indicativo, mesmo com «no» depois.") },
          { tipo: "ordena", pista: "e", k: ["Por lo tanto, hay que educar.", "Por lo tanto hay que educar"], e: t("«hay que» + infinitivo.", "«hay que» + infinitive.", "«hay que» + infinitivo.") },
          { tipo: "ordena", p: t("Acepta los riesgos con «a pesar de».", "Despite the risks, I use social media.", "Apesar dos riscos, eu uso as redes."), k: ["A pesar de los riesgos, uso las redes.", "Uso las redes a pesar de los riesgos."], x: ["que", "aunque"], e: t("«A pesar de» + nombre, sin «que».", "«A pesar de» + noun, no «que».", "«A pesar de» + substantivo, sem «que»."), h: t("Empieza con «A».", "Start with «A».", "Comece com «A».") },
          { tipo: "ordena", pista: "e", k: ["En conclusión, prefiero educar.", "En conclusión prefiero educar"], e: t("«conclusión» lleva tilde.", "«conclusión» has an accent.", "«conclusión» tem acento.") }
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
      consigna: t("Un foro pregunta: «¿Hay que prohibir las redes sociales a los menores de 16 años?». Escribe tu comentario: tu opinión, un argumento del otro lado que aceptas y rebates, y tu conclusión. Mientras escribes, otro usuario responde: «Usted no tiene hijos, no opine». Contéstale con respeto y sin perder tu argumento. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A forum asks: «Should social media be banned for under-16s?». Write your comment: your opinion, an argument from the other side that you accept and then argue against, and your conclusion. As you write, another user replies: «Usted no tiene hijos, no opine». Answer respectfully without losing your argument. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um fórum pergunta: «É preciso proibir as redes sociais a menores de 16 anos?». Escreva o seu comentário: sua opinião, um argumento do outro lado que você aceita e rebate, e sua conclusão. Enquanto você escreve, outro usuário responde: «Usted no tiene hijos, no opine». Responda com respeito e sem perder o seu argumento. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["En mi opinión,…", "Por un lado,… Por otro lado,…", "Es verdad que…; sin embargo,…", "No creo que…", "Además,…", "Por lo tanto,… / En conclusión,…", "Es verdad que…; sin embargo, …"],
      lista: [
        t("Tu opinión clara al principio.", "Your clear opinion at the start.", "Sua opinião clara no começo."),
        t("Una concesión: «aunque», «es verdad que…».", "A concession: «aunque», «es verdad que…».", "Uma concessão: «aunque», «es verdad que…»."),
        t("«No creo que» + subjuntivo.", "«No creo que» + subjunctive.", "«No creo que» + subjuntivo."),
        t("Dos conectores: «sin embargo», «además», «por otro lado»…", "Two connectors: «sin embargo», «además», «por otro lado»…", "Dois conectores: «sin embargo», «además», «por otro lado»…"),
        t("Una conclusión: «por lo tanto», «en conclusión».", "A conclusion: «por lo tanto», «en conclusión».", "Uma conclusão: «por lo tanto», «en conclusión»."),
        t("La respuesta respetuosa al otro usuario.", "The respectful reply to the other user.", "A resposta respeitosa ao outro usuário.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
