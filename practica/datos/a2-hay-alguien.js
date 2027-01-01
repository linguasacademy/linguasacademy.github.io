/* Práctica autónoma · A2 · ¿Hay alguien? (adultos · alguien, algo, algún, ninguno) · contexto nuevo: un salón de clases después de las vacaciones · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a2-hay-alguien"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Al terminar, podrás decir qué hay y qué falta en un lugar, y quién estuvo allí.", "By the end, you'll be able to say what there is and what is missing in a place, and who was there.", "Ao terminar, você conseguirá dizer o que há e o que falta num lugar, e quem esteve lá."),
    repaso: [
      t("¿Hay alguien? No, no hay nadie.", "Is anyone there? No, there's nobody.", "Tem alguém? Não, não tem ninguém."),
      t("¿Falta algo? No, no falta nada.", "Is anything missing? No, nothing is missing.", "Falta alguma coisa? Não, não falta nada."),
      t("¿Tienes algún problema? No, ninguno.", "Do you have any problem? No, none.", "Você tem algum problema? Não, nenhum."),
      t("No veo ninguna silla rota.", "I don't see any broken chairs.", "Não vejo nenhuma cadeira quebrada."),
      t("Nadie contestó.", "Nobody answered.", "Ninguém respondeu.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Persona, cosa o una de varias? Pon cada frase en su grupo.", "Person, thing or one of several? Put each sentence in its group.", "Pessoa, coisa ou uma entre várias? Coloque cada frase no seu grupo."),
        grupos: [t("una persona", "a person", "uma pessoa"), t("una cosa", "a thing", "uma coisa"), t("una de varias", "one of several", "uma entre várias")],
        items: [
          { p: "Hay ___ en la puerta del salón.", k: 0, e: t("Una persona: «alguien» o «nadie».", "A person: «alguien» or «nadie».", "Uma pessoa: «alguien» ou «nadie».") },
          { p: "¿Tienes ___ lápiz azul?", k: 2, e: t("Una de varias: «algún», «alguna».", "One of several: «algún», «alguna».", "Uma entre várias: «algún», «alguna».") },
          { p: "Hay ___ escrito en el tablero.", k: 1, e: t("Una cosa: «algo» o «nada».", "A thing: «algo» or «nada».", "Uma coisa: «algo» ou «nada».") },
          { p: "___ dejó la ventana abierta.", k: 0, e: t("Una persona: «alguien» o «nadie».", "A person: «alguien» or «nadie».", "Uma pessoa: «alguien» ou «nadie».") },
          { p: "¿Quieres tomar ___ frío?", k: 1, e: t("Una cosa: «algo» o «nada».", "A thing: «algo» or «nada».", "Uma coisa: «algo» ou «nada».") },
          { p: "¿Hay ___ silla rota?", k: 2, e: t("Una de varias: «algún», «alguna».", "One of several: «algún», «alguna».", "Uma entre várias: «algún», «alguna».") },
          { p: "¿Conoces a ___ aquí?", k: 0, e: t("Una persona: «alguien» o «nadie».", "A person: «alguien» or «nadie».", "Uma pessoa: «alguien» ou «nadie».") },
          { p: "Tengo ___ en el zapato.", k: 1, e: t("Una cosa: «algo» o «nada».", "A thing: «algo» or «nada».", "Uma coisa: «algo» ou «nada».") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("El primer día después de vacaciones. Completa.", "The first day after the holidays. Complete.", "O primeiro dia depois das férias. Complete."),
        items: [
          { p: "La profe llega temprano: en el salón no hay ___.", k: ["nadie"], e: t("En español van dos: «no… nadie», «no… nada».", "Spanish uses two negatives: «no… nadie», «no… nada».", "Em espanhol vão os dois: «no… nadie», «no… nada»."), h: t("¿Personas? Cero.", "People? Zero.", "Pessoas? Zero.") },
          { p: "Está oscuro y no ve ___.", k: ["nada"], e: t("En español van dos: «no… nadie», «no… nada».", "Spanish uses two negatives: «no… nadie», «no… nada».", "Em espanhol vão os dois: «no… nadie», «no… nada»."), h: t("¿Cosas? Cero.", "Things? Zero.", "Coisas? Zero.") },
          { p: "En su mesa hay ___: una caja con un moño.", k: ["algo"], e: t("Una cosa: «algo» o «nada».", "A thing: «algo» or «nada».", "Uma coisa: «algo» ou «nada»."), h: t("Es una cosa.", "It is a thing.", "É uma coisa.") },
          { p: "La caja no tiene ___ nombre.", k: ["ningún", "ningun"], e: t("Cero, y siempre en singular: «ningún», «ninguna».", "Zero, and always singular: «ningún», «ninguna».", "Zero, e sempre no singular: «ningún», «ninguna»."), h: t("El nombre: cero.", "«El nombre»: zero.", "«El nombre»: zero.") },
          { p: "En el piso no ve ___ huella.", k: ["ninguna"], e: t("Cero, y siempre en singular: «ningún», «ninguna».", "Zero, and always singular: «ningún», «ninguna».", "Zero, e sempre no singular: «ningún», «ninguna»."), h: t("La huella: cero.", "«La huella»: zero.", "«La huella»: zero.") },
          { p: "Pregunta en la oficina: «¿___ entró a mi salón?».", k: ["alguien"], e: t("Una persona: «alguien» o «nadie».", "A person: «alguien» or «nadie».", "Uma pessoa: «alguien» ou «nadie»."), h: t("No sabe quién.", "She does not know who.", "Ela não sabe quem.") },
          { p: "«Yo no abrí la puerta y ___ más tiene la llave».", k: ["nadie"], e: t("Antes del verbo no lleva «no»: «Nadie tiene».", "Before the verb there is no «no»: «Nadie tiene».", "Antes do verbo não leva «no»: «Nadie tiene»."), h: t("Cero personas.", "Zero people.", "Zero pessoas.") },
          { p: "«¿Tienes ___ idea, Jaime?».", k: ["alguna"], e: t("Una de varias: «algún», «alguna».", "One of several: «algún», «alguna».", "Uma entre várias: «algún», «alguna»."), h: t("La idea.", "«La idea».", "«La idea».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("La caja misteriosa: elige, arma y completa.", "The mystery box: choose, build and complete.", "A caixa misteriosa: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Profe", "¿Quién trajo esta caja?"], ["Jaime", "No sé. Yo no vi a ___."]], o: [m("nada"), m("nadie"), m("alguien")], k: 1, e: t("Una persona: «alguien» o «nadie».", "A person: «alguien» or «nadie».", "Uma pessoa: «alguien» ou «nadie».") },
          { tipo: "elige", p: "La caja es muy pequeña y hace ruido: adentro hay ___.", o: [m("alguien"), m("algo"), m("ninguno")], k: 1, e: t("Una cosa: «algo» o «nada».", "A thing: «algo» or «nada».", "Uma coisa: «algo» ou «nada».") },
          { tipo: "ordena", p: t("La profe mira por la ventana.", "There is nobody in the yard.", "Não tem ninguém no pátio."), k: ["No hay nadie en el patio.", "En el patio no hay nadie."], x: ["alguien", "nada"], e: t("En español van dos: «no… nadie», «no… nada».", "Spanish uses two negatives: «no… nadie», «no… nada».", "Em espanhol vão os dois: «no… nadie», «no… nada».") },
          { tipo: "dialogo", l: [["Profe", "¿Hay alguna nota en la caja?"], ["Jaime", "No, no hay ___."]], o: [m("ninguna"), m("ninguno"), m("nadie")], k: 0, e: t("La nota: «ninguna».", "«La nota»: «ninguna».", "«La nota»: «ninguna».") },
          { tipo: "elige", p: "La profe busca, pero ___ estudiante sabe nada.", o: [m("ninguno"), m("ningún"), m("nadie")], k: 1, e: t("Antes de «estudiante»: «ningún».", "Before «estudiante»: «ningún».", "Antes de «estudiante»: «ningún».") },
          { tipo: "completa", p: "Tres estudiantes ríen. ¿Saben ___? (una cosa)", k: ["algo"], e: t("Una cosa: «algo» o «nada».", "A thing: «algo» or «nada».", "Uma coisa: «algo» ou «nada»."), h: t("Es una pregunta: no «nada».", "It is a question: not «nada».", "É uma pergunta: não «nada».") },
          { tipo: "ordena", p: t("Abren la caja: es una tortuga.", "Someone left a letter.", "Alguém deixou uma carta."), k: ["Alguien dejó una carta."], x: ["algo", "a"], e: t("Una persona: «alguien» o «nadie».", "A person: «alguien» or «nadie».", "Uma pessoa: «alguien» ou «nadie».") },
          { tipo: "elige", p: "La carta dice: «No tengo ___ jardín. ¿La cuidan ustedes?».", o: [m("alguno"), m("ningún"), m("ninguna")], k: 1, e: t("Cero, y siempre en singular: «ningún», «ninguna».", "Zero, and always singular: «ningún», «ninguna».", "Zero, e sempre no singular: «ningún», «ninguna».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Contesta que no, con la frase completa.", "Answer no, with the full sentence.", "Responda que não, com a frase completa."),
        items: [
          { p: "¿Hay alguien en la oficina?", k: ["No hay nadie en la oficina.", "No, no hay nadie en la oficina.", "En la oficina no hay nadie.", "No, en la oficina no hay nadie."], e: t("Una persona: «alguien» o «nadie».", "A person: «alguien» or «nadie».", "Uma pessoa: «alguien» ou «nadie»."), h: m("No hay…") },
          { p: "¿Falta algo?", k: ["No falta nada.", "No, no falta nada."], e: t("Una cosa: «algo» o «nada».", "A thing: «algo» or «nada».", "Uma coisa: «algo» ou «nada»."), h: m("No falta…") },
          { p: "¿Ves alguna silla rota?", k: ["No veo ninguna silla rota.", "No, no veo ninguna silla rota."], e: t("Cero, y siempre en singular: «ningún», «ninguna».", "Zero, and always singular: «ningún», «ninguna».", "Zero, e sempre no singular: «ningún», «ninguna»."), h: m("No veo…") },
          { p: "¿Tienes algún problema?", k: ["No tengo ningún problema.", "No, no tengo ningún problema."], e: t("Cero, y siempre en singular: «ningún», «ninguna».", "Zero, and always singular: «ningún», «ninguna».", "Zero, e sempre no singular: «ningún», «ninguna»."), h: m("No tengo…") },
          { p: "¿Alguien llamó ayer?", k: ["Nadie llamó ayer.", "No, nadie llamó ayer.", "No llamó nadie ayer.", "No, no llamó nadie ayer.", "Ayer no llamó nadie.", "No, ayer no llamó nadie.", "Ayer nadie llamó.", "No, ayer nadie llamó."], e: t("Una persona: «alguien» o «nadie».", "A person: «alguien» or «nadie».", "Uma pessoa: «alguien» ou «nadie»."), h: m("Nadie…") },
          { p: "¿Conoces a alguien en ese colegio?", k: ["No conozco a nadie en ese colegio.", "No, no conozco a nadie en ese colegio.", "En ese colegio no conozco a nadie.", "No, en ese colegio no conozco a nadie."], e: t("Con una persona, «a»: «a nadie».", "With a person, «a»: «a nadie».", "Com uma pessoa, «a»: «a nadie»."), h: m("No conozco a…") },
          { p: "¿Compraste algún libro?", k: ["No compré ningún libro.", "No, no compré ningún libro."], e: t("Cero, y siempre en singular: «ningún», «ninguna».", "Zero, and always singular: «ningún», «ninguna».", "Zero, e sempre no singular: «ningún», «ninguna»."), h: m("No compré…") },
          { p: "¿Oyes algo?", k: ["No oigo nada.", "No, no oigo nada."], e: t("Una cosa: «algo» o «nada».", "A thing: «algo» or «nada».", "Uma coisa: «algo» ou «nada»."), h: m("No oigo…") }
        ]
      }
    ],
    reto: {
      consigna: t("Vuelves a casa después de un viaje y algo cambió. Escribe a un vecino: qué hay, qué no hay y quién crees que estuvo allí. Pero no falta nada: di por qué es raro. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You come home after a trip and something has changed. Write to a neighbour: what there is, what there isn't and who you think was there. But nothing is missing: say why that is strange. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você volta para casa depois de uma viagem e algo mudou. Escreva a um vizinho: o que há, o que não há e quem você acha que esteve lá. Mas não falta nada: diga por que é estranho. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, creo que alguien…", "En la sala hay…, pero no hay ningún…", "No falta nada. Es raro porque…"],
      lista: [
        t("«Alguien» o «nadie».", "«Alguien» or «nadie».", "«Alguien» ou «nadie»."),
        t("«Ningún» o «ninguna» + cosa.", "«Ningún» or «ninguna» + thing.", "«Ningún» ou «ninguna» + coisa."),
        t("Por qué es raro.", "Why it is strange.", "Por que é estranho.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
