/* Práctica autónoma · C2 · Frases hechas y refranes (adultos · G44 expresiones idiomáticas y refranes) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: crucigrama, completa, arma la frase, escucha y escribe, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["c2-frases-hechas"] = {
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Usar frases hechas y refranes en su registro: entenderlas, conjugarlas y saber cuándo no usarlas", "Use idioms and sayings in the right register: understand them, conjugate them and know when not to use them", "Usar expressões e ditados no registro certo: entendê-los, conjugá-los e saber quando não usá-los"),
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
        tipo: "completa",
        consigna: t("Completa con la forma correcta del verbo. Solo cambia el verbo.", "Complete with the right form of the verb. Only the verb changes.", "Complete com a forma correta do verbo. Só o verbo muda."),
        items: [
          { p: "Ayer yo ___ (meter) la pata con el cliente.", k: ["metí"], e: t("Pasado terminado: metí.", "Finished past: metí.", "Passado terminado: metí.") },
          { p: "La semana pasada nos ___ (poner) las pilas.", k: ["pusimos"], e: t("«Poner» es irregular: pusimos.", "«Poner» is irregular: pusimos.", "«Poner» é irregular: pusimos.") },
          { p: "Ella nunca ___ (tirar) la toalla: siempre sigue.", k: ["tira"], e: t("Costumbre: presente, tira.", "Habit: present, tira.", "Costume: presente, tira.") },
          { p: "El examen de ayer ___ (ser) pan comido.", k: ["fue"], e: t("Un hecho terminado: fue.", "A finished event: fue.", "Um fato terminado: fue.") },
          { p: "De niño, siempre ___ (dar) papaya con mis juguetes.", k: ["daba"], e: t("Costumbre del pasado: imperfecto, daba.", "Past habit: imperfect, daba.", "Costume do passado: imperfeito, daba.") },
          { p: "No hay mal que por bien no ___ (venir).", k: ["venga"], e: t("El refrán no cambia: venga.", "The saying never changes: venga.", "O ditado não muda: venga.") },
          { p: "Ojalá no ___ (meter, yo) la pata en la entrevista.", k: ["meta"], e: t("«Ojalá» + subjuntivo: meta.", "«Ojalá» + subjunctive: meta.", "«Ojalá» + subjuntivo: meta.") },
          { p: "Si te ___ (poner) las pilas, terminas hoy.", k: ["pones"], e: t("«Si» + presente: te pones.", "«Si» + present: te pones.", "«Si» + presente: te pones.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Arma la frase con las fichas. Sobran palabras.", "Build the sentence with the tiles. Some words are extra.", "Monte a frase com as peças. Sobram palavras."),
        items: [
          { p: t("Di que ayer te equivocaste con el cliente.", "Yesterday I put my foot in it with the client.", "Ontem pisei na bola com o cliente."), k: "Ayer metí la pata con el cliente.", x: ["las", "mano"], e: t("«La pata», en singular.", "«La pata», singular.", "«La pata», no singular.") },
          { p: t("Anima a tu equipo.", "We have to get our act together.", "Temos que nos esforçar."), k: "Tenemos que ponernos las pilas.", x: ["pila", "poner"], e: t("«Las pilas», en plural.", "«Las pilas», plural.", "«Las pilas», no plural.") },
          { p: t("Di que el examen fue fácil.", "The exam was a piece of cake.", "A prova foi moleza."), k: "El examen fue pan comido.", x: ["duro", "era"], e: t("«Pan comido» = muy fácil.", "«Pan comido» = very easy.", "«Pan comido» = moleza.") },
          { p: t("Di que no te vas a rendir.", "I'm not going to throw in the towel.", "Não vou jogar a toalha."), k: "No voy a tirar la toalla.", x: ["trapo", "tiro"], e: t("«Tirar la toalla» = rendirse.", "«Tirar la toalla» = to give up.", "«Tirar la toalla» = desistir.") },
          { p: t("Aconseja cuidar el celular.", "Don't be careless with your phone.", "Não dê bobeira com o celular."), k: "No des papaya con el celular.", x: ["mango", "das"], e: t("Imperativo negativo: no des.", "Negative imperative: no des.", "Imperativo negativo: no des.") },
          { p: t("Consuela a un amigo.", "Every cloud has a silver lining.", "Há males que vêm para bem."), k: "No hay mal que por bien no venga.", x: ["viene", "bueno"], e: t("El refrán lleva subjuntivo: venga.", "The saying uses the subjunctive: venga.", "O ditado usa subjuntivo: venga.") },
          { p: t("Di lo mismo en un correo formal.", "We have a serious problem.", "Temos um problema sério."), k: "Tenemos un problema serio.", x: ["olla", "estamos"], e: t("En lo formal, sin frase hecha.", "Formal: no idiom.", "No formal, sem expressão.") },
          { p: t("Celebra que llegó, aunque tarde.", "Better late than never.", "Antes tarde do que nunca."), k: "Más vale tarde que nunca.", x: ["jamás", "temprano"], e: t("Refrán fijo: «que nunca».", "Fixed saying: «que nunca».", "Ditado fixo: «que nunca».") }
        ]
      },
      {
        tipo: "escucha",
        consigna: t("Escucha y escribe lo que oyes.", "Listen and write what you hear.", "Ouça e escreva o que ouvir."),
        items: [
          { k: ["Del dicho al hecho hay mucho trecho.", "Del dicho al hecho hay mucho trecho"], modo: "escribe", e: t("«Hecho» con h; «trecho» sin h.", "«Hecho» with h; «trecho» without.", "«Hecho» com h; «trecho» sem.") },
          { k: ["En boca cerrada no entran moscas.", "En boca cerrada no entran moscas"], modo: "escribe", e: t("«Cerrada» con rr.", "«Cerrada» with rr.", "«Cerrada» com rr.") },
          { k: ["Al que madruga, Dios lo ayuda.", "Al que madruga Dios lo ayuda"], modo: "escribe", e: t("«Madrugar» = levantarse temprano.", "«Madrugar» = get up early.", "«Madrugar» = acordar cedo.") },
          { k: ["Camarón que se duerme se lo lleva la corriente.", "Camaron que se duerme se lo lleva la corriente"], modo: "escribe", e: t("«Camarón» lleva tilde.", "«Camarón» has an accent.", "«Camarón» tem acento.") },
          { k: ["Estamos en la olla.", "Estamos en la olla"], modo: "escribe", e: t("«Olla» con ll.", "«Olla» with ll.", "«Olla» com ll.") },
          { k: ["Eso fue pan comido.", "Eso fue pan comido"], modo: "escribe", e: t("«Comido», participio de «comer».", "«Comido», participle of «comer».", "«Comido», particípio de «comer».") },
          { k: ["No tires la toalla.", "No tires la toalla"], modo: "escribe", e: t("«Toalla» con ll.", "«Toalla» with ll.", "«Toalla» com ll.") },
          { k: ["Lo compré a precio de huevo.", "Lo compre a precio de huevo"], modo: "escribe", e: t("«Huevo» empieza con h.", "«Huevo» starts with h.", "«Huevo» começa com h.") }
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
      consigna: t("Cuéntale a un amigo, por mensaje, una semana en la que todo salió mal… y al final salió bien. Usa al menos cuatro frases hechas y un refrán, y termina con una frase formal para tu jefe.", "Tell a friend, by message, about a week when everything went wrong… and in the end turned out well. Use at least four idioms and one saying, and end with a formal sentence for your boss.", "Conte a um amigo, por mensagem, uma semana em que tudo deu errado… e no fim deu certo. Use pelo menos quatro expressões e um ditado, e termine com uma frase formal para o seu chefe."),
      ruta: ["¡Hola! No sabes la semana que tuve…", "El lunes metí la pata…", "Estaba en la olla, pero me puse las pilas…", "Al final fue pan comido…", "Como dicen, no hay mal que por bien no venga.", "Para mi jefe: «Tuvimos un problema serio, pero ya está resuelto.»"],
      lista: [
        t("Cuatro frases hechas con el verbo bien conjugado.", "Four idioms with the verb correctly conjugated.", "Quatro expressões com o verbo bem conjugado."),
        t("Un refrán completo, sin cambios.", "One whole saying, unchanged.", "Um ditado completo, sem mudanças."),
        t("Un orden claro: el problema, lo que hiciste y el final.", "A clear order: the problem, what you did and the ending.", "Uma ordem clara: o problema, o que você fez e o final."),
        t("Una frase final en registro formal, sin frases hechas.", "A final sentence in formal register, with no idioms.", "Uma frase final em registro formal, sem expressões.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
