/* Práctica autónoma · A2 · La otra Sídney (adultos · contar un error de viaje) · contexto nuevo: un paquete que llega a la ciudad equivocada · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a2-la-otra-sidney"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Al terminar, podrás contar un error en orden: qué pensabas, cómo te diste cuenta y qué hiciste.", "By the end, you'll be able to tell a mistake in order: what you thought, how you realized and what you did.", "Ao terminar, você conseguirá contar um erro em ordem: o que pensava, como percebeu e o que fez."),
    repaso: [
      t("Pensaba que iba a Chile.", "I thought I was going to Chile.", "Eu pensava que ia para o Chile."),
      t("Me di cuenta del error.", "I realized the mistake.", "Percebi o erro."),
      t("Hacía mucho frío.", "It was very cold.", "Fazia muito frio."),
      t("Entonces miró el mapa.", "Then he looked at the map.", "Então ele olhou o mapa."),
      t("Al final, volvió a su casa.", "In the end, he went back home.", "No final, ele voltou para casa.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del viaje.", "Find the travel words.", "Procure as palavras da viagem."),
        items: [
          { k: "vuelo", g: t("el vuelo", "the flight", "o voo") },
          { k: "escala", g: t("la escala", "the stopover", "a escala") },
          { k: "destino", g: t("el destino", "the destination", "o destino") },
          { k: "pantalla", g: t("la pantalla", "the screen", "a tela") },
          { k: "tormenta", g: t("la tormenta", "the storm", "a tempestade") },
          { k: "nieve", g: t("la nieve", "the snow", "a neve") },
          { k: "recoger", g: t("recoger", "to pick up", "buscar") },
          { k: "aterrizar", g: t("aterrizar", "to land", "aterrissar") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada idea falsa con la pista que la cambió.", "Match each wrong idea with the clue that changed it.", "Ligue cada ideia falsa à pista que a mudou."),
        pares: [
          ["Pensaba que era domingo.", t("El banco estaba abierto.", "The bank was open.", "O banco estava aberto.")],
          ["Pensaba que era mi maleta.", t("Adentro había ropa de niño.", "There were children's clothes inside.", "Dentro havia roupa de criança.")],
          ["Pensaba que el bus iba al centro.", t("Por la ventana se veían vacas.", "You could see cows through the window.", "Pela janela dava para ver vacas.")],
          ["Pensaba que hacía calor.", t("Todos llevaban chaqueta.", "Everyone was wearing a jacket.", "Todos usavam jaqueta.")],
          ["Pensaba que la fiesta era hoy.", t("No había nadie en la casa.", "There was nobody in the house.", "Não havia ninguém na casa.")],
          ["Pensaba que tenía plata.", t("La tarjeta no funcionó.", "The card didn't work.", "O cartão não funcionou.")],
          ["Pensaba que hablaba con mi hermana.", t("Contestó un señor.", "A man answered.", "Um homem atendeu.")],
          ["Pensaba que la película era en español.", t("No entendí ni una palabra.", "I didn't understand a word.", "Não entendi nem uma palavra.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("El paquete de Elena. Sigue la historia: elige, arma y completa.", "Elena's parcel. Follow the story: choose, build and complete.", "O pacote de Elena. Siga a história: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Un día Elena ___ un regalo para su abuela, que vive en Córdoba, Argentina.", o: [m("mandaba"), m("mandó"), m("mandé")], k: 1, e: t("Pasó y la historia avanza: «compré», «llegó».", "It happened and the story moves on: «compré», «llegó».", "Aconteceu e a história avança: «compré», «llegó».") },
          { tipo: "completa", p: "En la oficina ___ mucha gente y Elena tenía prisa. (haber)", k: ["había", "habia"], e: t("Describe la escena: «hacía», «era», «llevaba».", "It describes the scene: «hacía», «era», «llevaba».", "Descreve a cena: «hacía», «era», «llevaba»."), h: t("La escena, en pasado.", "The scene, in the past.", "A cena, no passado.") },
          { tipo: "elige", p: "Escribió «Córdoba» y nada más: ___ que era suficiente.", o: [m("pensaba"), m("se dio cuenta"), m("preguntó")], k: 0, e: t("Una idea que no era verdad: «pensaba que» + «iba», «era», «estaba».", "An idea that was not true: «pensaba que» + «iba», «era», «estaba».", "Uma ideia que não era verdade: «pensaba que» + «iba», «era», «estaba».") },
          { tipo: "dialogo", l: [["Abuela", "Mi amor, no llegó nada."], ["Elena", "Qué raro. Voy a mirar el ___ del paquete."]], o: [m("pasajero"), m("destino"), m("vuelo")], k: 1, e: t("El lugar adonde va: el destino.", "The place it is going to: «el destino».", "O lugar para onde vai: «el destino».") },
          { tipo: "ordena", p: t("Mira el recibo.", "Then she realized the mistake.", "Então ela percebeu o erro."), k: ["Entonces se dio cuenta del error.", "Entonces del error se dio cuenta."], x: ["pensaba", "que"], e: t("«Darse cuenta»: me di, te diste, se dio cuenta de…", "«Darse cuenta»: me di, te diste, se dio cuenta de…", "«Darse cuenta»: me di, te diste, se dio cuenta de…") },
          { tipo: "completa", p: "Cuando Elena llamó, el paquete ___ en Córdoba, España. (estar)", k: ["estaba"], e: t("Describe la escena: «hacía», «era», «llevaba».", "It describes the scene: «hacía», «era», «llevaba».", "Descreve a cena: «hacía», «era», «llevaba»."), h: t("Cómo era la situación.", "What the situation was.", "Como era a situação.") },
          { tipo: "dialogo", l: [["Señor", "Aquí llegó una caja. ¿Es suya?"], ["Elena", "¡Sí! Pensaba que ___ a Argentina."]], o: [m("fue"), m("iba"), m("va")], k: 1, e: t("Una idea que no era verdad: «pensaba que» + «iba», «era», «estaba».", "An idea that was not true: «pensaba que» + «iba», «era», «estaba».", "Uma ideia que não era verdade: «pensaba que» + «iba», «era», «estaba».") },
          { tipo: "ordena", p: t("El final.", "In the end, the man sent the box to Argentina.", "No final, o homem mandou a caixa para a Argentina."), k: ["Al final, el señor mandó la caja a Argentina.", "El señor mandó la caja a Argentina al final."], x: ["mandaba", "principio"], e: t("Pasó y la historia avanza: «compré», «llegó».", "It happened and the story moves on: «compré», «llegó».", "Aconteceu e a história avança: «compré», «llegó».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase en pasado.", "Write the sentence in the past.", "Escreva a frase no passado."),
        items: [
          { p: "Hace frío y llueve.", k: ["Hacía frío y llovía."], e: t("Describe la escena: «hacía», «era», «llevaba».", "It describes the scene: «hacía», «era», «llevaba».", "Descreve a cena: «hacía», «era», «llevaba»."), h: m("Hacía…") },
          { p: "De pronto suena el teléfono.", k: ["De pronto sonó el teléfono.", "El teléfono sonó de pronto."], e: t("Pasó y la historia avanza: «compré», «llegó».", "It happened and the story moves on: «compré», «llegó».", "Aconteceu e a história avança: «compré», «llegó»."), h: m("De pronto…") },
          { p: "Pienso que es lunes.", k: ["Pensaba que era lunes.", "Yo pensaba que era lunes.", "Pensé que era lunes.", "Yo pensé que era lunes."], e: t("Una idea que no era verdad: «pensaba que» + «iba», «era», «estaba».", "An idea that was not true: «pensaba que» + «iba», «era», «estaba».", "Uma ideia que não era verdade: «pensaba que» + «iba», «era», «estaba»."), h: m("Pensaba que…") },
          { p: "Me doy cuenta del error.", k: ["Me di cuenta del error."], e: t("«Darse cuenta»: me di, te diste, se dio cuenta de…", "«Darse cuenta»: me di, te diste, se dio cuenta de…", "«Darse cuenta»: me di, te diste, se dio cuenta de…"), h: m("Me di…") },
          { p: "Ella lleva una camiseta roja.", k: ["Ella llevaba una camiseta roja.", "Llevaba una camiseta roja."], e: t("Describe la escena: «hacía», «era», «llevaba».", "It describes the scene: «hacía», «era», «llevaba».", "Descreve a cena: «hacía», «era», «llevaba»."), h: m("Ella llevaba…") },
          { p: "Un día compro un tiquete.", k: ["Un día compré un tiquete.", "Yo compré un tiquete un día.", "Compré un tiquete un día."], e: t("Pasó y la historia avanza: «compré», «llegó».", "It happened and the story moves on: «compré», «llegó».", "Aconteceu e a história avança: «compré», «llegó»."), h: m("Un día…") },
          { p: "El avión es muy pequeño.", k: ["El avión era muy pequeño.", "Era muy pequeño el avión."], e: t("Describe la escena: «hacía», «era», «llevaba».", "It describes the scene: «hacía», «era», «llevaba».", "Descreve a cena: «hacía», «era», «llevaba»."), h: m("El avión…") },
          { p: "Al final volvemos a casa.", k: ["Al final volvimos a casa.", "Volvimos a casa al final."], e: t("Pasó y la historia avanza: «compré», «llegó».", "It happened and the story moves on: «compré», «llegó».", "Aconteceu e a história avança: «compré», «llegó»."), h: m("Al final…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un paquete que esperabas llegó a la ciudad equivocada, y allá alguien lo abrió. Cuenta la historia: qué pensabas, cómo te diste cuenta y cómo terminó. Di también qué encontró esa persona. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A parcel you were waiting for went to the wrong city, and somebody there opened it. Tell the story: what you thought, how you realized and how it ended. Say what that person found, too. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um pacote que você esperava foi para a cidade errada, e lá alguém o abriu. Conte a história: o que você pensava, como percebeu e como terminou. Diga também o que essa pessoa encontrou. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Al principio, pensaba que…", "Entonces me di cuenta de que…", "La persona que lo abrió encontró… Al final…"],
      lista: [
        t("Qué pensaba.", "What I thought.", "O que eu pensava."),
        t("Cómo me di cuenta.", "How I realized.", "Como percebi."),
        t("«Al principio», «entonces» y «al final».", "«Al principio», «entonces» and «al final».", "«Al principio», «entonces» e «al final».")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
