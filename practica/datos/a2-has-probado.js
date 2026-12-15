/* Práctica autónoma · A2 · ¿Alguna vez has probado…? (adultos, expresión oral)
   Pretérito perfecto de experiencia: he / has / ha / hemos / han + participio; nunca, ya, todavía no. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-has-probado"] = {
    tematica: "comida",
    objetivo: t("Contar qué comidas has probado y cuáles todavía no", "Tell which foods you have tried and which you have not tried yet", "Contar que comidas você já provou e quais ainda não"),
    repaso: [
      t("probar · dulce · salado · picante · ácido · amargo", "to try · sweet · salty · spicy · sour · bitter", "provar · doce · salgado · picante · azedo · amargo"),
      t("el postre · raro · la fresa · la uchuva · el durazno · la ciruela", "dessert · strange · strawberry · golden berry · peach · plum", "a sobremesa · estranho · o morango · a physalis · o pêssego · a ameixa"),
      t("¿Alguna vez has probado…? · Sí, ya he probado…", "Have you ever tried…? · Yes, I have tried…", "Você já provou…? · Sim, já provei…"),
      t("Nunca he probado… · Todavía no he probado…", "I have never tried… · I have not tried… yet", "Nunca provei… · Ainda não provei…"),
      t("he · has · ha · hemos · han + probado, comido, bebido", "he · has · ha · hemos · han + participle", "he · has · ha · hemos · han + particípio")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras de los sabores y las frutas.", "Find the words for tastes and fruits.", "Ache as palavras dos sabores e das frutas."),
        items: [
          { k: "probar", g: t("comer o beber algo para saber cómo es", "to try", "provar") },
          { k: "dulce", g: t("sabe a azúcar", "sweet", "doce") },
          { k: "salado", g: t("tiene sal", "salty", "salgado") },
          { k: "picante", g: t("te quema un poco la boca", "spicy", "picante") },
          { k: "amargo", g: t("sabe como el café sin azúcar", "bitter", "amargo") },
          { k: "postre", g: t("lo dulce que comes al final", "dessert", "sobremesa") },
          { k: "uchuva", g: t("fruta amarilla, pequeña y redonda", "golden berry", "physalis") },
          { k: "durazno", g: t("fruta suave, amarilla y naranja", "peach", "pêssego") },
          { k: "fresa", g: t("fruta roja y pequeña", "strawberry", "morango") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe «he, has, ha, hemos» o «han», o el participio.", "Write «he, has, ha, hemos» or «han», or the participle.", "Escreva «he, has, ha, hemos» ou «han», ou o particípio."),
        items: [
          { p: "Yo ___ probado el ají.", k: ["he"], e: t("yo → he.", "yo → he.", "yo → he."), h: t("Mira el «yo».", "Look at «yo».", "Olhe o «yo».") },
          { p: "Mi amiga ___ comido arepas.", k: ["ha"], e: t("ella → ha.", "ella → ha.", "ella → ha."), h: t("«Mi amiga» es «ella».", "«Mi amiga» = she.", "«Mi amiga» = ela.") },
          { p: "Nosotros nunca ___ bebido jugo de lulo.", k: ["hemos"], e: t("nosotros → hemos.", "nosotros → hemos.", "nosotros → hemos."), h: t("Mira el «nosotros».", "Look at «nosotros».", "Olhe o «nosotros».") },
          { p: "¿Tú ___ probado la uchuva alguna vez?", k: ["has"], e: t("tú → has.", "tú → has.", "tú → has."), h: t("Mira el «tú».", "Look at «tú».", "Olhe o «tú».") },
          { p: "Ellos ya ___ pedido el postre.", k: ["han"], e: t("ellos → han.", "ellos → han.", "ellos → han."), h: t("Mira el «ellos».", "Look at «ellos».", "Olhe o «ellos».") },
          { p: "Todavía no he ___ el durazno.", k: ["probado"], e: t("probar → probado.", "probar → probado.", "probar → probado."), h: t("-ar → -ado.", "-ar → -ado.", "-ar → -ado.") },
          { p: "Ya hemos ___ el sushi.", k: ["comido"], e: t("comer → comido.", "comer → comido.", "comer → comido."), h: t("-er → -ido.", "-er → -ido.", "-er → -ido.") },
          { p: "Nunca he ___ café sin azúcar.", k: ["bebido"], e: t("beber → bebido.", "beber → bebido.", "beber → bebido."), h: t("-er → -ido.", "-er → -ido.", "-er → -ido.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena las palabras para formar la frase.", "Put the words in order to make the sentence.", "Ordene as palavras para formar a frase."),
        items: [
          { k: "Nunca he probado el sushi.", e: t("«Nunca» va antes de «he».", "«Nunca» goes before «he».", "«Nunca» vai antes de «he»."), h: t("Empieza con «Nunca».", "Start with «Nunca».", "Comece com «Nunca».") },
          { k: "¿Alguna vez has probado la uchuva?", e: t("alguna vez + has + participio.", "alguna vez + has + participle.", "alguna vez + has + particípio."), h: t("Es una pregunta.", "It is a question.", "É uma pergunta.") },
          { k: "Todavía no hemos pedido el postre.", e: t("todavía no + hemos + participio.", "todavía no + hemos + participle.", "todavía no + hemos + particípio."), h: t("«Todavía no» va primero.", "«Todavía no» goes first.", "«Todavía no» vai primeiro.") },
          { k: "Mi amiga ya ha comido ceviche.", e: t("ya va antes de «ha».", "«ya» goes before «ha».", "«ya» vai antes de «ha»."), h: t("«Ya» va antes de «ha».", "«Ya» before «ha».", "«Ya» antes de «ha».") },
          { k: "Yo he bebido café con leche.", e: t("yo + he + participio.", "yo + he + participle.", "yo + he + particípio."), h: t("«He» va antes de «bebido».", "«He» goes before «bebido».", "«He» vai antes de «bebido».") },
          { k: "Ustedes han probado el ají.", e: t("ustedes → han.", "ustedes → han.", "ustedes → han."), h: t("Mira «ustedes».", "Look at «ustedes».", "Olhe «ustedes».") },
          { k: "¿Has comido un postre frito?", e: t("has + comido.", "has + comido.", "has + comido."), h: t("Es una pregunta con «tú».", "It is a «tú» question.", "É uma pergunta com «tú».") },
          { k: "Nunca han probado comida picante.", e: t("nunca + han + participio.", "nunca + han + participle.", "nunca + han + particípio."), h: t("«Nunca» va primero.", "«Nunca» goes first.", "«Nunca» vai primeiro.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa. Cuidado con las tildes.", "Write the full sentence. Watch the accents.", "Escreva a frase completa. Cuidado com os acentos."),
        items: [
          { p: "sí · yo · probar · el sushi", k: ["Ya he probado el sushi.", "Yo ya he probado el sushi."], e: t("ya + he + participio.", "ya + he + participle.", "ya + he + particípio."), h: t("Ya he…", "Ya he…", "Ya he…") },
          { p: "todavía no · yo · probar · el ají", k: ["Todavía no he probado el ají.", "Yo todavía no he probado el ají."], e: t("todavía lleva tilde; ají también.", "«todavía» and «ají» have accents.", "«todavía» e «ají» levam acento."), h: t("Todavía no he…", "Todavía no he…", "Todavía no he…") },
          { p: "todavía no · tú · comer · las uchuvas", k: ["Todavía no has comido las uchuvas.", "Tú todavía no has comido las uchuvas."], e: t("tú → has; comer → comido.", "tú → has; comer → comido.", "tú → has; comer → comido."), h: t("Todavía no has…", "Todavía no has…", "Todavía no has…") },
          { p: "sí · mi amiga · beber · té verde", k: ["Mi amiga ya ha bebido té verde.", "Ya ha bebido té verde."], e: t("ella → ha; té lleva tilde.", "ella → ha; «té» has an accent.", "ela → ha; «té» leva acento."), h: t("Mi amiga ya ha…", "Mi amiga ya ha…", "Mi amiga ya ha…") },
          { p: "nunca · yo · probar · un postre frito", k: ["Nunca he probado un postre frito.", "Yo nunca he probado un postre frito."], e: t("«nunca» va antes de «he».", "«nunca» goes before «he».", "«nunca» vai antes de «he»."), h: t("Nunca he…", "Nunca he…", "Nunca he…") },
          { p: "nunca · mis papás · comer · sushi", k: ["Mis papás nunca han comido sushi.", "Nunca han comido sushi."], e: t("ellos → han; papás lleva tilde.", "ellos → han; «papás» has an accent.", "eles → han; «papás» leva acento."), h: t("Mis papás nunca han…", "Mis papás nunca han…", "Mis papás nunca han…") },
          { p: "sí · nosotros · pedir · el postre", k: ["Ya hemos pedido el postre.", "Nosotros ya hemos pedido el postre."], e: t("nosotros → hemos; pedir → pedido.", "nosotros → hemos; pedir → pedido.", "nós → hemos; pedir → pedido."), h: t("Ya hemos…", "Ya hemos…", "Ya hemos…") },
          { p: "todavía no · ustedes · beber · el jugo", k: ["Todavía no han bebido el jugo.", "Ustedes todavía no han bebido el jugo."], e: t("ustedes → han; beber → bebido.", "ustedes → han; beber → bebido.", "vocês → han; beber → bebido."), h: t("Todavía no han…", "Todavía no han…", "Todavía no han…") }
        ]
      }
    ],
    reto: {
      consigna: t("Una amiga te escribe: «El sábado voy a un restaurante tailandés. Nunca he comido comida tailandesa. ¿Tú alguna vez la has probado? ¿Qué me recomiendas?». Respóndele.", "A friend writes: «El sábado voy a un restaurante tailandés. Nunca he comido comida tailandesa. ¿Tú alguna vez la has probado? ¿Qué me recomiendas?». Reply to her.", "Uma amiga escreve: «El sábado voy a un restaurante tailandés. Nunca he comido comida tailandesa. ¿Tú alguna vez la has probado? ¿Qué me recomiendas?». Responda a ela."),
      ruta: ["Hola. Yo he probado… / Nunca he probado…", "Te recomiendo… porque es…", "Todavía no he probado…, pero quiero probar…"],
      lista: [
        t("Algo que has probado o que nunca has probado.", "Something you have tried or never tried.", "Algo que você já provou ou nunca provou."),
        t("Una recomendación con «te recomiendo».", "A recommendation with «te recomiendo».", "Uma recomendação com «te recomiendo»."),
        t("Una razón con «porque».", "A reason with «porque».", "Uma razão com «porque».")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
