/* Práctica autónoma · C2 · Según la ponente (adultos, apoyo en inglés)
   Integrar fuentes y resumir una conferencia: verbos que informan con postura, modo tras duda e influencia,
   deixis en el estilo indirecto y nominalización. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["c2-segun-la-ponente"] = {
    tematica: "estudios",
    objetivo: t("Resumir lo que dijo un ponente con verbos que muestran su postura y con sustantivos que condensan las ideas", "Summarise what a speaker said with verbs that show their stance and nouns that condense the ideas", "Resumir o que um palestrante disse com verbos que mostram sua posição e substantivos que condensam as ideias"),
    repaso: [
      t("la ponencia · la ponente · la relatoría", "the talk · the speaker · the session report", "a palestra · a palestrante · o relatório da sessão"),
      t("advierte que · sostiene que · reconoce que · matiza que", "warns · maintains · admits · qualifies", "adverte · sustenta · reconhece · matiza"),
      t("pone en duda que / niega que + subjuntivo", "questions / denies + subjunctive", "põe em dúvida / nega + subjuntivo"),
      t("aquí → allí · hoy → ese día · nosotros → su equipo", "here → there · today → that day · we → her team", "aqui → ali · hoje → naquele dia · nós → a equipe dela"),
      t("cerrar → el cierre · abrir → la apertura · crecer → el crecimiento", "close → the closure · open → the opening · grow → the growth", "fechar → o fechamento · abrir → a abertura · crescer → o crescimento")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada verbo con su sustantivo.", "Match each verb with its noun.", "Ligue cada verbo ao seu substantivo."),
        pares: [
          ["cerrar", t("el cierre", "the closure", "o fechamento")],
          ["abrir", t("la apertura", "the opening", "a abertura")],
          ["crecer", t("el crecimiento", "the growth", "o crescimento")],
          ["subir", t("la subida", "the rise", "a subida")],
          ["proteger", t("la protección", "the protection", "a proteção")],
          ["invertir", t("la inversión", "the investment", "o investimento")],
          ["reducir", t("la reducción", "the reduction", "a redução")],
          ["faltar", t("la falta", "the lack", "a falta")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige el verbo que mejor cuenta la cita.", "Choose the verb that best reports the quote.", "Escolha o verbo que melhor relata a citação."),
        items: [
          { p: "«Ojo: si suben los arriendos, el barrio se vacía.» → La ponente ___ que el barrio podría vaciarse.", g: g("She warns that the neighbourhood could empty.", "Ela adverte que o bairro poderia se esvaziar."), o: ["advierte", "reconoce"], k: 0,
            e: t("«Ojo» anuncia un peligro: advertir.", "«Ojo» announces a danger: warn.", "«Ojo» anuncia um perigo: advertir."), h: t("¿Admite algo o avisa de un peligro?", "Does she admit something or warn of a danger?", "Ela admite algo ou avisa de um perigo?") },
          { p: "«Es verdad, el plan es caro.» → El ponente ___ que el plan es caro.", g: g("He admits that the plan is expensive.", "Ele reconhece que o plano é caro."), o: ["reconoce", "propone"], k: 0,
            e: t("Admite algo en contra de su postura.", "He admits something against his position.", "Admite algo contra a sua posição."), h: t("«Es verdad» = admitir.", "«Es verdad» = admit.", "«Es verdad» = admitir.") },
          { p: "«Insisto: sin datos no hay debate.» → La ponente ___ en que sin datos no hay debate.", g: g("She insists that without data there is no debate.", "Ela insiste que sem dados não há debate."), o: ["insiste", "niega"], k: 0,
            e: t("Repite una idea clave: insistir en que.", "She repeats a key idea: insistir en que.", "Repete uma ideia-chave: insistir en que."), h: t("Fíjate en el «en».", "Notice the «en».", "Repare no «en».") },
          { p: "«No creo que baste con pintar ciclorrutas.» → El columnista ___ que baste con pintar ciclorrutas.", g: g("The columnist questions whether painting bike lanes is enough.", "O colunista põe em dúvida que basta pintar ciclovias."), o: ["pone en duda", "afirma"], k: 0,
            e: t("Duda + subjuntivo (baste).", "Doubt + subjunctive (baste).", "Dúvida + subjuntivo (baste)."), h: t("baste es subjuntivo.", "baste is subjunctive.", "baste é subjuntivo.") },
          { p: "«Les pido que lean el informe.» → La ponente ___ que leamos el informe.", g: g("She asks us to read the report.", "Ela pede que leiamos o relatório."), o: ["pide", "explica"], k: 0,
            e: t("Influencia + subjuntivo (leamos).", "Influence + subjunctive (leamos).", "Influência + subjuntivo (leamos)."), h: t("Es una petición.", "It is a request.", "É um pedido.") },
          { p: "«Bueno, no todos los barrios necesitan lo mismo.» → La ponente ___ que no todos los barrios necesitan lo mismo.", g: g("She qualifies that not all neighbourhoods need the same.", "Ela matiza que nem todos os bairros precisam do mesmo."), o: ["matiza", "advierte"], k: 0,
            e: t("Limita lo dicho antes: matizar.", "She limits what was said before: qualify.", "Limita o que foi dito: matizar."), h: t("No es un peligro, es un límite.", "It is not a danger, it is a limit.", "Não é um perigo, é um limite.") },
          { p: "«El 40 % de los viajes se hace a pie.» → El ponente ___ que el 40 % de los viajes se hace a pie.", g: g("He points out that 40 % of trips are on foot.", "Ele aponta que 40 % das viagens são a pé."), o: ["señala", "pone en duda"], k: 0,
            e: t("Un dato sin postura: señalar.", "A figure with no stance: point out.", "Um dado sem posição: apontar."), h: t("Es una cifra.", "It is a figure.", "É um número.") },
          { p: "«Es falso que los comercios pierdan clientes.» → La ponente ___ que los comercios pierdan clientes.", g: g("She denies that shops lose customers.", "Ela nega que os comércios percam clientes."), o: ["niega", "reconoce"], k: 0,
            e: t("Rechaza una afirmación: negar + subjuntivo.", "She rejects a claim: deny + subjunctive.", "Rejeita uma afirmação: negar + subjuntivo."), h: t("«Es falso» = negar.", "«Es falso» = deny.", "«Es falso» = negar.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en el modo que pide el verbo que informa.", "Write the verb in the mood the reporting verb asks for.", "Escreva o verbo no modo que o verbo de relato pede."),
        items: [
          { p: "La ponente pone en duda que la ciudad ___ (estar) preparada.", g: g("She doubts the city is ready.", "Ela duvida que a cidade esteja preparada."), k: ["esté"],
            e: t("Duda → subjuntivo.", "Doubt → subjunctive.", "Dúvida → subjuntivo."), h: t("estar → est- + é.", "estar → est- + é.", "estar → est- + é.") },
          { p: "El columnista advierte que el empleo ___ (estar) lejos.", g: g("The columnist warns that jobs are far away.", "O colunista adverte que o emprego está longe."), k: ["está"],
            e: t("Advertir que informa un hecho → indicativo.", "Advertir que reports a fact → indicative.", "Advertir que relata um fato → indicativo."), h: t("Es un hecho, no una duda.", "It is a fact, not a doubt.", "É um fato, não uma dúvida.") },
          { p: "Propone que cada barrio ___ (tener) un mercado.", g: g("She proposes that each neighbourhood have a market.", "Ela propõe que cada bairro tenha um mercado."), k: ["tenga"],
            e: t("Influencia → subjuntivo.", "Influence → subjunctive.", "Influência → subjuntivo."), h: t("tener → teng-.", "tener → teng-.", "tener → teng-.") },
          { p: "Niega que los vecinos ___ (perder) clientes.", g: g("She denies that the neighbours lose customers.", "Ela nega que os vizinhos percam clientes."), k: ["pierdan"],
            e: t("Negación → subjuntivo.", "Denial → subjunctive.", "Negação → subjuntivo."), h: t("perder → pierd- + an.", "perder → pierd- + an.", "perder → pierd- + an.") },
          { p: "Reconoce que el plan no ___ (ser) barato.", g: g("She admits the plan is not cheap.", "Ela reconhece que o plano não é barato."), k: ["es"],
            e: t("Reconocer un hecho → indicativo.", "Admitting a fact → indicative.", "Reconhecer um fato → indicativo."), h: t("Admite algo cierto.", "She admits something true.", "Admite algo verdadeiro.") },
          { p: "Pide que no ___ (confundir: nosotros) participación con encuestas.", g: g("She asks us not to confuse participation with surveys.", "Ela pede que não confundamos participação com enquetes."), k: ["confundamos"],
            e: t("Petición → subjuntivo, primera persona plural.", "Request → subjunctive, first person plural.", "Pedido → subjuntivo, primeira pessoa do plural."), h: t("-ir → -amos.", "-ir → -amos.", "-ir → -amos.") },
          { p: "Contó que su equipo ___ (cerrar) una calle un año antes.", g: g("She said her team had closed a street a year earlier.", "Ela contou que sua equipe tinha fechado uma rua um ano antes."), k: ["había cerrado", "cerró"],
            e: t("Pasado anterior a la conferencia: había cerrado.", "Past before the talk: había cerrado.", "Passado anterior à palestra: había cerrado."), h: t("haber + participio.", "haber + participle.", "haber + particípio.") },
          { p: "No cree que ___ (bastar) con rediseñar calles.", g: g("He doesn’t think redesigning streets is enough.", "Ele não acha que baste redesenhar ruas."), k: ["baste"],
            e: t("No creer → subjuntivo.", "Not believing → subjunctive.", "Não acreditar → subjuntivo."), h: t("bastar → bast- + e.", "bastar → bast- + e.", "bastar → bast- + e.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase del resumen.", "Put the summary sentence in order.", "Coloque a frase do resumo em ordem."),
        items: [
          { k: "La ponente advierte que los barrios podrían vaciarse.", g: g("The speaker warns that the neighbourhoods could empty.", "A palestrante adverte que os bairros poderiam se esvaziar."), e: t("Quién + verbo + que + lo dicho.", "Who + verb + que + what was said.", "Quem + verbo + que + o dito."), h: t("Empieza con La ponente.", "Start with La ponente.", "Comece com La ponente.") },
          { k: "Según Morales, el obstáculo es la costumbre.", g: g("According to Morales, the obstacle is habit.", "Segundo Morales, o obstáculo é o costume."), e: t("«Según» atribuye sin verbo.", "«Según» attributes without a verb.", "«Según» atribui sem verbo."), h: t("Empieza con Según.", "Start with Según.", "Comece com Según.") },
          { k: "Vélez pone en duda que baste con rediseñar calles.", g: g("Vélez questions whether redesigning streets is enough.", "Vélez põe em dúvida que baste redesenhar ruas."), e: t("Duda + que + subjuntivo.", "Doubt + que + subjunctive.", "Dúvida + que + subjuntivo."), h: t("Empieza con Vélez.", "Start with Vélez.", "Comece com Vélez.") },
          { k: "La ponente defiende la apertura de las escuelas.", g: g("The speaker defends opening the schools.", "A palestrante defende a abertura das escolas."), e: t("Verbo + sustantivo en vez de oración.", "Verb + noun instead of a clause.", "Verbo + substantivo em vez de oração."), h: t("Empieza con La ponente.", "Start with La ponente.", "Comece com La ponente.") },
          { k: "Ambos coinciden en que hay que escuchar a los barrios.", g: g("Both agree that we must listen to the neighbourhoods.", "Ambos concordam que é preciso ouvir os bairros."), e: t("Coincidir en que + indicativo.", "Coincidir en que + indicative.", "Coincidir en que + indicativo."), h: t("Empieza con Ambos.", "Start with Ambos.", "Comece com Ambos.") },
          { k: "Morales reconoce el alto costo del plan.", g: g("Morales admits the high cost of the plan.", "Morales reconhece o alto custo do plano."), e: t("El sustantivo condensa «el plan cuesta mucho».", "The noun condenses «el plan cuesta mucho».", "O substantivo condensa «el plan cuesta mucho»."), h: t("Empieza con Morales.", "Start with Morales.", "Comece com Morales.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cuenta lo que dijo: cambia las palabras de su momento.", "Report what she said: change the words of her moment.", "Relate o que ela disse: mude as palavras do momento dela."),
        items: [
          { p: "«Aquí en Cali lo probamos.» → Dijo que…", k: ["Dijo que allí en Cali lo habían probado.", "Dijo que en Cali lo habían probado.", "Dijo que allí en Cali lo probaron.", "Dijo que en Cali lo probaron."],
            e: t("aquí → allí; probamos → habían probado.", "aquí → allí; probamos → habían probado.", "aquí → allí; probamos → habían probado."), h: t("Dijo que allí…", "Dijo que allí…", "Dijo que allí…") },
          { p: "«Hoy presentamos el informe.» → Dijo que…", k: ["Dijo que ese día presentaban el informe.", "Dijo que ese día presentaron el informe."],
            e: t("hoy → ese día.", "hoy → ese día.", "hoy → ese día."), h: t("Dijo que ese día…", "Dijo que ese día…", "Dijo que ese día…") },
          { p: "«Mañana abriremos el mercado.» → Anunció que…", k: ["Anunció que al día siguiente abrirían el mercado."],
            e: t("mañana → al día siguiente; abriremos → abrirían.", "mañana → al día siguiente; abriremos → abrirían.", "mañana → al día siguiente; abriremos → abrirían."), h: t("Anunció que al día siguiente…", "Anunció que al día siguiente…", "Anunció que al día siguiente…") },
          { p: "«Este año cerramos tres calles.» → Contó que…", k: ["Contó que ese año habían cerrado tres calles.", "Contó que ese año cerraron tres calles."],
            e: t("este año → ese año.", "este año → ese año.", "este año → ese año."), h: t("Contó que ese año…", "Contó que ese año…", "Contó que ese año…") },
          { p: "«Les pido paciencia.» → Pidió al público que…", k: ["Pidió al público que tuviera paciencia.", "Pidió al público que tuviese paciencia.", "Pidió al público que tuvieran paciencia."],
            e: t("Petición en pasado → imperfecto de subjuntivo.", "Past request → imperfect subjunctive.", "Pedido no passado → imperfeito do subjuntivo."), h: t("tener → tuviera.", "tener → tuviera.", "tener → tuviera.") },
          { p: "«No creo que estemos preparados.» → Dijo que no creía que…", k: ["Dijo que no creía que estuvieran preparados.", "Dijo que no creía que estuviesen preparados."],
            e: t("estemos → estuvieran: pasado y otra persona.", "estemos → estuvieran: past and another person.", "estemos → estuvieran: passado e outra pessoa."), h: t("estar → estuvieran.", "estar → estuvieran.", "estar → estuvieran.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escucha una charla o un pódcast en español y escribe un resumen para un boletín.", "Listen to a talk or a podcast in Spanish and write a summary for a newsletter.", "Ouça uma palestra ou um podcast em espanhol e escreva um resumo para um boletim."),
      ruta: ["En su charla sobre…, … sostiene que…", "Reconoce que…; sin embargo, advierte que…", "Pone en duda que…", "En resumen, propone…"],
      lista: [
        t("Nombra la fuente y el tema en la primera frase.", "It names the source and the topic in the first sentence.", "Nomeia a fonte e o tema na primeira frase."),
        t("Usa tres verbos distintos para citar.", "It uses three different reporting verbs.", "Usa três verbos diferentes para citar."),
        t("Tiene un verbo de duda o influencia con subjuntivo.", "It has a verb of doubt or influence with the subjunctive.", "Tem um verbo de dúvida ou influência com subjuntivo."),
        t("Condensa dos ideas en sustantivos (el cierre, la apertura…).", "It condenses two ideas into nouns (el cierre, la apertura…).", "Condensa duas ideias em substantivos (el cierre, la apertura…).")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
