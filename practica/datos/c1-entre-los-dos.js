/* Práctica autónoma · C1 · Entre los dos (adultos, interacción oral)
   S32 Mediar entre personas: parafrasear, nombrar la necesidad, atenuar y proponer sin imponer. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["c1-entre-los-dos"] = {
    tematica: "trabajo",
    objetivo: t("Mediar entre dos personas sin tomar partido", "Mediate between two people without taking sides", "Mediar entre duas pessoas sem tomar partido"),
    repaso: [
      t("Si te he entendido bien, lo que te preocupa es…", "If I have understood you correctly, what worries you is…", "Se entendi bem, o que te preocupa é…"),
      t("Lo que necesitas es… / Para ti es importante…", "What you need is… / For you it is important…", "O que você precisa é… / Para você é importante…"),
      t("Da la impresión de que… · quizá · me pregunto si…", "It seems that… · perhaps · I wonder whether…", "Parece que… · talvez · me pergunto se…"),
      t("¿Qué les parecería que… + imperfecto de subjuntivo?", "How would you feel if… + imperfect subjunctive?", "O que acharia se… + imperfeito do subjuntivo?"),
      t("Entonces quedamos en que…", "So we agree that…", "Então ficamos de acordo em que…")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Toma partido o media? Pon cada frase en su caja.", "Does it take a side or mediate? Put each sentence in its box.", "Toma partido ou media? Coloque cada frase na sua caixa."),
        grupos: [t("Toma partido", "Takes a side", "Toma partido"), t("Media", "Mediates", "Media")],
        items: [
          { p: "Tienes razón, Andrés: Lucía es muy desordenada.", k: 0, e: t("Da la razón a uno y juzga a la otra persona.", "It sides with one and judges the other.", "Dá razão a um e julga a outra pessoa."), h: t("¿Juzga a alguien?", "Does it judge someone?", "Julga alguém?") },
          { p: "Si te he entendido bien, lo que te molesta es el ruido por las tardes.", k: 1, e: t("Parafrasea lo dicho sin juzgar.", "It paraphrases without judging.", "Parafraseia sem julgar."), h: t("Repite lo que dijo la persona.", "It repeats what the person said.", "Repete o que a pessoa disse.") },
          { p: "Lo que tienes que hacer es pedirle perdón a Lucía.", k: 0, e: t("Impone una solución y señala a una sola persona.", "It imposes a solution and points at one person.", "Impõe uma solução e aponta para uma só pessoa."), h: t("¿Pregunta o ordena?", "Does it ask or order?", "Pergunta ou ordena?") },
          { p: "Para ti es importante tener silencio para concentrarte, ¿verdad?", k: 1, e: t("Nombra la necesidad que hay detrás de la queja.", "It names the need behind the complaint.", "Nomeia a necessidade por trás da queixa."), h: t("¿Habla de lo que necesita?", "Does it talk about what the person needs?", "Fala do que a pessoa precisa?") },
          { p: "Yo en tu lugar no le volvería a hablar.", k: 0, e: t("Aconseja romper y se pone de un lado.", "It advises cutting ties and sides with one.", "Aconselha romper e põe-se de um lado."), h: t("¿Ayuda a que se entiendan?", "Does it help them understand each other?", "Ajuda a se entenderem?") },
          { p: "Da la impresión de que los dos quieren lo mismo: trabajar tranquilos.", k: 1, e: t("Encuentra lo que comparten, con atenuación.", "It finds what they share, softened.", "Encontra o que compartilham, com atenuação."), h: t("Busca algo en común.", "It looks for common ground.", "Procura algo em comum.") },
          { p: "Esto es culpa de Andrés, y lo sabes.", k: 0, e: t("Reparte la culpa.", "It assigns blame.", "Distribui a culpa."), h: t("¿Habla de culpa?", "Does it talk about blame?", "Fala de culpa?") },
          { p: "¿Qué les parecería que Lucía avisara cuando necesite silencio?", k: 1, e: t("Propone sin imponer: pregunta con imperfecto de subjuntivo.", "It proposes without imposing: a question with the imperfect subjunctive.", "Propõe sem impor: pergunta com imperfeito do subjuntivo."), h: t("¿Es una pregunta abierta?", "Is it an open question?", "É uma pergunta aberta?") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Completa la frase del mediador.", "Complete the mediator's sentence.", "Complete a frase do mediador."),
        items: [
          { p: "Si te he ___ bien, lo que te preocupa es el plazo.", k: ["entendido"], e: t("haber + participio: «he entendido».", "haber + participle: «he entendido».", "haber + particípio: «he entendido»."), h: t("Perfecto de entender.", "Perfect of entender.", "Perfeito de entender.") },
          { p: "Da la ___ de que los dos tienen prisa.", k: ["impresión", "impresion"], e: t("«Da la impresión de que» atenúa; lleva tilde.", "«Da la impresión de que» softens; it has an accent.", "«Da la impresión de que» atenua; leva acento."), h: t("Sustantivo con tilde.", "Noun with an accent.", "Substantivo com acento.") },
          { p: "¿Qué les parecería que Marina ___ por mensaje?", k: ["avisara", "avisase"], e: t("Después de «parecería que»: imperfecto de subjuntivo.", "After «parecería que»: imperfect subjunctive.", "Depois de «parecería que»: imperfeito do subjuntivo."), h: t("Terminación -ara.", "Ending -ara.", "Terminação -ara.") },
          { p: "Quizá lo que ___ necesitas es más tiempo para pensar.", k: ["tú", "tu"], e: t("Con «tú» marcas a quién nombras.", "«tú» marks whom you name.", "Com «tú» marca a quem nomeia."), h: t("Pronombre de segunda persona.", "Second-person pronoun.", "Pronome de segunda pessoa.") },
          { p: "Me ___ si podríamos empezar por lo que sí los une.", k: ["pregunto"], e: t("«Me pregunto si» suaviza la propuesta.", "«Me pregunto si» softens the proposal.", "«Me pregunto si» suaviza a proposta."), h: t("Verbo preguntar, yo.", "Verb preguntar, yo.", "Verbo preguntar, yo.") },
          { p: "Entonces ___ en que Andrés usa la sala pequeña por las mañanas.", k: ["quedamos"], e: t("«Quedar en que» cierra un acuerdo.", "«Quedar en que» closes an agreement.", "«Quedar en que» fecha um acordo."), h: t("Nosotros, presente.", "Nosotros, present.", "Nós, presente.") },
          { p: "Para Lucía es ___ no sentirse juzgada.", k: ["importante"], e: t("Nombra lo que valora, no lo que reprocha.", "It names what she values, not what she reproaches.", "Nomeia o que ela valoriza, não o que recrimina."), h: t("Adjetivo de valor.", "Adjective of value.", "Adjetivo de valor.") },
          { p: "¿Les ___ bien si probamos esta solución una semana?", k: ["parece"], e: t("Verbo tipo gustar: «les parece».", "Gustar-type verb: «les parece».", "Verbo tipo gustar: «les parece»."), h: t("Tercera persona del singular.", "Third person singular.", "Terceira pessoa do singular.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena las palabras para formar la intervención.", "Put the words in order to form the intervention.", "Ordene as palavras para formar a intervenção."),
        items: [
          { k: "Si te he entendido bien, te preocupa el ruido.", e: t("Fórmula de paráfrasis + la queja.", "Paraphrase formula + the complaint.", "Fórmula de paráfrase + a queixa."), h: t("Empieza con «Si».", "Start with «Si».", "Comece com «Si».") },
          { k: "Da la impresión de que ambos necesitan calma.", e: t("Atenuación + necesidad compartida.", "Softener + shared need.", "Atenuação + necessidade compartilhada."), h: t("Empieza con «Da».", "Start with «Da».", "Comece com «Da».") },
          { k: "¿Qué les parecería que avisaran con tiempo?", e: t("Propuesta en forma de pregunta.", "A proposal as a question.", "Proposta em forma de pergunta."), h: t("Es una pregunta.", "It is a question.", "É uma pergunta.") },
          { k: "Me pregunto si podríamos probarlo una semana.", e: t("«Me pregunto si» + condicional.", "«Me pregunto si» + conditional.", "«Me pregunto si» + condicional."), h: t("Empieza con «Me».", "Start with «Me».", "Comece com «Me».") },
          { k: "Entonces quedamos en que lo revisamos el viernes.", e: t("Cierre del acuerdo con «quedamos en que».", "Closing the agreement with «quedamos en que».", "Fecho do acordo com «quedamos en que»."), h: t("Empieza con «Entonces».", "Start with «Entonces».", "Comece com «Entonces».") },
          { k: "Para ti es importante que te escuchen.", e: t("Nombra la necesidad: «es importante que» + subjuntivo.", "It names the need: «es importante que» + subjunctive.", "Nomeia a necessidade: «es importante que» + subjuntivo."), h: t("Empieza con «Para».", "Start with «Para».", "Comece com «Para».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cambia la frase de quien toma partido en una frase de quien media.", "Turn the side-taking sentence into a mediating one.", "Transforme a frase de quem toma partido em uma de quem media."),
        items: [
          { p: "Andrés es un egoísta: solo piensa en sí mismo.", k: ["Si te he entendido bien, te sientes poco tenido en cuenta.", "Da la impresión de que te sientes poco tenido en cuenta."], e: t("Sin juicio: devuelve lo que la persona siente. Vale cualquier frase que parafrasee sin juzgar (se comprueba la fórmula).", "No judgement: give back what the person feels. Any sentence that paraphrases without judging is fine.", "Sem julgamento: devolva o que a pessoa sente."), h: t("Empieza con «Si te he entendido bien…»", "Start with «Si te he entendido bien…»", "Comece com «Si te he entendido bien…»") },
          { p: "Tienes que pedirle perdón ahora mismo.", k: ["¿Qué te parecería pedirle perdón cuando te sientas listo?", "¿Qué te parecería hablar con ella cuando te sientas listo?"], e: t("La orden pasa a pregunta abierta.", "The order becomes an open question.", "A ordem vira pergunta aberta."), h: t("Empieza con «¿Qué te parecería…».", "Start with «¿Qué te parecería…».", "Comece com «¿Qué te parecería…».") },
          { p: "Es culpa tuya que no lleguemos.", k: ["Da la impresión de que hubo un malentendido con la hora.", "Quizá hubo un malentendido con la hora."], e: t("Se quita la culpa y se atenúa.", "Blame is removed and softened.", "Tira-se a culpa e atenua-se."), h: t("Usa «Da la impresión de que».", "Use «Da la impresión de que».", "Use «Da la impresión de que».") },
          { p: "Ella nunca te escucha, déjala.", k: ["Para ti es importante que te escuchen, ¿verdad?", "Para ti es importante sentirte escuchado, ¿verdad?"], e: t("Nombra la necesidad detrás de la queja.", "It names the need behind the complaint.", "Nomeia a necessidade por trás da queixa."), h: t("Empieza con «Para ti es importante…».", "Start with «Para ti es importante…».", "Comece com «Para ti es importante…».") },
          { p: "Uno de los dos tiene que ceder.", k: ["Me pregunto si podríamos encontrar algo que les sirva a los dos.", "Me pregunto si hay algo que les sirva a los dos."], e: t("De «uno gana» a «los dos ganan».", "From «one wins» to «both win».", "De «um ganha» para «os dois ganham»."), h: t("Empieza con «Me pregunto si…».", "Start with «Me pregunto si…».", "Comece com «Me pregunto si…».") },
          { p: "Bueno, ya está, no discutan más.", k: ["Entonces quedamos en que lo probamos una semana y lo revisamos.", "Entonces quedamos en que lo probamos una semana."], e: t("Se cierra con un acuerdo concreto.", "It closes with a concrete agreement.", "Fecha-se com um acordo concreto."), h: t("Empieza con «Entonces quedamos en que…».", "Start with «Entonces quedamos en que…».", "Comece com «Entonces quedamos en que…».") }
        ]
      }
    ],
    reto: {
      consigna: t("Dos compañeros de trabajo, Rafa y Carla, discuten por la impresora y el orden de la oficina. Rafa dice que Carla nunca recoge; Carla dice que Rafa no le deja trabajar con sus llamadas. Escribe cómo mediarías tú, sin tomar partido.", "Two coworkers, Rafa and Carla, argue about the printer and the tidiness of the office. Rafa says Carla never tidies up; Carla says Rafa does not let her work with his calls. Write how you would mediate without taking sides.", "Dois colegas, Rafa e Carla, discutem pela impressora e pela organização do escritório. Rafa diz que Carla nunca arruma; Carla diz que Rafa não a deixa trabalhar com suas ligações. Escreva como você mediaria sem tomar partido."),
      ruta: ["Si los he entendido bien…", "Para ti es importante… / Para ti, … ", "¿Qué les parecería que…?"],
      lista: [
        t("Parafraseas lo que dice cada uno, sin juzgar.", "You paraphrase what each says, without judging.", "Parafraseia o que cada um diz, sem julgar."),
        t("Nombras la necesidad de cada uno.", "You name each person's need.", "Nomeia a necessidade de cada um."),
        t("Usas una atenuación (da la impresión de que, quizá, me pregunto si).", "You use a softener (da la impresión de que, quizá, me pregunto si).", "Usa uma atenuação (da la impresión de que, quizá, me pregunto si)."),
        t("Propones sin imponer, con «¿Qué les parecería que…?» y subjuntivo.", "You propose without imposing, with «¿Qué les parecería que…?» and the subjunctive.", "Propõe sem impor, com «¿Qué les parecería que…?» e subjuntivo.")
      ],
      min: 100, max: 160, unidad: "palabras"
    }
  };
})();
