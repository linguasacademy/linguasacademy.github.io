/* Práctica autónoma · B1 · Cambio de planes (adultos, apoyo en inglés y portugués)
   Viaje de negocios a una feria: leer una agenda en futuro, seguir los cambios de plan
   y pedir con cortesía con el condicional (¿podría…?, me gustaría…, ¿sería posible…?). */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["b1-cambio-de-planes"] = {
    tematica: "trabajo",
    objetivo: t("Leer una agenda de viaje en futuro, entender los cambios de plan y pedir algo con cortesía", "Read a travel agenda in the future, follow changes of plan and ask for things politely", "Ler uma agenda de viagem no futuro, entender as mudanças de plano e pedir algo com educação"),
    repaso: [
      t("la feria · la agenda · el stand", "the fair · the agenda · the booth", "a feira · a agenda · o estande"),
      t("El vuelo saldrá con tres horas de retraso.", "The flight will leave three hours late.", "O voo vai sair com três horas de atraso."),
      t("las muestras · la degustación · la tostadora", "the samples · the tasting · the roastery", "as amostras · a degustação · a torrefação"),
      t("¿Me podría confirmar la hora?", "Could you confirm the time?", "Poderia me confirmar o horário?"),
      t("el regreso · el letrero · el huésped", "the return trip · the sign · the hotel guest", "a volta · a placa · o hóspede")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con lo que significa.", "Match each word with its meaning.", "Ligue cada palavra ao seu significado."),
        pares: [
          ["la feria", t("evento donde las empresas muestran productos", "trade fair", "feira")],
          ["el retraso", t("cuando algo sale más tarde", "delay", "atraso")],
          ["las muestras", t("paquetes pequeños para probar", "samples", "amostras")],
          ["el regreso", t("el viaje de vuelta", "return trip", "volta")],
          ["el letrero", t("cartel con un nombre", "sign", "placa")],
          ["la tostadora", t("lugar donde tuestan café", "coffee roastery", "torrefação")],
          ["el huésped", t("persona que duerme en un hotel", "hotel guest", "hóspede")],
          ["la compradora", t("mujer que compra para una empresa", "buyer", "compradora")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la forma que va.", "Tap the form that fits.", "Toque a forma certa."),
        items: [
          { p: "El lunes ___ a Lisboa a las ocho.", g: g("On Monday you will arrive in Lisbon at eight.", "Na segunda você vai chegar a Lisboa às oito."), o: ["llegará", "llegaría"], k: 0,
            e: t("Es la agenda: algo que va a pasar → futuro.", "It is the agenda: something that will happen → future.", "É a agenda: algo que vai acontecer → futuro."), h: t("¿plan o cortesía?", "plan or politeness?", "plano ou cortesia?") },
          { p: "¿___ enviarme la foto, por favor?", g: g("Could you send me the photo, please?", "Poderia me enviar a foto, por favor?"), o: ["Podrá", "Podría"], k: 1,
            e: t("Una petición cortés → condicional.", "A polite request → conditional.", "Um pedido educado → condicional."), h: t("es una petición", "it is a request", "é um pedido") },
          { p: "Mañana ___ mucha gente en la feria.", g: g("Tomorrow there will be a lot of people at the fair.", "Amanhã vai ter muita gente na feira."), o: ["habrá", "haberá"], k: 0,
            e: t("haber → habr- + á.", "haber → habr- + á.", "haber → habr- + á."), h: t("raíz irregular", "irregular stem", "raiz irregular") },
          { p: "Me ___ saber si necesita ayuda.", g: g("I would like to know if you need help.", "Eu gostaria de saber se precisa de ajuda."), o: ["gustará", "gustaría"], k: 1,
            e: t("Un deseo cortés → me gustaría.", "A polite wish → me gustaría.", "Um desejo educado → me gustaría."), h: t("un deseo suave", "a soft wish", "um desejo suave") },
          { p: "Mi jefe ___ a la presentación del martes.", g: g("My boss will come to Tuesday's presentation.", "Meu chefe vai vir à apresentação de terça."), o: ["vendrá", "venirá"], k: 0,
            e: t("venir → vendr- + á.", "venir → vendr- + á.", "venir → vendr- + á."), h: t("raíz irregular", "irregular stem", "raiz irregular") },
          { p: "¿___ posible cambiar la reunión?", g: g("Would it be possible to change the meeting?", "Seria possível mudar a reunião?"), o: ["Será", "Sería"], k: 1,
            e: t("¿Sería posible…? suaviza la petición.", "¿Sería posible…? softens the request.", "¿Sería posible…? suaviza o pedido."), h: t("pregunta cortés", "polite question", "pergunta educada") },
          { p: "Nosotros ___ juntos en Alfama el miércoles.", g: g("We will have dinner together in Alfama on Wednesday.", "Nós vamos jantar juntos em Alfama na quarta."), o: ["cenaremos", "cenaríamos"], k: 0,
            e: t("Un plan de la agenda → futuro.", "A plan in the agenda → future.", "Um plano da agenda → futuro."), h: t("es un plan", "it is a plan", "é um plano") },
          { p: "Lo siento, no ___ ir a la visita.", g: g("Sorry, I won't be able to go on the visit.", "Desculpe, não vou poder ir à visita."), o: ["poderé", "podré"], k: 1,
            e: t("poder → podr- + é.", "poder → podr- + é.", "poder → podr- + é."), h: t("raíz irregular", "irregular stem", "raiz irregular") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en futuro.", "Write the verb in the future.", "Escreva o verbo no futuro."),
        items: [
          { p: "La habitación ___ lista a las dos. (estar)", g: g("The room will be ready at two.", "O quarto vai estar pronto às duas."), k: ["estará", "estara"],
            e: t("estar + á.", "estar + á.", "estar + á."), h: t("ella", "she / it", "ela") },
          { p: "Yo le ___ las muestras mañana. (llevar)", g: g("I will bring you the samples tomorrow.", "Eu vou levar as amostras amanhã."), k: ["llevaré", "llevare"],
            e: t("llevar + é.", "llevar + é.", "llevar + é."), h: t("yo", "I", "eu") },
          { p: "¿___ tiempo para un café? (tener, tú)", g: g("Will you have time for a coffee?", "Você vai ter tempo para um café?"), k: ["tendrás", "tendras"],
            e: t("tener → tendr- + ás.", "tener → tendr- + ás.", "tener → tendr- + ás."), h: t("raíz tendr-", "stem tendr-", "raiz tendr-") },
          { p: "El vuelo ___ con retraso. (salir)", g: g("The flight will leave late.", "O voo vai sair atrasado."), k: ["saldrá", "saldra"],
            e: t("salir → saldr- + á.", "salir → saldr- + á.", "salir → saldr- + á."), h: t("raíz saldr-", "stem saldr-", "raiz saldr-") },
          { p: "¿Qué ___ ustedes después de la feria? (hacer)", g: g("What will you do after the fair?", "O que vocês vão fazer depois da feira?"), k: ["harán", "haran"],
            e: t("hacer → har- + án.", "hacer → har- + án.", "hacer → har- + án."), h: t("raíz har-", "stem har-", "raiz har-") },
          { p: "La feria ___ a las nueve. (abrir)", g: g("The fair will open at nine.", "A feira vai abrir às nove."), k: ["abrirá", "abrira"],
            e: t("abrir + á.", "abrir + á.", "abrir + á."), h: t("ella", "it", "ela") },
          { p: "Nosotros ___ una tostadora. (visitar)", g: g("We will visit a roastery.", "Nós vamos visitar uma torrefação."), k: ["visitaremos"],
            e: t("visitar + emos.", "visitar + emos.", "visitar + emos."), h: t("nosotros", "we", "nós") },
          { p: "Joana te ___ la dirección. (decir)", g: g("Joana will tell you the address.", "A Joana vai te dizer o endereço."), k: ["dirá", "dira"],
            e: t("decir → dir- + á.", "decir → dir- + á.", "decir → dir- + á."), h: t("raíz dir-", "stem dir-", "raiz dir-") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "¿Me podría confirmar la hora?", g: g("Could you confirm the time?", "Poderia me confirmar o horário?"),
            e: t("¿Me + podría + confirmar…?", "¿Me + podría + confirmar…?", "¿Me + podría + confirmar…?"), h: t("Empieza con ¿Me.", "Start with ¿Me.", "Comece com ¿Me.") },
          { k: "El lunes llegaré a las once.", g: g("On Monday I will arrive at eleven.", "Na segunda vou chegar às onze."),
            e: t("El lunes + llegaré + a las once.", "El lunes + llegaré + a las once.", "El lunes + llegaré + a las once."), h: t("Empieza con El.", "Start with El.", "Comece com El.") },
          { k: "Me gustaría cambiar la reunión.", g: g("I would like to change the meeting.", "Eu gostaria de mudar a reunião."),
            e: t("Me gustaría + infinitivo.", "Me gustaría + infinitive.", "Me gustaría + infinitivo."), h: t("Empieza con Me.", "Start with Me.", "Comece com Me.") },
          { k: "La presentación será en la sala D.", g: g("The presentation will be in room D.", "A apresentação vai ser na sala D."),
            e: t("La presentación + será + en…", "La presentación + será + en…", "La presentación + será + en…"), h: t("Empieza con La.", "Start with La.", "Comece com La.") },
          { k: "¿Sería posible vernos a las cuatro?", g: g("Would it be possible to meet at four?", "Seria possível nos vermos às quatro?"),
            e: t("¿Sería posible + infinitivo…?", "¿Sería posible + infinitive…?", "¿Sería posible + infinitivo…?"), h: t("Empieza con ¿Sería.", "Start with ¿Sería.", "Comece com ¿Sería.") },
          { k: "Mañana tendré dos reuniones.", g: g("Tomorrow I will have two meetings.", "Amanhã vou ter duas reuniões."),
            e: t("Mañana + tendré + dos reuniones.", "Mañana + tendré + dos reuniones.", "Mañana + tendré + dos reuniones."), h: t("Empieza con Mañana.", "Start with Mañana.", "Comece com Mañana.") },
          { k: "¿Podrías recoger las muestras?", g: g("Could you pick up the samples?", "Você poderia pegar as amostras?"),
            e: t("¿Podrías + infinitivo…? (tú)", "¿Podrías + infinitive…? (tú)", "¿Podrías + infinitivo…? (tú)"), h: t("Empieza con ¿Podrías.", "Start with ¿Podrías.", "Comece com ¿Podrías.") },
          { k: "Habrá una cena en Alfama.", g: g("There will be a dinner in Alfama.", "Vai ter um jantar em Alfama."),
            e: t("Habrá + una cena…", "Habrá + una cena…", "Habrá + una cena…"), h: t("Empieza con Habrá.", "Start with Habrá.", "Comece com Habrá.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la petición con cortesía.", "Rewrite the request politely.", "Reescreva o pedido com educação."),
        items: [
          { p: "Envíeme la agenda. → ¿Podría…?", k: ["¿Podría enviarme la agenda?", "¿Me podría enviar la agenda?"],
            e: t("¿Podría + infinitivo?", "¿Podría + infinitive?", "¿Podría + infinitivo?"), h: t("¿Podría enviarme…?", "¿Podría enviarme…?", "¿Podría enviarme…?") },
          { p: "Confírmeme la hora. → ¿Me podría…?", k: ["¿Me podría confirmar la hora?", "¿Podría confirmarme la hora?"],
            e: t("¿Me podría + infinitivo?", "¿Me podría + infinitive?", "¿Me podría + infinitivo?"), h: t("¿Me podría confirmar…?", "¿Me podría confirmar…?", "¿Me podría confirmar…?") },
          { p: "Quiero una mesa para dos. → Me gustaría…", k: ["Me gustaría una mesa para dos."],
            e: t("Me gustaría suaviza «quiero».", "Me gustaría softens «quiero».", "Me gustaría suaviza «quiero»."), h: t("Me gustaría una mesa…", "Me gustaría una mesa…", "Me gustaría una mesa…") },
          { p: "Cambie la reunión. → ¿Sería posible…?", k: ["¿Sería posible cambiar la reunión?"],
            e: t("¿Sería posible + infinitivo?", "¿Sería posible + infinitive?", "¿Sería posible + infinitivo?"), h: t("¿Sería posible cambiar…?", "¿Sería posible cambiar…?", "¿Sería posible cambiar…?") },
          { p: "Espéreme en el café. → ¿Le importaría…?", k: ["¿Le importaría esperarme en el café?"],
            e: t("¿Le importaría + infinitivo?", "¿Le importaría + infinitive?", "¿Le importaría + infinitivo?"), h: t("¿Le importaría esperarme…?", "¿Le importaría esperarme…?", "¿Le importaría esperarme…?") },
          { p: "Tráigame la cuenta. → ¿Me traería…?", k: ["¿Me traería la cuenta?", "¿Me traería la cuenta, por favor?"],
            e: t("traer → traer + ía.", "traer → traer + ía.", "traer → traer + ía."), h: t("¿Me traería la cuenta…?", "¿Me traería la cuenta…?", "¿Me traería la cuenta…?") },
          { p: "Recoge las muestras (a un colega). → ¿Podrías…?", k: ["¿Podrías recoger las muestras?"],
            e: t("Con tú: ¿podrías…?", "With tú: ¿podrías…?", "Com tú: ¿podrías…?"), h: t("¿Podrías recoger…?", "¿Podrías recoger…?", "¿Podrías recoger…?") },
          { p: "Dígame su número de stand. → ¿Me diría…?", k: ["¿Me diría su número de stand?"],
            e: t("decir → dir- + ía.", "decir → dir- + ía.", "decir → dir- + ía."), h: t("¿Me diría su número…?", "¿Me diría su número…?", "¿Me diría su número…?") }
        ]
      }
    ],
    reto: {
      consigna: t("Tu vuelo llega tarde. Escríbele un correo a un cliente: di qué harás, propón una nueva hora y pide algo con cortesía.", "Your flight arrives late. Write an email to a client: say what you will do, propose a new time and ask for something politely.", "Seu voo chega atrasado. Escreva um e-mail para um cliente: diga o que vai fazer, proponha um novo horário e peça algo com educação."),
      ruta: ["Estimado/a…: Le escribo porque…", "Mi vuelo llegará…", "¿Sería posible…? / ¿Podría…?", "Mañana tendré… y le llevaré…", "Un cordial saludo,"],
      lista: [
        t("Empieza con un saludo formal y termina con una despedida.", "It starts with a formal greeting and ends with a closing.", "Começa com uma saudação formal e termina com uma despedida."),
        t("Usa tres verbos en futuro.", "It uses three verbs in the future.", "Usa três verbos no futuro."),
        t("Pide o propone algo con el condicional.", "It asks for or proposes something with the conditional.", "Pede ou propõe algo com o condicional."),
        t("Dice un día y una hora.", "It gives a day and a time.", "Diz um dia e um horário.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
