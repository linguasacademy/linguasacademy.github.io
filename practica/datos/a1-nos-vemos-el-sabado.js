/* Práctica autónoma · A1 · ¿Nos vemos el sábado? (adultos · S5 hora, días y citas) · estilo libro (dic. 2026)
   Empareja la hora, clasifica (invitar / aceptar / decir que no), mezcla de foto / sí o no / chat / armar, transforma (agenda → cita) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { picnic: U("1758275557159-e83a257c52f4"), celular: U("1653762379954-8943c787e78b"), velas: U("1504196548992-fcf6354ee1b2"), sofa: U("1758874384827-cffa6ec6e2d3"), selfi: U("1758274533800-6a5fe97f53f6") };
  var A = {
    picnic: t("Amigos en un picnic con una guitarra", "Friends at a picnic with a guitar", "Amigos num piquenique com um violão"),
    celular: t("Una mujer mira su celular en una mesa", "A woman looks at her phone at a table", "Uma mulher olha o celular numa mesa"),
    velas: t("Velas encendidas en la oscuridad", "Lit candles in the dark", "Velas acesas no escuro"),
    sofa: t("Una mujer escribe en el celular en el sofá", "A woman types on her phone on the sofa", "Uma mulher digita no celular no sofá"),
    selfi: t("Cuatro amigas se toman una selfi", "Four friends take a selfie", "Quatro amigas tiram uma selfie")
  };

  (window.PRACTICA = window.PRACTICA || {})["a1-nos-vemos-el-sabado"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás quedar con alguien: decir el día y la hora, aceptar y decir que no con cortesía.", "By the end, you'll be able to make plans with someone: say the day and time, accept and say no politely.", "Ao terminar, você conseguirá combinar com alguém: dizer o dia e a hora, aceitar e dizer não com educação."),
    repaso: [
      t("¿Nos vemos el sábado? · ¿Te parece a las cinco?", "Shall we meet on Saturday? · Is five OK for you?", "Nos vemos no sábado? · Pode ser às cinco?"),
      t("¡Listo! · Perfecto. Nos vemos.", "Great! · Perfect. See you.", "Combinado! · Perfeito. Até lá."),
      t("No puedo, tengo clase. ¿Qué tal el domingo?", "I can't, I have class. What about Sunday?", "Não posso, tenho aula. Que tal domingo?"),
      t("Es la una. · Son las tres y media. · A las cinco y cuarto.", "It's one. · It's half past three. · At quarter past five.", "É uma hora. · São três e meia. · Às cinco e quinze."),
      t("el sábado (este) · los sábados (todos)", "on Saturday (this one) · on Saturdays (every)", "no sábado (este) · aos sábados (todos)")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une la hora con sus palabras.", "Match the time with its words.", "Ligue a hora com as palavras."),
        pares: [
          ["1:00", m("Es la una.")],
          ["3:30", m("Son las tres y media.")],
          ["5:15", m("Son las cinco y cuarto.")],
          ["12:00", m("Son las doce.")],
          ["7:30", m("Son las siete y media.")],
          ["1:15", m("Es la una y cuarto.")]
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Invitas, dices que sí o dices que no? Pon cada frase en su grupo.", "Are you inviting, saying yes or saying no? Put each phrase in its group.", "Você convida, diz sim ou diz não? Coloque cada frase no seu grupo."),
        grupos: [t("Invitas", "You invite", "Você convida"), t("Dices que sí", "You say yes", "Você diz sim"), t("Dices que no", "You say no", "Você diz não")],
        items: [
          { p: "¿Nos vemos el viernes?", k: 0, e: t("Una pregunta con día: invitas.", "A question with a day: you invite.", "Uma pergunta com dia: você convida.") },
          { p: "¡Listo!", k: 1, e: t("En Colombia: sí, de acuerdo.", "In Colombia: yes, OK.", "Na Colômbia: sim, combinado.") },
          { p: "No puedo, tengo trabajo.", k: 2, e: t("«No puedo» + la razón.", "«No puedo» + the reason.", "«No puedo» + o motivo.") },
          { p: "¿Vamos al cine el sábado?", k: 0, e: t("«¿Vamos…?» es invitar.", "«¿Vamos…?» is an invitation.", "«¿Vamos…?» é um convite.") },
          { p: "Lo siento, el domingo no puedo.", k: 2, e: t("«Lo siento» y «no puedo»: dices que no.", "«Lo siento» and «no puedo»: you say no.", "«Lo siento» e «no puedo»: você diz não.") },
          { p: "Perfecto. Nos vemos.", k: 1, e: t("Aceptas el plan.", "You accept the plan.", "Você aceita o plano.") },
          { p: "¿Te parece a las seis?", k: 0, e: t("Propones una hora.", "You suggest a time.", "Você propõe uma hora.") },
          { p: "Sí, claro, a las seis.", k: 1, e: t("«Sí, claro»: aceptas.", "«Sí, claro»: you accept.", "«Sí, claro»: você aceita.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.picnic, alt: A.picnic, p: "Los amigos están en un parque.", k: 0, e: t("Sí: hay pasto, árboles y un mantel.", "Yes: there is grass, trees and a blanket.", "Sim: tem grama, árvores e uma toalha.") },
          { tipo: "dialogo", l: [["Lina", "¿Nos vemos el sábado?"], ["Pablo", "El sábado no ___. ¿Qué tal el domingo?"]], o: [m("puedo"), m("parece"), m("vemos")], k: 0, e: t("Para decir que no: «no puedo».", "To say no: «no puedo».", "Para dizer não: «no puedo».") },
          { tipo: "foto", p: "No hay luz. La gente usa velas.", f: [F.picnic, F.velas, F.sofa], alt: [A.picnic, A.velas, A.sofa], k: 1, e: t("Las velas dan luz.", "Candles give light.", "As velas dão luz.") },
          { tipo: "ordena", p: t("Propones las cinco.", "You suggest five o'clock.", "Você propõe as cinco."), k: ["¿Te parece a las cinco?", "¿A las cinco te parece?"], x: ["en", "es"], e: t("«a las» + la hora.", "«a las» + the time.", "«a las» + a hora.") },
          { tipo: "vf", f: F.velas, alt: A.velas, p: "Es de día y hay mucha luz.", k: 1, e: t("No: está oscuro y hay velas.", "No: it's dark and there are candles.", "Não: está escuro e há velas.") },
          { tipo: "foto", p: "Cuatro amigas se toman una selfi.", f: [F.celular, F.velas, F.selfi], alt: [A.celular, A.velas, A.selfi], k: 2, e: t("Una amiga tiene el celular arriba.", "One friend holds the phone up.", "Uma amiga segura o celular no alto.") },
          { tipo: "ordena", p: t("Invitas a un amigo para el domingo.", "You invite a friend for Sunday.", "Você convida um amigo para domingo."), k: ["¿Nos vemos el domingo?", "¿El domingo nos vemos?"], x: ["en", "los"], e: t("«el domingo»: este domingo, sin «en».", "«el domingo»: this Sunday, no «en».", "«el domingo»: este domingo, sem «en».") },
          { tipo: "dialogo", l: [["Juan", "¿Te parece a las once en el parque?"], ["Sara", "¡___! Nos vemos."]], o: [m("Listo"), m("No puedo"), m("Temprano")], k: 0, e: t("«¡Listo!»: sí, de acuerdo.", "«¡Listo!»: yes, OK.", "«¡Listo!»: sim, combinado.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Mira la agenda y escribe la cita: «Nos vemos el… a las…».", "Look at the diary and write the plan: «Nos vemos el… a las…».", "Olhe a agenda e escreva o encontro: «Nos vemos el… a las…»."),
        items: [
          { p: "sábado · 5:00", k: ["Nos vemos el sábado a las cinco.", "Nos vemos el sábado a las cinco"], e: t("el sábado + a las cinco", "el sábado + a las cinco", "el sábado + a las cinco"), h: t("Nos vemos el sábado a las…", "Nos vemos el sábado a las…", "Nos vemos el sábado a las…") },
          { p: "domingo · 1:00", k: ["Nos vemos el domingo a la una.", "Nos vemos el domingo a la una"], e: t("1:00 → a la una", "1:00 → a la una", "1:00 → a la una"), h: t("Nos vemos el domingo a la…", "Nos vemos el domingo a la…", "Nos vemos el domingo a la…") },
          { p: "viernes · 7:30", k: ["Nos vemos el viernes a las siete y media.", "Nos vemos el viernes a las siete y media"], e: t("7:30 → a las siete y media", "7:30 → a las siete y media", "7:30 → a las siete y media"), h: t("Nos vemos el viernes a las siete y…", "Nos vemos el viernes a las siete y…", "Nos vemos el viernes a las siete y…") },
          { p: "lunes · 4:15", k: ["Nos vemos el lunes a las cuatro y cuarto.", "Nos vemos el lunes a las cuatro y cuarto"], e: t("4:15 → a las cuatro y cuarto", "4:15 → a las cuatro y cuarto", "4:15 → a las cuatro y cuarto"), h: t("Nos vemos el lunes a las cuatro y…", "Nos vemos el lunes a las cuatro y…", "Nos vemos el lunes a las cuatro y…") },
          { p: "miércoles · 10:00", k: ["Nos vemos el miércoles a las diez.", "Nos vemos el miércoles a las diez"], e: t("el miércoles + a las diez", "el miércoles + a las diez", "el miércoles + a las diez"), h: t("Nos vemos el miércoles a…", "Nos vemos el miércoles a…", "Nos vemos el miércoles a…") },
          { p: "jueves · 1:30", k: ["Nos vemos el jueves a la una y media.", "Nos vemos el jueves a la una y media"], e: t("1:30 → a la una y media", "1:30 → a la una y media", "1:30 → a la una y media"), h: t("Nos vemos el jueves a la…", "Nos vemos el jueves a la…", "Nos vemos el jueves a la…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escríbele a un amigo: invítalo a un plan el sábado, con la hora y el lugar. Él te responde: «El sábado no puedo, tengo trabajo». Propón otro día y otra hora. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write to a friend: invite them to a plan on Saturday, with the time and the place. They answer: «El sábado no puedo, tengo trabajo». Suggest another day and time. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva a um amigo: convide-o para um plano no sábado, com a hora e o lugar. Ele responde: «El sábado no puedo, tengo trabajo». Proponha outro dia e outra hora. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola. ¿Nos vemos el sábado en…?", "¿Te parece a las…?", "Entonces, ¿qué tal el…?"],
      lista: [
        t("Invitas con «¿Nos vemos…?» o «¿Vamos…?» y dices el lugar.", "You invite with «¿Nos vemos…?» or «¿Vamos…?» and say the place.", "Você convida com «¿Nos vemos…?» ou «¿Vamos…?» e diz o lugar."),
        t("Una hora: «a la una», «a las…».", "A time: «a la una», «a las…».", "Uma hora: «a la una», «a las…»."),
        t("Otro día, porque tu amigo no puede el sábado.", "Another day, because your friend can't on Saturday.", "Outro dia, porque seu amigo não pode no sábado.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
