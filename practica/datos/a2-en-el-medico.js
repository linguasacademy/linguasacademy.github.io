/* Práctica autónoma · A2 · En el médico (adultos · S11 en el médico y la farmacia) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: clasifica, escucha y arma, dilo con fichas, escucha y escribe, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { cabeza: U("1758524945747-0048fb8e1e81"), parque: U("1730062339832-4891197a0f58"), medico: U("1758691461990-03b49d969495") };

  (window.PRACTICA = window.PRACTICA || {})["a2-en-el-medico"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "salud",
    objetivo: t("Al terminar, podrás decir qué te duele, contar tus síntomas y dar o pedir consejos en el médico y en la droguería.", "By the end, you'll be able to say what hurts, describe your symptoms and give or ask for advice at the doctor's and the pharmacy.", "Ao terminar, você conseguirá dizer o que dói, contar os sintomas e dar ou pedir conselhos no médico e na farmácia."),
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
        tipo: "mezcla",
        consigna: t("Lee, mira y arma.", "Read, look and build.", "Leia, olhe e monte."),
        items: [
          { tipo: "ordena", pista: "e", k: ["Me duele mucho la cabeza.", "La cabeza me duele mucho."], x: ["duelen", "mi"], p: t("Una sola parte del cuerpo: verbo en singular. Con «me», sin posesivo.", "One body part: singular verb. With «me», no possessive.", "Uma só parte do corpo: verbo no singular. Com «me», sem possessivo."), e: t("«Me duele» + la parte del cuerpo.", "«Me duele» + the body part.", "«Me duele» + a parte do corpo.") },
          { tipo: "vf", f: F.cabeza, alt: t("Un hombre en la cama se toca la cabeza", "A man in bed touches his head", "Um homem na cama põe a mão na cabeça"), p: "Le duele la cabeza.", k: 0, e: t("Sí: se toca la cabeza.", "Yes: he is touching his head.", "Sim: ele põe a mão na cabeça.") },
          { tipo: "ordena", p: t("Le dices a la doctora que te duele la espalda.", "My back hurts.", "Estou com dor nas costas."), k: ["Me duele la espalda.", "La espalda me duele."], x: ["mi", "duelen"], e: t("Sin «mi»: «Me duele la espalda».", "No «mi»: «Me duele la espalda».", "Sem «mi»: «Me duele la espalda»."), h: t("Empieza con «Me».", "Start with «Me».", "Comece com «Me».") },
          { tipo: "dialogo", l: [["Médico", "¿Qué le pasa?"], ["Paciente", "___ fiebre y tos."]], o: [m("Tengo"), m("Estoy"), m("Me duele")], k: 0, e: t("Síntomas: «tengo» fiebre, «tengo» tos.", "Symptoms: «tengo» fiebre, «tengo» tos.", "Sintomas: «tengo» fiebre, «tengo» tos.") },
          { tipo: "ordena", pista: "e", k: "Me duelen los pies.", x: ["duele", "mis"], p: t("Son dos pies: verbo en plural. Con «me», sin posesivo.", "Two feet: plural verb. With «me», no possessive.", "São dois pés: verbo no plural. Com «me», sem possessivo."), e: t("Los pies son dos: «duelen».", "Feet are two: «duelen».", "Os pés são dois: «duelen».") },
          { tipo: "foto", p: "Hay que caminar todos los días.", f: [F.parque, F.cabeza, F.medico], alt: [t("Dos señoras caminan en un parque", "Two women walk in a park", "Duas senhoras caminham num parque"), t("Un hombre se toca la cabeza", "A man touches his head", "Um homem põe a mão na cabeça"), t("Un médico escribe", "A doctor writes", "Um médico escreve")], k: 0, e: t("caminar = andar a pie.", "caminar = to walk.", "caminar = caminhar.") },
          { tipo: "ordena", p: t("Dices que estás muy cansado.", "I'm very tired.", "Estou muito cansado."), k: "Estoy muy cansado.", x: ["soy", "mucho"], e: t("Cómo estás hoy: «estoy».", "How you are today: «estoy».", "Como você está hoje: «estoy»."), h: t("Empieza con «Estoy».", "Start with «Estoy».", "Comece com «Estoy».") },
          { tipo: "dialogo", l: [["Amigo", "Me duelen mucho las piernas."], ["Tú", "___ que descansar."]], o: [m("Tienes"), m("Tengo"), m("Debes")], k: 0, e: t("«Tienes que» + infinitivo; «debes» va sin «que».", "«Tienes que» + infinitive; «debes» goes without «que».", "«Tienes que» + infinitivo; «debes» vai sem «que».") },
          { tipo: "ordena", pista: "e", k: "Tienes que descansar.", x: ["tengo", "de"], p: t("Consejo fuerte para la otra persona (tú): obligación + infinitivo.", "Strong advice to the other person (tú): obligation + infinitive.", "Conselho forte para a outra pessoa (tú): obrigação + infinitivo."), e: t("Consejo fuerte: «tienes que» + infinitivo.", "Strong advice: «tienes que» + infinitive.", "Conselho forte: «tienes que» + infinitivo.") },
          { tipo: "ordena", p: t("Le dices a un amigo que no debe tomar café.", "You shouldn't drink coffee.", "Você não deve tomar café."), k: "No debes tomar café.", x: ["tiene", "hay"], e: t("«No» va antes de «debes».", "«No» goes before «debes».", "«No» vai antes de «debes»."), h: t("Empieza con «No».", "Start with «No».", "Comece com «No».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, arma y contesta.", "Read, build and answer.", "Leia, monte e responda."),
        items: [
          { tipo: "ordena", pista: "e", k: ["¿Qué le pasa?", "Qué le pasa"], e: t("Lo pregunta el médico.", "The doctor asks it.", "O médico pergunta.") },
          { tipo: "dialogo", l: [["Paciente", "Me ___ los oídos."], ["Doctora", "Tome estas gotas."]], o: [m("duelen"), m("duele"), m("tengo")], k: 0, e: t("«los oídos» son dos: «duelen».", "«los oídos» are two: «duelen».", "«los oídos» são dois: «duelen».") },
          { tipo: "ordena", p: t("Dices que te duele la garganta.", "You say that you have a sore throat.", "Você diz que está com dor de garganta."), pista: "e", k: ["Me duele la garganta.", "Me duele la garganta"], e: t("«garganta» con g.", "«garganta» with g.", "«garganta» com g.") },
          { tipo: "vf", f: F.parque, alt: t("Dos señoras caminan por un parque", "Two women walk in a park", "Duas senhoras caminham num parque"), p: "Las señoras están en el consultorio.", k: 1, e: t("No: están en un parque.", "No: they are in a park.", "Não: estão num parque.") },
          { tipo: "ordena", pista: "e", k: ["Debes tomar mucha agua.", "Debes tomar mucha agua"], p: t("Le das un consejo a tu amigo: agua, mucha.", "You give your friend some advice: water, lots of it.", "Você dá um conselho ao seu amigo: água, muita."), e: t("Consejo más suave: «debes», sin «que».", "Softer advice: «debes», without «que».", "Conselho mais suave: «debes», sem «que».") },
          { tipo: "ordena", p: t("Preguntas si necesitas fórmula.", "Do I need a prescription?", "Preciso de receita?"), k: "¿Necesito fórmula médica?", x: ["necesita", "receto"], e: t("En Colombia: «la fórmula médica».", "In Colombia: «la fórmula médica».", "Na Colômbia: «la fórmula médica»."), h: t("Empieza con «¿Necesito».", "Start with «¿Necesito».", "Comece com «¿Necesito».") },
          { tipo: "dialogo", l: [["Cliente", "¿Tiene algo ___ la tos?"], ["Farmaceuta", "Sí, este jarabe."]], o: [m("para"), m("por"), m("de")], k: 0, e: t("En la droguería: «algo para…».", "At the pharmacy: «algo para…».", "Na farmácia: «algo para…».") },
          { tipo: "ordena", p: t("Preguntas en la droguería por algo para la fiebre.", "At the chemist you ask for something for a fever.", "Na farmácia, você pede algo para a febre."), pista: "e", k: ["¿Tiene algo para la fiebre?", "Tiene algo para la fiebre"], e: t("«fiebre» con ie.", "«fiebre» with ie.", "«fiebre» com ie.") },
          { tipo: "ordena", pista: "e", k: ["Tome una pastilla cada ocho horas.", "Cada ocho horas tome una pastilla."], x: ["todos", "días"], e: t("El médico habla de usted: «tome».", "The doctor uses «usted»: «tome».", "O médico fala de «usted»: «tome».") },
          { tipo: "ordena", p: t("La doctora te da un jarabe (de usted).", "The doctor gives you a syrup (using usted).", "A médica lhe dá um xarope (com usted)."), pista: "e", k: ["Debe tomar este jarabe.", "Debe tomar este jarabe"], e: t("«jarabe» con j.", "«jarabe» with j.", "«jarabe» com j.") }
        ]
      },
      {
        tipo: "oir",
        consigna: t("Beatriz le cuenta a un médico qué siente. Escucha y responde.", "Beatriz tells a doctor how she feels. Listen and answer.", "Beatriz conta a um médico o que sente. Ouça e responda."),
        audio: {
          src: "assets/audio/sintomas-medico.mp3", dur: 30.8, quien: "Beatriz T.", lugar: t("Ciudad de México", "Mexico City", "Cidade do México"),
          de: "https://laits.utexas.edu/spe/vid/int21a.html",
          dice: "Bueno, doctor, no sé qué tengo, porque a veces tengo muchos mareos, me duele la cabeza horriblemente. La visión se me nubla y veo como puntitos blancos. A veces también me da mucho asco. Me dan mucho asco determinadas comidas y los olores. Y últimamente me han dolido las articulaciones de los brazos y de las piernas."
        },
        items: [
          { p: t("¿Qué tiene a veces?", "What does she sometimes have?", "O que ela tem às vezes?"), o: ["Fiebre", "Mareos", "Mucha tos"], k: 1, seg: 2.8,
            e: t("Dice: «a veces tengo muchos mareos». Con mareos, todo da vueltas.", "She says: «a veces tengo muchos mareos». With «mareos», everything spins.", "Ela diz: «a veces tengo muchos mareos». Com «mareos» (tontura), tudo gira."),
            h: t("Con eso sientes que todo da vueltas.", "It makes you feel that everything is spinning.", "Com isso, você sente que tudo gira.") },
          { p: t("¿Qué le duele mucho?", "What hurts a lot?", "O que dói muito?"), o: ["La cabeza", "La espalda", "La garganta"], k: 0, seg: 5.6,
            e: t("Dice: «me duele la cabeza horriblemente».", "She says: «me duele la cabeza horriblemente».", "Ela diz: «me duele la cabeza horriblemente»."),
            h: t("Escucha después de «me duele».", "Listen after «me duele».", "Ouça depois de «me duele».") },
          { p: t("¿Qué le pasa en los ojos?", "What happens to her eyes?", "O que acontece com os olhos dela?"), o: ["Le duelen con la luz", "Los tiene muy rojos", "Ve puntitos blancos"], k: 2, seg: 8.4,
            e: t("Dice: «La visión se me nubla y veo como puntitos blancos».", "She says: «La visión se me nubla y veo como puntitos blancos».", "Ela diz: «La visión se me nubla y veo como puntitos blancos»."),
            h: t("Escucha qué ve y de qué color.", "Listen for what she sees and its colour.", "Ouça o que ela vê e de que cor.") },
          { p: t("¿Qué le da asco?", "What makes her feel sick?", "O que lhe dá nojo?"), o: ["Algunas comidas y los olores", "Todas las comidas y el café", "La comida fría y los dulces"], k: 0, seg: 16.4,
            e: t("Dice: «Me dan mucho asco determinadas comidas y los olores». Determinadas: algunas.", "She says: «Me dan mucho asco determinadas comidas y los olores». «Determinadas» means certain ones.", "Ela diz: «Me dan mucho asco determinadas comidas y los olores». «Determinadas»: algumas."),
            h: t("Son dos cosas. Una se siente con la nariz.", "There are two things. You notice one with your nose.", "São duas coisas. Uma se sente com o nariz.") },
          { p: t("¿Qué le duele últimamente?", "What has been hurting lately?", "O que tem doído ultimamente?"), o: ["Las manos y los pies", "Los brazos y las piernas", "El cuello y la espalda"], k: 1, seg: 22.6,
            e: t("Dice: «las articulaciones de los brazos y de las piernas». Las articulaciones son las partes que se doblan, como el codo y la rodilla.", "She says: «las articulaciones de los brazos y de las piernas». «Las articulaciones» are the joints, like the elbow and the knee.", "Ela diz: «las articulaciones de los brazos y de las piernas». São as partes que se dobram, como o cotovelo e o joelho."),
            h: t("Lo dice al final, después de «articulaciones».", "She says it at the end, after «articulaciones».", "Ela diz no final, depois de «articulaciones».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pasa al plural. Escribe la frase completa.", "Make it plural. Write the whole sentence.", "Passe para o plural. Escreva a frase completa."),
        items: [
          { p: "Me duele el pie.", k: ["Me duelen los pies.", "Los pies me duelen."], e: t("el pie → los pies, duele → duelen.", "el pie → los pies, duele → duelen.", "el pie → los pies, duele → duelen."), h: t("Me duelen los…", "Me duelen los…", "Me duelen los…") },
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
      consigna: t("Hoy no puedes ir a la clase. Escríbele a tu profe: cómo estás, qué te duele y qué tienes que hacer. Además, mañana tienes un examen: pregúntale si lo puedes presentar otro día. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You can't go to class today. Write to your teacher: how you are, what hurts and what you have to do. Also, you have a test tomorrow: ask if you can take it another day. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Hoje você não pode ir à aula. Escreva ao seu professor: como você está, o que dói e o que tem que fazer. Além disso, amanhã você tem uma prova: pergunte se pode fazê-la outro dia. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, profe. Hoy no puedo ir a la clase.", "Estoy… / Tengo… / Me duele…", "Tengo que…", "Mañana tengo un examen. ¿Puedo…?", "Gracias. Hasta pronto."],
      lista: [
        t("Un saludo y por qué no vas.", "A greeting and why you can't go.", "Uma saudação e por que você não vai."),
        t("Un síntoma con «me duele», «tengo» o «estoy».", "A symptom with «me duele», «tengo» or «estoy».", "Um sintoma com «me duele», «tengo» ou «estoy»."),
        t("Lo que tienes que hacer: «tengo que…» o «debo…».", "What you have to do: «tengo que…» or «debo…».", "O que você tem que fazer: «tengo que…» ou «debo…»."),
        t("Una pregunta y una despedida.", "A question and a goodbye.", "Uma pergunta e uma despedida."),
        t("Qué pasa con el examen de mañana.", "What happens with tomorrow's test.", "O que acontece com a prova de amanhã.")
      ],
      min: 4, max: 5, unidad: "frases"
    }
  };
})();
