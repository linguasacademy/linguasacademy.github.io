/* Práctica autónoma · B1 · Un parque para todos (adultos · S22 + para que / propongo que + subjuntivo) · contexto nuevo: la terraza de un edificio · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-un-parque-para-todos"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás proponer una idea, decir para quién es y responder a quien no está de acuerdo.", "By the end, you'll be able to propose an idea, say who it is for and answer someone who disagrees.", "Ao terminar, você conseguirá propor uma ideia, dizer para quem é e responder a quem não concorda."),
    repaso: [
      t("Vengo para descansar.", "I come here to rest.", "Venho para descansar."),
      t("Vengo para que mi hija juegue.", "I come so that my daughter can play.", "Venho para a minha filha brincar."),
      t("Propongo que sembremos algo.", "I suggest we plant something.", "Proponho que a gente plante algo."),
      t("Es mejor que haya sombra.", "It's better if there's shade.", "É melhor que haja sombra."),
      t("Entiendo, pero no cabe.", "I see, but it doesn't fit.", "Entendo, mas não cabe.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "sombra", c: t("Ahí no da el sol.", "A place out of the sun.", "Ali não bate sol.") },
          { k: "sendero", c: t("Un camino para ir a pie.", "A path for walking.", "Um caminho para ir a pé.") },
          { k: "presupuesto", c: t("La plata que hay para un proyecto.", "The money available for a project.", "O dinheiro que há para um projeto.") },
          { k: "huerta", c: t("Ahí se siembran verduras.", "Vegetables are grown there.", "Ali se plantam verduras.") },
          { k: "rampa", c: t("Para subir sin escaleras.", "To go up without stairs.", "Para subir sem escada.") },
          { k: "compartir", c: t("Usar algo entre varios.", "To use something together.", "Usar algo entre várias pessoas.") },
          { k: "banca", c: t("Para sentarse en el parque.", "To sit on in the park.", "Para sentar no parque.") },
          { k: "proponer", c: t("Dar una idea al grupo.", "To give the group an idea.", "Dar uma ideia ao grupo.") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("La terraza del edificio está vacía. ¿Es para la misma persona, para otra o es una propuesta?", "The building's roof terrace is empty. Same person, another person or a proposal?", "O terraço do prédio está vazio. É para a mesma pessoa, para outra ou é uma proposta?"),
        grupos: [t("la misma persona", "the same person", "a mesma pessoa"), t("otra persona", "another person", "outra pessoa"), t("una propuesta", "a proposal", "uma proposta")],
        items: [
          { p: "Subo a la terraza para leer.", k: 0, e: t("La misma persona hace las dos cosas: «para» + verbo entero.", "The same person does both: «para» + whole verb.", "A mesma pessoa faz as duas coisas: «para» + verbo inteiro.") },
          { p: "Es mejor que la ropa no quede en la mitad.", k: 2, e: t("Es una propuesta: «que» + subjuntivo.", "It is a proposal: «que» + subjunctive.", "É uma proposta: «que» + subjuntivo.") },
          { p: "Pongan una reja para que los niños no se caigan.", k: 1, e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo.") },
          { p: "Propongo que haya tres mesas.", k: 2, e: t("Es una propuesta: «que» + subjuntivo.", "It is a proposal: «que» + subjunctive.", "É uma proposta: «que» + subjuntivo.") },
          { p: "Quiero la llave para regar las plantas.", k: 0, e: t("La misma persona hace las dos cosas: «para» + verbo entero.", "The same person does both: «para» + whole verb.", "A mesma pessoa faz as duas coisas: «para» + verbo inteiro.") },
          { p: "Trajimos una silla para que don Aldo se siente.", k: 1, e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo.") },
          { p: "Es importante que cerremos con llave.", k: 2, e: t("Es una propuesta: «que» + subjuntivo.", "It is a proposal: «que» + subjunctive.", "É uma proposta: «que» + subjuntivo.") },
          { p: "Ahorramos para comprar una sombrilla.", k: 0, e: t("La misma persona hace las dos cosas: «para» + verbo entero.", "The same person does both: «para» + whole verb.", "A mesma pessoa faz as duas coisas: «para» + verbo inteiro.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Reunión del edificio: elige, arma y completa.", "Building meeting: choose, build and complete.", "Reunião do prédio: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Marta", "¿Para qué quieres la terraza?"], ["Iván", "Para ___ ejercicio por la mañana."]], o: [m("hacer"), m("que haga"), m("hago")], k: 0, e: t("La misma persona hace las dos cosas: «para» + verbo entero.", "The same person does both: «para» + whole verb.", "A mesma pessoa faz as duas coisas: «para» + verbo inteiro.") },
          { tipo: "elige", p: "Propongo que ___ un horario para todos.", o: [m("hay"), m("haya"), m("habrá")], k: 1, e: t("Es una propuesta: «que» + subjuntivo.", "It is a proposal: «que» + subjunctive.", "É uma proposta: «que» + subjuntivo.") },
          { tipo: "ordena", p: t("Marta piensa en don Aldo.", "A bench, so that don Aldo can rest.", "Um banco, para don Aldo descansar."), k: ["Una banca, para que don Aldo descanse."], x: ["descansa", "descansar"], e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo.") },
          { tipo: "dialogo", l: [["Iván", "Yo pondría música."], ["Marta", "Es mejor que no ___ ruido de noche."]], o: [m("hacemos"), m("hacer"), m("hagamos")], k: 2, e: t("Es una propuesta: «que» + subjuntivo.", "It is a proposal: «que» + subjunctive.", "É uma proposta: «que» + subjuntivo.") },
          { tipo: "completa", p: "Ponemos luces para que nadie se ___. (caer)", k: ["caiga"], e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo."), h: t("caer: yo caigo → …", "caer: yo caigo → …", "caer: yo caigo → …") },
          { tipo: "elige", p: "Todos saben que la terraza ___ pequeña.", o: [m("es"), m("sea")], k: 0, e: t("Es un hecho: no va el subjuntivo.", "It is a fact: no subjunctive.", "É um fato: não vai o subjuntivo.") },
          { tipo: "ordena", p: t("Iván no está de acuerdo, pero es amable.", "I understand, but the table does not fit.", "Entendo, mas a mesa não cabe."), k: ["Entiendo, pero no cabe la mesa.", "Entiendo, pero la mesa no cabe."], x: ["quepa", "sino"], e: t("Es un hecho: no va el subjuntivo.", "It is a fact: no subjunctive.", "É um fato: não vai o subjuntivo.") },
          { tipo: "elige", p: "Marta cierra: «Quiero que todos ___ a gusto».", o: [m("están"), m("estén"), m("estar")], k: 1, e: t("Es una propuesta: «que» + subjuntivo.", "It is a proposal: «que» + subjunctive.", "É uma proposta: «que» + subjuntivo.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las ideas con «para» o «para que».", "Join the ideas with «para» or «para que».", "Junte as ideias com «para» ou «para que»."),
        items: [
          { p: "Traigo agua. Las plantas crecen.", k: ["Traigo agua para que las plantas crezcan.", "Traigo agua para que crezcan las plantas."], e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo."), h: m("Traigo agua…") },
          { p: "Subo a la terraza. Veo la ciudad.", k: ["Subo a la terraza para ver la ciudad."], e: t("La misma persona hace las dos cosas: «para» + verbo entero.", "The same person does both: «para» + whole verb.", "A mesma pessoa faz as duas coisas: «para» + verbo inteiro."), h: m("Subo…") },
          { p: "Pongo una silla. Mi abuelo se sienta.", k: ["Pongo una silla para que mi abuelo se siente.", "Pongo una silla para que se siente mi abuelo."], e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo."), h: m("Pongo una silla…") },
          { p: "Cierro la puerta. El gato no sale.", k: ["Cierro la puerta para que el gato no salga.", "Cierro la puerta para que no salga el gato."], e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo."), h: m("Cierro la puerta…") },
          { p: "Ahorramos. Compramos una mesa.", k: ["Ahorramos para comprar una mesa."], e: t("La misma persona hace las dos cosas: «para» + verbo entero.", "The same person does both: «para» + whole verb.", "A mesma pessoa faz as duas coisas: «para» + verbo inteiro."), h: m("Ahorramos…") },
          { p: "Bajo la música. Ustedes duermen.", k: ["Bajo la música para que ustedes duerman.", "Bajo la música para que duerman.", "Bajo la música para que duerman ustedes."], e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo."), h: m("Bajo la música…") },
          { p: "Escribo un cartel. Todos vienen.", k: ["Escribo un cartel para que todos vengan.", "Escribo un cartel para que vengan todos."], e: t("Son dos personas: «para que» + subjuntivo.", "Two different people: «para que» + subjunctive.", "São duas pessoas: «para que» + subjuntivo."), h: m("Escribo un cartel…") },
          { p: "Salgo temprano. Llego a la reunión.", k: ["Salgo temprano para llegar a la reunión."], e: t("La misma persona hace las dos cosas: «para» + verbo entero.", "The same person does both: «para» + whole verb.", "A mesma pessoa faz as duas coisas: «para» + verbo inteiro."), h: m("Salgo temprano…") }
        ]
      }
    ],
    reto: {
      consigna: t("La terraza de tu edificio está vacía. Escribe a los vecinos: propón dos cosas y di para quién son. Pero una vecina quiere usarla solo para secar ropa: respóndele y busca un acuerdo. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Your building's roof terrace is empty. Write to the neighbours: propose two things and say who they are for. But one neighbour only wants to dry clothes there: answer her and look for an agreement. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "O terraço do seu prédio está vazio. Escreva aos vizinhos: proponha duas coisas e diga para quem são. Mas uma vizinha quer usá-lo só para secar roupa: responda a ela e procure um acordo. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, vecinos. Propongo que…", "Así, … para que…", "Entiendo a la vecina, pero… ¿Y si…?"],
      lista: [
        t("Dos propuestas con «que».", "Two proposals with «que».", "Duas propostas com «que»."),
        t("«Para que» con otra persona.", "«Para que» with another person.", "«Para que» com outra pessoa."),
        t("Un acuerdo con la vecina.", "An agreement with the neighbour.", "Um acordo com a vizinha.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
