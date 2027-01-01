/* Práctica autónoma · A2 · Por eso llegué tarde (adultos · G22 porque, pero, por eso) · estilo libro (dic. 2026)
   Sopa de letras, empareja causa y resultado, mezcla de foto / sí o no / chat / armar, transforma (de «porque» a «por eso») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { horario: U("1730276649744-a2092d18cce0"), reloj: U("1739431035160-67b47e955e71"), fila: U("1643617526717-9a6d8716c1f7") };
  var A = {
    horario: t("Una mujer sola lee el horario en un paradero de bus", "A woman alone reading the timetable at a bus stop", "Uma mulher sozinha lê o horário num ponto de ônibus"),
    reloj: t("Las manos de una persona con un reloj", "A person's hands with a watch", "As mãos de uma pessoa com um relógio"),
    fila: t("Varias personas esperan en la calle junto a un bus", "Several people waiting in the street next to a bus", "Várias pessoas esperam na rua ao lado de um ônibus")
  };
  var V = function (s) {
    var o = [], base = [s, s.replace(/,/g, "")];
    base.forEach(function (b) { [b, b.replace(/[.]$/, "")].forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); });
    return o;
  };

  (window.PRACTICA = window.PRACTICA || {})["a2-por-eso-llegue-tarde"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "rutina",
    objetivo: t("Al terminar, podrás explicar por qué pasó algo y decir el resultado: llegué tarde porque había trancón; salí temprano, pero el bus no pasó; por eso tomé un taxi.", "By the end, you'll be able to explain why something happened and say the result: llegué tarde porque había trancón; salí temprano, pero el bus no pasó; por eso tomé un taxi.", "Ao terminar, você conseguirá explicar por que algo aconteceu e dizer o resultado: llegué tarde porque había trancón; salí temprano, pero el bus no pasó; por eso tomé un taxi."),
    repaso: [
      t("Llegué tarde porque había trancón.", "I was late because there was a traffic jam.", "Cheguei tarde porque havia engarrafamento."),
      t("Había trancón, por eso llegué tarde.", "There was a traffic jam, so I was late.", "Havia engarrafamento, por isso cheguei tarde."),
      t("Salí temprano, pero llegué tarde.", "I left early, but I was late.", "Saí cedo, mas cheguei tarde."),
      t("¿Por qué llegaste tarde?", "Why were you late?", "Por que você chegou tarde?"),
      t("Perdón, voy tarde.", "Sorry, I am running late.", "Desculpa, estou atrasado.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del tema.", "Find the words on this topic.", "Encontre as palavras do tema."),
        items: [
          { k: "paradero", g: t("aquí esperas el bus", "the bus stop", "o ponto de ônibus") },
          { k: "ascensor", g: t("sube y baja en un edificio", "the lift, the elevator", "o elevador") },
          { k: "excusa", g: t("lo que dices cuando llegas tarde", "the excuse", "a desculpa") },
          { k: "puntual", g: t("llega a tiempo", "punctual", "pontual") },
          { k: "avisar", g: t("decir algo antes", "to let someone know", "avisar") },
          { k: "esperar", g: t("estar en el paradero hasta que llega el bus", "to wait", "esperar") },
          { k: "despertador", g: t("suena en la mañana", "the alarm clock", "o despertador") },
          { k: "velocidad", g: t("kilómetros por hora", "the speed", "a velocidade") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada causa con su resultado.", "Match each cause with its result.", "Ligue cada causa ao seu resultado."),
        pares: [
          ["Había una obra en la calle,", m("por eso los carros iban despacio.")],
          ["No sonó el despertador,", m("por eso no me levanté.")],
          ["Llovía mucho,", m("por eso llevé abrigo.")],
          ["No había ascensor,", m("por eso subí caminando.")],
          ["El bus ya no estaba en el paradero,", m("por eso esperé otro bus.")],
          ["Tenía sueño,", m("por eso tomé café.")],
          ["No podía llegar a la reunión,", m("por eso avisé a mi jefe.")],
          ["No tenía hambre,", m("por eso no desayuné.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.fila, alt: A.fila, p: "Varias personas esperan en la calle.", k: 0, e: t("Sí: esperan junto a un bus.", "Yes: they are waiting next to a bus.", "Sim: esperam ao lado de um ônibus.") },
          { tipo: "dialogo", l: [["Jefe", "¿Por qué llegó tarde hoy?"], ["Daniela", "Llegué tarde ___ había trancón."]], o: [m("por eso"), m("porque"), m("pero")], k: 1, e: t("porque + la causa", "porque + la causa", "porque + la causa") },
          { tipo: "foto", p: "Una mujer lee el horario en el paradero.", f: [F.reloj, F.horario, F.fila], alt: [A.reloj, A.horario, A.fila], k: 1, e: t("Está sola en el paradero.", "She is alone at the bus stop.", "Ela está sozinha no ponto.") },
          { tipo: "ordena", p: t("Explicas que no desayunaste. La causa: era tarde.", "You explain that you had no breakfast. The cause: it was late.", "Você explica que não tomou café da manhã. A causa: era tarde."), k: ["No desayuné porque era tarde.", "Porque era tarde, no desayuné."], x: ["pero", "por"], e: t("porque + la causa", "porque + la causa", "porque + la causa") },
          { tipo: "vf", f: F.reloj, alt: A.reloj, p: "En la foto hay un despertador.", k: 1, e: t("No: hay un reloj en la mano.", "No: there is a watch on the wrist.", "Não: há um relógio no pulso.") },
          { tipo: "dialogo", l: [["Mateo", "Corrí mucho al paradero…"], ["Sofía", "Sí, ___ perdiste el bus."]], o: [m("pero"), m("porque"), m("por eso")], k: 0, e: t("pero + una idea diferente", "pero + una idea diferente", "pero + una idea diferente") },
          { tipo: "foto", p: "Una persona mira su reloj.", f: [F.fila, F.horario, F.reloj], alt: [A.fila, A.horario, A.reloj], k: 2, e: t("Mira la hora.", "The person is checking the time.", "Olha a hora.") },
          { tipo: "ordena", p: t("Llovía. El resultado: tomaste un taxi.", "It was raining. The result: you took a taxi.", "Chovia. O resultado: você pegou um táxi."), k: "Llovía, por eso tomé un taxi.", x: ["porque", "pero"], e: t("por eso + el resultado", "por eso + el resultado", "por eso + el resultado") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Di la misma idea con «por eso»: primero la causa y después el resultado.", "Say the same idea with «por eso»: first the cause and then the result.", "Diga a mesma ideia com «por eso»: primeiro a causa e depois o resultado."),
        items: [
          { p: "No fui a la reunión porque estaba enfermo. →", k: V("Estaba enfermo, por eso no fui a la reunión.").concat(V("Estaba enfermo y por eso no fui a la reunión.")), e: m("causa + por eso + resultado"), h: m("Estaba enfermo, por eso…") },
          { p: "Compré un despertador porque siempre llego tarde. →", k: V("Siempre llego tarde, por eso compré un despertador.").concat(V("Siempre llego tarde y por eso compré un despertador.")), e: m("causa + por eso + resultado"), h: m("Siempre llego tarde, por eso…") },
          { p: "Salí temprano porque tenía una cita. →", k: V("Tenía una cita, por eso salí temprano.").concat(V("Tenía una cita y por eso salí temprano.")), e: m("causa + por eso + resultado"), h: m("Tenía una cita, por eso…") },
          { p: "Me fui a pie porque no pasaba el bus. →", k: V("No pasaba el bus, por eso me fui a pie.").concat(V("No pasaba el bus y por eso me fui a pie.")), e: m("causa + por eso + resultado"), h: m("No pasaba el bus, por eso…") },
          { p: "Llamé a mi jefe porque no podía llegar a tiempo. →", k: V("No podía llegar a tiempo, por eso llamé a mi jefe.").concat(V("No podía llegar a tiempo y por eso llamé a mi jefe.")), e: m("causa + por eso + resultado"), h: m("No podía llegar a tiempo, por eso…") },
          { p: "Tomé café porque tenía sueño. →", k: V("Tenía sueño, por eso tomé café.").concat(V("Tenía sueño y por eso tomé café.")), e: m("causa + por eso + resultado"), h: m("Tenía sueño, por eso…") },
          { p: "Subí caminando porque no había ascensor. →", k: V("No había ascensor, por eso subí caminando.").concat(V("No había ascensor y por eso subí caminando.")), e: m("causa + por eso + resultado"), h: m("No había ascensor, por eso…") },
          { p: "Corrí porque era tarde. →", k: V("Era tarde, por eso corrí.").concat(V("Era tarde y por eso corrí.")), e: m("causa + por eso + resultado"), h: m("Era tarde, por eso…") }
        ]
      }
    ],
    reto: {
      consigna: t("Ayer llegaste tarde a una cita importante. Escribe un mensaje para pedir perdón y explicar por qué. Pero hay un problema: la otra persona ya no cree en tu primera excusa, porque es la tercera vez este mes. Dale una causa nueva y di qué vas a hacer la próxima vez. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Yesterday you were late for an important appointment. Write a message to say sorry and explain why. But there is a problem: the other person no longer believes your first excuse, because it is the third time this month. Give a new cause and say what you are going to do next time. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Ontem você chegou tarde a um encontro importante. Escreva uma mensagem para pedir desculpas e explicar por quê. Mas há um problema: a outra pessoa já não acredita na sua primeira desculpa, porque é a terceira vez neste mês. Dê uma causa nova e diga o que vai fazer na próxima vez. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Perdón, llegué tarde porque…", "Salí temprano, pero…", "Por eso…", "La próxima vez voy a…"],
      lista: [
        t("Explicas la causa con «porque».", "You explain the cause with «porque».", "Você explica a causa com «porque»."),
        t("Usas «pero» y «por eso».", "You use «pero» and «por eso».", "Você usa «pero» e «por eso»."),
        t("Dices qué vas a hacer la próxima vez.", "You say what you are going to do next time.", "Você diz o que vai fazer na próxima vez.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
