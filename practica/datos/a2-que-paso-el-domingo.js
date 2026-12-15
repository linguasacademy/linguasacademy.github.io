/* Práctica autónoma · A2 · ¿Qué pasó el domingo? (adultos, comprensión lectora)
   Pretérito indefinido: regulares (-é, -aste, -ó, -amos, -aron / -í, -iste, -ió, -imos, -ieron) y fui, hice, estuve, tuve. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-que-paso-el-domingo"] = {
    tematica: "comida",
    objetivo: t("Contar lo que pasó con el pretérito indefinido", "Tell what happened with the simple past (pretérito indefinido)", "Contar o que aconteceu com o pretérito indefinido"),
    repaso: [
      t("ayer · anoche · el domingo · la semana pasada · el año pasado", "yesterday · last night · on Sunday · last week · last year", "ontem · ontem à noite · no domingo · semana passada · ano passado"),
      t("cociné · cocinaste · cocinó · cocinamos · cocinaron", "I cooked · you cooked · he cooked · we cooked · they cooked", "cozinhei · cozinhaste · cozinhou · cozinhamos · cozinharam"),
      t("comí · comiste · comió · comimos · comieron", "I ate · you ate · she ate · we ate · they ate", "comi · comeste · comeu · comemos · comeram"),
      t("ir / ser: fui, fue · hacer: hice, hizo", "to go / to be: fui, fue · to do: hice, hizo", "ir / ser: fui, foi · fazer: fiz, fez"),
      t("estar: estuve, estuvo · tener: tuve, tuvo", "to be: estuve, estuvo · to have: tuve, tuvo", "estar: estive, esteve · ter: tive, teve")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Pasa ahora o ya terminó? Pon cada frase en su caja.", "Is it happening now or is it finished? Put each sentence in its box.", "Acontece agora ou já terminou? Coloque cada frase na sua caixa."),
        grupos: [t("Ahora o siempre (presente)", "Now or always (present)", "Agora ou sempre (presente)"), t("Ya terminó (pasado)", "Finished (past)", "Já terminou (passado)")],
        items: [
          { p: "Hoy cocino una paella.", k: 0, e: t("«Hoy» y «cocino»: presente.", "«Hoy» and «cocino»: present.", "«Hoy» e «cocino»: presente."), h: t("Mira la palabra de tiempo: hoy.", "Look at the time word: hoy.", "Olhe a palavra de tempo: hoy.") },
          { p: "Ayer cociné una paella.", k: 1, e: t("«Ayer» y «cociné»: pasado.", "«Ayer» and «cociné»: past.", "«Ayer» e «cociné»: passado."), h: t("«Ayer» ya pasó.", "«Ayer» is over.", "«Ayer» já passou.") },
          { p: "El domingo ganó Mújica.", k: 1, e: t("«Ganó» con tilde: él ganó.", "«Ganó» with an accent: he won.", "«Ganó» com acento: ele ganhou."), h: t("La tilde está en la última sílaba.", "The accent is on the last syllable.", "O acento está na última sílaba.") },
          { p: "Mi hermana gana el premio.", k: 0, e: t("«Gana» sin tilde: presente.", "«Gana» without accent: present.", "«Gana» sem acento: presente."), h: t("No hay tilde.", "There is no accent.", "Não há acento.") },
          { p: "Anoche fuimos al cine.", k: 1, e: t("«Anoche» + «fuimos»: pasado.", "«Anoche» + «fuimos»: past.", "«Anoche» + «fuimos»: passado."), h: t("«Anoche» ya pasó.", "«Anoche» is over.", "«Anoche» já passou.") },
          { p: "Siempre comemos juntos.", k: 0, e: t("«Siempre» es un hábito: presente.", "«Siempre» is a habit: present.", "«Siempre» é um hábito: presente."), h: t("«Siempre» no dice un momento terminado.", "«Siempre» is not a finished moment.", "«Siempre» não diz um momento terminado.") },
          { p: "La semana pasada viajaron a Cali.", k: 1, e: t("«La semana pasada» + «viajaron»: pasado.", "«La semana pasada» + «viajaron»: past.", "«La semana pasada» + «viajaron»: passado."), h: t("Mira «la semana pasada».", "Look at «la semana pasada».", "Olhe «la semana pasada».") },
          { p: "Todos los días hablas con tu mamá.", k: 0, e: t("«Todos los días»: presente.", "«Todos los días»: present.", "«Todos los días»: presente."), h: t("Es algo de todos los días.", "It happens every day.", "Acontece todos os dias.") },
          { p: "Ayer estuve en casa.", k: 1, e: t("«Estuve» es el pasado de «estar».", "«Estuve» is the past of «estar».", "«Estuve» é o passado de «estar»."), h: t("«Ayer» ya pasó.", "«Ayer» is over.", "«Ayer» já passou.") },
          { p: "Ahora hago la cena.", k: 0, e: t("«Ahora» y «hago»: presente.", "«Ahora» and «hago»: present.", "«Ahora» e «hago»: presente."), h: t("«Ahora» es este momento.", "«Ahora» is this moment.", "«Ahora» é este momento.") }
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige la forma correcta del pasado.", "Choose the correct past form.", "Escolha a forma correta do passado."),
        items: [
          { p: "Ayer yo ___ una paella.", o: ["cocino", "cociné", "cocinó"], k: 1, e: t("yo → -é: cociné. «Cocino» es presente.", "yo → -é: cociné. «Cocino» is present.", "yo → -é: cociné. «Cocino» é presente."), h: t("Mira el «yo».", "Look at «yo».", "Olhe o «yo».") },
          { p: "El domingo ella ___ el primer premio.", o: ["ganó", "gané", "gana"], k: 0, e: t("ella → -ó: ganó.", "ella → -ó: ganó.", "ela → -ó: ganó."), h: t("Mira el «ella».", "Look at «ella».", "Olhe o «ella».") },
          { p: "Anoche nosotros ___ en un restaurante.", o: ["comimos", "comieron", "como"], k: 0, e: t("nosotros → -imos: comimos.", "nosotros → -imos: comimos.", "nós → -imos: comimos."), h: t("Mira el «nosotros».", "Look at «nosotros».", "Olhe o «nosotros».") },
          { p: "La semana pasada ustedes ___ a Cali.", o: ["viajan", "viajaron", "viajó"], k: 1, e: t("ustedes → -aron: viajaron.", "ustedes → -aron: viajaron.", "vocês → -aron: viajaron."), h: t("«Ustedes» es plural.", "«Ustedes» is plural.", "«Ustedes» é plural.") },
          { p: "Ayer tú ___ la cena.", o: ["preparaste", "preparó", "preparas"], k: 0, e: t("tú → -aste: preparaste.", "tú → -aste: preparaste.", "você → -aste: preparaste."), h: t("Mira el «tú».", "Look at «tú».", "Olhe o «tú».") },
          { p: "El año pasado yo ___ en otra ciudad.", o: ["viví", "vivo", "vivió"], k: 0, e: t("yo → -í: viví.", "yo → -í: viví.", "eu → -í: viví."), h: t("«El año pasado» ya pasó.", "«El año pasado» is over.", "«El año pasado» já passou.") },
          { p: "Ayer mi hermano ___ muchas fotos.", o: ["hizo", "hace", "hice"], k: 0, e: t("hacer es irregular: él hizo.", "hacer is irregular: él hizo.", "hacer é irregular: él hizo."), h: t("«Mi hermano» es «él».", "«Mi hermano» is «él».", "«Mi hermano» é «él».") },
          { p: "Anoche ellos ___ mucha hambre.", o: ["tuvieron", "tuvo", "tienen"], k: 0, e: t("tener es irregular: ellos tuvieron.", "tener is irregular: ellos tuvieron.", "tener é irregular: ellos tuvieron."), h: t("«Ellos» es plural.", "«Ellos» is plural.", "«Ellos» é plural.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en pasado. Cuidado con las tildes.", "Write the verb in the past. Watch the accents.", "Escreva o verbo no passado. Cuidado com os acentos."),
        items: [
          { p: "Ayer yo ___ (ir) al concurso.", k: ["fui"], e: t("ir, yo → fui.", "ir, yo → fui.", "ir, eu → fui."), h: t("Es irregular: fui.", "It is irregular: fui.", "É irregular: fui.") },
          { p: "Mi hermano ___ (hacer) una foto.", k: ["hizo"], e: t("hacer, él → hizo.", "hacer, él → hizo.", "hacer, ele → hizo."), h: t("Es irregular: hizo.", "It is irregular: hizo.", "É irregular: hizo.") },
          { p: "Ellos ___ (estar) allí toda la tarde.", k: ["estuvieron"], e: t("estar, ellos → estuvieron.", "estar, ellos → estuvieron.", "estar, eles → estuvieron."), h: t("Empieza con «estuv-».", "It starts with «estuv-».", "Começa com «estuv-».") },
          { p: "Ayer tú ___ (tener) mucha hambre.", k: ["tuviste"], e: t("tener, tú → tuviste.", "tener, tú → tuviste.", "ter, você → tuviste."), h: t("Empieza con «tuv-».", "It starts with «tuv-».", "Começa com «tuv-».") },
          { p: "Anoche nosotros ___ (ir) al cine.", k: ["fuimos"], e: t("ir, nosotros → fuimos.", "ir, nosotros → fuimos.", "ir, nós → fuimos."), h: t("Es irregular: fuimos.", "It is irregular: fuimos.", "É irregular: fuimos.") },
          { p: "Ayer yo ___ (hacer) la cena.", k: ["hice"], e: t("hacer, yo → hice.", "hacer, yo → hice.", "fazer, eu → hice."), h: t("Es irregular: hice.", "It is irregular: hice.", "É irregular: hice.") },
          { p: "Ella ___ (tener) un día muy largo.", k: ["tuvo"], e: t("tener, ella → tuvo.", "tener, ella → tuvo.", "ter, ela → tuvo."), h: t("Sin tilde: tuvo.", "No accent: tuvo.", "Sem acento: tuvo.") },
          { p: "Anoche tú ___ (estar) en casa.", k: ["estuviste"], e: t("estar, tú → estuviste.", "estar, tú → estuviste.", "estar, você → estuviste."), h: t("Empieza con «estuv-».", "It starts with «estuv-».", "Começa com «estuv-».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa en pasado. Cuidado con las tildes.", "Write the full sentence in the past. Watch the accents.", "Escreva a frase completa no passado. Cuidado com os acentos."),
        items: [
          { p: "ayer · yo · cocinar · arroz", k: ["Ayer cociné arroz.", "Ayer yo cociné arroz."], e: t("yo → cociné (con tilde).", "yo → cociné (with accent).", "eu → cociné (com acento)."), h: t("Ayer cociné…", "Ayer cociné…", "Ayer cociné…") },
          { p: "el domingo · mis amigos · salir · temprano", k: ["El domingo mis amigos salieron temprano."], e: t("ellos → salieron.", "ellos → salieron.", "eles → salieron."), h: t("El domingo mis amigos…", "El domingo mis amigos…", "El domingo mis amigos…") },
          { p: "anoche · ustedes · llamar · a su mamá", k: ["Anoche ustedes llamaron a su mamá."], e: t("ustedes → llamaron; mamá lleva tilde.", "ustedes → llamaron; «mamá» has an accent.", "vocês → llamaron; «mamá» leva acento."), h: t("Anoche ustedes…", "Anoche ustedes…", "Anoche ustedes…") },
          { p: "ayer · tú · beber · jugo de mango", k: ["Ayer bebiste jugo de mango.", "Ayer tú bebiste jugo de mango."], e: t("tú → bebiste.", "tú → bebiste.", "você → bebiste."), h: t("Ayer bebiste…", "Ayer bebiste…", "Ayer bebiste…") },
          { p: "la semana pasada · nosotros · viajar · a Valencia", k: ["La semana pasada viajamos a Valencia.", "La semana pasada nosotros viajamos a Valencia."], e: t("nosotros → viajamos.", "nosotros → viajamos.", "nós → viajamos."), h: t("La semana pasada viajamos…", "La semana pasada viajamos…", "La semana pasada viajamos…") },
          { p: "anoche · yo · hablar · con mi hermana", k: ["Anoche hablé con mi hermana.", "Anoche yo hablé con mi hermana."], e: t("yo → hablé (con tilde).", "yo → hablé (with accent).", "eu → hablé (com acento)."), h: t("Anoche hablé…", "Anoche hablé…", "Anoche hablé…") },
          { p: "el sábado · ella · ir · al mercado", k: ["El sábado fue al mercado.", "El sábado ella fue al mercado."], e: t("ir, ella → fue (sin tilde).", "ir, ella → fue (no accent).", "ir, ela → fue (sem acento)."), h: t("El sábado fue…", "El sábado fue…", "El sábado fue…") },
          { p: "ayer · nosotros · hacer · una paella", k: ["Ayer hicimos una paella.", "Ayer nosotros hicimos una paella."], e: t("hacer, nosotros → hicimos.", "hacer, nosotros → hicimos.", "fazer, nós → hicimos."), h: t("Ayer hicimos…", "Ayer hicimos…", "Ayer hicimos…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo te escribe: «¿Qué hiciste el fin de semana? ¿Adónde fuiste y con quién estuviste?». Respóndele.", "A friend writes: «¿Qué hiciste el fin de semana? ¿Adónde fuiste y con quién estuviste?». Reply to him.", "Um amigo escreve: «¿Qué hiciste el fin de semana? ¿Adónde fuiste y con quién estuviste?». Responda a ele."),
      ruta: ["Hola. El sábado fui a… y hice…", "Estuve con… · Comimos…", "Un abrazo."],
      lista: [
        t("Una palabra de tiempo: ayer, el sábado, el domingo…", "A time word: ayer, el sábado, el domingo…", "Uma palavra de tempo: ayer, el sábado, el domingo…"),
        t("Tres verbos en pasado.", "Three verbs in the past.", "Três verbos no passado."),
        t("Uno de los cuatro rebeldes: fui, hice, estuve o tuve.", "One of the four rebels: fui, hice, estuve or tuve.", "Um dos quatro rebeldes: fui, hice, estuve ou tuve.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
