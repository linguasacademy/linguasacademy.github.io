/* Práctica autónoma · B1 · Para abrir en diez años (cuando / en cuanto / hasta que / antes de que + subjuntivo) · contexto nuevo: una huerta en el balcón · estilo libro (dic. 2026)
   Crucigrama con las palabras de la clase, completa, mezcla (elige / chat / arma), transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-para-abrir-en-diez-anos"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás dejar por escrito qué hacer en el futuro: cuándo, hasta cuándo y antes de qué.", "By the end, you'll be able to leave written instructions for the future: when, until when and before what.", "Ao terminar, você conseguirá deixar por escrito o que fazer no futuro: quando, até quando e antes de quê."),
    repaso: [
      t("Cuando salga el sol, abre la ventana. → todavía no", "Cuando salga el sol, abre la ventana. → not yet", "Cuando salga el sol, abre la ventana. → ainda não"),
      t("Cuando sale el sol, abro la ventana. → siempre", "Cuando sale el sol, abro la ventana. → always", "Cuando sale el sol, abro la ventana. → sempre"),
      t("Cuando salió el sol, abrí la ventana. → ya pasó", "Cuando salió el sol, abrí la ventana. → already happened", "Cuando salió el sol, abrí la ventana. → já aconteceu"),
      t("Riega antes de que haga calor. / Riega antes de salir.", "Water before it gets hot. / Water before going out.", "Regue antes que faça calor. / Regue antes de sair.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con las palabras de la clase.", "Complete the crossword with the words from the class.", "Complete as palavras cruzadas com as palavras da aula."),
        items: [
          { k: "sobre", c: "Papel doblado donde metes una carta." },
          { k: "etiqueta", c: "Papel pequeño que dice qué hay en un frasco." },
          { k: "enterrar", c: "Poner algo bajo tierra." },
          { k: "botar", c: "Poner en la basura." },
          { k: "prometer", c: "Dar tu palabra de que harás algo." },
          { k: "entregar", c: "Poner algo en las manos de otra persona." },
          { k: "recuerdo", c: "Objeto que te hace pensar en un viaje o en alguien." },
          { k: "sellar", c: "Cerrar algo para que nadie lo abra." },
          { k: "apenas", c: "Justo en el momento en que algo pasa: «___ llegues, avísame»." }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Vas a viajar y tu vecina cuidará la huerta de tu balcón. Completa la nota.", "You are going away and your neighbour will look after your balcony garden. Complete the note.", "Você vai viajar e a sua vizinha cuidará da horta da sua varanda. Complete o bilhete."),
        items: [
          { p: "Cuando ___ las primeras hojas, pon la matera al sol. (salir)", k: ["salgan"], e: t("Todavía no han salido: «salgan».", "They haven't come out yet: «salgan».", "Ainda não saíram: «salgan»."), h: t("Son varias hojas y aún no existen.", "There are several leaves and they don't exist yet.", "São várias folhas e ainda não existem.") },
          { p: "Riega los tomates antes de que ___ calor. (hacer)", k: ["haga"], e: t("«Antes de que» lleva siempre subjuntivo: «haga».", "«Antes de que» always takes the subjunctive: «haga».", "«Antes de que» leva sempre subjuntivo: «haga»."), h: t("Hago → …", "Hago → …", "Hago → …") },
          { p: "No cortes la lechuga hasta que ___ grande. (estar)", k: ["esté"], e: t("Hasta ese momento futuro: «esté».", "Until that future moment: «esté».", "Até esse momento futuro: «esté»."), h: t("Con tilde al final.", "With an accent at the end.", "Com acento no final.") },
          { p: "Cada vez que ___, entro las materas. (llover)", k: ["llueve"], e: t("Pasa siempre: «llueve», sin subjuntivo.", "It always happens: «llueve», no subjunctive.", "Acontece sempre: «llueve», sem subjuntivo."), h: t("Es una costumbre, no un plan.", "It is a habit, not a plan.", "É um costume, não um plano.") },
          { p: "En cuanto ___ un tomate rojo, cómetelo. (ver, tú)", k: ["veas"], e: t("Todavía no lo has visto: «veas».", "You haven't seen it yet: «veas».", "Você ainda não o viu: «veas»."), h: t("Veo → …", "Veo → …", "Veo → …") },
          { p: "Cuando ___ las semillas, no sabía nada de plantas. (comprar, yo)", k: ["compré"], e: t("Ya pasó: «compré».", "It already happened: «compré».", "Já aconteceu: «compré»."), h: t("Mira «no sabía»: habla del pasado.", "Look at «no sabía»: it is about the past.", "Veja «no sabía»: fala do passado.") },
          { p: "Cierra bien la ventana antes de ___. (salir)", k: ["salir"], e: t("La misma persona cierra y sale: infinitivo.", "The same person closes and leaves: infinitive.", "A mesma pessoa fecha e sai: infinitivo."), h: t("No hay «que»: el verbo no cambia.", "There is no «que»: the verb doesn't change.", "Não há «que»: o verbo não muda.") },
          { p: "Apenas ___ a Lima, te escribo. (llegar, yo)", k: ["llegue"], e: t("llegar → llegue, con «gu».", "llegar → llegue, with «gu».", "llegar → llegue, com «gu»."), h: t("El viaje todavía no empieza.", "The trip hasn't started yet.", "A viagem ainda não começou.") },
          { p: "Vuelvo ___ de tres semanas.", k: ["dentro"], e: t("Dentro de + tiempo: después de ese tiempo.", "Dentro de + time: after that time.", "Dentro de + tempo: depois desse tempo."), h: t("Tres semanas a partir de hoy.", "Three weeks from today.", "Três semanas a partir de hoje.") },
          { p: "Espero que las plantas te ___ compañía. (hacer)", k: ["hagan"], e: t("«Espero que» + subjuntivo: «hagan».", "«Espero que» + subjunctive: «hagan».", "«Espero que» + subjuntivo: «hagan»."), h: t("Las plantas: ellas.", "Las plantas: they.", "Las plantas: elas.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("La vecina contesta: elige y arma.", "The neighbour answers: choose and build.", "A vizinha responde: escolha e monte."),
        items: [
          { tipo: "dialogo", l: [["Vecina", "¿Y qué hago cuando ___ las flores?"], ["Tú", "Nada, déjalas quietas."]], o: [m("salen"), m("salgan"), m("salieron")], k: 1, e: t("Aún no hay flores: «salgan».", "There are no flowers yet: «salgan».", "Ainda não há flores: «salgan».") },
          { tipo: "elige", p: "Cuando ___ niña, mi abuela tenía una huerta.", o: [m("era"), m("sea"), m("soy")], k: 0, e: t("Habla del pasado: «era».", "It is about the past: «era».", "Fala do passado: «era».") },
          { tipo: "ordena", p: t("Un límite: la tierra tiene que secarse primero.", "Don't water them until the soil is dry.", "Não as regue até a terra ficar seca."), k: ["No las riegues hasta que la tierra esté seca.", "No las riegues hasta que esté seca la tierra."], x: ["está", "cuando"], e: t("«Hasta que» + algo futuro: «esté».", "«Hasta que» + something future: «esté».", "«Hasta que» + algo futuro: «esté».") },
          { tipo: "elige", p: "Lávate las manos ___ tocar las hojas.", o: [m("antes de que"), m("hasta que"), m("antes de")], k: 2, e: t("Sigue un infinitivo: «antes de tocar».", "An infinitive follows: «antes de tocar».", "Segue um infinitivo: «antes de tocar».") },
          { tipo: "dialogo", l: [["Vecina", "Tu balcón da mucho sol. ¿Muevo las materas?"], ["Tú", "Sí, muévelas antes de que se ___."]], o: [m("quemen"), m("queman"), m("quemar")], k: 0, e: t("«Antes de que» + subjuntivo.", "«Antes de que» + subjunctive.", "«Antes de que» + subjuntivo.") },
          { tipo: "elige", p: "Yo vuelvo el 20; ___, la huerta es tuya.", o: [m("en cuanto"), m("mientras tanto"), m("hasta que")], k: 1, e: t("Mientras tanto: durante ese tiempo.", "Mientras tanto: in the meantime.", "Mientras tanto: enquanto isso.") },
          { tipo: "completa", p: "Siempre que ___ a tu casa, riego un poco. (ir, yo)", k: ["voy"], e: t("Es una costumbre: «voy».", "It is a habit: «voy».", "É um costume: «voy»."), h: t("Pasa siempre: presente normal.", "It always happens: ordinary present.", "Acontece sempre: presente comum.") },
          { tipo: "ordena", p: t("Una promesa para el primer tomate.", "As soon as the first one is ripe, I'll send you a photo.", "Assim que o primeiro estiver maduro, mando uma foto para você."), k: ["En cuanto madure el primero, te mando una foto.", "Te mando una foto en cuanto madure el primero."], x: ["madura", "mandé"], e: t("Todavía está verde: «madure».", "It is still green: «madure».", "Ainda está verde: «madure».") },
          { tipo: "dialogo", l: [["Vecina", "Se secó una planta. ¿La boto?"], ["Tú", "No, no la ___ todavía: a veces vuelve a salir."]], o: [m("botas"), m("botaste"), m("botes")], k: 2, e: t("Orden negativa: «no la botes».", "Negative command: «no la botes».", "Ordem negativa: «no la botes».") },
          { tipo: "elige", p: "Apenas ___ la puerta, el gato se metió en la huerta.", o: [m("abrí"), m("abra"), m("abro")], k: 0, e: t("Ya pasó: «se metió», «abrí».", "It already happened: «se metió», «abrí».", "Já aconteceu: «se metió», «abrí».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Ahora es un plan: empieza por «mañana» y cambia los dos verbos. Usa «voy a…» o el futuro.", "Now it is a plan: start with «mañana» and change both verbs. Use «voy a…» or the future.", "Agora é um plano: comece com «mañana» e mude os dois verbos. Use «voy a…» ou o futuro."),
        items: [
          { p: "Cuando llego, riego. → Mañana, cuando…", k: ["Mañana, cuando llegue, voy a regar.", "Mañana, cuando llegue, regaré.", "Mañana cuando llegue riego."], e: t("llego → llegue", "llego → llegue", "llego → llegue"), h: m("Mañana, cuando lleg…, voy a…") },
          { p: "Cuando termino, descanso. → Mañana, cuando…", k: ["Mañana, cuando termine, voy a descansar.", "Mañana, cuando termine, descansaré.", "Mañana cuando termine descanso."], e: t("termino → termine", "termino → termine", "termino → termine"), h: m("Mañana, cuando termin…, voy a…") },
          { p: "En cuanto puedo, salgo. → Mañana, en cuanto…", k: ["Mañana, en cuanto pueda, voy a salir.", "Mañana, en cuanto pueda, saldré.", "Mañana en cuanto pueda salgo."], e: t("puedo → pueda", "puedo → pueda", "puedo → pueda"), h: m("Mañana, en cuanto pued…, voy a…") },
          { p: "Apenas me levanto, abro la ventana. → Mañana, apenas…", k: ["Mañana, apenas me levante, voy a abrir la ventana.", "Mañana, apenas me levante, abriré la ventana.", "Mañana apenas me levante abro la ventana."], e: t("me levanto → me levante", "me levanto → me levante", "me levanto → me levante"), h: m("Mañana, apenas me levant…") },
          { p: "Cuando hace sol, lavo la ropa. → Mañana, cuando…", k: ["Mañana, cuando haga sol, voy a lavar la ropa.", "Mañana, cuando haga sol, lavaré la ropa.", "Mañana cuando haga sol lavo la ropa."], e: t("hace → haga", "hace → haga", "hace → haga"), h: m("Mañana, cuando ha… sol, voy a…") },
          { p: "Espero hasta que vienes. → Mañana…", k: ["Mañana voy a esperar hasta que vengas.", "Mañana esperaré hasta que vengas.", "Mañana espero hasta que vengas.", "Mañana te voy a esperar hasta que vengas.", "Mañana voy a esperarte hasta que vengas."], e: t("vienes → vengas", "vienes → vengas", "vienes → vengas"), h: m("Mañana voy a esperar hasta que ven…") },
          { p: "Cuando tengo hambre, cocino. → Mañana, cuando…", k: ["Mañana, cuando tenga hambre, voy a cocinar.", "Mañana, cuando tenga hambre, cocinaré.", "Mañana cuando tenga hambre cocino."], e: t("tengo → tenga", "tengo → tenga", "tengo → tenga"), h: m("Mañana, cuando ten… hambre, voy a…") },
          { p: "Cuando nos vemos, hablamos. → Mañana, cuando…", k: ["Mañana, cuando nos veamos, vamos a hablar.", "Mañana, cuando nos veamos, hablaremos.", "Mañana cuando nos veamos hablamos."], e: t("nos vemos → nos veamos", "nos vemos → nos veamos", "nos vemos → nos veamos"), h: m("Mañana, cuando nos ve…, vamos a…") }
        ]
      }
    ],
    reto: {
      consigna: t("Te vas tres semanas y alguien se queda en tu casa. Escríbele una nota con lo que debe hacer y cuándo. El imprevisto: un aparato de tu casa falla a veces. Explica qué hacer cuando eso pase. Para terminar, dilo en voz alta sin mirar el texto. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are leaving for three weeks and somebody is staying at your place. Write a note saying what to do and when. The surprise: something in your home sometimes breaks down. Explain what to do when that happens. To finish, say it out loud without looking at the text. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você vai viajar por três semanas e alguém vai ficar na sua casa. Escreva um bilhete dizendo o que fazer e quando. O imprevisto: um aparelho da casa falha às vezes. Explique o que fazer quando isso acontecer. Para terminar, diga em voz alta sem olhar o texto. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, …: gracias por quedarte.", "Cuando llegues, …", "No… hasta que…", "Antes de que…, …", "En cuanto…, avísame.", "Si…, no te preocupes: …"],
      lista: [
        t("«Cuando» o «en cuanto» con algo que no ha pasado.", "«Cuando» or «en cuanto» with something that hasn't happened.", "«Cuando» ou «en cuanto» com algo que ainda não aconteceu."),
        t("Un límite: «hasta que» o «antes de que».", "A limit: «hasta que» or «antes de que».", "Um limite: «hasta que» ou «antes de que»."),
        t("Qué hacer con el aparato que falla.", "What to do with the thing that breaks down.", "O que fazer com o aparelho que falha."),
        t("Cuándo vuelves.", "When you are coming back.", "Quando você volta.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
