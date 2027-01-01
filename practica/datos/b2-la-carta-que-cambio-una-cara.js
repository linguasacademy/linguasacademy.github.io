/* Práctica autónoma · B2 · La carta que cambió una cara (adultos · S27 carta de petición; pido que, pediría que) · contexto nuevo: un club de lectura invita a una escritora · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-la-carta-que-cambio-una-cara"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás escribir una petición formal pensando en quien la lee.", "By the end, you'll be able to write a formal request with the reader in mind.", "Ao terminar, você conseguirá escrever um pedido formal pensando em quem lê."),
    repaso: [
      t("Me dirijo a usted para…", "I am writing to you to…", "Dirijo-me à senhora para…"),
      t("Le pediría que viniera.", "I would ask you to come.", "Eu lhe pediria que viesse."),
      t("Le pido que lo tenga en cuenta.", "Please take it into account.", "Peço que leve isso em conta."),
      t("Estamos dispuestos a esperar.", "We are willing to wait.", "Estamos dispostos a esperar."),
      t("Le tomo la palabra.", "I'll take you up on it.", "Vou aceitar a sua oferta.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("Un club de lectura quiere invitar a una escritora ocupada. ¿A quién le sirve cada frase?", "A book club wants to invite a busy writer. Who does each sentence help?", "Um clube de leitura quer convidar uma escritora ocupada. A quem serve cada frase?"),
        grupos: [t("le sirve a ella", "it helps her", "serve a ela"), t("solo nos sirve a nosotros", "it only helps us", "só serve para nós"), t("es una exigencia", "it is a demand", "é uma exigência")],
        items: [
          { p: "«Las veinte personas del club comprarían su nuevo libro».", k: 0, e: t("Piensa en lo que gana ella.", "It is about what she gains.", "Pensa no que ela ganha.") },
          { p: "«Siempre quisimos conocer a alguien famoso».", k: 1, e: t("Solo habla de ustedes.", "It is only about you.", "Só fala de vocês.") },
          { p: "«Usted tiene que venir el viernes».", k: 2, e: t("No es una razón: es una exigencia.", "It is not a reason: it is a demand.", "Não é uma razão: é uma exigência.") },
          { p: "«Puede hacerlo desde su casa, por video».", k: 0, e: t("Piensa en lo que gana ella.", "It is about what she gains.", "Pensa no que ela ganha.") },
          { p: "«Conteste hoy mismo».", k: 2, e: t("No es una razón: es una exigencia.", "It is not a reason: it is a demand.", "Não é uma razão: é uma exigência.") },
          { p: "«Nos daría mucha alegría».", k: 1, e: t("Solo habla de ustedes.", "It is only about you.", "Só fala de vocês.") },
          { p: "«La librería venderá su novela esa noche».", k: 0, e: t("Piensa en lo que gana ella.", "It is about what she gains.", "Pensa no que ela ganha.") },
          { p: "«Nuestro club cumple diez años».", k: 1, e: t("Solo habla de ustedes.", "It is only about you.", "Só fala de vocês.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Arma la carta: une las dos partes.", "Build the letter: match the two halves.", "Monte a carta: una as duas partes."),
        pares: [
          ["Nos dirigimos a usted", t("en nombre del club de lectura.", "en nombre del club de lectura.", "en nombre del club de lectura.")],
          ["Nos alegró mucho", t("que su novela ganara el premio.", "que su novela ganara el premio.", "que su novela ganara el premio.")],
          ["Le pediríamos", t("que nos acompañara el próximo mes.", "que nos acompañara el próximo mes.", "que nos acompañara el próximo mes.")],
          ["Si le quedara más fácil,", t("lo haríamos por video.", "lo haríamos por video.", "lo haríamos por video.")],
          ["Entendemos que", t("su agenda está llena.", "su agenda está llena.", "su agenda está llena.")],
          ["Quedamos a la espera", t("de su respuesta.", "de su respuesta.", "de su respuesta.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("La escritora contestó. Sigue la historia: elige, arma y completa.", "The writer replied. Follow the story: choose, build and complete.", "A escritora respondeu. Siga a história: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "«Les agradecería que me ___ unas fechas».", o: [m("proponen"), m("propusieran"), m("propondrían")], k: 1, e: t("«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra».") },
          { tipo: "completa", p: "«Y les pido que no ___ más de treinta personas». (ser)", k: ["sean"], e: t("Principal en presente: «pido que» + presente de subjuntivo.", "Main verb in the present: «pido que» + present subjunctive.", "Verbo principal no presente: «pido que» + presente do subjuntivo."), h: t("ser → que ellos …", "ser → que ellos …", "ser → que ellos …") },
          { tipo: "dialogo", l: [["Celia", "Dice que puede acompañarnos una hora."], ["Rafa", "Pues le ___: una hora está bien."]], o: [m("tenemos en cuenta"), m("quedamos a la espera"), m("tomamos la palabra")], k: 2, e: t("Tomarle la palabra a alguien: aceptar lo que ofrece.", "Tomarle la palabra a alguien: to take someone up on it.", "Tomarle la palabra a alguien: aceitar o que oferece.") },
          { tipo: "ordena", p: t("Celia acepta otra fecha.", "We are willing to change the day.", "Estamos dispostos a mudar o dia."), k: ["Estamos dispuestos a cambiar el día.", "Estamos dispuestos a cambiar de día."], x: ["de", "cambiemos"], e: t("«Dispuesto a» + verbo entero.", "«Dispuesto a» + whole verb.", "«Dispuesto a» + verbo inteiro.") },
          { tipo: "elige", p: "Nos alegró que usted nos ___ tan pronto.", o: [m("contestara"), m("conteste"), m("contestaría")], k: 0, e: t("Ya pasó: «me alegró que» + «-ra».", "It already happened: «me alegró que» + «-ra».", "Já passou: «me alegró que» + «-ra».") },
          { tipo: "completa", p: "Nos gustaría que usted ___ un capítulo en voz alta. (leer)", k: ["leyera", "leyese"], e: t("«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra»."), h: t("leyeron → …", "leyeron → …", "leyeron → …") },
          { tipo: "ordena", p: t("Rafa cierra la carta.", "I look forward to your reply.", "Fico no aguardo da sua resposta."), k: ["Quedo a la espera de su respuesta."], x: ["espero", "por"], e: t("Fórmula formal: «quedo a la espera de».", "Formal phrase: «quedo a la espera de».", "Fórmula formal: «quedo a la espera de».") },
          { tipo: "elige", p: "La carta es formal. Antes de la firma va «___».", o: [m("Chao, un abrazo"), m("Atentamente"), m("Nos vemos")], k: 1, e: t("Despedida formal: «Atentamente».", "Formal closing: «Atentamente».", "Despedida formal: «Atentamente».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo con cortesía. Empieza con las palabras entre paréntesis.", "Say it politely. Start with the words in brackets.", "Diga com cortesia. Comece com as palavras entre parênteses."),
        items: [
          { p: "Venga el martes. (le pediría)", k: ["Le pediría que viniera el martes.", "Le pediría que viniese el martes.", "Le pediría que usted viniera el martes.", "Le pediría que usted viniese el martes."], e: t("«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra»."), h: m("Le pediría que…") },
          { p: "Conteste pronto. (le pido)", k: ["Le pido que conteste pronto.", "Le pido que me conteste pronto.", "Le pido que usted conteste pronto.", "Le pido que usted me conteste pronto."], e: t("Principal en presente: «pido que» + presente de subjuntivo.", "Main verb in the present: «pido que» + present subjunctive.", "Verbo principal no presente: «pido que» + presente do subjuntivo."), h: m("Le pido que…") },
          { p: "Traiga su libro. (me gustaría)", k: ["Me gustaría que trajera su libro.", "Me gustaría que trajese su libro.", "Me gustaría que usted trajera su libro.", "Me gustaría que usted trajese su libro."], e: t("«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra»."), h: m("Me gustaría que…") },
          { p: "Tenga en cuenta la hora. (le agradecería)", k: ["Le agradecería que tuviera en cuenta la hora.", "Le agradecería que tuviese en cuenta la hora.", "Le agradecería que usted tuviera en cuenta la hora.", "Le agradecería que usted tuviese en cuenta la hora."], e: t("«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra»."), h: m("Le agradecería que…") },
          { p: "No tome fotos. (le pido)", k: ["Le pido que no tome fotos.", "Le pido que usted no tome fotos."], e: t("Principal en presente: «pido que» + presente de subjuntivo.", "Main verb in the present: «pido que» + present subjunctive.", "Verbo principal no presente: «pido que» + presente do subjuntivo."), h: m("Le pido que…") },
          { p: "Díganos la verdad. (nos gustaría)", k: ["Nos gustaría que nos dijera la verdad.", "Nos gustaría que nos dijese la verdad.", "Nos gustaría que usted nos dijera la verdad.", "Nos gustaría que usted nos dijese la verdad."], e: t("«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra»."), h: m("Nos gustaría que…") },
          { p: "Usted nos escribió. Eso nos alegró. (nos alegró que)", k: ["Nos alegró que nos escribiera.", "Nos alegró que usted nos escribiera.", "Nos alegró que nos escribiese.", "Nos alegró que nos haya escrito.", "Nos alegró que nos hubiera escrito.", "Nos alegró que nos hubiese escrito.", "Nos alegró que usted nos escribiese.", "Nos alegró que usted nos haya escrito.", "Nos alegró que usted nos hubiera escrito.", "Nos alegró que usted nos hubiese escrito."], e: t("Ya pasó: «me alegró que» + «-ra».", "It already happened: «me alegró que» + «-ra».", "Já passou: «me alegró que» + «-ra»."), h: m("Nos alegró que…") },
          { p: "Vuelva el año que viene. (quisiéramos)", k: ["Quisiéramos que volviera el año que viene.", "Quisiéramos que volviese el año que viene.", "Quisiéramos que usted volviera el año que viene.", "Quisiéramos que usted volviese el año que viene."], e: t("«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra».", "«Pediría», «gustaría», «quisiera» + «-ra»."), h: m("Quisiéramos que…") }
        ]
      }
    ],
    reto: {
      consigna: t("Quieres invitar a alguien que admiras a tu trabajo, tu colegio o tu barrio. Escríbele una carta formal: quién eres, qué le pides y qué gana al venir. Pero en su página dice: «No acepto invitaciones este año». Tenlo en cuenta en tu carta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You want to invite someone you admire to your workplace, your school or your neighbourhood. Write them a formal letter: who you are, what you ask and what they gain by coming. But their website says: «No acepto invitaciones este año». Take that into account in your letter. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você quer convidar alguém que admira para o seu trabalho, a sua escola ou o seu bairro. Escreva uma carta formal: quem você é, o que pede e o que a pessoa ganha ao ir. Mas no site dela diz: «No acepto invitaciones este año». Leve isso em conta na carta. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Estimado/a…: Me dirijo a usted para…", "Sé que este año…; aun así, …", "Le pediría que…", "Quedo a la espera de…"],
      lista: [
        t("Un saludo y una despedida formales.", "A formal greeting and closing.", "Uma saudação e uma despedida formais."),
        t("Dos peticiones con «que».", "Two requests with «que».", "Dois pedidos com «que»."),
        t("Una razón que le sirve a quien lee.", "A reason that helps the reader.", "Uma razão que serve a quem lê."),
        t("Una respuesta a su «no».", "An answer to their «no».", "Uma resposta ao «não» da pessoa.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
