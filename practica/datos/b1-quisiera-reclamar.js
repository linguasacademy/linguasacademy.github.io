/* Práctica autónoma · B1 · Quisiera hacer una reclamación (adultos, interacción oral)
   Herramienta S20: contar el problema, pedir una solución con cortesía (quiero que + subjuntivo, ¿podrían…?), mantenerse firme. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["b1-quisiera-reclamar"] = {
    tematica: "compras",
    objetivo: t("Reclamar con educación y firmeza por un producto o un servicio", "Make a complaint politely and firmly about a product or a service", "Reclamar com educação e firmeza por um produto ou um serviço"),
    repaso: [
      t("la reclamación · la queja · el reembolso · la garantía", "claim · complaint · refund · warranty", "a reclamação · a queixa · o reembolso · a garantia"),
      t("defectuoso · el cargo · el plazo · la factura · el supervisor", "faulty · charge · deadline · invoice · supervisor", "defeituoso · a cobrança · o prazo · a nota fiscal · o supervisor"),
      t("Quiero que me devuelvan el dinero. · Les pido que me envíen otro.", "I want you to give me my money back. · I ask you to send me another one.", "Quero que me devolvam o dinheiro. · Peço que me enviem outro."),
      t("¿Podrían cambiarlo, por favor? · Quisiera hablar con un supervisor.", "Could you change it, please? · I would like to speak to a supervisor.", "Vocês poderiam trocar, por favor? · Gostaria de falar com um supervisor."),
      t("Entiendo, pero… · Si no…, tendré que presentar una queja.", "I understand, but… · If not…, I will have to file a complaint.", "Entendo, mas… · Se não…, terei que apresentar uma queixa.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Lee cada definición y escribe la palabra de la reclamación.", "Read each definition and write the claim word.", "Leia cada definição e escreva a palavra da reclamação."),
        items: [
          { k: "reembolso", c: "Dinero que te devuelven cuando devuelves algo.", e: t("Pedí el reembolso.", "Pedí el reembolso.", "Pedí el reembolso.") },
          { k: "garantía", c: "Promesa de la tienda de arreglar el producto durante un tiempo.", e: t("El celular está en garantía.", "El celular está en garantía.", "El celular está en garantía.") },
          { k: "factura", c: "Documento que prueba lo que pagaste.", e: t("Necesito la factura.", "Necesito la factura.", "Necesito la factura.") },
          { k: "plazo", c: "Tiempo máximo que tienes para hacer algo.", e: t("El plazo es de treinta días.", "El plazo es de treinta días.", "El plazo es de treinta días.") },
          { k: "defectuoso", c: "Un producto que viene con un problema de fábrica.", e: t("El producto es defectuoso.", "El producto es defectuoso.", "El producto es defectuoso.") },
          { k: "cargo", c: "Dinero que te cobran en la cuenta.", e: t("Hay un cargo que no entiendo.", "Hay un cargo que no entiendo.", "Hay un cargo que no entiendo.") },
          { k: "supervisor", c: "Persona que decide cuando el asesor no puede.", e: t("Quisiera hablar con un supervisor.", "Quisiera hablar con un supervisor.", "Quisiera hablar con un supervisor.") },
          { k: "devolver", c: "Dar de vuelta algo que compraste.", e: t("Quiero devolver el producto.", "Quiero devolver el producto.", "Quiero devolver el producto.") },
          { k: "queja", c: "Lo que presentas cuando algo está mal y nadie lo arregla.", e: t("Voy a presentar una queja.", "Voy a presentar una queja.", "Voy a presentar una queja.") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Cómo suena? Pon cada frase en su caja.", "How does it sound? Put each sentence in its box.", "Como soa? Coloque cada frase na sua caixa."),
        grupos: [t("Educada y clara", "Polite and clear", "Educada e clara"), t("Demasiado seca", "Too blunt", "Seca demais"), t("Agresiva", "Aggressive", "Agressiva")],
        items: [
          { p: "Disculpe, ¿podría revisar mi pedido, por favor?", k: 0, e: t("Disculpa + «¿podría…?» + «por favor».", "Apology + «¿podría…?» + «por favor».", "Desculpa + «¿podría…?» + «por favor»."), h: t("Busca «por favor».", "Look for «por favor».", "Procure «por favor».") },
          { p: "Arreglen esto ya.", k: 1, e: t("Una orden sin cortesía.", "An order with no politeness.", "Uma ordem sem educação."), h: t("¿Pide o manda?", "Does it ask or order?", "Pede ou manda?") },
          { p: "Son los peores, nunca hacen nada bien.", k: 2, e: t("Insulta y no dice qué pasó.", "It insults and doesn't say what happened.", "Insulta e não diz o que aconteceu."), h: t("¿Habla del problema o de las personas?", "Is it about the problem or the people?", "Fala do problema ou das pessoas?") },
          { p: "Entiendo su política, pero el producto llegó roto. Les pido que lo cambien.", k: 0, e: t("Firme y cortés: «entiendo, pero» + un dato + «les pido que».", "Firm and polite: «entiendo, pero» + a fact + «les pido que».", "Firme e educado: «entiendo, pero» + um fato + «les pido que»."), h: t("Mira cómo empieza.", "Look at how it starts.", "Olhe como começa.") },
          { p: "Quiero mi dinero.", k: 1, e: t("Solo dice lo que quiere, sin saludo ni «por favor».", "It only says what you want, with no greeting or «por favor».", "Só diz o que quer, sem saudação nem «por favor»."), h: t("Falta algo para que suene cortés.", "Something is missing to sound polite.", "Falta algo para soar educado.") },
          { p: "¡Estoy harto de ustedes!", k: 2, e: t("Grita y culpa, sin decir qué pasó.", "It shouts and blames, with no facts.", "Grita e culpa, sem dizer o que aconteceu."), h: t("Hay un grito y una culpa.", "There is a shout and a blame.", "Tem um grito e uma culpa.") },
          { p: "Gracias por su ayuda. ¿Podrían enviarme el reembolso esta semana?", k: 0, e: t("Agradece y pide con «¿podrían…?».", "It thanks and asks with «¿podrían…?».", "Agradece e pede com «¿podrían…?»."), h: t("Busca el agradecimiento.", "Look for the thanks.", "Procure o agradecimento.") },
          { p: "Dígame el plazo.", k: 1, e: t("Orden directa. Mejor: «¿Podría decirme el plazo?».", "Direct order. Better: «¿Podría decirme el plazo?».", "Ordem direta. Melhor: «¿Podría decirme el plazo?»."), h: t("El verbo es una orden.", "The verb is an order.", "O verbo é uma ordem.") },
          { p: "Si no me responden hoy, tendré que presentar una queja. Gracias.", k: 0, e: t("Un límite claro, sin insultos y con «gracias».", "A clear limit, no insults, and «gracias».", "Um limite claro, sem insultos e com «gracias»."), h: t("Dice qué hará, no insulta.", "It says what you will do; no insult.", "Diz o que fará, não insulta.") },
          { p: "Qué estafa. No me van a engañar.", k: 2, e: t("Acusa a la empresa de engañar.", "It accuses the company of cheating.", "Acusa a empresa de enganar."), h: t("«Estafa» es una acusación.", "«Estafa» is an accusation.", "«Estafa» é uma acusação.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra o la forma que falta.", "Write the missing word or form.", "Escreva a palavra ou a forma que falta."),
        items: [
          { p: "Quiero que me ___ el dinero. (devolver)", k: ["devuelvan"], e: t("Después de «que»: devolver → devuelvan.", "After «que»: devolver → devuelvan.", "Depois de «que»: devolver → devuelvan."), h: t("Cambia la forma del verbo.", "The verb changes form.", "O verbo muda de forma.") },
          { p: "Les pido que ___ mi pedido hoy. (enviar)", k: ["envíen"], e: t("enviar → envíen (con tilde).", "enviar → envíen (with accent).", "enviar → envíen (com acento)."), h: t("Lleva tilde.", "It has an accent.", "Leva acento.") },
          { p: "Necesito que me ___ otra habitación. (dar)", k: ["den"], e: t("dar → den.", "dar → den.", "dar → den."), h: t("Son ellos: den.", "They: den.", "Eles: den.") },
          { p: "Quiero que ustedes ___ el problema. (revisar)", k: ["revisen"], e: t("revisar → revisen.", "revisar → revisen.", "revisar → revisen."), h: t("-ar → -en.", "-ar → -en.", "-ar → -en.") },
          { p: "¿___ cambiarlo, por favor?", k: ["Podrían", "Podrian", "podrían", "podrian"], e: t("«¿Podrían + infinitivo?» es la petición cortés.", "«¿Podrían + infinitive?» is the polite request.", "«¿Podrían + infinitivo?» é o pedido educado."), h: t("Empieza con P.", "It starts with P.", "Começa com P.") },
          { p: "Les pido que me ___ por teléfono. (llamar)", k: ["llamen"], e: t("llamar → llamen.", "llamar → llamen.", "llamar → llamen."), h: t("-ar → -en.", "-ar → -en.", "-ar → -en.") },
          { p: "Quiero que me ___ hoy mismo. (responder)", k: ["respondan"], e: t("responder → respondan.", "responder → respondan.", "responder → respondan."), h: t("-er → -an.", "-er → -an.", "-er → -an.") },
          { p: "Entiendo, ___ el producto llegó roto.", k: ["pero"], e: t("«Entiendo, pero…» te mantiene firme y cortés.", "«Entiendo, pero…» keeps you firm and polite.", "«Entiendo, pero…» mantém você firme e educado."), h: t("Una palabra que contrasta.", "A word of contrast.", "Uma palavra de contraste.") },
          { p: "Si no lo arreglan hoy, ___ que presentar una queja.", k: ["tendré", "tendre"], e: t("yo + futuro de tener: tendré.", "I + future of tener: tendré.", "eu + futuro de tener: tendré."), h: t("Es yo, en futuro.", "It is «yo», future.", "É «yo», futuro.") },
          { p: "El pedido ___ llegado todavía. (no / haber)", k: ["no ha", "No ha"], e: t("todavía no ha llegado: ha + participio.", "todavía no ha llegado: ha + participle.", "todavía no ha llegado: ha + particípio."), h: t("Dos palabras.", "Two words.", "Duas palavras.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa. Cuidado con las tildes.", "Write the full sentence. Watch the accents.", "Escreva a frase completa. Cuidado com os acentos."),
        items: [
          { p: "quiero que · ellos · devolver · el dinero", k: ["Quiero que me devuelvan el dinero.", "Quiero que devuelvan el dinero.", "Quiero que me devuelvan mi dinero."], e: t("quiero que + devuelvan.", "quiero que + devuelvan.", "quiero que + devuelvan."), h: t("Quiero que me…", "Quiero que me…", "Quiero que me…") },
          { p: "les pido que · enviar · otro producto", k: ["Les pido que me envíen otro producto.", "Les pido que envíen otro producto."], e: t("enviar → envíen (con tilde).", "enviar → envíen (with accent).", "enviar → envíen (com acento)."), h: t("Les pido que me…", "Les pido que me…", "Les pido que me…") },
          { p: "¿podrían…? · cambiarme · el producto", k: ["¿Podrían cambiarme el producto?"], e: t("¿Podrían + infinitivo + me?", "¿Podrían + infinitive + me?", "¿Podrían + infinitivo + me?"), h: t("Empieza con ¿Podrían…", "Start with ¿Podrían…", "Comece com ¿Podrían…") },
          { p: "necesito que · ustedes · llamar · hoy", k: ["Necesito que me llamen hoy.", "Necesito que ustedes me llamen hoy.", "Necesito que llamen hoy."], e: t("necesito que + llamen.", "necesito que + llamen.", "necesito que + llamen."), h: t("Necesito que me…", "Necesito que me…", "Necesito que me…") },
          { p: "entiendo · pero · el paquete · llegar roto", k: ["Entiendo, pero el paquete llegó roto.", "Entiendo pero el paquete llegó roto."], e: t("llegar → llegó (con tilde).", "llegar → llegó (with accent).", "llegar → llegó (com acento)."), h: t("Entiendo, pero…", "Entiendo, pero…", "Entiendo, pero…") },
          { p: "si no lo arreglan hoy · yo · tener que · presentar una queja", k: ["Si no lo arreglan hoy, tendré que presentar una queja.", "Si no lo arreglan hoy tendré que presentar una queja."], e: t("tener → tendré (futuro, con tilde).", "tener → tendré (future, with accent).", "tener → tendré (futuro, com acento)."), h: t("Tendré que…", "Tendré que…", "Tendré que…") },
          { p: "quiero que · ellos · responder · mi correo", k: ["Quiero que respondan mi correo.", "Quiero que me respondan el correo.", "Quiero que me respondan mi correo."], e: t("responder → respondan.", "responder → respondan.", "responder → respondan."), h: t("Quiero que…", "Quiero que…", "Quiero que…") },
          { p: "¿podrían…? · explicarme · el cargo", k: ["¿Podrían explicarme el cargo?"], e: t("¿Podrían + explicarme?", "¿Podrían + explicarme?", "¿Podrían + explicarme?"), h: t("Empieza con ¿Podrían…", "Start with ¿Podrían…", "Comece com ¿Podrían…") }
        ]
      }
    ],
    reto: {
      consigna: t("Te cobraron dos veces la mensualidad del gimnasio y en la recepción te dijeron que no pueden devolverte nada. Escribe un correo de reclamación.", "You were charged twice for the gym membership and at the front desk they said they can't refund anything. Write a complaint email.", "Cobraram duas vezes a mensalidade da academia e na recepção disseram que não podem devolver nada. Escreva um e-mail de reclamação."),
      ruta: ["Asunto: Reclamación por… / El pasado… me cobraron…", "Les pido que… / ¿Podrían devolverme…?", "Entiendo, pero… Si no…, tendré que… Atentamente,"],
      lista: [
        t("Qué pasó, con una fecha y un dato.", "What happened, with a date and a fact.", "O que aconteceu, com uma data e um dado."),
        t("Una petición cortés con «les pido que…», «quiero que…» o «¿podrían…?».", "A polite request with «les pido que…», «quiero que…» or «¿podrían…?».", "Um pedido educado com «les pido que…», «quiero que…» ou «¿podrían…?»."),
        t("Una línea firme con «si no…, tendré que…».", "A firm line with «si no…, tendré que…».", "Uma linha firme com «si no…, tendré que…»."),
        t("Un cierre cortés.", "A polite closing.", "Um fecho educado.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
