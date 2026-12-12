/* Práctica autónoma · C1 · Con todo respeto (adultos, apoyo en inglés)
   Debatir en una reunión de trabajo: conectores argumentativos y subjuntivo en valoraciones
   (es lógico que + subjuntivo / es evidente que + indicativo). */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["c1-con-todo-respeto"] = {
    tematica: "trabajo",
    objetivo: t("Discrepar con respeto en una reunión de trabajo con conectores argumentativos y valoraciones con subjuntivo", "Disagree respectfully in a work meeting with argumentative connectors and valuations with the subjunctive", "Discordar com respeito numa reunião de trabalho com conectores argumentativos e avaliações com subjuntivo"),
    repaso: [
      t("sin embargo · no obstante · en cambio", "contrast: however · nevertheless · on the other hand", "contraste: no entanto · contudo · por outro lado"),
      t("de hecho · es más · dado que · por tanto", "in fact · what’s more · given that · therefore", "de fato · aliás · dado que · portanto"),
      t("siempre y cuando + subjuntivo", "as long as + subjunctive", "desde que + subjuntivo"),
      t("Es lógico que nos preocupe.", "It makes sense that it worries us.", "É lógico que isso nos preocupe."),
      t("Es evidente que funciona.", "It is clear that it works.", "É evidente que funciona.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada conector con lo que hace.", "Match each connector with what it does.", "Ligue cada conector ao que ele faz."),
        pares: [
          ["sin embargo", t("opone dos ideas", "opposes two ideas", "opõe duas ideias")],
          ["en cambio", t("compara dos casos distintos", "compares two different cases", "compara dois casos diferentes")],
          ["de hecho", t("aporta una prueba", "brings proof", "traz uma prova")],
          ["es más", t("suma un argumento más fuerte", "adds a stronger argument", "soma um argumento mais forte")],
          ["dado que", t("da la causa", "gives the cause", "dá a causa")],
          ["siempre y cuando", t("pone una condición", "sets a condition", "impõe uma condição")],
          ["por tanto", t("presenta la consecuencia", "presents the consequence", "apresenta a consequência")],
          ["a fin de cuentas", t("cierra con la idea clave", "closes with the key idea", "fecha com a ideia-chave")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige el conector que va.", "Choose the connector that fits.", "Escolha o conector certo."),
        items: [
          { p: "Los pedidos subieron. ___, necesitamos otra persona.", g: g("Orders went up. Therefore, we need another person.", "Os pedidos aumentaram. Portanto, precisamos de outra pessoa."), o: ["Por tanto", "Sin embargo"], k: 0,
            e: t("B es el resultado lógico de A.", "B is the logical result of A.", "B é o resultado lógico de A."), h: t("¿B va en contra de A o sale de A?", "Does B go against A or follow from A?", "B vai contra A ou decorre de A?") },
          { p: "Ventas mejoró. ___, producción tuvo retrasos.", g: g("Sales improved. Production, on the other hand, had delays.", "Vendas melhorou. Produção, por outro lado, teve atrasos."), o: ["En cambio", "Es más"], k: 0,
            e: t("Dos áreas, dos resultados: se comparan.", "Two areas, two results: they are compared.", "Duas áreas, dois resultados: comparam-se."), h: t("¿Suma o compara?", "Does it add or compare?", "Soma ou compara?") },
          { p: "El equipo está cansado. ___, dos personas pidieron vacaciones.", g: g("The team is tired. In fact, two people asked for holidays.", "A equipe está cansada. De fato, duas pessoas pediram férias."), o: ["De hecho", "No obstante"], k: 0,
            e: t("Las vacaciones son la prueba del cansancio.", "The holidays prove the tiredness.", "As férias provam o cansaço."), h: t("B confirma A.", "B confirms A.", "B confirma A.") },
          { p: "___ tostamos a diario, necesitamos turnos.", g: g("Given that we roast every day, we need shifts.", "Dado que torramos todos os dias, precisamos de turnos."), o: ["Dado que", "Siempre y cuando"], k: 0,
            e: t("La primera parte es la causa, en indicativo.", "The first part is the cause, in the indicative.", "A primeira parte é a causa, no indicativo."), h: t("tostamos está en indicativo.", "tostamos is indicative.", "tostamos está no indicativo.") },
          { p: "Lo probamos, ___ los clientes no lo noten.", g: g("We’ll try it, as long as clients don’t notice.", "Vamos testar, desde que os clientes não percebam."), o: ["siempre y cuando", "dado que"], k: 0,
            e: t("Condición + subjuntivo (noten).", "Condition + subjunctive (noten).", "Condição + subjuntivo (noten)."), h: t("noten es subjuntivo.", "noten is subjunctive.", "noten é subjuntivo.") },
          { p: "La idea ahorra luz. ___, mejora el ambiente.", g: g("The idea saves electricity. What’s more, it improves the atmosphere.", "A ideia economiza luz. Além disso, melhora o ambiente."), o: ["Es más", "Sin embargo"], k: 0,
            e: t("Una segunda ventaja, más fuerte.", "A second, stronger advantage.", "Uma segunda vantagem, mais forte."), h: t("Las dos son ventajas.", "Both are advantages.", "As duas são vantagens.") },
          { p: "No hay presupuesto; ___, vale la pena estudiarlo.", g: g("There is no budget; nevertheless, it’s worth studying.", "Não há orçamento; no entanto, vale a pena estudar."), o: ["no obstante", "por tanto"], k: 0,
            e: t("Admites el problema y sigues defendiendo la idea.", "You admit the problem and keep defending the idea.", "Você admite o problema e continua defendendo a ideia."), h: t("¿Se oponen?", "Do they oppose each other?", "Elas se opõem?") },
          { p: "Hablamos dos horas. ___, decide la gerencia.", g: g("We talked for two hours. At the end of the day, management decides.", "Falamos duas horas. No fim das contas, a gerência decide."), o: ["A fin de cuentas", "En cambio"], k: 0,
            e: t("Cierra el debate con lo que importa.", "It closes the debate with what matters.", "Fecha o debate com o que importa."), h: t("Es la conclusión.", "It is the conclusion.", "É a conclusão.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo: ¿valora (subjuntivo) o afirma (indicativo)?", "Write the verb: does it value (subjunctive) or state (indicative)?", "Escreva o verbo: avalia (subjuntivo) ou afirma (indicativo)?"),
        items: [
          { p: "Es lógico que la empresa ___ (querer) ahorrar.", g: g("It makes sense that the company wants to save.", "É lógico que a empresa queira economizar."), k: ["quiera"],
            e: t("Valoración → subjuntivo.", "Valuation → subjunctive.", "Avaliação → subjuntivo."), h: t("querer → quier-.", "querer → quier-.", "querer → quier-.") },
          { p: "Es evidente que el equipo ___ (estar) cansado.", g: g("It is obvious that the team is tired.", "É evidente que a equipe está cansada."), k: ["está"],
            e: t("Certeza → indicativo.", "Certainty → indicative.", "Certeza → indicativo."), h: t("Afirma un hecho.", "It states a fact.", "Afirma um fato.") },
          { p: "No es cierto que la prueba ___ (ser) un fracaso.", g: g("It is not true that the test is a failure.", "Não é verdade que o teste seja um fracasso."), k: ["sea"],
            e: t("Certeza negada → subjuntivo.", "Denied certainty → subjunctive.", "Certeza negada → subjuntivo."), h: t("Mira el «no».", "Look at the «no».", "Olhe o «no».") },
          { p: "Es normal que los clientes ___ (preguntar).", g: g("It is normal that clients ask.", "É normal que os clientes perguntem."), k: ["pregunten"],
            e: t("Valoración → subjuntivo: pregunten.", "Valuation → subjunctive: pregunten.", "Avaliação → subjuntivo: pregunten."), h: t("-ar → -en.", "-ar → -en.", "-ar → -en.") },
          { p: "Está claro que diciembre ___ (ser) difícil.", g: g("It is clear that December is hard.", "Está claro que dezembro é difícil."), k: ["es"],
            e: t("Certeza → indicativo.", "Certainty → indicative.", "Certeza → indicativo."), h: t("Está claro = es evidente.", "Está claro = es evidente.", "Está claro = es evidente.") },
          { p: "Es una lástima que no ___ (haber) presupuesto.", g: g("It’s a pity there is no budget.", "É uma pena que não haja orçamento."), k: ["haya"],
            e: t("Valoración → subjuntivo: haya.", "Valuation → subjunctive: haya.", "Avaliação → subjuntivo: haya."), h: t("haber → hay-.", "haber → hay-.", "haber → hay-.") },
          { p: "Es justo que todos ___ (tener) la misma información.", g: g("It is fair that everyone has the same information.", "É justo que todos tenham a mesma informação."), k: ["tengan"],
            e: t("Juicio moral → subjuntivo.", "Moral judgement → subjunctive.", "Juízo moral → subjuntivo."), h: t("tener → teng-.", "tener → teng-.", "tener → teng-.") },
          { p: "Me parece bien que ustedes ___ (proponer) una prueba.", g: g("I think it’s good that you propose a test.", "Acho bom que vocês proponham um teste."), k: ["propongan"],
            e: t("Opinión sobre una acción → subjuntivo.", "Opinion about an action → subjunctive.", "Opinião sobre uma ação → subjuntivo."), h: t("proponer → propong-.", "proponer → propong-.", "proponer → propong-.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la intervención.", "Put the turn in order.", "Coloque a fala em ordem."),
        items: [
          { k: "Entiendo tu punto; sin embargo, veo un problema.", g: g("I understand your point; however, I see a problem.", "Entendo o seu ponto; no entanto, vejo um problema."), e: t("Primero reconoces, luego discrepas.", "First acknowledge, then disagree.", "Primeiro reconhece, depois discorda."), h: t("Empieza con Entiendo.", "Start with Entiendo.", "Comece com Entiendo.") },
          { k: "Es lógico que nos preocupe la producción.", g: g("It makes sense that production worries us.", "É lógico que a produção nos preocupe."), e: t("Valoración + que + subjuntivo.", "Valuation + que + subjunctive.", "Avaliação + que + subjuntivo."), h: t("Empieza con Es lógico.", "Start with Es lógico.", "Comece com Es lógico.") },
          { k: "Con todo respeto, no es cierto que las cifras sean claras.", g: g("With all due respect, it’s not true that the figures are clear.", "Com todo o respeito, não é verdade que os números sejam claros."), e: t("La fórmula cortés va primero.", "The polite formula goes first.", "A fórmula educada vem primeiro."), h: t("Empieza con Con todo respeto.", "Start with Con todo respeto.", "Comece com Con todo respeto.") },
          { k: "Lo probamos, siempre y cuando producción mantenga sus turnos.", g: g("We’ll try it, as long as production keeps its shifts.", "Vamos testar, desde que a produção mantenha os turnos."), e: t("Primero el acuerdo, luego la condición.", "First the deal, then the condition.", "Primeiro o acordo, depois a condição."), h: t("Empieza con Lo probamos.", "Start with Lo probamos.", "Comece com Lo probamos.") },
          { k: "Dado que tostamos a diario, necesitamos turnos.", g: g("Given that we roast every day, we need shifts.", "Dado que torramos todos os dias, precisamos de turnos."), e: t("La causa va primero, en indicativo.", "The cause goes first, in the indicative.", "A causa vem primeiro, no indicativo."), h: t("Empieza con Dado que.", "Start with Dado que.", "Comece com Dado que.") },
          { k: "A fin de cuentas, la decisión es de todos.", g: g("At the end of the day, the decision belongs to everyone.", "No fim das contas, a decisão é de todos."), e: t("El conector de cierre va delante.", "The closing connector goes first.", "O conector de fechamento vem na frente."), h: t("Empieza con A fin de cuentas.", "Start with A fin de cuentas.", "Comece com A fin de cuentas.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Niega la certeza y cambia el verbo.", "Deny the certainty and change the verb.", "Negue a certeza e mude o verbo."),
        items: [
          { p: "Es cierto que las cifras son claras.", k: ["No es cierto que las cifras sean claras."],
            e: t("son → sean.", "son → sean.", "son → sean."), h: t("No es cierto que…", "No es cierto que…", "No es cierto que…") },
          { p: "Es verdad que el piloto funciona.", k: ["No es verdad que el piloto funcione."],
            e: t("funciona → funcione.", "funciona → funcione.", "funciona → funcione."), h: t("No es verdad que…", "No es verdad que…", "No es verdad que…") },
          { p: "Creo que es una buena idea.", k: ["No creo que sea una buena idea."],
            e: t("es → sea.", "es → sea.", "es → sea."), h: t("No creo que…", "No creo que…", "No creo que…") },
          { p: "Es cierto que hay presupuesto.", k: ["No es cierto que haya presupuesto."],
            e: t("hay → haya.", "hay → haya.", "hay → haya."), h: t("No es cierto que…", "No es cierto que…", "No es cierto que…") },
          { p: "Está claro que la idea funciona.", k: ["No está claro que la idea funcione."],
            e: t("funciona → funcione.", "funciona → funcione.", "funciona → funcione."), h: t("No está claro que…", "No está claro que…", "No está claro que…") },
          { p: "Es evidente que tenemos tiempo.", k: ["No es evidente que tengamos tiempo."],
            e: t("tenemos → tengamos.", "tenemos → tengamos.", "tenemos → tengamos."), h: t("No es evidente que…", "No es evidente que…", "No es evidente que…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe un correo al equipo con lo que se decidió en una reunión (real o inventada) y tu opinión.", "Write an email to the team about what was decided in a meeting (real or invented) and your opinion.", "Escreva um e-mail para a equipe com o que foi decidido numa reunião (real ou inventada) e a sua opinião."),
      ruta: ["Hola a todos: les escribo para…", "Es lógico que…; sin embargo, …", "De hecho, …", "Por tanto, propongo que…"],
      lista: [
        t("Usa conectores con tres trabajos distintos.", "It uses connectors with three different jobs.", "Usa conectores com três funções diferentes."),
        t("Tiene dos valoraciones con subjuntivo.", "It has two valuations with the subjunctive.", "Tem duas avaliações com subjuntivo."),
        t("Tiene un hecho con certeza (es evidente que…).", "It has one fact stated with certainty (es evidente que…).", "Tem um fato com certeza (es evidente que…)."),
        t("Termina con una propuesta concreta.", "It ends with a concrete proposal.", "Termina com uma proposta concreta.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
