/* Práctica autónoma · A1 · ¿Quién es Marta? (adultos · G1 ser, tener y llevar para describir) · contexto nuevo: el grupo de teatro del barrio busca actores · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a1-quien-es-marta"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "presentaciones",
    objetivo: t("Al terminar, podrás describir a una persona: cómo es, qué tiene y qué lleva.", "By the end, you'll be able to describe a person: what they are like, what they have and what they wear.", "Ao terminar, você conseguirá descrever uma pessoa: como é, o que tem e o que veste."),
    repaso: [
      t("ser: Es alta. Son jóvenes.", "ser: She is tall. They are young.", "ser: Ela é alta. Eles são jovens."),
      t("tener: Tiene barba. Tienes el pelo liso.", "tener: He has a beard. You have straight hair.", "tener: Ele tem barba. Você tem o cabelo liso."),
      t("llevar: Lleva sombrero. Llevo un morral.", "llevar: She is wearing a hat. I am carrying a backpack.", "llevar: Ela usa chapéu. Eu levo uma mochila."),
      t("un actor alto · una actriz alta", "a tall actor · a tall actress", "um ator alto · uma atriz alta"),
      t("Tiene treinta años.", "He is thirty years old.", "Ele tem trinta anos.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "barba", c: "Pelo en la cara de un hombre." },
          { k: "mayor", c: "Tiene muchos años; lo contrario de joven." },
          { k: "sombrero", c: "Va en la cabeza y no es una gorra." },
          { k: "crespo", c: "Es el pelo con muchas vueltas." },
          { k: "corto", c: "Lo contrario de largo." },
          { k: "morral", c: "Va en la espalda, con libros y cosas." },
          { k: "abrigo", c: "Es largo y sirve para el frío." },
          { k: "joven", c: "Tiene dieciocho años: es…" }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("El teatro del barrio busca actores: elige, arma y completa.", "The local theatre is looking for actors: choose, build and complete.", "O teatro do bairro procura atores: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Buscamos un hombre alto. El actor ___ barba y cincuenta años.", o: [m("es"), m("tiene"), m("lleva")], k: 1, e: t("El cuerpo: «tener».", "The body: «tener».", "O corpo: «tener».") },
          { tipo: "dialogo", l: [["Directora", "¿Cómo es tu hermano?"], ["Beto", "___ bajo y muy simpático."]], o: [m("Es"), m("Tiene"), m("Lleva")], k: 0, e: t("Cómo es: «ser».", "What someone is like: «ser».", "Como é: «ser».") },
          { tipo: "ordena", p: t("Es para el papel de la abuela.", "She has long white hair.", "Ela tem o cabelo branco e comprido."), k: ["Tiene el pelo blanco y largo.", "Tiene el pelo largo y blanco."], x: ["es", "larga"], e: t("El cuerpo: «tener».", "The body: «tener».", "O corpo: «tener».") },
          { tipo: "elige", p: "En la obra, el rey ___ un abrigo rojo.", o: [m("es"), m("está"), m("lleva")], k: 2, e: t("Ropa y cosas: «llevar».", "Clothes and things: «llevar».", "Roupa e coisas: «llevar».") },
          { tipo: "dialogo", l: [["Directora", "¿Cuántos años tienes?"], ["Sol", "___ veinte años."]], o: [m("Soy"), m("Tengo")], k: 1, e: t("La edad va con «tener».", "Age goes with «tener».", "A idade vai com «tener».") },
          { tipo: "completa", p: "Las dos actrices son ___. (alto)", k: ["altas"], e: t("Son dos mujeres: «altas».", "Two women: «altas».", "São duas mulheres: «altas»."), h: t("Son varias, y son mujeres.", "More than one, and women.", "São várias, e são mulheres.") },
          { tipo: "ordena", p: t("Es el papel del ladrón.", "He is wearing dark glasses.", "Ele usa óculos escuros."), k: ["Lleva gafas negras."], x: ["es", "negros"], e: t("Ropa y cosas: «llevar».", "Clothes and things: «llevar».", "Roupa e coisas: «llevar».") },
          { tipo: "elige", p: "El cartero de la obra lleva una bolsa ___.", o: [m("pequeño"), m("pequeñas"), m("pequeña")], k: 2, e: t("La bolsa: «pequeña».", "«La bolsa»: «pequeña».", "«La bolsa»: «pequeña».") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Es, tiene o lleva? Pon cada cosa en su grupo.", "Es, tiene or lleva? Put each thing in its group.", "Es, tiene ou lleva? Coloque cada coisa no seu grupo."),
        grupos: [t("es (cómo es)", "es (what they are like)", "es (como é)"), t("tiene (cuerpo y edad)", "tiene (body and age)", "tiene (corpo e idade)"), t("lleva (ropa y cosas)", "lleva (clothes and things)", "lleva (roupa e coisas)")],
        items: [
          { p: "un vestido azul", k: 2, e: t("Ropa y cosas: «llevar».", "Clothes and things: «llevar».", "Roupa e coisas: «llevar».") },
          { p: "muy simpática", k: 0, e: t("Cómo es: «ser».", "What someone is like: «ser».", "Como é: «ser».") },
          { p: "los ojos cafés", k: 1, e: t("El cuerpo: «tener».", "The body: «tener».", "O corpo: «tener».") },
          { p: "botas negras", k: 2, e: t("Ropa y cosas: «llevar».", "Clothes and things: «llevar».", "Roupa e coisas: «llevar».") },
          { p: "treinta y dos años", k: 1, e: t("La edad va con «tener».", "Age goes with «tener».", "A idade vai com «tener».") },
          { p: "baja y joven", k: 0, e: t("Cómo es: «ser».", "What someone is like: «ser».", "Como é: «ser».") },
          { p: "la nariz pequeña", k: 1, e: t("El cuerpo: «tener».", "The body: «tener».", "O corpo: «tener».") },
          { p: "una bolsa grande", k: 2, e: t("Ropa y cosas: «llevar».", "Clothes and things: «llevar».", "Roupa e coisas: «llevar».") }
        ]
      },
      {
        tipo: "oir",
        consigna: t("Un hombre describe a unas personas. Escucha y responde.", "A man describes some people. Listen and answer.", "Um homem descreve algumas pessoas. Ouça e responda."),
        audio: {
          src: "assets/audio/mi-familia.mp3", dur: 24.6,
          de: "https://laits.utexas.edu/spe/vid/beg07ex.html",
          dice: "Voy a describir a mi familia. Mi madre es de estatura mediana, rubia y de ojos claros. Mi padre, en cambio, es más alto, de tez morena y cabello oscuro. Mi hermano es gordito, de tez blanca. Yo soy alto, delgado y tengo el cabello y los ojos oscuros."
        },
        items: [
          { p: t("¿De quién habla?", "Who is he talking about?", "De quem ele fala?"), o: ["De sus amigos", "De sus vecinos", "De su familia"], k: 2, seg: 0,
            e: t("Dice: «Voy a describir a mi familia».", "He says: «Voy a describir a mi familia».", "Ele diz: «Voy a describir a mi familia»."),
            h: t("Lo dice en la primera frase.", "He says it in the first sentence.", "Ele diz na primeira frase.") },
          { p: t("¿Cómo es su mamá?", "What is his mother like?", "Como é a mãe dele?"), o: ["Rubia, de ojos claros", "Rubia, de ojos oscuros", "Morena, de ojos claros"], k: 0, seg: 2.9,
            e: t("Dice: «rubia y de ojos claros».", "He says: «rubia y de ojos claros».", "Ele diz: «rubia y de ojos claros»."),
            h: t("Escucha el pelo y después los ojos.", "Listen for the hair and then the eyes.", "Ouça o cabelo e depois os olhos.") },
          { p: t("¿Quién es más alto?", "Who is taller?", "Quem é mais alto?"), o: ["Su mamá", "Su papá", "Son iguales"], k: 1, seg: 8.8,
            e: t("La mamá es de estatura mediana y el papá «es más alto».", "His mother is of medium height and his father «es más alto».", "A mãe é de estatura média e o pai «es más alto»."),
            h: t("Escucha qué dice después de «mi padre».", "Listen to what he says after «mi padre».", "Ouça o que ele diz depois de «mi padre».") },
          { p: t("¿Cómo es su hermano?", "What is his brother like?", "Como é o irmão dele?"), o: ["Gordito", "Delgado", "Muy alto"], k: 0, seg: 13.7,
            e: t("Dice: «gordito, de tez blanca». La tez es la piel de la cara.", "He says: «gordito, de tez blanca». «La tez» is the skin of the face.", "Ele diz: «gordito, de tez blanca». «La tez» é a pele do rosto."),
            h: t("La palabra termina en «-ito».", "The word ends in «-ito».", "A palavra termina em «-ito».") },
          { p: t("¿Y cómo es él?", "And what is he like?", "E como ele é?"), o: ["Alto, delgado y rubio", "Alto, gordito y de pelo oscuro", "Alto, delgado y de pelo oscuro"], k: 2, seg: 17.2,
            e: t("Dice: «Yo soy alto, delgado y tengo el cabello y los ojos oscuros». Cabello es pelo.", "He says: «Yo soy alto, delgado y tengo el cabello y los ojos oscuros». «Cabello» means «pelo», hair.", "Ele diz: «Yo soy alto, delgado y tengo el cabello y los ojos oscuros». «Cabello» é o mesmo que «pelo»."),
            h: t("Escucha después de «yo soy».", "Listen after «yo soy».", "Ouça depois de «yo soy».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase con es, tiene o lleva.", "Write the sentence with es, tiene or lleva.", "Escreva a frase com es, tiene ou lleva."),
        items: [
          { p: "la directora · alta", k: ["La directora es alta."], e: t("Cómo es: «ser».", "What someone is like: «ser».", "Como é: «ser»."), h: m("La directora…") },
          { p: "el actor · bigote", k: ["El actor tiene bigote.", "El actor tiene un bigote.", "El actor lleva bigote."], e: t("El cuerpo: «tener».", "The body: «tener».", "O corpo: «tener»."), h: m("El actor…") },
          { p: "mi amiga · un sombrero verde", k: ["Mi amiga lleva un sombrero verde.", "Mi amiga tiene un sombrero verde."], e: t("Ropa y cosas: «llevar».", "Clothes and things: «llevar».", "Roupa e coisas: «llevar»."), h: m("Mi amiga…") },
          { p: "los músicos · jóvenes", k: ["Los músicos son jóvenes."], e: t("Son varios: «son».", "More than one: «son».", "São vários: «son»."), h: m("Los músicos…") },
          { p: "la cantante · el pelo crespo", k: ["La cantante tiene el pelo crespo.", "La cantante lleva el pelo crespo."], e: t("El cuerpo: «tener».", "The body: «tener».", "O corpo: «tener»."), h: m("La cantante…") },
          { p: "yo · veinticinco años", k: ["Tengo veinticinco años.", "Yo tengo veinticinco años."], e: t("La edad va con «tener».", "Age goes with «tener».", "A idade vai com «tener»."), h: m("Tengo…") },
          { p: "las bailarinas · zapatos rojos", k: ["Las bailarinas llevan zapatos rojos.", "Las bailarinas tienen zapatos rojos."], e: t("Son varias: «llevan».", "More than one: «llevan».", "São várias: «llevan»."), h: m("Las bailarinas…") }
        ]
      }
    ],
    reto: {
      consigna: t("El teatro busca una persona para una obra. Describe a alguien que conoces: cómo es, cómo tiene el pelo y qué lleva casi siempre. El papel es de una persona mayor: di si puede hacerlo. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "The theatre is looking for someone for a play. Describe someone you know: what they are like, what their hair is like and what they almost always wear. The part is an older person: say if they can do it. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "O teatro procura uma pessoa para uma peça. Descreva alguém que você conhece: como é, como é o cabelo e o que usa quase sempre. O papel é de uma pessoa mais velha: diga se ela pode fazer. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Mi… se llama… Es…", "Tiene el pelo… y lleva…", "Puede / No puede hacer el papel, porque…"],
      lista: [
        t("«Es» + cómo es.", "«Es» + what they are like.", "«Es» + como é."),
        t("«Tiene» + el pelo, la barba o la edad.", "«Tiene» + hair, beard or age.", "«Tiene» + o cabelo, a barba ou a idade."),
        t("«Lleva» + ropa o cosas.", "«Lleva» + clothes or things.", "«Lleva» + roupa ou coisas.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
