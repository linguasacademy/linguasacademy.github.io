/* Práctica autónoma · B2 · El teatro vacío (G36 ser / estar + participio) · contexto nuevo: el carro del abuelo, encontrado en un garaje · estilo libro (dic. 2026)
   Crucigrama con las palabras de la clase, completa la historia, mezcla (elige / chat / arma / completa), transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-el-teatro-vacio"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Al terminar, podrás contar qué le pasó a algo, cómo quedó y quién lo hizo.", "By the end, you'll be able to say what happened to something, how it ended up and who did it.", "Ao terminar, você conseguirá contar o que aconteceu com algo, como ficou e quem fez."),
    repaso: [
      t("El carro fue pintado por mi tío. → qué pasó", "El carro fue pintado por mi tío. → what happened", "El carro fue pintado por mi tío. → o que aconteceu"),
      t("El carro está pintado. → cómo está hoy", "El carro está pintado. → its state today", "El carro está pintado. → como está hoje"),
      t("El carro ya estaba pintado. → cómo lo encontré", "El carro ya estaba pintado. → how I found it", "El carro ya estaba pintado. → como o encontrei"),
      t("El carro quedó como nuevo. → el resultado", "El carro quedó como nuevo. → the result", "El carro quedó como nuevo. → o resultado"),
      t("El carro está siendo revisado. → en este momento", "El carro está siendo revisado. → right now", "El carro está siendo revisado. → neste momento")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con las palabras de la clase.", "Complete the crossword with the words from the class.", "Complete as palavras cruzadas com as palavras da aula."),
        items: [
          { k: "fachada", c: "Lo que ves de una casa desde la calle." },
          { k: "butaca", c: "En el cine, cada persona tiene la suya." },
          { k: "gotera", c: "Cuando llueve, moja el piso de la sala." },
          { k: "restaurar", c: "Devolverle a un mueble viejo su aspecto original." },
          { k: "demoler", c: "Se hace con máquinas y deja polvo y ladrillos." },
          { k: "sellar", c: "Cerrar una puerta para que nadie la abra." },
          { k: "columna", c: "Es alta, de piedra o cemento, y aguanta mucho peso." },
          { k: "escombros", c: "Se los llevan en camiones después de tumbar una pared." }
        ]
      },
      {
        tipo: "completa",
        consigna: t("El carro del abuelo: completa la historia.", "Grandpa's car: complete the story.", "O carro do avô: complete a história."),
        items: [
          { p: "El carro ___ comprado en 1965. (ser)", k: ["fue"], e: t("Un hecho terminado, con fecha: «fue comprado».", "A finished event with a date: «fue comprado».", "Um fato terminado, com data: «fue comprado»."), h: t("Alguien lo compró un día. ¿Qué pasó?", "Someone bought it one day. What happened?", "Alguém o comprou um dia. O que aconteceu?") },
          { p: "Cuando lo encontramos, ___ cubierto de polvo. (estar)", k: ["estaba"], e: t("Así lo encontramos: «estaba cubierto».", "That is how we found it: «estaba cubierto».", "Foi assim que o encontramos: «estaba cubierto»."), h: t("Describe el estado en el pasado.", "Describe its state in the past.", "Descreva o estado no passado.") },
          { p: "Las puertas ___ oxidadas y no abrían. (estar)", k: ["estaban"], e: t("Son varias puertas: «estaban oxidadas».", "There are several doors: «estaban oxidadas».", "São várias portas: «estaban oxidadas»."), h: t("Mira «abrían»: mismo tiempo, y son varias.", "Look at «abrían»: same tense, and more than one.", "Veja «abrían»: mesmo tempo, e são várias.") },
          { p: "Con tanta agua, el motor ___ inservible. (quedar)", k: ["quedó", "había quedado"], e: t("El resultado del agua: «quedó inservible».", "The result of the water: «quedó inservible».", "O resultado da água: «quedó inservible»."), h: t("Es el resultado de algo que pasó.", "It is the result of something that happened.", "É o resultado de algo que aconteceu.") },
          { p: "Las sillas ___ cosidas de nuevo por mi tía. (ser)", k: ["fueron"], e: t("Dice quién lo hizo: «fueron cosidas por mi tía».", "It says who did it: «fueron cosidas por mi tía».", "Diz quem fez: «fueron cosidas por mi tía»."), h: t("«Por mi tía»: hay alguien que hace la acción.", "«Por mi tía»: someone does the action.", "«Por mi tía»: há alguém que faz a ação.") },
          { p: "El arreglo corrió por ___ de toda la familia.", k: ["cuenta"], e: t("Correr por cuenta de alguien: lo paga esa persona.", "Correr por cuenta de alguien: that person pays.", "Correr por cuenta de alguien: essa pessoa paga."), h: t("Expresión: por … de.", "Expression: por … de.", "Expressão: por … de.") },
          { p: "Duró dos años a ___: sin ruedas y sin vidrios.", k: ["medias"], e: t("A medias: sin terminar.", "A medias: half done.", "A medias: pela metade."), h: t("Sin terminar, en dos palabras.", "Unfinished, in two words.", "Sem terminar, em duas palavras.") },
          { p: "Ahora mismo está ___ revisado por un mecánico. (ser)", k: ["siendo"], e: t("En marcha: «está siendo revisado».", "Under way: «está siendo revisado».", "Em andamento: «está siendo revisado»."), h: t("Ser → … (como «haciendo»).", "Ser → … (like «haciendo»).", "Ser → … (como «haciendo»).") },
          { p: "Las llaves todavía ___ perdidas. (estar)", k: ["están"], e: t("Cómo están hoy: «están perdidas».", "Their state today: «están perdidas».", "Como estão hoje: «están perdidas»."), h: t("«Todavía»: es hoy.", "«Todavía»: it is today.", "«Todavía»: é hoje.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Sigue la historia: elige, arma y completa.", "Follow the story: choose, build and complete.", "Siga a história: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "«El carro está vendido». Eso quiere decir que ___.", o: [m("ya tiene dueño nuevo"), m("lo venden mañana"), m("nadie lo quiere")], k: 0, e: t("«Está vendido»: es el resultado; la venta ya pasó.", "«Está vendido»: it's the result; the sale already happened.", "«Está vendido»: é o resultado; a venda já aconteceu.") },
          { tipo: "dialogo", l: [["Primo", "¿Y esos colores?"], ["Abuela", "___ escogidos por tu tía en cinco minutos."]], o: [m("Estuvieron"), m("Fueron"), m("Están")], k: 1, e: t("«Por tu tía»: cuenta la acción, con «ser».", "«Por tu tía»: it tells the action, with «ser».", "«Por tu tía»: conta a ação, com «ser».") },
          { tipo: "ordena", p: t("Son ruedas originales.", "The wheels were brought from another country.", "As rodas foram trazidas de outro país."), k: ["Las ruedas fueron traídas de otro país."], x: ["estaban", "traído"], e: t("Fueron + traídas: concuerda con «las ruedas».", "Fueron + traídas: it agrees with «las ruedas».", "Fueron + traídas: concorda com «las ruedas».") },
          { tipo: "elige", p: "Llegué a las nueve y el garaje ya ___.", o: [m("fue abierto"), m("ha sido abierto"), m("estaba abierto")], k: 2, e: t("Así lo encontré al llegar: «estaba abierto».", "That's how I found it: «estaba abierto».", "Foi assim que o encontrei: «estaba abierto».") },
          { tipo: "dialogo", l: [["Tía", "Es viejo, gasta mucho y no cabe en la casa."], ["Abuela", "Pero ___ la pena guardarlo."]], o: [m("cuesta"), m("vale"), m("corre")], k: 1, e: t("Valer la pena: merecer el esfuerzo.", "Valer la pena: to be worth it.", "Valer la pena: merecer o esforço.") },
          { tipo: "ordena", p: t("Había que sacar el carro rápido.", "The roof was falling apart.", "O teto estava vindo abaixo."), k: ["El techo se estaba viniendo abajo.", "Se estaba viniendo abajo el techo."], x: ["fue", "venido"], e: t("Venirse abajo: «se estaba viniendo abajo».", "Venirse abajo: «se estaba viniendo abajo».", "Venirse abajo: «se estaba viniendo abajo».") },
          { tipo: "elige", p: "En casa dicen «lo arreglaron entre todos». En el periódico dirían «___».", o: [m("fue arreglado por la familia"), m("estaba arreglado por la familia"), m("quedaba arreglado por la familia")], k: 0, e: t("La acción en una noticia: «fue arreglado por…».", "The action in a news story: «fue arreglado por…».", "A ação numa notícia: «fue arreglado por…».") },
          { tipo: "completa", p: "Le cambiaron todo y ___ como nuevo. (quedar)", k: ["quedó", "ha quedado"], e: t("El resultado del arreglo: «quedó como nuevo».", "The result of the repair: «quedó como nuevo».", "O resultado do conserto: «quedó como nuevo»."), h: t("Resultado, en pasado.", "Result, in the past.", "Resultado, no passado.") },
          { tipo: "dialogo", l: [["Primo", "¿Y quién paga la gasolina?"], ["Abuela", "Eso corre ___ mi cuenta."]], o: [m("de"), m("con"), m("por")], k: 2, e: t("Correr por cuenta de alguien; «por mi cuenta».", "Correr por cuenta de alguien; «por mi cuenta».", "Correr por cuenta de alguien; «por mi cuenta».") },
          { tipo: "elige", p: "«La foto fue tomada en 1970». La frase cuenta ___.", o: [m("cómo está la foto"), m("qué pasó ese año"), m("dónde está la foto")], k: 1, e: t("Con «fue», se cuenta un hecho.", "With «fue», you tell an event.", "Com «fue», conta-se um fato.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo de otra manera con la palabra entre paréntesis.", "Say it another way with the word in brackets.", "Diga de outra maneira com a palavra entre parênteses."),
        items: [
          { p: "Mi abuelo compró el carro. (fue)", k: ["El carro fue comprado por mi abuelo."], e: t("Lo comprado va primero; quien compra, con «por».", "What was bought goes first; the buyer, with «por».", "O que foi comprado vem primeiro; quem comprou, com «por»."), h: m("El carro fue…") },
          { p: "Cerraron el garaje y no lo han abierto. (está)", k: ["El garaje está cerrado.", "El garaje sigue cerrado.", "El garaje todavía está cerrado."], e: t("El resultado, hoy: «está cerrado».", "The result, today: «está cerrado».", "O resultado, hoje: «está cerrado»."), h: m("El garaje está…") },
          { p: "Un mecánico está revisando el motor. (siendo)", k: ["El motor está siendo revisado por un mecánico."], e: t("está + siendo + participio", "está + siendo + participle", "está + siendo + particípio"), h: m("El motor está siendo…") },
          { p: "El carro fue vendido ayer. Dilo como en casa. (vendieron)", k: ["Vendieron el carro ayer.", "Ayer vendieron el carro.", "El carro lo vendieron ayer.", "Lo vendieron ayer.", "Ayer lo vendieron."], e: t("Al hablar: «vendieron el carro».", "When talking: «vendieron el carro».", "Ao falar: «vendieron el carro»."), h: m("Vendieron…") },
          { p: "La empresa paga el viaje. (por cuenta de)", k: ["El viaje corre por cuenta de la empresa.", "El viaje va por cuenta de la empresa.", "El viaje es por cuenta de la empresa."], e: t("correr por cuenta de + quien paga", "correr por cuenta de + who pays", "correr por cuenta de + quem paga"), h: m("El viaje corre…") },
          { p: "No terminaron el arreglo. (a medias)", k: ["El arreglo quedó a medias.", "El arreglo está a medias.", "Dejaron el arreglo a medias."], e: t("Sin terminar: «quedó a medias».", "Unfinished: «quedó a medias».", "Sem terminar: «quedó a medias»."), h: m("El arreglo quedó…") },
          { p: "Alguien había roto los vidrios. Así los encontré. (estaban)", k: ["Los vidrios estaban rotos.", "Los vidrios ya estaban rotos.", "Encontré que los vidrios estaban rotos."], e: t("Romper → roto. Concuerda: «rotos».", "Romper → roto. It agrees: «rotos».", "Romper → roto. Concorda: «rotos»."), h: m("Los vidrios estaban…") },
          { p: "Mi tía escribió la carta. (fue)", k: ["La carta fue escrita por mi tía."], e: t("Escribir → escrito. Concuerda: «escrita».", "Escribir → escrito. It agrees: «escrita».", "Escribir → escrito. Concorda: «escrita»."), h: m("La carta fue…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe la historia de un objeto o un lugar viejo que conozcas: qué le pasó, cómo está hoy y qué debería hacerse con él. El imprevisto: un primo tuyo dice «Eso ya no sirve: bótenlo». Respóndele en el mismo texto. Para terminar, cuéntalo en voz alta sin mirar. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write the story of an old object or place you know: what happened to it, what state it is in today and what should be done with it. The surprise: a cousin of yours says «Eso ya no sirve: bótenlo». Answer them in the same text. To finish, tell it out loud without looking. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva a história de um objeto ou lugar velho que você conheça: o que aconteceu, como está hoje e o que deveria ser feito com ele. O imprevisto: um primo seu diz «Eso ya no sirve: bótenlo». Responda no mesmo texto. Para terminar, conte em voz alta sem olhar. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Fue… (comprado, construido, traído) en…", "Con los años quedó…", "Hoy está…", "Vale la pena… porque…", "El arreglo correría por cuenta de…", "A mi primo le digo que…"],
      lista: [
        t("Qué le pasó: «fue» + participio.", "What happened to it: «fue» + participle.", "O que aconteceu: «fue» + particípio."),
        t("Cómo está o cómo quedó.", "What state it is in, or how it ended up.", "Como está ou como ficou."),
        t("Qué debería hacerse y por cuenta de quién.", "What should be done and who should pay.", "O que deveria ser feito e por conta de quem."),
        t("Una respuesta para tu primo.", "An answer for your cousin.", "Uma resposta para o seu primo.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
