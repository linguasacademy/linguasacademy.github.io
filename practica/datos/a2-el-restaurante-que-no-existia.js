/* Práctica autónoma · A2 · El restaurante que no existía (adultos · pedir y revisar la cuenta) · contexto nuevo: la cafetería de un museo · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a2-el-restaurante-que-no-existia"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "comida",
    objetivo: t("Al terminar, podrás pedir en una cafetería, encontrar un error en la cuenta y reclamar con amabilidad.", "By the end, you'll be able to order in a café, find a mistake in the bill and complain politely.", "Ao terminar, você conseguirá pedir numa cafeteria, achar um erro na conta e reclamar com educação."),
    repaso: [
      t("¿Me trae un café, por favor?", "Could you bring me a coffee, please?", "Você me traz um café, por favor?"),
      t("Creo que hay un error en la cuenta.", "I think there's a mistake in the bill.", "Acho que há um erro na conta."),
      t("Yo pedí uno y me cobraron dos.", "I ordered one and they charged me for two.", "Eu pedi um e me cobraram dois."),
      t("Falta mi jugo.", "My juice is missing.", "Falta o meu suco."),
      t("Aquí sobra una torta.", "There is one cake too many here.", "Aqui tem um bolo a mais.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "propina", c: t("Plata extra para quien te atiende.", "Extra money for the person who serves you.", "Dinheiro a mais para quem atende.") },
          { k: "recibo", c: t("El papel que dice que ya pagaste.", "The paper that says you have paid.", "O papel que diz que você já pagou.") },
          { k: "postre", c: t("Algo dulce, al final de la comida.", "Something sweet at the end of the meal.", "Algo doce no fim da refeição.") },
          { k: "mesero", c: t("Lleva los platos a las mesas.", "Takes the dishes to the tables.", "Leva os pratos às mesas.") },
          { k: "picante", c: t("Así es una salsa que quema la boca.", "What a sauce that burns your mouth is like.", "Como é um molho que queima a boca.") },
          { k: "crudo", c: t("Así está el pollo sin cocinar.", "What chicken is like before it is cooked.", "Como está o frango sem cozinhar.") },
          { k: "cobrar", c: t("Pedir la plata de algo.", "To ask for the money for something.", "Pedir o dinheiro de algo.") },
          { k: "broma", c: t("Algo que haces para reír.", "Something you do for a laugh.", "Algo que você faz para rir.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("En la cafetería del museo. Une cada frase con su momento.", "In the museum café. Match each sentence with its moment.", "Na cafeteria do museu. Ligue cada frase ao seu momento."),
        pares: [
          ["¿Me trae la carta?", t("Quieres escoger.", "You want to choose.", "Você quer escolher.")],
          ["¿Qué me recomienda?", t("No sabes qué pedir.", "You don't know what to order.", "Você não sabe o que pedir.")],
          ["Para mí, un té sin azúcar.", t("Ya sabes qué quieres.", "You know what you want.", "Você já sabe o que quer.")],
          ["Está frío. ¿Me lo puede calentar?", t("El té llegó mal.", "The tea arrived wrong.", "O chá chegou errado.")],
          ["¿Me trae la cuenta?", t("Terminaste y quieres pagar.", "You have finished and want to pay.", "Você terminou e quer pagar.")],
          ["Falta mi galleta.", t("Pediste algo y no llegó.", "You ordered something and it didn't arrive.", "Você pediu algo e não chegou.")],
          ["Aquí sobra un jugo.", t("Pagas algo que no tomaste.", "You are paying for something you didn't drink.", "Você está pagando algo que não tomou.")],
          ["¿Me da el recibo?", t("Ya pagaste y lo necesitas para el trabajo.", "You have paid and need it for work.", "Você já pagou e precisa dele para o trabalho.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Una mesa entre cuadros. Sigue la historia: elige, arma y completa.", "A table among paintings. Follow the story: choose, build and complete.", "Uma mesa entre quadros. Siga a história: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Mesera", "Buenas tardes. ¿Qué van a tomar?"], ["Irene", "¿Nos ___ dos tés, por favor?"]], o: [m("cobra"), m("trae"), m("pide")], k: 1, e: t("Para pedir con amabilidad: «¿Me trae…?». Para dos o más, «¿Nos trae…?».", "To order politely: «¿Me trae…?». For two or more, «¿Nos trae…?».", "Para pedir com educação: «¿Me trae…?». Para dois ou mais, «¿Nos trae…?».") },
          { tipo: "elige", p: "Irene no conoce los postres y pide la ___.", o: [m("carta"), m("cuenta"), m("propina")], k: 0, e: t("La carta es para escoger. La cuenta es para pagar.", "«La carta» is for choosing. «La cuenta» is for paying.", "«La carta» é para escolher. «La cuenta» é para pagar.") },
          { tipo: "ordena", p: t("Llega un té, pero son dos personas.", "One tea is missing.", "Falta um chá."), k: ["Disculpe, falta un té.", "Falta un té, disculpe."], x: ["sobra", "cuenta"], e: t("«Falta»: debe estar y no está. «Sobra»: está y no debe estar.", "«Falta»: it should be there and isn't. «Sobra»: it is there and shouldn't be.", "«Falta»: deveria estar e não está. «Sobra»: está e não deveria estar.") },
          { tipo: "completa", p: "La torta de Raúl está ___ por dentro: no la cocinaron bien.", k: ["cruda"], e: t("La torta: «cruda», con a.", "«La torta»: «cruda», with an a.", "«La torta»: «cruda», com a."), h: t("Sin cocinar.", "Not cooked.", "Sem cozinhar.") },
          { tipo: "dialogo", l: [["Irene", "¿Me puede cambiar la torta?"], ["Mesera", "Qué pena, ya no hay más: ___."]], o: [m("falta"), m("sobra"), m("se acabó")], k: 2, e: t("Ya no hay más: «se acabó».", "There is no more: «se acabó».", "Não tem mais: «se acabó».") },
          { tipo: "elige", p: "Llega la cuenta: tres tés, y ellos tomaron dos. ___ un té.", o: [m("Falta"), m("Sobra"), m("Trae")], k: 1, e: t("«Falta»: debe estar y no está. «Sobra»: está y no debe estar.", "«Falta»: it should be there and isn't. «Sobra»: it is there and shouldn't be.", "«Falta»: deveria estar e não está. «Sobra»: está e não deveria estar.") },
          { tipo: "ordena", p: t("Irene reclama.", "I ordered two teas and they charged us for three.", "Eu pedi dois chás e nos cobraram três."), k: ["Yo pedí dos tés y nos cobraron tres."], x: ["trae", "faltan"], e: t("Dices qué pediste, en pasado, y qué te cobraron.", "Say what you ordered, in the past, and what they charged you.", "Diga o que pediu, no passado, e o que cobraram.") },
          { tipo: "completa", p: "La mesera corrige el error y Raúl le deja una buena ___.", k: ["propina"], e: t("Es voluntaria: la dejas si te atendieron bien.", "It is voluntary: you leave it if the service was good.", "É voluntária: você deixa se o atendimento foi bom."), h: t("Plata extra.", "Extra money.", "Dinheiro a mais.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo con amabilidad. Empieza como en la ayuda.", "Say it politely. Start as in the hint.", "Diga com educação. Comece como na ajuda."),
        items: [
          { p: "Quiero un café.", k: ["¿Me trae un café, por favor?", "¿Me trae un café?", "¿Me trae un café por favor?", "¿Me puede traer un café?", "¿Me puede traer un café, por favor?"], e: t("Para pedir con amabilidad: «¿Me trae…?». Para dos o más, «¿Nos trae…?».", "To order politely: «¿Me trae…?». For two or more, «¿Nos trae…?».", "Para pedir com educação: «¿Me trae…?». Para dois ou mais, «¿Nos trae…?»."), h: m("¿Me trae…?") },
          { p: "Queremos la cuenta.", k: ["¿Nos trae la cuenta, por favor?", "¿Nos trae la cuenta?", "¿Nos puede traer la cuenta?", "¿Nos puede traer la cuenta, por favor?"], e: t("Para pedir con amabilidad: «¿Me trae…?». Para dos o más, «¿Nos trae…?».", "To order politely: «¿Me trae…?». For two or more, «¿Nos trae…?».", "Para pedir com educação: «¿Me trae…?». Para dois ou mais, «¿Nos trae…?»."), h: m("¿Nos trae…?") },
          { p: "Un jugo: en la cuenta hay dos. (yo, pedir)", k: ["Yo pedí un jugo y me cobraron dos.", "Pedí un jugo y me cobraron dos.", "Yo pedí uno y me cobraron dos.", "Pedí uno y me cobraron dos.", "Yo pedí un jugo y en la cuenta hay dos.", "Pedí un jugo y en la cuenta hay dos."], e: t("Dices qué pediste, en pasado, y qué te cobraron.", "Say what you ordered, in the past, and what they charged you.", "Diga o que pediu, no passado, e o que cobraram."), h: m("Yo pedí… y me cobraron…") },
          { p: "No llegó mi pan.", k: ["Falta mi pan.", "Disculpe, falta mi pan.", "Me falta el pan.", "Falta el pan."], e: t("«Falta»: debe estar y no está. «Sobra»: está y no debe estar.", "«Falta»: it should be there and isn't. «Sobra»: it is there and shouldn't be.", "«Falta»: deveria estar e não está. «Sobra»: está e não deveria estar."), h: m("Falta…") },
          { p: "En la cuenta hay una sopa que no pedí.", k: ["Sobra una sopa.", "Aquí sobra una sopa.", "En la cuenta sobra una sopa.", "Disculpe, sobra una sopa.", "Sobra una sopa en la cuenta."], e: t("«Falta»: debe estar y no está. «Sobra»: está y no debe estar.", "«Falta»: it should be there and isn't. «Sobra»: it is there and shouldn't be.", "«Falta»: deveria estar e não está. «Sobra»: está e não deveria estar."), h: m("Sobra…") },
          { p: "Somos cuatro y hay dos cucharas.", k: ["Faltan dos cucharas.", "Disculpe, faltan dos cucharas.", "Nos faltan dos cucharas."], e: t("Plural: «faltan», «sobran».", "Plural: «faltan», «sobran».", "Plural: «faltan», «sobran»."), h: m("Faltan…") },
          { p: "Cámbieme el plato.", k: ["¿Me puede cambiar el plato?", "¿Me puede cambiar el plato, por favor?", "¿Me cambia el plato?", "¿Me cambia el plato, por favor?"], e: t("Una pregunta con «puede» suena más amable.", "A question with «puede» sounds kinder.", "Uma pergunta com «puede» soa mais gentil."), h: m("¿Me puede…?") },
          { p: "La cuenta está mal.", k: ["Creo que hay un error en la cuenta.", "Disculpe, creo que hay un error en la cuenta.", "Creo que hay un error.", "Disculpe, creo que hay un error.", "Creo que en la cuenta hay un error."], e: t("«Creo que…» no acusa a nadie.", "«Creo que…» doesn't accuse anyone.", "«Creo que…» não acusa ninguém."), h: m("Creo que hay…") }
        ]
      }
    ],
    reto: {
      consigna: t("Almorzaste en la cafetería de un museo. Al llegar a casa miras el recibo y hay un error. Escribe a la cafetería: qué pediste, qué te cobraron y qué solución quieres. Pero pagaste en efectivo: propón cómo pueden devolverte la plata. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You had lunch in a museum café. At home you look at the receipt and there is a mistake. Write to the café: what you ordered, what they charged you and what solution you want. But you paid in cash: suggest how they can give you the money back. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você almoçou na cafeteria de um museu. Em casa, olha o recibo e há um erro. Escreva à cafeteria: o que pediu, o que cobraram e que solução você quer. Mas você pagou em dinheiro: proponha como podem devolver. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Buenas tardes. Hoy almorcé en…", "Yo pedí… y me cobraron…", "Pagué en efectivo. ¿Me pueden…?"],
      lista: [
        t("Qué pedí y qué me cobraron.", "What I ordered and what they charged me.", "O que pedi e o que me cobraram."),
        t("«Falta» o «sobra».", "«Falta» or «sobra».", "«Falta» ou «sobra»."),
        t("Una solución clara.", "A clear solution.", "Uma solução clara.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
