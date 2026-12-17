/* Práctica autónoma · A2 · El día que se fue la luz (adultos, expresión oral)
   Imperfecto (la escena) e indefinido (la acción) con el apagón del 28 de abril de 2025.
   Combinación: clasifica + elige + completa + transforma (sin video: no hay transcripción real a mano). */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-el-dia-que-se-fue-la-luz"] = {
    tematica: "relatos",
    objetivo: t("Contar un día distinto: la escena con el imperfecto y lo que pasó con el indefinido", "Tell the story of an unusual day: the scene with the imperfecto and what happened with the indefinido", "Contar um dia diferente: a cena com o imperfecto e o que aconteceu com o indefinido"),
    repaso: [
      t("Imperfecto = la escena: era, estaba, había, hacía, leía", "Imperfecto = the scene: era, estaba, había, hacía, leía (was / was doing)", "Imperfecto = a cena: era, estaba, había, hacía, leía"),
      t("Indefinido = la acción terminada: fue, paró, salí, volvió", "Indefinido = the finished action: fue, paró, salí, volvió (simple past)", "Indefinido = a ação terminada: fue, paró, salí, volvió"),
      t("Yo leía un libro cuando el tren paró.", "I was reading a book when the train stopped.", "Eu lia um livro quando o trem parou."),
      t("se fue la luz · volvió la luz · el apagón · el semáforo", "the power went out · the power came back · blackout · traffic light", "a luz acabou · a luz voltou · o apagão · o semáforo"),
      t("la vela · la linterna · la batería · el ascensor · los vecinos", "candle · torch · battery · lift · neighbours", "vela · lanterna · bateria · elevador · vizinhos")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Es la escena o una acción? Pon cada frase en su caja.", "Is it the scene or an action? Put each sentence in its box.", "É a cena ou uma ação? Coloque cada frase na sua caixa."),
        grupos: [t("La escena (imperfecto)", "The scene (imperfecto)", "A cena (imperfecto)"), t("La acción (indefinido)", "The action (indefinido)", "A ação (indefinido)")],
        items: [
          { p: "Hacía sol.", k: 0, e: t("Describe cómo era el día.", "It describes what the day was like.", "Descreve como era o dia."), h: t("¿Pasa algo o solo describe?", "Does something happen, or does it only describe?", "Acontece algo ou só descreve?") },
          { p: "El tren paró de repente.", k: 1, e: t("Una acción que pasó y terminó.", "An action that happened and finished.", "Uma ação que aconteceu e terminou."), h: t("«De repente» marca una acción.", "«De repente» marks an action.", "«De repente» marca uma ação.") },
          { p: "Había mucha gente en la calle.", k: 0, e: t("«Había» describe lo que estaba allí.", "«Había» describes what was there.", "«Había» descreve o que estava lá."), h: t("«Había» es el pasado de «hay» como escena.", "«Había» is the past of «hay» as a scene.", "«Había» é o passado de «hay» como cena.") },
          { p: "Llamé a mi madre.", k: 1, e: t("Una llamada completa: indefinido.", "One complete call: indefinido.", "Uma ligação completa: indefinido."), h: t("Mira la terminación -é.", "Look at the -é ending.", "Olhe a terminação -é.") },
          { p: "Los semáforos no funcionaban.", k: 0, e: t("Describe la situación de la calle.", "It describes the situation in the street.", "Descreve a situação da rua."), h: t("-aba es la terminación del imperfecto.", "-aba is the imperfecto ending.", "-aba é a terminação do imperfecto.") },
          { p: "Compramos velas y pilas.", k: 1, e: t("Una acción terminada.", "A finished action.", "Uma ação terminada."), h: t("«Compramos» aquí habla de una vez.", "«Compramos» here talks about one time.", "«Compramos» aqui fala de uma vez.") },
          { p: "Yo estaba en la oficina.", k: 0, e: t("Dónde estaba la persona: la escena.", "Where the person was: the scene.", "Onde a pessoa estava: a cena."), h: t("«Estaba» describe.", "«Estaba» describes.", "«Estaba» descreve.") },
          { p: "A las once volvió la luz.", k: 1, e: t("Pasó a una hora concreta.", "It happened at a specific time.", "Aconteceu numa hora concreta."), h: t("Una hora exacta suele ir con indefinido.", "An exact time usually goes with the indefinido.", "Uma hora exata costuma ir com o indefinido.") }
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige la forma correcta del pasado.", "Choose the correct past form.", "Escolha a forma correta do passado."),
        items: [
          { p: "Eran las doce cuando la luz se ___.", o: ["iba", "fue"], k: 1, e: t("Una acción que interrumpe: se fue.", "An action that interrupts: se fue.", "Uma ação que interrompe: se fue."), h: t("¿Es la escena o lo que pasó?", "Is it the scene or what happened?", "É a cena ou o que aconteceu?") },
          { p: "Yo ___ en el supermercado.", o: ["estaba", "estuve"], k: 0, e: t("Dónde estaba: la escena.", "Where I was: the scene.", "Onde eu estava: a cena."), h: t("Describe el lugar.", "It describes the place.", "Descreve o lugar.") },
          { p: "De repente, las cajas ___ de funcionar.", o: ["dejaban", "dejaron"], k: 1, e: t("«De repente» + acción: dejaron.", "«De repente» + action: dejaron.", "«De repente» + ação: dejaron."), h: t("Mira «de repente».", "Look at «de repente».", "Olhe «de repente».") },
          { p: "Mi compañero ___ en el ascensor cuando paró.", o: ["subía", "subió"], k: 0, e: t("Estaba en medio de la acción: subía.", "He was in the middle of the action: subía.", "Ele estava no meio da ação: subía."), h: t("Algo lo interrumpe: «cuando paró».", "Something interrupts him: «cuando paró».", "Algo o interrompe: «cuando paró».") },
          { p: "No ___ internet en toda la tarde.", o: ["había", "hubo"], k: 0, e: t("Describe la situación: había.", "It describes the situation: había.", "Descreve a situação: había."), h: t("Es parte de la escena.", "It is part of the scene.", "É parte da cena.") },
          { p: "A las seis, mi vecino ___ una radio vieja.", o: ["traía", "trajo"], k: 1, e: t("Una acción a una hora concreta: trajo.", "An action at a specific time: trajo.", "Uma ação numa hora concreta: trajo."), h: t("«A las seis» marca el momento.", "«A las seis» marks the moment.", "«A las seis» marca o momento.") },
          { p: "Por la noche la ciudad ___ muy oscura.", o: ["estaba", "estuvo"], k: 0, e: t("Cómo era la ciudad: estaba.", "What the city was like: estaba.", "Como era a cidade: estaba."), h: t("Describe.", "It describes.", "Descreve.") },
          { p: "A las dos de la mañana, por fin ___ la luz.", o: ["volvía", "volvió"], k: 1, e: t("Pasó y terminó: volvió.", "It happened and finished: volvió.", "Aconteceu e terminou: volvió."), h: t("«Por fin» marca el final.", "«Por fin» marks the end.", "«Por fin» marca o final.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en imperfecto o indefinido. Cuidado con las tildes.", "Write the verb in the imperfecto or the indefinido. Watch the accents.", "Escreva o verbo no imperfecto ou no indefinido. Cuidado com os acentos."),
        items: [
          { p: "El lunes ___ (ser) un día raro.", k: ["fue", "era"], e: t("Las dos sirven: «fue» cuenta el día entero; «era» lo describe.", "Both work: «fue» sums up the whole day; «era» describes it.", "As duas servem: «fue» resume o dia; «era» o descreve."), h: t("ser → era / fue.", "ser → era / fue.", "ser → era / fue.") },
          { p: "Yo ___ (estar) en el gimnasio.", k: ["estaba"], e: t("La escena: estaba.", "The scene: estaba.", "A cena: estaba."), h: t("Termina en -aba.", "It ends in -aba.", "Termina em -aba.") },
          { p: "De repente, la música ___ (parar).", k: ["paró"], e: t("Acción con «de repente»: paró, con tilde.", "Action with «de repente»: paró, with an accent.", "Ação com «de repente»: paró, com acento."), h: t("él/ella → -ó.", "él/ella → -ó.", "ele/ela → -ó.") },
          { p: "Yo ___ (salir) a la calle.", k: ["salí"], e: t("yo → salí, con tilde.", "yo → salí, with an accent.", "eu → salí, com acento."), h: t("-ir, yo → -í.", "-ir, yo → -í.", "-ir, eu → -í.") },
          { p: "___ (haber) mucha gente en la calle.", k: ["había"], e: t("La escena: había.", "The scene: había.", "A cena: había."), h: t("El pasado de «hay» para describir.", "The past of «hay» to describe.", "O passado de «hay» para descrever.") },
          { p: "Nadie ___ (saber) qué pasaba.", k: ["sabía"], e: t("Un estado: sabía.", "A state: sabía.", "Um estado: sabía."), h: t("-er → -ía.", "-er → -ía.", "-er → -ía.") },
          { p: "Por la noche, nosotros ___ (cenar) con velas.", k: ["cenamos"], e: t("Una cena, terminada: cenamos.", "One dinner, finished: cenamos.", "Um jantar, terminado: cenamos."), h: t("nosotros → -amos.", "nosotros → -amos.", "nós → -amos.") },
          { p: "Mis hijos ___ (ver) la tele cuando se fue la luz.", k: ["veían"], e: t("Lo que pasaba antes: veían.", "What was going on before: veían.", "O que acontecia antes: veían."), h: t("ellos → -ían.", "ellos → -ían.", "eles → -ían.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos ideas en una frase con «cuando». La escena va en imperfecto y la acción en indefinido.", "Join the two ideas in one sentence with «cuando». The scene goes in the imperfecto and the action in the indefinido.", "Junte as duas ideias numa frase com «cuando». A cena vai no imperfecto e a ação no indefinido."),
        items: [
          { p: "yo · leer un libro / el tren · parar", k: ["Yo leía un libro cuando el tren paró.", "Leía un libro cuando el tren paró."], e: t("leía (escena) + paró (acción).", "leía (scene) + paró (action).", "leía (cena) + paró (ação)."), h: t("Yo leía un libro cuando…", "Yo leía un libro cuando…", "Yo leía un libro cuando…") },
          { p: "nosotros · cenar / la luz · irse", k: ["Nosotros cenábamos cuando se fue la luz.", "Cenábamos cuando se fue la luz.", "Cenábamos cuando la luz se fue.", "Nosotros cenábamos cuando la luz se fue."], e: t("cenábamos + se fue.", "cenábamos + se fue.", "cenábamos + se fue."), h: t("Cenábamos cuando…", "Cenábamos cuando…", "Cenábamos cuando…") },
          { p: "mi hermana · trabajar en casa / el computador · apagarse", k: ["Mi hermana trabajaba en casa cuando el computador se apagó."], e: t("trabajaba + se apagó.", "trabajaba + se apagó.", "trabajaba + se apagó."), h: t("Mi hermana trabajaba…", "Mi hermana trabajaba…", "Mi hermana trabajaba…") },
          { p: "yo · estar en el ascensor / la luz · volver", k: ["Yo estaba en el ascensor cuando volvió la luz.", "Estaba en el ascensor cuando volvió la luz.", "Estaba en el ascensor cuando la luz volvió.", "Yo estaba en el ascensor cuando la luz volvió."], e: t("estaba + volvió.", "estaba + volvió.", "estaba + volvió."), h: t("Estaba en el ascensor cuando…", "Estaba en el ascensor cuando…", "Estaba en el ascensor cuando…") },
          { p: "los vecinos · hablar en la calle / la policía · llegar", k: ["Los vecinos hablaban en la calle cuando llegó la policía.", "Los vecinos hablaban en la calle cuando la policía llegó."], e: t("hablaban + llegó.", "hablaban + llegó.", "hablavam + llegó."), h: t("Los vecinos hablaban…", "Los vecinos hablaban…", "Los vecinos hablaban…") },
          { p: "yo · caminar a casa / yo · ver los semáforos apagados", k: ["Yo caminaba a casa cuando vi los semáforos apagados.", "Caminaba a casa cuando vi los semáforos apagados."], e: t("caminaba + vi.", "caminaba + vi.", "caminaba + vi."), h: t("Caminaba a casa cuando…", "Caminaba a casa cuando…", "Caminaba a casa cuando…") },
          { p: "mi madre · cocinar / la estufa · apagarse", k: ["Mi madre cocinaba cuando la estufa se apagó.", "Mi madre cocinaba cuando se apagó la estufa."], e: t("cocinaba + se apagó.", "cocinaba + se apagó.", "cocinava + se apagó."), h: t("Mi madre cocinaba cuando…", "Mi madre cocinaba cuando…", "Mi madre cocinaba cuando…") },
          { p: "hacer frío / nosotros · encender una vela", k: ["Hacía frío cuando encendimos una vela."], e: t("hacía + encendimos.", "hacía + encendimos.", "hacía + encendimos."), h: t("Hacía frío cuando…", "Hacía frío cuando…", "Hacía frío cuando…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo te escribe: «¿Dónde estabas cuando se fue la luz? ¿Qué hiciste?». Respóndele con un día en que algo salió diferente.", "A friend writes: «¿Dónde estabas cuando se fue la luz? ¿Qué hiciste?». Reply about a day when something went differently.", "Um amigo escreve: «¿Dónde estabas cuando se fue la luz? ¿Qué hiciste?». Responda com um dia em que algo saiu diferente."),
      ruta: ["Hola. Ese día yo estaba en… y hacía…", "De repente… · Entonces…", "Al final… Un abrazo."],
      lista: [
        t("Una escena con imperfecto: era, estaba, había…", "A scene with the imperfecto: era, estaba, había…", "Uma cena com o imperfecto: era, estaba, había…"),
        t("Dos acciones con indefinido: fui, salí, llamé…", "Two actions with the indefinido: fui, salí, llamé…", "Duas ações com o indefinido: fui, salí, llamé…"),
        t("«Cuando» o «de repente».", "«Cuando» or «de repente».", "«Cuando» ou «de repente».")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
