/* Práctica autónoma · B1 · Dos versiones (G27 los pasados juntos) · contexto nuevo: una maleta cambiada en el aeropuerto · estilo libro (dic. 2026)
   Clasifica, completa, mezcla (chat / elige / arma), transforma (unir con «cuando») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-dos-versiones"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Al terminar, podrás contar algo que te pasó: cómo era todo, qué estabas haciendo, qué pasó y qué había pasado antes.", "By the end, you'll be able to tell something that happened to you: what it was like, what you were doing, what happened and what had happened before.", "Ao terminar, você conseguirá contar algo que aconteceu com você: como era tudo, o que estava fazendo, o que aconteceu e o que tinha acontecido antes."),
    repaso: [
      t("Eran las once. Hacía frío. → cómo era todo", "Eran las once. Hacía frío. → what it was like", "Eran las once. Hacía frío. → como era tudo"),
      t("Estaba esperando un taxi. → qué estaba en curso", "Estaba esperando un taxi. → what was in progress", "Estaba esperando un taxi. → o que estava em andamento"),
      t("De repente se apagó la pantalla. → qué pasó", "De repente se apagó la pantalla. → what happened", "De repente se apagó la pantalla. → o que aconteceu"),
      t("El vuelo ya había salido. → qué pasó antes", "El vuelo ya había salido. → what had happened before", "El vuelo ya había salido. → o que tinha acontecido antes")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Qué cuenta cada frase? Ponla en su grupo.", "What does each sentence tell? Put it in its group.", "O que cada frase conta? Coloque-a no seu grupo."),
        grupos: [t("Cómo era todo", "What it was like", "Como era tudo"), t("Qué estaba en curso", "What was in progress", "O que estava em andamento"), t("Qué pasó", "What happened", "O que aconteceu"), t("Qué pasó antes", "What had happened before", "O que tinha acontecido antes")],
        items: [
          { p: "El aeropuerto era enorme.", k: 0, e: t("«Era» describe el lugar.", "«Era» describes the place.", "«Era» descreve o lugar.") },
          { p: "Cogí la maleta equivocada.", k: 2, e: t("Una acción completa: «cogí».", "A completed action: «cogí».", "Uma ação completa: «cogí».") },
          { p: "Ya habían cerrado la oficina.", k: 3, e: t("«Había» + participio: pasó antes.", "«Había» + participle: it happened before.", "«Había» + particípio: aconteceu antes.") },
          { p: "Estaba buscando mi pasaporte.", k: 1, e: t("«Estaba» + -ando: la acción seguía.", "«Estaba» + -ando: the action was going on.", "«Estaba» + -ando: a ação continuava.") },
          { p: "Una señora gritó mi nombre.", k: 2, e: t("Un hecho puntual: «gritó».", "A single event: «gritó».", "Um fato pontual: «gritó».") },
          { p: "Hacía mucho calor.", k: 0, e: t("El clima de ese momento se describe con «hacía».", "The weather at that moment is described with «hacía».", "O clima daquele momento se descreve com «hacía».") },
          { p: "Había dejado el celular en el avión.", k: 3, e: t("Primero lo dejó; después se dio cuenta.", "First they left it; later they realized.", "Primeiro deixou; depois percebeu.") },
          { p: "Estábamos haciendo fila.", k: 1, e: t("La fila seguía: acción en curso.", "The queue was still going: action in progress.", "A fila continuava: ação em andamento.") },
          { p: "Se apagaron las luces.", k: 2, e: t("Ocurrió en un momento: «se apagaron».", "It happened at one moment: «se apagaron».", "Aconteceu num momento: «se apagaron».") },
          { p: "No había taxis.", k: 0, e: t("«Había» solo, sin participio, describe lo que existía.", "«Había» alone, with no participle, describes what there was.", "«Había» sozinho, sem particípio, descreve o que existia.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("La maleta equivocada: completa la historia.", "The wrong suitcase: complete the story.", "A mala errada: complete a história."),
        items: [
          { p: "___ las once de la noche. (ser)", k: ["Eran"], e: t("La hora en el pasado: «eran».", "Clock time in the past: «eran».", "A hora no passado: «eran»."), h: t("La hora se describe. ¿Una o varias?", "Clock time is a description. One or more?", "A hora é uma descrição. Uma ou várias?") },
          { p: "Mientras yo ___ mi maleta, me llamó mi mamá. (esperar)", k: ["esperaba", "estaba esperando"], e: t("Acción en curso: «esperaba».", "Action in progress: «esperaba».", "Ação em andamento: «esperaba»."), h: t("«Mientras» presenta algo que seguía.", "«Mientras» introduces something ongoing.", "«Mientras» apresenta algo que continuava.") },
          { p: "De repente ___ una maleta igual a la mía. (aparecer)", k: ["apareció"], e: t("«De repente» trae un hecho: «apareció».", "«De repente» brings an event: «apareció».", "«De repente» traz um fato: «apareció»."), h: t("¿Sigue o pasa en un momento?", "Is it ongoing, or does it happen at one moment?", "Continua ou acontece num momento?") },
          { p: "La cogí y ___ sin mirar la etiqueta. (salir, yo)", k: ["salí"], e: t("Dos hechos seguidos: «cogí» y «salí».", "Two events in a row: «cogí» and «salí».", "Dois fatos seguidos: «cogí» e «salí»."), h: t("Es el segundo hecho de la cadena.", "It is the second event in the chain.", "É o segundo fato da sequência.") },
          { p: "En el taxi me di ___ del error.", k: ["cuenta"], e: t("Darse cuenta de algo: notarlo.", "Darse cuenta de algo: to realize something.", "Darse cuenta de algo: perceber algo."), h: t("Expresión: darse … de algo.", "Expression: darse … de algo.", "Expressão: darse … de algo.") },
          { p: "Dentro de la maleta ___ diez frascos de mermelada. (haber)", k: ["había"], e: t("Para decir qué existe, «había» va siempre en singular.", "To say what there was, «había» is always singular.", "Para dizer o que existia, «había» fica sempre no singular."), h: t("No cambia, aunque sean diez.", "It doesn't change, even if there are ten.", "Não muda, mesmo que sejam dez.") },
          { p: "Cuando llegué al hotel, el dueño de la maleta ya ___ dos veces. (llamar)", k: ["había llamado"], e: t("Llamó antes de que yo llegara: «había llamado».", "They called before I arrived: «había llamado».", "Ligou antes de eu chegar: «había llamado»."), h: t("Dos palabras: pasó antes que «llegué».", "Two words: it happened before «llegué».", "Duas palavras: aconteceu antes de «llegué».") },
          { p: "Yo ___ dormido cuando tocaron la puerta. (estar)", k: ["estaba"], e: t("El estado en que me encontraron: «estaba».", "The state I was in: «estaba».", "O estado em que eu estava: «estaba»."), h: t("Describe cómo estabas en ese momento.", "It describes how you were at that moment.", "Descreve como você estava naquele momento.") },
          { p: "Era él. No ___ bravo: se estaba riendo. (estar)", k: ["estaba"], e: t("Otra descripción de ese momento.", "Another description of that moment.", "Outra descrição daquele momento."), h: t("¿Cómo era todo cuando abriste la puerta?", "What was it like when you opened the door?", "Como era tudo quando você abriu a porta?") },
          { p: "Al final me ___ un frasco de mermelada. (regalar, él)", k: ["regaló"], e: t("El último hecho de la historia: «regaló».", "The last event in the story: «regaló».", "O último fato da história: «regaló»."), h: t("«Al final» cierra con un hecho.", "«Al final» closes with an event.", "«Al final» fecha com um fato.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Ahora la versión del dueño: responde y arma.", "Now the owner's version: answer and build.", "Agora a versão do dono: responda e monte."),
        items: [
          { tipo: "dialogo", l: [["Agente", "¿Qué estaba haciendo usted cuando salieron las maletas?"], ["Dueño", "___ con mi hija por teléfono."]], o: [m("Hablé"), m("Estaba hablando"), m("Había hablado")], k: 1, e: t("Preguntan por lo que estaba en curso.", "They ask about what was in progress.", "Perguntam pelo que estava em andamento.") },
          { tipo: "elige", p: "Cuando miré la banda, mi maleta ya no ___ ahí.", o: [m("estaba"), m("había"), m("era")], k: 0, e: t("«Estar» dice dónde está algo conocido.", "«Estar» says where a known thing is.", "«Estar» diz onde está algo conhecido.") },
          { tipo: "ordena", p: t("Otra persona la cogió antes.", "Somebody had already taken it.", "Alguém já a tinha levado."), k: ["Alguien ya se la había llevado.", "Ya se la había llevado alguien."], x: ["llevó", "estaba"], e: t("Pasó antes: «había llevado».", "It happened before: «había llevado».", "Aconteceu antes: «había llevado».") },
          { tipo: "elige", p: "Solo ___ una maleta negra en la banda, y no era la mía.", o: [m("habían"), m("había"), m("tenía")], k: 1, e: t("«Había una…»: dice que existe.", "«Había una…»: it says something exists.", "«Había una…»: diz que existe.") },
          { tipo: "dialogo", l: [["Agente", "¿Y está seguro de que era la suya?"], ["Dueño", "Sí: por la mañana le ___ una cinta roja."]], o: [m("ponía"), m("estaba poniendo"), m("había puesto")], k: 2, e: t("La puso antes de viajar: «había puesto».", "It was put on before travelling: «había puesto».", "Colocou antes de viajar: «había puesto».") },
          { tipo: "elige", p: "___ llenando un formulario cuando sonó mi celular.", o: [m("Estaba"), m("Estuve"), m("Había")], k: 0, e: t("La llamada interrumpe lo que estaba en curso.", "The call interrupts what was in progress.", "A ligação interrompe o que estava em andamento.") },
          { tipo: "completa", p: "Un hotel me ___ y me dio la dirección. (llamar)", k: ["llamó"], e: t("Dos hechos: «llamó» y «dio».", "Two events: «llamó» and «dio».", "Dois fatos: «llamó» e «dio»."), h: t("Va con «dio»: los dos son hechos.", "It goes with «dio»: both are events.", "Combina com «dio»: os dois são fatos.") },
          { tipo: "ordena", p: t("El otro viajero ya dormía a esa hora.", "When I arrived, the other traveller was sleeping.", "Quando cheguei, o outro viajante estava dormindo."), k: ["Cuando llegué, el otro viajero estaba durmiendo.", "El otro viajero estaba durmiendo cuando llegué."], x: ["durmió", "era"], e: t("Acción en curso cuando llegué.", "Action in progress when I arrived.", "Ação em andamento quando cheguei.") },
          { tipo: "dialogo", l: [["Agente", "Entonces, ¿quién tuvo la ___ de la confusión?"], ["Dueño", "Nadie. Las dos maletas eran iguales."]], o: [m("cuenta"), m("razón"), m("culpa")], k: 2, e: t("Tener la culpa: ser responsable de algo malo.", "Tener la culpa: to be to blame.", "Tener la culpa: ser o culpado.") },
          { tipo: "elige", p: "Nos reímos tanto que se nos ___ el cansancio.", o: [m("quitó"), m("quitaba"), m("quite")], k: 0, e: t("Un resultado en ese momento: «quitó».", "A result at that moment: «quitó».", "Um resultado naquele momento: «quitó».") }
        ]
      },
      {
        tipo: "oir",
        consigna: t("Daniela cuenta su primer choque. Escucha y responde.", "Daniela talks about her first car crash. Listen and answer.", "Daniela conta a sua primeira batida. Ouça e responda."),
        audio: {
          src: "assets/audio/primer-choque.mp3", dur: 58.9, quien: "Daniela T.", lugar: t("Neuquén, Argentina", "Neuquén, Argentina", "Neuquén, Argentina"),
          de: "https://laits.utexas.edu/spe/vid/adv03e.html",
          dice: "Hace un tiempo fue mi primer choque automovilístico, más o menos hace como diez años. Fue el único que tuve. Yo venía en mi auto con unas amigas y otro auto se atravesó justo delante nuestro. Y alcancé a frenar, pero no completamente. Entonces toqué un poco al otro auto, que estaba detenido completamente en el medio de la calle y, bueno, mi auto… poco se hizo, casi nada, y ninguna de mis amigas tampoco. Gracias a Dios, ni yo ni nadie. Salimos todos ilesos, sin ningún… nada."
        },
        items: [
          { p: "¿Cuántos choques ha tenido Daniela?", o: ["Dos, los dos en la misma calle", "Solo ese, hace unos diez años", "Varios, el primero hace diez años"], k: 1, seg: 6.6,
            e: t("Dice que fue hace como diez años y que «fue el único que tuve».", "She says it was about ten years ago and «fue el único que tuve».", "Ela diz que foi há uns dez anos e que «fue el único que tuve»."),
            h: t("Escucha la frase que empieza con «fue el…».", "Listen for the phrase that starts with «fue el…».", "Ouça a frase que começa com «fue el…».") },
          { p: "¿Qué estaba haciendo cuando pasó?", o: ["Estaba parqueando cerca de su casa", "Estaba esperando a unas amigas", "Iba en su carro con unas amigas"], k: 2, seg: 12.8,
            e: t("«Yo venía en mi auto con unas amigas»: el imperfecto pinta la escena. En Argentina se dice «auto»; en Colombia, «carro».", "«Yo venía en mi auto con unas amigas»: the imperfect sets the scene. In Argentina they say «auto»; in Colombia, «carro».", "«Yo venía en mi auto con unas amigas»: o imperfeito pinta a cena. Na Argentina se diz «auto»; na Colômbia, «carro»."),
            h: t("Busca el verbo en imperfecto: «yo venía…».", "Look for the verb in the imperfect: «yo venía…».", "Procure o verbo no imperfeito: «yo venía…».") },
          { p: "¿Qué hizo el otro carro?", o: ["Se le atravesó de repente", "La golpeó por detrás", "Se pasó un semáforo en rojo"], k: 0, seg: 19,
            e: t("Dice: «otro auto se atravesó justo delante nuestro». El indefinido cuenta la acción que cambia todo.", "She says: «otro auto se atravesó justo delante nuestro». The preterite tells the action that changes everything.", "Ela diz: «otro auto se atravesó justo delante nuestro». O indefinido conta a ação que muda tudo."),
            h: t("El verbo cuenta que se puso en medio del camino.", "The verb tells us that it got in the way.", "O verbo conta que ele se pôs no meio do caminho.") },
          { p: "¿Pudo frenar?", o: ["No, no alcanzó a pisar el freno", "Sí, pero no del todo", "Sí, y evitó el golpe"], k: 1, seg: 26.3,
            e: t("«Alcancé a frenar, pero no completamente»: por eso tocó un poco al otro carro.", "«Alcancé a frenar, pero no completamente»: that is why she bumped the other car a little.", "«Alcancé a frenar, pero no completamente»: por isso encostou um pouco no outro carro."),
            h: t("Después de «alcancé a frenar» viene un «pero».", "After «alcancé a frenar» comes a «pero».", "Depois de «alcancé a frenar» vem um «pero».") },
          { p: "¿Cómo terminó todo?", o: ["Una de sus amigas salió herida", "Su carro quedó muy dañado", "Nadie salió herido"], k: 2, seg: 45.2,
            e: t("«Salimos todos ilesos»: ileso es quien sale de un accidente sin heridas.", "«Salimos todos ilesos»: «ileso» is someone who comes out of an accident unhurt.", "«Salimos todos ilesos»: «ileso» é quem sai de um acidente sem ferimentos."),
            h: t("Escucha la palabra que viene después de «salimos todos».", "Listen for the word after «salimos todos».", "Ouça a palavra que vem depois de «salimos todos».") },
          { p: "¿Cuál de estas versiones cuenta lo mismo que Daniela?", o: ["El otro carro estaba quieto cuando ella lo tocó.", "El otro carro estaba andando cuando ella lo tocó.", "El otro carro ya se había ido cuando ella frenó."], k: 0, seg: 33,
            e: t("Dice que el otro carro «estaba detenido completamente en el medio de la calle».", "She says the other car «estaba detenido completamente en el medio de la calle».", "Ela diz que o outro carro «estaba detenido completamente en el medio de la calle»."),
            h: t("«Detenido» viene de «detenerse», parar.", "«Detenido» comes from «detenerse», to stop.", "«Detenido» vem de «detenerse», parar.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases con «cuando». La primera acción estaba en curso o ya había pasado.", "Join the two sentences with «cuando». The first action was in progress or had already happened.", "Junte as duas frases com «cuando». A primeira ação estava em andamento ou já tinha acontecido."),
        items: [
          { p: "Yo (comer). Sonó la alarma.", k: ["Estaba comiendo cuando sonó la alarma.", "Yo estaba comiendo cuando sonó la alarma.", "Comía cuando sonó la alarma.", "Yo comía cuando sonó la alarma.", "Cuando sonó la alarma, estaba comiendo.", "Cuando sonó la alarma, yo estaba comiendo.", "Cuando sonó la alarma, comía.", "Cuando sonó la alarma, yo comía."], e: t("Comer estaba en curso: «estaba comiendo».", "Eating was in progress: «estaba comiendo».", "Comer estava em andamento: «estaba comiendo»."), h: m("Estaba comi…") },
          { p: "La puerta ya (cerrarse). Llegamos.", k: ["La puerta ya se había cerrado cuando llegamos.", "Ya se había cerrado la puerta cuando llegamos.", "Cuando llegamos, la puerta ya se había cerrado.", "Cuando llegamos, ya se había cerrado la puerta."], e: t("Se cerró antes: «ya se había cerrado».", "It closed before: «ya se había cerrado».", "Fechou antes: «ya se había cerrado»."), h: m("La puerta ya se había…") },
          { p: "Mi hermana (leer). Aterrizó el avión.", k: ["Mi hermana estaba leyendo cuando aterrizó el avión.", "Mi hermana leía cuando aterrizó el avión.", "Mi hermana estaba leyendo cuando el avión aterrizó.", "Mi hermana leía cuando el avión aterrizó.", "Cuando aterrizó el avión, mi hermana estaba leyendo.", "Cuando el avión aterrizó, mi hermana estaba leyendo.", "Cuando aterrizó el avión, mi hermana leía.", "Cuando el avión aterrizó, mi hermana leía."], e: t("leer → leyendo, con «y».", "leer → leyendo, with «y».", "leer → leyendo, com «y»."), h: m("Mi hermana estaba le…") },
          { p: "El tren ya (salir). Compré el tiquete.", k: ["El tren ya había salido cuando compré el tiquete.", "Ya había salido el tren cuando compré el tiquete.", "Cuando compré el tiquete, el tren ya había salido.", "Cuando compré el tiquete, ya había salido el tren."], e: t("Salió antes: «ya había salido».", "It left before: «ya había salido».", "Saiu antes: «ya había salido»."), h: m("El tren ya había…") },
          { p: "Nosotros (hacer) fila. Se fue el sistema.", k: ["Estábamos haciendo fila cuando se fue el sistema.", "Nosotros estábamos haciendo fila cuando se fue el sistema.", "Hacíamos fila cuando se fue el sistema.", "Nosotros hacíamos fila cuando se fue el sistema.", "Cuando se fue el sistema, estábamos haciendo fila.", "Cuando se fue el sistema, nosotros estábamos haciendo fila.", "Cuando se fue el sistema, hacíamos fila.", "Cuando se fue el sistema, nosotros hacíamos fila."], e: t("La fila estaba en curso: «estábamos haciendo».", "The queue was in progress: «estábamos haciendo».", "A fila estava em andamento: «estábamos haciendo»."), h: m("Estábamos hac…") },
          { p: "Ellos ya (irse). Encontré la dirección.", k: ["Ellos ya se habían ido cuando encontré la dirección.", "Ya se habían ido cuando encontré la dirección.", "Cuando encontré la dirección, ellos ya se habían ido.", "Cuando encontré la dirección, ya se habían ido."], e: t("Se fueron antes: «ya se habían ido».", "They left before: «ya se habían ido».", "Foram embora antes: «ya se habían ido»."), h: m("Ya se habían…") },
          { p: "Yo (abrir) la maleta. Me di cuenta del error.", k: ["Estaba abriendo la maleta cuando me di cuenta del error.", "Yo estaba abriendo la maleta cuando me di cuenta del error.", "Abría la maleta cuando me di cuenta del error.", "Yo abría la maleta cuando me di cuenta del error.", "Cuando me di cuenta del error, estaba abriendo la maleta.", "Cuando me di cuenta del error, yo estaba abriendo la maleta.", "Cuando me di cuenta del error, abría la maleta.", "Cuando me di cuenta del error, yo abría la maleta."], e: t("La estaba abriendo en ese momento.", "I was opening it at that moment.", "Eu a estava abrindo naquele momento."), h: m("Estaba abr…") },
          { p: "Alguien ya (romper) el sello. Recibí el paquete.", k: ["Alguien ya había roto el sello cuando recibí el paquete.", "Ya alguien había roto el sello cuando recibí el paquete.", "Cuando recibí el paquete, alguien ya había roto el sello.", "Cuando recibí el paquete, ya alguien había roto el sello."], e: t("romper → roto (irregular).", "romper → roto (irregular).", "romper → roto (irregular)."), h: m("Alguien ya había…") }
        ]
      }
    ],
    reto: {
      consigna: t("Perdiste algo en un viaje o en la ciudad. Escribe a la oficina de objetos perdidos y cuenta qué pasó. Pero hay un problema: la oficina dice que otra persona ya reclamó ese mismo objeto. Explica cómo puedes demostrar que es tuyo. Para terminar, dilo en voz alta sin mirar el texto. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You lost something on a trip or in the city. Write to the lost-property office and tell what happened. But there is a problem: the office says somebody else has already claimed that object. Explain how you can prove it is yours. To finish, say it out loud without looking at the text. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você perdeu algo numa viagem ou na cidade. Escreva ao setor de achados e perdidos e conte o que aconteceu. Mas há um problema: dizem que outra pessoa já reclamou esse mesmo objeto. Explique como pode provar que é seu. Para terminar, diga em voz alta sem olhar o texto. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Buenos días. Escribo porque perdí…", "Eran las… y había…", "Yo estaba…-ando / -iendo cuando…", "De repente… / Me di cuenta de que…", "Ya había…", "Es mío porque…"],
      lista: [
        t("Cómo era todo: la hora, el lugar.", "What it was like: the time, the place.", "Como era tudo: a hora, o lugar."),
        t("Qué estabas haciendo y qué pasó.", "What you were doing and what happened.", "O que você estava fazendo e o que aconteceu."),
        t("Algo que había pasado antes: «ya había…».", "Something that had happened before: «ya había…».", "Algo que tinha acontecido antes: «ya había…»."),
        t("Una prueba de que el objeto es tuyo.", "Proof that the object is yours.", "Uma prova de que o objeto é seu.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
