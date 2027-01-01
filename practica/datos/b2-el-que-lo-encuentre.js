/* Práctica autónoma · B2 · El que lo encuentre, que avise (adultos · relativos con indicativo o subjuntivo) · contexto nuevo: unos excursionistas buscan guía · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-el-que-lo-encuentre"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "viajes",
    objetivo: t("Al terminar, podrás describir lo que buscas y distinguirlo de lo que ya conoces.", "By the end, you'll be able to describe what you are looking for and tell it apart from what you already know.", "Ao terminar, você conseguirá descrever o que procura e distinguir do que já conhece."),
    repaso: [
      t("Busco a alguien que la haya visto.", "I'm looking for someone who has seen her.", "Procuro alguém que a tenha visto."),
      t("No hay nadie que sepa.", "There's nobody who knows.", "Não há ninguém que saiba."),
      t("El que lo encuentre, que avise.", "Whoever finds it, let us know.", "Quem encontrar, avise."),
      t("Algo no cuadra.", "Something doesn't add up.", "Alguma coisa não bate."),
      t("Donde tú digas.", "Wherever you say.", "Onde você disser.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del tema.", "Find the words on this topic.", "Encontre as palavras do tema."),
        items: [
          { k: "mancha", g: t("parte de otro color en el pelo", "the patch, the marking", "a mancha") },
          { k: "collar", g: t("lo que lleva la mascota en el cuello", "the collar", "a coleira") },
          { k: "garras", g: t("las uñas de un gato", "the claws", "as garras") },
          { k: "tejado", g: t("la parte de arriba de la casa", "the (tiled) roof", "o telhado") },
          { k: "cojear", g: t("caminar mal por una pata", "to limp", "mancar") },
          { k: "rondar", g: t("andar siempre por el mismo lugar", "to hang around", "rondar") },
          { k: "avisar", g: t("decirlo a quien necesita saberlo", "to let someone know", "avisar") },
          { k: "recompensa", g: t("lo que das a quien te ayuda", "the reward", "a recompensa") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Un grupo quiere subir a una laguna y no tiene guía. Lo que nombran, ¿lo conocen, lo buscan o dicen que no hay?", "A group wants to climb to a mountain lake and has no guide. What they mention: do they know it, are they looking for it, or do they say there is none?", "Um grupo quer subir até uma lagoa e não tem guia. O que mencionam: conhecem, procuram ou dizem que não há?"),
        grupos: [t("lo conocen", "they know it", "conhecem"), t("lo buscan", "they are looking", "procuram"), t("dicen que no hay", "they say there is none", "dizem que não há")],
        items: [
          { p: "Necesitamos un guía que hable quechua.", k: 1, e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo.") },
          { p: "Tenemos un mapa que muestra los ríos.", k: 0, e: t("Sabes que existe y cuál es: indicativo.", "You know it exists and which one it is: indicative.", "Você sabe que existe e qual é: indicativo.") },
          { p: "No hay nadie que suba en abril.", k: 2, e: t("Dices que no existe: subjuntivo.", "You say it doesn't exist: subjunctive.", "Você diz que não existe: subjuntivo.") },
          { p: "Contraten al señor que vende sombreros.", k: 0, e: t("Sabes que existe y cuál es: indicativo.", "You know it exists and which one it is: indicative.", "Você sabe que existe e qual é: indicativo.") },
          { p: "Buscamos un refugio donde quepan nueve.", k: 1, e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo.") },
          { p: "No hay ningún camino corto que sea seguro.", k: 2, e: t("Dices que no existe: subjuntivo.", "You say it doesn't exist: subjunctive.", "Você diz que não existe: subjuntivo.") },
          { p: "¿Alguien sabe de una guía que tenga carro?", k: 1, e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo.") },
          { p: "Hay una mujer que sube todos los sábados.", k: 0, e: t("Sabes que existe y cuál es: indicativo.", "You know it exists and which one it is: indicative.", "Você sabe que existe e qual é: indicativo.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("El grupo sigue buscando: elige, arma y completa.", "The group keeps looking: choose, build and complete.", "O grupo continua procurando: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Nora", "¿A quién llamamos?"], ["Beto", "Ni idea. A alguien que ___ el camino."]], o: [m("conoce"), m("conozca"), m("conocerá")], k: 1, e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo.") },
          { tipo: "elige", p: "Mi prima tiene una carpa que ___ dos kilos.", o: [m("pese"), m("pesara"), m("pesa")], k: 2, e: t("Sabes que existe y cuál es: indicativo.", "You know it exists and which one it is: indicative.", "Você sabe que existe e qual é: indicativo.") },
          { tipo: "completa", p: "No hay ningún bus que ___ antes de las seis. (salir)", k: ["salga"], e: t("Dices que no existe: subjuntivo.", "You say it doesn't exist: subjunctive.", "Você diz que não existe: subjuntivo."), h: t("yo salgo → que …", "yo salgo → que …", "yo salgo → que …") },
          { tipo: "ordena", p: t("Beto no sabe quién llegará primero. Da la orden.", "Whoever arrives first, light the fire.", "Quem chegar primeiro, acenda o fogo."), k: ["El que llegue primero, que prenda el fuego.", "El que llegue primero que prenda el fuego."], x: ["llegó", "prender"], e: t("Vale para cualquiera: subjuntivo.", "It applies to anyone: subjunctive.", "Vale para qualquer um: subjuntivo.") },
          { tipo: "dialogo", l: [["Nora", "¿Dónde dormimos?"], ["Beto", "Donde ustedes ___. A mí me da igual."]], o: [m("quieran"), m("quieren"), m("querían")], k: 0, e: t("Vale para cualquiera: subjuntivo.", "It applies to anyone: subjunctive.", "Vale para qualquer um: subjuntivo.") },
          { tipo: "elige", p: "Ya sé quién es: es la guía que ___ a mi hermano el año pasado.", o: [m("lleve"), m("llevó"), m("llevara")], k: 1, e: t("Sabes que existe y cuál es: indicativo.", "You know it exists and which one it is: indicative.", "Você sabe que existe e qual é: indicativo.") },
          { tipo: "completa", p: "¿Hay alguien que ya ___ subido a la laguna? (haber)", k: ["haya"], e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo."), h: t("haber: que alguien …", "haber: que alguien …", "haber: que alguien …") },
          { tipo: "ordena", p: t("Nora ya perdió la paciencia.", "I do not know anyone who wants to come.", "Não conheço ninguém que queira vir."), k: ["No conozco a nadie que quiera venir."], x: ["quiere", "alguien"], e: t("Dices que no existe: subjuntivo.", "You say it doesn't exist: subjunctive.", "Você diz que não existe: subjuntivo.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cambia la frase según lo que dice el paréntesis.", "Change the sentence to match the brackets.", "Mude a frase conforme o que dizem os parênteses."),
        items: [
          { p: "Conozco a un guía que habla inglés. (busco)", k: ["Busco un guía que hable inglés.", "Busco a un guía que hable inglés."], e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo."), h: m("Busco…") },
          { p: "Hay un camino que llega hasta arriba. (no hay)", k: ["No hay ningún camino que llegue hasta arriba.", "No hay un camino que llegue hasta arriba.", "No hay camino que llegue hasta arriba.", "No hay ninguno que llegue hasta arriba."], e: t("Dices que no existe: subjuntivo.", "You say it doesn't exist: subjunctive.", "Você diz que não existe: subjuntivo."), h: m("No hay…") },
          { p: "Alquilamos una casa que tiene chimenea. (queremos alquilar)", k: ["Queremos alquilar una casa que tenga chimenea."], e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo."), h: m("Queremos…") },
          { p: "Hay alguien que sabe leer el mapa. (¿hay…?)", k: ["¿Hay alguien que sepa leer el mapa?"], e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo."), h: m("¿Hay alguien…?") },
          { p: "Busco una linterna que no pese. (tengo)", k: ["Tengo una linterna que no pesa."], e: t("Sabes que existe y cuál es: indicativo.", "You know it exists and which one it is: indicative.", "Você sabe que existe e qual é: indicativo."), h: m("Tengo…") },
          { p: "Encontré a alguien que me ayudó. (no encontré a nadie)", k: ["No encontré a nadie que me ayudara.", "No encontré a nadie que me ayudase."], e: t("No existe y es pasado: «-ra», como «hablara».", "It doesn't exist and it is past: «-ra», like «hablara».", "Não existe e é passado: «-ra»."), h: m("No encontré…") },
          { p: "Conozco un lugar donde venden botas. (¿conoces…?)", k: ["¿Conoces un lugar donde vendan botas?", "¿Conoces algún lugar donde vendan botas?", "¿Conoces un lugar donde venden botas?"], e: t("No sabes cuál es, o si existe: subjuntivo.", "You don't know which one, or whether it exists: subjunctive.", "Você não sabe qual é, ou se existe: subjuntivo."), h: m("¿Conoces…?") },
          { p: "Si alguien tiene frío, que lo diga. (el que)", k: ["El que tenga frío, que lo diga.", "El que tenga frío que lo diga."], e: t("Vale para cualquiera: subjuntivo.", "It applies to anyone: subjunctive.", "Vale para qualquer um: subjuntivo."), h: m("El que…") }
        ]
      }
    ],
    reto: {
      consigna: t("Vas a hacer un viaje difícil y te falta un compañero. Escribe el anuncio: qué tienes ya, qué persona buscas y qué no aceptas. Pero alguien te responde: «Yo voy, aunque nunca he caminado más de una hora». Escribe el anuncio y, debajo, tu respuesta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are planning a tough trip and you need a companion. Write the ad: what you already have, what kind of person you are looking for and what you won't accept. But someone replies: «Yo voy, aunque nunca he caminado más de una hora». Write the ad and, below it, your answer. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você vai fazer uma viagem difícil e falta um companheiro. Escreva o anúncio: o que você já tem, que pessoa procura e o que não aceita. Mas alguém responde: «Yo voy, aunque nunca he caminado más de una hora». Escreva o anúncio e, embaixo, a sua resposta. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Busco a alguien que…", "Ya tengo una carpa que…", "No me sirve nadie que…", "El que quiera venir, que…"],
      lista: [
        t("Tres rasgos de quien busco, en subjuntivo.", "Three traits of the person I want, in the subjunctive.", "Três traços de quem procuro, no subjuntivo."),
        t("Una cosa que ya tengo, en indicativo.", "One thing I already have, in the indicative.", "Uma coisa que já tenho, no indicativo."),
        t("Una respuesta clara y amable.", "A clear, kind answer.", "Uma resposta clara e gentil.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
