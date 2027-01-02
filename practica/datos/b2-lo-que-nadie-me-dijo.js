/* Práctica autónoma · B2 · Lo que nadie me dijo (adultos · S28 hablar en público; ojalá + tiempo) · contexto nuevo: el cuaderno de una residencia de estudiantes · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-lo-que-nadie-me-dijo"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "opiniones",
    objetivo: t("Al terminar, podrás decir lo que te habría gustado saber y dejar un consejo sin regañar.", "By the end, you'll be able to say what you would have liked to know and leave some advice without lecturing.", "Ao terminar, você conseguirá dizer o que teria gostado de saber e deixar um conselho sem dar bronca."),
    repaso: [
      t("Ojalá me lo hubieran dicho.", "I wish they had told me.", "Quem dera tivessem me dito."),
      t("Ojalá me lo digan.", "I hope they tell me.", "Tomara que me digam."),
      t("Me quedé en blanco.", "I went blank.", "Me deu branco."),
      t("No te lo tomes a pecho.", "Don't take it to heart.", "Não leve para o lado pessoal."),
      t("A la larga, sirve.", "In the long run, it helps.", "A longo prazo, ajuda.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "consejo", c: t("Lo que le recomiendas a alguien.", "What you recommend to someone.", "O que você recomenda a alguém.") },
          { k: "ensayar", c: t("Practicar antes de hacerlo de verdad.", "To practise before the real thing.", "Praticar antes de fazer de verdade.") },
          { k: "graduarse", c: t("Terminar los estudios y recibir el título.", "To finish your studies and get the degree.", "Terminar os estudos e receber o diploma.") },
          { k: "moraleja", c: t("La enseñanza de una historia.", "What a story teaches.", "O ensinamento de uma história.") },
          { k: "tropiezo", c: t("Un error en el camino.", "A slip along the way.", "Um erro no caminho.") },
          { k: "advertencia", c: t("Aviso de que algo puede salir mal.", "A notice that something may go wrong.", "Aviso de que algo pode dar errado.") },
          { k: "atribuir", c: t("Decir que algo es obra de alguien.", "To say something is somebody's work.", "Dizer que algo é obra de alguém.") },
          { k: "turno", c: t("Las horas de trabajo de cada grupo.", "Each group's working hours.", "As horas de trabalho de cada grupo.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("En la residencia hay un cuaderno: quien se va escribe algo para quien llega. Une las dos partes.", "The student residence keeps a notebook: whoever leaves writes something for whoever arrives. Match the two halves.", "Na residência há um caderno: quem vai embora escreve algo para quem chega. Una as duas partes."),
        pares: [
          ["La lavadora mancha la ropa blanca.", t("Ojalá me hubieran avisado antes de lavar.", "Ojalá me hubieran avisado antes de lavar.", "Ojalá me hubieran avisado antes de lavar.")],
          ["Mañana dan los cuartos nuevos.", t("Ojalá me toque el de la ventana.", "Ojalá me toque el de la ventana.", "Ojalá me toque el de la ventana.")],
          ["Vivo en el quinto piso.", t("Ojalá hubiera ascensor.", "Ojalá hubiera ascensor.", "Ojalá hubiera ascensor.")],
          ["El primer mes no hablé con nadie.", t("Me habría gustado que alguien me saludara.", "Me habría gustado que alguien me saludara.", "Me habría gustado que alguien me saludara.")],
          ["Pensé que la cocina cerraba a las diez.", t("Nadie me dijo que estaba abierta siempre.", "Nadie me dijo que estaba abierta siempre.", "Nadie me dijo que estaba abierta siempre.")],
          ["Me fui sin despedirme del portero.", t("Ojalá le hubiera dado las gracias.", "Ojalá le hubiera dado las gracias.", "Ojalá le hubiera dado las gracias.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Sigue leyendo el cuaderno: elige, arma y completa.", "Keep reading the notebook: choose, build and complete.", "Continue lendo o caderno: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Perdí la beca por un papel. Ojalá ___ las instrucciones.", o: [m("leyera"), m("habría leído"), m("hubiera leído")], k: 2, e: t("Ya pasó: «ojalá» + «hubiera» + participio.", "It is over: «ojalá» + «hubiera» + participle.", "Já passou: «ojalá» + «hubiera» + particípio.") },
          { tipo: "dialogo", l: [["Lucas", "Mañana presento el proyecto."], ["Inés", "Ojalá te ___ bien."]], o: [m("vaya"), m("fuera"), m("hubiera ido")], k: 0, e: t("Todavía puede pasar: «ojalá» + presente de subjuntivo.", "It can still happen: «ojalá» + present subjunctive.", "Ainda pode acontecer: «ojalá» + presente do subjuntivo.") },
          { tipo: "completa", p: "Me habría gustado que alguien me ___ la biblioteca. (mostrar)", k: ["mostrara", "mostrase", "hubiera mostrado", "hubiese mostrado"], e: t("«Me habría gustado que» + «-ra».", "«Me habría gustado que» + «-ra».", "«Me habría gustado que» + «-ra»."), h: t("mostraron → …", "mostraron → …", "mostraron → …") },
          { tipo: "ordena", p: t("Lucas escribe sobre el ruido.", "Nobody told me the walls were so thin.", "Ninguém me disse que as paredes eram tão finas."), k: ["Nadie me dijo que las paredes eran tan delgadas."], x: ["sean", "sido"], e: t("Es un hecho: «nadie me dijo que» + «era».", "It is a fact: «nadie me dijo que» + «era».", "É um fato: «nadie me dijo que» + «era».") },
          { tipo: "elige", p: "Este cuarto es helado. Ojalá ___ calefacción.", o: [m("haya tenido"), m("tuviera"), m("tenía")], k: 1, e: t("Hoy no es así: «ojalá» + «-ra».", "It is not the case today: «ojalá» + «-ra».", "Hoje não é assim: «ojalá» + «-ra».") },
          { tipo: "dialogo", l: [["Inés", "Dijo que cocino horrible."], ["Lucas", "Era un chiste. No te lo ___."]], o: [m("pases por alto"), m("atribuyas"), m("tomes a pecho")], k: 2, e: t("Tomarse algo a pecho: sentirlo como personal.", "Tomarse algo a pecho: to take it personally.", "Tomarse algo a pecho: levar para o lado pessoal.") },
          { tipo: "ordena", p: t("Inés mira atrás.", "I wish I had asked for help sooner.", "Quem dera eu tivesse pedido ajuda antes."), k: ["Ojalá hubiera pedido ayuda antes.", "Ojalá hubiera pedido antes ayuda."], x: ["pida", "haya"], e: t("Ya pasó: «ojalá» + «hubiera» + participio.", "It is over: «ojalá» + «hubiera» + participle.", "Já passou: «ojalá» + «hubiera» + particípio.") },
          { tipo: "completa", p: "Ojalá que quien lea esto no ___ los mismos errores. (cometer)", k: ["cometa"], e: t("Todavía puede pasar: «ojalá» + presente de subjuntivo.", "It can still happen: «ojalá» + present subjunctive.", "Ainda pode acontecer: «ojalá» + presente do subjuntivo."), h: t("cometer → que …", "cometer → que …", "cometer → que …") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Convierte cada situación en un deseo o un lamento. Empieza con «ojalá».", "Turn each situation into a wish or a regret. Start with «ojalá».", "Transforme cada situação num desejo ou num lamento. Comece com «ojalá»."),
        items: [
          { p: "No me avisaron.", k: ["Ojalá me hubieran avisado.", "Ojalá me hubiesen avisado.", "Ojalá que me hubieran avisado.", "Ojalá que me hubiesen avisado."], e: t("Ya pasó: «ojalá» + «hubiera» + participio.", "It is over: «ojalá» + «hubiera» + participle.", "Já passou: «ojalá» + «hubiera» + particípio."), h: m("Ojalá me…") },
          { p: "No tengo tiempo.", k: ["Ojalá tuviera tiempo.", "Ojalá tuviese tiempo.", "Ojalá tuviera más tiempo.", "Ojalá tuviese más tiempo.", "Ojalá yo tuviera tiempo.", "Ojalá que tuviera tiempo.", "Ojalá que tuviese tiempo.", "Ojalá que tuviera más tiempo.", "Ojalá que tuviese más tiempo.", "Ojalá que yo tuviera tiempo."], e: t("Hoy no es así: «ojalá» + «-ra».", "It is not the case today: «ojalá» + «-ra».", "Hoje não é assim: «ojalá» + «-ra»."), h: m("Ojalá…") },
          { p: "No estudié.", k: ["Ojalá hubiera estudiado.", "Ojalá hubiese estudiado.", "Ojalá yo hubiera estudiado.", "Ojalá hubiera estudiado más.", "Ojalá hubiese estudiado más.", "Ojalá que hubiera estudiado.", "Ojalá que hubiese estudiado.", "Ojalá que yo hubiera estudiado.", "Ojalá que hubiera estudiado más.", "Ojalá que hubiese estudiado más."], e: t("Ya pasó: «ojalá» + «hubiera» + participio.", "It is over: «ojalá» + «hubiera» + participle.", "Já passou: «ojalá» + «hubiera» + particípio."), h: m("Ojalá…") },
          { p: "Mañana puede llover y no quiero.", k: ["Ojalá no llueva.", "Ojalá no llueva mañana.", "Ojalá mañana no llueva.", "Ojalá que no llueva.", "Ojalá que no llueva mañana.", "Ojalá que mañana no llueva."], e: t("Todavía puede pasar: «ojalá» + presente de subjuntivo.", "It can still happen: «ojalá» + present subjunctive.", "Ainda pode acontecer: «ojalá» + presente do subjuntivo."), h: m("Ojalá no…") },
          { p: "Gasté toda la plata.", k: ["Ojalá no hubiera gastado toda la plata.", "Ojalá no hubiese gastado toda la plata.", "Ojalá no la hubiera gastado.", "Ojalá no la hubiera gastado toda.", "Ojalá no la hubiese gastado.", "Ojalá no la hubiese gastado toda.", "Ojalá no me hubiera gastado toda la plata.", "Ojalá no me hubiese gastado toda la plata.", "Ojalá no me la hubiera gastado.", "Ojalá no me la hubiera gastado toda.", "Ojalá que no hubiera gastado toda la plata.", "Ojalá que no hubiese gastado toda la plata.", "Ojalá que no la hubiera gastado.", "Ojalá que no la hubiera gastado toda.", "Ojalá que no la hubiese gastado.", "Ojalá que no la hubiese gastado toda.", "Ojalá que no me hubiera gastado toda la plata.", "Ojalá que no me hubiese gastado toda la plata.", "Ojalá que no me la hubiera gastado.", "Ojalá que no me la hubiera gastado toda."], e: t("Ya pasó: «ojalá» + «hubiera» + participio.", "It is over: «ojalá» + «hubiera» + participle.", "Já passou: «ojalá» + «hubiera» + particípio."), h: m("Ojalá no…") },
          { p: "No sé cocinar.", k: ["Ojalá supiera cocinar.", "Ojalá supiese cocinar.", "Ojalá yo supiera cocinar.", "Ojalá que supiera cocinar.", "Ojalá que supiese cocinar.", "Ojalá que yo supiera cocinar."], e: t("Hoy no es así: «ojalá» + «-ra».", "It is not the case today: «ojalá» + «-ra».", "Hoje não é assim: «ojalá» + «-ra»."), h: m("Ojalá…") },
          { p: "Le mentí a mi amiga.", k: ["Ojalá no le hubiera mentido a mi amiga.", "Ojalá no le hubiese mentido a mi amiga.", "Ojalá no le hubiera mentido.", "Ojalá no le hubiese mentido.", "Ojalá que no le hubiera mentido a mi amiga.", "Ojalá que no le hubiese mentido a mi amiga.", "Ojalá que no le hubiera mentido.", "Ojalá que no le hubiese mentido."], e: t("Ya pasó: «ojalá» + «hubiera» + participio.", "It is over: «ojalá» + «hubiera» + participle.", "Já passou: «ojalá» + «hubiera» + particípio."), h: m("Ojalá no…") },
          { p: "Hoy sale la lista; quiero estar en ella.", k: ["Ojalá esté en la lista.", "Ojalá esté en ella.", "Ojalá yo esté en la lista.", "Ojalá salga en la lista.", "Ojalá aparezca en la lista.", "Ojalá salga.", "Ojalá que esté en la lista.", "Ojalá que esté en ella.", "Ojalá que yo esté en la lista.", "Ojalá que salga en la lista.", "Ojalá que aparezca en la lista.", "Ojalá que salga."], e: t("Todavía puede pasar: «ojalá» + presente de subjuntivo.", "It can still happen: «ojalá» + present subjunctive.", "Ainda pode acontecer: «ojalá» + presente do subjuntivo."), h: m("Ojalá…") }
        ]
      }
    ],
    reto: {
      consigna: t("Te vas de un lugar donde viviste o trabajaste. Escribe tu página del cuaderno para quien llega. Pero al lado alguien escribió: «Aquí nadie ayuda a nadie». Respóndele también, sin regañar. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are leaving a place where you lived or worked. Write your page of the notebook for whoever comes next. But next to it someone wrote: «Aquí nadie ayuda a nadie». Answer them too, without lecturing. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você vai embora de um lugar onde morou ou trabalhou. Escreva a sua página do caderno para quem chega. Mas ao lado alguém escreveu: «Aquí nadie ayuda a nadie». Responda também, sem dar bronca. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Cuando llegué, nadie me dijo que…", "Ojalá me hubieran…", "Un día…", "Así que, si acabas de llegar, …"],
      lista: [
        t("Una historia corta, mía o inventada.", "A short story, mine or made up.", "Uma história curta, minha ou inventada."),
        t("Un lamento sobre algo que ya pasó.", "A regret about something that is over.", "Um lamento sobre algo que já passou."),
        t("Un deseo para quien llega.", "A wish for whoever arrives.", "Um desejo para quem chega."),
        t("Una respuesta a la nota de al lado.", "An answer to the note beside mine.", "Uma resposta à nota ao lado.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
