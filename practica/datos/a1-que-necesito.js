/* Práctica autónoma · A1 · ¿Qué necesito? (adultos · Base P6 palabras para preguntar) · estilo libro (dic. 2026)
   Sopa de la biblioteca, empareja (respuesta → pregunta), mezcla de foto / sí o no / chat / armar, transforma (de la respuesta a la palabra para preguntar) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { burro: U("1761024307456-3a6845edd084"), mano: U("1687145183501-0c8e76bc2175"), sala: U("1501503069356-3c6b82a17d89") };
  var A = {
    burro: t("Un burro en un campo verde", "A donkey in a green field", "Um burro num campo verde"),
    mano: t("Una mano escribe en una hoja", "A hand writing on a sheet of paper", "Uma mão escreve numa folha"),
    sala: t("Una biblioteca grande con mesas y lámparas", "A big library with tables and lamps", "Uma biblioteca grande com mesas e luminárias")
  };
  var V = function (s) {
    var may = s.charAt(0).toUpperCase() + s.slice(1);
    var o = [s, may];
    return o.filter(function (x, i) { return o.indexOf(x) === i; });
  };

  (window.PRACTICA = window.PRACTICA || {})["a1-que-necesito"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás hacer preguntas con qué, quién, dónde, cuándo, cómo y cuánto para pedir información.", "By the end, you'll be able to ask questions with qué, quién, dónde, cuándo, cómo and cuánto to get information.", "Ao terminar, você conseguirá fazer perguntas com qué, quién, dónde, cuándo, cómo e cuánto para pedir informação."),
    repaso: [
      t("¿Qué necesito?", "What do I need?", "Do que eu preciso?"),
      t("¿Dónde firmo?", "Where do I sign?", "Onde eu assino?"),
      t("¿Cuándo abre la biblioteca?", "When does the library open?", "Quando a biblioteca abre?"),
      t("¿Cuánto cuesta el carné?", "How much is the card?", "Quanto custa o cartão?"),
      t("¿Cuántos libros prestan?", "How many books do you lend?", "Quantos livros vocês emprestam?"),
      t("¿Quién es la bibliotecaria?", "Who is the librarian?", "Quem é a bibliotecária?")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras de la biblioteca.", "Find the library words.", "Encontre as palavras da biblioteca."),
        items: [
          { k: "biblioteca", g: t("un lugar con muchos libros", "the library", "a biblioteca") },
          { k: "libro", g: t("tiene páginas y lo lees", "the book", "o livro") },
          { k: "formulario", g: t("un papel para escribir tu nombre", "the form", "o formulário") },
          { k: "gratis", g: t("cuesta cero pesos", "free", "grátis") },
          { k: "prestar", g: t("te doy el libro unos días", "to lend", "emprestar") },
          { k: "devolver", g: t("llevar el libro otra vez", "to return", "devolver") },
          { k: "firmar", g: t("escribir tu nombre en un documento", "to sign", "assinar") },
          { k: "pueblo", g: t("una ciudad muy pequeña", "the village", "o povoado") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada respuesta con su pregunta.", "Match each answer with its question.", "Una cada resposta com a sua pergunta."),
        pares: [
          ["En la calle veinte.", m("¿Dónde está la biblioteca?")],
          ["A las ocho.", m("¿Cuándo abre?")],
          ["Es gratis.", m("¿Cuánto cuesta el carné?")],
          ["Tres libros.", m("¿Cuántos libros prestan?")],
          ["Es la bibliotecaria.", m("¿Quién es Gloria?")],
          ["Me llamo Mateo.", m("¿Cómo te llamas?")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.sala, alt: A.sala, p: "En la foto hay muchas mesas y muchas lámparas.", k: 0, e: t("Sí: es una biblioteca grande.", "Yes: it is a big library.", "Sim: é uma biblioteca grande.") },
          { tipo: "dialogo", l: [["Mateo", "Buenos días. ¿___ necesito para el carné?"], ["Gloria", "Su cédula y este formulario."]], o: [m("Quién"), m("Qué"), m("Cuándo")], k: 1, e: t("Una cosa: ¿qué?", "A thing: ¿qué?", "Uma coisa: ¿qué?") },
          { tipo: "foto", p: "El Biblioburro lleva los libros con este animal.", f: [F.mano, F.sala, F.burro], alt: [A.mano, A.sala, A.burro], k: 2, e: t("Es un burro.", "It is a donkey.", "É um burro.") },
          { tipo: "ordena", p: t("Pregunta la hora de la biblioteca.", "Ask about the library's opening time.", "Pergunte o horário da biblioteca."), k: "¿Cuándo abre la biblioteca?", x: ["Quién", "cuesta"], e: t("Una hora: ¿cuándo?", "A time: ¿cuándo?", "Uma hora: ¿cuándo?") },
          { tipo: "dialogo", l: [["Mateo", "¿___ libros prestan?"], ["Gloria", "Prestamos tres libros."]], o: [m("Cuántos"), m("Cuánto"), m("Cuántas")], k: 0, e: t("Libros: masculino y plural. Cuántos.", "Libros: masculine and plural. Cuántos.", "Libros: masculino e plural. Cuántos.") },
          { tipo: "vf", f: F.mano, alt: A.mano, p: "La persona de la foto lee un libro.", k: 1, e: t("No: escribe en una hoja.", "No: the person is writing on a sheet.", "Não: escreve numa folha.") },
          { tipo: "ordena", p: t("Pregunta el nombre a una persona nueva.", "Ask a new person their name.", "Pergunte o nome a uma pessoa nova."), k: "¿Cómo te llamas?", x: ["Qué", "nombre"], e: t("El nombre: ¿cómo te llamas?", "The name: ¿cómo te llamas?", "O nome: ¿cómo te llamas?") },
          { tipo: "dialogo", l: [["Mateo", "¿Y ___ firmo el formulario?"], ["Gloria", "Aquí, por favor."]], o: [m("cuánto"), m("quién"), m("dónde")], k: 2, e: t("Un lugar: ¿dónde?", "A place: ¿dónde?", "Um lugar: ¿dónde?") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Lee la respuesta y escribe la palabra para preguntar.", "Read the answer and write the question word.", "Leia a resposta e escreva a palavra para perguntar."),
        items: [
          { p: "Trabajo en Bogotá. → ¿… trabajas?", k: V("dónde"), e: m("¿Dónde trabajas?"), h: m("dón…") },
          { p: "Estoy bien, gracias. → ¿… estás?", k: V("cómo"), e: m("¿Cómo estás?"), h: m("có…") },
          { p: "La fiesta es el viernes. → ¿… es la fiesta?", k: V("cuándo"), e: m("¿Cuándo es la fiesta?"), h: m("cuán…") },
          { p: "Es gratis. → ¿… cuesta?", k: V("cuánto"), e: m("¿Cuánto cuesta?"), h: m("cuán…") },
          { p: "Es la bibliotecaria. → ¿… es Gloria?", k: V("quién"), e: m("¿Quién es Gloria?"), h: m("qui…") },
          { p: "Necesito la cédula. → ¿… necesitas?", k: V("qué"), e: m("¿Qué necesitas?"), h: m("q…") },
          { p: "Tengo dos hermanos. → ¿… hermanos tienes?", k: V("cuántos"), e: m("¿Cuántos hermanos tienes?"), h: m("cuán…") },
          { p: "Hay tres sillas. → ¿… sillas hay?", k: V("cuántas"), e: m("¿Cuántas sillas hay?"), h: m("cuán…") }
        ]
      }
    ],
    reto: {
      consigna: t("Hay una biblioteca nueva en tu ciudad y quieres el carné. Escribe tres preguntas para la bibliotecaria. Pero hoy la biblioteca está cerrada: pregunta también cuándo abre. Después, di tus preguntas en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "There is a new library in your city and you want a card. Write three questions for the librarian. But today the library is closed: also ask when it opens. Then say your questions out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Há uma biblioteca nova na sua cidade e você quer o cartão. Escreva três perguntas para a bibliotecária. Mas hoje a biblioteca está fechada: pergunte também quando abre. Depois, diga as suas perguntas em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["¿Qué…?", "¿Cuánto…?", "¿Cuándo…?"],
      lista: [
        t("Tres preguntas con ¿ y ?.", "Three questions with ¿ and ?.", "Três perguntas com ¿ e ?."),
        t("Palabras para preguntar con tilde.", "Question words with an accent mark.", "Palavras para perguntar com acento."),
        t("Una pregunta con «cuándo».", "One question with «cuándo».", "Uma pergunta com «cuándo».")
      ],
      min: 3, max: 4, unidad: "frases"
    }
  };
})();
