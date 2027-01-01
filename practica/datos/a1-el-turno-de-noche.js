/* Práctica autónoma · A1 · El turno de noche (adultos · G8 verbos reflexivos) · estilo libro (dic. 2026)
   Crucigrama de la rutina, empareja (situación y acción), mezcla de foto / sí o no / chat / armar, transforma (yo → él) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { sueno: U("1758611970242-0500758596a8"), manos: U("1513844316321-dd2466411c4c"), ventana: U("1741202138198-b3d676656f7c") };
  var A = {
    sueno: t("Un hombre joven bosteza en un sofá", "A young man yawns on a sofa", "Um homem jovem boceja num sofá"),
    manos: t("Las manos de un panadero hacen panes", "A baker's hands shape bread rolls", "As mãos de um padeiro fazem pães"),
    ventana: t("Una persona se estira frente a una ventana", "A person stretches in front of a window", "Uma pessoa se espreguiça diante de uma janela")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-el-turno-de-noche"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás contar tu día con verbos como «me levanto», «me baño» y «me acuesto», y preguntar a otra persona por el suyo.", "By the end, you'll be able to describe your day with verbs like «me levanto», «me baño» and «me acuesto», and ask someone else about theirs.", "Ao terminar, você conseguirá contar o seu dia com verbos como «me levanto», «me baño» e «me acuesto», e perguntar a outra pessoa pelo dela."),
    repaso: [
      t("me levanto, te levantas, se levanta", "I get up, you get up, he/she gets up", "eu me levanto, você se levanta, ele se levanta"),
      t("nos levantamos, se levantan", "we get up, they get up", "nós nos levantamos, eles se levantam"),
      t("Me baño y me visto.", "I take a shower and get dressed.", "Eu tomo banho e me visto."),
      t("Me lavo las manos. · Me cepillo los dientes.", "I wash my hands. · I brush my teeth.", "Eu lavo as mãos. · Eu escovo os dentes."),
      t("¿Te acuestas temprano o tarde?", "Do you go to bed early or late?", "Você se deita cedo ou tarde?")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la rutina.", "Complete the routine crossword.", "Complete as palavras cruzadas da rotina."),
        items: [
          { k: "panadero", c: "La persona que hace el pan." },
          { k: "horno", c: "Aquí se hace el pan. Está muy caliente." },
          { k: "temprano", c: "En las primeras horas del día." },
          { k: "turno", c: "Las horas de trabajo: el … de noche." },
          { k: "gorra", c: "La llevas en la cabeza." },
          { k: "manos", c: "Antes de comer, te lavas las…" },
          { k: "dientes", c: "Después de comer, te cepillas los…" },
          { k: "tarde", c: "No es temprano." }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada situación con su acción.", "Match each situation with its action.", "Una cada situação com a sua ação."),
        pares: [
          ["Abro los ojos.", m("Me despierto.")],
          ["Salgo de la cama.", m("Me levanto.")],
          ["Antes de comer.", m("Me lavo las manos.")],
          ["Busco mi ropa.", m("Me visto.")],
          ["Después de comer.", m("Me cepillo los dientes.")],
          ["Voy a la cama.", m("Me acuesto.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.manos, alt: A.manos, p: "Un panadero hace el pan.", k: 0, e: t("Sí: son las manos de un panadero.", "Yes: they are a baker's hands.", "Sim: são as mãos de um padeiro.") },
          { tipo: "dialogo", l: [["Dani", "¿Te levantas temprano?"], ["Julio", "No. ___ levanto en la tarde."]], o: [m("Se"), m("Te"), m("Me")], k: 2, e: t("Con «yo»: me levanto.", "With «yo»: me levanto.", "Com «yo»: me levanto.") },
          { tipo: "foto", p: "Está en el sofá y quiere dormir.", f: [F.manos, F.sueno, F.ventana], alt: [A.manos, A.sueno, A.ventana], k: 1, e: t("El hombre del sofá abre mucho la boca.", "The man on the sofa is yawning.", "O homem do sofá está bocejando.") },
          { tipo: "ordena", p: t("Di que te acuestas tarde.", "Say that you go to bed late.", "Diga que você se deita tarde."), k: "Me acuesto tarde.", x: ["se", "acuesta"], e: t("Con «yo»: me acuesto.", "With «yo»: me acuesto.", "Com «yo»: me acuesto.") },
          { tipo: "dialogo", l: [["Julio", "¿Dani ya está en la cama?"], ["Mamá", "Sí. ___ acuesta temprano."]], o: [m("Se"), m("Me"), m("Nos")], k: 0, e: t("Con «él»: se acuesta.", "With «él»: se acuesta.", "Com «él»: se acuesta.") },
          { tipo: "vf", f: F.ventana, alt: A.ventana, p: "La persona de la foto se acuesta.", k: 1, e: t("No: se levanta.", "No: the person is getting up.", "Não: a pessoa se levanta.") },
          { tipo: "ordena", p: t("Pregunta a un amigo si se baña en la noche.", "Ask a friend if they shower at night.", "Pergunte a um amigo se ele toma banho à noite."), k: "¿Te bañas en la noche?", x: ["me", "baño"], e: t("Con «tú»: te bañas.", "With «tú»: te bañas.", "Com «tú»: te bañas.") },
          { tipo: "dialogo", l: [["Dani", "¿La abuela y tú madrugan?"], ["Mamá", "Sí, ___ levantamos temprano."]], o: [m("se"), m("nos"), m("te")], k: 1, e: t("Con «nosotros»: nos levantamos.", "With «nosotros»: nos levantamos.", "Com «nosotros»: nos levantamos.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe el verbo en su forma.", "Verb gym. Write the verb in its form.", "Academia de verbos. Escreva o verbo na sua forma."),
        items: [
          { p: "(levantarse) Yo me ___ tarde.", k: ["levanto"], e: m("yo → me levanto") },
          { p: "(bañarse) Dani se ___ en la mañana.", k: ["baña"], e: m("él → se baña") },
          { p: "(despertarse) Yo me ___ en la tarde.", k: ["despierto"], e: m("yo → me despierto") },
          { p: "(acostarse) Tú te ___ temprano.", k: ["acuestas"], e: m("tú → te acuestas") },
          { p: "(lavarse) Tú te ___ las manos.", k: ["lavas"], e: m("tú → te lavas") },
          { p: "(cepillarse) Yo me ___ los dientes.", k: ["cepillo"], e: m("yo → me cepillo") },
          { p: "(ponerse) Julio se ___ la gorra.", k: ["pone"], e: m("él → se pone") },
          { p: "(vestirse) Yo me ___ para trabajar.", k: ["visto"], e: m("yo → me visto") }
        ]
      },
      {
        tipo: "oir",
        consigna: t("Una mujer cuenta su día. Escucha y responde.", "A woman talks about her day. Listen and answer.", "Uma mulher conta o seu dia. Ouça e responda."),
        audio: {
          src: "assets/audio/rutina-diaria.mp3", dur: 27,
          de: "https://laits.utexas.edu/spe/vid/beg15ex.html",
          dice: "Mis actividades diarias siempre incluyen más o menos las mismas cosas. Me despierto a eso de las seis y media de la mañana. Desayuno y voy a la universidad. Después regreso a casa y estudio toda la tarde. Ceno alrededor de las ocho de la noche. Veo los noticieros y me duermo."
        },
        items: [
          { p: t("¿A qué hora se despierta?", "What time does she wake up?", "A que horas ela acorda?"), o: ["A las 7:30", "A las 6:30", "A las 6:00"], k: 1, seg: 7,
            e: t("Dice: «Me despierto a eso de las seis y media». «A eso de» es más o menos a esa hora.", "She says: «Me despierto a eso de las seis y media». «A eso de» means around that time.", "Ela diz: «Me despierto a eso de las seis y media». «A eso de» é mais ou menos a essa hora."),
            h: t("Escucha el número después de «me despierto».", "Listen for the number after «me despierto».", "Ouça o número depois de «me despierto».") },
          { p: t("¿Qué hace antes de ir a la universidad?", "What does she do before going to the university?", "O que ela faz antes de ir à universidade?"), o: ["Desayuna", "Estudia", "Se baña"], k: 0, seg: 12,
            e: t("Dice: «Desayuno y voy a la universidad».", "She says: «Desayuno y voy a la universidad».", "Ela diz: «Desayuno y voy a la universidad»."),
            h: t("Es una comida.", "It is a meal.", "É uma refeição.") },
          { p: t("¿Dónde pasa la tarde?", "Where does she spend the afternoon?", "Onde ela passa a tarde?"), o: ["En el trabajo", "En la universidad", "En su casa"], k: 2, seg: 15.6,
            e: t("Dice: «Regreso a casa y estudio toda la tarde».", "She says: «Regreso a casa y estudio toda la tarde».", "Ela diz: «Regreso a casa y estudio toda la tarde»."),
            h: t("Después de la universidad, ella regresa. ¿A dónde?", "After the university, she goes back. Where?", "Depois da universidade, ela volta. Para onde?") },
          { p: t("¿Qué hace más o menos a las ocho de la noche?", "What does she do at about eight in the evening?", "O que ela faz por volta das oito da noite?"), o: ["Se acuesta", "Cena", "Estudia"], k: 1, seg: 20.4,
            e: t("Dice: «Ceno alrededor de las ocho de la noche». Cenar es comer en la noche.", "She says: «Ceno alrededor de las ocho de la noche». «Cenar» is to have dinner.", "Ela diz: «Ceno alrededor de las ocho de la noche». «Cenar» é jantar."),
            h: t("Escucha el verbo antes de «alrededor de las ocho».", "Listen for the verb before «alrededor de las ocho».", "Ouça o verbo antes de «alrededor de las ocho».") },
          { p: t("¿Qué hace antes de dormirse?", "What does she do before falling asleep?", "O que ela faz antes de dormir?"), o: ["Ve las noticias", "Lee un libro", "Lava los platos"], k: 0, seg: 24,
            e: t("Dice: «Veo los noticieros y me duermo». El noticiero es el programa de noticias.", "She says: «Veo los noticieros y me duermo». «El noticiero» is the news programme.", "Ela diz: «Veo los noticieros y me duermo». «El noticiero» é o telejornal."),
            h: t("Usa el televisor.", "She uses the TV.", "Ela usa a televisão.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cuenta el día de Julio. Cambia «me» por «se».", "Describe Julio's day. Change «me» to «se».", "Conte o dia de Julio. Troque «me» por «se»."),
        items: [
          { p: "Julio: «Me despierto en la tarde».", k: V("Julio se despierta en la tarde."), e: t("me despierto → se despierta", "me despierto → se despierta", "me despierto → se despierta"), h: t("Julio se desp…", "Julio se desp…", "Julio se desp…") },
          { p: "Julio: «Me levanto tarde».", k: V("Julio se levanta tarde."), e: t("me levanto → se levanta", "me levanto → se levanta", "me levanto → se levanta"), h: t("Julio se lev…", "Julio se lev…", "Julio se lev…") },
          { p: "Julio: «Me baño con agua fría».", k: V("Julio se baña con agua fría."), e: t("me baño → se baña", "me baño → se baña", "me baño → se baña"), h: t("Julio se b…", "Julio se b…", "Julio se b…") },
          { p: "Julio: «Me lavo las manos».", k: V("Julio se lava las manos."), e: t("me lavo → se lava", "me lavo → se lava", "me lavo → se lava"), h: t("Julio se l…", "Julio se l…", "Julio se l…") },
          { p: "Julio: «Me pongo el delantal».", k: V("Julio se pone el delantal."), e: t("me pongo → se pone", "me pongo → se pone", "me pongo → se pone"), h: t("Julio se p…", "Julio se p…", "Julio se p…") },
          { p: "Julio: «Me cepillo los dientes».", k: V("Julio se cepilla los dientes."), e: t("me cepillo → se cepilla", "me cepillo → se cepilla", "me cepillo → se cepilla"), h: t("Julio se cep…", "Julio se cep…", "Julio se cep…") },
          { p: "Julio: «Me acuesto en la mañana».", k: V("Julio se acuesta en la mañana."), e: t("me acuesto → se acuesta", "me acuesto → se acuesta", "me acuesto → se acuesta"), h: t("Julio se ac…", "Julio se ac…", "Julio se ac…") },
          { p: "Julio: «Me visto para trabajar».", k: V("Julio se viste para trabajar."), e: t("me visto → se viste", "me visto → se viste", "me visto → se viste"), h: t("Julio se v…", "Julio se v…", "Julio se v…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta tu día a un amigo: cuándo te levantas, qué haces después y cuándo te acuestas. Pero esta semana trabajas de noche: di también qué cambia en tu día. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tell a friend about your day: when you get up, what you do next and when you go to bed. But this week you work at night: also say what changes in your day. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte o seu dia a um amigo: quando você se levanta, o que faz depois e quando se deita. Mas esta semana você trabalha de noite: diga também o que muda no seu dia. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Me levanto… Después me…", "Me acuesto…", "Esta semana trabajo de noche: me levanto… y me acuesto…"],
      lista: [
        t("Cuándo te levantas y qué haces después: «me levanto», «me baño».", "When you get up and what you do next: «me levanto», «me baño».", "Quando você se levanta e o que faz depois: «me levanto», «me baño»."),
        t("Cuándo te acuestas: «me acuesto».", "When you go to bed: «me acuesto».", "Quando você se deita: «me acuesto»."),
        t("Qué cambia esta semana con el turno de noche.", "What changes this week with the night shift.", "O que muda esta semana com o turno da noite.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
