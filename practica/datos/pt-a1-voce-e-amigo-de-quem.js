/* Práctica autónoma · Portugués A1 · Você é amigo de quem? (adultos · PT-G1 ser + de/do/da, PT-S1 presentarse) · contexto nuevo: el primer ensayo de un coro · estilo libro (ene. 2027) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["pt-a1-voce-e-amigo-de-quem"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "presentaciones",
    objetivo: t("Al terminar, podrás decir en portugués quién eres, de dónde eres y de quién eres amigo, y presentar a otra persona.", "By the end, you'll be able to say in Portuguese who you are, where you are from and whose friend you are, and introduce someone else.", "Ao terminar, você conseguirá dizer quem você é, de onde é e de quem é amigo, e apresentar outra pessoa."),
    repaso: [
      t("Preguntas a quién conoce esa persona y te contesta.", "Whose friend are you? · I am Rosa's friend.", "Você é amigo de quem? · Sou amigo da Rosa."),
      t("Preguntas el país o la ciudad y te contesta.", "Where are you from? · I am from Chile.", "De onde você é? · Sou do Chile."),
      t("Presentas a un hombre de la familia de Nara.", "This is Téo, Nara's cousin.", "Esse é o Téo, primo da Nara."),
      t("Presentas a una mujer que vive al lado de Igor.", "This is Nara, Igor's neighbour.", "Essa é a Nara, vizinha do Igor."),
      t("Conoces a alguien hoy y los dos se saludan.", "Nice to meet you! · The pleasure is mine.", "Prazer! · O prazer é meu.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca ocho palabras de la familia, los amigos y la fiesta.", "Find eight words about family, friends and parties.", "Encontre oito palavras da família, dos amigos e da festa."),
        items: [
          { k: "vizinho", g: t("Vive al lado de tu casa.", "He lives next to your house.", "Mora ao lado da sua casa.") },
          { k: "cunhado", g: t("El esposo de tu hermana.", "Your sister's husband.", "O marido da sua irmã.") },
          { k: "prima", g: t("La hija de tu tía.", "Your aunt's daughter.", "A filha da sua tia.") },
          { k: "colega", g: t("Trabaja contigo.", "This person works with you.", "Trabalha com você.") },
          { k: "namorada", g: t("La novia.", "The girlfriend.", "Ela namora você.") },
          { k: "convidado", g: t("Lo invitaron a la fiesta.", "He was invited to the party.", "Tem convite para a festa.") },
          { k: "penetra", g: t("Nadie lo invitó, pero está ahí.", "Nobody invited this person, but there they are.", "Não tem convite, mas está na festa.") },
          { k: "quintal", g: t("La parte de la casa al aire libre.", "The outdoor part of the house.", "A parte da casa ao ar livre.") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("El primer ensayo del coro. ¿«de», «do» o «da»? Pon cada frase en su grupo.", "The choir's first rehearsal. «De», «do» or «da»? Put each sentence in its group.", "O primeiro ensaio do coro. «De», «do» ou «da»? Coloque cada frase no seu grupo."),
        grupos: [m("de"), m("do"), m("da")],
        items: [
          { p: "A Nara é irmã ___ maestro.", k: 1, e: t("o maestro: de + o = «do».", "o maestro: de + o = «do».", "o maestro: de + o = «do».") },
          { p: "A Rosa é ___ Curitiba.", k: 0, e: t("Curitiba va sin artículo: «de Curitiba».", "Curitiba takes no article: «de Curitiba».", "Curitiba não tem artigo: «de Curitiba».") },
          { p: "O Téo é vizinho ___ professora.", k: 2, e: t("a professora: de + a = «da».", "a professora: de + a = «da».", "a professora: de + a = «da».") },
          { p: "Eu sou ___ Argentina.", k: 2, e: t("a Argentina: de + a = «da».", "a Argentina: de + a = «da».", "a Argentina: de + a = «da».") },
          { p: "Vocês são amigos ___ quem?", k: 0, e: t("Con «quem» no hay artículo: «de quem».", "No article with «quem»: «de quem».", "Com «quem» não há artigo: «de quem».") },
          { p: "O Igor é ___ Peru.", k: 1, e: t("o Peru: de + o = «do».", "o Peru: de + o = «do».", "o Peru: de + o = «do».") },
          { p: "Somos ___ Lima.", k: 0, e: t("Lima va sin artículo: «de Lima».", "Lima takes no article: «de Lima».", "Lima não tem artigo: «de Lima».") },
          { p: "Ela é colega ___ diretora.", k: 2, e: t("a diretora: de + a = «da».", "a diretora: de + a = «da».", "a diretora: de + a = «da».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Todos se conocen hoy: elige, arma y completa.", "Everyone meets today: choose, build and complete.", "Todos se conhecem hoje: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Oi! Eu ___ a Nara.", o: [m("é"), m("sou"), m("somos")], k: 1, e: t("El verbo con esa persona: «eu sou».", "The verb for that person: «eu sou».", "O verbo com essa pessoa: «eu sou».") },
          { tipo: "dialogo", l: [["Téo", "Você é amiga de quem?"], ["Nara", "Sou amiga ___ Rosa."]], o: [m("da"), m("do")], k: 0, e: t("a Rosa: de + a = «da». En algunas regiones también dicen «de Rosa».", "a Rosa: de + a = «da». In some regions people also say «de Rosa».", "a Rosa: de + a = «da». Em algumas regiões também se diz «de Rosa».") },
          { tipo: "ordena", p: t("Nara quiere saber el lugar.", "Where are you from?", "Ela pergunta pelo lugar."), k: ["De onde você é?", "Você é de onde?"], x: ["do", "quem"], e: t("Con «onde» no hay artículo: «de onde».", "No article with «onde»: «de onde».", "Com «onde» não há artigo: «de onde».") },
          { tipo: "elige", p: "O Téo e o Igor ___ colegas.", o: [m("somos"), m("é"), m("são")], k: 2, e: t("El verbo con esa persona: «eles são».", "The verb for that person: «eles são».", "O verbo com essa pessoa: «eles são».") },
          { tipo: "dialogo", l: [["Rosa", "Nara, ___ é o Igor, meu cunhado."], ["Nara", "Prazer, Igor!"]], o: [m("essa"), m("esse")], k: 1, e: t("Igor es hombre: «esse».", "Igor is a man: «esse».", "O Igor é homem: «esse».") },
          { tipo: "completa", p: "— Prazer! — O prazer é ___.", k: ["meu"], e: t("Así se contesta a «prazer».", "That is the reply to «prazer».", "É a resposta para «prazer»."), h: m("m…") },
          { tipo: "ordena", p: t("Téo presenta a su vecina.", "This is Nara, my neighbour.", "O Téo apresenta a vizinha."), k: ["Essa é a Nara, minha vizinha.", "Essa é minha vizinha, a Nara."], x: ["esse", "vizinho"], e: t("Nara es mujer: «essa».", "Nara is a woman: «essa».", "A Nara é mulher: «essa».") },
          { tipo: "elige", p: "Quem é o homem da porta? ___ conhece.", o: [m("Ninguém"), m("Prazer")], k: 0, e: t("Ninguna persona: «ninguém».", "Not one person: «ninguém».", "Nenhuma pessoa: «ninguém».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa.", "Write the full sentence.", "Escreva a frase completa."),
        items: [
          { p: "a Nara · colega · o Téo", k: ["A Nara é colega do Téo.", "Nara é colega do Téo.", "A Nara é colega de Téo.", "Nara é colega de Téo."], e: t("o Téo: de + o = «do». En algunas regiones también dicen «de Téo».", "o Téo: de + o = «do». In some regions people also say «de Téo».", "o Téo: de + o = «do». Em algumas regiões também se diz «de Téo»."), h: m("A Nara é…") },
          { p: "o Igor · cunhado · a Rosa", k: ["O Igor é cunhado da Rosa.", "Igor é cunhado da Rosa.", "O Igor é cunhado de Rosa.", "Igor é cunhado de Rosa."], e: t("a Rosa: de + a = «da». En algunas regiones también dicen «de Rosa».", "a Rosa: de + a = «da». In some regions people also say «de Rosa».", "a Rosa: de + a = «da». Em algumas regiões também se diz «de Rosa»."), h: m("O Igor é…") },
          { p: "nós · o Brasil", k: ["Somos do Brasil.", "Nós somos do Brasil."], e: t("o Brasil: de + o = «do».", "o Brasil: de + o = «do».", "o Brasil: de + o = «do»."), h: m("Somos…") },
          { p: "eu · Medellín", k: ["Sou de Medellín.", "Eu sou de Medellín."], e: t("Medellín va sin artículo: «de Medellín».", "Medellín takes no article: «de Medellín».", "Medellín não tem artigo: «de Medellín»."), h: m("Sou…") },
          { p: "eles · a Bahia", k: ["São da Bahia.", "Eles são da Bahia."], e: t("a Bahia: de + a = «da».", "a Bahia: de + a = «da».", "a Bahia: de + a = «da»."), h: m("Eles são…") },
          { p: "a Rosa · vizinha · o Téo", k: ["A Rosa é vizinha do Téo.", "Rosa é vizinha do Téo.", "A Rosa é vizinha de Téo.", "Rosa é vizinha de Téo."], e: t("o Téo: de + o = «do». En algunas regiones también dicen «de Téo».", "o Téo: de + o = «do». In some regions people also say «de Téo».", "o Téo: de + o = «do». Em algumas regiões também se diz «de Téo»."), h: m("A Rosa é…") },
          { p: "você · amigo · quem?", k: ["Você é amigo de quem?", "De quem você é amigo?"], e: t("Con «quem» no hay artículo: «de quem».", "No article with «quem»: «de quem».", "Com «quem» não há artigo: «de quem»."), h: m("Você é…") }
        ]
      }
    ],
    reto: {
      consigna: t("Llegas al primer ensayo de un coro y nadie te conoce. Di quién eres, de dónde eres y de quién eres amigo. Alguien te pregunta: «Você é irmão da Rosa?». No lo eres: contesta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You arrive at a choir's first rehearsal and nobody knows you. Say who you are, where you are from and whose friend you are. Someone asks: «Você é irmão da Rosa?». You are not: answer. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você chega ao primeiro ensaio de um coro e ninguém conhece você. Diga quem você é, de onde é e de quem é amigo. Alguém pergunta: «Você é irmão da Rosa?». Você não é: responda. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Oi! Eu sou… Sou de… / do… / da…", "Sou amigo… / amiga…", "Não, não sou… Sou…"],
      lista: [
        t("De dónde eres, con de, do o da.", "Where you are from, with de, do or da.", "De onde você é, com de, do ou da."),
        t("De quién eres amigo.", "Whose friend you are.", "De quem você é amigo."),
        t("La respuesta: «Não, não sou…».", "The answer: «Não, não sou…».", "A resposta: «Não, não sou…».")
      ],
      min: 3, max: 4, unidad: "frases"
    }
  };
})();
