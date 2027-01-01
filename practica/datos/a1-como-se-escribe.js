/* Práctica autónoma · A1 · ¿Cómo se escribe? (adultos · Base P1 abecedario y deletrear) · estilo libro (dic. 2026)
   Sopa de nombres de letras, clasifica (nombre / apellido), mezcla de foto / sí o no / chat / armar, transforma (de las letras a la palabra) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { puerta: U("1747242803234-5a68021ee7b4"), buzones: U("1788494835366-2f45563a8e12"), cubos: U("1683234804564-0c0850c05455") };
  var A = {
    puerta: t("La puerta de un edificio con el número 77", "The door of a building with the number 77", "A porta de um prédio com o número 77"),
    buzones: t("Buzones con números de apartamento", "Mailboxes with flat numbers", "Caixas de correio com números de apartamento"),
    cubos: t("Cubos de madera con letras", "Wooden blocks with letters", "Cubos de madeira com letras")
  };
  var V = function (s) { var may = s.charAt(0).toUpperCase() + s.slice(1); return [s, may]; };
  var L = function (l) { return t("la letra " + l, "the letter " + l, "a letra " + l); };

  (window.PRACTICA = window.PRACTICA || {})["a1-como-se-escribe"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "presentaciones",
    objetivo: t("Al terminar, podrás decir tu nombre y tu apellido letra por letra y entender cuando otra persona lo hace.", "By the end, you'll be able to spell your first name and surname and understand when someone else does it.", "Ao terminar, você conseguirá dizer o seu nome e o seu sobrenome letra por letra e entender quando outra pessoa faz isso."),
    repaso: [
      t("¿Cómo se escribe?", "How do you spell it?", "Como se escreve?"),
      t("¿Su nombre, por favor?", "Your name, please?", "O seu nome, por favor?"),
      t("Más despacio, por favor.", "More slowly, please.", "Mais devagar, por favor."),
      t("Otra vez, por favor.", "Again, please.", "De novo, por favor."),
      t("hache, jota, ge, uve, ye, equis", "h, j, g, v, y, x", "h, j, g, v, y, x")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca los nombres de estas ocho letras.", "Find the names of these eight letters.", "Encontre os nomes destas oito letras."),
        items: [
          { k: "hache", g: L("h") },
          { k: "jota", g: L("j") },
          { k: "equis", g: L("x") },
          { k: "zeta", g: L("z") },
          { k: "uve", g: L("v") },
          { k: "erre", g: L("r") },
          { k: "efe", g: L("f") },
          { k: "ele", g: L("l") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Nombre o apellido? Pon cada palabra en su grupo.", "First name or surname? Put each word in its group.", "Nome ou sobrenome? Coloque cada palavra no seu grupo."),
        grupos: [t("nombre", "first name", "nome"), t("apellido", "surname", "sobrenome")],
        items: [
          { p: "Camila", k: 0, e: m("Camila es un nombre.") },
          { p: "Rojas", k: 1, e: m("Rojas es un apellido.") },
          { p: "Quiroga", k: 1, e: m("Quiroga es un apellido.") },
          { p: "Andrés", k: 0, e: m("Andrés es un nombre.") },
          { p: "Yesid", k: 0, e: m("Yesid es un nombre.") },
          { p: "Zuluaga", k: 1, e: m("Zuluaga es un apellido.") },
          { p: "Wendy", k: 0, e: m("Wendy es un nombre.") },
          { p: "Echeverri", k: 1, e: m("Echeverri es un apellido.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.puerta, alt: A.puerta, p: "El número del edificio es el 77.", k: 0, e: t("Sí: setenta y siete.", "Yes: seventy-seven.", "Sim: setenta e sete.") },
          { tipo: "dialogo", l: [["Portero", "Buenas tardes. ¿Cómo se ___ su apellido?"], ["Wendy", "Ye, e, pe, e, ese."]], o: [m("escribe"), m("llama"), m("va")], k: 0, e: m("¿Cómo se escribe?") },
          { tipo: "foto", p: "Aquí hay una puerta.", f: [F.cubos, F.buzones, F.puerta], alt: [A.cubos, A.buzones, A.puerta], k: 2, e: t("Es la puerta de un edificio.", "It is the door of a building.", "É a porta de um prédio.") },
          { tipo: "ordena", p: t("Pregunta cómo se escribe el apellido.", "Ask how to spell the surname.", "Pergunte como se escreve o sobrenome."), k: "¿Cómo se escribe su apellido?", x: ["letra", "llama"], e: m("¿Cómo se escribe su apellido?") },
          { tipo: "dialogo", l: [["Portero", "Buenas tardes. ¿Su nombre, por favor?"], ["Yesid", "Me llamo Yesid: ye, e, ese, i, ___."]], o: [m("te"), m("de"), m("be")], k: 1, e: m("Yesid: ye, e, ese, i, de.") },
          { tipo: "vf", f: F.buzones, alt: A.buzones, p: "En la foto hay personas.", k: 1, e: t("No: no hay personas.", "No: there are no people.", "Não: não há pessoas.") },
          { tipo: "ordena", p: t("Pide las letras otra vez, más despacio.", "Ask for the letters again, more slowly.", "Peça as letras de novo, mais devagar."), k: ["Otra vez y más despacio, por favor.", "Por favor, otra vez y más despacio."], x: ["letra", "nombre"], e: m("Otra vez y más despacio, por favor.") },
          { tipo: "dialogo", l: [["Portero", "¿«Quiroga» se escribe con ___ o con ka?"], ["Yesid", "Mi apellido es Quiroga: cu, u, i, erre, o, ge, a."]], o: [m("ce"), m("ge"), m("cu")], k: 2, e: m("Quiroga se escribe con cu.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("¿Qué palabra es? Escríbela.", "Which word is it? Write it.", "Que palavra é? Escreva."),
        items: [
          { p: "pe · u · e · erre · te · a", k: V("puerta"), e: m("puerta"), h: m("p…") },
          { p: "ele · e · te · erre · a", k: V("letra"), e: m("letra"), h: m("l…") },
          { p: "ene · o · eme · be · erre · e", k: V("nombre"), e: m("nombre"), h: m("n…") },
          { p: "uve · i · ese · i · te · a", k: V("visita"), e: m("visita"), h: m("v…") },
          { p: "ce · a · ele · ele · e", k: V("calle"), e: m("calle"), h: m("c…") },
          { p: "hache · o · ye", k: V("hoy"), e: m("hoy"), h: m("h…") },
          { p: "ge · e · ene · te · e", k: V("gente"), e: m("gente"), h: m("g…") },
          { p: "cu · u · i · ene · ce · e", k: V("quince"), e: m("quince"), h: m("q…") }
        ]
      }
    ],
    reto: {
      consigna: t("Llegas a un edificio. Escribe qué le dices al portero: tu nombre y tu apellido, letra por letra, y a qué apartamento vas. Pero el portero escribe mal una letra de tu apellido: dile la letra correcta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You arrive at a building. Write what you say to the doorman: your first name and surname, letter by letter, and which flat you are going to. But the doorman gets one letter of your surname wrong: tell him the right letter. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você chega a um prédio. Escreva o que você diz ao porteiro: o seu nome e o seu sobrenome, letra por letra, e a que apartamento você vai. Mas o porteiro escreve errado uma letra do seu sobrenome: diga a letra certa. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Me llamo…", "Se escribe…", "No, es con…"],
      lista: [
        t("Tu nombre y tu apellido.", "Your first name and surname.", "O seu nome e o seu sobrenome."),
        t("Las letras, con su nombre.", "The letters, by their names.", "As letras, com o nome delas."),
        t("El número del apartamento.", "The flat number.", "O número do apartamento.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
