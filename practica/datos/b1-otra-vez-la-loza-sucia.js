/* Práctica autónoma · B1 · Otra vez la loza sucia (adultos · G23 me molesta que + subjuntivo) · contexto nuevo: cuatro amigos, un carro y ocho horas de viaje · estilo libro (ene. 2027) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-otra-vez-la-loza-sucia"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás decir qué te gusta y qué te molesta de otros, sin pelear, y proponer un acuerdo.", "By the end, you'll be able to say what you like and what bothers you about others, without a fight, and suggest an agreement.", "Ao terminar, você conseguirá dizer do que gosta e o que incomoda nos outros, sem brigar, e propor um acordo."),
    repaso: [
      t("No me lo tomes a mal.", "Don't take it the wrong way.", "Não me leve a mal."),
      t("Me molesta que llegues tarde.", "It bothers me that you're late.", "Me incomoda que você chegue tarde."),
      t("Hagamos una cosa: …", "Here's an idea: …", "Vamos fazer o seguinte: …"),
      t("No me lo eches en cara.", "Don't throw it in my face.", "Não jogue isso na minha cara."),
      t("Me encanta que cantes.", "I love that you sing.", "Adoro que você cante.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras.", "Find the words.", "Encontre as palavras."),
        items: [
          { k: "basura", g: t("lo que ya no sirve", "rubbish", "lixo") },
          { k: "ruido", g: t("sonido fuerte que molesta", "noise", "barulho") },
          { k: "desorden", g: t("todo fuera de su sitio", "mess", "bagunça") },
          { k: "gastos", g: t("la plata que se paga", "expenses", "despesas") },
          { k: "turno", g: t("cuando te toca a ti", "turn", "vez") },
          { k: "ceder", g: t("aceptar algo del otro", "to give in", "ceder") },
          { k: "quejarse", g: t("decir que algo no te gusta", "to complain", "reclamar") },
          { k: "acuerdo", g: t("lo que deciden entre todos", "agreement", "acordo") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Cuatro amigos viajan ocho horas en un carro. ¿Cómo suena cada frase?", "Four friends travel eight hours by car. How does each sentence sound?", "Quatro amigos viajam oito horas de carro. Como soa cada frase?"),
        grupos: [t("ayuda a hablar", "helps you talk", "ajuda a conversar"), t("termina en pelea", "ends in a fight", "acaba em briga")],
        items: [
          { p: "Siempre escoges tú la música. ¡Siempre!", k: 1, e: t("«Siempre» acusa.", "«Siempre» accuses.", "«Siempre» acusa.") },
          { p: "Me gusta que manejes con calma.", k: 0, e: t("Empieza por algo bueno.", "It starts with something good.", "Começa por algo bom.") },
          { p: "¿Podemos parar un momento?", k: 0, e: t("Pide algo concreto.", "It asks for something concrete.", "Pede algo concreto.") },
          { p: "Eres un egoísta con la ventana.", k: 1, e: t("Habla de la persona, no del problema.", "It is about the person, not the problem.", "Fala da pessoa, não do problema.") },
          { p: "No me lo tomes a mal, pero tengo frío.", k: 0, e: t("Avisa que no es un ataque.", "It shows it is not an attack.", "Avisa que não é um ataque.") },
          { p: "Ya lo sabía: nunca trajiste el mapa.", k: 1, e: t("Echa en cara.", "It throws it in the other's face.", "Joga na cara.") },
          { p: "Me preocupa que manejes cansado. ¿Cambiamos?", k: 0, e: t("Dice lo que siente y propone algo.", "It says how they feel and suggests something.", "Diz o que sente e propõe algo.") },
          { p: "Contigo no se puede viajar.", k: 1, e: t("No deja salida.", "It leaves no way out.", "Não deixa saída.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Siguen las horas. Escribe el verbo: mira quién lo hace.", "The hours go by. Write the verb: check who does it.", "As horas passam. Escreva o verbo: veja quem faz."),
        items: [
          { p: "Me molesta que ___ la ventana con este frío. (tú, abrir)", k: ["abras"], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: t("abr-", "abr-", "abr-") },
          { p: "A Julio le encanta ___ de noche. (él, manejar)", k: ["manejar"], e: t("Es la misma persona: infinitivo.", "It is the same person: infinitive.", "É a mesma pessoa: infinitivo."), h: t("Verbo entero.", "Whole verb.", "Verbo inteiro.") },
          { p: "No soporto que ustedes ___ en el carro. (comer)", k: ["coman"], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: t("com-", "com-", "com-") },
          { p: "Me da pena ___ otra parada. (yo, pedir)", k: ["pedir"], e: t("Es la misma persona: infinitivo.", "It is the same person: infinitive.", "É a mesma pessoa: infinitivo."), h: t("Verbo entero.", "Whole verb.", "Verbo inteiro.") },
          { p: "Nos molesta que Rita ___ dormida y no ayude con el mapa. (quedarse)", k: ["se quede"], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: t("se qued-", "se qued-", "se qued-") },
          { p: "Me encanta que mis amigos me ___ reír. (hacer)", k: ["hagan"], e: t("hago: «hag-» en todas.", "hago: «hag-» in every form.", "hago: «hag-» em todas."), h: t("hag-", "hag-", "hag-") },
          { p: "Está bien: en la próxima parada ___ nosotros. (pagar)", k: ["pagaremos", "pagamos", "vamos a pagar"], e: t("Es un acuerdo para después: «pagaremos» o «vamos a pagar».", "It is an agreement for later: «pagaremos» or «vamos a pagar».", "É um acordo para depois: «pagaremos» ou «vamos a pagar»."), h: t("-emos", "-emos", "-emos") },
          { p: "Odio que siempre me ___ a mí el puesto del medio. (tocar)", k: ["toque"], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: t("toqu-", "toqu-", "toqu-") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases con «que» o con el infinitivo.", "Join the two sentences with «que» or with the infinitive.", "Una as duas frases com «que» ou com o infinitivo."),
        items: [
          { p: "Fumas en el carro. Me molesta.", k: ["Me molesta que fumes en el carro."], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: m("Me molesta que…") },
          { p: "Cantamos juntos. Me encanta.", k: ["Me encanta que cantemos juntos.", "Me encanta cantar juntos."], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: m("Me encanta que…") },
          { p: "Yo viajo de noche. No me gusta.", k: ["No me gusta viajar de noche."], e: t("Es la misma persona: infinitivo.", "It is the same person: infinitive.", "É a mesma pessoa: infinitivo."), h: m("No me gusta…") },
          { p: "Rita llega tarde. No lo soporto.", k: ["No soporto que Rita llegue tarde."], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: m("No soporto que…") },
          { p: "Ustedes me ayudan. Me alegra.", k: ["Me alegra que ustedes me ayuden.", "Me alegra que me ayuden.", "Me alegra que me ayuden ustedes."], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: m("Me alegra que…") },
          { p: "Yo pido plata. Me da pena.", k: ["Me da pena pedir plata."], e: t("Es la misma persona: infinitivo.", "It is the same person: infinitive.", "É a mesma pessoa: infinitivo."), h: m("Me da pena…") },
          { p: "Julio no dice nada. Me preocupa.", k: ["Me preocupa que Julio no diga nada."], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: m("Me preocupa que…") },
          { p: "Tú traes comida. Me gusta.", k: ["Me gusta que traigas comida.", "Me gusta que tú traigas comida."], e: t("Lo hace otra persona: «que» + subjuntivo.", "Someone else does it: «que» + subjunctive.", "Outra pessoa faz: «que» + subjuntivo."), h: m("Me gusta que…") }
        ]
      }
    ],
    reto: {
      consigna: t("Mañana es el viaje de regreso: otras ocho horas. Escribe al grupo: qué te gustó de ellos, qué te molestó y qué acuerdo propones para el regreso. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tomorrow is the trip back: another eight hours. Write to the group: what you liked about them, what bothered you and what agreement you suggest for the way back. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Amanhã é a viagem de volta: mais oito horas. Escreva ao grupo: do que gostou neles, o que incomodou e que acordo propõe para a volta. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Me encanta que ustedes…", "No me lo tomen a mal, pero me molesta que…", "Hagamos una cosa: mañana…"],
      lista: [
        t("Algo que te gusta, con «que».", "Something you like, with «que».", "Algo de que você gosta, com «que»."),
        t("Algo que te molesta, sin atacar.", "Something that bothers you, without attacking.", "Algo que incomoda, sem atacar."),
        t("Un acuerdo en futuro.", "An agreement in the future tense.", "Um acordo no futuro.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
