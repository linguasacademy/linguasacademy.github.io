/* Práctica autónoma · A1 · Tú empiezas (adultos · G7 verbos que cambian la vocal) · contexto nuevo: clase de baile de los martes · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a1-tu-empiezas"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "rutina",
    objetivo: t("Al terminar, podrás contar una actividad de tu semana con verbos como empezar, poder, volver y pedir.", "By the end, you'll be able to talk about an activity in your week with verbs like empezar, poder, volver and pedir.", "Ao terminar, você conseguirá contar uma atividade da sua semana com verbos como empezar, poder, volver e pedir."),
    repaso: [
      t("empezar: empiezo, empiezas, empieza, empezamos, empiezan", "empezar: I start, you start, he/she starts, we start, they start", "empezar: eu começo, você começa, ele começa, nós começamos, eles começam"),
      t("poder: puedo, puedes, puede, podemos, pueden", "poder: I can, you can, he/she can, we can, they can", "poder: eu posso, você pode, ele pode, nós podemos, eles podem"),
      t("pedir: pido, pides, pide, pedimos, piden", "pedir: I ask for, you ask for, he/she asks for, we ask for, they ask for", "pedir: eu peço, você pede, ele pede, nós pedimos, eles pedem"),
      t("jugar: juego, juegas, juega, jugamos, juegan", "jugar: I play, you play, he/she plays, we play, they play", "jugar: eu jogo, você joga, ele joga, nós jogamos, eles jogam"),
      t("Con «nosotros» no cambia: empezamos, podemos, pedimos.", "No change with «nosotros»: empezamos, podemos, pedimos.", "Com «nosotros» não muda: empezamos, podemos, pedimos.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Cómo cambia el verbo? Pon cada frase en su grupo.", "How does the verb change? Put each sentence in its group.", "Como o verbo muda? Coloque cada frase no seu grupo."),
        grupos: [m("e → ie"), m("o → ue"), m("e → i")],
        items: [
          { p: "Las vecinas quieren bailar.", k: 0, e: t("e → ie: «empezar, empiezo».", "e → ie: «empezar, empiezo».", "e → ie: «empezar, empiezo».") },
          { p: "No encuentro mis zapatos.", k: 1, e: t("o → ue: «poder, puedo».", "o → ue: «poder, puedo».", "o → ue: «poder, puedo».") },
          { p: "El profe repite el paso.", k: 2, e: t("e → i: «pedir, pido».", "e → i: «pedir, pido».", "e → i: «pedir, pido».") },
          { p: "La clase cuesta poco.", k: 1, e: t("o → ue: «poder, puedo».", "o → ue: «poder, puedo».", "o → ue: «poder, puedo».") },
          { p: "Prefiero la salsa.", k: 0, e: t("e → ie: «empezar, empiezo».", "e → ie: «empezar, empiezo».", "e → ie: «empezar, empiezo».") },
          { p: "Lina sirve agua para todos.", k: 2, e: t("e → i: «pedir, pido».", "e → i: «pedir, pido».", "e → i: «pedir, pido».") },
          { p: "Cierran el salón a las diez.", k: 0, e: t("e → ie: «empezar, empiezo».", "e → ie: «empezar, empiezo».", "e → ie: «empezar, empiezo».") },
          { p: "Muestra el paso otra vez.", k: 1, e: t("o → ue: «poder, puedo».", "o → ue: «poder, puedo».", "o → ue: «poder, puedo».") }
        ]
      },
      {
        tipo: "crucigrama",
        consigna: t("Escribe cada verbo en presente.", "Write each verb in the present tense.", "Escreva cada verbo no presente."),
        items: [
          { k: "vuelvo", c: "yo · volver" },
          { k: "empieza", c: "la clase · empezar" },
          { k: "duermen", c: "ellos · dormir" },
          { k: "puedes", c: "tú · poder" },
          { k: "pide", c: "Lina · pedir" },
          { k: "juegan", c: "las niñas · jugar" },
          { k: "piensas", c: "tú · pensar" },
          { k: "pierdo", c: "yo · perder" }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Los martes de baile. Escribe el verbo en presente.", "Dance Tuesdays. Write the verb in the present tense.", "As terças de dança. Escreva o verbo no presente."),
        items: [
          { p: "(empezar) La clase de salsa ___ a las siete.", k: ["empieza"], e: m("ella → empieza"), h: m("emp…") },
          { p: "(poder) Lina y yo ___ ir a pie.", k: ["podemos"], e: t("Con «nosotros» no cambia: «podemos».", "With «nosotros» it does not change: «podemos».", "Com «nosotros» não muda: «podemos»."), h: t("Lina y yo = nosotros.", "Lina y yo = nosotros.", "Lina y yo = nosotros.") },
          { p: "(querer) Lina ___ aprender un paso nuevo.", k: ["quiere"], e: m("ella → quiere"), h: m("qu…") },
          { p: "(perder) Yo siempre ___ el ritmo.", k: ["pierdo"], e: m("yo → pierdo"), h: m("p…") },
          { p: "(pedir) Al final, Lina ___ un jugo.", k: ["pide"], e: m("ella → pide"), h: t("e → i", "e → i", "e → i") },
          { p: "(volver) Nosotras ___ a casa a las nueve.", k: ["volvemos"], e: t("Con «nosotros» no cambia: «volvemos».", "With «nosotros» it does not change: «volvemos».", "Com «nosotros» não muda: «volvemos»."), h: t("¿Cambia con «nosotras»?", "Does it change with «nosotras»?", "Muda com «nosotras»?") },
          { p: "(dormir) Esa noche yo ___ muy bien.", k: ["duermo"], e: m("yo → duermo"), h: m("d…") },
          { p: "(almorzar) Los miércoles, ellas ___ juntas.", k: ["almuerzan"], e: m("ellas → almuerzan"), h: m("alm…") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase en presente.", "Write the sentence in the present tense.", "Escreva a frase no presente."),
        items: [
          { p: "yo · empezar a las seis", k: ["Empiezo a las seis.", "Yo empiezo a las seis."], e: m("yo → empiezo"), h: m("Emp…") },
          { p: "mis amigos · querer bailar", k: ["Mis amigos quieren bailar."], e: m("ellos → quieren"), h: m("Mis amigos qu…") },
          { p: "nosotros · volver tarde", k: ["Volvemos tarde.", "Nosotros volvemos tarde."], e: t("Con «nosotros» no cambia: «volvemos».", "With «nosotros» it does not change: «volvemos».", "Com «nosotros» não muda: «volvemos»."), h: m("V…") },
          { p: "tú · poder venir el martes", k: ["Puedes venir el martes.", "Tú puedes venir el martes.", "El martes puedes venir."], e: m("tú → puedes"), h: m("P…") },
          { p: "mi mamá · dormir ocho horas", k: ["Mi mamá duerme ocho horas."], e: m("ella → duerme"), h: m("Mi mamá d…") },
          { p: "yo · pedir un café", k: ["Pido un café.", "Yo pido un café."], e: m("yo → pido"), h: m("P…") },
          { p: "nosotros · jugar los sábados", k: ["Jugamos los sábados.", "Nosotros jugamos los sábados.", "Los sábados jugamos.", "Los sábados nosotros jugamos."], e: t("Con «nosotros» no cambia: «jugamos».", "With «nosotros» it does not change: «jugamos».", "Com «nosotros» não muda: «jugamos»."), h: m("J…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo quiere ir contigo a una clase esta semana. Dile qué clase es, a qué hora empieza y a qué hora vuelves. Pero el martes no puedes: propón otro día. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend wants to go to a class with you this week. Say what class it is, when it starts and when you get back. But you can't on Tuesday: suggest another day. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo quer ir com você a uma aula esta semana. Diga que aula é, a que horas começa e a que horas você volta. Mas na terça você não pode: sugira outro dia. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["La clase de… empieza a las…", "Vuelvo a casa a las…", "El martes no puedo, pero el…"],
      lista: [
        t("A qué hora empieza.", "What time it starts.", "A que horas começa."),
        t("A qué hora vuelves.", "What time you get back.", "A que horas você volta."),
        t("Qué día no puedes y qué día sí.", "Which day you can't and which day you can.", "Que dia você não pode e que dia pode.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
