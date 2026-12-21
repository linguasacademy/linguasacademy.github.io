/* Práctica autónoma · C2 · Frases hechas y refranes (adultos · G44 expresiones idiomáticas y refranes) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: crucigrama, completa, arma la frase, escucha y escribe, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { diccionario: U("1451226428352-cf66bf8a0317") };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["c2-frases-hechas"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Al terminar, podrás usar frases hechas y refranes en su registro: entenderlas, conjugarlas y saber cuándo no usarlas.", "By the end, you'll be able to use idioms and sayings in the right register: understand them, conjugate them and know when not to use them.", "Ao terminar, você conseguirá usar expressões e ditados no registro certo: entendê-los, conjugá-los e saber quando não usá-los."),
    repaso: [
      t("meter la pata = equivocarse · ser pan comido = ser muy fácil", "meter la pata = to put your foot in it · ser pan comido = to be a piece of cake", "meter la pata = pisar na bola · ser pan comido = ser moleza"),
      t("ponerse las pilas = esforzarse · tirar la toalla = rendirse", "ponerse las pilas = to get your act together · tirar la toalla = to throw in the towel", "ponerse las pilas = se esforçar · tirar la toalla = jogar a toalha"),
      t("En Colombia: estar en la olla (en problemas), dar papaya (descuidarse), a precio de huevo (muy barato)", "In Colombia: estar en la olla (in trouble), dar papaya (to be careless), a precio de huevo (dirt cheap)", "Na Colômbia: estar en la olla (em apuros), dar papaya (dar bobeira), a precio de huevo (baratíssimo)"),
      t("En la frase hecha solo cambia el verbo: metí la pata, nos pusimos las pilas. El refrán no cambia.", "In an idiom only the verb changes: metí la pata, nos pusimos las pilas. A saying never changes.", "Na expressão só o verbo muda: metí la pata, nos pusimos las pilas. O ditado não muda."),
      t("Registro: «estamos en la olla» con amigos; «tenemos un problema serio» en un correo formal.", "Register: «estamos en la olla» with friends; «tenemos un problema serio» in a formal email.", "Registro: «estamos en la olla» com amigos; «tenemos un problema serio» num e-mail formal.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con la palabra que falta en cada frase hecha.", "Complete the crossword with the missing word in each idiom.", "Complete as palavras cruzadas com a palavra que falta em cada expressão."),
        items: [
          { k: "pata", c: t("Meter la ___: equivocarse.", "Meter la ___: to put your foot in it.", "Meter la ___: pisar na bola.") },
          { k: "pilas", c: t("Ponerse las ___: esforzarse.", "Ponerse las ___: to make an effort.", "Ponerse las ___: esforçar-se.") },
          { k: "toalla", c: t("Tirar la ___: rendirse.", "Tirar la ___: to give up.", "Tirar la ___: desistir.") },
          { k: "papaya", c: t("Dar ___: descuidarse (Colombia).", "Dar ___: to be careless (Colombia).", "Dar ___: dar bobeira (Colômbia).") },
          { k: "olla", c: t("Estar en la ___: estar en problemas (Colombia).", "Estar en la ___: to be in trouble (Colombia).", "Estar en la ___: estar em apuros (Colômbia).") },
          { k: "comido", c: t("Ser pan ___: ser muy fácil.", "Ser pan ___: to be very easy.", "Ser pan ___: ser moleza.") },
          { k: "huevo", c: t("A precio de ___: muy barato (Colombia).", "A precio de ___: very cheap (Colombia).", "A precio de ___: baratíssimo (Colômbia).") },
          { k: "trecho", c: t("Del dicho al hecho hay mucho ___.", "Del dicho al hecho hay mucho ___ (easier said than done).", "Del dicho al hecho hay mucho ___ (falar é fácil).") },
          { k: "moscas", c: t("En boca cerrada no entran ___.", "En boca cerrada no entran ___ (better to keep quiet).", "En boca cerrada no entran ___ (em boca fechada não entra mosquito).") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Completa y arma.", "Complete and build.", "Complete e monte."),
        items: [
          { tipo: "completa", p: "Ayer yo ___ (meter) la pata con el cliente.", k: ["metí"], e: t("Pasado terminado: metí.", "Finished past: metí.", "Passado terminado: metí.") },
          { tipo: "ordena", p: t("Anima a tu equipo.", "We have to get our act together.", "Temos que nos esforçar."), k: "Tenemos que ponernos las pilas.", x: ["pila", "poner"], e: t("«Las pilas», en plural.", "«Las pilas», plural.", "«Las pilas», no plural.") },
          { tipo: "dialogo", l: [["A", "¿Cómo te fue en el examen?"], ["B", "Fue pan ___."]], o: [m("comido"), m("caliente"), m("duro")], k: 0, e: t("«Pan comido» = muy fácil.", "«Pan comido» = very easy.", "«Pan comido» = moleza.") },
          { tipo: "completa", p: "La semana pasada nos ___ (poner) las pilas.", k: ["pusimos"], e: t("«Poner» es irregular: pusimos.", "«Poner» is irregular: pusimos.", "«Poner» é irregular: pusimos.") },
          { tipo: "ordena", p: t("Di que no te vas a rendir.", "I'm not going to throw in the towel.", "Não vou jogar a toalha."), k: "No voy a tirar la toalla.", x: ["trapo", "tiro"], e: t("«Tirar la toalla» = rendirse.", "«Tirar la toalla» = to give up.", "«Tirar la toalla» = desistir.") },
          { tipo: "dialogo", l: [["A", "Dejé el celular solo en la mesa del café."], ["B", "¡No des ___!"]], o: [m("papaya"), m("mango"), m("olla")], k: 0, e: t("«Dar papaya» = descuidarse (Colombia).", "«Dar papaya» = to be careless (Colombia).", "«Dar papaya» = dar bobeira (Colômbia).") },
          { tipo: "completa", p: "Ojalá no ___ (meter, yo) la pata en la entrevista.", k: ["meta"], e: t("«Ojalá» + subjuntivo: meta.", "«Ojalá» + subjunctive: meta.", "«Ojalá» + subjuntivo: meta.") },
          { tipo: "ordena", p: t("Consuela a un amigo.", "Every cloud has a silver lining.", "Há males que vêm para bem."), k: "No hay mal que por bien no venga.", x: ["viene", "bueno"], e: t("El refrán lleva subjuntivo: venga.", "The saying uses the subjunctive: venga.", "O ditado usa subjuntivo: venga.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, arma y cuida el registro.", "Read, build and mind the register.", "Leia, monte e cuide do registro."),
        items: [
          { tipo: "ordena", pista: "e", k: ["Del dicho al hecho hay mucho trecho.", "Del dicho al hecho hay mucho trecho"], e: t("«Hecho» con h; «trecho» sin h.", "«Hecho» with h; «trecho» without.", "«Hecho» com h; «trecho» sem.") },
          { tipo: "vf", f: F.diccionario, alt: t("Página abierta de un diccionario", "An open dictionary page", "Página aberta de um dicionário"), p: "Es la página de un periódico.", k: 1, e: t("No: es un diccionario, como el Diccionario de colombianismos.", "No: it is a dictionary, like the Diccionario de colombianismos.", "Não: é um dicionário, como o Diccionario de colombianismos.") },
          { tipo: "ordena", pista: "e", k: ["En boca cerrada no entran moscas.", "En boca cerrada no entran moscas"], e: t("«Cerrada» con rr.", "«Cerrada» with rr.", "«Cerrada» com rr.") },
          { tipo: "ordena", pista: "e", k: ["Estamos en la olla.", "Estamos en la olla"], e: t("«Olla» con ll.", "«Olla» with ll.", "«Olla» com ll.") },
          { tipo: "dialogo", l: [["Jefa", "¿Cómo va el proyecto?"], ["Tú", "Me temo que ___."]], o: [m("tenemos un problema serio"), m("estamos en la olla"), m("nos tocó bailar con la más fea")], k: 0, e: t("En un correo formal no va «estar en la olla».", "In a formal email, no «estar en la olla».", "Num e-mail formal não vai «estar en la olla».") },
          { tipo: "ordena", pista: "e", k: ["Eso fue pan comido.", "Eso fue pan comido"], e: t("«Comido», participio de «comer».", "«Comido», participle of «comer».", "«Comido», particípio de «comer».") },
          { tipo: "ordena", pista: "e", k: ["No tires la toalla.", "No tires la toalla"], e: t("«Toalla» con ll.", "«Toalla» with ll.", "«Toalla» com ll.") },
          { tipo: "ordena", pista: "e", k: ["Lo compré a precio de huevo.", "Lo compre a precio de huevo"], e: t("«Huevo» empieza con h.", "«Huevo» starts with h.", "«Huevo» começa com h.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pasa la frase neutra a coloquial, con una frase hecha. Escribe la frase completa.", "Turn the neutral sentence into an informal one with an idiom. Write the whole sentence.", "Passe a frase neutra para o coloquial, com uma expressão. Escreva a frase completa."),
        items: [
          { p: "Cometí un error.", k: ["Metí la pata."], e: t("equivocarse → meter la pata.", "make a mistake → meter la pata.", "errar → meter la pata."), h: m("Metí…") },
          { p: "Tienes que esforzarte.", k: ["Tienes que ponerte las pilas.", "Ponte las pilas."], e: t("esforzarse → ponerse las pilas.", "make an effort → ponerse las pilas.", "esforçar-se → ponerse las pilas."), h: m("Tienes que ponerte…") },
          { p: "Fue muy fácil.", k: ["Fue pan comido."], e: t("muy fácil → pan comido.", "very easy → pan comido.", "muito fácil → pan comido."), h: m("Fue pan…") },
          { p: "No te rindas.", k: ["No tires la toalla."], e: t("rendirse → tirar la toalla.", "give up → tirar la toalla.", "desistir → tirar la toalla."), h: m("No tires…") },
          { p: "Estamos en una situación difícil.", k: ["Estamos en la olla."], e: t("en problemas → en la olla (Colombia).", "in trouble → en la olla (Colombia).", "em apuros → en la olla (Colômbia)."), h: m("Estamos en…") },
          { p: "Cuida tus cosas.", k: ["No des papaya."], e: t("descuidarse → dar papaya; aquí, negativo.", "be careless → dar papaya; here, negative.", "dar bobeira → dar papaya; aqui, negativo."), h: m("No des…") },
          { p: "Lo compré muy barato.", k: ["Lo compré a precio de huevo."], e: t("muy barato → a precio de huevo (Colombia).", "very cheap → a precio de huevo (Colombia).", "baratíssimo → a precio de huevo (Colômbia)."), h: m("Lo compré a precio…") },
          { p: "Algo bueno va a salir de esto.", k: ["No hay mal que por bien no venga."], e: t("El refrán completo, sin cambios.", "The whole saying, unchanged.", "O ditado completo, sem mudanças."), h: m("No hay mal…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuéntale a un amigo, por mensaje, una semana en la que todo salió mal… y al final salió bien. Usa al menos cuatro frases hechas y un refrán, y termina con una frase formal para tu jefe. Imprevisto: mandaste el mensaje por error al chat del trabajo. Agrega una disculpa formal y breve para tu jefe. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, grábalo al entregar.", "Tell a friend, by message, about a week when everything went wrong… and in the end turned out well. Use at least four idioms and one saying, and end with a formal sentence for your boss. Unexpected turn: you sent the message to the work chat by mistake. Add a short, formal apology for your boss. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, record it when you hand it in.", "Conte a um amigo, por mensagem, uma semana em que tudo deu errado… e no fim deu certo. Use pelo menos quatro expressões e um ditado, e termine com uma frase formal para o seu chefe. Imprevisto: você mandou a mensagem por engano no grupo do trabalho. Acrescente um pedido de desculpas formal e breve para o seu chefe. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, grave ao entregar."),
      ruta: ["¡Hola! No sabes la semana que tuve…", "El lunes metí la pata…", "Estaba en la olla, pero me puse las pilas…", "Al final fue pan comido…", "Como dicen, no hay mal que por bien no venga.", "Para mi jefe: «Tuvimos un problema serio, pero ya está resuelto.»", "Le ofrezco disculpas: el mensaje anterior era personal…"],
      lista: [
        t("Cuatro frases hechas con el verbo bien conjugado.", "Four idioms with the verb correctly conjugated.", "Quatro expressões com o verbo bem conjugado."),
        t("Un refrán completo, sin cambios.", "One whole saying, unchanged.", "Um ditado completo, sem mudanças."),
        t("Un orden claro: el problema, lo que hiciste y el final.", "A clear order: the problem, what you did and the ending.", "Uma ordem clara: o problema, o que você fez e o final."),
        t("Una frase final en registro formal, sin frases hechas.", "A final sentence in formal register, with no idioms.", "Uma frase final em registro formal, sem expressões."),
        t("La disculpa formal por el mensaje enviado por error.", "The formal apology for the message sent by mistake.", "O pedido de desculpas formal pela mensagem enviada por engano.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
