/* Práctica autónoma · A2 · ¿Duermes bien? (adultos, comprensión lectora)
   Vocabulario del sueño y consejos con «tener que» y «hay que» + infinitivo. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-duermes-bien"] = {
    tematica: "rutina",
    objetivo: t("Hablar de cómo duermes y dar consejos con «tener que» y «hay que»", "Talk about how you sleep and give advice with «tener que» and «hay que»", "Falar de como você dorme e dar conselhos com «tener que» e «hay que»"),
    repaso: [
      t("acostarse · me acuesto a las diez", "to go to bed · I go to bed at ten", "deitar-se · eu me deito às dez"),
      t("despertarse · me despierto a las seis", "to wake up · I wake up at six", "acordar · eu acordo às seis"),
      t("el cansancio · la siesta · el insomnio", "tiredness · nap · insomnia", "o cansaço · o cochilo · a insônia"),
      t("roncar · la pantalla · el horario", "to snore · the screen · the schedule", "roncar · a tela · o horário"),
      t("tengo que dormir más (una persona) · hay que descansar (para todos)", "tengo que = I have to (one person) · hay que = one must (everybody)", "tengo que = eu tenho que · hay que = é preciso (não «tiene que»)")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Lee cada pista y escribe la palabra de la noche.", "Read each clue and write the word.", "Leia cada pista e escreva a palavra."),
        items: [
          { k: "acostarse", c: t("Ir a la cama para dormir.", "to go to bed", "deitar-se"), e: t("Me acuesto a las diez.", "Me acuesto a las diez.", "Me acuesto a las diez.") },
          { k: "despertarse", c: t("Abrir los ojos después de dormir.", "to wake up", "acordar"), e: t("Me despierto a las seis.", "Me despierto a las seis.", "Me despierto a las seis.") },
          { k: "siesta", c: t("Dormir un rato después del almuerzo.", "a nap", "o cochilo"), e: t("Hago la siesta el domingo.", "Hago la siesta el domingo.", "Hago la siesta el domingo.") },
          { k: "roncar", c: t("Hacer ruido con la nariz al dormir.", "to snore", "roncar"), e: t("Mi papá ronca mucho.", "Mi papá ronca mucho.", "Mi papá ronca mucho.") },
          { k: "pantalla", c: t("La parte del celular donde ves todo.", "the screen", "a tela"), e: t("La luz de la pantalla no deja dormir.", "La luz de la pantalla no deja dormir.", "La luz de la pantalla no deja dormir.") },
          { k: "horario", c: t("Las horas fijas de cada cosa.", "the schedule", "o horário"), e: t("Hay que tener un horario.", "Hay que tener un horario.", "Hay que tener un horario.") },
          { k: "insomnio", c: t("Cuando no puedes dormir por la noche.", "insomnia", "a insônia"), e: t("Tengo insomnio.", "Tengo insomnio.", "Tengo insomnio.") },
          { k: "cansancio", c: t("Lo que sientes cuando no tienes energía.", "tiredness", "o cansaço"), e: t("Tengo mucho cansancio.", "Tengo mucho cansancio.", "Tengo mucho cansancio.") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Es para una persona o para todos? Pon cada frase en su caja.", "Is it for one person or for everybody? Put each sentence in its box.", "É para uma pessoa ou para todos? Coloque cada frase na sua caixa."),
        grupos: [t("Una persona: tener que", "One person: tener que", "Uma pessoa: tener que"), t("Para todos: hay que", "Everybody: hay que", "Para todos: hay que")],
        items: [
          { p: "Mañana ___ trabajar a las seis.", k: 0, e: t("Yo, mañana: tengo que.", "Me, tomorrow: tengo que.", "Eu, amanhã: tengo que."), h: t("¿Habla de una persona?", "Is it about one person?", "Fala de uma pessoa?") },
          { p: "Para dormir bien, ___ apagar el celular.", k: 1, e: t("Un consejo general: hay que.", "General advice: hay que.", "Conselho geral: hay que."), h: t("¿Es para cualquier persona?", "Is it for anyone?", "É para qualquer pessoa?") },
          { p: "Mi hermana ronca: ___ ir al médico.", k: 0, e: t("Ella: tiene que.", "She: tiene que.", "Ela: tiene que."), h: t("Hay una persona: mi hermana.", "There is a person: my sister.", "Tem uma pessoa: minha irmã.") },
          { p: "No ___ cenar muy tarde.", k: 1, e: t("Para todos: no hay que.", "For everybody: no hay que.", "Para todos: no hay que."), h: t("No dice quién.", "It doesn't say who.", "Não diz quem.") },
          { p: "Tú ___ tomar menos café.", k: 0, e: t("Tú: tienes que.", "You: tienes que.", "Você: tienes que."), h: t("Mira el «tú».", "Look at «tú».", "Olhe o «tú».") },
          { p: "___ tener un horario fijo.", k: 1, e: t("Un consejo para todos.", "Advice for everybody.", "Um conselho para todos."), h: t("No hay persona.", "There is no person.", "Não tem pessoa.") },
          { p: "Los niños ___ dormir diez horas.", k: 0, e: t("Ellos: tienen que.", "They: tienen que.", "Eles: tienen que."), h: t("«Los niños» son ellos.", "«Los niños» = they.", "«Los niños» = eles.") },
          { p: "¿Qué ___ hacer para dormir mejor?", k: 1, e: t("Pregunta general: hay que.", "General question: hay que.", "Pergunta geral: hay que."), h: t("¿Pregunta por una persona?", "Is it asking about one person?", "Pergunta por uma pessoa?") }
        ]
      },
      {
        tipo: "elige",
        consigna: t("Recuerda la noticia de la clase y elige la respuesta.", "Remember the news from class and choose the answer.", "Lembre a notícia da aula e escolha a resposta."),
        items: [
          { p: "El ___ de los colombianos tiene un problema de sueño.", o: ["59 %", "10 %", "40 %"], k: 0, e: t("Más de la mitad: el 59 %.", "More than half: 59 %.", "Mais da metade: 59 %."), h: t("Es más de la mitad.", "It's more than half.", "É mais da metade.") },
          { p: "Los adultos tienen que dormir ___ horas.", o: ["diez", "entre siete y ocho", "cinco"], k: 1, e: t("Siete u ocho; diez es para niños y adolescentes.", "Seven or eight; ten is for children and teens.", "Sete ou oito; dez é para crianças e adolescentes."), h: t("Diez es para los niños.", "Ten is for children.", "Dez é para crianças.") },
          { p: "Hay que dejar el celular porque ___ no deja dormir.", o: ["la luz de la pantalla", "el precio", "el ruido"], k: 0, e: t("La luz de la pantalla no deja dormir.", "The screen light doesn't let you sleep.", "A luz da tela não deixa dormir."), h: t("Piensa en la pantalla.", "Think about the screen.", "Pense na tela.") },
          { p: "Las expertas dicen que hay que tener un ___ fijo.", o: ["café", "horario", "celular"], k: 1, e: t("Acostarse y despertarse siempre a la misma hora.", "Go to bed and wake up at the same time.", "Deitar e acordar sempre no mesmo horário."), h: t("Siempre a la misma hora…", "Always at the same time…", "Sempre no mesmo horário…") },
          { p: "Una persona que ___ mucho tiene que ir al médico.", o: ["ronca", "cena", "descansa"], k: 0, e: t("Roncar mucho o tener sueño de día: al médico.", "Snoring a lot or sleepy by day: see a doctor.", "Roncar muito ou ter sono de dia: ao médico."), h: t("Piensa en el ruido de la noche.", "Think about noise at night.", "Pense no barulho à noite.") },
          { p: "La neuróloga Johana Valderrama es de ___.", o: ["Bogotá", "Cali", "Medellín"], k: 2, e: t("Es de Medellín.", "She's from Medellín.", "Ela é de Medellín."), h: t("Es una ciudad de Antioquia.", "It's a city in Antioquia.", "É uma cidade de Antioquia.") },
          { p: "Muchos colombianos se acuestan tarde y se despiertan ___.", o: ["felices", "cansados", "temprano"], k: 1, e: t("Se despiertan cansados porque duermen poco.", "They wake up tired because they sleep little.", "Acordam cansados porque dormem pouco."), h: t("Piensa en «el cansancio».", "Think of «el cansancio».", "Pense em «el cansancio».") },
          { p: "Más del 40 % de las personas toma ___ para descansar.", o: ["medicamentos", "café", "jugo"], k: 0, e: t("Toman medicamentos para dormir.", "They take medicines to sleep.", "Tomam remédios para dormir."), h: t("Lo que te da el médico.", "What the doctor gives you.", "O que o médico te dá.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe el consejo con «tener que» o «hay que».", "Write the advice with «tener que» or «hay que».", "Escreva o conselho com «tener que» ou «hay que»."),
        items: [
          { p: "yo · dormir más", k: ["Tengo que dormir más."], e: t("yo → tengo que.", "yo → tengo que.", "yo → tengo que."), h: t("Tengo que…", "Tengo que…", "Tengo que…") },
          { p: "tú · apagar el celular", k: ["Tienes que apagar el celular."], e: t("tú → tienes que.", "tú → tienes que.", "tú → tienes que."), h: t("Tienes que…", "Tienes que…", "Tienes que…") },
          { p: "todos · descansar", k: ["Hay que descansar."], e: t("Para todos: hay que.", "For everybody: hay que.", "Para todos: hay que."), h: t("Hay que…", "Hay que…", "Hay que…") },
          { p: "mi papá · ir al médico", k: ["Mi papá tiene que ir al médico."], e: t("él → tiene que.", "he → tiene que.", "ele → tiene que."), h: t("Mi papá tiene…", "Mi papá tiene…", "Mi papá tiene…") },
          { p: "nosotros · cenar temprano", k: ["Tenemos que cenar temprano."], e: t("nosotros → tenemos que.", "we → tenemos que.", "nós → tenemos que."), h: t("Tenemos que…", "Tenemos que…", "Tenemos que…") },
          { p: "todos · tener un horario", k: ["Hay que tener un horario."], e: t("Para todos: hay que.", "For everybody: hay que.", "Para todos: hay que."), h: t("Hay que tener…", "Hay que tener…", "Hay que tener…") },
          { p: "ustedes · acostarse temprano", k: ["Ustedes tienen que acostarse temprano.", "Tienen que acostarse temprano."], e: t("ustedes → tienen que.", "you all → tienen que.", "vocês → tienen que."), h: t("Tienen que…", "Tienen que…", "Tienen que…") },
          { p: "tú · tomar menos café", k: ["Tienes que tomar menos café."], e: t("tú → tienes que; café con tilde.", "tú → tienes que; café has an accent.", "tú → tienes que; café com acento."), h: t("Tienes que tomar…", "Tienes que tomar…", "Tienes que tomar…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo te escribe: «Me acuesto a las dos y me despierto muy cansado». Respóndele con consejos para dormir mejor.", "A friend writes: «I go to bed at two and wake up very tired». Reply with advice to sleep better.", "Um amigo escreve: «Me deito às duas e acordo muito cansado». Responda com conselhos para dormir melhor."),
      ruta: ["¡Hola! Tienes que…", "Hay que…, porque…", "Yo me acuesto a las…", "¡Suerte!"],
      lista: [
        t("Dos consejos con «tienes que» o «hay que».", "Two pieces of advice with «tienes que» or «hay que».", "Dois conselhos com «tienes que» ou «hay que»."),
        t("Una razón con «porque».", "A reason with «porque».", "Uma razão com «porque»."),
        t("Algo sobre ti: a qué hora te acuestas.", "Something about you: when you go to bed.", "Algo sobre você: a que horas se deita.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
