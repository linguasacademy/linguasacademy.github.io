/* Práctica autónoma · B2 · La gota que nadie vio caer (adultos · G38 perífrasis y aspecto) · contexto nuevo: una grieta en la pared · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b2-la-gota-que-nadie-vio-caer"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás contar un proceso lento: cómo empezó, cómo avanza y en qué acabó.", "By the end, you'll be able to tell a slow process: how it started, how it is going and how it ended up.", "Ao terminar, você conseguirá contar um processo lento: como começou, como avança e em que acabou."),
    repaso: [
      t("Va creciendo.", "It is gradually growing.", "Vai crescendo."),
      t("Lleva años así.", "It has been like that for years.", "Está assim há anos."),
      t("Acabó cayendo.", "It ended up falling.", "Acabou caindo."),
      t("No llegué a verlo.", "I never got to see it.", "Não cheguei a ver."),
      t("De un momento a otro.", "Any moment now.", "A qualquer momento.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del tablero.", "Find the words from the lesson.", "Encontre as palavras da lição."),
        items: [
          { k: "embudo", g: t("sirve para echar un líquido en una botella", "the funnel", "o funil") },
          { k: "gotear", g: t("caer gota a gota", "to drip", "gotejar") },
          { k: "vigilar", g: t("mirar con atención para no perderlo", "to watch over", "vigiar") },
          { k: "heredar", g: t("recibir lo que era de otro", "to inherit", "herdar") },
          { k: "espeso", g: t("que corre muy despacio, como la miel", "thick", "espesso") },
          { k: "asomarse", g: t("acercarse un momento a mirar", "to peep in", "dar uma espiada") },
          { k: "paciencia", g: t("lo que hace falta para esperar", "patience", "a paciência") },
          { k: "recipiente", g: t("sirve para guardar algo dentro", "the container", "o recipiente") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Hay una grieta en la sala de Julia. Completa con el verbo entre paréntesis.", "There is a crack in Julia's living-room wall. Complete with the verb in brackets.", "Há uma rachadura na sala da Julia. Complete com o verbo entre parênteses."),
        items: [
          { p: "La grieta ___ creciendo: cada mes mide un poco más. (ir)", k: ["va"], e: t("Avanza poco a poco: «ir» + -ndo.", "It moves along gradually: «ir» + -ndo.", "Avança aos poucos: «ir» + -ndo."), h: t("ella …", "it …", "ela …") },
          { p: "Julia ___ tres años viviendo con ella. (llevar)", k: ["lleva", "llevaba"], e: t("Empezó antes y llega hasta hoy: «venir» o «llevar» + -ndo.", "It started before and reaches today: «venir» or «llevar» + -ndo.", "Começou antes e chega até hoje: «venir» ou «llevar» + -ndo."), h: t("ella …", "she …", "ela …") },
          { p: "Una noche, la pared se ___ a hacer ruidos. (poner)", k: ["puso"], e: t("Arranca de pronto: «ponerse a» o «echarse a» + verbo entero.", "It starts suddenly: «ponerse a» or «echarse a» + whole verb.", "Começa de repente: «ponerse a» ou «echarse a» + verbo inteiro."), h: t("indefinido de «poner»", "past tense of «poner»", "passado de «poner»") },
          { p: "Llamó al dueño, pero no ___ a hablar con él. (llegar)", k: ["llegó", "llego"], e: t("No se logró: «no llegar a» + verbo entero.", "It never happened: «no llegar a» + whole verb.", "Não se conseguiu: «no llegar a» + verbo inteiro."), h: t("ella, ayer: …", "she, yesterday: …", "ela, ontem: …") },
          { p: "La tapó con pintura, y la grieta ___ abriéndose igual. (seguir)", k: ["siguió", "siguio", "sigue", "seguía", "seguia"], e: t("No se detiene: «seguir» + -ndo.", "It does not stop: «seguir» + -ndo.", "Não para: «seguir» + -ndo."), h: t("no paró: se- → si-", "it didn't stop: se- → si-", "não parou: se- → si-") },
          { p: "Los vecinos ___ diciéndoselo desde enero. (venir)", k: ["vienen", "venían", "venian"], e: t("Empezó antes y llega hasta hoy: «venir» o «llevar» + -ndo.", "It started before and reaches today: «venir» or «llevar» + -ndo.", "Começou antes e chega até hoje: «venir» ou «llevar» + -ndo."), h: t("ellos …", "they …", "eles …") },
          { p: "Al verla tan preocupada, su hijo se ___ a reír. (echar)", k: ["echó", "echo"], e: t("Arranca de pronto: «ponerse a» o «echarse a» + verbo entero.", "It starts suddenly: «ponerse a» or «echarse a» + whole verb.", "Começa de repente: «ponerse a» ou «echarse a» + verbo inteiro."), h: t("él, de pronto: …", "he, suddenly: …", "ele, de repente: …") },
          { p: "Al final, Julia ___ poniéndole un nombre: Grieta. (acabar)", k: ["acabó", "acabo"], e: t("Es el final, tras todo lo anterior: «acabar» o «terminar» + -ndo.", "It is how it ended up: «acabar» or «terminar» + -ndo.", "É o fim de tudo: «acabar» ou «terminar» + -ndo."), h: t("ella, al final: …", "she, in the end: …", "ela, no fim: …") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("¿Y qué pasó con la grieta? Elige, arma y completa.", "And what happened to the crack? Choose, build and complete.", "E o que aconteceu com a rachadura? Escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Dueño", "¿Sigue igual?"], ["Julia", "No, ___ hacia la ventana."]], o: [m("va subiendo"), m("acabó de subir"), m("dejó de subir")], k: 0, e: t("Avanza poco a poco: «ir» + -ndo.", "It moves along gradually: «ir» + -ndo.", "Avança aos poucos: «ir» + -ndo.") },
          { tipo: "elige", p: "El obrero quedó en venir el lunes, y ___ viniendo el jueves.", o: [m("llegó"), m("acabó"), m("volvió")], k: 1, e: t("Es el final, tras todo lo anterior: «acabar» o «terminar» + -ndo.", "It is how it ended up: «acabar» or «terminar» + -ndo.", "É o fim de tudo: «acabar» ou «terminar» + -ndo.") },
          { tipo: "completa", p: "El obrero lleva una hora ___ la pared. (mirar)", k: ["mirando"], e: t("Empezó antes y llega hasta hoy: «venir» o «llevar» + -ndo.", "It started before and reaches today: «venir» or «llevar» + -ndo.", "Começou antes e chega até hoje: «venir» ou «llevar» + -ndo."), h: t("llevar + -ndo", "llevar + -ndo", "llevar + -ndo") },
          { tipo: "ordena", p: t("Julia salió un momento. Di que no vio la caída.", "I never got to see it fall.", "Não cheguei a vê-la cair."), k: ["No llegué a verla caer.", "No la llegué a ver caer."], x: ["acabé", "cayendo"], e: t("No se logró: «no llegar a» + verbo entero.", "It never happened: «no llegar a» + whole verb.", "Não se conseguiu: «no llegar a» + verbo inteiro.") },
          { tipo: "elige", p: "¡Acaba de caerse un pedazo! Cayó ___.", o: [m("tras muchos meses"), m("hace un momento"), m("la semana pasada")], k: 1, e: t("«Acabar de» + verbo: hace un momento.", "«Acabar de» + verb: a moment ago.", "«Acabar de» + verbo: agora mesmo.") },
          { tipo: "dialogo", l: [["Vecina", "¿Y el ruido?"], ["Julia", "Ahí ___, toda la noche."]], o: [m("sigue sonando"), m("llega a sonar"), m("termina sonando")], k: 0, e: t("No se detiene: «seguir» + -ndo.", "It does not stop: «seguir» + -ndo.", "Não para: «seguir» + -ndo.") },
          { tipo: "ordena", p: t("Su hijo cuenta en qué acabó todo: un árbol.", "She ended up painting a tree over it.", "Ela acabou pintando uma árvore por cima."), k: ["Acabó pintándole un árbol encima.", "Le acabó pintando un árbol encima.", "Acabó pintándole encima un árbol."], x: ["pintar", "va"], e: t("Es el final, tras todo lo anterior: «acabar» o «terminar» + -ndo.", "It is how it ended up: «acabar» or «terminar» + -ndo.", "É o fim de tudo: «acabar» ou «terminar» + -ndo.") },
          { tipo: "elige", p: "Ahora la gente se asoma a mirarlo, y Julia ___ a reír.", o: [m("sigue"), m("viene"), m("se echa")], k: 2, e: t("Arranca de pronto: «ponerse a» o «echarse a» + verbo entero.", "It starts suddenly: «ponerse a» or «echarse a» + whole verb.", "Começa de repente: «ponerse a» ou «echarse a» + verbo inteiro.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Di lo mismo con el verbo entre paréntesis.", "Say the same thing with the verb in brackets.", "Diga o mesmo com o verbo entre parênteses."),
        items: [
          { p: "Trabajo aquí desde hace dos años. (llevar)", k: ["Llevo dos años trabajando aquí.", "Llevo trabajando aquí dos años.", "Llevo dos años aquí trabajando."], e: t("Empezó antes y llega hasta hoy: «venir» o «llevar» + -ndo.", "It started before and reaches today: «venir» or «llevar» + -ndo.", "Começou antes e chega até hoje: «venir» ou «llevar» + -ndo."), h: m("Llevo…") },
          { p: "Al final, vendieron la casa. (acabar)", k: ["Acabaron vendiendo la casa.", "Al final, acabaron vendiendo la casa.", "Al final acabaron vendiendo la casa.", "Acabaron vendiéndola.", "La acabaron vendiendo.", "Al final acabaron vendiéndola.", "Al final, acabaron vendiéndola.", "Al final la acabaron vendiendo."], e: t("Es el final, tras todo lo anterior: «acabar» o «terminar» + -ndo.", "It is how it ended up: «acabar» or «terminar» + -ndo.", "É o fim de tudo: «acabar» ou «terminar» + -ndo."), h: m("Acabaron…") },
          { p: "Todavía llueve. (seguir)", k: ["Sigue lloviendo.", "Todavía sigue lloviendo."], e: t("No se detiene: «seguir» + -ndo.", "It does not stop: «seguir» + -ndo.", "Não para: «seguir» + -ndo."), h: m("Sigue…") },
          { p: "Empezó a llorar de pronto. (ponerse)", k: ["Se puso a llorar.", "Se puso a llorar de pronto.", "De pronto se puso a llorar."], e: t("Arranca de pronto: «ponerse a» o «echarse a» + verbo entero.", "It starts suddenly: «ponerse a» or «echarse a» + whole verb.", "Começa de repente: «ponerse a» ou «echarse a» + verbo inteiro."), h: m("Se puso…") },
          { p: "Mejoro poco a poco. (ir)", k: ["Voy mejorando.", "Voy mejorando poco a poco.", "Poco a poco voy mejorando."], e: t("Avanza poco a poco: «ir» + -ndo.", "It moves along gradually: «ir» + -ndo.", "Avança aos poucos: «ir» + -ndo."), h: m("Voy…") },
          { p: "Corrí, pero el bus ya no estaba. No lo tomé. (llegar a)", k: ["No llegué a tomarlo.", "No lo llegué a tomar.", "Corrí, pero no llegué a tomarlo.", "No llegué a tomar el bus.", "Corrí, pero no lo llegué a tomar.", "Corrí, pero no llegué a tomar el bus."], e: t("No se logró: «no llegar a» + verbo entero.", "It never happened: «no llegar a» + whole verb.", "Não se conseguiu: «no llegar a» + verbo inteiro."), h: m("No llegué…") },
          { p: "Se cayó hace un minuto. (acabar de)", k: ["Acaba de caerse.", "Se acaba de caer."], e: t("«Acabar de» + verbo: hace un momento.", "«Acabar de» + verb: a moment ago.", "«Acabar de» + verbo: agora mesmo."), h: m("Acaba…") },
          { p: "Me lo dicen desde enero. (venir)", k: ["Me lo vienen diciendo desde enero.", "Vienen diciéndomelo desde enero.", "Desde enero me lo vienen diciendo.", "Desde enero vienen diciéndomelo."], e: t("Empezó antes y llega hasta hoy: «venir» o «llevar» + -ndo.", "It started before and reaches today: «venir» or «llevar» + -ndo.", "Começou antes e chega até hoje: «venir» ou «llevar» + -ndo."), h: m("Me lo…") }
        ]
      }
    ],
    reto: {
      consigna: t("Algo en tu casa, en tu barrio o en tu vida cambia muy despacio. Cuéntalo: cómo empezó, cómo va y en qué crees que va a acabar. Pero alguien te dice: «Yo no veo ningún cambio». Demuéstrale que sí lo hay. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Something in your home, your neighbourhood or your life is changing very slowly. Tell it: how it started, how it is going and how you think it will end. But someone says: «Yo no veo ningún cambio». Show them there is one. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Alguma coisa na sua casa, no seu bairro ou na sua vida muda muito devagar. Conte: como começou, como está indo e em que você acha que vai acabar. Mas alguém diz: «Yo no veo ningún cambio». Mostre que há. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Todo empezó cuando…", "Desde entonces, … va…", "Lleva…", "Va a acabar…"],
      lista: [
        t("Tres formas distintas: «va…», «lleva…», «sigue…».", "Three different forms: «va…», «lleva…», «sigue…».", "Três formas diferentes: «va…», «lleva…», «sigue…»."),
        t("Algo que no llegó a pasar.", "Something that never happened.", "Algo que não chegou a acontecer."),
        t("Una prueba de que cambia.", "Proof that it is changing.", "Uma prova de que muda.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
