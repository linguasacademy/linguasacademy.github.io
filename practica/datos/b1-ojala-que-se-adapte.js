/* Práctica autónoma · B1 · Ojalá que se adapte (adultos · G23 subjuntivo de recomendación y deseo: te recomiendo que, es importante que, quiero que, ojalá que, espero que; adoptar una mascota) · estilo libro (dic. 2026)
   Une problema y consejo, clasifica (cómo se forma el subjuntivo), mezcla de foto / sí o no / chat / elegir / armar, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { perro: U("1594005374167-5fd900fb82c9"), gatico: U("1769634847839-64142e1dd4c0"), malla: U("1754213310136-1b0e613ca63b"), sofa: U("1601758002737-1919f3ba2774"), reja: U("1779059903689-4595edae99bf") };
  var SUB = t("Recomendar, pedir o desear algo para otra persona → que + subjuntivo.", "Recommending, asking or wishing something for someone else → que + subjunctive.", "Recomendar, pedir ou desejar algo para outra pessoa → que + subjuntivo.");
  var INF = t("La misma persona → infinitivo: «Quiero adoptar».", "Same person → infinitive: «Quiero adoptar».", "A mesma pessoa → infinitivo: «Quiero adoptar».");
  var OJ = t("Ojalá (que) + subjuntivo.", "Ojalá (que) + subjunctive.", "Ojalá (que) + subjuntivo.");

  (window.PRACTICA = window.PRACTICA || {})["b1-ojala-que-se-adapte"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "animales",
    objetivo: t("Al terminar, podrás dar recomendaciones y expresar deseos a alguien que va a adoptar una mascota: te recomiendo que…, es importante que…, ojalá que…", "By the end, you'll be able to give advice and express wishes to someone adopting a pet: te recomiendo que…, es importante que…, ojalá que…", "Ao terminar, você conseguirá dar recomendações e expressar desejos a alguém que vai adotar um animal: te recomiendo que…, es importante que…, ojalá que…"),
    repaso: [
      t("Te recomiendo que lo saques a pasear.", "I recommend you take it for a walk.", "Recomendo que você o leve para passear."),
      t("Es importante que tenga su placa.", "It's important that it has its tag.", "É importante que ele tenha a plaquinha."),
      t("Ojalá que se adapte rápido.", "I hope it settles in quickly.", "Tomara que se adapte rápido."),
      t("Quiero que me mandes fotos.", "I want you to send me photos.", "Quero que você me mande fotos."),
      t("Necesitas un guacal para llevar al gato.", "You need a carrier to take the cat.", "Você precisa de uma caixa de transporte para levar o gato.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une el problema con el mejor consejo.", "Match the problem with the best advice.", "Ligue o problema ao melhor conselho."),
        pares: [
          ["El perro llora de noche.", m("Te recomiendo que le dejes una camiseta tuya.")],
          ["El gato no usa la arenera.", m("Es mejor que la limpies todos los días.")],
          ["El cachorro muerde los zapatos.", m("Te aconsejo que le compres un juguete.")],
          ["Te vas de viaje una semana.", m("Es importante que lo dejes en un hogar de confianza.")],
          ["La gata no quiere comer.", m("Te recomiendo que la lleves al veterinario.")],
          ["El perro está muy gordo.", m("Es mejor que le des menos comida.")]
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Cómo se forma el subjuntivo? Pon cada verbo en su grupo.", "How is the subjunctive formed? Put each verb in its group.", "Como se forma o subjuntivo? Coloque cada verbo no seu grupo."),
        grupos: ["-ar → -e", m("-er / -ir → -a"), m("irregular")],
        items: [
          { p: "pasear → pasee", k: 0, e: t("pasear es -ar: pasee.", "pasear is -ar: pasee.", "pasear é -ar: pasee.") },
          { p: "comer → coma", k: 1, e: t("comer es -er: coma.", "comer is -er: coma.", "comer é -er: coma.") },
          { p: "tener → tenga", k: 2, e: t("tener → tenga: irregular.", "tener → tenga: irregular.", "tener → tenga: irregular.") },
          { p: "adoptar → adopte", k: 0, e: t("adoptar es -ar: adopte.", "adoptar is -ar: adopte.", "adoptar é -ar: adopte.") },
          { p: "vivir → viva", k: 1, e: t("vivir es -ir: viva.", "vivir is -ir: viva.", "vivir é -ir: viva.") },
          { p: "ser → sea", k: 2, e: t("ser → sea: irregular.", "ser → sea: irregular.", "ser → sea: irregular.") },
          { p: "llevar → lleve", k: 0, e: t("llevar es -ar: lleve.", "llevar is -ar: lleve.", "llevar é -ar: lleve.") },
          { p: "ir → vaya", k: 2, e: t("ir → vaya: irregular.", "ir → vaya: irregular.", "ir → vaya: irregular.") },
          { p: "beber → beba", k: 1, e: t("beber es -er: beba.", "beber is -er: beba.", "beber é -er: beba.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, lee y responde.", "Look, read and answer.", "Olhe, leia e responda."),
        items: [
          { tipo: "foto", p: "Ojalá que este gatico encuentre una familia pronto.", f: [F.perro, F.sofa, F.gatico], alt: [t("un perro con una pañoleta roja", "a dog with a red bandana", "um cachorro com bandana vermelha"), t("dos mujeres en un sofá con perros", "two women on a sofa with dogs", "duas mulheres num sofá com cachorros"), t("un gatico en una jaula", "a kitten in a cage", "um gatinho numa gaiola")], k: 2, e: t("el gatico todavía espera familia.", "the kitten is still waiting for a family.", "o gatinho ainda espera uma família.") },
          { tipo: "vf", f: F.sofa, alt: t("Dos mujeres conversan en un sofá con dos perros", "Two women chat on a sofa with two dogs", "Duas mulheres conversam num sofá com dois cachorros"), p: "Los perros de esta foto viven en la calle.", k: 1, e: t("No: están en una casa, en un sofá.", "No: they are in a home, on a sofa.", "Não: estão numa casa, num sofá.") },
          { tipo: "dialogo", l: [["A", "Mañana recojo a Toby."], ["B", "¡Qué bien! Ojalá que se ___ rápido."]], o: ["adapta", m("adapte"), m("adaptar")], k: 1, e: OJ },
          { tipo: "elige", p: "Te recomiendo que ___ un guacal antes de ir.", o: ["compres", m("compras"), m("comprar")], k: 0, e: SUB },
          { tipo: "ordena", k: "Es importante que tengas paciencia", x: ["tienes", "tener"], p: t("Los primeros días son difíciles. Dale tiempo.", "The first days are hard. Give it time.", "Os primeiros dias são difíceis. Dê tempo."), e: t("tener → tengas (irregular).", "tener → tengas (irregular).", "tener → tengas (irregular).") },
          { tipo: "vf", f: F.reja, alt: t("Dos perros miran por entre una reja", "Two dogs look out through a gate", "Dois cachorros olham por um portão"), p: "Estos perros esperan detrás de una reja.", k: 0, e: t("Sí: detrás de una reja.", "Yes: behind a gate.", "Sim: atrás de um portão.") },
          { tipo: "dialogo", l: [["A", "¿Vas a adoptar?"], ["B", "Sí, quiero ___ una gata criolla."]], o: ["que adopte", m("adopte"), m("adoptar")], k: 2, e: INF },
          { tipo: "elige", p: "El veterinario quiere que las vacunas ___ al día.", o: [m("están"), m("estén"), m("estar")], k: 1, e: t("estar → estén.", "estar → estén.", "estar → estén.") },
          { tipo: "ordena", k: "Espero que me mandes fotos de Luna", x: ["mandas", "mandar"], p: t("Quieres ver cómo está la gata en su casa nueva.", "You want to see how the cat is doing in her new home.", "Você quer ver como a gata está na casa nova."), e: SUB },
          { tipo: "foto", p: "Es mejor que no lo dejes solo detrás de una malla.", f: [F.gatico, F.malla, F.perro], alt: [t("un gatico en una jaula", "a kitten in a cage", "um gatinho numa gaiola"), t("un perro detrás de una malla", "a dog behind a wire fence", "um cachorro atrás de uma tela"), t("un perro feliz con pañoleta", "a happy dog with a bandana", "um cachorro feliz com bandana")], k: 1, e: t("la malla: el perro está detrás.", "the wire fence: the dog is behind it.", "a tela: o cachorro está atrás.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige la frase. Escríbela bien.", "Fix the sentence. Write it correctly.", "Corrija a frase. Escreva certo."),
        items: [
          { p: "Te recomiendo que lo llevas al veterinario.", k: ["Te recomiendo que lo lleves al veterinario.", "Te recomiendo que lo lleves al veterinario"], e: SUB },
          { p: "Ojalá que se adapta pronto.", k: ["Ojalá que se adapte pronto.", "Ojalá que se adapte pronto"], e: OJ },
          { p: "Quiero que adopto un perro.", k: ["Quiero adoptar un perro.", "Quiero que adoptes un perro.", "Quiero adoptar un perro"], e: INF },
          { p: "Es importante que tiene su placa.", k: ["Es importante que tenga su placa.", "Es importante que tenga su placa"], e: t("tener → tenga.", "tener → tenga.", "tener → tenga.") },
          { p: "Espero que es muy feliz.", k: ["Espero que sea muy feliz.", "Espero que sea muy feliz"], e: t("ser → sea.", "ser → sea.", "ser → sea.") },
          { p: "Mis papás quieren que yo paseo al perro.", k: ["Mis papás quieren que yo pasee al perro.", "Mis papás quieren que pasee al perro.", "Mis papás quieren que yo pasee al perro", "Mis papás quieren que pasee al perro"], e: SUB },
          { p: "Es mejor que le das menos comida.", k: ["Es mejor que le des menos comida.", "Es mejor que le des menos comida"], e: t("dar → des.", "dar → des.", "dar → des.") },
          { p: "Necesito que vas conmigo a la fundación.", k: ["Necesito que vayas conmigo a la fundación.", "Necesito que vayas conmigo a la fundación"], e: t("ir → vayas (irregular).", "ir → vayas (irregular).", "ir → vayas (irregular).") }
        ]
      }
    ],
    reto: {
      consigna: t("Tu amiga va a adoptar un perro criollo. Escríbele un mensaje con tus recomendaciones y un deseo. ¡Ups! Te cuenta que vive en un apartamento pequeño y trabaja todo el día: dale un consejo para eso también. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Your friend is going to adopt a mixed-breed dog. Write her a message with your advice and a wish. Oops! She tells you she lives in a small flat and works all day: give her advice for that too. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Sua amiga vai adotar um cachorro sem raça. Escreva uma mensagem com suas recomendações e um desejo. Ops! Ela conta que mora num apartamento pequeno e trabalha o dia todo: dê um conselho para isso também. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["¡Qué buena noticia! Te recomiendo que ___.", "Es importante que ___.", "Como trabajas todo el día, es mejor que ___.", "Ojalá que ___."],
      lista: [
        t("Recomiendo con «te recomiendo que» o «es mejor que».", "I recommend with «te recomiendo que» or «es mejor que».", "Recomendo com «te recomiendo que» ou «es mejor que»."),
        t("Uso un verbo irregular: tenga, sea, vaya…", "I use an irregular verb: tenga, sea, vaya…", "Uso um verbo irregular: tenga, sea, vaya…"),
        t("Doy un consejo para el apartamento y el trabajo.", "I give advice about the flat and work.", "Dou um conselho sobre o apartamento e o trabalho."),
        t("Termino con un deseo: «ojalá que…».", "I end with a wish: «ojalá que…».", "Termino com um desejo: «ojalá que…».")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
