/* Práctica autónoma · B2 · Aunque esté cerrada (adultos · G35 concesivas: aunque + indicativo / subjuntivo, a pesar de, por más que, aun así; una emisora comunitaria que quieren cerrar) · estilo libro (dic. 2026)
   Empareja (obstáculo y resultado), clasifica (lo afirma / no lo afirma / esfuerzo que no alcanza), mezcla de elegir / chat / armar, transforma (une con el conector) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var IND = t("Quien habla lo presenta como un hecho: «aunque» + indicativo.", "The speaker presents it as a fact: «aunque» + indicative.", "Quem fala apresenta como um fato: «aunque» + indicativo.");
  var SUB = t("No se sabe si pasará, o no importa: «aunque» + subjuntivo.", "It is not known whether it will happen, or it doesn't matter: «aunque» + subjunctive.", "Não se sabe se vai acontecer, ou não importa: «aunque» + subjuntivo.");
  var APD = t("«A pesar de» + sustantivo o infinitivo; con verbo conjugado, «a pesar de que».", "«A pesar de» + noun or infinitive; with a conjugated verb, «a pesar de que».", "«A pesar de» + substantivo ou infinitivo; com verbo conjugado, «a pesar de que».");
  var PMQ = t("Un esfuerzo que no alcanza: «por más que» + subjuntivo si mira al futuro.", "An effort that is not enough: «por más que» + subjunctive when it looks ahead.", "Um esforço que não basta: «por más que» + subjuntivo quando olha para o futuro.");
  var AUN = t("«Aun así» va después de una pausa y retoma lo dicho antes. Sin tilde.", "«Aun así» comes after a pause and picks up what was said before. No accent.", "«Aun así» vem depois de uma pausa e retoma o que foi dito antes. Sem acento.");
  var LOG = t("El resultado ocurre a pesar del obstáculo: busca el que no se esperaba.", "The result happens in spite of the obstacle: look for the unexpected one.", "O resultado acontece apesar do obstáculo: procure o que não se esperava.");

  (window.PRACTICA = window.PRACTICA || {})["b2-aunque-este-cerrada"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "opiniones",
    objetivo: t("Al terminar, podrás defender una posición reconociendo primero las objeciones, con «aunque», «a pesar de», «por más que» y «aun así».", "By the end, you'll be able to defend a position by first acknowledging the objections, with «aunque», «a pesar de», «por más que» and «aun así».", "Ao terminar, você conseguirá defender uma posição reconhecendo primeiro as objeções, com «aunque», «a pesar de», «por más que» e «aun así»."),
    repaso: [
      t("Aunque tiene pocos oyentes, la emisora sigue al aire.", "Although it has few listeners, the station is still on air.", "Embora tenha poucos ouvintes, a rádio continua no ar."),
      t("Aunque nos quiten el local, seguiremos transmitiendo.", "Even if they take the premises from us, we will keep broadcasting.", "Mesmo que nos tirem o local, continuaremos transmitindo."),
      t("A pesar de no tener publicidad, paga sus cuentas.", "Despite having no advertising, it pays its bills.", "Apesar de não ter publicidade, paga as suas contas."),
      t("Por más que insistan, no vamos a vender la frecuencia.", "No matter how much they insist, we are not going to sell the frequency.", "Por mais que insistam, não vamos vender a frequência."),
      t("El equipo es viejo. Aun así, suena bien.", "The equipment is old. Even so, it sounds good.", "O equipamento é velho. Ainda assim, soa bem.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("La emisora del barrio está en problemas. Une cada obstáculo con lo que pasa a pesar de él.", "The neighbourhood radio station is in trouble. Match each obstacle with what happens in spite of it.", "A rádio do bairro está com problemas. Ligue cada obstáculo ao que acontece apesar dele."),
        pares: [
          ["Aunque el transmisor tiene treinta años,", m("la señal llega a todo el barrio.")],
          ["A pesar de trabajar sin sueldo,", m("los locutores no faltan nunca.")],
          ["Por más que suban el arriendo,", m("no vamos a dejar el local.")],
          ["Aunque mañana se vaya la luz,", m("grabaremos el programa con una batería.")],
          ["A pesar de la competencia de internet,", m("los mayores siguen prendiendo el radio.")],
          ["Nadie nos da publicidad. Aun así,", m("cubrimos los gastos con rifas y bazares.")],
          ["Aunque el alcalde prometió ayuda,", m("todavía no ha llegado un peso.")],
          ["Por mucho que lo expliquemos,", m("el concejo no entiende para qué sirve.")]
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Los vecinos opinan sobre la emisora. ¿Qué hace cada frase? Ponla en su grupo.", "The neighbours give their views on the station. What does each sentence do? Put it in its group.", "Os vizinhos opinam sobre a rádio. O que cada frase faz? Coloque-a no seu grupo."),
        grupos: [t("afirma el obstáculo", "states the obstacle", "afirma o obstáculo"), t("no lo afirma", "doesn't state it", "não o afirma"), t("esfuerzo que no alcanza", "effort that is not enough", "esforço que não basta")],
        items: [
          { p: "Aunque suena mal, yo la oigo todos los días.", k: 0, e: IND },
          { p: "Aunque suene mal, es la nuestra.", k: 1, e: SUB },
          { p: "Por más que la arreglen, ese equipo ya no da más.", k: 2, e: PMQ },
          { p: "Aunque cierren el local, los muchachos seguirán por internet.", k: 1, e: SUB },
          { p: "Aunque no pagan nada, los locutores llegan puntuales.", k: 0, e: IND },
          { p: "Por mucho que busquen, no van a encontrar quién la financie.", k: 2, e: PMQ },
          { p: "Aunque el concejo vote en contra, vamos a protestar.", k: 1, e: SUB },
          { p: "Aunque ocupa un salón de la escuela, no molesta a nadie.", k: 0, e: IND },
          { p: "Por más que llamo, nunca me pasan al aire.", k: 2, e: PMQ }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, elige y arma.", "Read, choose and build.", "Leia, escolha e monte."),
        items: [
          { tipo: "elige", p: "Lo veo cada mañana: aunque ___ temprano, el locutor llega de buen humor.", o: ["es", m("sea"), m("ser")], k: 0, e: IND },
          { tipo: "dialogo", l: [["A", "¿Y si el concejo dice que no?"], ["B", "Aunque ___ que no, vamos a seguir."]], o: ["dice", m("decir"), m("diga")], k: 2, e: SUB },
          { tipo: "ordena", k: "A pesar de tener pocos recursos la emisora informa bien", x: ["que", "tiene"], p: t("Reconoces un límite y, enseguida, un mérito.", "You acknowledge a limit and, right after, a merit.", "Você reconhece um limite e, em seguida, um mérito."), e: APD },
          { tipo: "elige", p: "A pesar de ___ nadie les paga, hacen tres programas diarios.", o: ["lo", m("que"), m("el")], k: 1, e: APD },
          { tipo: "dialogo", l: [["A", "Ese transmisor ya no sirve."], ["B", "Es viejo, sí. ___, ayer nos oyeron hasta en la vereda."]], o: ["Aun así", m("Aunque"), m("A pesar")], k: 0, e: AUN },
          { tipo: "elige", p: "Por más que ___, no nos van a convencer de vender.", o: ["insisten ayer", m("insistir"), m("insistan")], k: 2, e: PMQ },
          { tipo: "ordena", k: "Aunque llueva el sábado haremos el bazar", x: ["llueve", "pesar"], p: t("No sabes qué tiempo hará, y no te importa.", "You don't know what the weather will be like, and you don't mind.", "Você não sabe como estará o tempo, e não se importa."), e: SUB },
          { tipo: "elige", p: "A pesar ___ las críticas, el programa de las seis sigue al aire.", o: ["que", m("de"), m("a")], k: 1, e: APD }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos ideas en una sola frase. Empieza con el conector que está entre paréntesis.", "Join the two ideas into one sentence. Start with the connector in brackets.", "Una as duas ideias numa só frase. Comece com o conector entre parênteses."),
        items: [
          { p: "(Aunque) La emisora es pequeña. Tiene muchos oyentes.", k: ["Aunque la emisora es pequeña, tiene muchos oyentes.", "Aunque la emisora es pequeña, tiene muchos oyentes", "Aunque la emisora es pequeña tiene muchos oyentes.", "Aunque la emisora es pequeña tiene muchos oyentes", "Aunque es pequeña, la emisora tiene muchos oyentes.", "Aunque es pequeña, tiene muchos oyentes.", "Aunque la emisora es pequeña, la emisora tiene muchos oyentes.", "Aunque la emisora es pequena, tiene muchos oyentes"], e: IND },
          { p: "(A pesar de) No tiene dinero. Compra equipos nuevos.", k: ["A pesar de no tener dinero, compra equipos nuevos.", "A pesar de no tener dinero, compra equipos nuevos", "A pesar de no tener dinero compra equipos nuevos.", "A pesar de no tener dinero compra equipos nuevos", "A pesar de que no tiene dinero, compra equipos nuevos.", "A pesar de que no tiene dinero, compra equipos nuevos", "A pesar de que no tiene dinero compra equipos nuevos"], e: APD },
          { p: "(Aunque) Quizá nos quiten el local. Seguiremos transmitiendo.", k: ["Aunque nos quiten el local, seguiremos transmitiendo.", "Aunque nos quiten el local, seguiremos transmitiendo", "Aunque nos quiten el local seguiremos transmitiendo.", "Aunque nos quiten el local seguiremos transmitiendo", "Aunque quizá nos quiten el local, seguiremos transmitiendo."], e: SUB },
          { p: "(Por más que) Tú insistes. No voy a cambiar de opinión.", k: ["Por más que insistas, no voy a cambiar de opinión.", "Por más que insistas, no voy a cambiar de opinión", "Por más que insistas no voy a cambiar de opinión.", "Por más que insistas no voy a cambiar de opinión", "Por más que tú insistas, no voy a cambiar de opinión.", "Por más que insistes, no voy a cambiar de opinión.", "Por más que insistes, no voy a cambiar de opinión", "Por mas que insistas, no voy a cambiar de opinion"], e: PMQ },
          { p: "(A pesar de que) Llovía mucho. Los vecinos fueron al bazar.", k: ["A pesar de que llovía mucho, los vecinos fueron al bazar.", "A pesar de que llovía mucho, los vecinos fueron al bazar", "A pesar de que llovía mucho los vecinos fueron al bazar.", "A pesar de que llovía mucho los vecinos fueron al bazar", "A pesar de que llovia mucho, los vecinos fueron al bazar"], e: APD },
          { p: "(Aunque) No sé si me oyen. Voy a hablar claro.", k: ["Aunque no me oigan, voy a hablar claro.", "Aunque no me oigan, voy a hablar claro", "Aunque no me oigan voy a hablar claro.", "Aunque no me oigan voy a hablar claro", "Aunque no sepa si me oyen, voy a hablar claro.", "Aunque no sé si me oyen, voy a hablar claro.", "Aunque no sé si me oyen, voy a hablar claro"], e: SUB },
          { p: "(A pesar de) La lluvia fue fuerte. La antena resistió.", k: ["A pesar de la lluvia fuerte, la antena resistió.", "A pesar de la lluvia fuerte, la antena resistió", "A pesar de la lluvia fuerte la antena resistió.", "A pesar de la fuerte lluvia, la antena resistió.", "A pesar de la fuerte lluvia, la antena resistió", "A pesar de la lluvia, la antena resistió.", "A pesar de la lluvia, la antena resistió", "A pesar de la lluvia la antena resistió", "A pesar de la lluvia fuerte, la antena resistio"], e: APD },
          { p: "(Aunque) Ayer se fue la luz. El programa salió al aire.", k: ["Aunque ayer se fue la luz, el programa salió al aire.", "Aunque ayer se fue la luz, el programa salió al aire", "Aunque ayer se fue la luz el programa salió al aire.", "Aunque ayer se fue la luz el programa salió al aire", "Aunque se fue la luz ayer, el programa salió al aire.", "Aunque se fue la luz, el programa salió al aire.", "Aunque ayer se fue la luz, el programa salio al aire"], e: IND }
        ]
      }
    ],
    reto: {
      consigna: t("El concejo de tu municipio quiere cerrar la emisora comunitaria para ahorrar dinero. Escribe el mensaje que leerías al aire para defenderla: reconoce dos objeciones reales (pocos oyentes, equipos viejos, costos) y responde a cada una. ¡Ups! Un oyente llama y dice: «Hoy todo el mundo oye pódcast». Añade tu respuesta: concede lo que sea cierto y di por qué, aun así, la emisora hace falta. Para terminar, léelo en voz alta como si estuvieras al aire. Si es una tarea de tu profe, grábalo al entregar.", "Your town council wants to close the community radio station to save money. Write the message you would read on air to defend it: acknowledge two real objections (few listeners, old equipment, costs) and answer each one. Oops! A listener calls and says: «Hoy todo el mundo oye pódcast». Add your reply: concede what is true and say why, even so, the station is needed. To finish, read it aloud as if you were on air. If your teacher assigned it, record it when you hand it in.", "A câmara do seu município quer fechar a rádio comunitária para economizar dinheiro. Escreva a mensagem que você leria no ar para defendê-la: reconheça duas objeções reais (poucos ouvintes, equipamentos velhos, custos) e responda a cada uma. Ops! Um ouvinte liga e diz: «Hoy todo el mundo oye pódcast». Acrescente a sua resposta: conceda o que for verdade e diga por que, ainda assim, a rádio faz falta. Para terminar, leia em voz alta como se estivesse no ar. Se for uma tarefa do seu professor, grave ao entregar."),
      ruta: ["Queridos oyentes: aunque ___, ___.", "A pesar de ___, esta emisora ___.", "Por más que ___, ___.", "Es cierto que ___. Aun así, ___."],
      lista: [
        t("Reconozco dos objeciones antes de responderlas.", "I acknowledge two objections before answering them.", "Reconheço duas objeções antes de responder a elas."),
        t("Uso «aunque» con indicativo y con subjuntivo.", "I use «aunque» with the indicative and with the subjunctive.", "Uso «aunque» com indicativo e com subjuntivo."),
        t("Uso «a pesar de» y «por más que».", "I use «a pesar de» and «por más que».", "Uso «a pesar de» e «por más que»."),
        t("Respondo al oyente con «aun así», sin negar lo que dice.", "I answer the listener with «aun así», without denying what he says.", "Respondo ao ouvinte com «aun así», sem negar o que ele diz.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
