/* Práctica autónoma · B2 · Se me olvidó avisar (G37 se me…; causa y consecuencia) · contexto nuevo: una mudanza en la que casi todo sale mal · estilo libro (dic. 2026)
   Clasifica por registro, completa, mezcla (elige / chat / arma / completa), transforma del chat al informe y reto escrito. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-se-me-olvido-avisar"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás explicar por escrito qué salió mal, por qué y con qué consecuencias.", "By the end, you'll be able to explain in writing what went wrong, why and with what consequences.", "Ao terminar, você conseguirá explicar por escrito o que deu errado, por quê e com que consequências."),
    repaso: [
      t("Se me cayó la caja. → sin querer", "Se me cayó la caja. → by accident", "Se me cayó la caja. → sem querer"),
      t("Se nos perdieron dos sillas. → varias cosas, a nosotros", "Se nos perdieron dos sillas. → several things, us", "Se nos perdieron dos sillas. → várias coisas, nós"),
      t("Debido al tráfico, … → causa + cosa", "Debido al tráfico, … → cause + noun", "Debido al tráfico, … → causa + coisa"),
      t("Dado que no había ascensor, … → causa + frase", "Dado que no había ascensor, … → cause + clause", "Dado que no había ascensor, … → causa + frase"),
      t("…; de ahí que llegáramos tarde. → consecuencia + subjuntivo", "…; de ahí que llegáramos tarde. → consequence + subjunctive", "…; de ahí que llegáramos tarde. → consequência + subjuntivo")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿A quién se lo dirías así? Pon cada frase en su grupo.", "Who would you say it to like this? Put each phrase in its group.", "Para quem você diria assim? Coloque cada frase no seu grupo."),
        grupos: [t("A un amigo", "To a friend", "A um amigo"), t("En un informe", "In a report", "Num relatório")],
        items: [
          { p: "¡No sabes lo que me pasó!", k: 0, e: t("Busca la reacción de quien escucha.", "It looks for the listener's reaction.", "Busca a reação de quem ouve.") },
          { p: "Debido a un error en la dirección…", k: 1, e: t("Nombra la causa sin acusar a nadie.", "It names the cause without blaming anyone.", "Nomeia a causa sem acusar ninguém.") },
          { p: "Por lo tanto, se hará un descuento.", k: 1, e: t("Consecuencia formal, sin decir quién la decide.", "A formal consequence, without saying who decides.", "Consequência formal, sem dizer quem decide.") },
          { p: "Total, que nos tocó subir todo a pie.", k: 0, e: t("«Total, que…» cierra una historia al hablar.", "«Total, que…» wraps up a story when talking.", "«Total, que…» fecha uma história ao falar.") },
          { p: "A raíz de su queja, revisamos el caso.", k: 1, e: t("«A raíz de» es de textos formales.", "«A raíz de» belongs to formal texts.", "«A raíz de» é de textos formais.") },
          { p: "Se me hizo tardísimo, qué pena.", k: 0, e: t("«Tardísimo» y «qué pena» son de conversación.", "«Tardísimo» and «qué pena» are conversational.", "«Tardísimo» e «qué pena» são de conversa.") },
          { p: "Se nos rayó la mesa, imagínate.", k: 0, e: t("«Imagínate» le habla de tú a alguien cercano.", "«Imagínate» speaks to someone close.", "«Imagínate» fala com alguém próximo.") },
          { p: "De ahí que la entrega se retrasara.", k: 1, e: t("Consecuencia con subjuntivo: texto cuidado.", "Consequence with subjunctive: careful writing.", "Consequência com subjuntivo: texto cuidado.") },
          { p: "La empresa se hará cargo de los daños.", k: 1, e: t("Habla la empresa, no una persona.", "The company speaks, not a person.", "Quem fala é a empresa, não uma pessoa.") },
          { p: "Nadie miró la lista, así que imagínate.", k: 0, e: t("«Así que» y «imagínate» son de conversación.", "«Así que» and «imagínate» are conversational.", "«Así que» e «imagínate» são de conversa.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("La mudanza de doña Inés: completa.", "Doña Inés's house move: complete.", "A mudança da dona Inés: complete."),
        items: [
          { p: "Se me ___ las llaves del camión en la oficina. (quedar)", k: ["quedaron", "han quedado", "habían quedado"], e: t("El verbo va con «las llaves»: «quedaron».", "The verb goes with «las llaves»: «quedaron».", "O verbo vai com «las llaves»: «quedaron»."), h: t("¿Una cosa o varias?", "One thing or several?", "Uma coisa ou várias?") },
          { p: "A los muchachos se ___ cayó una caja.", k: ["les"], e: t("A ellos → se les cayó.", "A ellos → se les cayó.", "A ellos → se les cayó."), h: t("A mí, me; a ti, te; a ellos, …", "A mí, me; a ti, te; a ellos, …", "A mí, me; a ti, te; a ellos, …") },
          { p: "A doña Inés se ___ rompieron dos copas.", k: ["le"], e: t("A ella → se le rompieron.", "A ella → se le rompieron.", "A ella → se le rompieron."), h: t("Dos copas, pero una sola persona.", "Two glasses, but only one person.", "Duas taças, mas uma só pessoa.") },
          { p: "Marta y yo fuimos: se ___ olvidó pedir la dirección.", k: ["nos"], e: t("A nosotros → se nos olvidó.", "A nosotros → se nos olvidó.", "A nosotros → se nos olvidó."), h: t("Marta y yo: nosotros.", "Marta y yo: nosotros.", "Marta y yo: nosotros.") },
          { p: "___ a la lluvia, el camión tardó tres horas.", k: ["Debido"], e: t("Debido a + cosa.", "Debido a + noun.", "Debido a + coisa."), h: t("… a: causa formal.", "… a: formal cause.", "… a: causa formal.") },
          { p: "___ que el ascensor no servía, subimos todo a pie.", k: ["Dado", "Ya", "Puesto"], e: t("Dado que + frase.", "Dado que + clause.", "Dado que + frase."), h: t("Causa formal con «que».", "Formal cause with «que».", "Causa formal com «que».") },
          { p: "Nadie marcó las cajas; de ahí que ___ confusiones. (haber)", k: ["hubiera", "hubiese"], e: t("De ahí que + subjuntivo: «hubiera».", "De ahí que + subjunctive: «hubiera».", "De ahí que + subjuntivo: «hubiera»."), h: t("Subjuntivo en pasado. Hubo → …", "Past subjunctive. Hubo → …", "Subjuntivo no passado. Hubo → …") },
          { p: "Faltaba una silla; por lo ___, volvimos a buscarla.", k: ["tanto"], e: t("Por lo tanto: consecuencia.", "Por lo tanto: consequence.", "Por lo tanto: consequência."), h: t("Por lo …", "Por lo …", "Por lo …") },
          { p: "La empresa se hace ___ de las copas rotas.", k: ["cargo", "responsable"], e: t("Hacerse cargo de algo: responder por eso.", "Hacerse cargo de algo: to take responsibility.", "Hacerse cargo de algo: assumir a responsabilidade."), h: t("Hacerse … de algo.", "Hacerse … de algo.", "Hacerse … de algo.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Llegan las preguntas de la clienta y de la jefa.", "Here come the questions from the client and the boss.", "Chegam as perguntas da cliente e da chefe."),
        items: [
          { tipo: "elige", p: "«Se me rompió la lámpara». Quien habla ___.", o: [m("la rompió por rabia"), m("no quería romperla"), m("la encontró rota")], k: 1, e: t("«Se me rompió»: estaba conmigo y fue sin querer.", "«Se me rompió»: I had it, and it was an accident.", "«Se me rompió»: estava comigo e foi sem querer.") },
          { tipo: "dialogo", l: [["Clienta", "¿Y mi espejo?"], ["Ayudante", "Qué pena con usted. Se me ___ en la escalera."]], o: [m("caí"), m("cayeron"), m("cayó")], k: 2, e: t("El verbo va con el espejo: «se me cayó».", "The verb goes with the mirror: «se me cayó».", "O verbo vai com o espelho: «se me cayó».") },
          { tipo: "ordena", p: t("Y esa noche llovió dentro de la sala.", "We forgot to close the window.", "Esquecemos de fechar a janela."), k: ["Se nos olvidó cerrar la ventana."], x: ["olvidaron", "de"], e: t("Se nos olvidó + infinitivo, sin «de».", "Se nos olvidó + infinitive, without «de».", "Se nos olvidó + infinitivo, sem «de».") },
          { tipo: "elige", p: "En el informe: «El camión se dañó; ___, la entrega se hará mañana».", o: [m("de ahí que"), m("por lo tanto"), m("dado que")], k: 1, e: t("Lo que sigue es la consecuencia.", "What follows is the consequence.", "O que segue é a consequência.") },
          { tipo: "dialogo", l: [["Jefa", "¿Por qué hay barro en el sofá?"], ["Ayudante", "Llovía, ___ lo bajamos corriendo."]], o: [m("así que"), m("debido a"), m("de ahí que")], k: 0, e: t("Al hablar: «así que» + indicativo.", "When talking: «así que» + indicative.", "Ao falar: «así que» + indicativo.") },
          { tipo: "completa", p: "A Marta se le ___ los guantes en el camión. (perder)", k: ["perdieron", "han perdido", "habían perdido"], e: t("Los guantes → «se le perdieron».", "Los guantes → «se le perdieron».", "Los guantes → «se le perdieron»."), h: t("Una persona, pero varios guantes.", "One person, but several gloves.", "Uma pessoa, mas várias luvas.") },
          { tipo: "elige", p: "En el informe se escribe: «___».", o: [m("Se nos pasó la hora"), m("Llegamos tardísimo"), m("La entrega se retrasó")], k: 2, e: t("Dice el hecho, sin conversación.", "It states the fact, without chat.", "Diz o fato, sem conversa.") },
          { tipo: "ordena", p: t("Es la causa, en un informe.", "The truck arrived late due to the traffic.", "O caminhão chegou tarde devido ao trânsito."), k: ["El camión llegó tarde debido al tráfico.", "Debido al tráfico el camión llegó tarde.", "Debido al tráfico llegó tarde el camión."], x: ["porque", "dado"], e: t("Debido + al + cosa.", "Debido + al + noun.", "Debido + al + coisa.") },
          { tipo: "completa", p: "El piano no cabía; de ahí que se ___ en la calle. (quedar)", k: ["quedara", "quedase"], e: t("De ahí que + subjuntivo: «se quedara».", "De ahí que + subjunctive: «se quedara».", "De ahí que + subjuntivo: «se quedara»."), h: t("Quedaron → …", "Quedaron → …", "Quedaron → …") },
          { tipo: "dialogo", l: [["Clienta", "¿Y quién paga el espejo?"], ["Jefa", "Nosotros nos ___ cargo."]], o: [m("ponemos"), m("hacemos"), m("damos")], k: 1, e: t("Hacerse cargo: «nos hacemos cargo».", "Hacerse cargo: «nos hacemos cargo».", "Hacerse cargo: «nos hacemos cargo».") }
        ]
      },
      {
        tipo: "oir",
        consigna: t("Diana cuenta lo que le pasó con la tesis. Escucha y responde.", "Diana tells what happened with her thesis. Listen and answer.", "Diana conta o que aconteceu com a monografia dela. Ouça e responda."),
        audio: {
          src: "assets/audio/tesis-sin-guardar.mp3", dur: 51.7, quien: "Diana P.", lugar: t("Manizales, Colombia", "Manizales, Colombia", "Manizales, Colômbia"),
          de: "https://laits.utexas.edu/spe/vid/adv28d.html",
          dice: "Bueno, yo soy arquitecta y, cuando estaba en el último semestre haciendo la tesis, que es la parte más complicada de todas, tenía que entregar… hacer mi entrega final al día siguiente. Estaba terminando mis planos con un dibujo… con un programa de dibujo que, para ese entonces, todavía estaba muy recién inventado. Supuestamente lo había hecho todo, guardé todos los documentos, pero cuando empecé a reabrirlos para modificar, para hacer las últimas modificaciones que tenía que hacer, me di cuenta que no había grabado nada. Me tocó volver a empezar a hacer todos los planos de nuevo un día antes de la entrega, tres de la mañana. Fue fatal."
        },
        items: [
          { p: "¿En qué momento le pasó esto a Diana?", o: ["En su primer trabajo como arquitecta", "Poco después de la entrega final", "Al final de la carrera, con la tesis"], k: 2, seg: 3.2,
            e: t("Estaba «en el último semestre haciendo la tesis».", "She was «en el último semestre haciendo la tesis».", "Ela estava «en el último semestre haciendo la tesis»."),
            h: t("Todavía estudiaba. Escucha qué semestre era.", "She was still a student. Listen for which semester it was.", "Ela ainda estudava. Ouça qual era o semestre.") },
          { p: "¿Qué dice del programa con el que dibujaba?", o: ["Que era nuevo en esa época", "Que era difícil de instalar", "Que se cerraba a cada rato"], k: 0, seg: 18,
            e: t("Dice que «para ese entonces todavía estaba muy recién inventado».", "She says that «para ese entonces todavía estaba muy recién inventado».", "Ela diz que «para ese entonces todavía estaba muy recién inventado»."),
            h: t("Fíjate en la expresión «recién…».", "Notice the expression «recién…».", "Repare na expressão «recién…».") },
          { p: "¿Para qué volvió a abrir los archivos?", o: ["Para mandárselos a un profesor", "Para hacer los últimos cambios", "Para comprobar que estaban bien"], k: 1, seg: 33.5,
            e: t("Dice: «para hacer las últimas modificaciones que tenía que hacer».", "She says: «para hacer las últimas modificaciones que tenía que hacer».", "Ela diz: «para hacer las últimas modificaciones que tenía que hacer»."),
            h: t("Busca un sinónimo de «cambios».", "Look for a synonym of «cambios».", "Procure um sinônimo de «cambios».") },
          { p: "¿Qué descubrió entonces?", o: ["Que los planos tenían errores", "Que alguien había borrado todo", "Que no se había guardado nada"], k: 2, seg: 38.5,
            e: t("«Me di cuenta que no había grabado nada». Aquí «grabar» es guardar el archivo. Al escribir, se recomienda «me di cuenta de que».", "«Me di cuenta que no había grabado nada». Here «grabar» means to save the file. In writing, «me di cuenta de que» is recommended.", "«Me di cuenta que no había grabado nada». Aqui «grabar» é salvar o arquivo. Na escrita, recomenda-se «me di cuenta de que»."),
            h: t("Ella creía que había guardado todos los documentos.", "She thought she had saved all the documents.", "Ela achava que tinha salvado todos os documentos.") },
          { p: "¿Cómo lo resolvió?", o: ["Repitió todos los planos de madrugada", "Pidió más plazo para entregar la tesis", "Entregó una versión incompleta"], k: 0, seg: 41.3,
            e: t("«Me tocó volver a empezar»: no tuvo otra opción. Eran las tres de la mañana.", "«Me tocó volver a empezar»: she had no other choice. It was three in the morning.", "«Me tocó volver a empezar»: ela não teve outra opção. Eram três da manhã."),
            h: t("Escucha qué le tocó hacer y a qué hora.", "Listen for what she had to do and at what time.", "Ouça o que ela teve que fazer e a que horas.") },
          { p: "¿Qué frase contaría lo mismo en un informe?", o: ["Dado que se repitieron los planos, no se guardaron los archivos.", "Los archivos no se guardaron; de ahí que hubiera que repetir los planos.", "Debido a la entrega de los planos, se guardaron todos los archivos."], k: 1, seg: 36,
            e: t("Primero la causa, no se guardó nada; después la consecuencia: «de ahí que» + subjuntivo.", "First the cause, nothing was saved; then the consequence: «de ahí que» + subjunctive.", "Primeiro a causa, nada foi salvo; depois a consequência: «de ahí que» + subjuntivo."),
            h: t("Ordena: ¿qué fue la causa y qué fue la consecuencia?", "Put it in order: what was the cause and what was the consequence?", "Ordene: o que foi a causa e o que foi a consequência?") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escríbelo con las palabras entre paréntesis.", "Write it with the words in brackets.", "Escreva com as palavras entre parênteses."),
        items: [
          { p: "Perdí las llaves sin querer. (se me)", k: ["Se me perdieron las llaves.", "Las llaves se me perdieron."], e: t("Se me + perdieron: el verbo va con «las llaves».", "Se me + perdieron: the verb goes with «las llaves».", "Se me + perdieron: o verbo vai com «las llaves»."), h: m("Se me perdieron…") },
          { p: "Rompimos el espejo sin querer. (se nos)", k: ["Se nos rompió el espejo.", "El espejo se nos rompió."], e: t("Un solo espejo: «rompió».", "Only one mirror: «rompió».", "Um só espelho: «rompió»."), h: m("Se nos rompió…") },
          { p: "Ana olvidó las cajas. (se le)", k: ["A Ana se le olvidaron las cajas.", "Se le olvidaron las cajas a Ana.", "Se le olvidaron las cajas."], e: t("A Ana + se le + olvidaron", "A Ana + se le + olvidaron", "A Ana + se le + olvidaron"), h: m("A Ana se le…") },
          { p: "Dejaron caer la lámpara. (se les)", k: ["Se les cayó la lámpara.", "La lámpara se les cayó.", "A ellos se les cayó la lámpara."], e: t("Dejar caer sin querer: «se les cayó».", "To drop by accident: «se les cayó».", "Deixar cair sem querer: «se les cayó»."), h: m("Se les cayó…") },
          { p: "Paramos porque llovía. (debido a la lluvia)", k: ["Paramos debido a la lluvia.", "Debido a la lluvia, paramos.", "Debido a la lluvia, tuvimos que parar."], e: t("Debido a + cosa: «la lluvia».", "Debido a + noun: «la lluvia».", "Debido a + coisa: «la lluvia»."), h: m("Debido a…") },
          { p: "Esperamos porque no había luz. (dado que)", k: ["Dado que no había luz, esperamos.", "Esperamos, dado que no había luz."], e: t("Dado que + frase completa.", "Dado que + full clause.", "Dado que + frase completa."), h: m("Dado que no…") },
          { p: "Faltaban dos cajas, así que volvimos. (por lo tanto)", k: ["Faltaban dos cajas; por lo tanto, volvimos.", "Faltaban dos cajas y, por lo tanto, volvimos."], e: t("así que → por lo tanto", "así que → por lo tanto", "así que → por lo tanto"), h: m("Faltaban dos cajas; por…") },
          { p: "Nadie llamó y la clienta se molestó. (de ahí que)", k: ["Nadie llamó; de ahí que la clienta se molestara.", "Nadie llamó; de ahí que la clienta se molestase.", "Nadie llamó; de ahí que se molestara la clienta."], e: t("De ahí que + subjuntivo: «se molestara».", "De ahí que + subjunctive: «se molestara».", "De ahí que + subjuntivo: «se molestara»."), h: m("Nadie llamó; de ahí que…") }
        ]
      }
    ],
    reto: {
      consigna: t("Trabajas en la empresa de mudanzas. Escribe el informe para doña Inés: qué pasó, por qué y qué va a hacer la empresa. El imprevisto: ella contesta «Su ayudante me dijo que el espejo ya estaba roto». Acláralo en el mismo texto. Para terminar, léelo en voz alta y cambia una frase que suene a excusa. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You work for the moving company. Write the report for doña Inés: what happened, why and what the company will do. The surprise: she replies «Su ayudante me dijo que el espejo ya estaba roto». Clear it up in the same text. To finish, read it out loud and change one sentence that sounds like an excuse. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você trabalha na empresa de mudanças. Escreva o relatório para a dona Inés: o que aconteceu, por quê e o que a empresa vai fazer. O imprevisto: ela responde «Su ayudante me dijo que el espejo ya estaba roto». Esclareça no mesmo texto. Para terminar, leia em voz alta e mude uma frase que soe a desculpa. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Estimada doña Inés: el martes…", "Debido a…", "Dado que…", "…; de ahí que…", "Por lo tanto, la empresa…", "Sobre el espejo, …"],
      lista: [
        t("El hecho, con día u hora.", "The fact, with a day or time.", "O fato, com dia ou hora."),
        t("Una causa: «debido a», «dado que» o «a raíz de».", "A cause: «debido a», «dado que» or «a raíz de».", "Uma causa: «debido a», «dado que» ou «a raíz de»."),
        t("Una consecuencia: «por lo tanto» o «de ahí que».", "A consequence: «por lo tanto» or «de ahí que».", "Uma consequência: «por lo tanto» ou «de ahí que»."),
        t("Lo del espejo, aclarado y con una solución.", "The mirror issue, cleared up and with a solution.", "O caso do espelho, esclarecido e com uma solução.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
