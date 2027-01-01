/* Práctica autónoma · A1 niños · Se perdió mi peluche (ser / tener + colores) · estilo libro (dic. 2026)
   Contexto nuevo: la oficina de objetos perdidos del colegio. Clasifica, mezcla, sopa, mezcla, corrige y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id, x) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60" + (x || ""); };
  var F = { gorra: U("1645266729222-17cd32e06fd0", "&crop=focalpoint&fp-x=.78&fp-y=.62&fp-z=1.4"), gris: U("1521369909029-2afed882baee"), paraguas: U("1499678450342-29ebee16d1ab"), morral: U("1622560480654-d96214fdc887", "&crop=focalpoint&fp-x=.45&fp-y=.65") };
  var AG = t("una gorra amarilla", "a yellow cap", "um boné amarelo"), GG = t("una gorra gris", "a grey cap", "um boné cinza"), PA = t("un paraguas amarillo", "a yellow umbrella", "um guarda-chuva amarelo"), MO = t("un morral rojo oscuro", "a dark red backpack", "uma mochila vermelho-escura");
  var ES = t("Qué es y su color: es.", "What it is and its colour: es.", "O que é e a cor: es.");
  var TI = t("Sus partes y sus cosas: tiene.", "Its parts and its things: tiene.", "As partes e as coisas: tiene.");

  (window.PRACTICA = window.PRACTICA || {})["a1-se-perdio-mi-peluche"] = {
    estilo: "libro",
    tematica: "ocio",
    repasoTipo: "tarjetas",
    objetivo: t("Al terminar, podrás decir cómo es una cosa perdida: es amarilla, tiene dos bolsillos.", "By the end, you'll be able to say what a lost thing is like: es amarilla, tiene dos bolsillos.", "Ao terminar, você conseguirá dizer como é uma coisa perdida: es amarilla, tiene dos bolsillos."),
    repaso: [
      t("Es una gorra amarilla.", "It's a yellow cap.", "É um boné amarelo."),
      t("Es un paraguas.", "It's an umbrella.", "É um guarda-chuva."),
      t("El morral tiene dos bolsillos.", "The backpack has two pockets.", "A mochila tem dois bolsos."),
      t("La lonchera es verde.", "The lunch box is green.", "A lancheira é verde."),
      t("No tiene nombre.", "It doesn't have a name on it.", "Não tem nome.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Es o tiene? Pon cada parte en su grupo.", "Es or tiene? Put each part in its group.", "Es ou tiene? Coloque cada parte no seu grupo."),
        grupos: [m("Es…"), m("Tiene…")],
        items: [
          { p: "un paraguas", k: 0, e: ES },
          { p: "dos bolsillos", k: 1, e: TI },
          { p: "amarilla", k: 0, e: ES },
          { p: "un libro adentro", k: 1, e: TI },
          { p: "de color verde", k: 0, e: ES },
          { p: "una gorra", k: 0, e: t("Qué cosa es: es una gorra.", "What it is: es una gorra.", "O que é: es una gorra.") },
          { p: "mi nombre escrito", k: 1, e: TI }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("La oficina de objetos perdidos del colegio. Mira y responde.", "The school lost and found. Look and answer.", "O setor de achados e perdidos da escola. Olhe e responda."),
        items: [
          { tipo: "foto", p: "Es una gorra. No es gris.", f: [F.gris, F.paraguas, F.gorra], alt: [GG, PA, AG], k: 2, e: t("La gorra amarilla.", "The yellow cap.", "O boné amarelo.") },
          { tipo: "vf", f: F.paraguas, alt: PA, p: "Es un paraguas negro.", k: 1, e: t("No: es amarillo.", "No: it's yellow.", "Não: é amarelo.") },
          { tipo: "dialogo", l: [["A", "¿De qué color es tu lonchera?"], ["B", "___ verde."]], o: [m("Es"), m("Tiene"), m("Está")], k: 0, e: ES },
          { tipo: "elige", p: "Mi morral ___ dos bolsillos.", o: [m("es"), m("tiene"), m("son")], k: 1, e: TI },
          { tipo: "vf", f: F.morral, alt: MO, p: "El morral tiene un bolsillo.", k: 0, e: t("Sí: está adelante.", "Yes: it's on the front.", "Sim: fica na frente.") },
          { tipo: "foto", p: "Es gris. No es un paraguas.", f: [F.gris, F.morral, F.paraguas], alt: [GG, MO, PA], k: 0, e: t("La gorra gris.", "The grey cap.", "O boné cinza.") },
          { tipo: "dialogo", l: [["A", "¿Tiene tu nombre?"], ["B", "No, no ___ nombre."]], o: [m("es"), m("tengo"), m("tiene")], k: 2, e: TI },
          { tipo: "elige", p: "¿Qué ___ esto? Un paraguas.", o: [m("es"), m("tiene"), m("hay")], k: 0, e: ES }
        ]
      },
      {
        tipo: "sopa",
        consigna: t("Busca seis cosas y colores.", "Find six things and colours.", "Procure seis coisas e cores."),
        items: [
          { k: "gorra", g: t("va en la cabeza", "cap", "boné") },
          { k: "morral", g: t("para llevar los libros", "backpack", "mochila") },
          { k: "libro", g: t("para leer", "book", "livro") },
          { k: "zapato", g: t("va en el pie", "shoe", "sapato") },
          { k: "verde", g: t("el color del pasto", "green", "verde") },
          { k: "gris", g: t("blanco con negro", "grey", "cinza") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Escribe los avisos del colegio.", "Write the school notices.", "Escreva os avisos da escola."),
        items: [
          { tipo: "ordena", pista: "e", k: "El morral tiene dos bolsillos.", x: ["es"], p: t("El morral: ¿cuántos bolsillos?", "The backpack: how many pockets?", "A mochila: quantos bolsos?"), e: TI },
          { tipo: "completa", p: "La lonchera ___ verde.", k: ["es"], e: ES },
          { tipo: "ordena", k: "La gorra es amarilla.", x: ["tiene", "amarillo"], p: t("El color de la gorra.", "The colour of the cap.", "A cor do boné."), e: t("la gorra → amarilla", "la gorra → amarilla", "la gorra → amarilla") },
          { tipo: "completa", p: "El libro no ___ nombre.", k: ["tiene"], e: TI },
          { tipo: "ordena", pista: "e", k: "Se perdió mi paraguas negro.", x: ["negra"], p: t("¿Dónde está mi paraguas? No sé.", "Where is my umbrella? I don't know.", "Cadê o meu guarda-chuva? Não sei."), e: t("mi paraguas → negro", "mi paraguas → negro", "mi paraguas → negro") },
          { tipo: "completa", p: "¿Qué ___ esto? Un zapato rojo.", k: ["es"], e: ES }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige el aviso. Escríbelo bien.", "Fix the notice. Write it correctly.", "Corrija o aviso. Escreva certo."),
        items: [
          { p: "El paraguas tiene negro.", k: ["El paraguas es negro."], e: ES, h: t("El color va con «e…».", "The colour goes with «e…».", "A cor vai com «e…».") },
          { p: "La lonchera es dos bolsillos.", k: ["La lonchera tiene dos bolsillos."], e: TI },
          { p: "La gorra es rojo.", k: ["La gorra es roja."], e: t("la gorra → roja", "la gorra → roja", "la gorra → roja") },
          { p: "El zapato es blanca.", k: ["El zapato es blanco."], e: t("el zapato → blanco", "el zapato → blanco", "el zapato → blanco") },
          { p: "El libro tiene verde.", k: ["El libro es verde."], e: ES },
          { p: "El morral no es nombre.", k: ["El morral no tiene nombre."], e: TI }
        ]
      }
    ],
    reto: {
      consigna: t("Se perdió una cosa tuya en el colegio. Escribe un aviso para la oficina. ¡Ups! Hay otra casi igual: escribe algo que la tuya no tiene. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You lost something at school. Write a notice for the office. Oops! There is another one almost the same: write something yours doesn't have. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você perdeu uma coisa na escola. Escreva um aviso para a secretaria. Ops! Há outra quase igual: escreva algo que a sua não tem. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Se perdió mi ___.", "Es ___. Tiene ___.", "No tiene ___."],
      lista: [
        t("Digo qué es y su color.", "I say what it is and its colour.", "Digo o que é e a cor."),
        t("Digo algo que tiene.", "I say something it has.", "Digo algo que ela tem."),
        t("Digo algo que no tiene.", "I say something it doesn't have.", "Digo algo que ela não tem.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
