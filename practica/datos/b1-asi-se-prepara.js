/* Práctica autónoma · B1 · Así se prepara (adultos · G28 «se» impersonal y pasiva refleja en recetas) · estilo libro (dic. 2026)
   Crucigrama de verbos de cocina, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (orden → «se») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { mesa: U("1766596663327-b932edfe968b"), sopa: U("1644753787097-37de1f3fc9b4"), pica: U("1514986888952-8cd320577b68"), zana: U("1584615467007-0e3e604e9183"), cocina: U("1766431045706-c67756d66257") };
  var A = {
    mesa: t("Tomates y huevos en la cocina", "Tomatoes and eggs in the kitchen", "Tomates e ovos na cozinha"),
    sopa: t("Un plato de sopa con papa", "A bowl of potato soup", "Um prato de sopa com batata"),
    pica: t("Unas manos pican cilantro", "Hands chopping coriander", "Mãos picando coentro"),
    zana: t("Zanahorias peladas en una tabla", "Peeled carrots on a board", "Cenouras descascadas numa tábua"),
    cocina: t("Una cocina con estufa", "A kitchen with a stove", "Uma cozinha com fogão")
  };

  (window.PRACTICA = window.PRACTICA || {})["b1-asi-se-prepara"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "comida",
    objetivo: t("Al terminar, podrás explicar cómo se prepara un plato con «se» (se pela, se pelan, se le echa) y los pasos en orden.", "By the end, you'll be able to explain how a dish is made with «se» (se pela, se pelan, se le echa) and the steps in order.", "Ao terminar, você conseguirá explicar como se prepara um prato com «se» (se pela, se pelan, se le echa) e os passos em ordem."),
    repaso: [
      t("Se pela la papa. · Se pelan las papas.", "The potato is peeled. · The potatoes are peeled.", "Descasca-se a batata. · Descascam-se as batatas."),
      t("Se cocina a fuego lento. · Se revuelve de vez en cuando.", "It's cooked on a low heat. · Stir from time to time.", "Cozinha-se em fogo baixo. · Mexe-se de vez em quando."),
      t("Se le echa sal al gusto. · una pizca de sal", "Add salt to taste. · a pinch of salt", "Põe-se sal a gosto. · uma pitada de sal"),
      t("Primero se… · Luego se… · Al final se sirve…", "First… · Then… · Finally it's served…", "Primeiro… · Depois… · No final serve-se…"),
      t("desmechar el pollo · sofreír la cebolla", "shred the chicken · fry the onion lightly", "desfiar o frango · refogar a cebola")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la cocina.", "Complete the kitchen crossword.", "Complete as palavras cruzadas da cozinha."),
        items: [
          { k: "pelar", c: "Quitarle la cáscara a la papa." },
          { k: "picar", c: "Cortar en trozos muy pequeños." },
          { k: "hervir", c: "Calentar el agua hasta que hace burbujas." },
          { k: "revolver", c: "Mover la sopa con una cuchara." },
          { k: "batir", c: "Mezclar los huevos rápido con un tenedor." },
          { k: "sofreir", c: "Freír un poco, con poco aceite: la cebolla para el hogao." },
          { k: "desmechar", c: "Separar el pollo cocido en tiras." },
          { k: "olla", c: "Recipiente hondo para hacer sopa." },
          { k: "sarten", c: "Recipiente plano para freír." }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.pica, alt: A.pica, p: "Aquí se pelan las papas con un cuchillo.", k: 1, e: t("No: aquí se pica el cilantro.", "No: here the coriander is being chopped.", "Não: aqui se pica o coentro.") },
          { tipo: "dialogo", l: [["Laura", "¿Cómo se hace el hogao?"], ["Mateo", "Primero se ___ los tomates y la cebolla."]], o: [m("pican"), m("pica"), m("picamos")], k: 0, e: t("Los tomates (plural) → se pican.", "Los tomates (plural) → se pican.", "Los tomates (plural) → se pican.") },
          { tipo: "foto", p: "Se sirve caliente, en plato hondo.", f: [F.zana, F.sopa, F.mesa], alt: [A.zana, A.sopa, A.mesa], k: 1, e: t("Es la sopa.", "It's the soup.", "É a sopa.") },
          { tipo: "ordena", p: t("Explica cómo se cocina la sopa.", "Explain how the soup is cooked.", "Explique como se cozinha a sopa."), k: ["La sopa se cocina a fuego lento.", "A fuego lento se cocina la sopa.", "Se cocina la sopa a fuego lento."], x: ["cocinan", "en"], e: t("Una cosa (la sopa) → se cocina.", "One thing (la sopa) → se cocina.", "Uma coisa (la sopa) → se cocina.") },
          { tipo: "vf", f: F.zana, alt: A.zana, p: "Las zanahorias ya se pelaron.", k: 0, e: t("Sí: están peladas.", "Yes: they're peeled.", "Sim: estão descascadas.") },
          { tipo: "dialogo", l: [["Abuela", "A la sopa se ___ echa una pizca de sal."], ["Nieto", "¿Nada más una pizca?"]], o: [m("le"), m("lo"), m("la")], k: 0, e: t("Se le echa sal (a la sopa).", "Se le echa sal (to the soup).", "Se le echa sal (na sopa).") },
          { tipo: "foto", p: "Aquí se cocina: hay una estufa.", f: [F.cocina, F.pica, F.sopa], alt: [A.cocina, A.pica, A.sopa], k: 0, e: t("La cocina con estufa.", "The kitchen with a stove.", "A cozinha com fogão.") },
          { tipo: "ordena", p: t("Di cómo se sirven las arepas.", "Say how the arepas are served.", "Diga como se servem as arepas."), k: ["Las arepas se sirven calientes.", "Se sirven calientes las arepas."], x: ["sirve", "frías"], e: t("Las arepas (plural) → se sirven.", "Las arepas (plural) → se sirven.", "Las arepas (plural) → se sirven.") },
          { tipo: "vf", f: F.mesa, alt: A.mesa, p: "Con lo que hay en la mesa se pueden hacer huevos pericos.", k: 0, e: t("Sí: hay tomates y huevos.", "Yes: there are tomatoes and eggs.", "Sim: há tomates e ovos.") },
          { tipo: "dialogo", l: [["Chef", "Cuando la cebolla esté dorada, se ___ los tomates."], ["Ayudante", "Listo, ya los echo."]], o: [m("agregan"), m("agrega"), m("agregó")], k: 0, e: t("los tomates → se agregan.", "los tomates → se agregan.", "los tomates → se agregan.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["Se pelan las papas.", "Se pelan las papas", "Las papas se pelan."], e: t("«Papas» está en plural: el verbo también.", "«Papas» is plural, and so is the verb.", "«Papas» está no plural: o verbo também.") },
          { tipo: "ordena", pista: "e", k: "Se le echa sal al gusto.", x: ["lo", "echan"], e: t("al gusto = como te guste.", "al gusto = to taste.", "al gusto = a gosto.") },
          { tipo: "dialogo", l: [["Ana", "¿Y la crema de leche?"], ["Carlos", "Se ___ en la mesa, aparte."]], o: [m("pone"), m("ponen"), m("pongo")], k: 0, e: t("la crema → se pone.", "la crema → se pone.", "la crema → se pone.") },
          { tipo: "ordena", pista: "e", k: ["Se cocina a fuego lento.", "Se cocina a fuego lento", "A fuego lento se cocina."], e: t("a fuego lento = con poco fuego.", "a fuego lento = on a low heat.", "a fuego lento = em fogo baixo.") },
          { tipo: "ordena", pista: "e", k: "Se desmecha el pollo y se vuelve a echar a la olla.", x: ["desmechan", "sartén"], e: t("desmechar = separar en tiras.", "desmechar = shred.", "desmechar = desfiar.") },
          { tipo: "ordena", pista: "e", k: ["Se baten los huevos.", "Se baten los huevos", "Los huevos se baten."], e: t("«Huevos» está en plural: el verbo también.", "«Huevos» is plural, and so is the verb.", "«Huevos» está no plural: o verbo também.") },
          { tipo: "dialogo", l: [["Turista", "¿Los patacones se hacen con papa?"], ["Señora", "No, se hacen con plátano ___."]], o: [m("verde"), m("maduro"), m("frito")], k: 0, e: t("Patacones: plátano verde.", "Patacones: green plantain.", "Patacones: banana-da-terra verde.") },
          { tipo: "ordena", pista: "e", k: ["Primero se calienta el aceite en la sartén.", "Primero se calienta en la sartén el aceite.", "El aceite se calienta primero en la sartén.", "Primero el aceite se calienta en la sartén.", "Se calienta primero el aceite en la sartén."], x: ["calientan", "olla"], p: t("Un solo ingrediente: el verbo con «se» va en singular.", "One ingredient: the «se» verb is singular.", "Um só ingrediente: o verbo com «se» fica no singular."), e: t("el aceite → se calienta.", "el aceite → se calienta.", "el aceite → se calienta.") },
          { tipo: "ordena", pista: "e", k: ["Se revuelve de vez en cuando.", "Se revuelve de vez en cuando", "De vez en cuando se revuelve."], e: t("de vez en cuando = a veces.", "de vez en cuando = from time to time.", "de vez en cuando = de vez em quando.") },
          { tipo: "ordena", pista: "e", k: ["Al final se sirven calientes.", "Al final se sirven calientes", "Se sirven calientes al final."], e: t("Al final = en el último paso.", "Al final = finally.", "Al final = no final.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pasa la orden a una receta con «se».", "Turn the command into a recipe step with «se».", "Passe a ordem para uma receita com «se»."),
        items: [
          { p: "Pela las zanahorias.", k: ["Se pelan las zanahorias."], e: t("las zanahorias → se pelan", "las zanahorias → se pelan", "las zanahorias → se pelan"), h: t("Se pel…", "Se pel…", "Se pel…") },
          { p: "Lava el arroz.", k: ["Se lava el arroz."], e: t("el arroz → se lava", "el arroz → se lava", "el arroz → se lava"), h: t("Se lav…", "Se lav…", "Se lav…") },
          { p: "Échale sal a la sopa.", k: ["Se le echa sal a la sopa.", "Se le echa sal a la sopa", "Se le echa sal."], e: t("échale → se le echa", "échale → se le echa", "échale → se le echa"), h: t("Se le…", "Se le…", "Se le…") },
          { p: "Corta el pollo.", k: ["Se corta el pollo."], e: t("el pollo → se corta", "el pollo → se corta", "el pollo → se corta"), h: t("Se cort…", "Se cort…", "Se cort…") },
          { p: "Exprime los limones.", k: ["Se exprimen los limones."], e: t("los limones → se exprimen", "los limones → se exprimen", "los limones → se exprimen"), h: t("Se exprim…", "Se exprim…", "Se exprim…") },
          { p: "Agrega los tomates.", k: ["Se agregan los tomates.", "Se agregan los tomates"], e: t("los tomates → se agregan", "los tomates → se agregan", "los tomates → se agregan"), h: t("Se agreg…", "Se agreg…", "Se agreg…") },
          { p: "Cocina todo a fuego lento.", k: ["Se cocina todo a fuego lento.", "Se cocina todo a fuego lento"], e: t("todo → se cocina", "todo → se cocina", "todo → se cocina"), h: t("Se coc…", "Se coc…", "Se coc…") },
          { p: "Sirve las papas con salsa.", k: ["Se sirven las papas con salsa.", "Las papas se sirven con salsa."], e: t("las papas → se sirven", "las papas → se sirven", "las papas → se sirven"), h: t("Se sirv…", "Se sirv…", "Se sirv…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe para un blog de cocina cómo se prepara un plato de tu país. Un lector comenta que en su ciudad no se consigue uno de los ingredientes: explica con qué se puede reemplazar y qué cambia en la preparación. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write for a cooking blog how a dish from your country is made. A reader says one of the ingredients can't be found in their city: explain what it can be replaced with and what changes in the recipe. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva para um blog de culinária como se prepara um prato do seu país. Um leitor comenta que na cidade dele não se encontra um dos ingredientes: explique com o que se pode substituir e o que muda no preparo. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Para este plato se necesita…", "Primero se…", "Luego se…", "Cuando esté…, se le agrega…", "Al final se sirve con…", "Si no se consigue…, se puede usar… y se cocina…"],
      lista: [
        t("Un verbo en plural con «se»: «se pelan», «se agregan»…", "A plural verb with «se»: «se pelan», «se agregan»…", "Um verbo no plural com «se»: «se pelan», «se agregan»…"),
        t("«se le echa» o «se le agrega».", "«se le echa» or «se le agrega».", "«se le echa» ou «se le agrega»."),
        t("Los pasos en orden: primero, luego, al final.", "The steps in order: primero, luego, al final.", "Os passos em ordem: primero, luego, al final."),
        t("Con qué se reemplaza el ingrediente que no se consigue.", "What replaces the ingredient that can't be found.", "Com o que se substitui o ingrediente que não se encontra.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
