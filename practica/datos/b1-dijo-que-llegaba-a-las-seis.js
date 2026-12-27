/* Práctica autónoma · B1 · Dijo que llegaba a las seis (G26 estilo indirecto) · contexto nuevo: los recados de una clínica veterinaria · estilo libro (dic. 2026)
   Clasifica, empareja, completa, transforma (pasar el recado) y reto. Sin audio hasta tener voces. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  /* Acepta el recado con y sin «me», y cada final posible */
  var v = function (verbo, finales) { var r = []; finales.forEach(function (f) { r.push(verbo + " " + f); }); finales.forEach(function (f) { r.push("Me " + verbo.toLowerCase() + " " + f); }); return r; };

  (window.PRACTICA = window.PRACTICA || {})["b1-dijo-que-llegaba-a-las-seis"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "animales",
    objetivo: t("Al terminar, podrás pasar un recado completo: qué dijo, qué pidió y qué preguntó otra persona.", "By the end, you'll be able to pass on a complete message: what somebody said, asked for and asked.", "Ao terminar, você conseguirá passar um recado completo: o que outra pessoa disse, pediu e perguntou."),
    repaso: [
      m("«Salgo ya». → Dijo que salía ya."),
      m("«Ya comió». → Dijo que ya había comido."),
      m("«Tráigalo mañana». → Pidió que lo trajera al día siguiente."),
      m("«¿Está abierto?». → Preguntó si estaba abierto."),
      m("«¿Cuánto vale?». → Preguntó cuánto valía.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("Contestas el teléfono en una veterinaria. ¿Qué hace cada persona?", "You answer the phone at a vet's. What does each person do?", "Você atende o telefone numa clínica veterinária. O que cada pessoa faz?"),
        grupos: [t("Cuenta algo → dijo", "Tells something → dijo", "Conta algo → dijo"), t("Quiere una acción → pidió", "Wants an action → pidió", "Quer uma ação → pidió"), t("Quiere una respuesta → preguntó", "Wants an answer → preguntó", "Quer uma resposta → preguntó")],
        items: [
          { p: "«Mi gata está mucho mejor».", k: 0, e: t("Informa: «Dijo que su gata…».", "Gives information: «Dijo que su gata…».", "Informa: «Dijo que su gata…».") },
          { p: "«Llámeme antes del mediodía».", k: 1, e: t("Una orden amable: «Pidió que…».", "A polite command: «Pidió que…».", "Uma ordem gentil: «Pidió que…».") },
          { p: "«¿Atienden los domingos?».", k: 2, e: t("Pregunta de sí o no: «Preguntó si…».", "Yes/no question: «Preguntó si…».", "Pergunta de sim ou não: «Preguntó si…».") },
          { p: "«No me despierten al perro».", k: 1, e: t("También se pide que algo no pase.", "You can also ask for something not to happen.", "Também se pede que algo não aconteça.") },
          { p: "«El loro se comió un botón».", k: 0, e: t("Cuenta un hecho: «Dijo que…».", "Tells an event: «Dijo que…».", "Conta um fato: «Dijo que…».") },
          { p: "«¿Dónde queda la clínica?».", k: 2, e: t("Pregunta con «dónde»: «Preguntó dónde…».", "Question with «dónde»: «Preguntó dónde…».", "Pergunta com «dónde»: «Preguntó dónde…».") },
          { p: "«Voy a llegar un poco tarde».", k: 0, e: t("Avisa de algo: «Dijo que…».", "Gives notice: «Dijo que…».", "Avisa algo: «Dijo que…».") },
          { p: "«Mándenme la factura, por favor».", k: 1, e: t("Quiere que hagas algo: «Pidió que…».", "Wants you to do something: «Pidió que…».", "Quer que você faça algo: «Pidió que…».") },
          { p: "«¿Cuánto cuesta la vacuna?».", k: 2, e: t("Quiere un dato: «Preguntó cuánto…».", "Wants a piece of information: «Preguntó cuánto…».", "Quer um dado: «Preguntó cuánto…».") },
          { p: "«Nunca había visto un conejo tan grande».", k: 0, e: t("Comenta algo: «Dijo que nunca…».", "Makes a comment: «Dijo que nunca…».", "Comenta algo: «Dijo que nunca…».") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une las palabras exactas con el recado.", "Match the exact words with the message.", "Ligue as palavras exatas ao recado."),
        pares: [
          ["«Tiene fiebre».", m("Dijo que tenía fiebre.")],
          ["«Tuvo fiebre anoche».", m("Dijo que había tenido fiebre.")],
          ["«¿Tiene fiebre?».", m("Preguntó si tenía fiebre.")],
          ["«Pónganle la vacuna».", m("Pidió que le pusiéramos la vacuna.")],
          ["«Ya le pusieron la vacuna».", m("Dijo que ya le habían puesto la vacuna.")],
          ["«¿Quién le puso la vacuna?».", m("Preguntó quién le había puesto la vacuna.")],
          ["«No le den leche».", m("Pidió que no le diéramos leche.")],
          ["«No le doy leche».", m("Dijo que no le daba leche.")]
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe los recados para la doctora.", "Write the messages for the doctor.", "Escreva os recados para a doutora."),
        items: [
          { p: "«El gato no quiere salir de la caja». Dijo que el gato no ___ salir.", k: ["quería", "quiere"], e: t("quiere → quería", "quiere → quería", "quiere → quería"), h: t("Cuenta en pasado lo que dijo en presente.", "Tell in the past what was said in the present.", "Conte no passado o que foi dito no presente.") },
          { p: "«Perdí la receta». Dijo que ___ la receta.", k: ["había perdido", "perdió"], e: t("La perdió antes de llamar: «había perdido».", "It was lost before the call: «había perdido».", "Perdeu antes de ligar: «había perdido»."), h: t("Dos palabras: pasó antes de la llamada.", "Two words: it happened before the call.", "Duas palavras: aconteceu antes da ligação.") },
          { p: "«Vengan a mi casa». Pidió que ___ a su casa.", k: ["fuéramos", "fuésemos"], e: t("Cambia el lugar: venir → ir. «Fuéramos».", "The place changes: venir → ir. «Fuéramos».", "O lugar muda: venir → ir. «Fuéramos»."), h: t("Tú no estás en su casa: usa «ir», para nosotros.", "You are not at that person's home: use «ir», for «nosotros».", "Você não está na casa da pessoa: use «ir», para «nosotros».") },
          { p: "«¿Puedo entrar con mi perro?». Preguntó ___ podía entrar con su perro.", k: ["si"], e: t("Pregunta de sí o no: «si», sin tilde.", "Yes/no question: «si», with no accent.", "Pergunta de sim ou não: «si», sem acento."), h: t("No hay «cuándo» ni «dónde»: es una pregunta cerrada.", "There is no «cuándo» or «dónde»: it is a closed question.", "Não há «cuándo» nem «dónde»: é uma pergunta fechada.") },
          { p: "«Mañana lo recojo». Dijo que lo recogía al día ___.", k: ["siguiente"], e: t("mañana → al día siguiente", "mañana → al día siguiente", "mañana → al día siguiente"), h: t("«Mañana», contado otro día.", "«Mañana», told on another day.", "«Mañana», contado em outro dia.") },
          { p: "«¿Cuándo le toca la vacuna?». Preguntó ___ le tocaba la vacuna.", k: ["cuándo"], e: t("La palabra de la pregunta se queda, con tilde.", "The question word stays, with its accent.", "A palavra da pergunta fica, com acento."), h: t("Pregunta por una fecha.", "It asks for a date.", "Pergunta por uma data.") },
          { p: "«Llevaré los papeles». Dijo que ___ los papeles.", k: ["llevaría", "iba a llevar"], e: t("llevaré → llevaría", "llevaré → llevaría", "llevaré → llevaría"), h: t("El futuro pasa a -ía.", "The future becomes -ía.", "O futuro passa a -ía.") },
          { p: "«No le corte las uñas». Me pidió que no le ___ las uñas.", k: ["cortara", "cortase"], e: t("Una petición: que no le «cortara».", "A request: que no le «cortara».", "Um pedido: que no le «cortara»."), h: t("Después de «pidió que», la forma en -ara.", "After «pidió que», the -ara form.", "Depois de «pidió que», a forma em -ara.") },
          { p: "«Llamo de parte del señor Ruiz». Llamó una joven de ___ del señor Ruiz.", k: ["parte"], e: t("De parte de: en nombre de.", "De parte de: on behalf of.", "De parte de: em nome de."), h: t("Expresión: de … de.", "Expression: de … de.", "Expressão: de … de.") },
          { p: "«Nos vemos a las tres, ¿de acuerdo?». «Sí». ___ en vernos a las tres.", k: ["Quedamos"], e: t("Quedar en: ponerse de acuerdo.", "Quedar en: to agree on.", "Quedar en: combinar."), h: t("Nosotros acordamos algo: … en.", "We agreed on something: … en.", "Nós combinamos algo: … en.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pásale el recado a la doctora. Empieza con «Dijo que», «Pidió que» o «Preguntó».", "Pass the message on to the doctor. Start with «Dijo que», «Pidió que» or «Preguntó».", "Passe o recado para a doutora. Comece com «Dijo que», «Pidió que» ou «Preguntó»."),
        items: [
          { p: "«Nerón no come».", k: v("Dijo", ["que Nerón no comía.", "que Nerón no come."]), e: t("come → comía. Si sigue igual, también «come».", "come → comía. If it is still true, «come» works too.", "come → comía. Se continua igual, também «come»."), h: m("Dijo que Nerón no…") },
          { p: "«¿Hay cita hoy?».", k: v("Preguntó", ["si había cita hoy.", "si había cita ese día.", "si hay cita hoy.", "si había cita ese mismo día."]), e: t("Pregunta de sí o no: «si había».", "Yes/no question: «si había».", "Pergunta de sim ou não: «si había»."), h: m("Preguntó si…") },
          { p: "«Guárdenme la jaula».", k: v("Pidió", ["que le guardáramos la jaula.", "que le guardáramos su jaula.", "que le guardásemos la jaula.", "que le guardásemos su jaula."]), e: t("guárdenme → que le guardáramos", "guárdenme → que le guardáramos", "guárdenme → que le guardáramos"), h: m("Pidió que le guard…") },
          { p: "«Ya pagué la consulta».", k: v("Dijo", ["que ya había pagado la consulta.", "que había pagado ya la consulta.", "que ya pagó la consulta."]), e: t("pagué → había pagado", "pagué → había pagado", "pagué → había pagado"), h: m("Dijo que ya había…") },
          { p: "«¿Dónde dejo el gato?».", k: v("Preguntó", ["dónde dejaba el gato.", "dónde dejaba al gato.", "dónde podía dejar el gato.", "dónde podía dejar al gato."]), e: t("dejo → dejaba, y se queda «dónde».", "dejo → dejaba, and «dónde» stays.", "dejo → dejaba, e «dónde» fica."), h: m("Preguntó dónde…") },
          { p: "«No cierren todavía».", k: v("Pidió", ["que no cerráramos todavía.", "que todavía no cerráramos.", "que no cerrásemos todavía.", "que todavía no cerrásemos."]), e: t("no cierren → que no cerráramos", "no cierren → que no cerráramos", "no cierren → que no cerráramos"), h: m("Pidió que no cerr…") },
          { p: "«Vamos a llegar tarde».", k: v("Dijo", ["que iban a llegar tarde.", "que van a llegar tarde.", "que llegarían tarde."]), e: t("vamos → iban: ahora hablas de ellos.", "vamos → iban: now you are talking about them.", "vamos → iban: agora você fala deles."), h: m("Dijo que iban a…") },
          { p: "«Explíqueme la receta».", k: v("Pidió", ["que le explicara la receta.", "que le explicáramos la receta.", "que le explicase la receta.", "que le explicásemos la receta."]), e: t("explíqueme → que le explicara", "explíqueme → que le explicara", "explíqueme → que le explicara"), h: m("Pidió que le expli…") }
        ]
      }
    ],
    reto: {
      consigna: t("Trabajas un día en la veterinaria. Llamaron tres personas: una contó algo, otra pidió algo y otra preguntó algo. Escríbele los recados a la doctora. El imprevisto: dos de las citas quedaron a la misma hora. Dilo y propón qué hacer. Para terminar, dilo en voz alta sin mirar el texto. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You work at the vet's for a day. Three people called: one told you something, one asked for something and one asked a question. Write the messages for the doctor. The surprise: two of the appointments are at the same time. Say so and suggest what to do. To finish, say it out loud without looking at the text. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você trabalha um dia na clínica veterinária. Três pessoas ligaram: uma contou algo, outra pediu algo e outra perguntou algo. Escreva os recados para a doutora. O imprevisto: duas das consultas ficaram no mesmo horário. Diga isso e proponha o que fazer. Para terminar, diga em voz alta sem olhar o texto. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Doctora: llamaron tres personas.", "Llamó… de parte de… y dijo que…", "… pidió que…", "… preguntó si… / cuándo… / cuánto…", "El problema es que…", "Podríamos…"],
      lista: [
        t("Un recado con «dijo que» y el verbo en pasado.", "A message with «dijo que» and a past verb.", "Um recado com «dijo que» e o verbo no passado."),
        t("Un recado con «pidió que» + -ara / -iera.", "A message with «pidió que» + -ara / -iera.", "Um recado com «pidió que» + -ara / -iera."),
        t("Un recado con «preguntó si» o con otra pregunta.", "A message with «preguntó si» or another question word.", "Um recado com «preguntó si» ou com outra pergunta."),
        t("El problema de las citas y tu propuesta.", "The appointment problem and your suggestion.", "O problema das consultas e a sua proposta.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
