/* Práctica autónoma · A1 · ¿Qué haces por la mañana? (niños, apoyo en inglés)
   Tema y gramática del catálogo: la rutina del día; yo (-o) y él / ella (-a / -e); me → se; tener para la edad y el sueño */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-que-haces-por-la-manana"] = {
    tematica: "familia",
    objetivo: t("Contar mi día y el de otra persona: desayuno, desayuna", "Tell about my day and someone else's: desayuno, desayuna", "Contar o meu dia e o de outra pessoa: desayuno, desayuna"),
    repaso: [
      t("Por la mañana me levanto.", "In the morning I get up.", "De manhã eu me levanto."),
      t("Desayuno pan con huevo.", "I have bread and an egg for breakfast.", "Tomo café da manhã com pão e ovo."),
      t("Me cepillo los dientes.", "I brush my teeth.", "Escovo os dentes."),
      t("Voy al colegio en bus.", "I go to school by bus.", "Vou para a escola de ônibus."),
      t("Por la tarde juego al fútbol.", "In the afternoon I play football.", "À tarde eu jogo futebol."),
      t("Hago la tarea.", "I do my homework.", "Faço a lição de casa."),
      t("Por la noche ceno con mi familia.", "At night I have dinner with my family.", "À noite eu janto com a minha família."),
      t("Duermo mucho.", "I sleep a lot.", "Durmo muito.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada frase con su significado.", "Match each phrase with its meaning.", "Ligue cada frase ao seu significado."),
        pares: [
          ["me levanto", t("me levanto", "I get up", "eu me levanto")],
          ["desayuno", t("desayuno", "I have breakfast", "tomo café da manhã")],
          ["me cepillo los dientes", t("me cepillo los dientes", "I brush my teeth", "escovo os dentes")],
          ["voy al colegio", t("voy al colegio", "I go to school", "vou para a escola")],
          ["hago la tarea", t("hago la tarea", "I do my homework", "faço a lição de casa")],
          ["ceno", t("ceno", "I have dinner", "janto")],
          ["duermo", t("duermo", "I sleep", "durmo")],
          ["por la noche", t("por la noche", "at night", "à noite")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la palabra que va.", "Tap the word that fits.", "Toque a palavra certa."),
        items: [
          { p: "Yo ___ pan con huevo.", g: g("I have bread and an egg for breakfast.", "Eu tomo café da manhã com pão e ovo."), o: ["desayuno", "desayuna"], k: 0,
            e: t("Con yo, el verbo termina en -o.", "With yo, the verb ends in -o.", "Com yo, o verbo termina em -o."),
            h: t("yo → -o", "yo → -o", "yo → -o") },
          { p: "Sami ___ al colegio en bus.", g: g("Sami goes to school by bus.", "O Sami vai para a escola de ônibus."), o: ["voy", "va"], k: 1,
            e: t("Para Sami: va. Con yo: voy.", "For Sami: va. With yo: voy.", "Para o Sami: va. Com yo: voy."),
            h: t("Sami → va", "Sami → va", "Sami → va") },
          { p: "Por la mañana, Sami ___ levanta.", g: g("In the morning, Sami gets up.", "De manhã, o Sami se levanta."), o: ["me", "se"], k: 1,
            e: t("Para Sami: se levanta.", "For Sami: se levanta.", "Para o Sami: se levanta."),
            h: t("me → se", "me → se", "me → se") },
          { p: "Yo ___ los dientes.", g: g("I brush my teeth.", "Eu escovo os dentes."), o: ["me cepillo", "cepillo"], k: 0,
            e: t("Falta me: me cepillo.", "Add me: me cepillo.", "Falta o me: me cepillo."),
            h: t("me + -o", "me + -o", "me + -o") },
          { p: "Sami ___ mucho.", g: g("Sami sleeps a lot.", "O Sami dorme muito."), o: ["duermo", "duerme"], k: 1,
            e: t("Para Sami: -e, duerme.", "For Sami: -e, duerme.", "Para o Sami: -e, duerme."),
            h: t("Sami → -e", "Sami → -e", "Sami → -e") },
          { p: "Yo ___ diez años.", g: g("I am ten years old.", "Eu tenho dez anos."), o: ["soy", "tengo"], k: 1,
            e: t("La edad va con tener: tengo diez años.", "Age goes with tener: tengo diez años (not «soy»).", "A idade vai com tener, como em português: tengo diez años."),
            h: t("tener", "tener", "tener") },
          { p: "Por la noche ___ sueño.", g: g("At night I am sleepy.", "À noite eu estou com sono."), o: ["soy", "tengo"], k: 1,
            e: t("El sueño va con tener: tengo sueño.", "Sleepy = tengo sueño, with tener.", "«Estou com sono» = tengo sueño, com tener."),
            h: t("tener", "tener", "tener") },
          { p: "El bus ___ amarillo.", g: g("The bus is yellow.", "O ônibus é amarelo."), o: ["tiene", "es"], k: 1,
            e: t("El color va con ser: es amarillo.", "Colour goes with ser: es amarillo.", "A cor vai com ser: es amarillo."),
            h: t("color → es", "colour → es", "cor → es") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo para Sami.", "Write the verb for Sami.", "Escreva o verbo para o Sami."),
        items: [
          { p: "Sami ___ pan con huevo. (desayunar)", g: g("Sami has bread and an egg for breakfast.", "O Sami toma café da manhã com pão e ovo."), k: ["desayuna"],
            e: t("Para Sami: -a, desayuna.", "For Sami: -a, desayuna.", "Para o Sami: -a, desayuna."),
            h: t("d _ _ _ _ _ n a", "d _ _ _ _ _ n a", "d _ _ _ _ _ n a") },
          { p: "Por la tarde, Sami ___ al fútbol. (jugar)", g: g("In the afternoon, Sami plays football.", "À tarde, o Sami joga futebol."), k: ["juega"],
            e: t("Jugar cambia u → ue: juega.", "Jugar changes u → ue: juega.", "Jugar muda u → ue: juega."),
            h: t("j _ _ g a", "j _ _ g a", "j _ _ g a") },
          { p: "Después, Sami ___ la tarea. (hacer)", g: g("Then Sami does his homework.", "Depois, o Sami faz a lição de casa."), k: ["hace"],
            e: t("Hacer: hago → hace.", "Hacer: hago → hace.", "Hacer: hago → hace."),
            h: t("h _ _ e", "h _ _ e", "h _ _ e") },
          { p: "Por la noche, Sami ___ con su familia. (cenar)", g: g("At night, Sami has dinner with his family.", "À noite, o Sami janta com a família."), k: ["cena"],
            e: t("Para Sami: cena.", "For Sami: cena.", "Para o Sami: cena («cena» é o jantar)."),
            h: t("c _ n a", "c _ n a", "c _ n a") },
          { p: "Sami ___ al colegio en bus. (ir)", g: g("Sami goes to school by bus.", "O Sami vai para a escola de ônibus."), k: ["va"],
            e: t("Ir: voy → va.", "Ir: voy → va.", "Ir: voy → va."),
            h: t("v _", "v _", "v _") },
          { p: "Sami ___ mucho. (dormir)", g: g("Sami sleeps a lot.", "O Sami dorme muito."), k: ["duerme"],
            e: t("Dormir cambia o → ue: duerme.", "Dormir changes o → ue: duerme.", "Dormir muda o → ue: duerme."),
            h: t("d _ _ r m e", "d _ _ r m e", "d _ _ r m e") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "Por la mañana me levanto.", g: g("In the morning I get up.", "De manhã eu me levanto."),
            e: t("Por la mañana + me levanto.", "Por la mañana + me levanto.", "Por la mañana + me levanto."),
            h: t("Empieza con Por la mañana.", "Start with Por la mañana.", "Comece com Por la mañana.") },
          { k: "Voy al colegio en bus.", g: g("I go to school by bus.", "Vou para a escola de ônibus."),
            e: t("Voy al colegio + en + bus.", "Voy al colegio + en + bus.", "Voy al colegio + en + bus."),
            h: t("Empieza con Voy.", "Start with Voy.", "Comece com Voy.") },
          { k: "Sami se cepilla los dientes.", g: g("Sami brushes his teeth.", "O Sami escova os dentes."),
            e: t("Sami + se cepilla + los dientes.", "Sami + se cepilla + los dientes.", "Sami + se cepilla + los dientes."),
            h: t("Termina con dientes.", "It ends with dientes.", "Termina com dientes.") },
          { k: "Por la noche ceno con mi familia.", g: g("At night I have dinner with my family.", "À noite eu janto com a minha família."),
            e: t("Por la noche + ceno + con mi familia.", "Por la noche + ceno + con mi familia.", "Por la noche + ceno + con mi familia."),
            h: t("Termina con familia.", "It ends with familia.", "Termina com familia.") },
          { k: "Valentina cruza el río a pie.", g: g("Valentina crosses the river on foot.", "A Valentina atravessa o rio a pé."),
            e: t("Valentina + cruza + el río + a pie.", "Valentina + cruza + el río + a pie.", "Valentina + cruza + el río + a pie."),
            h: t("Empieza con Valentina.", "Start with Valentina.", "Comece com Valentina.") },
          { k: "Tengo diez años y tengo sueño.", g: g("I am ten and I am sleepy.", "Tenho dez anos e estou com sono."),
            e: t("La edad y el sueño van con tener.", "Age and being sleepy go with tener.", "Idade e sono vão com tener."),
            h: t("Empieza con Tengo diez.", "Start with Tengo diez.", "Comece com Tengo diez.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cambia la frase de yo a Sami.", "Change the sentence from yo to Sami.", "Mude a frase de yo para Sami."),
        items: [
          { p: "Me levanto. → Sami…", k: ["Sami se levanta.", "Se levanta."],
            e: t("me → se, -o → -a: Sami se levanta.", "me → se, -o → -a: Sami se levanta.", "me → se, -o → -a: Sami se levanta."),
            h: t("Sami se…", "Sami se…", "Sami se…") },
          { p: "Desayuno. → Sami…", k: ["Sami desayuna.", "Desayuna."],
            e: t("Sami desayuna.", "Sami desayuna.", "Sami desayuna."),
            h: t("-o → -a", "-o → -a", "-o → -a") },
          { p: "Voy al colegio. → Sami…", k: ["Sami va al colegio.", "Va al colegio."],
            e: t("voy → va: Sami va al colegio.", "voy → va: Sami va al colegio.", "voy → va: Sami va al colegio."),
            h: t("Sami va…", "Sami va…", "Sami va…") },
          { p: "Hago la tarea. → Sami…", k: ["Sami hace la tarea.", "Hace la tarea."],
            e: t("hago → hace.", "hago → hace.", "hago → hace."),
            h: t("Sami hace…", "Sami hace…", "Sami hace…") },
          { p: "Duermo mucho. → Sami…", k: ["Sami duerme mucho.", "Duerme mucho."],
            e: t("duermo → duerme.", "duermo → duerme.", "duermo → duerme."),
            h: t("-o → -e", "-o → -e", "-o → -e") },
          { p: "Juego al fútbol. → Sami…", k: ["Sami juega al fútbol.", "Juega al fútbol."],
            e: t("juego → juega.", "juego → juega.", "juego → juega."),
            h: t("Sami juega…", "Sami juega…", "Sami juega…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe tu día: qué haces por la mañana, por la tarde y por la noche.", "Write about your day: what you do in the morning, in the afternoon and at night.", "Escreva sobre o seu dia: o que você faz de manhã, à tarde e à noite."),
      ruta: ["Por la mañana me levanto y…", "Voy al colegio en…", "Por la tarde…", "Por la noche ceno y…"],
      lista: [
        t("Tiene por la mañana, por la tarde y por la noche.", "It has por la mañana, por la tarde and por la noche.", "Tem por la mañana, por la tarde e por la noche."),
        t("Los verbos de yo terminan en -o: desayuno, voy, duermo.", "The yo verbs end in -o: desayuno, voy, duermo.", "Os verbos com yo terminam em -o: desayuno, voy, duermo."),
        t("Tiene me levanto o me cepillo, con me.", "It has me levanto or me cepillo, with me.", "Tem me levanto ou me cepillo, com me.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
