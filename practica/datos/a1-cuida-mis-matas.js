/* Práctica autónoma · A1 · Cuida mis matas (adultos · G10 imperativo con tú) · estilo libro (dic. 2026)
   Sopa de letras de las matas, clasifica (pide / cuenta), mezcla de foto / sí o no / chat / armar, transforma (tú riegas → riega) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { riega: U("1691290123815-cba16d4ed917"), ventana: U("1668117653442-dd03862e957f"), flores: U("1771502283474-173ec6dc9b0f") };
  var A = {
    riega: t("Una mano riega una planta con una regadera blanca", "A hand waters a plant with a white watering can", "Uma mão rega uma planta com um regador branco"),
    ventana: t("Una planta en una matera al lado de una ventana", "A plant in a pot next to a window", "Uma planta num vaso ao lado de uma janela"),
    flores: t("Matas con flores en una ventana con cortinas", "Flowering plants on a windowsill with curtains", "Plantas com flores numa janela com cortinas")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-cuida-mis-matas"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás dar instrucciones cortas a un amigo: riega, pon, abre, cierra.", "By the end, you'll be able to give a friend short instructions: riega, pon, abre, cierra.", "Ao terminar, você conseguirá dar instruções curtas a um amigo: riega, pon, abre, cierra."),
    repaso: [
      t("Riega la mata, por favor.", "Water the plant, please.", "Regue a planta, por favor."),
      t("Pon el cactus al sol.", "Put the cactus in the sun.", "Ponha o cacto no sol."),
      t("Abre la ventana por la mañana.", "Open the window in the morning.", "Abra a janela de manhã."),
      t("Corta las hojas secas.", "Cut the dry leaves.", "Corte as folhas secas."),
      t("pon, haz, ven, ve", "put, do/make, come, go", "ponha, faça, venha, vá")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras de las matas.", "Find the plant words.", "Encontre as palavras das plantas."),
        items: [
          { k: "mata", g: t("la planta", "plant", "planta") },
          { k: "matera", g: t("aquí vive la mata", "plant pot", "vaso") },
          { k: "tierra", g: t("la mata vive en ella", "soil", "terra") },
          { k: "hoja", g: t("la parte verde", "leaf", "folha") },
          { k: "sombra", g: t("un lugar sin sol", "shade", "sombra") },
          { k: "regar", g: t("dar agua", "to water", "regar") },
          { k: "cuidar", g: t("hacer todo por ella", "to look after", "cuidar") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿La frase pide algo o cuenta algo? Pon cada una en su grupo.", "Does the sentence ask for something or tell something? Put each one in its group.", "A frase pede algo ou conta algo? Coloque cada uma no seu grupo."),
        grupos: [t("Pide algo", "Asks for something", "Pede algo"), t("Cuenta algo", "Tells something", "Conta algo")],
        items: [
          { p: "Riega el tomate, por favor.", k: 0, e: t("Es una instrucción para ti.", "It is an instruction for you.", "É uma instrução para você.") },
          { p: "Marta riega el tomate.", k: 1, e: t("Habla de Marta.", "It talks about Marta.", "Fala da Marta.") },
          { p: "Mi vecino abre la ventana.", k: 1, e: t("Habla del vecino.", "It talks about the neighbour.", "Fala do vizinho.") },
          { p: "Abre la ventana, Julián.", k: 0, e: t("Es una instrucción para Julián.", "It is an instruction for Julián.", "É uma instrução para o Julián.") },
          { p: "Pon el cactus al sol.", k: 0, e: t("«Pon» es una instrucción.", "«Pon» is an instruction.", "«Pon» é uma instrução.") },
          { p: "Ana pone el cactus al sol.", k: 1, e: t("Habla de Ana.", "It talks about Ana.", "Fala da Ana.") },
          { p: "Ven a mi casa mañana.", k: 0, e: t("«Ven» es una instrucción.", "«Ven» is an instruction.", "«Ven» é uma instrução.") },
          { p: "Julián viene a mi casa.", k: 1, e: t("Habla de Julián.", "It talks about Julián.", "Fala do Julián.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.riega, alt: A.riega, p: "Esta persona riega una mata.", k: 0, e: t("Sí: usa una regadera blanca.", "Yes: with a white watering can.", "Sim: usa um regador branco.") },
          { tipo: "dialogo", l: [["Julián", "La tierra está seca. ¿Qué hago?"], ["Marta", "___ la mata."]], o: [m("Riego"), m("Regar"), m("Riega")], k: 2, e: t("La instrucción: riega.", "The instruction: riega.", "A instrução: riega.") },
          { tipo: "foto", p: "Mira las flores de la ventana.", f: [F.riega, F.flores, F.ventana], alt: [A.riega, A.flores, A.ventana], k: 1, e: t("Las matas con flores están en la ventana con cortinas.", "The flowering plants are on the windowsill with curtains.", "As plantas com flores estão na janela com cortinas.") },
          { tipo: "ordena", p: t("Instrucción para un amigo: abrir la ventana.", "Ask a friend to open the window.", "Peça a um amigo para abrir a janela."), k: ["Abre la ventana, por favor.", "Por favor, abre la ventana."], x: ["abres", "abrir"], e: t("Tú abres → abre.", "Tú abres → abre.", "Tú abres → abre.") },
          { tipo: "dialogo", l: [["Julián", "La mata no tiene sol. ¿Qué hago?"], ["Marta", "___ la matera en la ventana."]], o: [m("Pon"), m("Pongo"), m("Pone")], k: 0, e: t("Poner es diferente: pon.", "Poner is different: pon.", "Poner é diferente: pon.") },
          { tipo: "vf", f: F.ventana, alt: A.ventana, p: "Esta mata está en la calle.", k: 1, e: t("No: está en la casa, al lado de la ventana.", "No: it is indoors, next to the window.", "Não: está em casa, ao lado da janela.") },
          { tipo: "ordena", p: t("Instrucción para un amigo: cortar las hojas secas.", "Ask a friend to cut the dry leaves.", "Peça a um amigo para cortar as folhas secas."), k: "Corta las hojas secas.", x: ["cortas", "cortar"], e: t("Tú cortas → corta.", "Tú cortas → corta.", "Tú cortas → corta.") },
          { tipo: "dialogo", l: [["Marta", "Quiero un café."], ["Julián", "Listo. ___ a mi casa."]], o: [m("Viene"), m("Ven"), m("Venir")], k: 1, e: t("Venir es diferente: ven.", "Venir is different: ven.", "Venir é diferente: ven.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe la instrucción para un amigo (tú).", "Verb gym. Write the instruction for a friend (tú).", "Academia de verbos. Escreva a instrução para um amigo (tú)."),
        items: [
          { p: "(regar) ___ la mata, por favor.", k: ["Riega"], e: m("regar → riega") },
          { p: "(abrir) ___ la ventana.", k: ["Abre"], e: m("abrir → abre") },
          { p: "(poner) ___ el cactus al sol.", k: ["Pon"], e: m("poner → pon") },
          { p: "(hacer) ___ un café.", k: ["Haz"], e: m("hacer → haz") },
          { p: "(venir) ___ a mi casa.", k: ["Ven"], e: m("venir → ven") },
          { p: "(cerrar) ___ la puerta.", k: ["Cierra"], e: m("cerrar → cierra") },
          { p: "(esperar) ___ dos días.", k: ["Espera"], e: m("esperar → espera") },
          { p: "(cuidar) ___ mis matas.", k: ["Cuida"], e: m("cuidar → cuida") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cambia la frase por una instrucción. Quita «tú» y la «s». Recuerda: pon, haz, ven.", "Change the sentence into an instruction. Drop «tú» and the «s». Remember: pon, haz, ven.", "Troque a frase por uma instrução. Tire «tú» e o «s». Lembre: pon, haz, ven."),
        items: [
          { p: "Tú tocas la tierra.", k: ["Toca la tierra."], e: t("tocas → toca", "tocas → toca", "tocas → toca"), h: t("Toca…", "Toca…", "Toca…") },
          { p: "Tú usas poca agua.", k: ["Usa poca agua."], e: t("usas → usa", "usas → usa", "usas → usa"), h: t("Usa…", "Usa…", "Usa…") },
          { p: "Tú cortas las hojas secas.", k: V("Corta las hojas secas."), e: t("cortas → corta", "cortas → corta", "cortas → corta"), h: t("Corta…", "Corta…", "Corta…") },
          { p: "Tú cambias el agua.", k: ["Cambia el agua."], e: t("cambias → cambia", "cambias → cambia", "cambias → cambia"), h: t("Cambia…", "Cambia…", "Cambia…") },
          { p: "Tú pones la matera en la mesa.", k: ["Pon la matera en la mesa."], e: t("pones → pon", "pones → pon", "pones → pon"), h: t("Pon…", "Pon…", "Pon…") },
          { p: "Tú haces una lista.", k: ["Haz una lista."], e: t("haces → haz", "haces → haz", "haces → haz"), h: t("Haz…", "Haz…", "Haz…") },
          { p: "Tú vienes el sábado.", k: ["Ven el sábado."], e: t("vienes → ven", "vienes → ven", "vienes → ven"), h: t("Ven…", "Ven…", "Ven…") },
          { p: "Tú vas a la cocina.", k: ["Ve a la cocina."], e: t("vas → ve", "vas → ve", "vas → ve"), h: t("Ve…", "Ve…", "Ve…") }
        ]
      }
    ],
    reto: {
      consigna: t("Te vas una semana. Escribe una nota para un amigo que cuida tu casa: qué hacer y cuándo. Pero el miércoles va a llover mucho: di también qué hacer ese día. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are going away for a week. Write a note for a friend who looks after your home: what to do and when. But on Wednesday it is going to rain a lot: also say what to do that day. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você vai ficar fora uma semana. Escreva um bilhete para um amigo que cuida da sua casa: o que fazer e quando. Mas na quarta-feira vai chover muito: diga também o que fazer nesse dia. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola. Por favor, riega… todos los días.", "Abre… por la mañana y pon…", "El miércoles llueve: cierra…"],
      lista: [
        t("Dos instrucciones: riega, pon, abre…", "Two instructions: riega, pon, abre…", "Duas instruções: riega, pon, abre…"),
        t("Cuándo: todos los días, por la mañana…", "When: todos los días, por la mañana…", "Quando: todos los días, por la mañana…"),
        t("Qué hacer el miércoles con la lluvia.", "What to do on Wednesday in the rain.", "O que fazer na quarta-feira com a chuva.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
