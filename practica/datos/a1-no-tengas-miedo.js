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
        tipo: "sopa",
        consigna: t("Busca las 8 palabras del mensaje del domingo: toca la primera letra y después la última.", "Find the 8 words from the Sunday message: tap the first letter, then the last.", "Encontre as 8 palavras da mensagem de domingo: toque a primeira letra e depois a última."),
        items: [
          { k: "miedo", g: t("Tengo ___ de hablar.", "fear", "medo") },
          { k: "mensaje", g: t("El ___ del pastor se llama «No tengas miedo».", "the talk (at church)", "a mensagem") },
          { k: "grupo", g: t("Habla con una persona del ___.", "group", "grupo") },
          { k: "versículo", g: t("Lee un ___ cada mañana.", "Bible verse", "versículo") },
          { k: "triste", g: t("No estoy feliz: estoy ___.", "sad", "triste") },
          { k: "domingo", g: t("Ven otra vez el ___.", "Sunday", "domingo") },
          { k: "amigo", g: t("Si estás triste, llama a un ___.", "friend", "amigo") },
          { k: "celular", g: t("No mires el ___ en la reunión.", "mobile phone", "celular") }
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
        tipo: "clasifica",
        consigna: t("¿Cómo es el consejo con «No…»? Pon cada verbo en su caja.", "How does the «No…» advice end? Put each verb in its box.", "Como fica o conselho com «No…»? Coloque cada verbo na sua caixa."),
        grupos: [t("No …es  (como «no hables»)", "No …es  (like «no hables»)", "No …es  (como «no hables»)"), t("No …as  (como «no comas»)", "No …as  (like «no comas»)", "No …as  (como «no comas»)")],
        items: [
          { p: "mirar", k: 0, e: t("-ar → no mires.", "-ar → no mires.", "-ar → no mires."), h: t("Termina en -ar.", "It ends in -ar.", "Termina em -ar.") },
          { p: "leer", k: 1, e: t("-er → no leas.", "-er → no leas.", "-er → no leas."), h: t("Termina en -er.", "It ends in -er.", "Termina em -er.") },
          { p: "llamar", k: 0, e: t("-ar → no llames.", "-ar → no llames.", "-ar → no llames."), h: t("Termina en -ar.", "It ends in -ar.", "Termina em -ar.") },
          { p: "escribir", k: 1, e: t("-ir → no escribas.", "-ir → no escribas.", "-ir → no escribas."), h: t("-er y -ir van juntos.", "-er and -ir go together.", "-er e -ir vão juntos.") },
          { p: "llegar", k: 0, e: t("-ar → no llegues (con u).", "-ar → no llegues (with u).", "-ar → no llegues (com u)."), h: t("Termina en -ar.", "It ends in -ar.", "Termina em -ar.") },
          { p: "tener", k: 1, e: t("De «tengo»: no tengas.", "From «tengo»: no tengas.", "De «tengo»: no tengas."), h: t("Piensa en «yo tengo».", "Think of «yo tengo».", "Pense em «yo tengo».") },
          { p: "preocuparse", k: 0, e: t("-ar → no te preocupes.", "-ar → no te preocupes.", "-ar → no te preocupes."), h: t("Quita «se»: preocupar.", "Take off «se»: preocupar.", "Tire o «se»: preocupar.") },
          { p: "venir", k: 1, e: t("De «vengo»: no vengas.", "From «vengo»: no vengas.", "De «vengo»: no vengas."), h: t("Piensa en «yo vengo».", "Think of «yo vengo».", "Pense em «yo vengo».") }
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
