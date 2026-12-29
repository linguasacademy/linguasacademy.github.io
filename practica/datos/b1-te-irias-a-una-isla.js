/* Práctica autónoma · B1 · ¿Te irías a vivir a una isla? (adultos · G24 condicional) · contexto nuevo: un refugio de montaña que busca ayudante · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-te-irias-a-una-isla"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "hipotesis",
    objetivo: t("Al terminar, podrás imaginar una vida distinta y explicar qué harías y qué no.", "By the end, you'll be able to imagine a different life and explain what you would and wouldn't do.", "Ao terminar, você conseguirá imaginar uma vida diferente e explicar o que faria e o que não faria."),
    repaso: [
      t("Yo no iría ni loco.", "No way would I go.", "Eu não iria nem morto."),
      t("Extrañaría a mi gente.", "I'd miss my people.", "Sentiria falta da minha gente."),
      t("Tendría más tiempo.", "I'd have more time.", "Teria mais tempo."),
      t("¿Qué harías en mi lugar?", "What would you do in my place?", "O que você faria no meu lugar?"),
      t("Valdría la pena.", "It would be worth it.", "Valeria a pena.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del tablero.", "Find the words from the lesson.", "Encontre as palavras da lição."),
        items: [
          { k: "muelle", g: t("ahí llegan los barcos", "the pier", "o píer") },
          { k: "lancha", g: t("un barco pequeño con motor", "the motorboat", "a lancha") },
          { k: "linterna", g: t("da luz y usa baterías", "the torch", "a lanterna") },
          { k: "sueldo", g: t("la plata de cada mes", "the salary", "o salário") },
          { k: "oferta", g: t("lo que alguien te propone", "the offer", "a oferta") },
          { k: "temporada", g: t("los meses en que se hace algo", "the season", "a temporada") },
          { k: "hervir", g: t("calentar el agua hasta que hace burbujas", "to boil", "ferver") },
          { k: "aguantar", g: t("seguir, aunque sea difícil", "to put up with", "aguentar") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Un refugio de montaña busca ayudante. Completa con el verbo.", "A mountain hut is looking for a helper. Complete with the verb.", "Um refúgio de montanha procura ajudante. Complete com o verbo."),
        items: [
          { p: "Con ese aire tan limpio, yo ___ muy bien. (dormir)", k: ["dormiría", "dormiria"], e: t("Verbo entero + -ía: «dormir, dormiría».", "Whole verb + -ía: «dormir, dormiría».", "Verbo inteiro + -ía: «dormir, dormiría»."), h: t("dormir + -ía", "dormir + -ía", "dormir + -ía") },
          { p: "Mis hermanos no ___ ni dos días. (aguantar)", k: ["aguantarían", "aguantarian"], e: t("Verbo entero + -ía: «dormir, dormiría».", "Whole verb + -ía: «dormir, dormiría».", "Verbo inteiro + -ía: «dormir, dormiría»."), h: t("Ellos: -ían.", "They: -ían.", "Eles: -ían.") },
          { p: "Nosotros ___ que subir la comida a pie. (tener)", k: ["tendríamos", "tendriamos"], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: t("tendr-", "tendr-", "tendr-") },
          { p: "¿Tú ___ a trabajar tan alto? (ir)", k: ["irías", "irias"], e: t("Verbo entero + -ía: «dormir, dormiría».", "Whole verb + -ía: «dormir, dormiría».", "Verbo inteiro + -ía: «dormir, dormiría»."), h: t("ir + -ías", "ir + -ías", "ir + -ías") },
          { p: "Los huéspedes ___ cansados a la noche. (llegar)", k: ["llegarían", "llegarian"], e: t("Verbo entero + -ía: «dormir, dormiría».", "Whole verb + -ía: «dormir, dormiría».", "Verbo inteiro + -ía: «dormir, dormiría»."), h: t("Ellos: -ían.", "They: -ían.", "Eles: -ían.") },
          { p: "Yo ___ sopa para veinte personas. (hacer)", k: ["haría", "haria"], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: t("har-", "har-", "har-") },
          { p: "Mi novia me ___: «Estás loco». (decir)", k: ["diría", "diria"], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: t("dir-", "dir-", "dir-") },
          { p: "Creo que ___ la pena. (valer)", k: ["valdría", "valdria"], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: t("valdr-", "valdr-", "valdr-") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Samuel quiere ir. Elige, arma y completa.", "Samuel wants to go. Choose, build and complete.", "O Samuel quer ir. Escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Samuel", "Mira esta oferta: tres meses en la montaña."], ["Ana", "¿Tres meses? Yo me ___."]], o: [m("aburro"), m("aburriría"), m("aburrí")], k: 1, e: t("Solo lo imagina: va con -ía.", "It is only imagined: use -ía.", "É só imaginação: vai com -ía.") },
          { tipo: "elige", p: "Samuel ya habló con su jefa: ___ el lunes.", o: [m("empieza"), m("empezaría"), m("empezara")], k: 0, e: t("Es un plan o un hecho: va en presente.", "It is a plan or a fact: use the present.", "É um plano ou um fato: vai no presente.") },
          { tipo: "ordena", p: t("Ana piensa en sus amigos.", "I would miss my friends.", "Eu sentiria falta dos meus amigos."), k: ["Extrañaría a mis amigos.", "Yo extrañaría a mis amigos.", "A mis amigos los extrañaría."], x: ["extraño", "de"], e: t("Con personas, «a»: «extrañar a».", "With people, use «a»: «extrañar a».", "Com pessoas, «a»: «extrañar a».") },
          { tipo: "dialogo", l: [["Samuel", "¿Qué harías tú en mi lugar?"], ["Ana", "En tu lugar, ___ por el sueldo."]], o: [m("pregunto"), m("pregunté"), m("preguntaría")], k: 2, e: t("Consejo desde tu lugar: «yo que tú» o «en tu lugar» + -ía.", "Advice: «en tu lugar» + -ía.", "Conselho: «en tu lugar» + -ía.") },
          { tipo: "elige", p: "No hay electricidad: Samuel ___ con velas.", o: [m("leería"), m("leía"), m("leyó")], k: 0, e: t("«Leía» es el pasado; imaginar es «leería».", "«Leía» is the past; imagining is «leería».", "«Leía» é o passado; imaginar é «leería».") },
          { tipo: "completa", p: "El agua no es segura. Samuel ___ que hervirla. (tener)", k: ["tendría", "tendria", "tiene"], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: t("Es lo que pasaría allá.", "It is what would happen there.", "É o que aconteceria lá.") },
          { tipo: "ordena", p: t("Ana lo conoce bien.", "You would not cook for anyone.", "Você não cozinharia para ninguém."), k: ["No cocinarías para nadie.", "Tú no cocinarías para nadie.", "Para nadie cocinarías."], x: ["cocinabas"], e: t("Solo lo imagina: va con -ía.", "It is only imagined: use -ía.", "É só imaginação: vai com -ía.") },
          { tipo: "elige", p: "«Está bien, voy contigo. Pero sin café no ___».", o: [m("aguantaba"), m("aguantaría")], k: 1, e: t("Solo lo imagina: va con -ía.", "It is only imagined: use -ía.", "É só imaginação: vai com -ía.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Contesta como si te pasara a ti. Usa el verbo con -ía.", "Answer as if it were you. Use the verb with -ía.", "Responda como se fosse com você. Use o verbo com -ía."),
        items: [
          { p: "Voy en bus. (imaginar)", k: ["Iría en bus.", "Yo iría en bus."], e: t("Verbo entero + -ía: «dormir, dormiría».", "Whole verb + -ía: «dormir, dormiría».", "Verbo inteiro + -ía: «dormir, dormiría»."), h: m("Iría…") },
          { p: "No puedo dormir con ese frío.", k: ["No podría dormir con ese frío.", "Yo no podría dormir con ese frío.", "Con ese frío no podría dormir."], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: m("No podría…") },
          { p: "Salimos a caminar temprano.", k: ["Saldríamos a caminar temprano.", "Nosotros saldríamos a caminar temprano."], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: m("Saldríamos…") },
          { p: "Mi mamá viene en julio.", k: ["Mi mamá vendría en julio.", "En julio vendría mi mamá."], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: m("Mi mamá…") },
          { p: "¿Dónde pones la cama?", k: ["¿Dónde pondrías la cama?", "¿Dónde pondrías tú la cama?"], e: t("Cambia un poco: «tener, tendría»; «hacer, haría».", "It changes slightly: «tener, tendría»; «hacer, haría».", "Muda um pouco: «tener, tendría»; «hacer, haría»."), h: m("¿Dónde…?") },
          { p: "Los huéspedes traen sus velas.", k: ["Los huéspedes traerían sus velas."], e: t("Verbo entero + -ía: «dormir, dormiría».", "Whole verb + -ía: «dormir, dormiría».", "Verbo inteiro + -ía: «dormir, dormiría»."), h: m("Los huéspedes…") },
          { p: "Me arrepiento en una semana.", k: ["Me arrepentiría en una semana.", "Yo me arrepentiría en una semana."], e: t("Verbo entero + -ía: «dormir, dormiría».", "Whole verb + -ía: «dormir, dormiría».", "Verbo inteiro + -ía: «dormir, dormiría»."), h: m("Me…") },
          { p: "Hay noches sin luna.", k: ["Habría noches sin luna."], e: t("haber: habría", "haber: habría", "haber: habría"), h: m("Habría…") }
        ]
      }
    ],
    reto: {
      consigna: t("El refugio te ofrece el puesto: tres meses, de junio a agosto. Pero solo puedes llevar tres cosas. Contesta: ¿irías? ¿Qué llevarías y por qué? Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "The hut offers you the job: three months, June to August. But you can only take three things. Reply: would you go? What would you take and why? Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "O refúgio oferece o trabalho a você: três meses, de junho a agosto. Mas você só pode levar três coisas. Responda: você iria? O que levaria e por quê? Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Muchas gracias por la oferta. Yo…", "Llevaría…, porque…", "Lo más difícil sería…"],
      lista: [
        t("Digo si iría o no.", "I say whether I would go.", "Digo se iria ou não."),
        t("Tres cosas con una razón.", "Three things with a reason.", "Três coisas com uma razão."),
        t("Cuatro verbos con -ía.", "Four verbs with -ía.", "Quatro verbos com -ía.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
