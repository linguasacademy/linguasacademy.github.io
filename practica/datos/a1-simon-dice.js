/* Práctica autónoma · A1 niños · Simón dice (G10: imperativo tú — salta, toca, corre, abre, cierra; no saltes, no corras, no abras; partes del cuerpo) · estilo libro (dic. 2026)
   Como un juego: une verbo y orden, mezcla de fotos / sí o no / chat / elegir, clasifica (-a / -e), arma y completa, corrige y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { salta: U("1571210862729-78a52d3779a2"), aplaude: U("1706394597187-b4956b0c8f6c"), brazos: U("1777421025399-84f3ab1bf18d"), ojos: U("1769095211505-fbcbf6530f02"), nariz: U("1558424843-0eb88cbdde27"), pie: U("1769095210688-31a7fe984926") };
  var AR = t("-ar → -a: saltar → ¡Salta!", "-ar → -a: saltar → ¡Salta!", "-ar → -a: saltar → ¡Salta!");
  var ER = t("-er / -ir → -e: correr → ¡Corre!", "-er / -ir → -e: correr → ¡Corre!", "-er / -ir → -e: correr → ¡Corre!");
  var NO = t("Con «no», el final cambia: ¡No saltes! ¡No corras!", "With «no», the ending changes: ¡No saltes! ¡No corras!", "Com «no», o final muda: ¡No saltes! ¡No corras!");

  (window.PRACTICA = window.PRACTICA || {})["a1-simon-dice"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás dar órdenes para jugar: ¡salta!, ¡toca la nariz!, ¡cierra los ojos!, ¡no corras!", "By the end, you'll be able to give orders to play: ¡salta!, ¡toca la nariz!, ¡cierra los ojos!, ¡no corras!", "Ao terminar, você conseguirá dar ordens para brincar: ¡salta!, ¡toca la nariz!, ¡cierra los ojos!, ¡no corras!"),
    repaso: [
      t("Simón dice: ¡salta!", "Simon says: jump!", "O mestre mandou: pula!"),
      t("¡Toca la nariz!", "Touch your nose!", "Toca o nariz!"),
      t("¡Cierra los ojos!", "Close your eyes!", "Fecha os olhos!"),
      t("¡Levanta los brazos!", "Raise your arms!", "Levanta os braços!"),
      t("¡No corras!", "Don't run!", "Não corre!")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une el verbo y su orden.", "Match the verb and its order.", "Ligue o verbo e a sua ordem."),
        pares: [
          ["saltar", m("¡Salta!")],
          ["aplaudir", m("¡Aplaude!")],
          ["cerrar", m("¡Cierra!")],
          ["tocar", m("¡Toca!")],
          ["correr", m("¡Corre!")],
          ["abrir", m("¡Abre!")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("¿Qué dice Simón? Mira y responde.", "What does Simón say? Look and answer.", "O que o Simón diz? Olhe e responda."),
        items: [
          { tipo: "foto", p: "¡Aplaude!", f: [F.salta, F.aplaude, F.pie], alt: [t("un niño salta", "a boy jumps", "um menino pula"), t("una niña aplaude", "a girl claps", "uma menina bate palmas"), t("una niña en un pie", "a girl on one foot", "uma menina num pé só")], k: 1, e: t("aplaude = plas, plas.", "aplaude = clap.", "aplaude = bate palmas.") },
          { tipo: "vf", f: F.ojos, alt: t("Una niña con los ojos cerrados", "A girl with her eyes closed", "Uma menina com os olhos fechados"), p: "¡Abre los ojos!", k: 1, e: t("No: cierra los ojos.", "No: she closes her eyes.", "Não: ela fecha os olhos.") },
          { tipo: "dialogo", l: [["A", "Simón dice: ¡___ la nariz!"], ["B", "¡Listo!"]], o: [m("Tocar"), m("Toca"), m("Tocas")], k: 1, e: AR },
          { tipo: "elige", p: "¡No ___ en la casa! (correr)", o: [m("corre"), m("correr"), m("corras")], k: 2, e: NO },
          { tipo: "foto", p: "¡Levanta los brazos!", f: [F.brazos, F.nariz, F.salta], alt: [t("una niña con los brazos arriba", "a girl with her arms up", "uma menina com os braços para cima"), t("un niño toca la nariz", "a boy touches his nose", "um menino toca o nariz"), t("un niño salta", "a boy jumps", "um menino pula")], k: 0, e: t("los brazos arriba", "arms up", "braços para cima") },
          { tipo: "vf", f: F.pie, alt: t("Una niña de pie en un solo pie", "A girl standing on one foot", "Uma menina num pé só"), p: "¡Párate en un pie!", k: 0, e: t("Sí: en un pie.", "Yes: on one foot.", "Sim: num pé só.") },
          { tipo: "dialogo", l: [["A", "¡___ la boca!"], ["B", "¡Aaaa!"]], o: [m("Abre"), m("Abres"), m("Abrir")], k: 0, e: ER },
          { tipo: "elige", p: "¡___ los ojos! (cerrar)", o: [m("Cerra"), m("Cierra"), m("Cerrar")], k: 1, e: t("cerrar → ¡Cierra!", "cerrar → ¡Cierra!", "cerrar → ¡Cierra!") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿La orden termina en -a o en -e? Pon cada verbo en su grupo.", "Does the order end in -a or -e? Put each verb in its group.", "A ordem termina em -a ou em -e? Coloque cada verbo no seu grupo."),
        grupos: [m("¡…a!"), m("¡…e!")],
        items: [
          { p: "saltar", k: 0, e: t("¡Salta!", "¡Salta!", "¡Salta!") },
          { p: "correr", k: 1, e: t("¡Corre!", "¡Corre!", "¡Corre!") },
          { p: "tocar", k: 0, e: t("¡Toca!", "¡Toca!", "¡Toca!") },
          { p: "abrir", k: 1, e: t("¡Abre!", "¡Abre!", "¡Abre!") },
          { p: "aplaudir", k: 1, e: t("¡Aplaude!", "¡Aplaude!", "¡Aplaude!") },
          { p: "levantar", k: 0, e: t("¡Levanta!", "¡Levanta!", "¡Levanta!") },
          { p: "cerrar", k: 0, e: t("¡Cierra!", "¡Cierra!", "¡Cierra!") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la orden.", "Read the clue and build the order.", "Leia a dica e monte a ordem."),
        items: [
          { tipo: "ordena", pista: "e", k: "¡Toca la cabeza!", x: ["tocar", "nariz"], p: t("Pones la mano arriba, en el pelo.", "You put your hand on top, on your hair.", "Você põe a mão em cima, no cabelo."), e: AR },
          { tipo: "completa", p: "¡___ alto! (saltar)", k: ["Salta"], e: AR },
          { tipo: "ordena", k: "¡No abras los ojos!", p: t("Los ojos se quedan cerrados.", "The eyes stay closed.", "Os olhos ficam fechados."), x: ["abre", "abrir"], e: NO },
          { tipo: "completa", p: "¡No ___! (saltar)", k: ["saltes"], e: NO },
          { tipo: "ordena", pista: "e", k: "Simón dice: ¡aplaude!", x: ["aplaudir", "no"], p: t("Simón quiere oír tus manos: plas, plas.", "Simón wants to hear your hands: clap, clap.", "O Simón quer ouvir suas mãos: plas, plas."), e: ER },
          { tipo: "completa", p: "¡___ la boca! (abrir)", k: ["Abre"], e: ER },
          { tipo: "ordena", k: "¡Levanta los brazos!", p: t("Los brazos van arriba.", "Arms go up.", "Os braços vão para cima."), x: ["levantar", "boca"], e: AR }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige la orden. Escríbela bien.", "Fix the order. Write it correctly.", "Corrija a ordem. Escreva certo."),
        items: [
          { p: "¡Levantar la mano!", k: ["¡Levanta la mano!", "Levanta la mano"], e: AR, h: t("¡Lev…!", "¡Lev…!", "¡Lev…!") },
          { p: "¡Cerra la boca!", k: ["¡Cierra la boca!", "Cierra la boca"], e: t("cerrar → ¡Cierra!", "cerrar → ¡Cierra!", "cerrar → ¡Cierra!") },
          { p: "¡No corre!", k: ["¡No corras!", "No corras"], e: NO },
          { p: "¡Abrir la boca!", k: ["¡Abre la boca!", "Abre la boca"], e: ER },
          { p: "¡Tocar la nariz!", k: ["¡Toca la nariz!", "Toca la nariz"], e: AR },
          { p: "¡No salta!", k: ["¡No saltes!", "No saltes"], e: NO }
        ]
      }
    ],
    reto: {
      consigna: t("Eres Simón. Escribe 3 órdenes para tu familia. ¡Ups! Tu hermano está en la cama: escribe una orden con «No». Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are Simón. Write 3 orders for your family. Oops! Your brother is in bed: write one order with «No». Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você é o Simón. Escreva 3 ordens para a sua família. Ops! Seu irmão está na cama: escreva uma ordem com «No». Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Simón dice: ¡___ la cabeza!", "¡___!", "¡No ___!"],
      lista: [
        t("Escribo órdenes: ¡Salta! ¡Toca…!", "I write orders: ¡Salta! ¡Toca…!", "Escrevo ordens: ¡Salta! ¡Toca…!"),
        t("Digo una parte del cuerpo.", "I say a body part.", "Digo uma parte do corpo."),
        t("Escribo una orden con «No».", "I write an order with «No».", "Escrevo uma ordem com «No».")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
