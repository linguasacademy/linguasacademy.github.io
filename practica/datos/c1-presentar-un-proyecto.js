/* Práctica autónoma · C1 · Presentar un proyecto (adultos · S31 presentar una propuesta: marcadores para abrir, organizar y cerrar; responder preguntas; nominalización -ción / -miento) · estilo libro (dic. 2026)
   Sopa de letras de sustantivos, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (verbo → sustantivo) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { huerta: U("1759716705272-8d1697eccf7a"), pres: U("1758691736490-03d39c292d7a"), lechuga: U("1591857177580-dc82b9ac4e1e"), comunidad: U("1781785273371-a959f34bfab0") };

  (window.PRACTICA = window.PRACTICA || {})["c1-presentar-un-proyecto"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás presentar un proyecto: abrir, organizar y cerrar con marcadores, responder preguntas y condensar ideas con sustantivos (-ción, -miento).", "By the end, you'll be able to present a project: open, organise and close with markers, answer questions and condense ideas with nouns (-ción, -miento).", "Ao terminar, você conseguirá apresentar um projeto: abrir, organizar e fechar com marcadores, responder perguntas e condensar ideias com substantivos (-ción, -miento)."),
    repaso: [
      t("Les cuento que… · Hoy les presento… · A grandes rasgos…", "Let me tell you… · Today I'm presenting… · Broadly speaking…", "Quero contar que… · Hoje apresento… · Em linhas gerais…"),
      t("En primer lugar… · En cuanto a… · Por otra parte… · Por último…", "First… · As for… · In addition… · Finally…", "Em primeiro lugar… · Quanto a… · Além disso… · Por último…"),
      t("En pocas palabras… · Quedo atento a sus preguntas. · Buena pregunta. · No tengo el dato exacto, pero…", "In short… · I'm happy to take questions. · Good question. · I don't have the exact figure, but…", "Em poucas palavras… · Fico à disposição para perguntas. · Boa pergunta. · Não tenho o dado exato, mas…"),
      t("participar → la participación · crecer → el crecimiento · limpiar → la limpieza", "participar → la participación · crecer → el crecimiento · limpiar → la limpieza", "participar → la participación · crecer → el crecimiento · limpiar → la limpieza"),
      t("«Vamos a limpiar el lote» → «Proponemos la limpieza del lote».", "«Vamos a limpiar el lote» → «Proponemos la limpieza del lote» (more formal).", "«Vamos a limpiar el lote» → «Proponemos la limpieza del lote» (mais formal).")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        diagonal: true,
        consigna: t("Busca el sustantivo de cada verbo.", "Find the noun for each verb.", "Encontre o substantivo de cada verbo."),
        items: [
          { k: "crecimiento", g: m("crecer → el ___") },
          { k: "limpieza", g: m("limpiar → la ___") },
          { k: "gasto", g: m("gastar → el ___") },
          { k: "siembra", g: m("sembrar → la ___") },
          { k: "consumo", g: m("consumir → el ___") },
          { k: "aumento", g: m("aumentar → el ___") },
          { k: "mejora", g: m("mejorar → la ___") },
          { k: "cultivo", g: m("cultivar → el ___") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.huerta, alt: t("Una huerta con jardineras de madera y un kiosco", "A garden with wooden planters and a gazebo", "Uma horta com canteiros de madeira e um quiosque"), p: "Las jardineras de la huerta son de madera.", k: 0, e: t("Sí: cajones de madera para sembrar.", "Yes: wooden boxes for planting.", "Sim: caixas de madeira para plantar.") },
          { tipo: "dialogo", l: [["Valentina", "Buenas noches a todos y gracias por venir."], ["Valentina", "Les ___ que vengo a presentarles un proyecto."]], o: [m("cuento"), m("digo a ustedes"), m("presento de")], k: 0, e: t("Para abrir, cercano: «Les cuento que…».", "To open, friendly: «Les cuento que…».", "Para abrir, próximo: «Les cuento que…».") },
          { tipo: "elige", p: "Proponemos la ___ de ocho jardineras.", o: [m("construcción"), m("construir"), m("construimiento")], k: 0, e: t("construir → la construcción.", "construir → la construcción.", "construir → la construcción.") },
          { tipo: "foto", p: "La presentación tiene gráficas con los datos del proyecto.", f: [F.lechuga, F.pres, F.comunidad], alt: [t("Lechugas en una jardinera", "Lettuce in a planter", "Alface num canteiro"), t("Un hombre presenta gráficas", "A man presents charts", "Um homem apresenta gráficos"), t("Personas en una huerta comunitaria", "People in a community garden", "Pessoas numa horta comunitária")], k: 1, e: t("Las gráficas muestran los datos.", "The charts show the data.", "Os gráficos mostram os dados.") },
          { tipo: "ordena", p: t("Organizas la presentación.", "First, I'll explain the problem.", "Em primeiro lugar, explico o problema."), k: ["En primer lugar, les explico el problema.", "Les explico, en primer lugar, el problema."], x: ["primero", "explicar"], e: t("Marcador para ordenar: «En primer lugar».", "Ordering marker: «En primer lugar».", "Marcador para ordenar: «En primer lugar».") },
          { tipo: "dialogo", l: [["Vecino", "¿Y cuánto cuesta exactamente?"], ["Valentina", "Buena pregunta. No tengo el dato ___, pero es bajo."]], o: [m("exacto"), m("exactamente"), m("exacta")], k: 0, e: t("«No tengo el dato exacto, pero…» para responder con honestidad.", "«No tengo el dato exacto, pero…» = I don't have the exact figure, but…", "«No tengo el dato exacto, pero…» = não tenho o dado exato, mas…") },
          { tipo: "ordena", pista: "e", k: ["Vamos por partes.", "Vamos por partes"], e: t("Para ordenar una explicación.", "To take things one at a time.", "Para ir por partes.") },
          { tipo: "vf", f: F.lechuga, alt: t("Lechugas en una jardinera de madera", "Lettuce in a wooden planter", "Alface num canteiro de madeira"), p: "Según la lectura, en 2023 Bogotá tenía registradas menos de 1.000 huertas.", k: 1, e: t("No: tenía 13.064 huertas vigentes.", "No: it had 13,064 active gardens.", "Não: tinha 13.064 hortas ativas.") },
          { tipo: "ordena", p: t("Cierras la presentación.", "In short, an empty lot can be a meeting place.", "Em poucas palavras, um terreno vazio pode ser um ponto de encontro."), k: "En pocas palabras, un lote vacío puede ser un sitio de encuentro.", x: ["palabra", "pueden"], e: t("Para cerrar: «En pocas palabras…».", "To close: «En pocas palabras…».", "Para fechar: «En pocas palabras…».") },
          { tipo: "dialogo", l: [["Moderadora", "¿Alguna pregunta?"], ["Andrés", "Sí. ___ al agua, ¿de dónde sale?"]], o: [m("En cuanto"), m("En cuanto a"), m("Cuanto")], k: 0, e: t("«En cuanto a» + el = «En cuanto al agua».", "«En cuanto a» + el = «En cuanto al agua».", "«En cuanto a» + el = «En cuanto al agua».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["A grandes rasgos, queremos una huerta.", "A grandes rasgos, queremos una huerta", "A grandes rasgos queremos una huerta."], e: t("«A grandes rasgos» = en general.", "«A grandes rasgos» = broadly speaking.", "«A grandes rasgos» = em linhas gerais.") },
          { tipo: "ordena", pista: "e", k: "Proponemos la limpieza del lote.", x: ["limpiar", "limpio"], p: t("Después del artículo, un sustantivo derivado de «limpiar».", "After the article, a noun formed from «limpiar».", "Depois do artigo, um substantivo derivado de «limpiar»."), e: t("limpiar → la limpieza.", "limpiar → la limpieza.", "limpiar → la limpieza.") },
          { tipo: "dialogo", l: [["Vecina", "¿Y quién va a regar?"], ["Valentina", "Si me ___, vuelvo a eso al final."]], o: [m("permiten"), m("permitan"), m("permito")], k: 0, e: t("«Si me permiten…» para ordenar las preguntas.", "«Si me permiten…» = if you'll allow me…", "«Si me permiten…» = se me permitem…") },
          { tipo: "ordena", pista: "e", k: ["Quedo atenta a sus preguntas.", "Quedo atenta a sus preguntas"], e: t("Para cerrar e invitar a preguntar.", "To close and invite questions.", "Para fechar e convidar a perguntar.") },
          { tipo: "ordena", pista: "e", k: ["Por otra parte, el costo es bajo.", "Por otra parte, el costo es bajo", "Por otra parte el costo es bajo."], e: t("«Por otra parte» añade una idea.", "«Por otra parte» adds an idea.", "«Por otra parte» acrescenta uma ideia.") },
          { tipo: "ordena", pista: "e", k: "Necesitamos la participación de los vecinos.", x: ["participar", "participan"], p: t("Después del artículo, un sustantivo derivado de «participar».", "After the article, a noun formed from «participar».", "Depois do artigo, um substantivo derivado de «participar»."), e: t("participar → la participación.", "participar → la participación.", "participar → la participación.") },
          { tipo: "elige", p: "Bogotá se propuso el ___ de 15.000 huertas.", o: [m("fortalecimiento"), m("fortalecimento"), m("fortalecer")], k: 0, e: t("fortalecer → el fortalecimiento.", "fortalecer → el fortalecimiento.", "fortalecer → el fortalecimiento.") },
          { tipo: "ordena", pista: "e", k: ["El mantenimiento es semanal.", "El mantenimiento es semanal"], e: t("mantener → el mantenimiento.", "mantener → el mantenimiento.", "mantener → el mantenimiento.") },
          { tipo: "ordena", pista: "e", k: ["En cuanto al dinero, tenemos apoyo.", "Tenemos apoyo en cuanto al dinero."], x: ["cuanto", "plata"], p: t("Para introducir un tema, en registro formal.", "To introduce a topic, in a formal register.", "Para introduzir um tema, em registro formal."), e: t("«En cuanto a» + tema.", "«En cuanto a» + topic.", "«En cuanto a» + tema.") },
          { tipo: "ordena", pista: "e", k: ["En pocas palabras, vale la pena.", "En pocas palabras, vale la pena", "En pocas palabras vale la pena."], e: t("Para resumir al final.", "To sum up at the end.", "Para resumir no final.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo más formal: cambia el verbo por un sustantivo.", "Say it more formally: change the verb into a noun.", "Diga de forma mais formal: troque o verbo por um substantivo."),
        items: [
          { p: "Vamos a sembrar cebolla.", k: ["Proponemos la siembra de cebolla."], e: t("sembrar → la siembra", "sembrar → la siembra", "sembrar → la siembra"), h: t("Proponemos la…", "Proponemos la…", "Proponemos la…") },
          { p: "Vamos a construir una bodega.", k: ["Proponemos la construcción de una bodega.", "Proponemos la construcción de una bodega"], e: t("construir → la construcción", "construir → la construcción", "construir → la construcción"), h: t("Proponemos la…", "Proponemos la…", "Proponemos la…") },
          { p: "Queremos que los vecinos participen.", k: ["Buscamos la participación de los vecinos.", "Buscamos la participación de los vecinos"], e: t("participar → la participación", "participar → la participación", "participar → la participación"), h: t("Buscamos la…", "Buscamos la…", "Buscamos la…") },
          { p: "El proyecto creció mucho.", k: ["El crecimiento del proyecto fue grande.", "El crecimiento del proyecto fue enorme.", "El crecimiento del proyecto fue muy grande.", "El crecimiento del proyecto fue notable.", "El crecimiento del proyecto fue considerable.", "El crecimiento del proyecto fue rápido."], e: t("crecer → el crecimiento", "crecer → el crecimiento", "crecer → el crecimiento"), h: t("El crecimiento del proyecto fue…", "El crecimiento del proyecto fue…", "El crecimiento del proyecto fue…") },
          { p: "Hay que mantener la huerta.", k: ["El mantenimiento de la huerta es necesario.", "El mantenimiento de la huerta es obligatorio.", "El mantenimiento de la huerta es indispensable.", "El mantenimiento de la huerta es importante.", "El mantenimiento de la huerta es fundamental.", "El mantenimiento de la huerta es esencial."], e: t("mantener → el mantenimiento", "mantener → el mantenimiento", "mantener → el mantenimiento"), h: t("El mantenimiento de la huerta es…", "El mantenimiento de la huerta es…", "El mantenimiento de la huerta es…") },
          { p: "Queremos reducir la basura.", k: ["Nuestra meta es la reducción de la basura.", "Nuestra meta es la reducción de la basura"], e: t("reducir → la reducción", "reducir → la reducción", "reducir → la reducción"), h: t("Nuestra meta es la…", "Nuestra meta es la…", "Nuestra meta es la…") },
          { p: "Vamos a organizar turnos de riego.", k: ["Proponemos la organización de turnos de riego.", "Proponemos la organización de turnos de riego"], e: t("organizar → la organización", "organizar → la organización", "organizar → la organización"), h: t("Proponemos la…", "Proponemos la…", "Proponemos la…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe el resumen de un proyecto para una convocatoria del barrio o de tu empresa. Imprevisto: la convocatoria acaba de recortar el presupuesto a la mitad. Explica qué priorizas y qué dejas para después. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write a project summary for a neighbourhood or company funding call. Unexpected turn: the funding call has just cut the budget in half. Explain what you prioritise and what you leave for later. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva o resumo de um projeto para um edital do bairro ou da sua empresa. Imprevisto: o edital acaba de cortar o orçamento pela metade. Explique o que você prioriza e o que deixa para depois. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["A grandes rasgos, el proyecto…", "El problema es que…", "En primer lugar… / En cuanto a…", "Un dato con cifras", "En pocas palabras, proponemos…", "Con la mitad del presupuesto, en primer lugar…; en cuanto a…"],
      lista: [
        t("Dos marcadores para organizar.", "Two organising markers.", "Dois marcadores para organizar."),
        t("Tres sustantivos con -ción, -miento u otros (la limpieza, el gasto…).", "Three nouns in -ción, -miento or others (la limpieza, el gasto…).", "Três substantivos com -ción, -miento ou outros (la limpieza, el gasto…)."),
        t("Un dato con cifras.", "A figure.", "Um dado com números."),
        t("Lo que propones o pides al final.", "What you propose or ask for at the end.", "O que você propõe ou pede no final."),
        t("Qué priorizas con la mitad del presupuesto.", "What you prioritise with half the budget.", "O que você prioriza com metade do orçamento.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
