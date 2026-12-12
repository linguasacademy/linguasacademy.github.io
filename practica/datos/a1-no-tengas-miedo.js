/* Práctica autónoma · A1 · No tengas miedo (adultos, apoyo en inglés)
   Entender un mensaje corto de la iglesia y dar consejos con el imperativo negativo con tú. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-no-tengas-miedo"] = {
    tematica: "ocio",
    objetivo: t("Entender un mensaje corto y dar consejos con «No…»", "Understand a short talk and give advice with «No…»", "Entender uma mensagem curta e dar conselhos com «No…»"),
    repaso: [
      t("el miedo · tengo miedo de hablar", "fear · I’m afraid of speaking", "o medo · tenho medo de falar"),
      t("¡No te preocupes! · me preocupo", "Don’t worry! · I worry", "Não se preocupe! · eu me preocupo"),
      t("el mensaje · el pastor · el atril", "the talk at church · the pastor · the lectern", "a mensagem · o pastor · o púlpito"),
      t("un versículo · cada mañana", "a Bible verse · every morning", "um versículo · toda manhã"),
      t("triste · otra vez · contigo", "sad · again · with you", "triste · de novo · com você")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada problema con su consejo.", "Match each problem with its advice.", "Ligue cada problema ao seu conselho."),
        pares: [
          ["Tengo miedo de hablar.", t("No tengas miedo.", "Don’t be afraid.", "Não tenha medo.")],
          ["Siempre llego tarde.", t("No llegues tarde.", "Don’t arrive late.", "Não chegue atrasado.")],
          ["Estoy preocupada.", t("No te preocupes.", "Don’t worry.", "Não se preocupe.")],
          ["Miro el celular en la reunión.", t("No mires el celular.", "Don’t look at your phone.", "Não olhe o celular.")],
          ["Leo muy rápido.", t("No leas rápido.", "Don’t read fast.", "Não leia rápido.")],
          ["Estoy triste.", t("Llama a un amigo.", "Call a friend.", "Ligue para um amigo.")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige el consejo correcto.", "Choose the correct advice.", "Escolha o conselho correto."),
        items: [
          { p: "No ___ por el celular.", g: g("Don’t talk on your phone.", "Não fale no celular."), o: ["hables", "hablas", "habla"], k: 0,
            e: t("Hablar es -ar: no hables.", "Hablar is -ar: no hables.", "Hablar é -ar: no hables."), h: t("-ar → -es.", "-ar → -es.", "-ar → -es.") },
          { p: "No ___ en la sala.", g: g("Don’t eat in the room.", "Não coma na sala."), o: ["comas", "comes", "come"], k: 0,
            e: t("Comer es -er: no comas.", "Comer is -er: no comas.", "Comer é -er: no comas."), h: t("-er → -as.", "-er → -as.", "-er → -as.") },
          { p: "No ___ miedo.", g: g("Don’t be afraid.", "Não tenha medo."), o: ["tengas", "tienes", "tenes"], k: 0,
            e: t("De tengo sale tengas.", "From tengo comes tengas.", "De tengo vem tengas."), h: t("Piensa en «yo tengo».", "Think of «yo tengo».", "Pense em «yo tengo».") },
          { p: "No ___ preocupes.", g: g("Don’t worry.", "Não se preocupe."), o: ["te", "tu", "se"], k: 0,
            e: t("Con tú, el pronombre es te.", "With tú, the pronoun is te.", "Com tú, o pronome é te."), h: t("Tú → te.", "Tú → te.", "Tú → te.") },
          { p: "No ___ todo en la Biblia.", g: g("Don’t write everything in the Bible.", "Não escreva tudo na Bíblia."), o: ["escribas", "escribes", "escribe"], k: 0,
            e: t("Escribir es -ir: no escribas.", "Escribir is -ir: no escribas.", "Escribir é -ir: no escribas."), h: t("-ir → -as.", "-ir → -as.", "-ir → -as.") },
          { p: "No ___ sola. Ven con un amigo.", g: g("Don’t come alone. Come with a friend.", "Não venha sozinha. Venha com um amigo."), o: ["vengas", "vienes", "ven"], k: 0,
            e: t("De vengo sale vengas.", "From vengo comes vengas.", "De vengo vem vengas."), h: t("Piensa en «yo vengo».", "Think of «yo vengo».", "Pense em «yo vengo».") },
          { p: "___ un versículo cada mañana.", g: g("Read a verse every morning.", "Leia um versículo toda manhã."), o: ["Lee", "No leas", "Leas"], k: 0,
            e: t("Es un consejo para hacer algo: lee.", "It’s advice to do something: lee.", "É um conselho para fazer algo: lee."), h: t("Sin «no».", "No «no».", "Sem «no».") },
          { p: "Si estás triste, ___ a un amigo.", g: g("If you are sad, call a friend.", "Se você está triste, ligue para um amigo."), o: ["llama", "no llames", "llamas"], k: 0,
            e: t("Es un consejo para hacer algo: llama.", "It’s advice to do something: llama.", "É um conselho para fazer algo: llama."), h: t("Como lee y habla.", "Like lee and habla.", "Como lee e habla.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Completa con lo que dice el mensaje del domingo.", "Complete with what the Sunday message says.", "Complete com o que diz a mensagem de domingo."),
        items: [
          { p: "El mensaje se llama «No tengas ___».", g: g("The message is called «Don’t be afraid».", "A mensagem se chama «Não tenha medo»."), k: ["miedo"],
            e: t("No tengas miedo.", "No tengas miedo.", "No tengas miedo."), h: t("Empieza con m.", "It starts with m.", "Começa com m.") },
          { p: "Dios dice: «Yo estoy ___».", g: g("God says: «I am with you».", "Deus diz: «Eu estou com você»."), k: ["contigo"],
            e: t("con + tigo = contigo.", "con + tigo = contigo.", "con + tigo = contigo."), h: t("Con tú → con…", "With you → con…", "Com você → con…") },
          { p: "No mires solo los ___.", g: g("Don’t look only at the problems.", "Não olhe só os problemas."), k: ["problemas"],
            e: t("los problemas.", "los problemas.", "los problemas."), h: t("Empieza con p.", "It starts with p.", "Começa com p.") },
          { p: "Lee un ___ cada mañana.", g: g("Read a verse every morning.", "Leia um versículo toda manhã."), k: ["versículo", "versiculo"],
            e: t("un versículo, con tilde en la í.", "un versículo, with an accent on the í.", "un versículo, com acento no í."), h: t("Una parte corta de la Biblia.", "A short part of the Bible.", "Uma parte curta da Bíblia.") },
          { p: "Habla con una persona del ___.", g: g("Talk to a person from the group.", "Fale com uma pessoa do grupo."), k: ["grupo"],
            e: t("del grupo.", "del grupo.", "del grupo."), h: t("Empieza con g.", "It starts with g.", "Começa com g.") },
          { p: "El domingo, ven otra ___.", g: g("On Sunday, come again.", "No domingo, venha de novo."), k: ["vez"],
            e: t("otra vez = de nuevo.", "otra vez = again.", "otra vez = de novo."), h: t("Tres letras.", "Three letters.", "Três letras.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena el consejo.", "Put the advice in order.", "Coloque o conselho em ordem."),
        items: [
          { k: "No te preocupes por todo.", g: g("Don’t worry about everything.", "Não se preocupe com tudo."), e: t("No + te + verbo.", "No + te + verb.", "No + te + verbo."), h: t("Empieza con No.", "Start with No.", "Comece com No.") },
          { k: "No tengas miedo de hablar.", g: g("Don’t be afraid of speaking.", "Não tenha medo de falar."), e: t("Tener miedo de + infinitivo.", "Tener miedo de + infinitive.", "Tener miedo de + infinitivo."), h: t("Empieza con No.", "Start with No.", "Comece com No.") },
          { k: "Lee un versículo cada mañana.", g: g("Read a verse every morning.", "Leia um versículo toda manhã."), e: t("Verbo + qué + cuándo.", "Verb + what + when.", "Verbo + o quê + quando."), h: t("Empieza con Lee.", "Start with Lee.", "Comece com Lee.") },
          { k: "No mires el celular en la reunión.", g: g("Don’t look at your phone in the meeting.", "Não olhe o celular na reunião."), e: t("No + verbo + qué + dónde.", "No + verb + what + where.", "No + verbo + o quê + onde."), h: t("Empieza con No.", "Start with No.", "Comece com No.") },
          { k: "Si estás triste, llama a un amigo.", g: g("If you are sad, call a friend.", "Se você está triste, ligue para um amigo."), e: t("Si + problema, consejo.", "Si + problem, advice.", "Si + problema, conselho."), h: t("Empieza con Si.", "Start with Si.", "Comece com Si.") },
          { k: "Ven otra vez el domingo.", g: g("Come again on Sunday.", "Venha de novo no domingo."), e: t("Ven + otra vez + cuándo.", "Ven + again + when.", "Ven + de novo + quando."), h: t("Empieza con Ven.", "Start with Ven.", "Comece com Ven.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe el consejo con «No…».", "Write the advice with «No…».", "Escreva o conselho com «No…»."),
        items: [
          { p: "Hablas por el celular.", k: ["No hables por el celular."], e: t("hablas → no hables.", "hablas → no hables.", "hablas → no hables."), h: t("No habl…", "No habl…", "No habl…") },
          { p: "Comes en la sala.", k: ["No comas en la sala."], e: t("comes → no comas.", "comes → no comas.", "comes → no comas."), h: t("No com…", "No com…", "No com…") },
          { p: "Llegas tarde.", k: ["No llegues tarde."], e: t("llegas → no llegues, con u.", "llegas → no llegues, with u.", "llegas → no llegues, com u."), h: t("No lleg…", "No lleg…", "No lleg…") },
          { p: "Tienes miedo.", k: ["No tengas miedo."], e: t("tengo → no tengas.", "tengo → no tengas.", "tengo → no tengas."), h: t("No teng…", "No teng…", "No teng…") },
          { p: "Abres la puerta.", k: ["No abras la puerta."], e: t("abres → no abras.", "abres → no abras.", "abres → no abras."), h: t("No abr…", "No abr…", "No abr…") },
          { p: "Te preocupas.", k: ["No te preocupes."], e: t("te va antes del verbo: no te preocupes.", "te goes before the verb: no te preocupes.", "te vem antes do verbo: no te preocupes."), h: t("No te…", "No te…", "No te…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe a una persona nueva de tu grupo: un consejo con «No…», un consejo para hacer algo y una ayuda.", "Write to a new person in your group: one piece of advice with «No…», one to do something and an offer of help.", "Escreva para uma pessoa nova do seu grupo: um conselho com «No…», um para fazer algo e uma oferta de ajuda."),
      ruta: ["¡Hola! No tengas… / No te preocupes…", "Ven el domingo… / Lee…", "¿Te gustaría…? / Me encantaría ayudarte."],
      lista: [
        t("Tiene un consejo con «No…».", "It has advice with «No…».", "Tem um conselho com «No…»."),
        t("Tiene un consejo para hacer algo.", "It has advice to do something.", "Tem um conselho para fazer algo."),
        t("Ofrece ayuda.", "It offers help.", "Oferece ajuda.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
