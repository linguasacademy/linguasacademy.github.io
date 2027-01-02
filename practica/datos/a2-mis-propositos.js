/* Práctica autónoma · A2 · El año que viene… (adultos · G16 futuro) · estilo libro (dic. 2026)
   Crucigrama de los verbos diferentes, clasifica en tres tiempos, mezcla de foto / sí o no / chat / armar, transforma (del plan a la promesa) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { uvas: U("1737099904471-3d32112e00d7"), amigos: U("1758523981460-68f9abc114f4"), cuaderno: U("1761322572550-967ea8c0bfd9") };
  var A = {
    uvas: t("Uvas verdes en una copa amarilla sobre una mesa de madera", "Green grapes in a yellow cup on a wooden table", "Uvas verdes numa taça amarela sobre uma mesa de madeira"),
    amigos: t("Un grupo de amigos celebra de noche con luces de bengala", "A group of friends celebrating at night with sparklers", "Um grupo de amigos comemora à noite com velas de faísca"),
    cuaderno: t("Un cuaderno abierto con un lápiz sobre un escritorio", "An open notebook with a pencil on a desk", "Um caderno aberto com um lápis sobre uma escrivaninha")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a2-mis-propositos"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás contar tus propósitos y hacer promesas: el año que viene viajaré, ahorraré y haré más ejercicio.", "By the end, you'll be able to tell your resolutions and make promises: el año que viene viajaré, ahorraré y haré más ejercicio.", "Ao terminar, você conseguirá contar os seus propósitos e fazer promessas: el año que viene viajaré, ahorraré y haré más ejercicio."),
    repaso: [
      t("El año que viene viajaré.", "Next year I will travel.", "No ano que vem viajarei."),
      t("Haré más ejercicio.", "I will exercise more.", "Farei mais exercício."),
      t("Si ahorro, viajaré.", "If I save, I will travel.", "Se eu economizar, viajarei."),
      t("Tendré más tiempo.", "I will have more time.", "Terei mais tempo."),
      t("Voy a dejar de fumar.", "I am going to quit smoking.", "Vou parar de fumar.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con el futuro de «nosotros».", "Complete the crossword with the «nosotros» future.", "Complete as palavras cruzadas com o futuro de «nosotros»."),
        items: [
          { k: "tendremos", c: "tener, nosotros" },
          { k: "haremos", c: "hacer, nosotros" },
          { k: "podremos", c: "poder, nosotros" },
          { k: "saldremos", c: "salir, nosotros" },
          { k: "vendremos", c: "venir, nosotros" },
          { k: "diremos", c: "decir, nosotros" },
          { k: "pondremos", c: "poner, nosotros" },
          { k: "viajaremos", c: "viajar, nosotros" }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Ya pasó, pasa ahora o pasará? Pon cada frase en su grupo.", "Did it happen, does it happen now or will it happen? Put each sentence in its group.", "Já aconteceu, acontece agora ou vai acontecer? Coloque cada frase no seu grupo."),
        grupos: [t("Ya pasó", "It happened", "Já aconteceu"), t("Ahora", "Now", "Agora"), t("Pasará", "It will happen", "Vai acontecer")],
        items: [
          { p: "Viajaré a la costa.", k: 2, e: m("viajaré: futuro") },
          { p: "Viajé a la costa.", k: 0, e: m("viajé: pasado") },
          { p: "Ahorro un poco cada mes.", k: 1, e: m("ahorro: presente") },
          { p: "Tendremos una casa nueva.", k: 2, e: m("tendremos: futuro") },
          { p: "Hice mucho ejercicio.", k: 0, e: m("hice: pasado") },
          { p: "Comemos doce uvas.", k: 1, e: m("comemos: presente") },
          { p: "Mi hermano vendrá en junio.", k: 2, e: m("vendrá: futuro") },
          { p: "Ella cambió de trabajo.", k: 0, e: m("cambió: pasado") },
          { p: "Hago una fiesta en mi casa.", k: 1, e: m("hago: presente") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.uvas, alt: A.uvas, p: "Las uvas son verdes.", k: 0, e: t("Sí: son uvas verdes.", "Yes: they are green grapes.", "Sim: são uvas verdes.") },
          { tipo: "dialogo", l: [["Ana", "¿Qué harás el año que viene?"], ["Leo", "___ a manejar."]], o: [m("Aprendí"), m("Aprenderé"), m("Aprendo")], k: 1, e: t("el año que viene → aprenderé", "el año que viene → aprenderé", "el año que viene → aprenderé") },
          { tipo: "foto", p: "Unos amigos celebran de noche.", f: [F.cuaderno, F.uvas, F.amigos], alt: [A.cuaderno, A.uvas, A.amigos], k: 2, e: t("Celebran con luces.", "They celebrate with lights.", "Comemoram com luzes.") },
          { tipo: "ordena", p: t("Dices que el año que viene harás más ejercicio.", "You say that next year you will exercise more.", "Você diz que no ano que vem fará mais exercício."), k: ["El año que viene haré más ejercicio.", "Haré más ejercicio el año que viene."], x: ["hice", "haceré"], e: t("hacer → haré", "hacer → haré", "hacer → haré") },
          { tipo: "vf", f: F.cuaderno, alt: A.cuaderno, p: "En el cuaderno hay muchas frases.", k: 1, e: t("No: el cuaderno no tiene nada escrito.", "No: the notebook has nothing written in it.", "Não: o caderno não tem nada escrito.") },
          { tipo: "dialogo", l: [["Sara", "Si ___, viajaremos en diciembre."], ["Iván", "¡Listo! Empezamos hoy."]], o: [m("ahorramos"), m("ahorraremos"), m("ahorrar")], k: 0, e: t("si + presente: si ahorramos", "si + present: si ahorramos", "si + presente: si ahorramos") },
          { tipo: "foto", p: "Aquí escribirás tus propósitos.", f: [F.cuaderno, F.amigos, F.uvas], alt: [A.cuaderno, A.amigos, A.uvas], k: 0, e: t("Es un cuaderno.", "It is a notebook.", "É um caderno.") },
          { tipo: "ordena", p: t("Dices que, si tienes tiempo, llamarás a tus papás.", "You say that, if you have time, you will call your parents.", "Você diz que, se tiver tempo, ligará para os seus pais."), k: ["Si tengo tiempo, llamaré a mis papás.", "Llamaré a mis papás si tengo tiempo."], x: ["tendré", "llamo"], e: t("si + presente, futuro", "si + present, future", "si + presente, futuro") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Del plan a la promesa. Escribe la frase con el futuro.", "From plan to promise. Write the sentence with the future.", "Do plano à promessa. Escreva a frase com o futuro."),
        items: [
          { p: "Voy a hacer una fiesta. →", k: V("Haré una fiesta."), e: m("hacer → haré"), h: m("Har… una fiesta.") },
          { p: "Vamos a tener más tiempo. →", k: V("Tendremos más tiempo."), e: m("tener → tendremos"), h: m("Tendr… más tiempo.") },
          { p: "Ella va a venir en junio. →", k: V("Ella vendrá en junio."), e: m("venir → vendrá"), h: m("Ella vendr… en junio.") },
          { p: "Voy a ahorrar un poco. →", k: V("Ahorraré un poco."), e: m("ahorrar → ahorraré"), h: m("Ahorrar… un poco.") },
          { p: "Vas a poder viajar. →", k: V("Podrás viajar."), e: m("poder → podrás"), h: m("Podr… viajar.") },
          { p: "Ellos van a salir temprano. →", k: V("Ellos saldrán temprano."), e: m("salir → saldrán"), h: m("Ellos saldr… temprano.") },
          { p: "Va a haber una sorpresa. →", k: V("Habrá una sorpresa."), e: m("hay → habrá"), h: m("Habr… una sorpresa.") },
          { p: "Vamos a vivir en la costa. →", k: V("Viviremos en la costa."), e: m("vivir → viviremos"), h: m("Vivir… en la costa.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe tus tres propósitos para el año que viene. Pero hay un problema: en enero no tendrás mucho dinero ni mucho tiempo. Di qué harás primero y qué pasará si lo cumples: «Si…, …». Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write your three resolutions for next year. But there is a problem: in January you will not have much money or much time. Say what you will do first and what will happen if you keep it: «Si…, …». Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva os seus três propósitos para o ano que vem. Mas há um problema: em janeiro você não terá muito dinheiro nem muito tempo. Diga o que fará primeiro e o que acontecerá se você cumprir: «Si…, …». Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["El año que viene…", "Primero…", "También…", "Si…, …"],
      lista: [
        t("Cuentas tres propósitos con el futuro.", "You tell three resolutions with the future.", "Você conta três propósitos com o futuro."),
        t("Dices qué harás primero.", "You say what you will do first.", "Você diz o que fará primeiro."),
        t("Usas una frase con «si».", "You use a sentence with «si».", "Você usa uma frase com «si».")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
