/* Práctica autónoma · C1 · El mapa que nos engaña (adultos · S31 seguir una exposición, tomar notas y reformular) · contexto nuevo: una charla sobre el gusto de perderse en una ciudad · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["c1-el-mapa-que-nos-engana"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "viajes",
    objetivo: t("Al terminar, podrás seguir el hilo de una charla y contarla con otras palabras.", "By the end, you'll be able to follow the thread of a talk and retell it in other words.", "Ao terminar, você conseguirá seguir o fio de uma palestra e contá-la com outras palavras."),
    repaso: [
      t("Ahora bien, no es tan fácil.", "That said, it isn't so easy.", "Agora, não é tão fácil assim."),
      t("Dicho de otro modo…", "Put another way…", "Dito de outro modo…"),
      t("Lo daba por hecho.", "I took it for granted.", "Eu dava como certo."),
      t("No caí en la cuenta.", "It didn't dawn on me.", "Não me dei conta."),
      t("En resumidas cuentas…", "In short…", "Em suma…")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del tema.", "Find the words on this topic.", "Encontre as palavras do tema."),
        items: [
          { k: "esfera", g: t("cuerpo redondo, como una pelota", "the sphere", "a esfera") },
          { k: "rumbo", g: t("dirección que se sigue", "the course", "o rumo") },
          { k: "contorno", g: t("línea que rodea una figura", "the outline", "o contorno") },
          { k: "trazar", g: t("dibujar una línea", "to draw (a line)", "traçar") },
          { k: "aplanar", g: t("poner plano", "to flatten", "achatar") },
          { k: "deformar", g: t("cambiar la forma", "to distort", "deformar") },
          { k: "estirar", g: t("alargar tirando", "to stretch", "esticar") },
          { k: "encoger", g: t("hacerse más pequeño", "to shrink", "encolher") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Elisa da una charla sobre perderse. Completa sus palabras.", "Elisa gives a talk about getting lost. Complete her words.", "A Elisa dá uma palestra sobre se perder. Complete as palavras dela."),
        items: [
          { p: "Para ___, una confesión: no sé leer mapas.", k: ["empezar", "comenzar"], e: t("Es una señal de la charla: fíjate en la expresión completa.", "It is a signpost: look at the whole expression.", "É um sinal da palestra: observe a expressão inteira."), h: m("emp…") },
          { p: "Siempre me equivoco de puerta. De ___, hoy entré por la cocina.", k: ["hecho"], e: t("Es una señal de la charla: fíjate en la expresión completa.", "It is a signpost: look at the whole expression.", "É um sinal da palestra: observe a expressão inteira."), h: t("Refuerza lo que acaba de decir.", "It reinforces what she just said.", "Reforça o que ela acaba de dizer.") },
          { p: "Perderse tiene mala fama. Ahora ___, también tiene ventajas.", k: ["bien"], e: t("Es una señal de la charla: fíjate en la expresión completa.", "It is a signpost: look at the whole expression.", "É um sinal da palestra: observe a expressão inteira."), h: t("Pone un pero.", "It introduces a «but».", "Põe um porém.") },
          { p: "Uno se pierde y descubre cosas. Dicho de ___ modo, perderse también es viajar.", k: ["otro"], e: t("Es una señal de la charla: fíjate en la expresión completa.", "It is a signpost: look at the whole expression.", "É um sinal da palestra: observe a expressão inteira."), h: t("Va a repetir la idea con otras palabras.", "She will repeat the idea in other words.", "Vai repetir a ideia com outras palavras.") },
          { p: "El celular nos lleva rápido a ___ de no ver nada.", k: ["costa"], e: t("«A costa de»: con ese sacrificio.", "«A costa de»: at that price.", "«A costa de»: à custa disso."), h: m("c…") },
          { p: "Yo daba por ___ que perderse era un fracaso.", k: ["hecho"], e: t("«Dar por hecho»: creer sin comprobar.", "«Dar por hecho»: to take for granted.", "«Dar por hecho»: dar como certo."), h: m("h…") },
          { p: "Volviendo ___ mi confesión: todavía no encuentro la salida.", k: ["a"], e: t("Es una señal de la charla: fíjate en la expresión completa.", "It is a signpost: look at the whole expression.", "É um sinal da palestra: observe a expressão inteira."), h: t("Retoma el tema.", "She picks up the thread again.", "Retoma o assunto.") },
          { p: "En resumidas ___: apaguen el celular de vez en cuando.", k: ["cuentas"], e: t("Es una señal de la charla: fíjate en la expresión completa.", "It is a signpost: look at the whole expression.", "É um sinal da palestra: observe a expressão inteira."), h: m("c…") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("A la salida, Julio y Marta comentan la charla.", "On the way out, Julio and Marta discuss the talk.", "Na saída, Julio e Marta comentam a palestra."),
        items: [
          { tipo: "dialogo", l: [["Julio", "¿Entonces hay que botar el celular?"], ["Marta", "___. Hay que mirarlo menos."]], o: [m("Con creces"), m("Ni mucho menos"), m("Dicho de otro modo")], k: 1, e: t("Niega con fuerza: «ni mucho menos».", "A strong denial: «ni mucho menos».", "Nega com força: «ni mucho menos».") },
          { tipo: "elige", p: "Elisa propone perderse, ___, caminar sin destino.", o: [m("es decir"), m("ahora bien"), m("de hecho")], k: 0, e: t("Explica la misma idea: «es decir».", "It explains the same idea: «es decir».", "Explica a mesma ideia: «es decir».") },
          { tipo: "ordena", p: t("Julio tiene una crítica.", "She took it for granted that we all have time.", "Ela dava como certo que todos temos tempo."), k: ["Daba por hecho que todos tenemos tiempo.", "Daba por hecho que tenemos todos tiempo."], x: ["de", "cuenta"], e: t("dar por hecho que…", "dar por hecho que…", "dar por hecho que…") },
          { tipo: "completa", p: "Marta no ___ en la cuenta de que Elisa bromeaba. (caer)", k: ["cayó", "caía", "había caído"], e: t("«Caer en la cuenta»: darse cuenta.", "«Caer en la cuenta»: to realise.", "«Caer en la cuenta»: dar-se conta."), h: t("Es pasado.", "It is past.", "É passado.") },
          { tipo: "elige", p: "La charla les gustó. ___, les pareció larga.", o: [m("Por ejemplo"), m("Es decir"), m("Con todo")], k: 2, e: t("Contrasta: «con todo».", "It contrasts: «con todo».", "Contrasta: «con todo».") },
          { tipo: "dialogo", l: [["Julio", "¿Qué quiso decir con «perder el norte»?"], ["Marta", "Dicho en ___ palabras: confundirse."]], o: [m("otras"), m("tantas"), m("resumidas")], k: 0, e: t("Lo dice de otra manera.", "She says it another way.", "Diz de outra maneira.") },
          { tipo: "ordena", p: t("Marta mira el celular.", "Nobody has any idea how much they walk.", "Ninguém faz ideia do quanto caminha."), k: ["Nadie se hace una idea de cuánto camina."], x: ["cuenta", "hecho"], e: t("hacerse una idea de…", "hacerse una idea de…", "hacerse una idea de…") },
          { tipo: "completa", p: "Julio esperaba un resumen corto y Marta cumplió con ___: usó dos palabras.", k: ["creces"], e: t("Más de lo esperado: «con creces».", "More than expected: «con creces».", "Mais do que o esperado: «con creces»."), h: m("cr…") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo de otro modo con la expresión que está entre paréntesis.", "Say it another way with the expression in brackets.", "Diga de outro modo com a expressão entre parênteses."),
        items: [
          { p: "Yo creía que era fácil. (dar por hecho)", k: ["Daba por hecho que era fácil.", "Yo daba por hecho que era fácil.", "Di por hecho que era fácil.", "Yo di por hecho que era fácil."], e: t("daba por hecho que…", "daba por hecho que…", "daba por hecho que…"), h: m("Daba por…") },
          { p: "No me di cuenta de la hora. (caer en la cuenta)", k: ["No caí en la cuenta de la hora.", "Yo no caí en la cuenta de la hora.", "No caí en la cuenta de la hora que era.", "No caí en la cuenta de qué hora era."], e: t("no caí en la cuenta de…", "no caí en la cuenta de…", "no caí en la cuenta de…"), h: m("No caí…") },
          { p: "No es caro en absoluto. (ni mucho menos)", k: ["No es caro, ni mucho menos.", "No es, ni mucho menos, caro.", "No es ni mucho menos caro.", "Ni mucho menos es caro."], e: t("Va después de la negación.", "It follows the negative statement.", "Vem depois da negação."), h: m("No es caro, …") },
          { p: "Trabaja tanto que daña su salud. (a costa de)", k: ["Trabaja tanto a costa de su salud.", "Trabaja a costa de su salud.", "Trabaja mucho a costa de su salud.", "Trabaja demasiado a costa de su salud."], e: t("a costa de + sustantivo", "a costa de + noun", "a costa de + substantivo"), h: m("Trabaja a…") },
          { p: "Hizo mucho más de lo que prometió. (con creces)", k: ["Cumplió con creces.", "Cumplió con creces lo que prometió.", "Cumplió con creces lo prometido.", "Cumplió lo que prometió con creces.", "Cumplió su promesa con creces.", "Cumplió con creces su promesa.", "Superó con creces lo que prometió.", "Superó con creces lo prometido.", "Cumplió con creces con lo que prometió.", "Hizo con creces lo que prometió."], e: t("cumplir con creces", "cumplir con creces", "cumplir con creces"), h: m("Cumplió…") },
          { p: "Imagínate el frío que hacía. (hacerse una idea)", k: ["Hazte una idea del frío que hacía.", "Hazte una idea de cuánto frío hacía."], e: t("hazte una idea de…", "hazte una idea de…", "hazte una idea de…"), h: m("Hazte…") },
          { p: "No sabe cocinar: quema hasta el agua. (de hecho)", k: ["No sabe cocinar; de hecho, quema hasta el agua.", "No sabe cocinar, de hecho, quema hasta el agua.", "De hecho, quema hasta el agua."], e: t("«De hecho» refuerza lo que acabas de decir.", "«De hecho» backs up what you just said.", "«De hecho» reforça o que você acabou de dizer."), h: m("No sabe cocinar; de…") },
          { p: "Pero no todos aceptaron. (ahora bien)", k: ["Ahora bien, no todos aceptaron."], e: t("«Ahora bien» abre la frase.", "«Ahora bien» opens the sentence.", "«Ahora bien» abre a frase."), h: m("Ahora…") }
        ]
      }
    ],
    reto: {
      consigna: t("Elige una charla, una clase o un pódcast que hayas oído hace poco y resúmelo para alguien que no lo oyó. Pero esa persona ya te dijo: «Seguro que es una tontería». Convéncela sin exagerar (150 a 220 palabras). Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Choose a talk, class or podcast you heard recently and sum it up for someone who missed it. But that person has already said: «Seguro que es una tontería». Persuade them without exaggerating (150 to 220 words). Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escolha uma palestra, uma aula ou um podcast que você ouviu há pouco e resuma para alguém que não ouviu. Mas essa pessoa já disse: «Seguro que es una tontería». Convença-a sem exagerar (150 a 220 palavras). Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["La charla parte de una idea: …", "Ahora bien, …", "Dicho de otro modo, …"],
      lista: [
        t("Digo la idea central en una frase.", "I give the main idea in one sentence.", "Digo a ideia central em uma frase."),
        t("Uso tres señales distintas.", "I use three different signposts.", "Uso três sinais diferentes."),
        t("Contesto a quien dice que es una tontería.", "I answer the person who calls it nonsense.", "Respondo a quem diz que é bobagem.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
