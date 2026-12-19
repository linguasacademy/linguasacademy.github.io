/* Práctica autónoma · A2 · En el médico (adultos · S11 en el médico y la farmacia) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: clasifica, escucha y arma, dilo con fichas, escucha y escribe, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-en-el-medico"] = {
    estilo: "libro",
    tematica: "salud",
    objetivo: t("Decir qué te duele, contar tus síntomas y dar o pedir consejos en el médico y en la droguería", "Say what hurts, describe your symptoms and give or ask for advice at the doctor's and the pharmacy", "Dizer o que dói, contar os sintomas e dar ou pedir conselhos no médico e na farmácia"),
    repaso: [
      t("Me duele la cabeza. · Me duelen los pies.", "My head hurts. · My feet hurt.", "Estou com dor de cabeça. · Meus pés doem."),
      t("Tengo fiebre, tos, gripa. · Estoy enfermo.", "I have a fever, a cough, a cold. · I'm sick.", "Estou com febre, tosse, gripe. · Estou doente."),
      t("Tienes que descansar. · Debes tomar agua. · Hay que dormir bien.", "You have to rest. · You should drink water. · You need to sleep well.", "Você tem que descansar. · Você deve tomar água. · É preciso dormir bem."),
      t("¿Tiene algo para la tos? · ¿Cada cuánto lo tomo?", "Do you have something for a cough? · How often do I take it?", "Tem algo para a tosse? · De quanto em quanto tempo eu tomo?"),
      t("una pastilla cada ocho horas · el jarabe · la fórmula", "one pill every eight hours · the syrup · the prescription", "um comprimido a cada oito horas · o xarope · a receita")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Qué va antes? Pon cada síntoma en su grupo.", "What goes first? Put each symptom in its group.", "O que vem antes? Coloque cada sintoma no seu grupo."),
        grupos: [t("Tengo…", "Tengo…", "Tengo…"), t("Me duele…", "Me duele…", "Me duele…"), t("Me duelen…", "Me duelen…", "Me duelen…"), t("Estoy…", "Estoy…", "Estoy…")],
        items: [
          { p: "fiebre", k: 0, e: t("«Tengo fiebre», sin «una».", "«Tengo fiebre», no «una».", "«Tengo fiebre», não «estoy con».") },
          { p: "la garganta", k: 1, e: t("Una cosa: «me duele».", "One thing: «me duele».", "Uma coisa: «me duele».") },
          { p: "los ojos", k: 2, e: t("Dos o más: «me duelen».", "Two or more: «me duelen».", "Dois ou mais: «me duelen».") },
          { p: "cansada", k: 3, e: t("Cómo te sientes: «estoy».", "How you feel: «estoy».", "Como você se sente: «estoy».") },
          { p: "tos", k: 0, e: t("«Tengo tos».", "«Tengo tos» = I have a cough.", "«Tengo tos» = estou com tosse.") },
          { p: "el estómago", k: 1, e: t("«el estómago» es una cosa.", "«el estómago» is one thing.", "«el estómago» é uma coisa.") },
          { p: "las piernas", k: 2, e: t("«las piernas»: plural, «duelen».", "«las piernas»: plural, «duelen».", "«las piernas»: plural, «duelen».") },
          { p: "enfermo", k: 3, e: t("«Estoy enfermo», con «estar».", "«Estoy enfermo», with «estar».", "«Estoy enfermo», com «estar».") }
        ]
      },
      {
        tipo: "escucha",
        consigna: t("Escucha y arma la frase. Sobran palabras.", "Listen and build the sentence. Some words are extra.", "Ouça e monte a frase. Sobram palavras."),
        items: [
          { k: "Me duele mucho la cabeza.", x: ["duelen", "mi"], e: t("«Me duele» + la parte del cuerpo.", "«Me duele» + the body part.", "«Me duele» + a parte do corpo.") },
          { k: "Me duelen los pies.", x: ["duele", "mis"], e: t("Los pies son dos: «duelen».", "Feet are two: «duelen».", "Os pés são dois: «duelen».") },
          { k: "Tengo fiebre desde ayer.", x: ["una", "estoy"], e: t("«desde ayer»: empezó ayer.", "«desde ayer»: since yesterday.", "«desde ayer»: desde ontem.") },
          { k: "Tienes que descansar.", x: ["tengo", "de"], e: t("Consejo fuerte: «tienes que» + infinitivo.", "Strong advice: «tienes que» + infinitive.", "Conselho forte: «tienes que» + infinitivo.") },
          { k: "Debes tomar mucha agua.", x: ["mucho", "tienes"], e: t("Consejo suave: «debes» + infinitivo.", "Softer advice: «debes» + infinitive.", "Conselho suave: «debes» + infinitivo.") },
          { k: "Hay que dormir bien.", x: ["tiene", "buen"], e: t("«Hay que»: para todos.", "«Hay que»: for everyone.", "«Hay que»: para todos.") },
          { k: "Tome una pastilla cada ocho horas.", x: ["todos", "días"], e: t("El médico habla de usted: «tome».", "The doctor uses «usted»: «tome».", "O médico fala de «usted»: «tome».") },
          { k: "¿Tiene algo para la tos?", x: ["por", "tengo"], e: t("En la droguería: «¿Tiene algo para…?».", "At the pharmacy: «¿Tiene algo para…?».", "Na farmácia: «¿Tiene algo para…?».") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Dilo en español con las fichas. Sobran palabras.", "Say it in Spanish with the tiles. Some words are extra.", "Diga em espanhol com as peças. Sobram palavras."),
        items: [
          { p: t("Le dices a la doctora que te duele la espalda.", "My back hurts.", "Estou com dor nas costas."), k: "Me duele la espalda.", x: ["mi", "duelen"], e: t("Sin «mi»: «Me duele la espalda».", "No «mi»: «Me duele la espalda».", "Sem «mi»: «Me duele la espalda»."), h: t("Empieza con «Me».", "Start with «Me».", "Comece com «Me».") },
          { p: t("Dices que tienes tos y gripa.", "I have a cough and a cold.", "Estou com tosse e gripe."), k: "Tengo tos y gripa.", x: ["estoy", "una"], e: t("«Tengo» para los síntomas.", "«Tengo» for symptoms.", "«Tengo» para os sintomas."), h: t("Empieza con «Tengo».", "Start with «Tengo».", "Comece com «Tengo».") },
          { p: t("Dices que estás muy cansado.", "I'm very tired.", "Estou muito cansado."), k: "Estoy muy cansado.", x: ["soy", "mucho"], e: t("Cómo estás hoy: «estoy».", "How you are today: «estoy».", "Como você está hoje: «estoy»."), h: t("Empieza con «Estoy».", "Start with «Estoy».", "Comece com «Estoy».") },
          { p: t("Le das un consejo a un amigo: ir al médico.", "You have to go to the doctor.", "Você tem que ir ao médico."), k: "Tienes que ir al médico.", x: ["tengo", "a"], e: t("«al» = a + el.", "«al» = a + el.", "«al» = a + el."), h: t("Empieza con «Tienes».", "Start with «Tienes».", "Comece com «Tienes».") },
          { p: t("Le dices a un amigo que no debe tomar café.", "You shouldn't drink coffee.", "Você não deve tomar café."), k: "No debes tomar café.", x: ["tiene", "hay"], e: t("«No» va antes de «debes».", "«No» goes before «debes».", "«No» vai antes de «debes»."), h: t("Empieza con «No».", "Start with «No».", "Comece com «No».") },
          { p: t("En la droguería preguntas cada cuánto tomas el jarabe.", "How often do I take the syrup?", "De quanto em quanto tempo eu tomo o xarope?"), k: "¿Cada cuánto tomo el jarabe?", x: ["cuántos", "la"], e: t("«¿Cada cuánto…?» pregunta la frecuencia.", "«¿Cada cuánto…?» asks how often.", "«¿Cada cuánto…?» pergunta a frequência."), h: t("Empieza con «¿Cada».", "Start with «¿Cada».", "Comece com «¿Cada».") },
          { p: t("Preguntas si necesitas fórmula.", "Do I need a prescription?", "Preciso de receita?"), k: "¿Necesito fórmula médica?", x: ["necesita", "receto"], e: t("En Colombia: «la fórmula médica».", "In Colombia: «la fórmula médica».", "Na Colômbia: «la fórmula médica»."), h: t("Empieza con «¿Necesito».", "Start with «¿Necesito».", "Comece com «¿Necesito».") },
          { p: t("Le preguntas a tu amiga si le duelen los oídos.", "Do your ears hurt?", "Seus ouvidos doem?"), k: "¿Te duelen los oídos?", x: ["duele", "tus"], e: t("«Te» para la otra persona.", "«Te» for the other person.", "«Te» para a outra pessoa."), h: t("Empieza con «¿Te».", "Start with «¿Te».", "Comece com «¿Te».") }
        ]
      },
      {
        tipo: "escucha",
        consigna: t("Escucha y escribe lo que oyes.", "Listen and write what you hear.", "Ouça e escreva o que ouvir."),
        items: [
          { k: ["¿Qué le pasa?", "Qué le pasa"], modo: "escribe", e: t("Lo pregunta el médico.", "The doctor asks it.", "O médico pergunta.") },
          { k: ["Me duele la garganta.", "Me duele la garganta"], modo: "escribe", e: t("«garganta» con g.", "«garganta» with g.", "«garganta» com g.") },
          { k: ["Tengo tos.", "Tengo tos"], modo: "escribe", e: t("«tos» sin e al final.", "«tos», no e at the end.", "«tos», sem e no final.") },
          { k: ["Estoy enferma.", "Estoy enferma", "Estoy enfermo."], modo: "escribe", e: t("«enferma» para una mujer.", "«enferma» for a woman.", "«enferma» para uma mulher.") },
          { k: ["Tienes que descansar.", "Tienes que descansar"], modo: "escribe", e: t("«Tienes que» + infinitivo.", "«Tienes que» + infinitive.", "«Tienes que» + infinitivo.") },
          { k: ["Cada seis horas.", "Cada seis horas", "Cada 6 horas"], modo: "escribe", e: t("«horas» lleva h.", "«horas» has an h.", "«horas» tem h.") },
          { k: ["¿Tiene algo para la fiebre?", "Tiene algo para la fiebre"], modo: "escribe", e: t("«fiebre» con ie.", "«fiebre» with ie.", "«fiebre» com ie.") },
          { k: ["Debe tomar este jarabe.", "Debe tomar este jarabe"], modo: "escribe", e: t("«jarabe» con j.", "«jarabe» with j.", "«jarabe» com j.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pasa al plural. Escribe la frase completa.", "Make it plural. Write the whole sentence.", "Passe para o plural. Escreva a frase completa."),
        items: [
          { p: "Me duele el pie.", k: ["Me duelen los pies."], e: t("el pie → los pies, duele → duelen.", "el pie → los pies, duele → duelen.", "el pie → los pies, duele → duelen."), h: t("Me duelen los…", "Me duelen los…", "Me duelen los…") },
          { p: "Me duele el ojo.", k: ["Me duelen los ojos."], e: t("el ojo → los ojos.", "el ojo → los ojos.", "el ojo → los ojos."), h: t("Me duelen los…", "Me duelen los…", "Me duelen los…") },
          { p: "¿Te duele la pierna?", k: ["¿Te duelen las piernas?"], e: t("la pierna → las piernas.", "la pierna → las piernas.", "la pierna → las piernas."), h: t("¿Te duelen las…?", "¿Te duelen las…?", "¿Te duelen las…?") },
          { p: "Le duele el oído.", k: ["Le duelen los oídos."], e: t("«oídos» lleva tilde.", "«oídos» has an accent.", "«oídos» leva acento."), h: t("Le duelen los…", "Le duelen los…", "Le duelen los…") },
          { p: "Me duele la muela.", k: ["Me duelen las muelas."], e: t("la muela → las muelas.", "la muela → las muelas.", "la muela → las muelas."), h: t("Me duelen las…", "Me duelen las…", "Me duelen las…") },
          { p: "¿Te duele el brazo?", k: ["¿Te duelen los brazos?"], e: t("el brazo → los brazos.", "el brazo → los brazos.", "el brazo → los brazos."), h: t("¿Te duelen los…?", "¿Te duelen los…?", "¿Te duelen los…?") },
          { p: "Me duele la mano.", k: ["Me duelen las manos."], e: t("la mano → las manos (termina en o, pero es «la»).", "la mano → las manos (ends in o, but it's «la»).", "la mano → las manos (termina em o, mas é «la»)."), h: t("Me duelen las…", "Me duelen las…", "Me duelen las…") },
          { p: "Le duele la rodilla.", k: ["Le duelen las rodillas."], e: t("la rodilla → las rodillas.", "la rodilla → las rodillas.", "la rodilla → las rodillas."), h: t("Le duelen las…", "Le duelen las…", "Le duelen las…") }
        ]
      }
    ],
    reto: {
      consigna: t("Hoy no puedes ir a la clase. Escríbele a tu profe: cómo estás, qué te duele y qué tienes que hacer.", "You can't go to class today. Write to your teacher: how you are, what hurts and what you have to do.", "Hoje você não pode ir à aula. Escreva ao seu professor: como você está, o que dói e o que tem que fazer."),
      ruta: ["Hola, profe.", "Hoy no puedo ir a la clase.", "Estoy… / Tengo… / Me duele…", "Tengo que…", "¿Podemos…? Gracias."],
      lista: [
        t("Un saludo y por qué no vas.", "A greeting and why you can't go.", "Uma saudação e por que você não vai."),
        t("Un síntoma con «me duele», «tengo» o «estoy».", "A symptom with «me duele», «tengo» or «estoy».", "Um sintoma com «me duele», «tengo» ou «estoy»."),
        t("Lo que tienes que hacer: «tengo que…» o «debo…».", "What you have to do: «tengo que…» or «debo…».", "O que você tem que fazer: «tengo que…» ou «debo…»."),
        t("Una pregunta y una despedida.", "A question and a goodbye.", "Uma pergunta e uma despedida.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
