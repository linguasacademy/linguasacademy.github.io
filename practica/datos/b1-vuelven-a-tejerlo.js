/* Práctica autónoma · B1 · Vuelven a tejerlo (G31 perífrasis) · contexto nuevo: una librería de barrio que casi cierra · estilo libro (dic. 2026)
   Sopa con las palabras de la clase, empareja, mezcla (lectura corta por partes: elige / chat / arma), transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-vuelven-a-tejerlo"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás entender y contar cuánto tiempo lleva algo, qué sigue, qué terminó y qué volvió a empezar.", "By the end, you'll be able to understand and say how long something has been going on, what continues, what stopped and what started again.", "Ao terminar, você conseguirá entender e contar há quanto tempo algo acontece, o que continua, o que terminou e o que voltou a começar."),
    repaso: [
      t("Llevo un año leyendo en el bus. → empezó hace un año y sigue", "Llevo un año leyendo en el bus. → started a year ago and continues", "Llevo un año leyendo en el bus. → começou há um ano e continua"),
      t("Dejé de comprar revistas. → ya no", "Dejé de comprar revistas. → not any more", "Dejé de comprar revistas. → não mais"),
      t("Volvieron a abrir. → otra vez", "Volvieron a abrir. → again", "Volvieron a abrir. → outra vez"),
      t("Acaban de cerrar. → hace un momento", "Acaban de cerrar. → a moment ago", "Acaban de cerrar. → agora há pouco"),
      t("Están a punto de cerrar. → falta muy poco", "Están a punto de cerrar. → very soon", "Están a punto de cerrar. → falta muito pouco")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del tema.", "Find the words on this topic.", "Encontre as palavras do tema."),
        items: [
          { k: "puente", g: t("Sirve para pasar de un lado del río al otro.", "It lets you get from one side of the river to the other.", "Serve para passar de um lado do rio ao outro.") },
          { k: "cuerda", g: t("Sirve para amarrar.", "You tie things with it.", "Serve para amarrar.") },
          { k: "paja", g: t("Hierba seca.", "Dry grass.", "Capim seco.") },
          { k: "orilla", g: t("El borde del río.", "The edge of the river.", "A beira do rio.") },
          { k: "lazo", g: t("Lo que une a dos personas.", "What joins two people.", "O que une duas pessoas.") },
          { k: "tejer", g: t("Hacer un saco con lana.", "To make a sweater with wool.", "Fazer um suéter com lã.") },
          { k: "torcer", g: t("Dar vueltas a una tela para sacarle el agua.", "To twist a cloth to get the water out.", "Girar um pano para tirar a água.") },
          { k: "cruzar", g: t("Ir de un andén al otro.", "To go from one pavement to the other.", "Ir de uma calçada à outra.") },
          { k: "renovar", g: t("Cambiar lo viejo por algo nuevo.", "To replace something old with something new.", "Trocar o velho por algo novo.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada situación con lo que dirías.", "Match each situation with what you would say.", "Ligue cada situação ao que você diria."),
        pares: [
          ["Empezaste un libro en marzo y no lo has terminado.", m("Llevo meses leyéndolo.")],
          ["Cerraste el libro hace un minuto.", m("Acabo de leerlo.")],
          ["Te falta una página.", m("Estoy a punto de terminarlo.")],
          ["Te gustó y lo empezaste otra vez.", m("Volví a leerlo.")],
          ["Era aburrido y lo abandonaste.", m("Dejé de leerlo.")],
          ["Es largo, pero no lo abandonas.", m("Sigo leyéndolo.")],
          ["El último libro lo leíste en enero.", m("Llevo meses sin leer.")],
          ["Ibas caminando y entraste un momento a la librería.", m("Paré a comprar un libro.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la historia por partes: elige y arma.", "Read the story in parts: choose and build.", "Leia a história por partes: escolha e monte."),
        items: [
          { tipo: "elige", p: "«Doña Alba lleva treinta años vendiendo libros en la misma esquina». Hoy, doña Alba ___.", o: [m("ya no vende libros"), m("todavía vende libros"), m("va a vender libros")], k: 1, e: t("«Lleva… vendiendo»: empezó antes y sigue.", "«Lleva… vendiendo»: it started before and continues.", "«Lleva… vendiendo»: começou antes e continua.") },
          { tipo: "elige", p: "«Un día la gente dejó de entrar». Antes, la gente ___.", o: [m("entraba"), m("no entraba"), m("casi no entraba")], k: 0, e: t("Si dejó de entrar, antes entraba.", "If people stopped coming in, they used to come in before.", "Se deixou de entrar, antes entrava.") },
          { tipo: "dialogo", l: [["Vecino", "¿Es verdad que va a cerrar?"], ["Doña Alba", "Sí. Estoy a punto ___ entregar las llaves."]], o: [m("a"), m("por"), m("de")], k: 2, e: t("Estar a punto de + infinitivo.", "Estar a punto de + infinitive.", "Estar a punto de + infinitivo.") },
          { tipo: "ordena", p: t("Los vecinos compran ahí desde hace años.", "We've been buying our books here for years.", "Há anos compramos nossos livros aqui."), k: ["Llevamos años comprando los libros aquí.", "Llevamos años comprando aquí los libros."], x: ["comprar", "desde"], e: t("Llevar + tiempo + -ando.", "Llevar + time + -ando.", "Llevar + tempo + -ando.") },
          { tipo: "elige", p: "«Los vecinos se reunieron y la librería volvió a abrir». La librería ___.", o: [m("nunca cerró"), m("abrió por primera vez"), m("estuvo cerrada un tiempo")], k: 2, e: t("Volver a abrir: antes había cerrado.", "Volver a abrir: it had closed before.", "Volver a abrir: antes tinha fechado.") },
          { tipo: "completa", p: "Ahora los niños ___ yendo los sábados a oír cuentos: no han faltado ni una vez.", k: ["siguen", "continúan"], e: t("Seguir + -iendo: continúa.", "Seguir + -iendo: it continues.", "Seguir + -iendo: continua."), h: t("La costumbre continúa. Verbo + «yendo».", "The habit goes on. Verb + «yendo».", "O costume continua. Verbo + «yendo».") },
          { tipo: "dialogo", l: [["Clienta", "¿Todavía tiene el libro de aves?"], ["Doña Alba", "¡Uy! ___ de venderlo. Mire, ahí va el señor."]], o: [m("Acabo"), m("Dejo"), m("Vuelvo")], k: 0, e: t("Hace un momento: «acabo de venderlo».", "A moment ago: «acabo de venderlo».", "Agora há pouco: «acabo de venderlo».") },
          { tipo: "ordena", p: t("Es un buen año: la puerta no se ha cerrado.", "We've gone a whole year without closing.", "Estamos há um ano sem fechar."), k: ["Llevamos un año sin cerrar.", "Llevamos sin cerrar un año."], x: ["cerrando", "no"], e: t("Llevar + tiempo + sin + infinitivo.", "Llevar + time + sin + infinitive.", "Llevar + tempo + sin + infinitivo.") },
          { tipo: "elige", p: "«Doña Alba dejó de contar las ventas y volvió a leer». Ahora doña Alba ___.", o: [m("cuenta y lee"), m("lee y no cuenta"), m("cuenta y no lee")], k: 1, e: t("«Dejó de»: ya no. «Volvió a»: otra vez.", "«Dejó de»: not any more. «Volvió a»: again.", "«Dejó de»: não mais. «Volvió a»: outra vez.") },
          { tipo: "dialogo", l: [["Vecino", "¿Y no piensa descansar?"], ["Doña Alba", "Cuando ___ de gustarme, me voy."]], o: [m("deje"), m("dejará"), m("dejó")], k: 0, e: t("Aún no pasa: «cuando deje de…».", "It hasn't happened yet: «cuando deje de…».", "Ainda não aconteceu: «cuando deje de…».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo de otra manera con el verbo entre paréntesis.", "Say it another way with the verb in brackets.", "Diga de outra maneira com o verbo entre parênteses."),
        items: [
          { p: "Doña Alba ya no fuma. (dejar)", k: ["Doña Alba dejó de fumar.", "Doña Alba ha dejado de fumar.", "Dejó de fumar."], e: t("ya no → dejó de + infinitivo", "ya no → dejó de + infinitive", "ya no → dejó de + infinitivo"), h: m("Doña Alba dejó…") },
          { p: "Abrieron otra vez. (volver)", k: ["Volvieron a abrir."], e: t("otra vez → volvieron a + infinitivo", "otra vez → volvieron a + infinitive", "otra vez → volvieron a + infinitivo"), h: m("Volvieron…") },
          { p: "Todavía vivimos aquí. (seguir)", k: ["Seguimos viviendo aquí.", "Nosotros seguimos viviendo aquí."], e: t("todavía → seguimos + -iendo", "todavía → seguimos + -iendo", "todavía → seguimos + -iendo"), h: m("Seguimos…") },
          { p: "El cartero llegó hace un minuto. (acabar)", k: ["El cartero acaba de llegar.", "Acaba de llegar el cartero."], e: t("hace un minuto → acaba de + infinitivo", "hace un minuto → acaba de + infinitive", "hace un minuto → acaba de + infinitivo"), h: m("El cartero acaba…") },
          { p: "Empecé a coser hace dos años y todavía coso. (llevar)", k: ["Llevo dos años cosiendo.", "Llevo 2 años cosiendo.", "Yo llevo dos años cosiendo."], e: t("llevo + tiempo + -iendo", "llevo + time + -iendo", "llevo + tempo + -iendo"), h: m("Llevo dos años…") },
          { p: "La última vez que bailé fue hace un mes. (llevar)", k: ["Llevo un mes sin bailar.", "Yo llevo un mes sin bailar."], e: t("llevo + tiempo + sin + infinitivo", "llevo + time + sin + infinitive", "llevo + tempo + sin + infinitivo"), h: m("Llevo un mes…") },
          { p: "La película empieza ya. (estar)", k: ["La película está a punto de empezar.", "Está a punto de empezar la película.", "La película está por empezar."], e: t("falta muy poco → está a punto de", "very soon → está a punto de", "falta muito pouco → está a punto de"), h: m("La película está…") },
          { p: "Mi papá me llamó otra vez. (volver)", k: ["Mi papá me volvió a llamar.", "Mi papá volvió a llamarme.", "Me volvió a llamar mi papá.", "Mi papá me ha vuelto a llamar."], e: t("«Me» va antes o al final: las dos sirven.", "«Me» goes before or at the end: both work.", "«Me» vai antes ou no final: as duas servem."), h: m("Mi papá me volvió…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un negocio de tu barrio está a punto de cerrar. Escribe un mensaje para el grupo de vecinos: cuenta su historia y di por qué vale la pena salvarlo. El imprevisto: alguien contesta «Yo ya compro todo por internet». Respóndele en el mismo texto. Para terminar, dilo en voz alta sin mirar. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A business in your neighbourhood is about to close. Write a message to the neighbours' group: tell its story and say why it is worth saving. The surprise: somebody replies «Yo ya compro todo por internet». Answer them in the same text. To finish, say it out loud without looking. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um negócio do seu bairro está prestes a fechar. Escreva uma mensagem para o grupo de vizinhos: conte a história dele e diga por que vale a pena salvá-lo. O imprevisto: alguém responde «Yo ya compro todo por internet». Responda no mesmo texto. Para terminar, diga em voz alta sem olhar. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Vecinos: … está a punto de…", "Lleva… años…-ando / -iendo", "La gente dejó de…", "Yo sigo…-ando / -iendo porque…", "Si volvemos a…, …", "A quien compra por internet le digo que…"],
      lista: [
        t("Cuánto tiempo lleva: «lleva… -ando».", "How long it has been going: «lleva… -ando».", "Há quanto tempo existe: «lleva… -ando»."),
        t("Qué dejó de pasar y qué sigue.", "What stopped and what continues.", "O que deixou de acontecer e o que continua."),
        t("Una propuesta: «si volvemos a…».", "A suggestion: «si volvemos a…».", "Uma proposta: «si volvemos a…»."),
        t("Una respuesta para el vecino que no está de acuerdo.", "An answer for the neighbour who disagrees.", "Uma resposta para o vizinho que não concorda.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
