/* Práctica autónoma · C2 · Por más que me digan (adultos, apoyo en inglés)
   Reseñar una película o un libro con matices: concesivas (si bien + ind., aunque + ind./subj.,
   por más / por mucho que, aun cuando, a pesar de (que), así + subj., con lo … que) e ironía. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["c2-por-mas-que-me-digan"] = {
    tematica: "ocio",
    objetivo: t("Reseñar una película o un libro con concesivas e ironía", "Review a film or a book with concessions and irony", "Resenhar um filme ou um livro com concessivas e ironia"),
    repaso: [
      t("el guion flojea · el primer acto se arrastra", "the script is weak · the first act drags", "o roteiro é fraco · o primeiro ato se arrasta"),
      t("la boleta · la secuela · los créditos", "the ticket · the sequel · the credits", "o ingresso · a sequência · os créditos"),
      t("Si bien es lenta, emociona.", "Although it is slow, it moves you.", "Embora seja lento, emociona."),
      t("Así me paguen, no la vuelvo a ver.", "Even if they paid me, I wouldn’t watch it again.", "Nem que me paguem eu vejo de novo."),
      t("Con lo buena actriz que es…", "Considering what a good actress she is…", "Sendo a boa atriz que ela é…")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada conector con el modo que lo acompaña.", "Match each connector with the mood that goes with it.", "Ligue cada conector ao modo que o acompanha."),
        pares: [
          ["si bien", "siempre indicativo"],
          ["así (aunque)", "siempre subjuntivo"],
          ["por más que + hipótesis", "subjuntivo"],
          ["con lo bien que", "indicativo"],
          ["a pesar de", "sustantivo o infinitivo"],
          ["aun cuando + hecho", "indicativo"]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige la frase que escribiría un buen crítico.", "Choose the sentence a good critic would write.", "Escolha a frase que um bom crítico escreveria."),
        items: [
          { p: "___, la fotografía es una maravilla.", g: g("___, the photography is wonderful.", "___, a fotografia é uma maravilha."), o: ["Si bien el guion flojea", "Si bien el guion flojee"], k: 0,
            e: t("Si bien va siempre con indicativo.", "Si bien always takes the indicative.", "Si bien vai sempre com indicativo."), h: t("Mira el modo después de si bien.", "Look at the mood after si bien.", "Olhe o modo depois de si bien.") },
          { p: "___, no pienso ver la secuela.", g: g("However much they recommend it, I won’t see the sequel.", "Por mais que recomendem, não vou ver a sequência."), o: ["Por más que me la recomienden", "Por más me la recomiendan"], k: 0,
            e: t("Por más que + subjuntivo para una hipótesis.", "Por más que + subjunctive for a hypothesis.", "Por más que + subjuntivo para uma hipótese."), h: t("Falta una palabra en una de las dos.", "One of them is missing a word.", "Falta uma palavra em uma delas.") },
          { p: "___, quédense hasta los créditos.", g: g("Even if you don’t like the ending, stay until the credits.", "Mesmo que não gostem do final, fiquem até os créditos."), o: ["Así no les gusta el final", "Así no les guste el final"], k: 1,
            e: t("Así concesivo va con subjuntivo: guste.", "Concessive así takes the subjunctive: guste.", "Así concessivo vai com subjuntivo: guste."), h: t("Con indicativo, así significa «de esta manera».", "With the indicative, así means «like this».", "Com indicativo, así significa «deste jeito».") },
          { p: "___, merecía un papel más grande.", g: g("Considering what a good actor he is, he deserved a bigger part.", "Sendo o bom ator que é, merecia um papel maior."), o: ["Con lo buen actor que es", "Con el buen actor que es"], k: 0,
            e: t("Con lo + adjetivo + que + indicativo.", "Con lo + adjective + que + indicative.", "Con lo + adjetivo + que + indicativo."), h: t("Es un «lo» neutro.", "It is a neutral «lo».", "É um «lo» neutro.") },
          { p: "___ sus defectos, es una despedida honesta.", g: g("Despite its flaws, it is an honest farewell.", "Apesar dos defeitos, é uma despedida honesta."), o: ["A pesar de", "A pesar"], k: 0,
            e: t("A pesar de + sustantivo.", "A pesar de + noun.", "A pesar de + substantivo."), h: t("Falta la preposición.", "The preposition is missing.", "Falta a preposição.") },
          { p: "Vale la pena, ___ salgan del cine con hambre.", g: g("It is worth it, even if you leave the cinema hungry.", "Vale a pena, mesmo que saiam do cinema com fome."), o: ["aunque", "porque"], k: 0,
            e: t("Aunque + subjuntivo: no importa que…", "Aunque + subjunctive: it doesn’t matter that…", "Aunque + subjuntivo: não importa que…"), h: t("Buscamos una concesión, no una causa.", "We need a concession, not a cause.", "Buscamos uma concessão, não uma causa.") },
          { p: "¡Claro, tres horas de lluvia es ___ lo que uno quiere un viernes!", g: g("Sure, three hours of rain is just what you want on a Friday!", "Claro, três horas de chuva é tudo o que a gente quer numa sexta!"), o: ["justo", "nunca"], k: 0,
            e: t("Ironía: dice lo contrario de lo que piensa.", "Irony: she says the opposite of what she means.", "Ironia: diz o contrário do que pensa."), h: t("Piensa en el tono.", "Think about the tone.", "Pense no tom.") },
          { p: "___ tuviera buenas críticas, nadie iría a verla.", g: g("Even if it had good reviews, nobody would go and see it.", "Mesmo que tivesse boas críticas, ninguém iria ver."), o: ["Aun cuando", "Aun así"], k: 0,
            e: t("Aun cuando + imperfecto de subjuntivo: hipótesis irreal.", "Aun cuando + imperfect subjunctive: unreal hypothesis.", "Aun cuando + imperfeito do subjuntivo: hipótese irreal."), h: t("Aun así no lleva verbo detrás.", "Aun así isn’t followed by a verb.", "Aun así não leva verbo depois.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en el modo correcto.", "Write the verb in the right mood.", "Escreva o verbo no modo correto."),
        items: [
          { p: "Si bien la película ___ (durar) tres horas, no aburre.", g: g("Although the film lasts three hours, it isn’t boring.", "Embora o filme dure três horas, não cansa."), k: ["dura"],
            e: t("Si bien + indicativo.", "Si bien + indicative.", "Si bien + indicativo."), h: t("Presente de indicativo.", "Present indicative.", "Presente do indicativo.") },
          { p: "Por más que ___ (insistir, tú), no me vas a convencer.", g: g("However much you insist, you won’t convince me.", "Por mais que você insista, não vai me convencer."), k: ["insistas"],
            e: t("Hipótesis: subjuntivo.", "Hypothesis: subjunctive.", "Hipótese: subjuntivo."), h: t("Termina en -as.", "It ends in -as.", "Termina em -as.") },
          { p: "Así ___ (llover), vamos al estreno.", g: g("Even if it rains, we go to the premiere.", "Nem que chova, vamos à estreia."), k: ["llueva"],
            e: t("Así + subjuntivo.", "Así + subjunctive.", "Así + subjuntivo."), h: t("llover → llueva", "llover → llueva", "llover → llueva") },
          { p: "Con lo bien que ___ (escribir) la autora, sorprende ese final.", g: g("Considering how well the author writes, that ending is surprising.", "Escrevendo tão bem como escreve, esse final surpreende."), k: ["escribe"],
            e: t("Con lo… que + indicativo.", "Con lo… que + indicative.", "Con lo… que + indicativo."), h: t("Es un hecho.", "It is a fact.", "É um fato.") },
          { p: "Aunque me ___ (pagar, ellos), no vuelvo a ese cine.", g: g("Even if they pay me, I won’t go back to that cinema.", "Mesmo que me paguem, não volto a esse cinema."), k: ["paguen"],
            e: t("Aunque + subjuntivo para una hipótesis.", "Aunque + subjunctive for a hypothesis.", "Aunque + subjuntivo para uma hipótese."), h: t("Cuidado con la u: pag…", "Watch the u: pag…", "Cuidado com o u: pag…") },
          { p: "Aun cuando los diálogos ___ (tener) momentos brillantes, los personajes parecen de manual.", g: g("Even though the dialogue has brilliant moments, the characters feel like a textbook.", "Mesmo que os diálogos tenham bons momentos, os personagens parecem de manual."), k: ["tienen"],
            e: t("Es un hecho que concedes: indicativo.", "It is a fact you concede: indicative.", "É um fato que você concede: indicativo."), h: t("Tercera persona del plural.", "Third person plural.", "Terceira pessoa do plural.") },
          { p: "A pesar de que ___ (ser) un éxito, la retiraron pronto.", g: g("Although it was a hit, they took it off soon.", "Apesar de ter sido um sucesso, tiraram logo de cartaz."), k: ["fue"],
            e: t("Un hecho pasado: indicativo, fue.", "A past fact: indicative, fue.", "Um fato passado: indicativo, fue."), h: t("Pretérito, tres letras.", "Preterite, three letters.", "Pretérito, três letras.") },
          { p: "Por mucho que lo ___ (repetir) la crítica, no es una obra maestra.", g: g("However much the critics repeat it, it isn’t a masterpiece.", "Por mais que a crítica repita, não é uma obra-prima."), k: ["repita"],
            e: t("Por mucho que + subjuntivo.", "Por mucho que + subjunctive.", "Por mucho que + subjuntivo."), h: t("repetir → repita", "repetir → repita", "repetir → repita") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos ideas con el conector que se pide.", "Join the two ideas with the connector given.", "Una as duas ideias com o conector pedido."),
        items: [
          { p: "Es lenta. Emociona. → (si bien)", k: ["Si bien es lenta, emociona."], e: t("Si bien + indicativo.", "Si bien + indicative.", "Si bien + indicativo."), h: t("Si bien es…", "Si bien es…", "Si bien es…") },
          { p: "Todos la recomiendan. No pienso verla. → (por más que)", k: ["Por más que todos la recomienden, no pienso verla.", "Por más que la recomienden todos, no pienso verla."], e: t("Por más que + subjuntivo.", "Por más que + subjunctive.", "Por más que + subjuntivo."), h: t("Por más que todos…", "Por más que todos…", "Por más que todos…") },
          { p: "Tiene erratas. Lo recomiendo. → (a pesar de que)", k: ["A pesar de que tiene erratas, lo recomiendo."], e: t("A pesar de que + indicativo para un hecho.", "A pesar de que + indicative for a fact.", "A pesar de que + indicativo para um fato."), h: t("A pesar de que…", "A pesar de que…", "A pesar de que…") },
          { p: "Puede que llueva. Voy al estreno. → (así)", k: ["Así llueva, voy al estreno."], e: t("Así + subjuntivo.", "Así + subjunctive.", "Así + subjuntivo."), h: t("Así llueva…", "Así llueva…", "Así llueva…") },
          { p: "Es muy buena actriz. Le dieron un papel pequeño. → (con lo… que)", k: ["Con lo buena actriz que es, le dieron un papel pequeño."], e: t("Con lo + adjetivo + que + indicativo.", "Con lo + adjective + que + indicative.", "Con lo + adjetivo + que + indicativo."), h: t("Con lo buena actriz…", "Con lo buena actriz…", "Con lo buena actriz…") },
          { p: "La crítica la elogia. A mí me pareció floja. → (aunque)", k: ["Aunque la crítica la elogia, a mí me pareció floja."], e: t("Aunque + indicativo: un hecho que cuentas.", "Aunque + indicative: a fact you tell.", "Aunque + indicativo: um fato que você conta."), h: t("Aunque la crítica…", "Aunque la crítica…", "Aunque la crítica…") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase de la reseña.", "Put the sentence from the review in order.", "Coloque a frase da resenha em ordem."),
        items: [
          { k: "Si bien el guion flojea, la fotografía es una maravilla.", g: g("Although the script is weak, the photography is wonderful.", "Embora o roteiro seja fraco, a fotografia é uma maravilha."), e: t("Concesión primero, juicio después.", "Concession first, judgement after.", "Concessão primeiro, juízo depois."), h: t("Empieza con Si bien.", "Start with Si bien.", "Comece com Si bien.") },
          { k: "Por más que me digan que es una obra maestra, me sobró una hora.", g: g("However much they tell me it is a masterpiece, it was an hour too long for me.", "Por mais que digam que é uma obra-prima, sobrou uma hora."), e: t("Por más que + subjuntivo.", "Por más que + subjunctive.", "Por más que + subjuntivo."), h: t("Empieza con Por más que.", "Start with Por más que.", "Comece com Por más que.") },
          { k: "Así no les guste el final, quédense hasta los créditos.", g: g("Even if you don’t like the ending, stay until the credits.", "Mesmo que não gostem do final, fiquem até os créditos."), e: t("Así + subjuntivo.", "Así + subjunctive.", "Así + subjuntivo."), h: t("Empieza con Así.", "Start with Así.", "Comece com Así.") },
          { k: "Con lo bien que escribe, sorprende ese final apresurado.", g: g("Considering how well she writes, that rushed ending is surprising.", "Escrevendo tão bem, esse final apressado surpreende."), e: t("Con lo… que + indicativo.", "Con lo… que + indicative.", "Con lo… que + indicativo."), h: t("Empieza con Con lo.", "Start with Con lo.", "Comece com Con lo.") },
          { k: "A pesar de sus defectos, es una despedida honesta.", g: g("Despite its flaws, it is an honest farewell.", "Apesar dos defeitos, é uma despedida honesta."), e: t("A pesar de + sustantivo.", "A pesar de + noun.", "A pesar de + substantivo."), h: t("Empieza con A pesar.", "Start with A pesar.", "Comece com A pesar.") },
          { k: "Aunque me paguen, no vuelvo a ver esa secuela.", g: g("Even if they pay me, I won’t watch that sequel again.", "Mesmo que me paguem, não vejo essa sequência de novo."), e: t("Aunque + subjuntivo: hipótesis.", "Aunque + subjunctive: hypothesis.", "Aunque + subjuntivo: hipótese."), h: t("Empieza con Aunque.", "Start with Aunque.", "Comece com Aunque.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe la reseña de la última película, serie o libro que terminaste, para una revista cultural.", "Write a review of the last film, series or book you finished, for a cultural magazine.", "Escreva a resenha do último filme, série ou livro que você terminou, para uma revista cultural."),
      ruta: ["Por más que me digan que…", "Si bien…", "Con lo … que…", "Así…", "Se la recomiendo a…"],
      lista: [
        t("Tiene un título que ya deja ver tu opinión.", "It has a title that already shows your opinion.", "Tem um título que já mostra sua opinião."),
        t("Usa tres conectores concesivos distintos.", "It uses three different concessive connectors.", "Usa três conectores concessivos diferentes."),
        t("Tiene un toque irónico o expresivo.", "It has an ironic or expressive touch.", "Tem um toque irônico ou expressivo."),
        t("Termina con una recomendación clara.", "It ends with a clear recommendation.", "Termina com uma recomendação clara.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
