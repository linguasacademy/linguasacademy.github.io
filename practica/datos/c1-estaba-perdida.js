/* Práctica autónoma · C1 · ¿Estaba perdida? (adultos · G42 subjuntivo y matices de modalidad: conjeturas sobre el pasado) · estilo libro (dic. 2026)
   Crucigrama, clasifica por grado de certeza, mezcla de foto / sí o no / chat / armar, transforma (probablemente → conjetura) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { terrazas: U("1612869443604-7c3ad22bede4"), palmas: U("1621945036417-683d6703bbc0"), rio: U("1499047889294-151da2547601"), casas: U("1649261539277-61a6f5b8d03a") };
  var A = {
    terrazas: t("Terrazas de piedra con pasto entre palmas y montañas", "Stone terraces with grass among palm trees and mountains", "Terraços de pedra com grama entre palmeiras e montanhas"),
    palmas: t("Terrazas redondas de pasto entre palmas altas", "Round grass terraces among tall palm trees", "Terraços redondos de grama entre palmeiras altas"),
    rio: t("Un hombre cruza un río sobre un tronco en la selva", "A man crosses a river on a log in the jungle", "Um homem atravessa um rio sobre um tronco na selva"),
    casas: t("Casas redondas con techo de paja en el bosque", "Round thatched houses in the forest", "Casas redondas com teto de palha na floresta")
  };

  (window.PRACTICA = window.PRACTICA || {})["c1-estaba-perdida"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "hipotesis",
    objetivo: t("Al terminar, podrás hacer conjeturas sobre el pasado con distintos grados de certeza: «seguramente», «a lo mejor», «puede que», «dudo que» y el futuro y el condicional de conjetura.", "By the end, you'll be able to make guesses about the past with different degrees of certainty: «seguramente», «a lo mejor», «puede que», «dudo que» and the future and conditional for guessing.", "Ao terminar, você conseguirá fazer suposições sobre o passado com diferentes graus de certeza: «seguramente», «a lo mejor», «puede que», «dudo que» e o futuro e o condicional de suposição."),
    repaso: [
      t("Seguramente la conocían.", "They very probably knew about it.", "Muito provavelmente a conheciam."),
      t("A lo mejor se fueron por las enfermedades.", "Maybe they left because of disease.", "Talvez tenham ido embora por causa das doenças."),
      t("Puede que vivieran dos mil personas.", "Two thousand people may have lived there.", "Pode ser que morassem duas mil pessoas."),
      t("Dudo que fuera una guerra.", "I doubt it was a war.", "Duvido que tenha sido uma guerra."),
      t("Sería un centro político.", "It was probably a political centre.", "Devia ser um centro político.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la ciudad antigua.", "Complete the ancient city crossword.", "Complete as palavras cruzadas da cidade antiga."),
        items: [
          { k: "guaquero", c: "Busca oro en tumbas antiguas para venderlo." },
          { k: "escalinata", c: "Escalera grande de piedra, al aire libre." },
          { k: "terraza", c: "Terreno plano hecho en una ladera." },
          { k: "saquear", c: "Robar todo lo que hay en un lugar." },
          { k: "yacimiento", c: "Lugar donde hay restos antiguos." },
          { k: "deshabitado", c: "Sin gente que viva allí." },
          { k: "sagrado", c: "Que se respeta por razones espirituales." },
          { k: "conjetura", c: "Una idea sobre algo que no sabemos con seguridad." }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Qué tan seguro está quien lo dice? Pon cada frase en su grupo.", "How sure is the speaker? Put each phrase in its group.", "Quão seguro está quem diz? Coloque cada frase no seu grupo."),
        grupos: [t("Casi seguro", "Almost sure", "Quase certo"), t("Posible", "Possible", "Possível"), t("Poco probable", "Unlikely", "Pouco provável")],
        items: [
          { p: "Seguramente la conocían.", k: 0, e: t("«Seguramente»: muy probable.", "«Seguramente»: very likely.", "«Seguramente»: muito provável.") },
          { p: "A lo mejor se fueron antes.", k: 1, e: t("«A lo mejor»: posible.", "«A lo mejor»: possible.", "«A lo mejor»: possível.") },
          { p: "Dudo que fuera una guerra.", k: 2, e: t("«Dudo que»: poco probable.", "«Dudo que»: unlikely.", "«Dudo que»: pouco provável.") },
          { p: "Debía de ser un centro político.", k: 0, e: t("«Deber de»: conjetura muy segura.", "«Deber de»: a confident guess.", "«Deber de»: suposição bem segura.") },
          { p: "Puede que vivieran dos mil personas.", k: 1, e: t("«Puede que»: posible.", "«Puede que»: possible.", "«Puede que»: possível.") },
          { p: "No creo que estuviera perdida.", k: 2, e: t("«No creo que»: poco probable.", "«No creo que»: unlikely.", "«No creo que»: pouco provável.") },
          { p: "Todo indica que la abandonaron.", k: 0, e: t("Hay pruebas: casi seguro.", "There's evidence: almost sure.", "Há provas: quase certo.") },
          { p: "Quizás la visitaran en secreto.", k: 1, e: t("«Quizás» con subjuntivo: posible.", "«Quizás» with subjunctive: possible.", "«Quizás» com subjuntivo: possível.") },
          { p: "Me extrañaría que fueran ocho mil.", k: 2, e: t("«Me extrañaría que»: poco probable.", "«Me extrañaría que»: unlikely.", "«Me extrañaría que»: pouco provável.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.terrazas, alt: A.terrazas, p: "Hay terrazas de piedra en la ladera.", k: 0, e: t("Sí: se ven varias, una sobre otra.", "Yes: there are several, one above another.", "Sim: há vários, um sobre o outro.") },
          { tipo: "dialogo", l: [["Sara", "¿Quién habrá construido esto?"], ["Pedro", "A lo mejor ___ los tayrona."]], o: [m("fueran"), m("fueron"), m("serán")], k: 1, e: t("«A lo mejor» va con indicativo.", "«A lo mejor» takes the indicative.", "«A lo mejor» vai com indicativo.") },
          { tipo: "foto", p: "Alguien cruza un río en la selva.", f: [F.casas, F.palmas, F.rio], alt: [A.casas, A.palmas, A.rio], k: 2, e: t("Pasa sobre un tronco.", "He's walking on a log.", "Ele passa sobre um tronco.") },
          { tipo: "ordena", p: t("Dices que es posible que la conocieran desde siempre.", "You say they may have always known about it.", "Você diz que é possível que a conhecessem desde sempre."), k: "Puede que la conocieran desde siempre.", x: ["conocían", "quizás"], e: t("«Puede que» + subjuntivo.", "«Puede que» + subjunctive.", "«Puede que» + subjuntivo.") },
          { tipo: "vf", f: F.casas, alt: A.casas, p: "Las casas tienen techo de paja.", k: 0, e: t("Sí: son redondas, con techo de paja.", "Yes: they're round, with thatched roofs.", "Sim: são redondas, com teto de palha.") },
          { tipo: "dialogo", l: [["Ana", "¿Qué hora es?"], ["Luis", "No tengo reloj, pero ___ las cinco."]], o: [m("serán"), m("serían"), m("sean")], k: 0, e: t("Ahora: futuro de conjetura.", "Now: future for guessing.", "Agora: futuro de suposição.") },
          { tipo: "foto", p: "Terrazas redondas entre palmas muy altas.", f: [F.palmas, F.rio, F.casas], alt: [A.palmas, A.rio, A.casas], k: 0, e: t("Hay pasto y palmas.", "There's grass and palm trees.", "Há grama e palmeiras.") },
          { tipo: "ordena", p: t("Dices que probablemente vivían allí unas dos mil personas.", "You say about two thousand people probably lived there.", "Você diz que provavelmente moravam lá umas duas mil pessoas."), k: "Vivirían allí unas dos mil personas.", x: ["vivirán", "puede"], e: t("Antes: condicional de conjetura.", "Before: conditional for guessing.", "Antes: condicional de suposição.") },
          { tipo: "dialogo", l: [["Pedro", "¿Fue una guerra?"], ["Sara", "Dudo que ___ solo una guerra."]], o: [m("fue"), m("era"), m("fuera")], k: 2, e: t("«Dudo que» + subjuntivo.", "«Dudo que» + subjunctive.", "«Dudo que» + subjuntivo.") },
          { tipo: "vf", f: F.rio, alt: A.rio, p: "El hombre cruza el río por un puente.", k: 1, e: t("No: cruza por un tronco.", "No: he's crossing on a log.", "Não: atravessa por um tronco.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Di lo mismo sin «probablemente».", "Say the same without «probablemente».", "Diga o mesmo sem «probablemente»."),
        items: [
          { p: "Probablemente tiene mil años.", k: ["Tendrá mil años.", "Tendrá mil años", "Tendra mil años."], e: t("Ahora → futuro: tendrá.", "Now → future: tendrá.", "Agora → futuro: tendrá."), h: t("Tendrá…", "Tendrá…", "Tendrá…") },
          { p: "Probablemente era un centro político.", k: ["Sería un centro político.", "Sería un centro político", "Seria un centro político."], e: t("Antes → condicional: sería.", "Before → conditional: sería.", "Antes → condicional: sería."), h: t("Sería…", "Sería…", "Sería…") },
          { p: "Probablemente ya han llegado.", k: ["Ya habrán llegado.", "Ya habrán llegado", "Habrán llegado ya.", "Ya habran llegado."], e: t("Pasado reciente → futuro compuesto.", "Recent past → future perfect.", "Passado recente → futuro composto."), h: t("Ya habrán…", "Ya habrán…", "Ya habrán…") },
          { p: "Probablemente se habían ido antes de 1650.", k: ["Se habrían ido antes de 1650.", "Se habrían ido antes de 1650", "Se habrian ido antes de 1650."], e: t("Pluscuamperfecto → condicional compuesto.", "Past perfect → conditional perfect.", "Mais-que-perfeito → condicional composto."), h: t("Se habrían…", "Se habrían…", "Se habrían…") },
          { p: "Es posible que la visitaban. (corrige)", k: ["Es posible que la visitaran.", "Es posible que la visitaran", "Es posible que la visitasen."], e: t("«Es posible que» + subjuntivo.", "«Es posible que» + subjunctive.", "«Es posible que» + subjuntivo."), h: t("Es posible que la…", "Es posible que la…", "Es posible que la…") },
          { p: "Probablemente están cansados.", k: ["Estarán cansados.", "Estarán cansados", "Estaran cansados."], e: t("Ahora → futuro: estarán.", "Now → future: estarán.", "Agora → futuro: estarán."), h: t("Estarán…", "Estarán…", "Estarán…") },
          { p: "No es probable que fuera una guerra. → Dudo…", k: ["Dudo que fuera una guerra.", "Dudo que fuera una guerra", "Dudo que fuese una guerra."], e: t("«Dudo que» + subjuntivo.", "«Dudo que» + subjunctive.", "«Dudo que» + subjuntivo."), h: t("Dudo que…", "Dudo que…", "Dudo que…") },
          { p: "Probablemente la encontraron por casualidad. → A lo mejor…", k: ["A lo mejor la encontraron por casualidad.", "A lo mejor la encontraron por casualidad"], e: t("«A lo mejor» + indicativo.", "«A lo mejor» + indicative.", "«A lo mejor» + indicativo."), h: t("A lo mejor…", "A lo mejor…", "A lo mejor…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe sobre un lugar con misterio que conozcas: un edificio cerrado, unas ruinas, una casa vieja. Separa lo que se sabe de lo que se supone. Pero un amigo te manda un dato nuevo que contradice una de tus hipótesis: corrígela y di qué crees ahora. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, grábalo al entregar.", "Write about a mysterious place you know: a closed building, some ruins, an old house. Separate what is known from what is assumed. But a friend sends you a new fact that contradicts one of your hypotheses: correct it and say what you think now. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, record it when you hand it in.", "Escreva sobre um lugar com mistério que você conheça: um prédio fechado, umas ruínas, uma casa velha. Separe o que se sabe do que se supõe. Mas um amigo manda um dado novo que contradiz uma das suas hipóteses: corrija-a e diga o que você acha agora. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, grave ao entregar."),
      ruta: ["Lo único seguro es que…", "Seguramente… / Debía de…", "A lo mejor… / Puede que…", "Dudo que…", "Pero ahora sé que… Entonces…", "Me imagino que…"],
      lista: [
        t("Un dato seguro, separado de las conjeturas.", "A sure fact, kept apart from the guesses.", "Um dado certo, separado das suposições."),
        t("Tres grados de certeza: casi seguro, posible y poco probable.", "Three degrees of certainty: almost sure, possible and unlikely.", "Três graus de certeza: quase certo, possível e pouco provável."),
        t("Futuro o condicional de conjetura: «serían», «habrá sido».", "Future or conditional for guessing: «serían», «habrá sido».", "Futuro ou condicional de suposição: «serían», «habrá sido»."),
        t("El dato nuevo y cómo cambia tu hipótesis.", "The new fact and how it changes your hypothesis.", "O dado novo e como ele muda a sua hipótese.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
