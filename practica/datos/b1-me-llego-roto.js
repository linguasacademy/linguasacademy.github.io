/* Práctica autónoma · B1 · Me llegó roto (adultos · S20 reclamar + G32 conectores) · contexto nuevo: un concierto cancelado y unas boletas · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-me-llego-roto"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás escribir un reclamo claro, con causa, contraste y resultado.", "By the end, you'll be able to write a clear complaint with a cause, a contrast and a result.", "Ao terminar, você conseguirá escrever uma reclamação clara, com causa, contraste e resultado."),
    repaso: [
      t("Como llegó roto, lo devolví.", "Since it arrived broken, I sent it back.", "Como chegou quebrado, devolvi."),
      t("Llegó tarde, así que no lo quiero.", "It came late, so I don't want it.", "Chegou tarde, então não quero."),
      t("Pagué más; sin embargo, llegó tarde.", "I paid more; however, it came late.", "Paguei mais; no entanto, chegou tarde."),
      t("Aunque pasó el plazo, tengo razón.", "Although the deadline has passed, I'm right.", "Embora o prazo tenha passado, tenho razão."),
      t("Quisiera el reembolso.", "I'd like a refund.", "Gostaria do reembolso.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del tema.", "Find the words on this topic.", "Encontre as palavras do tema."),
        items: [
          { k: "reembolso", g: t("cuando te devuelven la plata", "the refund", "o reembolso") },
          { k: "comprobante", g: t("muestra que pagaste", "the receipt", "o comprovante") },
          { k: "plazo", g: t("los días que tienes para hacer algo", "the time limit", "o prazo") },
          { k: "reclamo", g: t("decir que algo salió mal", "the complaint", "a reclamação") },
          { k: "bono", g: t("vale plata, pero solo en esa tienda", "the voucher", "o vale-compra") },
          { k: "empaque", g: t("la caja o la bolsa", "the packaging", "a embalagem") },
          { k: "adjuntar", g: t("mandar una foto con el mensaje", "to attach", "anexar") },
          { k: "pedido", g: t("lo que compras y esperas", "the order", "o pedido") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Cancelaron el concierto y no devuelven las boletas. ¿Qué hace la palabra en mayúsculas: causa, resultado o contraste?", "The concert was cancelled and they won't refund the tickets. What does the linking word do: cause, result or contrast?", "Cancelaram o show e não devolvem os ingressos. O que a palavra de ligação faz: causa, resultado ou contraste?"),
        grupos: [t("causa", "cause", "causa"), t("resultado", "result", "resultado"), t("contraste", "contrast", "contraste")],
        items: [
          { p: "COMO el cantante se enfermó, no hubo concierto.", k: 0, e: t("Da la causa: «como» al principio; «ya que», en el medio.", "It gives the cause: «como» goes first; «ya que», in the middle.", "Dá a causa: «como» no começo; «ya que», no meio.") },
          { p: "Pagué en marzo; SIN EMBARGO, no me devuelven nada.", k: 2, e: t("Es un contraste: «aunque» une dos partes; «sin embargo» empieza la segunda.", "It is a contrast: «aunque» joins two parts; «sin embargo» starts the second.", "É um contraste: «aunque» une duas partes; «sin embargo» começa a segunda.") },
          { p: "Vivo en otra ciudad, ASÍ QUE pagué hotel.", k: 1, e: t("Es el resultado: «así que» o, más formal, «por lo tanto».", "It is the result: «así que» or, more formally, «por lo tanto».", "É o resultado: «así que» ou, mais formal, «por lo tanto».") },
          { p: "Guardé las boletas, YA QUE eran caras.", k: 0, e: t("Da la causa: «como» al principio; «ya que», en el medio.", "It gives the cause: «como» goes first; «ya que», in the middle.", "Dá a causa: «como» no começo; «ya que», no meio.") },
          { p: "AUNQUE escribí tres veces, nadie contestó.", k: 2, e: t("Es un contraste: «aunque» une dos partes; «sin embargo» empieza la segunda.", "It is a contrast: «aunque» joins two parts; «sin embargo» starts the second.", "É um contraste: «aunque» une duas partes; «sin embargo» começa a segunda.") },
          { p: "No hay otra fecha; POR LO TANTO, pido el reembolso.", k: 1, e: t("Es el resultado: «así que» o, más formal, «por lo tanto».", "It is the result: «así que» or, more formally, «por lo tanto».", "É o resultado: «así que» ou, mais formal, «por lo tanto».") },
          { p: "No acepto el bono, YA QUE no voy a volver.", k: 0, e: t("Da la causa: «como» al principio; «ya que», en el medio.", "It gives the cause: «como» goes first; «ya que», in the middle.", "Dá a causa: «como» no começo; «ya que», no meio.") },
          { p: "El correo era amable; SIN EMBARGO, no decía nada.", k: 2, e: t("Es un contraste: «aunque» une dos partes; «sin embargo» empieza la segunda.", "It is a contrast: «aunque» joins two parts; «sin embargo» starts the second.", "É um contraste: «aunque» une duas partes; «sin embargo» começa a segunda.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Escribe a la organización: elige, arma y completa.", "Write to the organisers: choose, build and complete.", "Escreva para a organização: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Buenas tardes. Les escribo ___ el concierto se canceló.", o: [m("por lo tanto"), m("porque"), m("aunque")], k: 1, e: t("Da la causa: «como» al principio; «ya que», en el medio.", "It gives the cause: «como» goes first; «ya que», in the middle.", "Dá a causa: «como» no começo; «ya que», no meio.") },
          { tipo: "completa", p: "___ compré dos boletas, tengo dos comprobantes. (causa, al principio)", k: ["como", "ya que", "dado que", "puesto que"], e: t("Da la causa: «como» al principio; «ya que», en el medio.", "It gives the cause: «como» goes first; «ya que», in the middle.", "Dá a causa: «como» no começo; «ya que», no meio."), h: t("Empieza por «c».", "It starts with «c».", "Começa com «c».") },
          { tipo: "elige", p: "Ustedes ofrecen un bono; ___, yo vivo en otra ciudad.", o: [m("sin embargo"), m("así que"), m("por lo tanto")], k: 0, e: t("Es un contraste: «aunque» une dos partes; «sin embargo» empieza la segunda.", "It is a contrast: «aunque» joins two parts; «sin embargo» starts the second.", "É um contraste: «aunque» une duas partes; «sin embargo» começa a segunda.") },
          { tipo: "ordena", p: t("Explica el resultado.", "Therefore, I ask for a refund.", "Portanto, peço o reembolso."), k: ["Por lo tanto, pido el reembolso."], x: ["aunque", "como"], e: t("Es el resultado: «así que» o, más formal, «por lo tanto».", "It is the result: «así que» or, more formally, «por lo tanto».", "É o resultado: «así que» ou, mais formal, «por lo tanto».") },
          { tipo: "dialogo", l: [["Organización", "El plazo era de diez días."], ["Tú", "Sí tengo derecho, ___ pasaron doce días: ustedes avisaron tarde."]], o: [m("como"), m("aunque"), m("así que")], k: 1, e: t("Es un contraste: «aunque» une dos partes; «sin embargo» empieza la segunda.", "It is a contrast: «aunque» joins two parts; «sin embargo» starts the second.", "É um contraste: «aunque» une duas partes; «sin embargo» começa a segunda.") },
          { tipo: "elige", p: "Avisaron el mismo día, ___ no pude cancelar el hotel.", o: [m("aunque"), m("sin embargo"), m("así que")], k: 2, e: t("Es el resultado: «así que» o, más formal, «por lo tanto».", "It is the result: «así que» or, more formally, «por lo tanto».", "É o resultado: «así que» ou, mais formal, «por lo tanto».") },
          { tipo: "ordena", p: t("Sé firme, pero amable.", "I attach the receipts.", "Anexo os comprovantes."), k: ["Les adjunto los comprobantes.", "Adjunto los comprobantes."], x: ["aunque", "inútiles"], e: t("«Adjuntar» es mandar con el mensaje.", "«Adjuntar» is to attach.", "«Adjuntar» é anexar.") },
          { tipo: "elige", p: "Te despides, firme pero amable: «___».", o: [m("Contesten ya, irresponsables"), m("Espero su respuesta el lunes")], k: 1, e: t("Firme no es grosero: pide algo claro, con fecha.", "Firm is not rude: ask for something clear, with a date.", "Firme não é grosseiro: peça algo claro, com data.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases con la palabra entre paréntesis.", "Join the two sentences with the word in brackets.", "Junte as duas frases com a palavra entre parênteses."),
        items: [
          { p: "Llovió. Cancelaron el concierto. (como)", k: ["Como llovió, cancelaron el concierto."], e: t("Da la causa: «como» al principio; «ya que», en el medio.", "It gives the cause: «como» goes first; «ya que», in the middle.", "Dá a causa: «como» no começo; «ya que», no meio."), h: m("Como…") },
          { p: "Tengo sueño. Me voy. (así que)", k: ["Tengo sueño, así que me voy."], e: t("Es el resultado: «así que» o, más formal, «por lo tanto».", "It is the result: «así que» or, more formally, «por lo tanto».", "É o resultado: «así que» ou, mais formal, «por lo tanto»."), h: m("Tengo sueño, …") },
          { p: "Pagué mucho. No vi nada. (aunque)", k: ["Aunque pagué mucho, no vi nada.", "No vi nada, aunque pagué mucho."], e: t("Es un contraste: «aunque» une dos partes; «sin embargo» empieza la segunda.", "It is a contrast: «aunque» joins two parts; «sin embargo» starts the second.", "É um contraste: «aunque» une duas partes; «sin embargo» começa a segunda."), h: m("Aunque…") },
          { p: "No voy. Estoy enfermo. (ya que)", k: ["No voy, ya que estoy enfermo.", "No voy ya que estoy enfermo.", "Ya que estoy enfermo, no voy."], e: t("Da la causa: «como» al principio; «ya que», en el medio.", "It gives the cause: «como» goes first; «ya que», in the middle.", "Dá a causa: «como» no começo; «ya que», no meio."), h: m("No voy, …") },
          { p: "El plazo sigue abierto. Pido el cambio. (por lo tanto)", k: ["El plazo sigue abierto; por lo tanto, pido el cambio.", "El plazo sigue abierto, por lo tanto, pido el cambio.", "El plazo sigue abierto. Por lo tanto, pido el cambio.", "El plazo sigue abierto, por lo tanto pido el cambio."], e: t("Es el resultado: «así que» o, más formal, «por lo tanto».", "It is the result: «así que» or, more formally, «por lo tanto».", "É o resultado: «así que» ou, mais formal, «por lo tanto»."), h: m("El plazo…") },
          { p: "Llamé dos veces. Nadie contestó. (sin embargo)", k: ["Llamé dos veces; sin embargo, nadie contestó.", "Llamé dos veces, sin embargo, nadie contestó.", "Llamé dos veces. Sin embargo, nadie contestó.", "Llamé dos veces, sin embargo nadie contestó."], e: t("Es un contraste: «aunque» une dos partes; «sin embargo» empieza la segunda.", "It is a contrast: «aunque» joins two parts; «sin embargo» starts the second.", "É um contraste: «aunque» une duas partes; «sin embargo» começa a segunda."), h: m("Llamé…") },
          { p: "No había taxis. Caminamos. (como)", k: ["Como no había taxis, caminamos."], e: t("Da la causa: «como» al principio; «ya que», en el medio.", "It gives the cause: «como» goes first; «ya que», in the middle.", "Dá a causa: «como» no começo; «ya que», no meio."), h: m("Como…") },
          { p: "La boleta era barata. No la compré. (aunque)", k: ["Aunque la boleta era barata, no la compré.", "No compré la boleta, aunque era barata.", "Aunque era barata, no compré la boleta."], e: t("Es un contraste: «aunque» une dos partes; «sin embargo» empieza la segunda.", "It is a contrast: «aunque» joins two parts; «sin embargo» starts the second.", "É um contraste: «aunque» une duas partes; «sin embargo» começa a segunda."), h: m("Aunque…") }
        ]
      }
    ],
    reto: {
      consigna: t("Compraste dos boletas para un festival y cambiaron la fecha. Escribe un reclamo: qué pasó, por qué no puedes ir y qué pides. Pero te contestan: «Venda usted las boletas». Responde también a eso. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You bought two tickets for a festival and they changed the date. Write a complaint: what happened, why you can't go and what you ask for. But they reply: «Venda usted las boletas». Answer that too. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você comprou dois ingressos para um festival e mudaram a data. Escreva uma reclamação: o que aconteceu, por que você não pode ir e o que pede. Mas respondem: «Venda usted las boletas». Responda a isso também. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Buenas tardes: compré…", "Como cambiaron la fecha, …", "Ustedes dicen que…; sin embargo, …"],
      lista: [
        t("Una causa, un contraste y un resultado.", "A cause, a contrast and a result.", "Uma causa, um contraste e um resultado."),
        t("Qué pides y para cuándo.", "What you ask for and by when.", "O que você pede e para quando."),
        t("Firme, sin insultos.", "Firm, no insults.", "Firme, sem insultos.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
