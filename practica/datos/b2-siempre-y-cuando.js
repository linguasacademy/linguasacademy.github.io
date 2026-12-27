/* Práctica autónoma · B2 · Siempre y cuando (adultos · S29 negociar el precio de un trabajo independiente: siempre y cuando, con tal de que, a menos que + subjuntivo; si + imperfecto de subjuntivo + condicional; cortesía) · estilo libro (dic. 2026)
   Sopa de palabras, clasifica (condición / excepción / oferta hipotética), mezcla de foto / sí o no / chat / elegir / armar, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { oficina: U("1758598497485-300d809e55ad"), llamada: U("1758876202167-f81c995c3fdc"), ancla: U("1766181465625-d3125388a607"), mano: U("1758519288905-38b7b00c1023"), teclado: U("1758612215020-842383aadb9e") };
  var COND = t("«Siempre y cuando», «con tal de que», «a menos que» + subjuntivo.", "«Siempre y cuando», «con tal de que», «a menos que» + subjunctive.", "«Siempre y cuando», «con tal de que», «a menos que» + subjuntivo.");
  var HIP = t("Oferta hipotética: si + imperfecto de subjuntivo (pagara) + condicional (haría).", "Hypothetical offer: si + imperfect subjunctive (pagara) + conditional (haría).", "Oferta hipotética: si + imperfeito do subjuntivo (pagara) + condicional (haría).");

  (window.PRACTICA = window.PRACTICA || {})["b2-siempre-y-cuando"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás negociar el precio de un trabajo independiente: decir tu tarifa, hacer una contraoferta y poner condiciones con siempre y cuando, con tal de que y a menos que.", "By the end, you'll be able to negotiate the price of freelance work: state your rate, make a counteroffer and set conditions with siempre y cuando, con tal de que and a menos que.", "Ao terminar, você conseguirá negociar o preço de um trabalho autônomo: dizer sua tarifa, fazer uma contraproposta e impor condições com siempre y cuando, con tal de que e a menos que."),
    repaso: [
      t("Podría dejarlo en dos millones.", "I could leave it at two million.", "Poderia deixar em dois milhões."),
      t("Siempre y cuando me pagues la mitad antes.", "As long as you pay me half in advance.", "Desde que você me pague a metade antes."),
      t("A menos que quitemos una parte del trabajo.", "Unless we take out part of the job.", "A não ser que tiremos uma parte do trabalho."),
      t("Si me pagara antes, le haría un descuento.", "If you paid me earlier, I'd give you a discount.", "Se me pagasse antes, eu lhe daria um desconto."),
      t("Le mando la cotización y la cuenta de cobro.", "I'll send you the quote and the invoice.", "Mando o orçamento e a nota de cobrança.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras de la negociación.", "Find the negotiation words.", "Encontre as palavras da negociação."),
        items: [
          { k: "tarifa", g: m("lo que cobras") },
          { k: "plazo", g: m("tiempo para entregar") },
          { k: "rebaja", g: m("precio más bajo") },
          { k: "alcance", g: m("lo que incluye") },
          { k: "cobro", g: m("cuenta de ___") },
          { k: "oferta", g: m("contra___") },
          { k: "ancla", g: m("el primer número") },
          { k: "trato", g: m("¡___ hecho!") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Qué hace cada frase? Ponla en su grupo.", "What does each sentence do? Put it in its group.", "O que cada frase faz? Coloque-a no seu grupo."),
        grupos: [m("pone una condición"), m("pone una excepción"), m("hace una oferta hipotética")],
        items: [
          { p: "siempre y cuando me pagues hoy", k: 0, e: t("«Siempre y cuando» = condición.", "«Siempre y cuando» = condition.", "«Siempre y cuando» = condição.") },
          { p: "a menos que cambies el plazo", k: 1, e: t("«A menos que» = excepción.", "«A menos que» = exception.", "«A menos que» = exceção.") },
          { p: "si me pagaras antes, te rebajaría", k: 2, e: HIP },
          { p: "con tal de que firmemos hoy", k: 0, e: t("«Con tal de que» = condición.", "«Con tal de que» = condition.", "«Con tal de que» = condição.") },
          { p: "si pidiera más cambios, los cobraría", k: 2, e: HIP },
          { p: "a no ser que sea muy urgente", k: 1, e: t("«A no ser que» = excepción.", "«A no ser que» = exception.", "«A no ser que» = exceção.") },
          { p: "siempre que no haya más rondas", k: 0, e: t("«Siempre que» = condición.", "«Siempre que» = condition.", "«Siempre que» = condição.") },
          { p: "si fuera más largo, cobraría más", k: 2, e: HIP },
          { p: "a menos que quites la carta", k: 1, e: t("«A menos que» = excepción.", "«A menos que» = exception.", "«A menos que» = exceção.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, lee y responde.", "Look, read and answer.", "Olhe, leia e responda."),
        items: [
          { tipo: "foto", p: "Llamó al cliente para negociar la tarifa.", f: [F.ancla, F.llamada, F.teclado], alt: [t("un ancla frente al mar", "an anchor by the sea", "uma âncora diante do mar"), t("una mujer habla por celular frente a su portátil", "a woman on the phone in front of her laptop", "uma mulher fala ao celular diante do notebook"), t("manos escriben en un portátil", "hands typing on a laptop", "mãos digitam num notebook")], k: 1, e: t("la llamada: habla por celular.", "the call: she is on the phone.", "a ligação: fala ao celular.") },
          { tipo: "dialogo", l: [["A", "Me parece caro."], ["B", "Podría rebajarlo, siempre y cuando me ___ hoy."]], o: ["pagas", m("pague"), m("pagaría")], k: 1, e: COND },
          { tipo: "vf", f: F.mano, alt: t("Dos hombres se dan la mano sobre una mesa", "Two men shake hands across a table", "Dois homens apertam as mãos sobre uma mesa"), p: "Parece que cerraron el trato.", k: 0, e: t("Sí: se dan la mano.", "Yes: they're shaking hands.", "Sim: estão apertando as mãos.") },
          { tipo: "elige", p: "Si me ___ el doble de tiempo, te cobraría menos.", o: ["darías", m("dieras"), m("das")], k: 1, e: HIP },
          { tipo: "ordena", k: "No alcanzo a menos que quitemos la carta", x: ["quitamos", "si"], p: t("Te piden más rápido. Pon una excepción.", "They want it faster. Set an exception.", "Pedem mais rápido. Imponha uma exceção."), e: COND },
          { tipo: "vf", f: F.oficina, alt: t("Un hombre trabaja en su portátil en una oficina en casa", "A man works on his laptop in a home office", "Um homem trabalha no notebook num escritório em casa"), p: "El hombre está en una reunión con muchas personas.", k: 1, e: t("No: trabaja solo en su escritorio.", "No: he's working alone at his desk.", "Não: trabalha sozinho na mesa.") },
          { tipo: "dialogo", l: [["A", "¿Y si te pido una ronda más?"], ["B", "Te la ___ aparte."]], o: [m("cobraría"), "cobrara", m("cobre")], k: 0, e: HIP },
          { tipo: "elige", p: "Acepto, con tal de que la cotización ___ el IVA.", o: ["incluye", m("incluir"), m("incluya")], k: 2, e: COND },
          { tipo: "ordena", k: "Estaría dispuesta a bajar la tarifa", x: ["de", "estoy"], p: t("Responde con cortesía a una contraoferta.", "Reply politely to a counteroffer.", "Responda com cortesia a uma contraproposta."), e: t("Cortesía: condicional «estaría» + «dispuesta a».", "Politeness: conditional «estaría» + «dispuesta a».", "Cortesia: condicional «estaría» + «dispuesta a».") },
          { tipo: "foto", p: "El primer número de una negociación funciona como un ancla.", f: [F.mano, F.oficina, F.ancla], alt: [t("dos hombres se dan la mano", "two men shake hands", "dois homens apertam as mãos"), t("un hombre en su portátil", "a man at his laptop", "um homem no notebook"), t("un ancla oxidada frente al mar", "a rusty anchor by the sea", "uma âncora enferrujada diante do mar")], k: 2, e: t("el ancla: el efecto se llama anclaje.", "the anchor: the effect is called anchoring.", "a âncora: o efeito se chama ancoragem.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige la frase. Escríbela bien.", "Fix the sentence. Write it correctly.", "Corrija a frase. Escreva certo."),
        items: [
          { p: "Trabajo el sábado siempre y cuando me avisas antes.", k: ["Trabajo el sábado siempre y cuando me avises antes."], e: COND },
          { p: "Si me pagarías antes, te haría un descuento.", k: ["Si me pagaras antes, te haría un descuento.", "Si me pagases antes, te haría un descuento."], e: HIP },
          { p: "No firmo, a menos que cambias la fecha.", k: ["No firmo, a menos que cambies la fecha."], e: COND },
          { p: "Con tal de que me mandas las fotos, lo termino el lunes.", k: ["Con tal de que me mandes las fotos, lo termino el lunes."], e: COND },
          { p: "Estoy dispuesta de negociar la tarifa.", k: ["Estoy dispuesta a negociar la tarifa.", "Estaría dispuesta a negociar la tarifa."], e: t("«dispuesto a», no «de».", "«dispuesto a», not «de».", "«dispuesto a», não «de».") },
          { p: "Te cargo por hora.", k: ["Te cobro por hora."], e: t("Pedir dinero por un trabajo es «cobrar», no «cargar».", "«to charge» = cobrar.", "Pedir dinheiro por um trabalho é «cobrar», não «cargar».") },
          { p: "Si el plazo fuera más largo, te cobrara menos.", k: ["Si el plazo fuera más largo, te cobraría menos."], e: HIP },
          { p: "Te mando la cuenta de cobrar mañana.", k: ["Te mando la cuenta de cobro mañana."], e: t("En Colombia: «la cuenta de cobro».", "In Colombia: «la cuenta de cobro».", "Na Colômbia: «la cuenta de cobro».") }
        ]
      }
    ],
    reto: {
      consigna: t("Un cliente te ofrece la mitad de tu tarifa por un trabajo (diseño, traducción, fotos…). Escríbele un correo con tu contraoferta y dos condiciones. ¡Ups! Antes de enviarlo, te escribe que necesita el trabajo en la mitad del tiempo: responde también a eso. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A client offers you half your rate for a job (design, translation, photos…). Write an email with your counteroffer and two conditions. Oops! Before you send it, they write that they need the work in half the time: answer that too. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um cliente oferece metade da sua tarifa por um trabalho (design, tradução, fotos…). Escreva um e-mail com sua contraproposta e duas condições. Ops! Antes de enviar, ele escreve que precisa do trabalho na metade do tempo: responda a isso também. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Gracias por su propuesta. Le propongo ___.", "Podría dejarlo en ___, siempre y cuando ___.", "Sobre el plazo: si lo necesitara antes, ___, a menos que ___.", "Quedo atenta a sus comentarios."],
      lista: [
        t("Hago una contraoferta con cortesía: «podría», «estaría dispuesta a».", "I make a polite counteroffer: «podría», «estaría dispuesta a».", "Faço uma contraproposta com cortesia: «podría», «estaría dispuesta a»."),
        t("Pongo dos condiciones con subjuntivo: «siempre y cuando», «con tal de que».", "I set two conditions with the subjunctive: «siempre y cuando», «con tal de que».", "Imponho duas condições com subjuntivo: «siempre y cuando», «con tal de que»."),
        t("Respondo al nuevo plazo con «si + pagara/necesitara…» y condicional.", "I answer the new deadline with «si + pagara/necesitara…» and the conditional.", "Respondo ao novo prazo com «si + pagara/necesitara…» e condicional."),
        t("Uso «a menos que» para una excepción.", "I use «a menos que» for an exception.", "Uso «a menos que» para uma exceção.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
