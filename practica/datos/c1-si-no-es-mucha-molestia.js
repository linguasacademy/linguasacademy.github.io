/* Práctica autónoma · C1 · Si no es mucha molestia (adultos · G40 atenuación, cortesía y registro; mensajes delicados en una oficina) · estilo libro (dic. 2026)
   Empareja (brusco y atenuado), clasifica (pide / critica / rechaza), mezcla de elegir / chat / armar, transforma (dilo con tacto) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var CON = t("El condicional aleja la petición y deja decidir al otro.", "The conditional distances the request and lets the other person decide.", "O condicional afasta o pedido e deixa o outro decidir.");
  var IMP = t("El imperfecto («quería», «venía a») abre una petición sin imponerla.", "The imperfect («quería», «venía a») opens a request without imposing it.", "O imperfeito («quería», «venía a») abre um pedido sem impor.");
  var DIM = t("El diminutivo y «un poco» hacen pequeño lo que pides o criticas.", "The diminutive and «un poco» make what you ask for or criticise smaller.", "O diminutivo e «un poco» tornam pequeno o que você pede ou critica.");
  var LIT = t("Negar lo contrario suaviza la crítica: «no es precisamente claro» = es confuso.", "Negating the opposite softens criticism: «no es precisamente claro» = it is confusing.", "Negar o contrário suaviza a crítica: «no es precisamente claro» = é confuso.");
  var ROD = t("Un «no» atenuado no dice «no»: da una razón, una duda o una alternativa.", "A softened «no» does not say «no»: it gives a reason, a doubt or an alternative.", "Um «não» atenuado não diz «não»: dá uma razão, uma dúvida ou uma alternativa.");
  var MIS = t("El mensaje es el mismo; cambia cuánto espacio le dejas al otro.", "The message is the same; what changes is how much room you leave the other person.", "A mensagem é a mesma; muda quanto espaço você deixa ao outro.");
  var PID = t("Quiere que el otro haga algo.", "They want the other person to do something.", "Quer que o outro faça algo.");
  var CRI = t("Señala un problema del trabajo del otro.", "It points out a problem in the other person's work.", "Aponta um problema no trabalho do outro.");
  var REC = t("Dice que no, sin decir «no».", "It says no without saying «no».", "Diz não, sem dizer «não».");

  (window.PRACTICA = window.PRACTICA || {})["c1-si-no-es-mucha-molestia"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás pedir, criticar y decir que no con tacto, y entender lo que otra persona quiere decir cuando no lo dice de frente.", "By the end, you'll be able to ask, criticise and say no tactfully, and understand what someone means when they don't say it outright.", "Ao terminar, você conseguirá pedir, criticar e dizer não com tato, e entender o que outra pessoa quer dizer quando não fala diretamente."),
    repaso: [
      t("¿Le importaría revisar el informe antes del viernes?", "Would you mind checking the report before Friday?", "Você se importaria de revisar o relatório antes de sexta?"),
      t("Quería comentarle una cosita sobre la reunión.", "I wanted to mention a little something about the meeting.", "Queria comentar uma coisinha sobre a reunião."),
      t("El informe no es precisamente corto.", "The report is not exactly short.", "O relatório não é exatamente curto."),
      t("Yo de usted, le daría otra miradita.", "If I were you, I would give it another quick look.", "Se eu fosse você, daria mais uma olhadinha."),
      t("Qué pena con usted, pero eso como que va a estar difícil.", "I'm so sorry, but that is going to be rather difficult.", "Desculpe, mas isso vai ser meio difícil.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("En una oficina de Bogotá nadie dice las cosas de frente. Une cada frase brusca con su versión con tacto.", "In a Bogotá office nobody says things outright. Match each blunt sentence with its tactful version.", "Num escritório de Bogotá ninguém fala as coisas diretamente. Ligue cada frase brusca à sua versão com tato."),
        pares: [
          ["Mándeme el informe hoy.", m("¿Le importaría mandarme el informe hoy?")],
          ["Su presentación es larga.", m("La presentación no es precisamente corta.")],
          ["No voy a la reunión.", m("Me temo que a la reunión no voy a alcanzar a llegar.")],
          ["Llegó tarde otra vez.", m("Hoy como que se le hizo un poquito tarde.")],
          ["Cambie ese título.", m("Yo de usted, le daría otra vuelta al título.")],
          ["Necesito hablar con usted.", m("Quería comentarle una cosita, si tiene un momentico.")],
          ["Eso no se puede.", m("Déjeme miro, pero lo veo complicado.")],
          ["Cállense, estoy en una llamada.", m("Qué pena, ¿podrían hablar un poquito más bajo?")]
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Lee los mensajes del chat de la oficina. ¿Qué hace en realidad cada uno? Ponlo en su grupo.", "Read the office chat messages. What does each one really do? Put it in its group.", "Leia as mensagens do chat do escritório. O que cada uma faz de verdade? Coloque-a no seu grupo."),
        grupos: [t("pide algo", "asks for something", "pede algo"), t("critica", "criticises", "critica"), t("dice que no", "says no", "diz não")],
        items: [
          { p: "No sé si sería mucha molestia que me cubriera el viernes.", k: 0, e: PID },
          { p: "El cuadro de la página dos no quedó precisamente claro.", k: 1, e: CRI },
          { p: "Uy, esta semana como que estoy un poquito colgada de tiempo.", k: 2, e: REC },
          { p: "Quería saber si ya tendría las cifras de marzo.", k: 0, e: PID },
          { p: "Lo de mañana lo veo complicado; miremos la otra semana.", k: 2, e: REC },
          { p: "Digamos que al final le faltó un poco de fuerza.", k: 1, e: CRI },
          { p: "¿Será que me regala cinco minuticos antes de irse?", k: 0, e: PID },
          { p: "Yo esa parte la habría contado de otra manera.", k: 1, e: CRI },
          { p: "Me encantaría, pero ese día ya tengo algo.", k: 2, e: REC }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, elige y arma.", "Read, choose and build.", "Leia, escolha e monte."),
        items: [
          { tipo: "elige", p: "Disculpe, ¿le ___ cerrar la puerta? Hay mucho ruido.", o: ["importa que", m("importaría"), m("importando")], k: 1, e: CON },
          { tipo: "dialogo", l: [["A", "¿Me ayuda con este contrato esta tarde?"], ["B", "Uy, esta tarde ___ va a estar difícil."]], o: ["como que", m("como si"), m("tal como")], k: 0, e: ROD },
          { tipo: "ordena", k: "Quería pedirle un favorcito si no es mucha molestia", x: ["quiero", "favor"], p: t("Abres una petición delicada a una jefa que casi no conoces.", "You open a delicate request to a boss you hardly know.", "Você abre um pedido delicado a uma chefe que mal conhece."), e: IMP },
          { tipo: "elige", p: "Yo de usted, ___ el correo antes de mandarlo.", o: ["reviso", m("revise"), m("revisaría")], k: 2, e: CON },
          { tipo: "dialogo", l: [["A", "¿Qué le pareció mi propuesta?"], ["B", "Interesante. No es ___ barata, eso sí."]], o: ["precisamente", m("exactitud"), m("por poco")], k: 0, e: LIT },
          { tipo: "elige", p: "Deme un ___ y ya lo atiendo.", o: ["momentón", m("momentico"), m("momentazo")], k: 1, e: DIM },
          { tipo: "ordena", k: "No sé si sería posible aplazar la reunión", x: ["es", "será"], p: t("Propones un cambio sin dar por hecho que te dirán que sí.", "You suggest a change without assuming they will say yes.", "Você propõe uma mudança sem dar por certo que dirão sim."), e: CON },
          { tipo: "elige", p: "En este chat, «lo veo complicado» quiere decir ___.", o: ["que no", m("que sí"), m("que duda")], k: 0, e: ROD }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Di lo mismo con tacto. Empieza con las palabras que están entre paréntesis.", "Say the same thing tactfully. Start with the words in brackets.", "Diga a mesma coisa com tato. Comece com as palavras entre parênteses."),
        items: [
          { p: "Cierre la ventana. (¿Le importaría…)", k: ["¿Le importaría cerrar la ventana?", "Le importaría cerrar la ventana?", "Le importaría cerrar la ventana", "¿Le importaria cerrar la ventana?", "Le importaria cerrar la ventana", "¿Le importaría cerrar la ventana, por favor?"], e: CON },
          { p: "Quiero pedirle un favor. (Quería…)", k: ["Quería pedirle un favor.", "Quería pedirle un favor", "Quería pedirle un favorcito.", "Quería pedirle un favorcito", "Queria pedirle un favor"], e: IMP },
          { p: "Mande el informe. (¿Podría…)", k: ["¿Podría mandar el informe?", "Podría mandar el informe?", "Podría mandar el informe", "¿Podría mandarme el informe?", "Podría mandarme el informe", "¿Podria mandar el informe?", "¿Podría mandar el informe, por favor?"], e: CON },
          { p: "El informe es confuso. (No es precisamente…)", k: ["No es precisamente claro.", "No es precisamente claro", "El informe no es precisamente claro.", "El informe no es precisamente claro", "No es precisamente sencillo.", "No es precisamente sencillo"], e: LIT },
          { p: "Cambie el título. (Yo de usted…)", k: ["Yo de usted cambiaría el título.", "Yo de usted cambiaría el título", "Yo de usted, cambiaría el título.", "Yo de usted, cambiaría el título", "Yo de usted cambiaria el titulo", "Yo de usted, le cambiaría el título."], e: CON },
          { p: "Espere un momento. (Deme un…)", k: ["Deme un momentico.", "Deme un momentico", "Deme un momentito.", "Deme un momentito", "Deme un momentico, por favor.", "Deme un momentito, por favor.", "Deme un momentico por favor"], e: DIM },
          { p: "Aplace la reunión. (No sé si sería posible…)", k: ["No sé si sería posible aplazar la reunión.", "No sé si sería posible aplazar la reunión", "No se si seria posible aplazar la reunion", "No sé si sería posible aplazar la reunión."], e: CON },
          { p: "Págueme la factura. (Le agradecería que…)", k: ["Le agradecería que me pagara la factura.", "Le agradecería que me pagara la factura", "Le agradecería que me pagase la factura.", "Le agradecería que pagara la factura.", "Le agradecería que pagara la factura", "Le agradeceria que me pagara la factura"], e: MIS }
        ]
      }
    ],
    reto: {
      consigna: t("Un compañero al que aprecias presentó ayer, como si fuera suya, una idea que era tuya. Escríbele un mensaje: reconoce algo bueno de su presentación, plantea lo que pasó sin acusarlo y pídele algo concreto. ¡Ups! Él responde: «Uy, qué pena, yo pensé que la idea era de los dos». Añade tu respuesta: no lo humilles, pero deja claro lo que esperas la próxima vez. Para terminar, léelo en voz alta con el tono que usarías en persona. Si es una tarea de tu profe, grábalo al entregar.", "A colleague you like presented yesterday, as if it were his own, an idea that was yours. Write him a message: acknowledge something good about his presentation, raise what happened without accusing him and ask him for something specific. Oops! He replies: «Uy, qué pena, yo pensé que la idea era de los dos». Add your reply: don't humiliate him, but make clear what you expect next time. To finish, read it aloud in the tone you would use face to face. If your teacher assigned it, record it when you hand it in.", "Um colega de quem você gosta apresentou ontem, como se fosse dele, uma ideia que era sua. Escreva uma mensagem: reconheça algo bom na apresentação, exponha o que aconteceu sem acusá-lo e peça algo concreto. Ops! Ele responde: «Uy, qué pena, yo pensé que la idea era de los dos». Acrescente a sua resposta: não o humilhe, mas deixe claro o que espera da próxima vez. Para terminar, leia em voz alta com o tom que usaria pessoalmente. Se for uma tarefa do seu professor, grave ao entregar."),
      ruta: ["Hola. Ante todo, ___.", "Quería comentarte una cosita: ___.", "No sé si sería posible ___.", "Entiendo que ___. Aun así, la próxima vez te agradecería que ___."],
      lista: [
        t("Empiezo por algo positivo y verdadero.", "I start with something positive and true.", "Começo por algo positivo e verdadeiro."),
        t("Planteo el problema sin acusar, con al menos tres recursos de atenuación.", "I raise the problem without accusing, with at least three softening devices.", "Exponho o problema sem acusar, com pelo menos três recursos de atenuação."),
        t("Pido algo concreto con condicional.", "I ask for something specific with the conditional.", "Peço algo concreto com condicional."),
        t("Respondo a su excusa sin humillarlo y sin ceder en lo importante.", "I answer his excuse without humiliating him and without giving way on what matters.", "Respondo à desculpa dele sem humilhá-lo e sem ceder no que importa.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
