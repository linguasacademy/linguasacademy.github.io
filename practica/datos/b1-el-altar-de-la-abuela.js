/* Práctica autónoma · B1 · El altar de la abuela (adultos, apoyo en inglés)
   Recordar las tradiciones de la familia: el imperfecto para las costumbres (ponía, hacíamos, era)
   y los relativos que / donde para describir cosas, personas y lugares. Día de Muertos. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["b1-el-altar-de-la-abuela"] = {
    tematica: "familia",
    objetivo: t("Contar las costumbres de tu familia en imperfecto y describir cosas y lugares con que / donde", "Tell your family’s traditions in the imperfect and describe things and places with que / donde", "Contar os costumes da sua família no imperfeito e descrever coisas e lugares com que / donde"),
    repaso: [
      t("el altar · las velas · las flores de cempasúchil", "the altar · the candles · the marigolds", "o altar · as velas · as flores de cempasúchil"),
      t("el pan de muerto · la calavera de azúcar · el papel picado", "the bread of the dead · the sugar skull · cut paper decorations", "o pão de muerto · a caveira de açúcar · o papel picado"),
      t("encender las velas · guardar las fotos", "to light the candles · to keep the photos", "acender as velas · guardar as fotos"),
      t("Cuando era niña, mi abuela siempre…", "When I was a girl, my grandmother always…", "Quando eu era criança, minha avó sempre…"),
      t("la casa donde vivía · la caja que guardaba", "the house where she lived · the box that she kept", "a casa onde morava · a caixa que guardava")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada cosa del altar con lo que es.", "Match each thing on the altar with what it is.", "Ligue cada coisa do altar ao que é."),
        pares: [
          ["el cempasúchil", t("la flor naranja de estos días", "the orange flower of these days", "a flor laranja destes dias")],
          ["las velas", t("dan luz a las almas", "they give light to the souls", "dão luz às almas")],
          ["el pan de muerto", t("un pan dulce y redondo", "a sweet round bread", "um pão doce e redondo")],
          ["la calavera de azúcar", t("un dulce con un nombre escrito", "a sweet with a name on it", "um doce com um nome escrito")],
          ["el papel picado", t("papel de colores recortado", "colourful cut-out paper", "papel colorido recortado")],
          ["el mole", t("salsa de chile y chocolate", "chilli and chocolate sauce", "molho de pimenta e chocolate")],
          ["el vaso de agua", t("para los que llegan con sed", "for the ones who arrive thirsty", "para os que chegam com sede")],
          ["la foto", t("va arriba, en el centro", "it goes at the top, in the middle", "vai em cima, no centro")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("¿Costumbre o una sola vez? Toca la forma que va.", "A habit or just once? Tap the form that fits.", "Costume ou uma vez só? Toque a forma certa."),
        items: [
          { p: "Cada año, mi abuela ___ el altar en la sala.", g: g("Every year, my grandmother set up the altar in the living room.", "Todo ano, minha avó montava o altar na sala."), o: ["ponía", "puso"], k: 0,
            e: t("Cada año = costumbre: ponía.", "Every year = habit: ponía.", "Todo ano = costume: ponía."), h: t("Busca la palabra que repite.", "Look for the word that repeats.", "Procure a palavra que repete.") },
          { p: "En 2019, la abuela ___ a Coyoacán.", g: g("In 2019, grandma moved to Coyoacán.", "Em 2019, a avó se mudou para Coyoacán."), o: ["se iba", "se fue"], k: 1,
            e: t("Una fecha, una sola vez: se fue.", "One date, just once: se fue.", "Uma data, uma vez só: se fue."), h: t("Pasó una vez.", "It happened once.", "Aconteceu uma vez.") },
          { p: "Siempre ___ a café y a pan en su casa.", g: g("Her house always smelled of coffee and bread.", "A casa dela sempre cheirava a café e pão."), o: ["olía", "olió"], k: 0,
            e: t("Siempre + descripción: olía.", "Always + description: olía.", "Sempre + descrição: olía."), h: t("Siempre pide imperfecto.", "Siempre calls for the imperfect.", "Siempre pede imperfeito.") },
          { p: "Cuando ___ niño, me daba miedo el cementerio.", g: g("When I was a boy, the cemetery scared me.", "Quando eu era criança, o cemitério me dava medo."), o: ["fui", "era"], k: 1,
            e: t("Edad o etapa de la vida: era.", "Age or stage of life: era.", "Idade ou fase da vida: era."), h: t("Imperfecto de ser.", "Imperfect of ser.", "Imperfeito de ser.") },
          { p: "Por la noche, ___ las velas y escuchábamos historias.", g: g("At night, we lit the candles and listened to stories.", "À noite, acendíamos as velas e ouvíamos histórias."), o: ["encendimos", "encendíamos"], k: 1,
            e: t("Va con escuchábamos: las dos son costumbre.", "It goes with escuchábamos: both are habits.", "Vai com escuchábamos: as duas são costume."), h: t("Mira el otro verbo.", "Look at the other verb.", "Olhe o outro verbo.") },
          { p: "Mi abuela ___ hace cinco años.", g: g("My grandmother died five years ago.", "Minha avó morreu há cinco anos."), o: ["moría", "murió"], k: 1,
            e: t("Hace cinco años, una vez: murió.", "Five years ago, once: murió.", "Há cinco anos, uma vez: murió."), h: t("Hace + tiempo = un momento.", "Hace + time = one moment.", "Hace + tempo = um momento.") },
          { p: "Mi hermano siempre ___ el papel picado.", g: g("My brother always cut out the paper decorations.", "Meu irmão sempre recortava o papel picado."), o: ["recortaba", "recortó"], k: 0,
            e: t("Siempre: recortaba.", "Always: recortaba.", "Sempre: recortaba."), h: t("Termina en -aba.", "It ends in -aba.", "Termina em -aba.") },
          { p: "Ese año ___ mucho y no fuimos al cementerio.", g: g("That year it rained a lot and we didn’t go to the cemetery.", "Naquele ano choveu muito e não fomos ao cemitério."), o: ["llovía", "llovió"], k: 1,
            e: t("Ese año, una vez, y va con fuimos: llovió.", "That year, once, and it goes with fuimos: llovió.", "Naquele ano, uma vez, e vai com fuimos: llovió."), h: t("Mira «no fuimos».", "Look at «no fuimos».", "Olhe «no fuimos».") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en imperfecto.", "Write the verb in the imperfect.", "Escreva o verbo no imperfeito."),
        items: [
          { p: "Mi abuela ___ (vivir) en una casa vieja.", g: g("My grandmother lived in an old house.", "Minha avó morava numa casa velha."), k: ["vivía"],
            e: t("-ir → -ía: vivía.", "-ir → -ía: vivía.", "-ir → -ía: vivía."), h: t("Ojo con la tilde en la í.", "Watch the accent on the í.", "Atenção ao acento no í.") },
          { p: "Nosotros ___ (cocinar) mole con ella.", g: g("We used to cook mole with her.", "Nós cozinhávamos mole com ela."), k: ["cocinábamos"],
            e: t("Nosotros, -ar: cocinábamos.", "We, -ar: cocinábamos.", "Nós, -ar: cocinábamos."), h: t("Tilde en la a de -ába-.", "Accent on the a of -ába-.", "Acento no a de -ába-.") },
          { p: "Yo ___ (ser) muy pequeña.", g: g("I was very small.", "Eu era muito pequena."), k: ["era"],
            e: t("Ser es irregular: era.", "Ser is irregular: era.", "Ser é irregular: era."), h: t("Tres letras.", "Three letters.", "Três letras.") },
          { p: "Mis tíos ___ (llegar) desde Puebla.", g: g("My uncles used to come from Puebla.", "Meus tios chegavam de Puebla."), k: ["llegaban"],
            e: t("Ellos, -ar: llegaban.", "They, -ar: llegaban.", "Eles, -ar: llegaban."), h: t("Termina en -aban.", "It ends in -aban.", "Termina em -aban.") },
          { p: "En el altar ___ (haber) muchas flores.", g: g("There were many flowers on the altar.", "No altar havia muitas flores."), k: ["había"],
            e: t("Haber: había, para describir.", "Haber: había, to describe.", "Haber: había, para descrever."), h: t("Empieza con h.", "It starts with h.", "Começa com h.") },
          { p: "Ella nos ___ (contar) historias de cada foto.", g: g("She used to tell us stories about each photo.", "Ela nos contava histórias de cada foto."), k: ["contaba"],
            e: t("-ar → -aba: contaba.", "-ar → -aba: contaba.", "-ar → -aba: contaba."), h: t("Termina en -aba.", "It ends in -aba.", "Termina em -aba.") },
          { p: "Tú ___ (ir) al cementerio con tu papá.", g: g("You used to go to the cemetery with your dad.", "Você ia ao cemitério com seu pai."), k: ["ibas"],
            e: t("Ir es irregular: ibas.", "Ir is irregular: ibas.", "Ir é irregular: ibas."), h: t("Cuatro letras.", "Four letters.", "Quatro letras.") },
          { p: "Mi abuelo ___ (tomar) el café bien cargado.", g: g("My grandfather drank his coffee really strong.", "Meu avô tomava o café bem forte."), k: ["tomaba"],
            e: t("Costumbre: tomaba.", "Habit: tomaba.", "Costume: tomaba."), h: t("Termina en -aba.", "It ends in -aba.", "Termina em -aba.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena el recuerdo.", "Put the memory in order.", "Coloque a lembrança em ordem."),
        items: [
          { k: "Cuando era niña, iba a casa de mi abuela.", g: g("When I was a girl, I used to go to my grandmother’s house.", "Quando era criança, eu ia à casa da minha avó."), e: t("Cuando era… abre el recuerdo.", "Cuando era… opens the memory.", "Cuando era… abre a lembrança."), h: t("Empieza con Cuando.", "Start with Cuando.", "Comece com Cuando.") },
          { k: "Vivía en una casa donde siempre olía a pan.", g: g("She lived in a house where it always smelled of bread.", "Morava numa casa onde sempre cheirava a pão."), e: t("Casa + donde + lo que pasaba allí.", "House + donde + what happened there.", "Casa + donde + o que acontecia lá."), h: t("Empieza con Vivía.", "Start with Vivía.", "Comece com Vivía.") },
          { k: "Tenía una caja que guardaba debajo de la cama.", g: g("She had a box that she kept under the bed.", "Tinha uma caixa que guardava debaixo da cama."), e: t("Caja + que + lo que hacía con ella.", "Box + que + what she did with it.", "Caixa + que + o que fazia com ela."), h: t("Empieza con Tenía.", "Start with Tenía.", "Comece com Tenía.") },
          { k: "Yo ponía las flores en el altar.", g: g("I used to put the flowers on the altar.", "Eu colocava as flores no altar."), e: t("Mi trabajo de cada año.", "My job every year.", "Meu trabalho de todo ano."), h: t("Empieza con Yo.", "Start with Yo.", "Comece com Yo.") },
          { k: "Mi hermano recortaba el papel picado.", g: g("My brother cut out the paper decorations.", "Meu irmão recortava o papel picado."), e: t("El trabajo del hermano.", "The brother’s job.", "O trabalho do irmão."), h: t("Empieza con Mi.", "Start with Mi.", "Comece com Mi.") },
          { k: "Por la noche encendíamos las velas.", g: g("At night we lit the candles.", "À noite acendíamos as velas."), e: t("Cuándo + qué hacíamos.", "When + what we did.", "Quando + o que fazíamos."), h: t("Empieza con Por.", "Start with Por.", "Comece com Por.") },
          { k: "Es la foto que más me gusta.", g: g("It’s the photo I like the most.", "É a foto de que mais gosto."), e: t("Foto + que + lo que dices de ella.", "Photo + que + what you say about it.", "Foto + que + o que você diz dela."), h: t("Empieza con Es.", "Start with Es.", "Comece com Es.") },
          { k: "Ahora soy yo la que pone el altar.", g: g("Now I’m the one who sets up the altar.", "Agora sou eu quem monta o altar."), e: t("Ahora: presente.", "Now: present.", "Agora: presente."), h: t("Empieza con Ahora.", "Start with Ahora.", "Comece com Ahora.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases con que o donde.", "Join the two sentences with que or donde.", "Una as duas frases com que ou donde."),
        items: [
          { p: "Mi abuela tenía una caja. + Guardaba la caja debajo de la cama.", k: ["Mi abuela tenía una caja que guardaba debajo de la cama."],
            e: t("Una cosa: que. No repitas «la caja».", "A thing: que. Don’t repeat «la caja».", "Uma coisa: que. Não repita «la caja»."), h: t("…una caja que…", "…una caja que…", "…una caja que…") },
          { p: "Era una casa vieja. + En la casa siempre olía a café.", k: ["Era una casa vieja donde siempre olía a café."],
            e: t("Un lugar donde pasa algo: donde.", "A place where something happens: donde.", "Um lugar onde algo acontece: donde."), h: t("…vieja donde…", "…vieja donde…", "…vieja donde…") },
          { p: "Mi tía hacía un mole. + El mole le gustaba a todos.", k: ["Mi tía hacía un mole que le gustaba a todos.", "Mi tía hacía un mole que les gustaba a todos."],
            e: t("Una cosa: que.", "A thing: que.", "Uma coisa: que."), h: t("…un mole que…", "…un mole que…", "…un mole que…") },
          { p: "Íbamos a un cementerio. + En el cementerio había música.", k: ["Íbamos a un cementerio donde había música.", "Ibamos a un cementerio donde había música."],
            e: t("Lugar: donde había música.", "Place: donde había música.", "Lugar: donde había música."), h: t("…cementerio donde…", "…cementerio donde…", "…cementerio donde…") },
          { p: "Tengo una tía. + Mi tía vive en Puebla.", k: ["Tengo una tía que vive en Puebla."],
            e: t("Una persona: que.", "A person: que.", "Uma pessoa: que."), h: t("…una tía que…", "…una tía que…", "…una tía que…") },
          { p: "Esa es la plaza. + En la plaza vendían pan de muerto.", k: ["Esa es la plaza donde vendían pan de muerto."],
            e: t("Lugar: donde vendían.", "Place: donde vendían.", "Lugar: donde vendían."), h: t("…la plaza donde…", "…la plaza donde…", "…la plaza donde…") },
          { p: "Es la foto. + Mi abuelo ponía la foto en el centro.", k: ["Es la foto que mi abuelo ponía en el centro."],
            e: t("Una cosa: que. «La foto» no se repite.", "A thing: que. «La foto» isn’t repeated.", "Uma coisa: que. «La foto» não se repete."), h: t("…la foto que…", "…la foto que…", "…la foto que…") },
          { p: "Recuerdo la cocina. + En la cocina preparábamos todo.", k: ["Recuerdo la cocina donde preparábamos todo."],
            e: t("Lugar: donde preparábamos.", "Place: donde preparábamos.", "Lugar: donde preparábamos."), h: t("…la cocina donde…", "…la cocina donde…", "…la cocina donde…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe una entrada de blog sobre una celebración de tu familia cuando eras niño o niña.", "Write a blog entry about a family celebration when you were a child.", "Escreva um post de blog sobre uma festa da sua família quando você era criança."),
      ruta: ["Cuando era niño/a, el … era mi día favorito.", "Mi abuela / mi papá siempre…", "Teníamos un … que…", "Íbamos a un lugar donde…", "Ahora…"],
      lista: [
        t("Tiene 3 costumbres en imperfecto.", "It has 3 habits in the imperfect.", "Tem 3 costumes no imperfeito."),
        t("Usa que para una cosa o una persona.", "It uses que for a thing or a person.", "Usa que para uma coisa ou pessoa."),
        t("Usa donde para un lugar.", "It uses donde for a place.", "Usa donde para um lugar."),
        t("Termina con lo que haces ahora.", "It ends with what you do now.", "Termina com o que você faz agora.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
