/* Práctica autónoma · C2 · Lo que quiso decir (adultos · G40 atenuar y reformular al mediar) · contexto nuevo: un equipo de fútbol cuyo entrenador y cuya capitana no se hablan · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["c2-lo-que-quiso-decir"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "opiniones",
    objetivo: t("Al terminar, podrás transmitir un mensaje duro con tacto y sin cambiarlo.", "By the end, you'll be able to pass on a harsh message tactfully and without changing it.", "Ao terminar, você conseguirá transmitir uma mensagem dura com tato e sem mudá-la."),
    repaso: [
      t("No es que lo ignore, sino que duda.", "It's not that she ignores it; she has doubts.", "Não é que ela ignore isso, é que tem dúvidas."),
      t("Más que molesto, está decepcionado.", "He's disappointed more than angry.", "Mais do que chateado, está decepcionado."),
      t("No es tanto el dinero como la forma.", "It's not so much the money as the manner.", "Não é tanto o dinheiro quanto o jeito."),
      t("Me temo que no.", "I'm afraid not.", "Receio que não."),
      t("Lo dio a entender.", "She hinted at it.", "Deu a entender.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Cómo lo dice el entrenador? Pon cada frase en su grupo.", "How does the coach put it? Place each sentence in its group.", "Como o treinador diz? Coloque cada frase no seu grupo."),
        grupos: [t("lo dice claro", "says it plainly", "diz claramente"), t("lo suaviza", "softens it", "suaviza"), t("lo insinúa", "hints at it", "insinua")],
        items: [
          { p: "Jugaste mal.", k: 0, e: t("Lo dice de frente.", "It is said straight out.", "Diz de frente.") },
          { p: "Quizá no fue tu mejor partido.", k: 1, e: t("Dice lo mismo con más cuidado.", "It says the same more gently.", "Diz o mesmo com mais cuidado.") },
          { p: "Hay quien sí entrenó esta semana.", k: 2, e: t("No lo dice: lo deja ver.", "It is not said, only hinted at.", "Não diz: deixa ver.") },
          { p: "El domingo no juegas.", k: 0, e: t("Lo dice de frente.", "It is said straight out.", "Diz de frente.") },
          { p: "Me temo que el domingo no vas a jugar.", k: 1, e: t("Dice lo mismo con más cuidado.", "It says the same more gently.", "Diz o mesmo com mais cuidado.") },
          { p: "Qué raro verte llegar a tiempo.", k: 2, e: t("No lo dice: lo deja ver.", "It is not said, only hinted at.", "Não diz: deixa ver.") },
          { p: "Te falta un poco de ritmo.", k: 1, e: t("Dice lo mismo con más cuidado.", "It says the same more gently.", "Diz o mesmo com mais cuidado.") },
          { p: "En el banco también se aprende mucho.", k: 2, e: t("No lo dice: lo deja ver.", "It is not said, only hinted at.", "Não diz: deixa ver.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("La mensajera del equipo lo intenta. Completa.", "The team’s go-between gives it a try. Complete.", "A mensageira do time tenta. Complete."),
        items: [
          { p: "No es que la capitana ___ enferma, sino que está cansada. (estar)", k: ["esté"], e: t("La razón que se descarta va en subjuntivo; la que vale, en indicativo.", "The discarded reason takes the subjunctive; the real one, the indicative.", "A razão descartada vai no subjuntivo; a que vale, no indicativo."), h: m("est…") },
          { p: "No es que no ___ el horario, sino que lo olvidó. (saber)", k: ["sepa"], e: t("La razón que se descarta va en subjuntivo; la que vale, en indicativo.", "The discarded reason takes the subjunctive; the real one, the indicative.", "A razão descartada vai no subjuntivo; a que vale, no indicativo."), h: m("s…") },
          { p: "No es que el equipo sea malo, sino que ___ poco. (entrenar)", k: ["entrena"], e: t("La razón que se descarta va en subjuntivo; la que vale, en indicativo.", "The discarded reason takes the subjunctive; the real one, the indicative.", "A razão descartada vai no subjuntivo; a que vale, no indicativo."), h: t("Esta es la razón que vale.", "This is the real reason.", "Esta é a razão que vale.") },
          { p: "No es que no le ___ el resultado: es que no lo dice. (importar)", k: ["importe"], e: t("La razón que se descarta va en subjuntivo; la que vale, en indicativo.", "The discarded reason takes the subjunctive; the real one, the indicative.", "A razão descartada vai no subjuntivo; a que vale, no indicativo."), h: m("imp…") },
          { p: "Más ___ un reproche, es un consejo.", k: ["que"], e: t("«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B»."), h: m("más…") },
          { p: "No es tanto el resultado ___ la actitud.", k: ["como"], e: t("«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B»."), h: m("no es tanto…") },
          { p: "Me ___ que hoy no hay entrenamiento. (temer)", k: ["temo"], e: t("Me temo que = lamento decirte que.", "Me temo que = I’m sorry to say.", "Me temo que = lamento dizer que."), h: m("t…") },
          { p: "Con eso se refiere ___ las que llegan tarde.", k: ["a"], e: t("referirse a", "referirse a", "referirse a"), h: m("referirse…") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Sigue de mensajera: elige, arma y completa.", "Carry on as go-between: choose, build and complete.", "Continue de mensageira: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Capitana", "Dile que yo no soy una niña."], ["Mensajera", "Profe, ___ que se sintió tratada como una niña."]], o: [m("no es tanto"), m("más que"), m("me temo")], k: 2, e: t("Suaviza lo que puede caer mal: «me temo que».", "It softens something unwelcome: «me temo que».", "Suaviza o que pode cair mal: «me temo que».") },
          { tipo: "elige", p: "El entrenador no gritó: solo dijo «bien», ___.", o: [m("a secas"), m("a gritos"), m("a medias")], k: 0, e: t("Sin añadir nada: «a secas».", "With nothing added: «a secas».", "Sem acrescentar nada: «a secas».") },
          { tipo: "ordena", p: t("La mensajera aclara.", "It isn’t that he doesn’t trust you.", "Não é que ele não confie em você."), k: ["No es que no confíe en ti."], x: ["confía", "sino"], e: t("La razón que se descarta va en subjuntivo; la que vale, en indicativo.", "The discarded reason takes the subjunctive; the real one, the indicative.", "A razão descartada vai no subjuntivo; a que vale, no indicativo.") },
          { tipo: "completa", p: "La capitana dice todo lo que piensa: no tiene pelos en la ___.", k: ["lengua"], e: t("no tener pelos en la lengua", "no tener pelos en la lengua", "no tener pelos en la lengua"), h: m("l…") },
          { tipo: "dialogo", l: [["Entrenador", "¿Dijo que soy viejo?"], ["Mensajera", "No, profe: ___ viejo, exigente."]], o: [m("sino que"), m("más que"), m("me temo que")], k: 1, e: t("«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».") },
          { tipo: "elige", p: "Un periodista publicó solo media frase: la sacó de ___.", o: [m("franqueza"), m("reproche"), m("contexto")], k: 2, e: t("sacar de contexto", "sacar de contexto", "sacar de contexto") },
          { tipo: "ordena", p: t("La mensajera resume la pelea: había más miedo que rabia.", "It was not so much anger as fear.", "Não foi tanto raiva quanto medo."), k: ["No fue tanto rabia como miedo."], x: ["que", "sino"], e: t("«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».") },
          { tipo: "completa", p: "Si repites ese insulto, solo echas ___ al fuego.", k: ["leña"], e: t("echar leña al fuego", "echar leña al fuego", "echar leña al fuego"), h: m("l…") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Reformula: usa la expresión que está entre paréntesis.", "Rephrase: use the expression in brackets.", "Reformule: use a expressão entre parênteses."),
        items: [
          { p: "Estás equivocado. (me temo que)", k: ["Me temo que estás equivocado.", "Me temo que te equivocas."], e: t("me temo que + indicativo", "me temo que + indicativo", "me temo que + indicativo"), h: m("Me temo…") },
          { p: "No está triste; está cansado. (más que)", k: ["Más que triste, está cansado.", "Está, más que triste, cansado.", "Más que estar triste, está cansado.", "Está más cansado que triste.", "Está cansado, más que triste.", "Más que triste, cansado."], e: t("«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B»."), h: m("Más que…") },
          { p: "No es feo; es incómodo. (no es que… sino que…)", k: ["No es que sea feo, sino que es incómodo."], e: t("La razón que se descarta va en subjuntivo; la que vale, en indicativo.", "The discarded reason takes the subjunctive; the real one, the indicative.", "A razão descartada vai no subjuntivo; a que vale, no indicativo."), h: m("No es que sea…") },
          { p: "No me duele el golpe; me duele la burla. (no es tanto… como…)", k: ["No es tanto el golpe como la burla.", "No me duele tanto el golpe como la burla.", "No es tanto el golpe como la burla lo que me duele.", "Lo que me duele no es tanto el golpe como la burla.", "No es tanto el golpe lo que me duele como la burla.", "Me duele no tanto el golpe como la burla."], e: t("«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B»."), h: m("No es tanto…") },
          { p: "No lo odia; lo extraña. (no es que… sino que…)", k: ["No es que lo odie, sino que lo extraña."], e: t("La razón que se descarta va en subjuntivo; la que vale, en indicativo.", "The discarded reason takes the subjunctive; the real one, the indicative.", "A razão descartada vai no subjuntivo; a que vale, no indicativo."), h: m("No es que lo…") },
          { p: "No viene. (por desgracia)", k: ["Por desgracia, no viene.", "No viene, por desgracia."], e: t("Lamenta la noticia.", "It regrets the news.", "Lamenta a notícia."), h: m("Por…") },
          { p: "No es pereza; es cansancio. (más que)", k: ["Más que pereza, es cansancio.", "Es cansancio más que pereza.", "Es, más que pereza, cansancio.", "Es más cansancio que pereza."], e: t("«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B».", "«Más que A, B»; «no es tanto A como B»."), h: m("Más que…") },
          { p: "No le falta talento; le falta paciencia. (no es que… sino que…)", k: ["No es que le falte talento, sino que le falta paciencia."], e: t("La razón que se descarta va en subjuntivo; la que vale, en indicativo.", "The discarded reason takes the subjunctive; the real one, the indicative.", "A razão descartada vai no subjuntivo; a que vale, no indicativo."), h: m("No es que le…") }
        ]
      }
    ],
    reto: {
      consigna: t("El entrenador te dice: «Dile a la capitana que, si no le gusta cómo dirijo, ahí está la puerta». Escríbele a ella. Pero un compañero ya le mostró la frase original: tenlo en cuenta (150 a 220 palabras). Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "The coach tells you: «Dile a la capitana que, si no le gusta cómo dirijo, ahí está la puerta». Write to her. But a teammate has already shown her the original sentence: take that into account (150 to 220 words). Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "O treinador diz: «Dile a la capitana que, si no le gusta cómo dirijo, ahí está la puerta». Escreva para ela. Mas um colega já mostrou a frase original: leve isso em conta (150 a 220 palavras). Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Sé que ya viste…", "No es que…, sino que…", "Más que…, …"],
      lista: [
        t("El mensaje llega sin mentiras.", "The message arrives without lies.", "A mensagem chega sem mentiras."),
        t("Uso «no es que… sino que…» y otro recurso.", "I use «no es que… sino que…» and one more device.", "Uso «no es que… sino que…» e outro recurso."),
        t("Hablo de la frase que ella ya vio.", "I address the sentence she has already seen.", "Falo da frase que ela já viu.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
