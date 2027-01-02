/* Práctica autónoma · A2 · ¿Este bus me sirve? (adultos · S10 transporte + comparativos) · estilo libro (dic. 2026)
   Clasifica frases del viaje, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (datos → comparación) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { bus: U("1514954286145-20b13ea8c01b"), cable: U("1641343011907-641e1378d8da"), paradero: U("1696545720052-b2c622c058b5"), ciudad: U("1633624465404-166b904af53d") };
  var A = {
    bus: t("Gente dentro de un bus", "People inside a bus", "Pessoas dentro de um ônibus"),
    cable: t("Un cable aéreo sobre la montaña", "A cable car over the hillside", "Um teleférico sobre o morro"),
    paradero: t("Gente en un paradero con lluvia", "People at a bus stop in the rain", "Pessoas num ponto de ônibus na chuva"),
    ciudad: t("La ciudad desde una cabina", "The city from a cabin", "A cidade vista de uma cabine")
  };

  (window.PRACTICA = window.PRACTICA || {})["a2-este-bus-me-sirve"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás moverte en bus por la ciudad (¿me sirve?, me deja en…, me bajo…) y comparar transportes con más / menos… que, tan… como, mejor / peor.", "By the end, you'll be able to get around town by bus (¿me sirve?, me deja en…, me bajo…) and compare transport with más / menos… que, tan… como, mejor / peor.", "Ao terminar, você conseguirá andar de ônibus pela cidade (¿me sirve?, me deja en…, me bajo…) e comparar transportes com más / menos… que, tan… como, mejor / peor."),
    repaso: [
      t("¿Este bus me sirve para ir al centro? · ¿Pasa por la calle 26?", "Does this bus go downtown? · Does it go along 26th Street?", "Esse ônibus serve para ir ao centro? · Passa pela rua 26?"),
      t("¿Cuánto vale el pasaje? · ¿Cuánto se demora?", "How much is the fare? · How long does it take?", "Quanto custa a passagem? · Quanto tempo demora?"),
      t("Me deja en la esquina, por favor. · Me bajo en el próximo paradero.", "Drop me at the corner, please. · I'm getting off at the next stop.", "Me deixa na esquina, por favor. · Desço no próximo ponto."),
      t("más / menos + adjetivo + que · tan + adjetivo + como", "más / menos + adjective + que · tan + adjective + como", "más / menos + adjetivo + que · tan + adjetivo + como"),
      t("bueno → mejor · malo → peor", "good → better · bad → worse", "bom → melhor · ruim → pior")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Cuándo lo dices? Pon cada frase en su grupo.", "When do you say it? Put each phrase in its group.", "Quando você diz isso? Coloque cada frase no seu grupo."),
        grupos: [t("Antes de subir", "Before getting on", "Antes de subir"), t("En el bus", "On the bus", "No ônibus"), t("Para bajarte", "To get off", "Para descer")],
        items: [
          { p: "¿Este bus me sirve para ir al centro?", k: 0, e: t("Preguntas en el paradero.", "You ask at the stop.", "Você pergunta no ponto.") },
          { p: "Me deja en la esquina, por favor.", k: 2, e: t("Le pides al conductor que pare.", "You ask the driver to stop.", "Você pede ao motorista para parar.") },
          { p: "¿Me avisa cuando lleguemos al museo?", k: 1, e: t("Ya vas en el bus.", "You're already on the bus.", "Você já está no ônibus.") },
          { p: "¿Pasa por la calle 26?", k: 0, e: t("Preguntas la ruta antes de subir.", "You ask the route before getting on.", "Você pergunta o trajeto antes de subir.") },
          { p: "Me bajo en el próximo paradero.", k: 2, e: t("«bajarse» = salir del bus.", "«bajarse» = get off.", "«bajarse» = descer.") },
          { p: "¿Falta mucho para el parque?", k: 1, e: t("Preguntas durante el viaje.", "You ask during the ride.", "Você pergunta durante a viagem.") },
          { p: "¿Cada cuánto pasa el bus?", k: 0, e: t("Estás esperando el bus.", "You're waiting for the bus.", "Você está esperando o ônibus.") },
          { p: "¡Pare aquí, por favor!", k: 2, e: t("Quieres bajarte ya.", "You want to get off now.", "Você quer descer agora.") },
          { p: "¿Este puesto está libre?", k: 1, e: t("Buscas dónde sentarte.", "You're looking for a seat.", "Você procura onde sentar.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.bus, alt: A.bus, p: "Hay gente de pie en el bus.", k: 0, e: t("Sí: una mujer va de pie.", "Yes: a woman is standing.", "Sim: uma mulher está em pé.") },
          { tipo: "foto", p: "La gente espera el bus y llueve.", f: [F.cable, F.paradero, F.bus], alt: [A.cable, A.paradero, A.bus], k: 1, e: t("Están en el paradero, bajo el techo.", "They're at the stop, under the roof.", "Estão no ponto, debaixo da cobertura.") },
          { tipo: "dialogo", l: [["Turista", "¿Este bus me ___ para ir al centro?"], ["Conductor", "Sí, súbase."]], o: [m("sirve"), m("funciona"), m("va")], k: 0, e: t("En Colombia: «¿me sirve?».", "In Colombia: «¿me sirve?».", "Na Colômbia: «¿me sirve?».") },
          { tipo: "ordena", p: t("El taxi es más rápido que el bus.", "The taxi is faster than the bus.", "O táxi é mais rápido que o ônibus."), k: "El taxi es más rápido que el bus.", x: ["de", "como"], e: t("más + adjetivo + que.", "más + adjective + que.", "más + adjetivo + que.") },
          { tipo: "vf", f: F.cable, alt: A.cable, p: "Las cabinas van por el aire.", k: 0, e: t("Sí: es un cable aéreo.", "Yes: it's a cable car.", "Sim: é um teleférico.") },
          { tipo: "dialogo", l: [["Ana", "¿Vamos en bici o en bus?"], ["Luis", "En bici. Es ___ rápida como el bus y es gratis."]], o: [m("tan"), m("más"), m("tanto")], k: 0, e: t("Igual: tan + adjetivo + como.", "The same: tan + adjective + como.", "Igual: tan + adjetivo + como.") },
          { tipo: "foto", p: "Se ve la ciudad desde arriba.", f: [F.paradero, F.bus, F.ciudad], alt: [A.paradero, A.bus, A.ciudad], k: 2, e: t("Edificios altos vistos desde una cabina.", "Tall buildings seen from a cabin.", "Prédios altos vistos de uma cabine.") },
          { tipo: "ordena", p: t("Pídele al conductor que pare en la esquina.", "Ask the driver to stop at the corner.", "Peça ao motorista para parar na esquina."), k: ["Me deja en la esquina, por favor.", "Por favor, me deja en la esquina."], x: ["salgo", "tira"], e: t("«Me deja en…» es lo normal.", "«Me deja en…» is the usual way.", "«Me deja en…» é o normal.") },
          { tipo: "dialogo", l: [["Marta", "El metro es ___ que el bus: no hay tráfico."], ["Pedro", "Sí, y es más rápido."]], o: [m("mejor"), m("más bueno"), m("bueno")], k: 0, e: t("bueno → mejor.", "good → better.", "bom → melhor.") },
          { tipo: "vf", f: F.paradero, alt: A.paradero, p: "Hace sol y no hay nadie.", k: 1, e: t("No: llueve y hay mucha gente.", "No: it's raining and there are many people.", "Não: chove e tem muita gente.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["¿Cuánto vale el pasaje?", "Cuánto vale el pasaje?"], e: t("el pasaje = lo que pagas.", "el pasaje = the fare.", "el pasaje = a passagem.") },
          { tipo: "ordena", pista: "e", k: ["Me bajo en el próximo paradero.", "En el próximo paradero me bajo."], x: ["salgo", "parada"], p: t("Para dejar el bus, el verbo contrario de «subirse». En Colombia, la palabra para ese sitio es masculina.", "To get off the bus, the opposite of «subirse». In Colombia, the word for the stop is masculine.", "Para descer do ônibus, o contrário de «subirse». Na Colômbia, a palavra para o ponto é masculina."), e: t("bajarse + en + el paradero.", "bajarse + en + el paradero.", "bajarse + en + el paradero.") },
          { tipo: "ordena", pista: "e", k: ["El bus es más barato que el taxi.", "El bus es más barato que el taxi"], e: t("más… que.", "más… que.", "más… que.") },
          { tipo: "dialogo", l: [["Señora", "¿Cuánto se ___ el bus al centro?"], ["Señor", "Unos cuarenta minutos."]], o: [m("demora"), m("tarda de"), m("dura de")], k: 0, e: t("«¿Cuánto se demora?» = ¿cuánto tiempo?", "«¿Cuánto se demora?» = how long?", "«¿Cuánto se demora?» = quanto tempo?") },
          { tipo: "ordena", pista: "e", k: "¿Me avisa cuando lleguemos al museo?", x: ["llegamos", "avisas"], p: t("Le hablas de usted al conductor. Después de «cuando», algo que todavía no pasa: subjuntivo.", "Speak to the driver with «usted». After «cuando», something that hasn't happened yet: subjunctive.", "Fale de «usted» com o motorista. Depois de «cuando», algo que ainda não aconteceu: subjuntivo."), e: t("Con usted: «¿Me avisa…?».", "Polite: «¿Me avisa…?».", "Formal: «¿Me avisa…?».") },
          { tipo: "ordena", pista: "e", k: ["Me pasé del paradero.", "Me pasé del paradero"], e: t("No te bajaste a tiempo.", "You missed your stop.", "Você passou do ponto.") },
          { tipo: "dialogo", l: [["Turista", "¿Pasa por el parque?"], ["Conductor", "No, ___ el bus 12."]], o: [m("coja"), m("cojo"), m("cogí")], k: 0, e: t("A un desconocido: «coja» (usted).", "To a stranger: «coja» (usted).", "Para um desconhecido: «coja» (usted).") },
          { tipo: "ordena", pista: "e", k: "La bici es tan rápida como el bus.", x: ["más", "que"], p: t("Las dos van igual de rápido: comparación de igualdad.", "Both are equally fast: comparison of equality.", "Os dois são igualmente rápidos: comparação de igualdade."), e: t("tan… como: igual.", "tan… como: the same.", "tan… como: igual.") },
          { tipo: "ordena", p: t("Explicas por qué el bus va lento.", "You explain why the bus is slow.", "Você explica por que o ônibus vai devagar."), pista: "e", k: ["Hay mucho tráfico.", "Hay mucho tráfico"], e: t("tráfico, con tilde.", "tráfico, with an accent.", "tráfico = trânsito.") },
          { tipo: "ordena", pista: "e", k: ["El metro es mejor que el bus.", "El metro es mejor que el bus"], e: t("bueno → mejor.", "good → better.", "bom → melhor.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Compara con «más… que», «menos… que» o «tan… como».", "Compare with «más… que», «menos… que» or «tan… como».", "Compare com «más… que», «menos… que» ou «tan… como»."),
        items: [
          { p: "taxi 25 min · bus 40 min → El taxi es (rápido)…", k: ["El taxi es más rápido que el bus.", "El taxi es más rápido que el bus"], e: t("Menos minutos = más rápido.", "Fewer minutes = faster.", "Menos minutos = mais rápido.") , h: t("El taxi es más…", "El taxi es más…", "El taxi es más…") },
          { p: "bus $3.000 · taxi $18.000 → El bus es (caro)…", k: ["El bus es menos caro que el taxi.", "El bus es menos caro que el taxi", "El bus es menos caro que el taxi."], e: t("Cuesta menos → menos caro.", "Costs less → menos caro.", "Custa menos → menos caro.") , h: t("El bus es menos…", "El bus es menos…", "El bus es menos…") },
          { p: "bici 40 min · bus 40 min → La bici es (rápida)…", k: ["La bici es tan rápida como el bus.", "La bici es tan rápida como el bus"], e: t("Igual → tan… como.", "Same → tan… como.", "Igual → tan… como.") , h: t("La bici es tan…", "La bici es tan…", "La bici es tan…") },
          { p: "cable 13 min · bus 50 min → El bus es (lento)…", k: ["El bus es más lento que el cable.", "El bus es más lento que el cable"], e: t("Más minutos = más lento.", "More minutes = slower.", "Mais minutos = mais lento.") , h: t("El bus es más…", "El bus es más…", "El bus es más…") },
          { p: "metro: bueno · bus: no tan bueno → El metro es…", k: ["El metro es mejor que el bus.", "El metro es mejor que el bus"], e: t("bueno → mejor (no «más bueno»).", "bueno → mejor (not «más bueno»).", "bueno → mejor (não «más bueno»).") , h: t("El metro es mej…", "El metro es mej…", "El metro es mej…") },
          { p: "a las 7 a. m.: muy lleno · a las 10 a. m.: poco lleno → El bus de las 7…", k: ["El bus de las 7 está más lleno que el de las 10.", "El bus de las 7 está más lleno que el bus de las 10."], e: t("más lleno que.", "más lleno que.", "más lleno que.") , h: t("El bus de las 7 está más…", "El bus de las 7 está más…", "El bus de las 7 está más…") },
          { p: "moto: peligrosa · bici: menos → La bici es (peligrosa)…", k: ["La bici es menos peligrosa que la moto.", "La bici es menos peligrosa que la moto"], e: t("menos + adjetivo + que.", "menos + adjective + que.", "menos + adjetivo + que.") , h: t("La bici es menos…", "La bici es menos…", "La bici es menos…") },
          { p: "caminar: muy sano · ir en bus: no tanto → Caminar es (sano)…", k: ["Caminar es más sano que ir en bus.", "Caminar es más sano que ir en bus"], e: t("más + sano + que.", "más + sano + que.", "más + sano + que.") , h: t("Caminar es más…", "Caminar es más…", "Caminar es más…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo viene a tu casa. Explícale cómo llegar y compara dos opciones. Ojo: hoy hay paro de buses. Dale otra opción para llegar. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend is coming to your home. Tell him how to get there and compare two options. Watch out: today there is a bus strike. Give him another way to get there. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo vem à sua casa. Explique como chegar e compare duas opções. Atenção: hoje há greve de ônibus. Dê outra opção para chegar. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Para llegar a mi casa, coge el bus…", "Bájate en…", "El taxi es más… que el bus, pero…", "Te espero.", "Hoy no hay buses. Mejor coge…: es más… que…"],
      lista: [
        t("Qué bus coger: «coge» o «toma».", "Which bus to take: «coge» or «toma».", "Qual ônibus pegar: «coge» ou «toma»."),
        t("Dónde bajarse: «bájate en…».", "Where to get off: «bájate en…».", "Onde descer: «bájate en…»."),
        t("Una comparación: «más… que», «tan… como» o «mejor».", "A comparison: «más… que», «tan… como» or «mejor».", "Uma comparação: «más… que», «tan… como» ou «mejor»."),
        t("Otra opción, porque hoy no hay buses.", "Another option, because there are no buses today.", "Outra opção, porque hoje não há ônibus.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
