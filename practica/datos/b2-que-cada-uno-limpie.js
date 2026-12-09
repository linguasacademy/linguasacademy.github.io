/* Práctica autónoma · B2 · Que cada uno limpie (adultos, apoyo en inglés)
   Convivir en un apartamento compartido: pedir, quejarse y proponer con que + subjuntivo
   (te pido que, me molesta que, es necesario que, propongo que, ojalá), frente al indicativo
   de los hechos (sé que, creo que) y al infinitivo con el mismo sujeto; no digo que…, siempre que… */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["b2-que-cada-uno-limpie"] = {
    tematica: "casa",
    objetivo: t("Pedir, quejarte y proponer normas de convivencia con que + subjuntivo", "Ask, complain and propose house rules with que + subjunctive", "Pedir, reclamar e propor regras de convivência com que + subjuntivo"),
    repaso: [
      t("la caneca · el reciclaje · sacar la basura", "the bin · recycling · to take out the rubbish", "a lixeira · a reciclagem · levar o lixo para fora"),
      t("un turno de aseo · barrer · trapear", "a cleaning rota · to sweep · to mop", "uma escala de limpeza · varrer · passar pano"),
      t("el arriendo · las cuentas · la cuenta de la luz", "the rent · the bills · the electricity bill", "o aluguel · as contas · a conta de luz"),
      t("Te pido que saques la basura. · Me molesta que…", "I’m asking you to take out the rubbish. · It bothers me that…", "Te peço que leve o lixo. · Me incomoda que…"),
      t("Está bien, siempre que hagas tu parte.", "Fine, as long as you do your part.", "Tudo bem, desde que você faça a sua parte.")
    ],
    ejercicios: [
      {
        tipo: "elige",
        consigna: t("¿Hecho o petición? Toca la forma que va.", "Fact or request? Tap the form that fits.", "Fato ou pedido? Toque a forma certa."),
        items: [
          { p: "Les pido que ___ la puerta con llave.", g: g("I’m asking you to lock the door.", "Peço que vocês tranquem a porta."), o: ["cierren", "cierran"], k: 0,
            e: t("Les pido que + subjuntivo: cierren.", "Les pido que asks for something: subjunctive, cierren.", "Les pido que pede algo: subjuntivo, cierren."), h: t("Es una petición.", "It’s a request.", "É um pedido.") },
          { p: "Sé que tú ___ mucho.", g: g("I know you work a lot.", "Sei que você trabalha muito."), o: ["trabajes", "trabajas"], k: 1,
            e: t("Sé que presenta un hecho: indicativo.", "Sé que presents a fact: indicative.", "Sé que apresenta um fato: indicativo."), h: t("Es un hecho.", "It’s a fact.", "É um fato.") },
          { p: "Me molesta que nadie ___ papel higiénico.", g: g("It bothers me that nobody buys toilet paper.", "Me incomoda que ninguém compre papel higiênico."), o: ["compre", "compra"], k: 0,
            e: t("Me molesta que + subjuntivo, aunque sea verdad.", "Me molesta que + subjunctive, even if it’s true.", "Me molesta que + subjuntivo, mesmo sendo verdade."), h: t("Un sentimiento.", "A feeling.", "Um sentimento.") },
          { p: "Quiero ___ el baño hoy.", g: g("I want to clean the bathroom today.", "Quero limpar o banheiro hoje."), o: ["que limpie", "limpiar"], k: 1,
            e: t("La misma persona: infinitivo.", "Same person: infinitive.", "Mesma pessoa: infinitivo."), h: t("¿Quién quiere? ¿Quién limpia?", "Who wants? Who cleans?", "Quem quer? Quem limpa?") },
          { p: "Ojalá Mateo ___ a tiempo.", g: g("I hope Mateo arrives on time.", "Tomara que o Mateo chegue na hora."), o: ["llegue", "llega"], k: 0,
            e: t("Ojalá siempre va con subjuntivo.", "Ojalá always takes the subjunctive.", "Ojalá sempre leva subjuntivo."), h: t("llego → llegue", "llego → llegue", "llego → llegue") },
          { p: "Creo que Andrés ___ razón.", g: g("I think Andrés is right.", "Acho que o Andrés tem razão."), o: ["tenga", "tiene"], k: 1,
            e: t("Creo que + indicativo; no creo que + subjuntivo.", "Creo que + indicative; no creo que + subjunctive.", "Creo que + indicativo; no creo que + subjuntivo."), h: t("Es tu opinión afirmada.", "It’s your stated opinion.", "É sua opinião afirmada.") },
          { p: "Está bien, siempre que ___ tu parte.", g: g("Fine, as long as you do your part.", "Tudo bem, desde que você faça a sua parte."), o: ["hagas", "haces"], k: 0,
            e: t("Siempre que como condición: subjuntivo.", "Siempre que as a condition: subjunctive.", "Siempre que como condição: subjuntivo."), h: t("Es una condición.", "It’s a condition.", "É uma condição.") },
          { p: "No digo que los turnos ___ perfectos.", g: g("I’m not saying the rotas are perfect.", "Não digo que as escalas sejam perfeitas."), o: ["son", "sean"], k: 1,
            e: t("No digo que + subjuntivo.", "No digo que + subjunctive.", "No digo que + subjuntivo."), h: t("Decir negado.", "Negated «decir».", "«Decir» negado.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en subjuntivo.", "Write the verb in the subjunctive.", "Escreva o verbo no subjuntivo."),
        items: [
          { p: "Te pido que ___ (sacar) la basura.", g: g("I’m asking you to take out the rubbish.", "Te peço que leve o lixo."), k: ["saques"],
            e: t("saco → saque → saques (c → qu).", "saco → saque → saques (c → qu).", "saco → saque → saques (c → qu)."), h: t("Ojo: qu.", "Watch out: qu.", "Atenção: qu.") },
          { p: "Me molesta que ___ (poner, ustedes) música a las dos.", g: g("It bothers me that you play music at two.", "Me incomoda que vocês ponham música às duas."), k: ["pongan"],
            e: t("pongo → ponga → pongan.", "pongo → ponga → pongan.", "pongo → ponga → pongan."), h: t("Lleva g.", "It has a g.", "Tem g.") },
          { p: "Propongo que ___ (hacer, nosotros) un turno de aseo.", g: g("I suggest we make a cleaning rota.", "Proponho que façamos uma escala de limpeza."), k: ["hagamos"],
            e: t("hago → hagamos.", "hago → hagamos.", "hago → hagamos."), h: t("Empieza con hag.", "It starts with hag.", "Começa com hag.") },
          { p: "Es necesario que ___ (ser, nosotros) puntuales con el arriendo.", g: g("We need to pay the rent on time.", "É preciso que sejamos pontuais com o aluguel."), k: ["seamos"],
            e: t("ser → sea → seamos.", "ser → sea → seamos.", "ser → sea → seamos."), h: t("Empieza con se.", "It starts with se.", "Começa com se.") },
          { p: "No quiero que nadie ___ (tocar) mi comida.", g: g("I don’t want anybody to touch my food.", "Não quero que ninguém toque na minha comida."), k: ["toque"],
            e: t("toco → toque (c → qu).", "toco → toque (c → qu).", "toco → toque (c → qu)."), h: t("Ojo: qu.", "Watch out: qu.", "Atenção: qu.") },
          { p: "Ojalá ___ (venir, ellos) menos visitas.", g: g("I hope fewer guests come.", "Tomara que venham menos visitas."), k: ["vengan"],
            e: t("vengo → venga → vengan.", "vengo → venga → vengan.", "vengo → venga → vengan."), h: t("Lleva g.", "It has a g.", "Tem g.") },
          { p: "Es importante que ___ (apagar, tú) las luces.", g: g("It’s important that you turn off the lights.", "É importante que você apague as luzes."), k: ["apagues"],
            e: t("apago → apague (g → gu).", "apago → apague (g → gu).", "apago → apague (g → gu)."), h: t("Ojo: gu.", "Watch out: gu.", "Atenção: gu.") },
          { p: "Prefiero que ___ (ir, nosotros) juntos al supermercado.", g: g("I’d rather we go to the supermarket together.", "Prefiro que vamos juntos ao supermercado."), k: ["vayamos"],
            e: t("ir → vaya → vayamos.", "ir → vaya → vayamos.", "ir → vaya → vayamos."), h: t("Empieza con vay.", "It starts with vay.", "Começa com vay.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Convierte el hecho en una petición con el comienzo que se da.", "Turn the fact into a request with the given start.", "Transforme o fato num pedido com o início dado."),
        items: [
          { p: "Lavas los platos. → Te pido que…", k: ["Te pido que laves los platos."], e: t("lavo → laves.", "lavo → laves.", "lavo → laves."), h: t("…que laves…", "…que laves…", "…que laves…") },
          { p: "Barremos la cocina. → Es necesario que…", k: ["Es necesario que barramos la cocina."], e: t("barro → barramos.", "barro → barramos.", "barro → barramos."), h: t("…que barramos…", "…que barramos…", "…que barramos…") },
          { p: "Dejan la toalla en el piso. → Me molesta que…", k: ["Me molesta que dejen la toalla en el piso."], e: t("dejo → dejen.", "dejo → dejen.", "dejo → dejen."), h: t("…que dejen…", "…que dejen…", "…que dejen…") },
          { p: "Tienes visitas entre semana. → No me gusta que…", k: ["No me gusta que tengas visitas entre semana."], e: t("tengo → tengas.", "tengo → tengas.", "tengo → tengas."), h: t("…que tengas…", "…que tengas…", "…que tengas…") },
          { p: "Hablamos en la reunión. → Propongo que…", k: ["Propongo que hablemos en la reunión."], e: t("hablo → hablemos.", "hablo → hablemos.", "hablo → hablemos."), h: t("…que hablemos…", "…que hablemos…", "…que hablemos…") },
          { p: "Alguien riega las matas. → Ojalá…", k: ["Ojalá alguien riegue las matas.", "Ojalá que alguien riegue las matas."], e: t("riego → riegue (g → gu).", "riego → riegue (g → gu).", "riego → riegue (g → gu)."), h: t("…riegue…", "…riegue…", "…riegue…") },
          { p: "Pagas el internet a tiempo. → Es importante que…", k: ["Es importante que pagues el internet a tiempo."], e: t("pago → pagues (g → gu).", "pago → pagues (g → gu).", "pago → pagues (g → gu)."), h: t("…que pagues…", "…que pagues…", "…que pagues…") },
          { p: "Cierran la tapa de la caneca. → Les pido que…", k: ["Les pido que cierren la tapa de la caneca."], e: t("cierro → cierren.", "cierro → cierren.", "cierro → cierren."), h: t("…que cierren…", "…que cierren…", "…que cierren…") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase de la reunión.", "Put the sentence from the meeting in order.", "Coloque a frase da reunião em ordem."),
        items: [
          { k: "Propongo que hagamos un turno de aseo.", g: g("I suggest we make a cleaning rota.", "Proponho que façamos uma escala de limpeza."), e: t("Propongo que + subjuntivo.", "Propongo que + subjunctive.", "Propongo que + subjuntivo."), h: t("Empieza con Propongo.", "Start with Propongo.", "Comece com Propongo.") },
          { k: "No digo que sea fácil, sino que es justo.", g: g("I’m not saying it’s easy, but that it’s fair.", "Não digo que seja fácil, e sim que é justo."), e: t("No digo que + subj., sino que + indicativo.", "No digo que + subj., sino que + indicative.", "No digo que + subj., sino que + indicativo."), h: t("Empieza con No.", "Start with No.", "Comece com No.") },
          { k: "Está bien, siempre que limpies otro día.", g: g("Fine, as long as you clean another day.", "Tudo bem, desde que você limpe outro dia."), e: t("Siempre que + subjuntivo.", "Siempre que + subjunctive.", "Siempre que + subjuntivo."), h: t("Empieza con Está.", "Start with Está.", "Comece com Está.") },
          { k: "Me molesta que nadie saque la basura.", g: g("It bothers me that nobody takes out the rubbish.", "Me incomoda que ninguém leve o lixo."), e: t("Me molesta que + subjuntivo.", "Me molesta que + subjunctive.", "Me molesta que + subjuntivo."), h: t("Empieza con Me.", "Start with Me.", "Comece com Me.") },
          { k: "Entiendo tu punto, pero la cocina está sucia.", g: g("I see your point, but the kitchen is dirty.", "Entendo seu ponto, mas a cozinha está suja."), e: t("Una concesión y luego tu argumento.", "A concession, then your argument.", "Uma concessão e depois seu argumento."), h: t("Empieza con Entiendo.", "Start with Entiendo.", "Comece com Entiendo.") },
          { k: "Ojalá todos cumplamos las normas.", g: g("I hope we all follow the rules.", "Tomara que todos cumpramos as regras."), e: t("Ojalá + subjuntivo.", "Ojalá + subjunctive.", "Ojalá + subjuntivo."), h: t("Empieza con Ojalá.", "Start with Ojalá.", "Comece com Ojalá.") },
          { k: "Es necesario que bajemos el volumen.", g: g("We need to turn the volume down.", "É preciso que abaixemos o volume."), e: t("Es necesario que + subjuntivo.", "Es necesario que + subjunctive.", "Es necesario que + subjuntivo."), h: t("Empieza con Es.", "Start with Es.", "Comece com Es.") },
          { k: "¿Te puedo pedir que bajes la música?", g: g("Can I ask you to turn the music down?", "Posso te pedir para abaixar a música?"), e: t("Una petición amable con subjuntivo.", "A polite request with the subjunctive.", "Um pedido educado com subjuntivo."), h: t("Es una pregunta.", "It’s a question.", "É uma pergunta.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe las normas de tu casa (o de una casa compartida) para pegarlas en la nevera.", "Write the rules of your home (or a shared flat) to put on the fridge.", "Escreva as regras da sua casa (ou de uma casa compartilhada) para colar na geladeira."),
      ruta: ["Hola a todos: después de la reunión…", "Propongo que…", "Les pido que…", "Entiendo que…, pero…", "Está bien…, siempre que…"],
      lista: [
        t("Tiene 3 normas con que + subjuntivo.", "It has 3 rules with que + subjunctive.", "Tem 3 regras com que + subjuntivo."),
        t("Tiene una concesión (entiendo que, no digo que…).", "It has a concession (entiendo que, no digo que…).", "Tem uma concessão (entiendo que, no digo que…)."),
        t("Tiene una condición con siempre que.", "It has a condition with siempre que.", "Tem uma condição com siempre que."),
        t("Termina con un deseo (ojalá…).", "It ends with a wish (ojalá…).", "Termina com um desejo (ojalá…).")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
