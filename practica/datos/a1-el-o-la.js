/* Práctica autónoma · A1 · ¿El o la? (adultos · Base P2 artículos, género y número) · estilo libro (dic. 2026)
   Crucigrama de las cosas, clasifica (el / la), mezcla de foto / sí o no / chat / armar, transforma (una cosa → muchas) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { puesto: U("1784897390386-ed76ed8f79d6"), hab: U("1757742690834-aa581b9f53b2"), tienda: U("1776083760602-f4112996cc87") };
  var A = {
    puesto: t("Una mesa con muchas cosas en un mercado de pulgas", "A table with many things at a flea market", "Uma mesa com muitas coisas num mercado de pulgas"),
    hab: t("Una habitación sin cosas, con una ventana grande", "An empty room with a large window", "Um quarto vazio com uma janela grande"),
    tienda: t("Una tienda llena de lámparas y cosas viejas", "A shop full of lamps and old things", "Uma loja cheia de luminárias e coisas velhas")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-el-o-la"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás nombrar las cosas con el, la, los, las, un y una.", "By the end, you'll be able to name things with el, la, los, las, un and una.", "Ao terminar, você conseguirá nomear as coisas com el, la, los, las, un e una."),
    repaso: [
      t("el libro, los libros", "the book, the books", "o livro, os livros"),
      t("la silla, las sillas", "the chair, the chairs", "a cadeira, as cadeiras"),
      t("un espejo, una lámpara", "a mirror, a lamp", "um espelho, um abajur"),
      t("Tengo una mesa. La mesa es grande.", "I have a table. The table is big.", "Tenho uma mesa. A mesa é grande."),
      t("el día, el mapa, la mano, la foto", "the day, the map, the hand, the photo", "o dia, o mapa, a mão, a foto")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de las cosas.", "Complete the crossword of things.", "Complete as palavras cruzadas das coisas."),
        items: [
          { k: "espejo", c: "Aquí miras tu cara." },
          { k: "llave", c: "Abres la puerta con ella." },
          { k: "reloj", c: "Dice la hora." },
          { k: "maleta", c: "Viajas con ella." },
          { k: "taza", c: "Tomas café en ella." },
          { k: "silla", c: "Aquí te sientas." },
          { k: "libro", c: "Tiene muchas páginas." },
          { k: "cuadro", c: "Una pintura para la pared." }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿El o la? Pon cada palabra en su grupo.", "El or la? Put each word in its group.", "El ou la? Coloque cada palavra no seu grupo."),
        grupos: [m("el"), m("la")],
        items: [
          { p: "mesa", k: 1, e: t("Con -a: la mesa.", "With -a: la mesa.", "Com -a: la mesa.") },
          { p: "llave", k: 1, e: t("Se aprende con su artículo: la llave.", "Learn it with its article: la llave.", "Aprende-se com o artigo: la llave.") },
          { p: "reloj", k: 0, e: t("Se aprende con su artículo: el reloj.", "Learn it with its article: el reloj.", "Aprende-se com o artigo: el reloj.") },
          { p: "mapa", k: 0, e: t("Es diferente: el mapa.", "It is different: el mapa.", "É diferente: el mapa.") },
          { p: "mano", k: 1, e: t("Es diferente: la mano.", "It is different: la mano.", "É diferente: la mano.") },
          { p: "día", k: 0, e: t("Es diferente: el día.", "It is different: el día.", "É diferente: el día.") },
          { p: "espejo", k: 0, e: t("Con -o: el espejo.", "With -o: el espejo.", "Com -o: el espejo.") },
          { p: "ciudad", k: 1, e: t("Con -dad: la ciudad.", "With -dad: la ciudad.", "Com -dad: la ciudad.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.puesto, alt: A.puesto, p: "En la foto hay muchas cosas.", k: 0, e: t("Sí: es un puesto del mercado.", "Yes: it is a market stall.", "Sim: é uma banca do mercado.") },
          { tipo: "dialogo", l: [["Andrés", "Buenos días. Busco ___ lámpara."], ["Rosa", "Tengo una lámpara grande. Mire."]], o: [m("un"), m("una"), m("unas")], k: 1, e: t("La lámpara: una lámpara.", "La lámpara: una lámpara.", "La lámpara: una lámpara.") },
          { tipo: "foto", p: "Mira la habitación sin cosas.", f: [F.tienda, F.puesto, F.hab], alt: [A.tienda, A.puesto, A.hab], k: 2, e: t("En la habitación no hay mesa ni sillas.", "There is no table and there are no chairs in the room.", "No quarto não há mesa nem cadeiras.") },
          { tipo: "ordena", p: t("Di qué tienes: una mesa y un espejo.", "Say what you have: a table and a mirror.", "Diga o que você tem: uma mesa e um espelho."), k: ["Tengo una mesa y un espejo.", "Tengo un espejo y una mesa."], x: ["el", "unas"], e: t("La primera vez: una mesa, un espejo.", "The first time: una mesa, un espejo.", "Na primeira vez: una mesa, un espejo.") },
          { tipo: "dialogo", l: [["Rosa", "Tengo un espejo y una mesa."], ["Andrés", "¿___ espejo es viejo?"]], o: [m("El"), m("Un"), m("La")], k: 0, e: t("Ya sabes qué espejo es: el espejo.", "You already know which mirror: el espejo.", "Você já sabe que espelho é: el espejo.") },
          { tipo: "vf", f: F.hab, alt: A.hab, p: "En esta habitación hay muchas sillas.", k: 1, e: t("No: en la habitación no hay cosas.", "No: there are no things in the room.", "Não: no quarto não há coisas.") },
          { tipo: "ordena", p: t("Di de quién son las llaves: de Andrés.", "Say whose keys they are: Andrés's.", "Diga de quem são as chaves: do Andrés."), k: "Las llaves son de Andrés.", x: ["los", "la"], e: t("La llave → las llaves.", "La llave → las llaves.", "La llave → las llaves.") },
          { tipo: "dialogo", l: [["Andrés", "¿Tiene libros de la ciudad?"], ["Rosa", "Sí, tengo ___ libros de Bogotá."]], o: [m("unas"), m("un"), m("unos")], k: 2, e: t("El libro → unos libros.", "El libro → unos libros.", "El libro → unos libros.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("De una cosa a muchas. Cambia el artículo y la palabra.", "From one thing to many. Change the article and the word.", "De uma coisa a muitas. Troque o artigo e a palavra."),
        items: [
          { p: "la silla", k: V("las sillas"), e: t("la → las; silla + s", "la → las; silla + s", "la → las; silla + s"), h: t("las…", "las…", "las…") },
          { p: "el cuadro", k: V("los cuadros"), e: t("el → los; cuadro + s", "el → los; cuadro + s", "el → los; cuadro + s"), h: t("los…", "los…", "los…") },
          { p: "el celular", k: V("los celulares"), e: t("celular + es", "celular + es", "celular + es"), h: t("los…", "los…", "los…") },
          { p: "la moto", k: V("las motos"), e: t("moto + s", "moto + s", "moto + s"), h: t("las…", "las…", "las…") },
          { p: "el color", k: V("los colores"), e: t("color + es", "color + es", "color + es"), h: t("los…", "los…", "los…") },
          { p: "un espejo", k: V("unos espejos"), e: t("un → unos", "un → unos", "un → unos"), h: t("unos…", "unos…", "unos…") },
          { p: "una taza", k: V("unas tazas"), e: t("una → unas", "una → unas", "una → unas"), h: t("unas…", "unas…", "unas…") },
          { p: "el día", k: V("los días"), e: t("el → los; día + s", "el → los; día + s", "el → los; día + s"), h: t("los…", "los…", "los…") }
        ]
      }
    ],
    reto: {
      consigna: t("Vas al mercado de pulgas: buscas cosas para tu casa. Escribe qué cosas buscas. Pero en el puesto no hay sillas: di qué otra cosa quieres. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You go to the flea market to look for things for your home. Write what you are looking for. But the stall has no chairs: say what other thing you want. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você vai ao mercado de pulgas procurar coisas para a sua casa. Escreva que coisas você procura. Mas na banca não há cadeiras: diga que outra coisa você quer. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Busco una… y un…", "También busco unos… y unas…", "No hay sillas: quiero…"],
      lista: [
        t("Dos cosas con un o una.", "Two things with un or una.", "Duas coisas com un ou una."),
        t("Muchas cosas con unos o unas.", "Several things with unos or unas.", "Várias coisas com unos ou unas."),
        t("Qué quieres si no hay sillas.", "What you want if there are no chairs.", "O que você quer se não há cadeiras.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
