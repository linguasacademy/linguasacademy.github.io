/* Práctica autónoma · A1 · ¿Adónde vas? (adultos, expresión escrita)
   Lugares y transportes; «voy a / al / a la», «en» + transporte, «a pie» y «voy a» + infinitivo. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-adonde-vas"] = {
    tematica: "ciudad",
    objetivo: t("Decir adónde vas y cómo vas, y escribir un mensaje corto", "Say where you go and how you go, and write a short message", "Dizer aonde você vai e como vai, e escrever uma mensagem curta"),
    repaso: [
      t("el mercado · el parque · la farmacia · el cine · la estación", "the market · the park · the pharmacy · the cinema · the station", "o mercado · o parque · a farmácia · o cinema · a estação"),
      t("voy al mercado · voy a la farmacia (a + el = al)", "I go to the market · I go to the pharmacy (a + el = al)", "vou ao mercado · vou à farmácia (a + el = al)"),
      t("voy en bus · en metro · en bici · en taxi · a pie", "I go by bus · by underground · by bike · by taxi · on foot", "vou de ônibus · de metrô · de bicicleta · de táxi · a pé"),
      t("voy · vas · va · vamos · van", "I go · you go · he/she goes · we go · they go", "vou · vai · vai · vamos · vão"),
      t("voy a comprar pan · vamos a tomar un café", "I'm going to buy bread · we are going to have a coffee", "vou comprar pão · vamos tomar um café")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca los lugares y los transportes.", "Find the places and the transport words.", "Ache os lugares e os transportes."),
        items: [
          { k: "mercado", g: t("donde compras fruta y pan", "the market", "o mercado") },
          { k: "parque", g: t("un lugar con árboles y pasto", "the park", "o parque") },
          { k: "farmacia", g: t("donde compras medicinas", "the pharmacy", "a farmácia") },
          { k: "cine", g: t("donde ves películas", "the cinema", "o cinema") },
          { k: "estación", g: t("donde sale el tren o el metro", "the station", "a estação") },
          { k: "bus", g: t("un carro grande con muchas personas", "the bus", "o ônibus") },
          { k: "metro", g: t("el tren de la ciudad", "the underground / subway", "o metrô") },
          { k: "bici", g: t("tiene dos ruedas y pedales", "the bike", "a bicicleta") },
          { k: "taxi", g: t("un carro al que pagas por el viaje", "the taxi", "o táxi") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Qué palabra va aquí: «al / a la», «en» o «a»? Pon cada frase en su caja.", "Which word goes here: «al / a la», «en» or «a»? Put each sentence in its box.", "Que palavra vai aqui: «al / a la», «en» ou «a»? Coloque cada frase na sua caixa."),
        grupos: [t("al / a la (un lugar)", "al / a la (a place)", "al / a la (um lugar)"), t("en (un transporte)", "en (transport)", "en (um transporte)"), t("a (a pie · voy a + verbo)", "a (a pie · voy a + verb)", "a (a pie · voy a + verbo)")],
        items: [
          { p: "Voy ___ mercado.", k: 0, e: t("a + el = al.", "a + el = al.", "a + el = al."), h: t("¿Es un lugar?", "Is it a place?", "É um lugar?") },
          { p: "Voy ___ metro.", k: 1, e: t("Con transporte: en.", "With transport: en.", "Com transporte: en."), h: t("¿Es un transporte?", "Is it transport?", "É um transporte?") },
          { p: "Voy ___ pie.", k: 2, e: t("«a pie» no cambia.", "«a pie» never changes.", "«a pie» não muda."), h: t("Caminando.", "Walking.", "Caminhando.") },
          { p: "Vamos ___ farmacia.", k: 0, e: t("la farmacia → a la.", "la farmacia → a la.", "la farmacia → a la."), h: t("¿Es un lugar?", "Is it a place?", "É um lugar?") },
          { p: "Voy ___ comprar pan.", k: 2, e: t("voy A + verbo.", "voy A + verb.", "voy A + verbo."), h: t("Después viene un verbo.", "A verb comes next.", "Depois vem um verbo.") },
          { p: "Ella va ___ taxi.", k: 1, e: t("Con transporte: en.", "With transport: en.", "Com transporte: en."), h: t("¿Es un transporte?", "Is it transport?", "É um transporte?") },
          { p: "Tú vas ___ cine.", k: 0, e: t("el cine → al.", "el cine → al.", "el cine → al."), h: t("¿Es un lugar?", "Is it a place?", "É um lugar?") },
          { p: "Voy ___ bici.", k: 1, e: t("Con transporte: en.", "With transport: en.", "Com transporte: en."), h: t("¿Es un transporte?", "Is it transport?", "É um transporte?") }
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige la frase correcta.", "Choose the correct sentence.", "Escolha a frase correta."),
        items: [
          { p: "«I go to the park» → ___", o: ["Voy al parque.", "Voy a el parque.", "Voy en el parque."], k: 0, e: t("a + el = al.", "a + el = al.", "a + el = al."), h: t("Un lugar: a + el.", "A place: a + el.", "Um lugar: a + el.") },
          { p: "«I go by bus» → ___", o: ["Voy por bus.", "Voy en bus.", "Voy a bus."], k: 1, e: t("Con transporte: en.", "With transport: en.", "Com transporte: en."), h: t("Transporte: en.", "Transport: en.", "Transporte: en.") },
          { p: "«We go on foot» → ___", o: ["Vamos en pie.", "Vamos a pie.", "Vamos por pie."], k: 1, e: t("«a pie» no cambia.", "«a pie» never changes.", "«a pie» não muda."), h: t("Es una expresión fija.", "It is a fixed phrase.", "É uma expressão fixa.") },
          { p: "«I’m going to buy bread» → ___", o: ["Voy comprar pan.", "Voy a comprar pan.", "Voy a compro pan."], k: 1, e: t("voy a + infinitivo.", "voy a + infinitive.", "voy a + infinitivo."), h: t("Voy A + verbo.", "Voy A + verb.", "Voy A + verbo.") },
          { p: "Ella ___ a la farmacia.", o: ["voy", "va", "vas"], k: 1, e: t("ella → va.", "ella → va.", "ella → va."), h: t("Mira «ella».", "Look at «ella».", "Olhe o «ella».") },
          { p: "Nosotros ___ al cine en metro.", o: ["vamos", "van", "voy"], k: 0, e: t("nosotros → vamos.", "nosotros → vamos.", "nosotros → vamos."), h: t("Mira «nosotros».", "Look at «nosotros».", "Olhe o «nosotros».") },
          { p: "Tú ___ al mercado en bici.", o: ["va", "vas", "voy"], k: 1, e: t("tú → vas.", "tú → vas.", "tú → vas."), h: t("Mira «tú».", "Look at «tú».", "Olhe o «tú».") },
          { p: "«She goes to the station» → ___", o: ["Ella va a la estación.", "Ella va al estación.", "Ella va en la estación."], k: 0, e: t("la estación → a la.", "la estación → a la.", "la estación → a la."), h: t("«Estación» es «la».", "«Estación» is «la».", "«Estación» é «la».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa. Cuidado con las tildes.", "Write the full sentence. Watch the accents.", "Escreva a frase completa. Cuidado com os acentos."),
        items: [
          { p: "yo · el mercado · a pie", k: ["Voy al mercado a pie.", "Voy a pie al mercado."], e: t("yo → voy; a + el = al.", "yo → voy; a + el = al.", "yo → voy; a + el = al."), h: t("Voy al…", "Voy al…", "Voy al…") },
          { p: "tú · la farmacia · en bus", k: ["Vas a la farmacia en bus.", "Vas en bus a la farmacia."], e: t("tú → vas; la farmacia → a la.", "tú → vas; la farmacia → a la.", "tú → vas; la farmacia → a la."), h: t("Vas a la…", "Vas a la…", "Vas a la…") },
          { p: "ella · el parque · en bici", k: ["Ella va al parque en bici.", "Va al parque en bici.", "Ella va en bici al parque."], e: t("ella → va.", "ella → va.", "ella → va."), h: t("Ella va al…", "Ella va al…", "Ella va al…") },
          { p: "nosotros · el cine · en metro", k: ["Vamos al cine en metro.", "Nosotros vamos al cine en metro.", "Vamos en metro al cine."], e: t("nosotros → vamos.", "nosotros → vamos.", "nosotros → vamos."), h: t("Vamos al…", "Vamos al…", "Vamos al…") },
          { p: "yo · la estación · en taxi", k: ["Voy a la estación en taxi.", "Voy en taxi a la estación."], e: t("estación lleva tilde.", "estación has an accent.", "estación leva acento."), h: t("Voy a la…", "Voy a la…", "Voy a la…") },
          { p: "yo · comprar pan", k: ["Voy a comprar pan."], e: t("voy a + infinitivo.", "voy a + infinitive.", "voy a + infinitivo."), h: t("Voy a…", "Voy a…", "Voy a…") },
          { p: "nosotros · tomar un café", k: ["Vamos a tomar un café."], e: t("café lleva tilde.", "café has an accent.", "café leva acento."), h: t("Vamos a…", "Vamos a…", "Vamos a…") },
          { p: "tú · el cine · a pie", k: ["Vas al cine a pie.", "Vas a pie al cine."], e: t("tú → vas; a + el = al.", "tú → vas; a + el = al.", "tú → vas; a + el = al."), h: t("Vas al…", "Vas al…", "Vas al…") }
        ]
      }
    ],
    reto: {
      consigna: t("Una amiga te escribe: «Hoy voy al cine. ¿Y tú? ¿Adónde vas? ¿Cómo vas?». Respóndele.", "A friend writes: «Hoy voy al cine. ¿Y tú? ¿Adónde vas? ¿Cómo vas?». Reply to her.", "Uma amiga escreve: «Hoy voy al cine. ¿Y tú? ¿Adónde vas? ¿Cómo vas?». Responda a ela."),
      ruta: ["Hola. Hoy voy al / a la…", "Voy en… / Voy a pie.", "Voy a… (comprar, tomar…)"],
      lista: [
        t("Un lugar con «al» o «a la».", "A place with «al» or «a la».", "Um lugar com «al» ou «a la»."),
        t("Un transporte con «en» o «a pie».", "Transport with «en» or «a pie».", "Um transporte com «en» ou «a pie»."),
        t("Algo que vas a hacer con «voy a».", "Something you are going to do with «voy a».", "Algo que você vai fazer com «voy a».")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
