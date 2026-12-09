/* Práctica autónoma · B1 · Te llamo y no contestas (adultos, apoyo en inglés)
   Contar por qué no contestaste una llamada: el imperfecto para la escena (estaba, tenía, había)
   y el pretérito para lo que pasó (sonó, llamó, se descargó), unidos con cuando, como, así que. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["b1-te-llamo-y-no-contestas"] = {
    tematica: "relatos",
    objetivo: t("Explicar por qué no contestaste: la escena en imperfecto y lo que pasó en pretérito", "Explain why you didn’t answer: the scene in the imperfect, what happened in the preterite", "Explicar por que você não atendeu: a cena no imperfeito e o que aconteceu no pretérito"),
    repaso: [
      t("una llamada perdida", "a missed call", "uma chamada perdida"),
      t("el buzón de voz · dejar un mensaje de voz", "voicemail · to leave a voice message", "a caixa postal · deixar uma mensagem de voz"),
      t("Se me descargó el celular.", "My phone ran out of battery.", "Meu celular descarregou."),
      t("No tenía señal. · Estaba en silencio.", "I had no signal. · It was on silent.", "Eu estava sem sinal. · Estava no silencioso."),
      t("Qué pena contigo, no vi tu llamada.", "So sorry, I didn’t see your call.", "Desculpa, não vi sua ligação.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada expresión con lo que significa.", "Match each expression with its meaning.", "Ligue cada expressão ao que significa."),
        pares: [
          ["contestar", t("responder el teléfono", "to answer the phone", "atender o telefone")],
          ["colgar", t("terminar la llamada", "to hang up", "desligar")],
          ["una llamada perdida", t("una llamada que no contestaste", "a missed call", "uma chamada perdida")],
          ["el buzón de voz", t("donde quedan los mensajes de voz", "voicemail", "a caixa postal")],
          ["devolver la llamada", t("llamar a quien te llamó", "to call back", "retornar a ligação")],
          ["no tener señal", t("el celular no conecta", "to have no signal", "estar sem sinal")],
          ["estar en silencio", t("el celular no suena", "to be on silent", "estar no silencioso")],
          ["se me descargó", t("el celular se quedó sin batería", "it ran out of battery", "descarregou")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("¿Escena o acción? Toca la forma que va.", "Scene or action? Tap the form that fits.", "Cena ou ação? Toque a forma certa."),
        items: [
          { p: "Cuando ___ el celular, yo estaba en la ducha.", g: g("When the phone rang, I was in the shower.", "Quando o celular tocou, eu estava no banho."), o: ["sonó", "sonaba"], k: 0,
            e: t("Sonó: pasó una vez e interrumpió la escena.", "Sonó: it happened once and interrupted the scene.", "Sonó: aconteceu uma vez e interrompeu a cena."), h: t("¿Interrumpe algo?", "Does it interrupt something?", "Interrompe algo?") },
          { p: "No ___ señal en el metro.", g: g("I had no signal on the subway.", "Eu não tinha sinal no metrô."), o: ["tuve", "tenía"], k: 1,
            e: t("Tenía: describe cómo estaban las cosas.", "Tenía: it describes how things were.", "Tenía: descreve como as coisas estavam."), h: t("Es la escena.", "It’s the scene.", "É a cena.") },
          { p: "Mi jefe me ___ tres veces.", g: g("My boss called me three times.", "Meu chefe me ligou três vezes."), o: ["llamó", "llamaba"], k: 0,
            e: t("Llamó: acciones contadas y terminadas.", "Llamó: counted, finished actions.", "Llamó: ações contadas e terminadas."), h: t("Tres veces, y ya.", "Three times, done.", "Três vezes, e pronto.") },
          { p: "___ las ocho y todavía estaba en el bus.", g: g("It was eight and I was still on the bus.", "Eram oito horas e eu ainda estava no ônibus."), o: ["Fueron", "Eran"], k: 1,
            e: t("La hora en un relato va en imperfecto: eran las ocho.", "Time in a story goes in the imperfect: eran las ocho.", "A hora num relato vai no imperfeito: eran las ocho."), h: t("Es la hora de la escena.", "It’s the time of the scene.", "É a hora da cena.") },
          { p: "Como el celular ___ en silencio, no lo oí.", g: g("Since the phone was on silent, I didn’t hear it.", "Como o celular estava no silencioso, não ouvi."), o: ["estaba", "estuvo"], k: 0,
            e: t("Estaba: la causa es una situación de fondo.", "Estaba: the cause is a background situation.", "Estaba: a causa é uma situação de fundo."), h: t("Después de «como» va la situación.", "After «como» comes the situation.", "Depois de «como» vem a situação.") },
          { p: "De repente se me ___ el celular.", g: g("Suddenly my phone died.", "De repente meu celular descarregou."), o: ["descargaba", "descargó"], k: 1,
            e: t("De repente pide pretérito: algo pasó en un momento.", "De repente asks for the preterite: it happened at one moment.", "De repente pede pretérito: aconteceu num momento."), h: t("«De repente».", "«De repente».", "«De repente».") },
          { p: "Mientras ___, mi hermana me escribió.", g: g("While I was cooking, my sister texted me.", "Enquanto eu cozinhava, minha irmã me escreveu."), o: ["cocinaba", "cociné"], k: 0,
            e: t("Mientras + imperfecto: la acción larga de fondo.", "Mientras + imperfect: the long background action.", "Mientras + imperfeito: a ação longa de fundo."), h: t("«Mientras».", "«Mientras».", "«Mientras».") },
          { p: "Cuando vi la llamada perdida, le ___ enseguida.", g: g("When I saw the missed call, I called back right away.", "Quando vi a chamada perdida, liguei de volta na hora."), o: ["devolvía la llamada", "devolví la llamada"], k: 1,
            e: t("Enseguida: una acción puntual, en pretérito.", "Enseguida: a one-off action, preterite.", "Enseguida: uma ação pontual, no pretérito."), h: t("«Enseguida».", "«Enseguida».", "«Enseguida».") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en imperfecto o en pretérito.", "Write the verb in the imperfect or the preterite.", "Escreva o verbo no imperfeito ou no pretérito."),
        items: [
          { p: "Yo ___ (estar) en una reunión cuando llamaste.", g: g("I was in a meeting when you called.", "Eu estava numa reunião quando você ligou."), k: ["estaba"],
            e: t("Escena: estaba.", "Scene: estaba.", "Cena: estaba."), h: t("Termina en -aba.", "It ends in -aba.", "Termina em -aba.") },
          { p: "El celular ___ (sonar) dos veces.", g: g("The phone rang twice.", "O celular tocou duas vezes."), k: ["sonó"],
            e: t("Dos veces, terminado: sonó.", "Twice, finished: sonó.", "Duas vezes, terminado: sonó."), h: t("Ojo con la tilde.", "Watch the accent.", "Atenção ao acento.") },
          { p: "No ___ (tener) batería.", g: g("I had no battery.", "Eu estava sem bateria."), k: ["tenía"],
            e: t("Situación de fondo: tenía.", "Background situation: tenía.", "Situação de fundo: tenía."), h: t("Termina en -ía.", "It ends in -ía.", "Termina em -ía.") },
          { p: "Mi mamá me ___ (dejar) un mensaje de voz.", g: g("My mom left me a voice message.", "Minha mãe me deixou uma mensagem de voz."), k: ["dejó"],
            e: t("Lo que pasó: dejó.", "What happened: dejó.", "O que aconteceu: dejó."), h: t("Termina en -ó.", "It ends in -ó.", "Termina em -ó.") },
          { p: "___ (llover) mucho y no oí nada.", g: g("It was raining hard and I didn’t hear anything.", "Chovia muito e não ouvi nada."), k: ["Llovía", "llovía"],
            e: t("El clima de la escena: llovía.", "The weather in the scene: llovía.", "O clima da cena: llovía."), h: t("Termina en -ía.", "It ends in -ía.", "Termina em -ía.") },
          { p: "Cuando ___ (ver) tu llamada, ya era tarde.", g: g("When I saw your call, it was already late.", "Quando vi sua ligação, já era tarde."), k: ["vi"],
            e: t("Ver en pretérito: vi, sin tilde.", "Ver in the preterite: vi, no accent.", "Ver no pretérito: vi, sem acento."), h: t("Dos letras.", "Two letters.", "Duas letras.") },
          { p: "Mis amigos ___ (hacer) mucho ruido en el bar.", g: g("My friends were making a lot of noise at the bar.", "Meus amigos faziam muito barulho no bar."), k: ["hacían"],
            e: t("Descripción del lugar: hacían.", "Describing the place: hacían.", "Descrição do lugar: hacían."), h: t("Termina en -ían.", "It ends in -ían.", "Termina em -ían.") },
          { p: "Por eso no te ___ (contestar).", g: g("That’s why I didn’t answer you.", "Por isso não te atendi."), k: ["contesté"],
            e: t("El resultado: no contesté.", "The result: no contesté.", "O resultado: no contesté."), h: t("Termina en -é.", "It ends in -é.", "Termina em -é.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la disculpa.", "Put the apology in order.", "Coloque o pedido de desculpas em ordem."),
        items: [
          { k: "Qué pena, no vi tu llamada.", g: g("Sorry, I didn’t see your call.", "Desculpa, não vi sua ligação."), e: t("Disculpa + lo que pasó.", "Apology + what happened.", "Desculpa + o que aconteceu."), h: t("Empieza con Qué.", "Start with Qué.", "Comece com Qué.") },
          { k: "Estaba en el metro y no tenía señal.", g: g("I was on the subway and had no signal.", "Eu estava no metrô e não tinha sinal."), e: t("Dos verbos de escena.", "Two scene verbs.", "Dois verbos de cena."), h: t("Empieza con Estaba.", "Start with Estaba.", "Comece com Estaba.") },
          { k: "Cuando salí, se me descargó el celular.", g: g("When I left, my phone died.", "Quando saí, meu celular descarregou."), e: t("Dos acciones seguidas.", "Two actions in a row.", "Duas ações seguidas."), h: t("Empieza con Cuando.", "Start with Cuando.", "Comece com Cuando.") },
          { k: "Como estaba en silencio, no lo oí.", g: g("Since it was on silent, I didn’t hear it.", "Como estava no silencioso, não ouvi."), e: t("Como + causa, después el resultado.", "Como + cause, then the result.", "Como + causa, depois o resultado."), h: t("Empieza con Como.", "Start with Como.", "Comece com Como.") },
          { k: "Te devuelvo la llamada en diez minutos.", g: g("I’ll call you back in ten minutes.", "Te ligo de volta em dez minutos."), e: t("Un plan en presente.", "A plan in the present.", "Um plano no presente."), h: t("Empieza con Te.", "Start with Te.", "Comece com Te.") },
          { k: "Mientras manejaba, me llamó mi jefe.", g: g("While I was driving, my boss called me.", "Enquanto eu dirigia, meu chefe me ligou."), e: t("Mientras + escena, luego la acción.", "Mientras + scene, then the action.", "Mientras + cena, depois a ação."), h: t("Empieza con Mientras.", "Start with Mientras.", "Comece com Mientras.") },
          { k: "Había mucho ruido, así que colgué.", g: g("It was very noisy, so I hung up.", "Tinha muito barulho, então desliguei."), e: t("Causa en imperfecto + así que + resultado.", "Cause in the imperfect + así que + result.", "Causa no imperfeito + así que + resultado."), h: t("Empieza con Había.", "Start with Había.", "Comece com Había.") },
          { k: "¿Hablamos esta noche?", g: g("Shall we talk tonight?", "Conversamos hoje à noite?"), e: t("Cierra con un plan.", "Close with a plan.", "Feche com um plano."), h: t("Es una pregunta.", "It’s a question.", "É uma pergunta.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une la escena y lo que pasó con cuando.", "Join the scene and what happened with cuando.", "Una a cena e o que aconteceu com cuando."),
        items: [
          { p: "Yo estaba en la ducha. + Sonó el celular.", k: ["Yo estaba en la ducha cuando sonó el celular.", "Estaba en la ducha cuando sonó el celular."],
            e: t("Escena + cuando + acción.", "Scene + cuando + action.", "Cena + cuando + ação."), h: t("…cuando sonó…", "…cuando sonó…", "…cuando sonó…") },
          { p: "Manejaba. + Mi jefe me llamó.", k: ["Manejaba cuando mi jefe me llamó.", "Yo manejaba cuando mi jefe me llamó."],
            e: t("La acción larga primero.", "The long action first.", "A ação longa primeiro."), h: t("…cuando mi jefe…", "…cuando mi jefe…", "…cuando mi jefe…") },
          { p: "Dormía. + Llegó tu mensaje.", k: ["Dormía cuando llegó tu mensaje.", "Yo dormía cuando llegó tu mensaje."],
            e: t("Dormía (escena), llegó (acción).", "Dormía (scene), llegó (action).", "Dormía (cena), llegó (ação)."), h: t("…cuando llegó…", "…cuando llegó…", "…cuando llegó…") },
          { p: "Estábamos en el cine. + Mi mamá llamó.", k: ["Estábamos en el cine cuando mi mamá llamó.", "Estábamos en el cine cuando llamó mi mamá."],
            e: t("Nosotros en la escena: estábamos.", "We in the scene: estábamos.", "Nós na cena: estábamos."), h: t("…cuando mi mamá…", "…cuando mi mamá…", "…cuando mi mamá…") },
          { p: "Cocinaba. + Se me descargó el celular.", k: ["Cocinaba cuando se me descargó el celular.", "Yo cocinaba cuando se me descargó el celular."],
            e: t("Se me descargó: algo que pasó sin querer.", "Se me descargó: it happened by accident.", "Se me descargó: aconteceu sem querer."), h: t("…cuando se me…", "…cuando se me…", "…cuando se me…") },
          { p: "Hacía ejercicio. + Vi la llamada perdida.", k: ["Hacía ejercicio cuando vi la llamada perdida.", "Yo hacía ejercicio cuando vi la llamada perdida."],
            e: t("Vi, sin tilde.", "Vi, no accent.", "Vi, sem acento."), h: t("…cuando vi…", "…cuando vi…", "…cuando vi…") },
          { p: "Estaba en una reunión. + Me escribiste.", k: ["Estaba en una reunión cuando me escribiste.", "Yo estaba en una reunión cuando me escribiste."],
            e: t("Escribiste: tú, en pretérito.", "Escribiste: tú, preterite.", "Escribiste: tú, no pretérito."), h: t("…cuando me escribiste.", "…cuando me escribiste.", "…cuando me escribiste.") },
          { p: "Caminaba por el parque. + Empezó a llover.", k: ["Caminaba por el parque cuando empezó a llover.", "Yo caminaba por el parque cuando empezó a llover."],
            e: t("Empezó: el momento en que cambia la escena.", "Empezó: the moment the scene changes.", "Empezó: o momento em que a cena muda."), h: t("…cuando empezó…", "…cuando empezó…", "…cuando empezó…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escríbele a alguien que te llamó y no contestaste: qué pasaba, qué pasó y qué propones.", "Write to someone who called you and you didn’t answer: what was going on, what happened and what you suggest.", "Escreva para alguém que te ligou e você não atendeu: o que estava acontecendo, o que aconteceu e o que você propõe."),
      ruta: ["Qué pena contigo, no vi tu llamada.", "Estaba en… y no tenía…", "Cuando salí, se me descargó…", "Como estaba en silencio,…", "¿Te llamo esta noche?"],
      lista: [
        t("Empieza con una disculpa.", "It starts with an apology.", "Começa com um pedido de desculpas."),
        t("Tiene 2 verbos en imperfecto (la escena).", "It has 2 verbs in the imperfect (the scene).", "Tem 2 verbos no imperfeito (a cena)."),
        t("Tiene 2 verbos en pretérito (lo que pasó).", "It has 2 verbs in the preterite (what happened).", "Tem 2 verbos no pretérito (o que aconteceu)."),
        t("Usa cuando, como o así que.", "It uses cuando, como or así que.", "Usa cuando, como ou así que."),
        t("Termina con un plan.", "It ends with a plan.", "Termina com um plano.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
