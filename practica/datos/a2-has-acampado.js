/* Práctica autónoma · A2 · ¿Has acampado alguna vez? (adultos · G12 pretérito perfecto) · estilo libro (dic. 2026)
   Sopa de formas diferentes, clasifica -ado / -ido / diferente, mezcla de foto / sí o no / chat / armar, transforma (de la lista a «ya he…») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { fogata: U("1758272959885-4e656ec2df61"), estrellas: U("1517824806704-9040b037703b"), montana: U("1455763916899-e8b50eca9967") };
  var A = {
    fogata: t("Cuatro amigos con una guitarra junto a una fogata", "Four friends with a guitar by a campfire", "Quatro amigos com um violão junto a uma fogueira"),
    estrellas: t("Una carpa azul bajo un cielo lleno de estrellas", "A blue tent under a sky full of stars", "Uma barraca azul sob um céu cheio de estrelas"),
    montana: t("Una montaña grande al final del día", "A big mountain at the end of the day", "Uma montanha grande no fim do dia")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a2-has-acampado"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "experiencias",
    objetivo: t("Al terminar, podrás hablar de tus experiencias: he acampado, nunca he visto, ya he hecho, todavía no he ido.", "By the end, you'll be able to talk about your experiences: he acampado, nunca he visto, ya he hecho, todavía no he ido.", "Ao terminar, você conseguirá falar das suas experiências: he acampado, nunca he visto, ya he hecho, todavía no he ido."),
    repaso: [
      t("He acampado muchas veces.", "I have camped many times.", "Já acampei muitas vezes."),
      t("Nunca he dormido en una carpa.", "I have never slept in a tent.", "Nunca dormi numa barraca."),
      t("¿Has visto la Vía Láctea alguna vez?", "Have you ever seen the Milky Way?", "Você já viu a Via Láctea alguma vez?"),
      t("Ya hemos hecho la fogata.", "We have already made the campfire.", "Já fizemos a fogueira."),
      t("Todavía no han vuelto del lago.", "They have not come back from the lake yet.", "Ainda não voltaram do lago.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las formas diferentes: he…", "Find the different forms: he…", "Encontre as formas diferentes: he…"),
        items: [
          { k: "hecho", g: m("hacer") },
          { k: "visto", g: m("ver") },
          { k: "puesto", g: m("poner") },
          { k: "dicho", g: m("decir") },
          { k: "escrito", g: m("escribir") },
          { k: "vuelto", g: m("volver") },
          { k: "roto", g: m("romper") },
          { k: "abierto", g: m("abrir") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Cómo termina con «he»? Pon cada verbo en su grupo.", "How does it end with «he»? Put each verb in its group.", "Como termina com «he»? Coloque cada verbo no seu grupo."),
        grupos: [m("-ado"), m("-ido"), t("forma diferente", "different form", "forma diferente")],
        items: [
          { p: "caminar", k: 0, e: m("he caminado") },
          { p: "hacer", k: 2, e: m("he hecho") },
          { p: "subir", k: 1, e: m("he subido") },
          { p: "comer", k: 1, e: m("he comido") },
          { p: "armar", k: 0, e: m("he armado") },
          { p: "ver", k: 2, e: m("he visto") },
          { p: "apagar", k: 0, e: m("he apagado") },
          { p: "volver", k: 2, e: m("he vuelto") },
          { p: "dormir", k: 1, e: m("he dormido") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.fogata, alt: A.fogata, p: "Los amigos han prendido una fogata.", k: 0, e: t("Sí: hay una fogata.", "Yes: there is a campfire.", "Sim: há uma fogueira.") },
          { tipo: "dialogo", l: [["Ana", "¿Has dormido en una carpa?"], ["Leo", "Sí, ___ dormido en una carpa muchas veces."]], o: [m("ha"), m("has"), m("he")], k: 2, e: t("yo → he", "yo → he", "yo → he") },
          { tipo: "foto", p: "Han armado la carpa bajo las estrellas.", f: [F.montana, F.estrellas, F.fogata], alt: [A.montana, A.estrellas, A.fogata], k: 1, e: t("La carpa azul está bajo las estrellas.", "The blue tent is under the stars.", "A barraca azul está sob as estrelas.") },
          { tipo: "ordena", p: t("Dices que nunca has visto la Vía Láctea.", "You say that you have never seen the Milky Way.", "Você diz que nunca viu a Via Láctea."), k: "Nunca he visto la Vía Láctea.", x: ["vido", "ha"], e: t("ver → visto; «nunca» va antes de «he»", "ver → visto; «nunca» goes before «he»", "ver → visto; «nunca» vai antes de «he»") },
          { tipo: "vf", f: F.estrellas, alt: A.estrellas, p: "Los amigos han armado tres carpas.", k: 1, e: t("No: hay una carpa.", "No: there is one tent.", "Não: há uma barraca.") },
          { tipo: "dialogo", l: [["Sara", "¿Ya han vuelto tus amigos?"], ["Iván", "No, todavía no han ___."]], o: [m("vuelto"), m("volvido"), m("volver")], k: 0, e: t("volver → vuelto", "volver → vuelto", "volver → vuelto") },
          { tipo: "foto", p: "Un amigo ha llevado una guitarra.", f: [F.fogata, F.montana, F.estrellas], alt: [A.fogata, A.montana, A.estrellas], k: 0, e: t("La guitarra está junto a la fogata.", "The guitar is by the campfire.", "O violão está junto à fogueira.") },
          { tipo: "ordena", p: t("Dices que tú y tus amigos ya tienen la fogata lista.", "You say that you and your friends have the campfire ready.", "Você diz que você e os seus amigos já têm a fogueira pronta."), k: "Ya hemos hecho la fogata.", x: ["hacido", "han"], e: t("hacer → hecho; nosotros → hemos", "hacer → hecho; we → hemos", "hacer → hecho; nós → hemos") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Tu lista antes de acampar. Escribe la frase con «he».", "Your list before camping. Write the sentence with «he».", "A sua lista antes de acampar. Escreva a frase com «he»."),
        items: [
          { p: "comprar la linterna → Ya…", k: V("Ya he comprado la linterna."), e: m("comprar → he comprado"), h: m("Ya he compr…") },
          { p: "llevar la carpa al carro → Ya…", k: V("Ya he llevado la carpa al carro."), e: m("llevar → he llevado"), h: m("Ya he llev…") },
          { p: "comer → Todavía no…", k: V("Todavía no he comido."), e: m("comer → he comido"), h: m("Todavía no he com…") },
          { p: "hacer la lista → Ya…", k: V("Ya he hecho la lista."), e: m("hacer → he hecho"), h: m("Ya he h…") },
          { p: "ver el mapa → Todavía no…", k: V("Todavía no he visto el mapa."), e: m("ver → he visto"), h: m("Todavía no he v…") },
          { p: "poner la leña en el carro → Ya…", k: V("Ya he puesto la leña en el carro."), e: m("poner → he puesto"), h: m("Ya he p…") },
          { p: "escribir a mis amigos → Todavía no…", k: V("Todavía no he escrito a mis amigos."), e: m("escribir → he escrito"), h: m("Todavía no he escr…") },
          { p: "apagar la luz de la casa → Ya…", k: V("Ya he apagado la luz de la casa."), e: m("apagar → he apagado"), h: m("Ya he apag…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo te invita a acampar este sábado. Cuéntale tus experiencias: qué has hecho muchas veces, qué has hecho una vez y qué no has hecho nunca. Pero hay un problema: todavía no tienes todo listo. Dile qué has hecho ya y qué no has hecho todavía. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend invites you to go camping this Saturday. Tell them about your experiences: what you have done many times, what you have done once and what you have never done. But there is a problem: you are not ready yet. Say what you have already done and what you have not done yet. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo convida você para acampar neste sábado. Conte as suas experiências: o que você já fez muitas vezes, o que fez uma vez e o que nunca fez. Mas há um problema: você ainda não está com tudo pronto. Diga o que já fez e o que ainda não fez. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["He… muchas veces.", "He… una vez.", "Nunca he…", "Ya he…", "Todavía no he…"],
      lista: [
        t("Usas «he» + verbo: he acampado, he visto.", "You use «he» + verb: he acampado, he visto.", "Você usa «he» + verbo: he acampado, he visto."),
        t("Dices cuántas veces: nunca, una vez, muchas veces.", "You say how many times: nunca, una vez, muchas veces.", "Você diz quantas vezes: nunca, una vez, muchas veces."),
        t("Usas una forma diferente: hecho, visto, puesto.", "You use a different form: hecho, visto, puesto.", "Você usa uma forma diferente: hecho, visto, puesto."),
        t("Dices qué has hecho ya y qué no has hecho todavía.", "You say what you have already done and what you have not done yet.", "Você diz o que já fez e o que ainda não fez.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
