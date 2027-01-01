/* Práctica autónoma · A1 · ¿Llevo chaqueta? (adultos · muy y mucho con el clima) · contexto nuevo: postales de un viaje en bus por cuatro ciudades · escucha por escrito · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a1-llevo-chaqueta"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ropa-y-tiempo",
    objetivo: t("Al terminar, podrás contar el clima de un viaje con muy y mucho.", "By the end, you'll be able to describe the weather on a trip with muy and mucho.", "Ao terminar, você conseguirá contar o clima de uma viagem com muy e mucho."),
    repaso: [
      t("muy + cómo es: La ciudad es muy tranquila.", "muy + what it is like: The city is very quiet.", "muy + como é: A cidade é muito tranquila."),
      t("mucho, mucha + cosa: mucho sol, mucha nieve", "mucho, mucha + thing: a lot of sun, a lot of snow", "mucho, mucha + coisa: muito sol, muita neve"),
      t("muchos, muchas: muchos buses, muchas calles", "muchos, muchas: many buses, many streets", "muchos, muchas: muitos ônibus, muitas ruas"),
      t("acción + mucho: Camino mucho.", "action + mucho: I walk a lot.", "ação + mucho: Ando muito."),
      t("Hace mucho calor. Hace mucho frío.", "It is very hot. It is very cold.", "Faz muito calor. Faz muito frio.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca ocho palabras del clima y de la maleta.", "Find eight words about weather and packing.", "Encontre oito palavras do clima e da mala."),
        items: [
          { k: "lluvia", g: t("Moja la calle.", "It wets the street.", "Molha a rua.") },
          { k: "nube", g: t("Es gris o blanca y está arriba.", "It is grey or white and it is up high.", "É cinza ou branca e fica lá em cima.") },
          { k: "viento", g: t("Mueve los árboles.", "It moves the trees.", "Move as árvores.") },
          { k: "calor", g: t("Lo contrario del frío.", "The opposite of cold.", "O contrário do frio.") },
          { k: "maleta", g: t("La empacas antes de viajar.", "You pack it before a trip.", "Você a faz antes de viajar.") },
          { k: "paraguas", g: t("Lo abres cuando llueve.", "You open it when it rains.", "Você o abre quando chove.") },
          { k: "bufanda", g: t("Es larga y va en el cuello.", "It is long and goes round your neck.", "É comprida e vai no pescoço.") },
          { k: "botas", g: t("Son para los pies, cuando hay agua o nieve.", "For your feet, when there is water or snow.", "São para os pés, quando há água ou neve.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Las postales de Irene: elige, arma y completa.", "Irene's postcards: choose, build and complete.", "Os cartões-postais da Irene: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Desde Popayán: «La ciudad es ___ blanca».", o: [m("mucha"), m("muy")], k: 1, e: t("Cómo es o cómo está: «muy».", "What something is like: «muy».", "Como é ou como está: «muy».") },
          { tipo: "dialogo", l: [["Papá", "¿Cómo está el clima?"], ["Irene", "Bien. Hace ___ sol."]], o: [m("mucho"), m("muy"), m("mucha")], k: 0, e: t("Cosa con «el»: «mucho».", "A word with «el»: «mucho».", "Palavra com «el»: «mucho».") },
          { tipo: "ordena", p: t("Irene habla del parque.", "There are many people in the park.", "Há muitas pessoas no parque."), k: ["Hay muchas personas en el parque.", "En el parque hay muchas personas."], x: ["muy", "muchos"], e: t("Son varias: «muchas».", "More than one, with «las»: «muchas».", "São várias: «muchas».") },
          { tipo: "elige", p: "Desde Pasto: «Hoy no salgo: llueve ___».", o: [m("muchas"), m("muy"), m("mucho")], k: 2, e: t("Con una acción: «mucho».", "With an action: «mucho».", "Com uma ação: «mucho».") },
          { tipo: "dialogo", l: [["Hermano", "¿Llevas ropa para el frío?"], ["Irene", "Sí, un saco ___ abrigado."]], o: [m("muy"), m("mucho"), m("muchos")], k: 0, e: t("Cómo es o cómo está: «muy».", "What something is like: «muy».", "Como é ou como está: «muy».") },
          { tipo: "completa", p: "Desde Santa Marta: «Aquí hay ___ turistas». (muy / mucho…)", k: ["muchos"], e: t("Son varios: «muchos».", "More than one, with «los»: «muchos».", "São vários: «muchos»."), h: t("Los turistas: son varios.", "«Los turistas»: more than one.", "«Los turistas»: são vários.") },
          { tipo: "ordena", p: t("Irene camina todo el día.", "I am very tired today.", "Hoje estou muito cansada."), k: ["Hoy estoy muy cansada.", "Estoy muy cansada hoy."], x: ["mucho", "tengo"], e: t("Cómo es o cómo está: «muy».", "What something is like: «muy».", "Como é ou como está: «muy».") },
          { tipo: "elige", p: "Una postal más: «En el bus siempre tengo ___ hambre».", o: [m("muy"), m("mucha")], k: 1, e: t("Tener + cosa: «tengo mucha hambre».", "Tener + thing: «tengo mucha hambre».", "Tener + coisa: «tengo mucha hambre».") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Muy, mucho o mucha? Pon cada frase en su grupo.", "Muy, mucho or mucha? Put each sentence in its group.", "Muy, mucho ou mucha? Coloque cada frase no seu grupo."),
        grupos: [m("muy"), m("mucho"), m("mucha")],
        items: [
          { p: "El bus es ___ lento.", k: 0, e: t("Cómo es o cómo está: «muy».", "What something is like: «muy».", "Como é ou como está: «muy».") },
          { p: "Tomo ___ café en el viaje.", k: 1, e: t("Cosa con «el»: «mucho».", "A word with «el»: «mucho».", "Palavra com «el»: «mucho».") },
          { p: "En la montaña hay ___ nieve.", k: 2, e: t("Cosa con «la»: «mucha».", "A word with «la»: «mucha».", "Palavra com «la»: «mucha».") },
          { p: "La sopa del desayuno está ___ caliente.", k: 0, e: t("Cómo es o cómo está: «muy».", "What something is like: «muy».", "Como é ou como está: «muy».") },
          { p: "En la terminal hay ___ ruido.", k: 1, e: t("Cosa con «el»: «mucho».", "A word with «el»: «mucho».", "Palavra com «el»: «mucho».") },
          { p: "Necesito ___ agua.", k: 2, e: t("Cosa con «la»: «mucha».", "A word with «la»: «mucha».", "Palavra com «la»: «mucha».") },
          { p: "Las noches son ___ frías.", k: 0, e: t("Cómo es o cómo está: «muy».", "What something is like: «muy».", "Como é ou como está: «muy».") },
          { p: "Irene viaja ___.", k: 1, e: t("Con una acción: «mucho».", "With an action: «mucho».", "Com uma ação: «mucho».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une todo en una frase con «muy» o «mucho».", "Put it all in one sentence with «muy» or «mucho».", "Junte tudo numa frase com «muy» ou «mucho»."),
        items: [
          { p: "la ciudad · es · tranquila", k: ["La ciudad es muy tranquila."], e: t("Cómo es o cómo está: «muy».", "What something is like: «muy».", "Como é ou como está: «muy»."), h: m("La ciudad es…") },
          { p: "hoy · hace · viento", k: ["Hoy hace mucho viento.", "Hace mucho viento hoy."], e: t("Cosa con «el»: «mucho».", "A word with «el»: «mucho».", "Palavra com «el»: «mucho»."), h: m("Hoy hace…") },
          { p: "en abril · hay · lluvia", k: ["En abril hay mucha lluvia.", "Hay mucha lluvia en abril."], e: t("Cosa con «la»: «mucha».", "A word with «la»: «mucha».", "Palavra com «la»: «mucha»."), h: m("En abril hay…") },
          { p: "las calles · son · bonitas", k: ["Las calles son muy bonitas."], e: t("Cómo es o cómo está: «muy».", "What something is like: «muy».", "Como é ou como está: «muy»."), h: m("Las calles son…") },
          { p: "en el centro · hay · hoteles", k: ["En el centro hay muchos hoteles.", "Hay muchos hoteles en el centro."], e: t("Son varios: «muchos».", "More than one, with «los»: «muchos».", "São vários: «muchos»."), h: m("En el centro hay…") },
          { p: "mi hermano · viaja", k: ["Mi hermano viaja mucho."], e: t("Con una acción: «mucho».", "With an action: «mucho».", "Com uma ação: «mucho»."), h: m("Mi hermano viaja…") },
          { p: "en el cielo · hay · nubes", k: ["En el cielo hay muchas nubes.", "Hay muchas nubes en el cielo."], e: t("Son varias: «muchas».", "More than one, with «las»: «muchas».", "São várias: «muchas»."), h: m("En el cielo hay…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe una postal desde una ciudad que conoces: cómo es, cómo está el clima y qué ropa llevas. Pero mañana cambia el clima: di también qué necesitas. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write a postcard from a city you know: what it is like, what the weather is like and what clothes you have with you. But tomorrow the weather changes: also say what you need. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva um cartão-postal de uma cidade que você conhece: como é, como está o clima e que roupa você leva. Mas amanhã o clima muda: diga também do que você precisa. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Estoy en… Es una ciudad muy…", "Hoy hace mucho…", "Mañana llueve: necesito…"],
      lista: [
        t("«Muy» + cómo es.", "«Muy» + what it is like.", "«Muy» + como é."),
        t("«Mucho», «mucha», «muchos» o «muchas» + cosa.", "«Mucho», «mucha», «muchos» or «muchas» + thing.", "«Mucho», «mucha», «muchos» ou «muchas» + coisa."),
        t("Qué necesitas mañana.", "What you need tomorrow.", "Do que você precisa amanhã.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
