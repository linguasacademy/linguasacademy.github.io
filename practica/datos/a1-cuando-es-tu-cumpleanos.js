/* Práctica autónoma · A1 · ¿Cuándo es tu cumpleaños? (adultos · Base P7 días, meses y fechas) · estilo libro (dic. 2026)
   Crucigrama de días y meses, empareja (fecha en números y en palabras), mezcla de foto / sí o no / chat / armar, transforma (de 8/3 a «el 8 de marzo») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { velas: U("1607482369189-a53b6e71fa48"), regalo: U("1512909006721-3d6018887383"), oficina: U("1758520144623-65998e96a7d8") };
  var A = {
    velas: t("Velas de colores en una torta", "Coloured candles on a cake", "Velas coloridas num bolo"),
    regalo: t("Una persona muestra un regalo", "A person holding out a present", "Uma pessoa mostra um presente"),
    oficina: t("Compañeros con gorros de fiesta en una oficina", "Colleagues in party hats in an office", "Colegas com chapéus de festa num escritório")
  };
  var V = function (s) { return ["el " + s, "El " + s, s]; };

  (window.PRACTICA = window.PRACTICA || {})["a1-cuando-es-tu-cumpleanos"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "numeros",
    objetivo: t("Al terminar, podrás decir y preguntar fechas: tu cumpleaños, el día de hoy y el día de una fiesta.", "By the end, you'll be able to say and ask about dates: your birthday, today's date and the day of a party.", "Ao terminar, você conseguirá dizer e perguntar datas: o seu aniversário, o dia de hoje e o dia de uma festa."),
    repaso: [
      t("¿Cuándo es tu cumpleaños?", "When is your birthday?", "Quando é o seu aniversário?"),
      t("Es el 8 de marzo.", "It's on 8 March.", "É dia 8 de março."),
      t("¿Qué fecha es hoy?", "What's the date today?", "Que data é hoje?"),
      t("Hoy es martes, 3 de febrero.", "Today is Tuesday, 3 February.", "Hoje é terça, 3 de fevereiro."),
      t("en marzo, el viernes", "in March, on Friday", "em março, na sexta")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de los días y los meses.", "Complete the days and months crossword.", "Complete as palavras cruzadas dos dias e dos meses."),
        items: [
          { k: "martes", c: "El día después del lunes." },
          { k: "jueves", c: "El día antes del viernes." },
          { k: "viernes", c: "El día después del jueves." },
          { k: "domingo", c: "El día antes del lunes." },
          { k: "enero", c: "El primer mes del año." },
          { k: "marzo", c: "El mes número 3." },
          { k: "julio", c: "El mes después de junio." },
          { k: "agosto", c: "El mes número 8." }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada fecha con sus palabras.", "Match each date with its words.", "Una cada data com as suas palavras."),
        pares: [
          ["8/3", m("el 8 de marzo")],
          ["20/7", m("el 20 de julio")],
          ["1/5", m("el primero de mayo")],
          ["25/12", m("el 25 de diciembre")],
          ["14/2", m("el 14 de febrero")],
          ["31/10", m("el 31 de octubre")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.velas, alt: A.velas, p: "En la foto hay una torta de cumpleaños.", k: 0, e: t("Sí: una torta con velas.", "Yes: a cake with candles.", "Sim: um bolo com velas.") },
          { tipo: "dialogo", l: [["Lina", "Óscar, ¿cuándo es tu cumpleaños?"], ["Óscar", "Mi cumpleaños es ___ 8 de marzo."]], o: [m("el"), m("en"), m("de")], k: 0, e: m("Es el 8 de marzo.") },
          { tipo: "foto", p: "Aquí hay un regalo.", f: [F.velas, F.regalo, F.oficina], alt: [A.velas, A.regalo, A.oficina], k: 1, e: t("Un regalo de cumpleaños.", "A birthday present.", "Um presente de aniversário.") },
          { tipo: "ordena", p: t("Di tu cumpleaños: 20/7.", "Say your birthday: 20/7.", "Diga o seu aniversário: 20/7."), k: ["Mi cumpleaños es el 20 de julio.", "El 20 de julio es mi cumpleaños."], x: ["en", "del"], e: m("el 20 de julio") },
          { tipo: "dialogo", l: [["Óscar", "Lina, ¿qué fecha es hoy?"], ["Lina", "Hoy es martes, 3 ___ febrero."]], o: [m("en"), m("de"), m("el")], k: 1, e: m("3 de febrero") },
          { tipo: "vf", f: F.oficina, alt: A.oficina, p: "Los compañeros están en un parque.", k: 1, e: t("No: están en una oficina.", "No: they are in an office.", "Não: estão num escritório.") },
          { tipo: "ordena", p: t("Pregunta por el cumpleaños de Marta.", "Ask about Marta's birthday.", "Pergunte pelo aniversário da Marta."), k: "¿Cuándo es el cumpleaños de Marta?", x: ["Dónde", "en"], e: m("¿Cuándo es el cumpleaños de Marta?") },
          { tipo: "dialogo", l: [["Lina", "¿Tu cumpleaños es en noviembre?"], ["Óscar", "No, mi cumpleaños es ___ marzo."]], o: [m("de"), m("el"), m("en")], k: 2, e: m("Es en marzo.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la fecha con el mes en palabras.", "Write the date with the month in words.", "Escreva a data com o mês por extenso."),
        items: [
          { p: "9/6", k: V("9 de junio"), e: m("el 9 de junio"), h: m("el 9 de…") },
          { p: "16/9", k: V("16 de septiembre"), e: m("el 16 de septiembre"), h: m("el 16 de…") },
          { p: "24/11", k: V("24 de noviembre"), e: m("el 24 de noviembre"), h: m("el 24 de…") },
          { p: "1/3", k: V("primero de marzo").concat(V("1 de marzo")), e: m("el primero de marzo"), h: m("el primero de…") },
          { p: "5/5", k: V("5 de mayo"), e: m("el 5 de mayo"), h: m("el 5 de…") },
          { p: "18/10", k: V("18 de octubre"), e: m("el 18 de octubre"), h: m("el 18 de…") },
          { p: "23/1", k: V("23 de enero"), e: m("el 23 de enero"), h: m("el 23 de…") },
          { p: "30/4", k: V("30 de abril"), e: m("el 30 de abril"), h: m("el 30 de…") }
        ]
      }
    ],
    reto: {
      consigna: t("Haces el calendario de tu familia o de tus amigos. Escribe tres fechas: tu cumpleaños y dos más. Pero una fiesta no puede ser el día del cumpleaños: escribe el día y la fecha de la fiesta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are making a calendar for your family or friends. Write three dates: your birthday and two more. But one party can't be on the birthday itself: write the day and date of the party. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você faz o calendário da sua família ou dos seus amigos. Escreva três datas: o seu aniversário e mais duas. Mas uma festa não pode ser no dia do aniversário: escreva o dia e a data da festa. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Mi cumpleaños es el…", "El cumpleaños de… es en…", "La fiesta es el…"],
      lista: [
        t("Tres fechas con día y mes.", "Three dates with day and month.", "Três datas com dia e mês."),
        t("«El» antes del número y «de» antes del mes.", "«El» before the number and «de» before the month.", "«El» antes do número e «de» antes do mês."),
        t("Un día de la semana.", "A day of the week.", "Um dia da semana.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
