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
          { tipo: "ordena", pista: "e", k: ["Del dicho al hecho hay mucho trecho.", "Del dicho al hecho hay mucho trecho"], e: t("Prometer es fácil; cumplir, no.", "Promising is easy; delivering isn't.", "Prometer é fácil; cumprir, não.") },
          { tipo: "vf", f: F.diccionario, alt: t("Página abierta de un diccionario", "An open dictionary page", "Página aberta de um dicionário"), p: "Es la página de un periódico.", k: 1, e: t("No: es un diccionario, como el Diccionario de colombianismos.", "No: it is a dictionary, like the Diccionario de colombianismos.", "Não: é um dicionário, como o Diccionario de colombianismos.") },
          { tipo: "ordena", pista: "e", k: ["En boca cerrada no entran moscas.", "En boca cerrada no entran moscas"], e: t("A veces es mejor callar.", "Sometimes it's better to keep quiet.", "Às vezes é melhor calar.") },
          { tipo: "ordena", pista: "e", k: ["Estamos en la olla.", "Estamos en la olla"], e: t("Tenemos un problema serio, dicho entre amigos.", "We have a serious problem, said among friends.", "Temos um problema sério, dito entre amigos.") },
          { tipo: "dialogo", l: [["Jefa", "¿Cómo va el proyecto?"], ["Tú", "Me temo que ___."]], o: [m("tenemos un problema serio"), m("estamos en la olla"), m("nos tocó bailar con la más fea")], k: 0, e: t("Con la jefa, en registro formal, no va «estar en la olla».", "With your boss, in formal register, no «estar en la olla».", "Com a chefe, em registro formal, não vai «estar en la olla».") },
          { tipo: "ordena", pista: "e", k: ["Eso fue pan comido.", "Eso fue pan comido"], e: t("No tuve que esforzarme.", "I didn't have to try hard.", "Não precisei me esforçar.") },
          { tipo: "ordena", pista: "e", k: ["No tires la toalla.", "No tires la toalla"], e: t("Anima a alguien a no rendirse.", "Encourage someone not to give up.", "Anime alguém a não desistir.") },
          { tipo: "ordena", pista: "e", k: ["Lo compré a precio de huevo."], e: t("Me costó muy poco.", "It cost me very little.", "Custou muito pouco.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Le escribes a tu jefe: cambia la frase hecha por una versión neutra. Escribe la frase completa.", "You are writing to your boss: replace the idiom with a neutral version. Write the whole sentence.", "Você escreve ao seu chefe: troque a expressão por uma versão neutra. Escreva a frase completa."),
        items: [
          { p: "Metí la pata.", k: ["Cometí un error.", "Cometí una equivocación.", "Me equivoqué."], e: t("meter la pata → cometer un error", "meter la pata → cometer un error", "meter la pata → cometer un error"), h: t("Cometí un…", "Cometí un…", "Cometí un…") },
          { p: "Tenemos que ponernos las pilas.", k: ["Tenemos que esforzarnos.", "Tenemos que esforzarnos más."], e: t("ponerse las pilas → esforzarse", "ponerse las pilas → esforzarse", "ponerse las pilas → esforzarse"), h: t("Tenemos que esfor…", "Tenemos que esfor…", "Tenemos que esfor…") },
          { p: "El trámite fue pan comido.", k: ["El trámite fue muy fácil.", "El trámite fue muy sencillo.", "El trámite fue fácil.", "El trámite fue sencillo."], e: t("pan comido → muy fácil", "pan comido → muy fácil", "pan comido → muy fácil"), h: t("El trámite fue muy…", "El trámite fue muy…", "El trámite fue muy…") },
          { p: "No vamos a tirar la toalla.", k: ["No vamos a rendirnos.", "No nos vamos a rendir.", "No nos rendiremos.", "No vamos a darnos por vencidos.", "No nos vamos a dar por vencidos."], e: t("tirar la toalla → rendirse", "tirar la toalla → rendirse", "tirar la toalla → rendirse"), h: t("No vamos a rend…", "No vamos a rend…", "No vamos a rend…") },
          { p: "Estamos en la olla.", k: ["Estamos en una situación difícil.", "Estamos en una situación complicada.", "Estamos en una situación delicada.", "Estamos en una situación grave."], e: t("estar en la olla → una situación difícil", "estar en la olla → una situación difícil", "estar en la olla → una situación difícil"), h: t("Estamos en una situación…", "Estamos en una situación…", "Estamos en una situación…") },
          { p: "No demos papaya con las claves.", k: ["No descuidemos las claves.", "No nos descuidemos con las claves."], e: t("dar papaya → descuidar", "dar papaya → descuidar", "dar papaya → descuidar"), h: t("No descuid…", "No descuid…", "No descuid…") },
          { p: "Lo compramos a precio de huevo.", k: ["Lo compramos muy barato.", "Lo compramos a un precio muy bajo."], e: t("a precio de huevo → muy barato", "a precio de huevo → muy barato", "a precio de huevo → muy barato"), h: t("Lo compramos muy…", "Lo compramos muy…", "Lo compramos muy…") },
          { p: "Nos tocó bailar con la más fea.", k: ["Nos tocó la parte más difícil.", "Nos tocó la parte más complicada.", "Nos tocó la parte más dura."], e: t("bailar con la más fea → la parte más difícil", "bailar con la más fea → la parte más difícil", "bailar con la más fea → la parte más difícil"), h: t("Nos tocó la parte más…", "Nos tocó la parte más…", "Nos tocó la parte más…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuéntale a un amigo, por mensaje, una semana en la que todo salió mal… y al final salió bien. Usa al menos cuatro frases hechas y un refrán, y termina con una frase formal para tu jefe. Imprevisto: mandaste el mensaje por error al chat del trabajo. Agrega una disculpa formal y breve para tu jefe. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tell a friend, by message, about a week when everything went wrong… and in the end turned out well. Use at least four idioms and one saying, and end with a formal sentence for your boss. Unexpected turn: you sent the message to the work chat by mistake. Add a short, formal apology for your boss. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte a um amigo, por mensagem, uma semana em que tudo deu errado… e no fim deu certo. Use pelo menos quatro expressões e um ditado, e termine com uma frase formal para o seu chefe. Imprevisto: você mandou a mensagem por engano no grupo do trabalho. Acrescente um pedido de desculpas formal e breve para o seu chefe. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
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
