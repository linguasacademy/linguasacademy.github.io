/* Práctica autónoma · C2 · Argumentar con matices (adultos · S33 argumentar: conceder, matizar y rebatir con tacto; no es que + subj., sino que + ind.; por mucho que + subj.; si bien + ind.; lo cual no quita que + subj.) · estilo libro (dic. 2026)
   Clasifica (conceder / matizar / rebatir), mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (tajante → con matices) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { embalse: U("1606844753280-a412ac31bec9"), orilla: U("1769298315896-fc23a5dcbff8"), paramo: U("1542553824-260b5ac2427f"), balde: U("1767752374835-9544618965e1") };

  (window.PRACTICA = window.PRACTICA || {})["c2-argumentar-con-matices"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "opiniones",
    objetivo: t("Al terminar, podrás argumentar con matices: conceder, matizar y rebatir con tacto, con el modo verbal adecuado.", "By the end, you'll be able to argue with nuance: concede, qualify and disagree tactfully, using the right mood.", "Ao terminar, você conseguirá argumentar com nuances: conceder, matizar e rebater com tato, com o modo verbal adequado."),
    repaso: [
      t("Conceder: Si bien… · Es cierto que… · Hay que reconocer que…", "Concede: Si bien… · Es cierto que… · Hay que reconocer que…", "Conceder: Si bien… · Es cierto que… · Hay que reconocer que…"),
      t("Matizar: Hasta cierto punto… · En cierta medida… · Ahora bien…", "Qualify: Hasta cierto punto… · En cierta medida… · Ahora bien…", "Matizar: Hasta cierto punto… · En cierta medida… · Ahora bien…"),
      t("Rebatir con tacto: Yo no lo veo tan claro. · No es que…, sino que… · Lo cual no quita que…", "Disagree tactfully: Yo no lo veo tan claro. · No es que…, sino que… · Lo cual no quita que…", "Rebater com tato: Yo no lo veo tan claro. · No es que…, sino que… · Lo cual no quita que…"),
      t("No es que + subjuntivo, sino que + indicativo · Por mucho que + subjuntivo · Si bien + indicativo", "No es que + subjunctive, sino que + indicative · Por mucho que + subjunctive · Si bien + indicative", "No es que + subjuntivo, sino que + indicativo · Por mucho que + subjuntivo · Si bien + indicativo"),
      t("«Ni tanto que queme al santo, ni tanto que no lo alumbre»: buscar el punto medio.", "«Ni tanto que queme al santo, ni tanto que no lo alumbre»: look for the middle ground.", "«Ni tanto que queme al santo, ni tanto que no lo alumbre»: buscar o meio-termo.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Concede, matiza o rebate? Clasifica.", "Concede, qualify or disagree? Sort.", "Concede, matiza ou rebate? Classifique."),
        grupos: [t("Conceder", "Concede", "Conceder"), t("Matizar", "Qualify", "Matizar"), t("Rebatir con tacto", "Disagree tactfully", "Rebater com tato")],
        items: [
          { p: "Si bien el nivel subió, no está lleno.", k: 0, e: t("«Si bien» reconoce algo.", "«Si bien» admits something.", "«Si bien» reconhece algo.") },
          { p: "Hasta cierto punto, tienes razón.", k: 1, e: t("Limita el acuerdo.", "It limits the agreement.", "Limita a concordância.") },
          { p: "Yo no lo veo tan claro.", k: 2, e: t("Rebate sin atacar.", "Disagrees without attacking.", "Rebate sem atacar.") },
          { p: "Es cierto que la gente ahorró.", k: 0, e: t("Reconoce un dato.", "Admits a fact.", "Reconhece um dado.") },
          { p: "En cierta medida, funcionó.", k: 1, e: t("Matiza el éxito.", "Qualifies the success.", "Matiza o sucesso.") },
          { p: "No es que sea malo, sino que es pronto.", k: 2, e: t("Niega y corrige con tacto.", "Denies and corrects tactfully.", "Nega e corrige com tato.") },
          { p: "Hay que reconocer que llovió mucho.", k: 0, e: t("Concede un punto.", "Concedes a point.", "Concede um ponto.") },
          { p: "Ahora bien, el riesgo sigue ahí.", k: 1, e: t("Introduce un matiz.", "Introduces a nuance.", "Introduz uma nuance.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.embalse, alt: t("Un embalse con poca agua y orillas secas", "A reservoir with little water and dry shores", "Uma represa com pouca água e margens secas"), p: "En la foto, el embalse está lleno hasta la orilla.", k: 1, e: t("No: se ve tierra seca donde antes había agua.", "No: you can see dry land where there used to be water.", "Não: vê-se terra seca onde antes havia água.") },
          { tipo: "dialogo", l: [["Julián", "El racionamiento fue un fracaso."], ["Marta", "Yo no lo veo tan ___. La gente aprendió a ahorrar."]], o: [m("claro"), m("limpio"), m("obvio que no")], k: 0, e: t("«Yo no lo veo tan claro» rebate con tacto.", "«Yo no lo veo tan claro» = I'm not so sure.", "«Yo no lo veo tan claro» = não tenho tanta certeza.") },
          { tipo: "elige", p: "No es que no me ___ el tema, sino que estoy cansada.", o: [m("importe"), m("importa"), m("importaría")], k: 0, e: t("Lo que niegas va en subjuntivo.", "What you deny goes in the subjunctive.", "O que você nega vai no subjuntivo.") },
          { tipo: "foto", p: "Un páramo: allí nace buena parte del agua de Bogotá.", f: [F.balde, F.paramo, F.orilla], alt: [t("Un balde bajo una llave", "A bucket under a tap", "Um balde debaixo de uma torneira"), t("Un páramo con una laguna", "A páramo with a lagoon", "Um páramo com uma lagoa"), t("Una orilla seca vista desde arriba", "A dry shore seen from above", "Uma margem seca vista de cima")], k: 1, e: t("El páramo, con frailejones y lagunas.", "The páramo, with frailejones and lagoons.", "O páramo, com frailejones e lagoas.") },
          { tipo: "ordena", p: t("Concedes y luego matizas.", "Although it rained, the problem is still there.", "Embora tenha chovido, o problema continua."), k: ["Si bien llovió, el problema sigue ahí.", "El problema sigue ahí, si bien llovió."], x: ["pesar", "llueva"], e: t("«Si bien» + indicativo: llovió.", "«Si bien» + indicative: llovió.", "«Si bien» + indicativo: llovió (não «llueva»).") },
          { tipo: "dialogo", l: [["Moderadora", "¿Ya podemos gastar agua sin cuidado?"], ["Marta", "Por mucho que ___, hay que seguir ahorrando."]], o: [m("llueva"), m("llovería"), m("lloverá")], k: 0, e: t("«Por mucho que» + subjuntivo.", "«Por mucho que» + subjunctive.", "«Por mucho que» + subjuntivo (como «por mais que»).") },
          { tipo: "ordena", pista: "e", k: ["Yo no lo veo tan claro.", "Yo no lo veo tan claro", "No lo veo tan claro."], e: t("Rebatir con tacto.", "Disagree tactfully.", "Rebater com tato.") },
          { tipo: "vf", f: F.paramo, alt: t("Un páramo con una laguna entre montañas", "A páramo with a lagoon between mountains", "Um páramo com uma lagoa entre montanhas"), p: "Según la lectura, el racionamiento en Bogotá duró un año.", k: 0, e: t("Sí: del 11 de abril de 2024 al 11 de abril de 2025.", "Yes: from 11 April 2024 to 11 April 2025.", "Sim: de 11 de abril de 2024 a 11 de abril de 2025.") },
          { tipo: "ordena", p: t("Rebates sin cerrar la puerta.", "Which doesn't mean it wasn't useful.", "O que não quer dizer que não tenha sido útil."), k: "Lo cual no quita que haya sido útil.", x: ["es", "fue"], e: t("«Lo cual no quita que» + subjuntivo.", "«Lo cual no quita que» + subjunctive.", "«Lo cual no quita que» + subjuntivo.") },
          { tipo: "dialogo", l: [["Julián", "Hay que celebrar: ¡se acabó el problema!"], ["Marta", "Sería ___ cantar victoria."]], o: [m("prematuro"), m("temprano de"), m("adelantado")], k: 0, e: t("«Sería prematuro…» matiza con elegancia.", "«Sería prematuro…» = It would be premature…", "«Sería prematuro…» = seria prematuro…") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["Hasta cierto punto, tienes razón.", "Hasta cierto punto, tienes razón", "Hasta cierto punto tienes razón."], e: t("Acuerdo con límite.", "Agreement with a limit.", "Concordância com limite.") },
          { tipo: "ordena", pista: "e", k: "No es que sea caro, sino que no alcanza.", x: ["es", "pero"], p: t("Niegas una causa y das la verdadera: tras la negación, subjuntivo; para corregir no se usa «pero».", "Deny one cause and give the real one: subjunctive after the denial; to correct, not «pero».", "Nega uma causa e dá a verdadeira: subjuntivo depois da negação; para corrigir, não «pero»."), e: t("No es que + subjuntivo, sino que + indicativo.", "No es que + subjunctive, sino que + indicative.", "No es que + subjuntivo, sino que + indicativo.") },
          { tipo: "elige", p: "Si bien los embalses ___, no están llenos.", o: [m("se recuperaron"), m("se recuperaran"), m("se recuperen")], k: 0, e: t("«Si bien» va con indicativo.", "«Si bien» takes the indicative.", "«Si bien» vai com indicativo, ao contrário de «embora».") },
          { tipo: "ordena", pista: "e", k: ["Ahora bien, el riesgo sigue.", "Ahora bien, el riesgo sigue", "Ahora bien el riesgo sigue."], e: t("«Ahora bien» introduce un matiz.", "«Ahora bien» = that said.", "«Ahora bien» = dito isso.") },
          { tipo: "ordena", pista: "e", k: ["Por mucho que ahorremos, falta agua.", "Falta agua, por mucho que ahorremos."], x: ["ahorraremos", "poco"], p: t("Concesión intensa (por más que se haga algo): con subjuntivo.", "Strong concession (however much…): with subjunctive.", "Concessão intensa (por mais que…): com subjuntivo."), e: t("«Por mucho que» + subjuntivo.", "«Por mucho que» + subjunctive.", "«Por mucho que» + subjuntivo.") },
          { tipo: "ordena", pista: "e", k: ["En cierta medida, sirvió.", "En cierta medida, sirvió", "En cierta medida sirvió.", "Sirvió en cierta medida."], e: t("Matiza el resultado.", "Qualifies the result.", "Matiza o resultado.") },
          { tipo: "dialogo", l: [["Julián", "La CAR no estaba de acuerdo."], ["Marta", "Es ___ que la CAR se opuso, pero el nivel subió."]], o: [m("cierto"), m("cierta"), m("certero")], k: 0, e: t("«Es cierto que…» concede un dato.", "«Es cierto que…» = it's true that…", "«Es cierto que…» = é verdade que…") },
          { tipo: "ordena", pista: "e", k: "Si bien ayuda, no lo es todo.", x: ["sea", "aunque"], p: t("Concesión culta de dos palabras, con indicativo.", "A formal two-word concession, with indicative.", "Concessão culta de duas palavras, com indicativo."), e: t("«Si bien» + indicativo.", "«Si bien» + indicative.", "«Si bien» + indicativo.") },
          { tipo: "ordena", pista: "e", k: ["Ni fracaso ni triunfo, sino un aviso.", "Ni fracaso ni triunfo, sino un aviso", "Ni fracaso ni triunfo sino un aviso."], e: t("Cierre con punto medio.", "A middle-ground close.", "Fechamento com meio-termo.") },
          { tipo: "ordena", pista: "e", k: ["Ni tanto que queme al santo.", "Ni tanto que queme al santo", "Ni tanto que queme al santo, ni tanto que no lo alumbre."], e: t("Refrán del punto medio.", "Saying about the middle ground.", "Ditado do meio-termo.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Quítale lo tajante a cada frase.", "Take the edge off each sentence.", "Tire o tom taxativo de cada frase."),
        items: [
          { p: "Fue un éxito total. (Hasta cierto punto…)", k: ["Hasta cierto punto, fue un éxito.", "Hasta cierto punto fue un éxito.", "Hasta cierto punto, fue un éxito"], e: t("Hasta cierto punto + la idea.", "Hasta cierto punto + the idea.", "Hasta cierto punto + a ideia."), h: t("Hasta cierto punto…", "Hasta cierto punto…", "Hasta cierto punto…") },
          { p: "No quiero ahorrar: no puedo. (No es que…)", k: ["No es que no quiera ahorrar, sino que no puedo.", "No es que no quiera ahorrar, es que no puedo."], e: t("No es que + subjuntivo, sino que + indicativo.", "No es que + subjuntivo, sino que + indicativo.", "No es que + subjuntivo, sino que + indicativo."), h: t("No es que no…, sino que…", "No es que no…, sino que…", "No es que no…, sino que…") },
          { p: "Llovió, pero no está lleno. (Si bien…)", k: ["Si bien llovió, no está lleno.", "Si bien llovió, no está lleno"], e: t("Si bien + indicativo.", "Si bien + indicative.", "Si bien + indicativo."), h: t("Si bien…", "Si bien…", "Si bien…") },
          { p: "Aunque ahorremos mucho, no alcanza. (Por mucho que…)", k: ["Por mucho que ahorremos, no alcanza.", "Por mucho que ahorremos, no alcanza"], e: t("Por mucho que + subjuntivo.", "Por mucho que + subjunctive.", "Por mucho que + subjuntivo."), h: t("Por mucho que…", "Por mucho que…", "Por mucho que…") },
          { p: "Eso no es así. (No lo veo…)", k: ["Yo no lo veo tan claro.", "Yo no lo veo tan claro", "No lo veo tan claro."], e: t("Rebatir con tacto.", "Disagree tactfully.", "Rebater com tato."), h: t("Yo no lo veo…", "Yo no lo veo…", "Yo no lo veo…") },
          { p: "Fue útil. Hay que seguir cuidando el agua. (…lo cual no quita que…)", k: ["Fue útil, lo cual no quita que haya que seguir cuidando el agua.", "Fue útil, lo cual no quita que haya que seguir cuidando el agua"], e: t("Lo cual no quita que + subjuntivo (haya).", "Lo cual no quita que + subjunctive (haya).", "Lo cual no quita que + subjuntivo (haya)."), h: t("Fue útil, lo cual no quita que…", "Fue útil, lo cual no quita que…", "Fue útil, lo cual no quita que…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe una columna de opinión con matices sobre un tema polémico de tu ciudad. Imprevisto: el periódico te pide incluir un dato que contradice tu postura. Intégralo con matices, sin renunciar a tu tesis. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write a nuanced opinion column about a controversial issue in your city. Unexpected turn: the paper asks you to include a fact that contradicts your position. Work it in with nuance, without giving up your thesis. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva uma coluna de opinião com nuances sobre um tema polêmico da sua cidade. Imprevisto: o jornal pede que você inclua um dado que contradiz a sua posição. Integre-o com nuances, sem abrir mão da sua tese. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["El tema y tu postura", "Si bien… / Es cierto que…", "Hasta cierto punto… / Ahora bien…", "No es que…, sino que…", "Un cierre con punto medio", "Los datos muestran que…, lo cual no quita que…"],
      lista: [
        t("Concedes algo al otro lado.", "You concede something to the other side.", "Você concede algo ao outro lado."),
        t("Matizas con «hasta cierto punto», «en cierta medida» o «ahora bien».", "You qualify with «hasta cierto punto», «en cierta medida» or «ahora bien».", "Você matiza com «hasta cierto punto», «en cierta medida» ou «ahora bien»."),
        t("Usas «no es que + subjuntivo, sino que…».", "You use «no es que + subjunctive, sino que…».", "Você usa «no es que + subjuntivo, sino que…»."),
        t("Usas «por mucho que» o «lo cual no quita que» con subjuntivo.", "You use «por mucho que» or «lo cual no quita que» with the subjunctive.", "Você usa «por mucho que» ou «lo cual no quita que» com subjuntivo."),
        t("Integras el dato contrario con matices.", "You work in the contrary fact with nuance.", "Você integra o dado contrário com nuances.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
