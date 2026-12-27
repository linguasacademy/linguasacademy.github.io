/* Práctica autónoma · B2 · ¿Qué fue de Rocío? (verbos de cambio) · contexto nuevo: una banda que tocaba en un garaje y se reencuentra · estilo libro (dic. 2026)
   Sopa con las palabras de la clase, empareja, mezcla (elige / chat / arma / completa), transforma y reto. Sin audio: la escucha queda en la clase. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-que-fue-de-rocio"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás contar cómo cambió una persona: por un momento, en su forma de ser o por decisión.", "By the end, you'll be able to tell how a person changed: for a moment, in character or by choice.", "Ao terminar, você conseguirá contar como uma pessoa mudou: por um momento, no jeito de ser ou por escolha."),
    repaso: [
      t("Se puso rojo. → por un momento", "Se puso rojo. → for a moment", "Se puso rojo. → por um momento"),
      t("Se volvió impaciente. → su forma de ser", "Se volvió impaciente. → their character", "Se volvió impaciente. → o jeito de ser"),
      t("Se hizo músico. → por decisión", "Se hizo músico. → by choice", "Se hizo músico. → por escolha"),
      t("Se quedó sin voz. → el resultado", "Se quedó sin voz. → the result", "Se quedó sin voz. → o resultado"),
      t("Se convirtió en un éxito. → pasó a ser otra cosa", "Se convirtió en un éxito. → it became something else", "Se convirtió en un éxito. → virou outra coisa")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras de la clase.", "Find the words from the class.", "Encontre as palavras da aula."),
        items: [
          { k: "colmena", g: t("Ahí viven las abejas.", "Bees live there.", "Ali vivem as abelhas.") },
          { k: "panal", g: t("Está lleno de miel.", "It is full of honey.", "Está cheio de mel.") },
          { k: "enjambre", g: t("Una nube de abejas.", "A cloud of bees.", "Uma nuvem de abelhas.") },
          { k: "oficio", g: t("Carpintero, panadero, zapatero…", "Carpenter, baker, shoemaker…", "Carpinteiro, padeiro, sapateiro…") },
          { k: "sueldo", g: t("Llega a tu cuenta cada mes.", "It reaches your account every month.", "Chega à sua conta todo mês.") },
          { k: "renunciar", g: t("Decirle a la jefa: «Hasta hoy trabajo aquí».", "To tell your boss: «Today is my last day».", "Dizer à chefe: «Hoje é o meu último dia».") },
          { k: "despedir", g: t("Decirle a un empleado que ya no vuelva.", "To tell an employee not to come back.", "Dizer a um funcionário que não volte mais.") },
          { k: "ahorrar", g: t("No gastar todo lo que ganas.", "Not to spend everything you earn.", "Não gastar tudo o que você ganha.") },
          { k: "extrañar", g: t("Pensar mucho en alguien que está lejos.", "To think a lot about someone far away.", "Pensar muito em alguém que está longe.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada historia con su cambio.", "Match each story with its change.", "Ligue cada história à sua mudança."),
        pares: [
          ["Le dieron la noticia y lloró un rato.", m("Se puso triste.")],
          ["Antes les creía a todos; ya no.", m("Se volvió desconfiada.")],
          ["Cerraron la empresa donde estaba.", m("Se quedó sin empleo.")],
          ["Estudió cinco años en la universidad.", m("Se hizo enfermero.")],
          ["Empezó de mesera y subió durante veinte años.", m("Llegó a ser presidenta.")],
          ["Donde guardaban el carro, ahora ensayan.", m("Se convirtió en una sala de música.")],
          ["Oyó la pregunta y no dijo nada.", m("Se quedó callado.")],
          ["Su disco se vendió en diez países.", m("Se hizo famosa.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("¿Qué fue de la banda del garaje? Elige, arma y completa.", "Whatever happened to the garage band? Choose, build and complete.", "Que fim levou a banda da garagem? Escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Luis", "¿Qué ___ de Marina, la del piano?"], ["Sara", "Vive en Quito y da clases."]], o: [m("pasó"), m("hizo"), m("fue")], k: 2, e: t("¿Qué fue de…?: preguntas por la vida de alguien.", "¿Qué fue de…?: you ask about someone's life.", "¿Qué fue de…?: você pergunta pela vida de alguém.") },
          { tipo: "completa", p: "En el primer concierto, Marina ___ tan nerviosa que olvidó la letra. (ponerse)", k: ["se puso"], e: t("Duró un momento: «se puso nerviosa».", "It lasted a moment: «se puso nerviosa».", "Durou um momento: «se puso nerviosa»."), h: t("Dos palabras. Yo me puse, ella…", "Two words. Yo me puse, ella…", "Duas palavras. Yo me puse, ella…") },
          { tipo: "elige", p: "«Con los años, el bajista se volvió muy reservado». Antes, el bajista ___.", o: [m("era igual de callado"), m("hablaba más de sí mismo"), m("no sabía tocar bien")], k: 1, e: t("«Se volvió»: antes no era así.", "«Se volvió»: he wasn't like that before.", "«Se volvió»: antes não era assim.") },
          { tipo: "dialogo", l: [["Luis", "¿Y el baterista?"], ["Sara", "No me vas a creer: ___ monje."]], o: [m("se hizo"), m("se puso"), m("se quedó")], k: 0, e: t("Una decisión de vida: «se hizo monje».", "A life decision: «se hizo monje».", "Uma decisão de vida: «se hizo monje».") },
          { tipo: "ordena", p: t("Nadie esperaba esa noticia.", "We were left speechless.", "Ficamos sem palavras."), k: ["Nos quedamos sin palabras."], x: ["pusimos", "ninguna"], e: t("Quedarse + sin + algo.", "Quedarse + sin + something.", "Quedarse + sin + algo.") },
          { tipo: "completa", p: "Una canción de entonces se convirtió ___ el himno de un equipo.", k: ["en"], e: t("Convertirse en algo.", "Convertirse en algo.", "Convertirse en algo."), h: t("Una palabra de dos letras.", "A two-letter word.", "Uma palavra de duas letras.") },
          { tipo: "dialogo", l: [["Sara", "¿Por qué te ___ rojo?"], ["Luis", "Porque acabas de poner nuestra primera canción."]], o: [m("haces"), m("vuelves"), m("pones")], k: 2, e: t("Un momento: «ponerse rojo».", "A moment: «ponerse rojo».", "Um momento: «ponerse rojo».") },
          { tipo: "ordena", p: t("Tardó muchos años, pero lo logró.", "The guitarist went on to be mayor.", "O guitarrista chegou a ser prefeito."), k: ["El guitarrista llegó a ser alcalde.", "Llegó a ser alcalde el guitarrista."], x: ["hizo", "puso"], e: t("Llegar a ser + cargo.", "Llegar a ser + position.", "Llegar a ser + cargo.") },
          { tipo: "elige", p: "«No se hicieron ricos, pero tampoco se arrepienten». Los músicos ___.", o: [m("ganaron mucho dinero"), m("lo harían otra vez"), m("quisieran haber estudiado")], k: 1, e: t("No arrepentirse: volverías a hacerlo.", "Not to regret: you'd do it again.", "Não se arrepender: você faria de novo.") },
          { tipo: "elige", p: "«Cuando la banda se separó, Nico se quedó solo en el garaje». Los demás ___.", o: [m("se fueron"), m("lo echaron"), m("lo esperaron")], k: 0, e: t("«Se quedó solo»: el resultado de que los otros se fueran.", "«Se quedó solo»: the result of the others leaving.", "«Se quedó solo»: o resultado de os outros irem embora.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cuenta el cambio con el verbo entre paréntesis.", "Tell the change with the verb in brackets.", "Conte a mudança com o verbo entre parênteses."),
        items: [
          { p: "Nico ya no tiene trabajo: lo despidieron. (quedarse sin)", k: ["Nico se quedó sin trabajo.", "Se quedó sin trabajo.", "Nico se ha quedado sin trabajo."], e: t("quedarse sin + lo que se pierde", "quedarse sin + what is lost", "quedarse sin + o que se perde"), h: m("Nico se quedó…") },
          { p: "Marina estudió y ahora es profesora. (hacerse)", k: ["Marina se hizo profesora.", "Se hizo profesora.", "Marina se ha hecho profesora."], e: t("hacerse + profesión, sin «una»", "hacerse + profession, without «una»", "hacerse + profissão, sem «una»"), h: m("Marina se hizo…") },
          { p: "El garaje ahora es un café. (convertirse)", k: ["El garaje se convirtió en un café.", "El garaje se ha convertido en un café.", "Se convirtió en un café."], e: t("convertirse en + cosa nueva", "convertirse en + new thing", "convertirse en + coisa nova"), h: m("El garaje se convirtió…") },
          { p: "De repente Luis estaba furioso. (ponerse)", k: ["Luis se puso furioso.", "De repente Luis se puso furioso.", "Luis se puso furioso de repente.", "De repente se puso furioso Luis.", "Luis de repente se puso furioso."], e: t("Un momento: «se puso».", "A moment: «se puso».", "Um momento: «se puso»."), h: m("Luis se puso…") },
          { p: "Antes Sara era tranquila; ahora es impaciente. (volverse)", k: ["Sara se volvió impaciente.", "Sara se ha vuelto impaciente.", "Se volvió impaciente.", "Ahora Sara se volvió impaciente."], e: t("Forma de ser: «se volvió».", "Character: «se volvió».", "Jeito de ser: «se volvió»."), h: m("Sara se volvió…") },
          { p: "Tras muchos años, Luis logró el puesto de director. (llegar a ser)", k: ["Luis llegó a ser director.", "Tras muchos años, Luis llegó a ser director.", "Tras muchos años, Luis llegó a ser el director.", "Luis llegó a ser director tras muchos años.", "Luis llegó a ser el director."], e: t("Con tiempo y esfuerzo: «llegó a ser».", "With time and effort: «llegó a ser».", "Com tempo e esforço: «llegó a ser»."), h: m("Luis llegó…") },
          { p: "No supe qué decir. (quedarse sin palabras)", k: ["Me quedé sin palabras.", "Yo me quedé sin palabras."], e: t("yo → me quedé", "yo → me quedé", "yo → me quedé"), h: m("Me quedé…") },
          { p: "Con esa canción ganaron fama. (hacerse famosos)", k: ["Se hicieron famosos con esa canción.", "Con esa canción se hicieron famosos.", "Se hicieron famosos."], e: t("ellos → se hicieron", "ellos → se hicieron", "ellos → se hicieron"), h: m("Se hicieron…") }
        ]
      }
    ],
    reto: {
      consigna: t("Vas a un reencuentro con gente que no ves hace diez años. Escribe lo que contarías: qué fue de ti y qué fue de otra persona del grupo. El imprevisto: alguien te dice «Tú no has cambiado nada». Contéstale en el mismo texto. Para terminar, dilo en voz alta sin mirar. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are going to a reunion with people you haven't seen for ten years. Write what you would tell them: what became of you and of someone else in the group. The surprise: somebody says «Tú no has cambiado nada». Answer them in the same text. To finish, say it out loud without looking. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você vai a um reencontro com gente que não vê há dez anos. Escreva o que contaria: que fim levou você e outra pessoa do grupo. O imprevisto: alguém diz «Tú no has cambiado nada». Responda no mesmo texto. Para terminar, diga em voz alta sem olhar. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hace diez años yo era…", "Un día me quedé…", "Al principio me puse…", "Con el tiempo me volví… / me hice…", "¿Y qué fue de…? Pues…", "Claro que he cambiado: …"],
      lista: [
        t("Un momento: «me puse…».", "A moment: «me puse…».", "Um momento: «me puse…»."),
        t("Un resultado: «me quedé…».", "A result: «me quedé…».", "Um resultado: «me quedé…»."),
        t("Un cambio largo: «me volví…», «me hice…».", "A lasting change: «me volví…», «me hice…».", "Uma mudança longa: «me volví…», «me hice…»."),
        t("Una respuesta para quien dice que no has cambiado.", "An answer for whoever says you haven't changed.", "Uma resposta para quem diz que você não mudou.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
