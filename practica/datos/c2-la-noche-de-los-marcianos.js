/* Práctica autónoma · C2 · La noche de los marcianos (adultos · tiempos del relato: presente histórico, imperfecto narrativo, indefinido; punto de vista) · contexto nuevo: cinco personas encerradas en un ascensor · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["c2-la-noche-de-los-marcianos"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Al terminar, podrás acercar o alejar una historia con el tiempo del verbo.", "By the end, you'll be able to bring a story closer or push it away through verb tense.", "Ao terminar, você conseguirá aproximar ou afastar uma história com o tempo do verbo."),
    repaso: [
      t("Y en esas se va la luz.", "And right then the lights go out.", "E nisso a luz acaba."),
      t("Una hora después, llegaban los bomberos.", "An hour later, the firefighters arrived.", "Uma hora depois, chegavam os bombeiros."),
      t("Nadie lo sabe a ciencia cierta.", "Nobody knows for certain.", "Ninguém sabe ao certo."),
      t("Hicieron oídos sordos.", "They turned a deaf ear.", "Fizeram ouvidos moucos."),
      t("Pagó los platos rotos.", "He took the blame.", "Ele pagou o pato.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "emisora", c: "Desde ahí sale al aire el noticiero." },
          { k: "multitud", c: "La que llena la plaza en un concierto." },
          { k: "antorcha", c: "Alumbra el camino sin pilas ni cable." },
          { k: "llamas", c: "Los bomberos luchan contra ellas." },
          { k: "rumor", c: "Corre de boca en boca y nadie lo confirma." },
          { k: "estallar", c: "Empezar de golpe, como una guerra." },
          { k: "huir", c: "Lo que haces si te persigue un toro." },
          { k: "absolver", c: "Lo contrario de condenar." }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Cinco personas, un ascensor y dos horas. ¿Qué hace cada frase?", "Five people, one lift and two hours. What does each sentence do?", "Cinco pessoas, um elevador e duas horas. O que cada frase faz?"),
        grupos: [t("informa", "reports", "informa"), t("acerca la escena", "brings the scene closer", "aproxima a cena"), t("detiene la escena", "freezes the scene", "detém a cena")],
        items: [
          { p: "El ascensor se detuvo a las seis.", k: 0, e: t("Indefinido: informa y cierra.", "Preterite: it reports and closes.", "Pretérito: informa e fecha.") },
          { p: "Y en esas se apaga la luz.", k: 1, e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você.") },
          { p: "Una hora más tarde, el niño se dormía en mis brazos.", k: 2, e: t("Imperfecto narrativo: tras una marca de tiempo, detiene la escena.", "Narrative imperfect: after a time marker, it freezes the scene.", "Imperfeito narrativo: depois de um marcador de tempo, detém a cena.") },
          { p: "Me vuelvo y la señora del perro está llorando.", k: 1, e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você.") },
          { p: "Los bomberos llegaron por la escalera.", k: 0, e: t("Indefinido: informa y cierra.", "Preterite: it reports and closes.", "Pretérito: informa e fecha.") },
          { p: "Dos minutos después, el edificio entero se quedaba en silencio.", k: 2, e: t("Imperfecto narrativo: tras una marca de tiempo, detiene la escena.", "Narrative imperfect: after a time marker, it freezes the scene.", "Imperfeito narrativo: depois de um marcador de tempo, detém a cena.") },
          { p: "Nadie resultó herido.", k: 0, e: t("Indefinido: informa y cierra.", "Preterite: it reports and closes.", "Pretérito: informa e fecha.") },
          { p: "Alguien golpea el techo.", k: 1, e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Iván le cuenta a Nora lo del ascensor.", "Iván tells Nora about the lift.", "O Iván conta à Nora a história do elevador."),
        items: [
          { tipo: "elige", p: "«Estamos los cinco a oscuras y en esas ___ un teléfono».", o: [m("sonará"), m("suena"), m("había sonado")], k: 1, e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você.") },
          { tipo: "dialogo", l: [["Nora", "¿Y tú qué hiciste?"], ["Iván", "Toco la alarma, espero, y nadie ___."]], o: [m("contesta"), m("contestará"), m("haya contestado")], k: 0, e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você.") },
          { tipo: "ordena", p: t("Iván recuerda el principio.", "Nobody knew for certain what was happening.", "Ninguém sabia ao certo o que estava acontecendo."), k: ["Nadie sabía a ciencia cierta qué pasaba.", "Nadie sabía qué pasaba a ciencia cierta."], x: ["cierto", "oscuras"], e: t("a ciencia cierta", "a ciencia cierta", "a ciencia cierta") },
          { tipo: "completa", p: "Avisamos tres veces, pero la empresa hizo ___ sordos.", k: ["oídos"], e: t("hacer oídos sordos", "hacer oídos sordos", "hacer oídos sordos"), h: m("o…") },
          { tipo: "elige", p: "«Dos horas después, por fin, la puerta se ___».", o: [m("abra"), m("abría"), m("haya abierto")], k: 1, e: t("Imperfecto narrativo: tras una marca de tiempo, detiene la escena.", "Narrative imperfect: after a time marker, it freezes the scene.", "Imperfeito narrativo: depois de um marcador de tempo, detém a cena.") },
          { tipo: "completa", p: "Cuando llegaron los técnicos, el perro ya se ___ dormido. (haber)", k: ["había"], e: t("Pasó antes de que llegaran.", "It happened before they arrived.", "Aconteceu antes de chegarem."), h: m("h…") },
          { tipo: "dialogo", l: [["Nora", "¿Y de quién fue la culpa?"], ["Iván", "De la empresa, pero el portero ___."]], o: [m("pagó los platos rotos"), m("cundió el pánico"), m("estalló en mil pedazos")], k: 0, e: t("Cargó con una culpa ajena.", "He took the blame for others.", "Levou a culpa de outros.") },
          { tipo: "ordena", p: t("Iván termina la historia.", "The dog was the only one who did not shout.", "O cachorro foi o único que não gritou."), k: ["El perro fue el único que no gritó.", "El único que no gritó fue el perro.", "Fue el perro el único que no gritó."], x: ["cual", "grita"], e: t("Indefinido: informa y cierra.", "Preterite: it reports and closes.", "Pretérito: informa e fecha.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Mueve la cámara: usa el tiempo que está entre paréntesis.", "Move the camera: use the tense in brackets.", "Mova a câmera: use o tempo entre parênteses."),
        items: [
          { p: "Entré y no vi a nadie. (presente)", k: ["Entro y no veo a nadie.", "Yo entro y no veo a nadie."], e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você."), h: m("Entro y…") },
          { p: "De pronto oí un golpe. (presente)", k: ["De pronto oigo un golpe."], e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você."), h: m("De pronto…") },
          { p: "Corrí, pero no llegué. (presente)", k: ["Corro, pero no llego.", "Yo corro, pero no llego."], e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você."), h: m("Corro…") },
          { p: "Nadie supo qué decir. (presente)", k: ["Nadie sabe qué decir."], e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você."), h: m("Nadie…") },
          { p: "Un año después, se casaron. (imperfecto)", k: ["Un año después, se casaban.", "Un año después se casaban.", "Se casaban un año después."], e: t("Imperfecto narrativo: tras una marca de tiempo, detiene la escena.", "Narrative imperfect: after a time marker, it freezes the scene.", "Imperfeito narrativo: depois de um marcador de tempo, detém a cena."), h: m("Un año después…") },
          { p: "Al día siguiente, el circo se fue. (imperfecto)", k: ["Al día siguiente, el circo se iba.", "El circo se iba al día siguiente."], e: t("Imperfecto narrativo: tras una marca de tiempo, detiene la escena.", "Narrative imperfect: after a time marker, it freezes the scene.", "Imperfeito narrativo: depois de um marcador de tempo, detém a cena."), h: m("Al día siguiente…") },
          { p: "A medianoche, todo terminó. (imperfecto)", k: ["A medianoche, todo terminaba.", "Todo terminaba a medianoche."], e: t("Imperfecto narrativo: tras una marca de tiempo, detiene la escena.", "Narrative imperfect: after a time marker, it freezes the scene.", "Imperfeito narrativo: depois de um marcador de tempo, detém a cena."), h: m("A medianoche…") },
          { p: "Mi jefa se quedó callada. (presente)", k: ["Mi jefa se queda callada."], e: t("Presente histórico: la escena pasa ante tus ojos.", "Historic present: the scene happens before your eyes.", "Presente histórico: a cena acontece diante de você."), h: m("Mi jefa…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta la historia del ascensor desde el niño, desde el portero o desde el perro. Pero hay algo que esa voz no quiere contar: que se note (150 a 220 palabras). Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tell the story of the lift from the point of view of the child, the doorman or the dog. But there is something that voice does not want to tell: let it show (150 to 220 words). Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte a história do elevador do ponto de vista do menino, do porteiro ou do cachorro. Mas há algo que essa voz não quer contar: que se perceba (150 a 220 palavras). Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Eran las seis cuando…", "Y en esas…", "Una hora después, …"],
      lista: [
        t("Se nota quién habla sin decirlo al principio.", "It is clear who is speaking, without saying so at first.", "Percebe-se quem fala, sem dizer no começo."),
        t("Uso el presente en el peor momento.", "I use the present for the worst moment.", "Uso o presente no pior momento."),
        t("Dejo una pista de lo que calla.", "I leave a clue about what is left unsaid.", "Deixo uma pista do que ela cala.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
