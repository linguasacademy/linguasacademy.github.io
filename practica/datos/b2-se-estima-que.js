/* Práctica autónoma · B2 · Se estima que… (adultos · S30 resumir una noticia con pasiva e impersonales) · estilo libro (dic. 2026)
   Une titular y versión impersonal, clasifica dato / fuente / opinión, mezcla de foto / sí o no / chat / armar, transforma (activa → pasiva o «se») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { grupo: U("1763878493898-d2da33dbc1ff"), uno: U("1712642421888-b3de5073231f"), lector: U("1770215963118-f6df758b2968"), dos: U("1714825538315-c8e648adf846") };
  var A = {
    grupo: t("Un grupo de hipopótamos en un río; al fondo, edificios", "A group of hippos in a river, with buildings behind", "Um grupo de hipopótamos num rio; ao fundo, prédios"),
    uno: t("Un hipopótamo mira de frente con medio cuerpo en el agua", "A hippo faces the camera, half in the water", "Um hipopótamo olha de frente com metade do corpo na água"),
    lector: t("Un hombre lee el periódico en un café", "A man reads the newspaper in a café", "Um homem lê o jornal num café"),
    dos: t("Dos hipopótamos nadan en un río entre rocas", "Two hippos swim in a river among rocks", "Dois hipopótamos nadam num rio entre pedras")
  };

  (window.PRACTICA = window.PRACTICA || {})["b2-se-estima-que"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "noticias",
    objetivo: t("Al terminar, podrás resumir una noticia con la pasiva y el «se», citar la fuente y separar los datos de las opiniones.", "By the end, you'll be able to summarise a news story with the passive and «se», cite the source and separate facts from opinions.", "Ao terminar, você conseguirá resumir uma notícia com a passiva e o «se», citar a fonte e separar os dados das opiniões."),
    repaso: [
      t("Se estima que hay unos 169 hipopótamos.", "It is estimated that there are about 169 hippos.", "Estima-se que há uns 169 hipopótamos."),
      t("La especie fue declarada invasora.", "The species was declared invasive.", "A espécie foi declarada invasora."),
      t("Según el Ministerio, desplazan al manatí.", "According to the Ministry, they displace the manatee.", "Segundo o Ministério, eles deslocam o peixe-boi."),
      t("Se presentó un plan con tres medidas.", "A plan with three measures was presented.", "Foi apresentado um plano com três medidas."),
      t("En resumen, no se actuó a tiempo.", "In short, nobody acted in time.", "Em resumo, não se agiu a tempo.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada titular con la misma noticia en pasiva o con «se».", "Match each headline with the same story in the passive or with «se».", "Ligue cada manchete com a mesma notícia na passiva ou com «se»."),
        pares: [
          ["Los médicos curan a un delfín", m("Un delfín fue curado")],
          ["Cerraron dos museos", m("Se cerraron dos museos")],
          ["Calculan que hay 169 animales", m("Se estima que hay 169 animales")],
          ["Venden la casa más antigua", m("Se vende la casa más antigua")],
          ["El Congreso aprobó la ley", m("La ley fue aprobada")],
          ["Descubrieron una rana nueva", m("Se descubrió una rana nueva")],
          ["Unos estudiantes encuentran una tortuga", m("Una tortuga fue encontrada")],
          ["Cancelan el concierto", m("Se cancela el concierto")]
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Es un dato, una fuente o una opinión? Pon cada frase en su grupo.", "Is it a fact, a source or an opinion? Put each phrase in its group.", "É um dado, uma fonte ou uma opinião? Coloque cada frase no seu grupo."),
        grupos: [t("Un dato", "A fact", "Um dado"), t("La fuente", "The source", "A fonte"), t("Una opinión", "An opinion", "Uma opinião")],
        items: [
          { p: "En 2026 ya eran más de 200.", k: 0, e: t("Se puede comprobar con números.", "It can be checked with numbers.", "Dá para comprovar com números.") },
          { p: "Según el Ministerio de Ambiente…", k: 1, e: t("Dice quién da la información.", "It says who gives the information.", "Diz quem dá a informação.") },
          { p: "Es la única salida.", k: 2, e: t("Es lo que alguien piensa.", "It's what someone thinks.", "É o que alguém pensa.") },
          { p: "Cada operación costaba unos 40 millones.", k: 0, e: t("Es una cifra.", "It's a figure.", "É uma cifra.") },
          { p: "De acuerdo con los científicos…", k: 1, e: t("Dice de dónde sale el dato.", "It says where the fact comes from.", "Diz de onde vem o dado.") },
          { p: "Los animales no tienen la culpa.", k: 2, e: t("Es un juicio, no un hecho.", "It's a judgement, not a fact.", "É um juízo, não um fato.") },
          { p: "Llegaron en los años ochenta.", k: 0, e: t("Es un hecho con fecha.", "It's a fact with a date.", "É um fato com data.") },
          { p: "A mí me parece triste.", k: 2, e: t("Habla de lo que siente quien escribe.", "It's about what the writer feels.", "Fala do que sente quem escreve.") },
          { p: "Según El Colombiano…", k: 1, e: t("Es el periódico que lo publicó.", "It's the newspaper that published it.", "É o jornal que publicou.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.grupo, alt: A.grupo, p: "Los hipopótamos están cerca de una ciudad.", k: 0, e: t("Sí: al fondo hay edificios.", "Yes: there are buildings behind them.", "Sim: ao fundo há prédios.") },
          { tipo: "dialogo", l: [["Sara", "¿Cuántos hay en el río?"], ["Pedro", "___ que hay más de 200."]], o: [m("Se estima"), m("Se estiman"), m("Fue estimado")], k: 0, e: t("«Se estima que» va en singular.", "«Se estima que» is singular.", "«Se estima que» vai no singular.") },
          { tipo: "foto", p: "Alguien se entera de la noticia.", f: [F.dos, F.lector, F.uno], alt: [A.dos, A.lector, A.uno], k: 1, e: t("Lee el periódico.", "He's reading the newspaper.", "Ele lê o jornal.") },
          { tipo: "ordena", p: t("Dices que el plan fue presentado en 2023.", "You say the plan was presented in 2023.", "Você diz que o plano foi apresentado em 2023."), k: ["El plan fue presentado en 2023.", "En 2023 fue presentado el plan."], x: ["se", "presentó"], e: t("Ser + participio: fue presentado.", "Ser + participle: fue presentado.", "Ser + particípio: fue presentado.") },
          { tipo: "vf", f: F.uno, alt: A.uno, p: "El hipopótamo está fuera del agua.", k: 1, e: t("No: tiene medio cuerpo en el agua.", "No: half of its body is in the water.", "Não: tem metade do corpo na água.") },
          { tipo: "dialogo", l: [["Pedro", "¿Qué se decidió en 2026?"], ["Sara", "___ un protocolo para sacrificar a 80."]], o: [m("Se anunciaron"), m("Se anunció"), m("Fue anunciada")], k: 1, e: t("«Protocolo» es singular y masculino: se anunció.", "«Protocolo» is singular: se anunció.", "«Protocolo» é singular: se anunció.") },
          { tipo: "foto", p: "Dos animales nadan juntos entre rocas.", f: [F.lector, F.grupo, F.dos], alt: [A.lector, A.grupo, A.dos], k: 2, e: t("Son dos y hay rocas.", "There are two and there are rocks.", "São dois e há pedras.") },
          { tipo: "ordena", p: t("Dices que, según los científicos, desplazan al manatí.", "You say that, according to scientists, they displace the manatee.", "Você diz que, segundo os cientistas, eles deslocam o peixe-boi."), k: ["Según los científicos, desplazan al manatí.", "Desplazan al manatí, según los científicos."], x: ["fue", "estima"], e: t("La fuente va primero: según…", "The source goes first: según…", "A fonte vem primeiro: según…") },
          { tipo: "dialogo", l: [["Ana", "¿Y qué pasó con los animales de la hacienda?"], ["Luis", "Fueron ___ en 1993."]], o: [m("abandonado"), m("abandonadas"), m("abandonados")], k: 2, e: t("Los animales: masculino plural.", "Los animales: masculine plural.", "Los animales: masculino plural.") },
          { tipo: "vf", f: F.lector, alt: A.lector, p: "El hombre lee la noticia en el celular.", k: 1, e: t("No: lee un periódico de papel.", "No: he's reading a paper newspaper.", "Não: ele lê um jornal de papel.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe el titular en pasiva o con «se».", "Write the headline in the passive or with «se».", "Escreva a manchete na passiva ou com «se»."),
        items: [
          { p: "Esterilizaron veinte animales.", k: ["Se esterilizaron veinte animales.", "Se esterilizaron veinte animales", "Veinte animales fueron esterilizados.", "Veinte animales fueron esterilizados"], e: t("Plural: se esterilizaron.", "Plural: se esterilizaron.", "Plural: se esterilizaron."), h: t("Se…", "Se…", "Se…") },
          { p: "El Ministerio declaró invasora la especie.", k: ["La especie fue declarada invasora por el Ministerio.", "La especie fue declarada invasora por el Ministerio", "La especie fue declarada invasora.", "Se declaró invasora la especie.", "La especie fue declarada invasora"], e: t("Femenino: fue declarada.", "Feminine: fue declarada.", "Feminino: fue declarada."), h: t("La especie fue…", "La especie fue…", "La especie fue…") },
          { p: "Calculan que hay mil.", k: ["Se calcula que hay mil.", "Se calcula que hay mil", "Se estima que hay mil.", "Se estima que hay mil"], e: t("Con «que»: se calcula, en singular.", "With «que»: se calcula, singular.", "Com «que»: se calcula, no singular."), h: t("Se…", "Se…", "Se…") },
          { p: "Trasladaron dos hipopótamos.", k: ["Se trasladaron dos hipopótamos.", "Se trasladaron dos hipopótamos", "Dos hipopótamos fueron trasladados.", "Dos hipopótamos fueron trasladados"], e: t("Plural: se trasladaron.", "Plural: se trasladaron.", "Plural: se trasladaron."), h: t("Se…", "Se…", "Se…") },
          { p: "Los pescadores vieron un hipopótamo.", k: ["Un hipopótamo fue visto.", "Se vio un hipopótamo.", "Un hipopótamo fue visto por los pescadores.", "Un hipopótamo fue visto por los pescadores"], e: t("Participio irregular: visto.", "Irregular participle: visto.", "Particípio irregular: visto."), h: t("Un hipopótamo fue…", "Un hipopótamo fue…", "Un hipopótamo fue…") },
          { p: "Publicaron un estudio.", k: ["Se publicó un estudio.", "Se publicó un estudio", "Un estudio fue publicado.", "Un estudio fue publicado"], e: t("Singular: se publicó.", "Singular: se publicó.", "Singular: se publicó."), h: t("Se…", "Se…", "Se…") },
          { p: "Los niños pintaron el mural.", k: ["El mural fue pintado por los niños.", "El mural fue pintado.", "Se pintó el mural."], e: t("Masculino: fue pintado.", "Masculino: fue pintado.", "Masculino: fue pintado."), h: t("El mural fue…", "El mural fue…", "El mural fue…") },
          { p: "Creen que la medida es cara.", k: ["Se cree que la medida es cara.", "Se cree que la medida es cara"], e: t("Con «que»: se cree.", "With «que»: se cree.", "Com «que»: se cree."), h: t("Se…", "Se…", "Se…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo te pide que le resumas una noticia de tu país. Di de qué trata, da dos datos con la pasiva o con «se», cita la fuente y cierra con tu opinión. Pero justo antes de enviar ves que la noticia cambió: hay un dato nuevo. Corrige el resumen y explica qué cambió. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend asks you to summarise a news story from your country. Say what it's about, give two facts with the passive or «se», cite the source and close with your opinion. But just before sending it you see the story has changed: there's a new figure. Correct the summary and explain what changed. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo pede que você resuma uma notícia do seu país. Diga do que se trata, dê dois dados com a passiva ou com «se», cite a fonte e feche com a sua opinião. Mas logo antes de enviar você vê que a notícia mudou: há um dado novo. Corrija o resumo e explique o que mudou. Para terminar, diga em voz alta sem olhar o texto, como se contasse a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["La noticia trata de…", "Según…, …", "Se estima que… / … fue…", "Además, se…", "Pero hoy se anunció que…", "En resumen, … A mí me parece…"],
      lista: [
        t("De qué trata y la fuente: «según…».", "What it's about and the source: «según…».", "Do que se trata e a fonte: «según…»."),
        t("Dos datos con pasiva o «se»: «se estima que», «fue anunciado».", "Two facts with the passive or «se»: «se estima que», «fue anunciado».", "Dois dados com passiva ou «se»: «se estima que», «fue anunciado»."),
        t("El dato nuevo y qué cambió.", "The new figure and what changed.", "O dado novo e o que mudou."),
        t("Un cierre y tu opinión, separada de los datos.", "A closing line and your opinion, kept apart from the facts.", "Um fechamento e a sua opinião, separada dos dados.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
