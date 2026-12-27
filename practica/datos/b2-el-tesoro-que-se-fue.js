/* Práctica autónoma · B2 · El tesoro que se fue (G39 nominalización) · contexto nuevo: una ceiba centenaria que la alcaldía quiere cortar · estilo libro (dic. 2026)
   Crucigrama con las palabras de la clase, clasifica argumentos, mezcla (lectura por partes), transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-el-tesoro-que-se-fue"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás leer un caso discutido, reconocer las razones de cada lado y nombrar los hechos con sustantivos.", "By the end, you'll be able to read a disputed case, recognise each side's reasons and name events with nouns.", "Ao terminar, você conseguirá ler um caso polêmico, reconhecer as razões de cada lado e nomear os fatos com substantivos."),
    repaso: [
      t("cerraron la plaza → el cierre de la plaza", "cerraron la plaza → el cierre de la plaza (the closing)", "cerraron la plaza → el cierre de la plaza (o fechamento)"),
      t("pidieron ayuda → la petición de ayuda", "pidieron ayuda → la petición de ayuda (the request)", "pidieron ayuda → la petición de ayuda (o pedido)"),
      t("se negó a hablar → su negativa a hablar", "se negó a hablar → su negativa a hablar (the refusal)", "se negó a hablar → su negativa a hablar (a recusa)"),
      t("perdimos la sombra → la pérdida de la sombra", "perdimos la sombra → la pérdida de la sombra (the loss)", "perdimos la sombra → la pérdida de la sombra (a perda)"),
      t("en nombre de los vecinos → los represento", "en nombre de los vecinos → I speak for them", "en nombre de los vecinos → eu os represento")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con las palabras de la clase.", "Complete the crossword with the words from the class.", "Complete as palavras cruzadas com as palavras da aula."),
        items: [
          { k: "patrimonio", c: "Una ciudad antigua puede serlo de toda la humanidad." },
          { k: "hallazgo", c: "Unas monedas romanas debajo de una casa, por ejemplo." },
          { k: "sentencia", c: "La lee el juez al final del juicio." },
          { k: "obsequio", c: "Un regalo, dicho con elegancia." },
          { k: "reclamo", c: "Lo haces cuando te cobran de más." },
          { k: "petición", c: "Se firma entre muchos y se entrega a la alcaldía." },
          { k: "devolver", c: "Lo que haces con un libro de la biblioteca." },
          { k: "exhibir", c: "Poner cuadros en una sala para que los vean." }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("La alcaldía quiere cortar la ceiba, el árbol más viejo de la plaza. ¿Qué es cada frase?", "The mayor's office wants to cut down the ceiba, the oldest tree in the square. What is each sentence?", "A prefeitura quer cortar a ceiba, a árvore mais velha da praça. O que é cada frase?"),
        grupos: [t("A favor de cortarla", "For cutting it down", "A favor de cortá-la"), t("En contra", "Against", "Contra"), t("Solo un dato", "Just a fact", "Só um dado")],
        items: [
          { p: "En enero cayó una rama sobre un carro: puede volver a pasar.", k: 0, e: t("Habla de un peligro.", "It's about a danger.", "Fala de um perigo.") },
          { p: "Mide veinte metros.", k: 2, e: t("Es una medida: no toma partido.", "It's a measurement: it takes no side.", "É uma medida: não toma partido.") },
          { p: "Cortarla toma un día; que crezca otra, un siglo.", k: 1, e: t("Muestra lo que se perdería.", "It shows what would be lost.", "Mostra o que se perderia.") },
          { p: "Fue sembrada en 1921.", k: 2, e: t("Es una fecha.", "It's a date.", "É uma data.") },
          { p: "Sus raíces rompen los tubos del agua cada año.", k: 0, e: t("Es un problema que causa el árbol.", "It's a problem the tree causes.", "É um problema que a árvore causa.") },
          { p: "Sin su sombra, nadie se quedaría en la plaza.", k: 1, e: t("Dice para qué sirve.", "It says what it is good for.", "Diz para que serve.") },
          { p: "La plaza tiene cuatro entradas.", k: 2, e: t("No tiene que ver con cortarla o no.", "It has nothing to do with cutting it down.", "Não tem a ver com cortá-la ou não.") },
          { p: "Con lo que cuesta cuidarla se siembran cien árboles.", k: 0, e: t("Propone gastar ese dinero en otra cosa.", "It suggests spending that money on something else.", "Propõe gastar esse dinheiro em outra coisa.") },
          { p: "Un barrio también está hecho de lo que recuerda.", k: 1, e: t("Defiende el árbol como memoria.", "It defends the tree as memory.", "Defende a árvore como memória.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee el caso por partes: elige, arma y completa.", "Read the case in parts: choose, build and complete.", "Leia o caso por partes: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "«El cierre de la plaza sorprendió a los vendedores». Los vendedores ___.", o: [m("lo habían pedido"), m("no lo esperaban"), m("ya lo sabían")], k: 1, e: t("«El cierre»: que cerraran la plaza. Fue una sorpresa.", "«El cierre»: the fact that it was closed. It was a surprise.", "«El cierre»: o fato de fecharem a praça. Foi uma surpresa.") },
          { tipo: "completa", p: "Cerraron la plaza el lunes. El ___ fue el lunes.", k: ["cierre"], e: t("cerrar → el cierre", "cerrar → el cierre", "cerrar → el cierre"), h: t("Sustantivo de «cerrar», con «ie».", "Noun from «cerrar», with «ie».", "Substantivo de «cerrar», com «ie».") },
          { tipo: "elige", p: "«La petición de los vecinos lleva tres mil firmas». Los vecinos ___.", o: [m("piden algo juntos"), m("firmaron un contrato"), m("perdieron un juicio")], k: 0, e: t("Petición: lo que se pide, por escrito.", "Petición: what is asked for, in writing.", "Petición: o que se pede, por escrito.") },
          { tipo: "dialogo", l: [["Vecina", "¿Y la alcaldía qué contestó?"], ["Vecino", "Nada. Su ___ a hablar nos preocupa."]], o: [m("negado"), m("negativa"), m("negarse")], k: 1, e: t("negarse a → la negativa a", "negarse a → la negativa a", "negarse a → la negativa a") },
          { tipo: "ordena", p: t("Por eso pedimos una reunión.", "We have the right to give our opinion.", "Temos direito a dar a nossa opinião."), k: ["Tenemos derecho a opinar."], x: ["opinando", "por"], e: t("Tener derecho a + infinitivo.", "Tener derecho a + infinitive.", "Tener derecho a + infinitivo.") },
          { tipo: "completa", p: "Buenas tardes. Hablo en ___ de los vecinos de la plaza.", k: ["nombre", "representación"], e: t("En nombre de: representando a alguien.", "En nombre de: on behalf of.", "En nombre de: representando alguém."), h: t("Es lo que tienes en tu documento, junto al apellido.", "It is on your ID, next to your surname.", "Está no seu documento, junto ao sobrenome.") },
          { tipo: "dialogo", l: [["Concejal", "Les ofrecemos diez árboles nuevos ___ de la ceiba."], ["Vecina", "¿Y quién espera cien años?"]], o: [m("en nombre"), m("a favor"), m("a cambio")], k: 2, e: t("Dar algo para recibir otra cosa: «a cambio de».", "To give something and get something else: «a cambio de».", "Dar algo para receber outra coisa: «a cambio de».") },
          { tipo: "ordena", p: t("No es solo un árbol.", "The memory of the neighbourhood is at stake.", "A memória do bairro está em jogo."), k: ["La memoria del barrio está en juego.", "Está en juego la memoria del barrio."], x: ["jugar", "es"], e: t("Estar en juego: poder perderse.", "Estar en juego: to be at stake.", "Estar en juego: poder se perder.") },
          { tipo: "elige", p: "«Tras la reunión, la alcaldía dio marcha atrás». La alcaldía ___.", o: [m("cortó la ceiba"), m("cambió de decisión"), m("pidió más firmas")], k: 1, e: t("Dar marcha atrás: cambiar una decisión ya tomada.", "Dar marcha atrás: to back down.", "Dar marcha atrás: voltar atrás.") },
          { tipo: "completa", p: "Se ganó la ceiba, pero se perdió la confianza. Esa ___ tardará más en sanar.", k: ["pérdida"], e: t("perder → la pérdida, con tilde", "perder → la pérdida, with an accent", "perder → la pérdida, com acento"), h: t("Sustantivo de «perder».", "Noun from «perder».", "Substantivo de «perder».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases con un sustantivo.", "Join the two sentences with a noun.", "Una as duas frases com um substantivo."),
        items: [
          { p: "Cerraron el parque. Fue un error. (el cierre)", k: ["El cierre del parque fue un error."], e: t("cerrar → el cierre de…", "cerrar → el cierre de…", "cerrar → el cierre de…"), h: m("El cierre del…") },
          { p: "Devolvieron los libros. Fue rápido. (la devolución)", k: ["La devolución de los libros fue rápida."], e: t("La devolución → rápida.", "La devolución → rápida.", "La devolución → rápida."), h: m("La devolución de…") },
          { p: "Compraron el edificio. Fue un secreto. (la compra)", k: ["La compra del edificio fue un secreto."], e: t("comprar → la compra de…", "comprar → la compra de…", "comprar → la compra de…"), h: m("La compra del…") },
          { p: "Se negaron a firmar. Me sorprendió. (su negativa)", k: ["Su negativa a firmar me sorprendió.", "Me sorprendió su negativa a firmar."], e: t("negarse a → la negativa a", "negarse a → la negativa a", "negarse a → la negativa a"), h: m("Su negativa a…") },
          { p: "Hallaron un barco. Fue noticia. (el hallazgo)", k: ["El hallazgo de un barco fue noticia.", "El hallazgo del barco fue noticia."], e: t("hallar → el hallazgo de…", "hallar → el hallazgo de…", "hallar → el hallazgo de…"), h: m("El hallazgo de…") },
          { p: "Entregan los premios el viernes. (la entrega)", k: ["La entrega de los premios es el viernes.", "La entrega de premios es el viernes.", "La entrega de los premios será el viernes.", "La entrega de premios será el viernes.", "El viernes es la entrega de los premios."], e: t("Un evento «es» en una fecha: «la entrega es el viernes».", "An event «es» on a date: «la entrega es el viernes».", "Um evento «es» numa data: «la entrega es el viernes»."), h: m("La entrega de…") },
          { p: "Robaron el cuadro. Nadie se dio cuenta. (del robo)", k: ["Nadie se dio cuenta del robo del cuadro.", "Nadie se dio cuenta del robo."], e: t("robar → el robo. De + el = del.", "robar → el robo. De + el = del.", "robar → el robo. De + el = del."), h: m("Nadie se dio cuenta del…") },
          { p: "Nadie me puede prohibir que reclame. (tengo derecho)", k: ["Tengo derecho a reclamar.", "Yo tengo derecho a reclamar."], e: t("Tener derecho a + infinitivo.", "Tener derecho a + infinitive.", "Tener derecho a + infinitivo."), h: m("Tengo derecho…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe una carta al concejo sobre algo de tu ciudad que quieren cerrar, cortar o cambiar: cuenta el caso, reconoce una razón del otro lado y da la tuya. El imprevisto: un concejal dice «Eso es nostalgia, no un argumento». Respóndele en la misma carta. Para terminar, defiéndela en voz alta sin mirar. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write a letter to the city council about something in your city that they want to close, cut down or change: tell the case, acknowledge a reason on the other side and give your own. The surprise: a councillor says «Eso es nostalgia, no un argumento». Answer in the same letter. To finish, defend it out loud without looking. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva uma carta à câmara municipal sobre algo da sua cidade que querem fechar, cortar ou mudar: conte o caso, reconheça uma razão do outro lado e dê a sua. O imprevisto: um vereador diz «Eso es nostalgia, no un argumento». Responda na mesma carta. Para terminar, defenda-a em voz alta sem olhar. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Escribo en nombre de…", "El cierre de… / La pérdida de…", "Es cierto que…; ahora bien, …", "Lo que está en juego es…", "Tenemos derecho a…", "Al concejal que habla de nostalgia le digo que…"],
      lista: [
        t("El caso, con dos sustantivos: «el cierre», «la pérdida»…", "The case, with two nouns: «el cierre», «la pérdida»…", "O caso, com dois substantivos: «el cierre», «la pérdida»…"),
        t("Una razón del otro lado: «es cierto que…».", "A reason on the other side: «es cierto que…».", "Uma razão do outro lado: «es cierto que…»."),
        t("Tu posición y dos razones.", "Your position and two reasons.", "A sua posição e duas razões."),
        t("Una respuesta para el concejal.", "An answer for the councillor.", "Uma resposta para o vereador.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
