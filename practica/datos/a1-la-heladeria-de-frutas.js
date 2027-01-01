/* Práctica autónoma · A1 niños · La heladería de frutas (gustar) · estilo libro (dic. 2026)
   Contexto nuevo: almuerzo en casa de un amigo. Clasifica, mezcla, crucigrama, mezcla, corrige y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id, x) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60" + (x || ""); };
  var F = { tomates: U("1582284540020-8acbe03f4924"), sopa: U("1547592166-23ac45744acd", "&crop=focalpoint&fp-x=.53&fp-y=.55&fp-z=1.3"), huevos: U("1498654077810-12c21d4d6dc3") };
  var TO = t("muchos tomates rojos", "lots of red tomatoes", "muitos tomates vermelhos"), SO = t("un plato de sopa", "a bowl of soup", "um prato de sopa"), HU = t("huevos en su caja", "eggs in their box", "ovos na caixa");
  var UNO = t("Una cosa: gusta.", "One thing: gusta.", "Uma coisa: gusta.");
  var DOS = t("Dos o más: gustan.", "Two or more: gustan.", "Duas ou mais: gustan.");

  (window.PRACTICA = window.PRACTICA || {})["a1-la-heladeria-de-frutas"] = {
    estilo: "libro",
    tematica: "comida",
    repasoTipo: "parejas",
    objetivo: t("Al terminar, podrás decir qué comida te gusta y qué no: me gusta la sopa, no me gustan los tomates.", "By the end, you'll be able to say what food you like and don't like: me gusta la sopa, no me gustan los tomates.", "Ao terminar, você conseguirá dizer de que comida gosta e de que não gosta: me gusta la sopa, no me gustan los tomates."),
    repaso: [
      t("Me gusta la sopa.", "I like soup.", "Eu gosto de sopa."),
      t("Me gustan los huevos.", "I like eggs.", "Eu gosto de ovos."),
      t("No me gustan los tomates.", "I don't like tomatoes.", "Eu não gosto de tomate."),
      t("¿Te gusta el arroz?", "Do you like rice?", "Você gosta de arroz?"),
      t("¿Te gustan las arepas?", "Do you like arepas?", "Você gosta de arepas?")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Gusta o gustan? Pon cada comida en su grupo.", "Gusta or gustan? Put each food in its group.", "Gusta ou gustan? Coloque cada comida no seu grupo."),
        grupos: [m("Me gusta…"), m("Me gustan…")],
        items: [
          { p: "los huevos", k: 1, e: DOS },
          { p: "la sopa", k: 0, e: UNO },
          { p: "el arroz", k: 0, e: t("El arroz: una cosa. Gusta.", "El arroz: one thing. Gusta.", "El arroz: uma coisa. Gusta.") },
          { p: "las arepas", k: 1, e: DOS },
          { p: "el queso", k: 0, e: UNO },
          { p: "los tomates", k: 1, e: DOS },
          { p: "el jugo", k: 0, e: UNO }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Almuerzas en casa de un amigo. Mira y responde.", "You are having lunch at a friend's house. Look and answer.", "Você almoça na casa de um amigo. Olhe e responda."),
        items: [
          { tipo: "foto", p: "Me gustan los huevos.", f: [F.tomates, F.huevos, F.sopa], alt: [TO, HU, SO], k: 1, e: t("los huevos", "eggs", "ovos") },
          { tipo: "elige", p: "Me ___ la sopa de tu mamá.", o: [m("gusto"), m("gustan"), m("gusta")], k: 2, e: UNO },
          { tipo: "vf", f: F.tomates, alt: TO, p: "Son muchos tomates. Digo: «me gustan».", k: 0, e: t("Sí: los tomates, gustan.", "Yes: los tomates, gustan.", "Sim: los tomates, gustan.") },
          { tipo: "dialogo", l: [["A", "¿Te ___ las arepas?"], ["B", "Sí, con queso."]], o: [m("gustan"), m("gusta"), m("gustas")], k: 0, e: DOS },
          { tipo: "foto", p: "No me gusta la sopa.", f: [F.huevos, F.tomates, F.sopa], alt: [HU, TO, SO], k: 2, e: t("la sopa", "soup", "sopa") },
          { tipo: "dialogo", l: [["A", "¿Te gusta el arroz?"], ["B", "No, no ___ gusta."]], o: [m("te"), m("me"), m("yo")], k: 1, e: t("Hablas de ti: me gusta.", "You talk about yourself: me gusta.", "Você fala de si: me gusta.") },
          { tipo: "elige", p: "¿Te gustan ___ tomates?", o: [m("los"), m("el"), m("las")], k: 0, e: t("tomates → los", "tomates → los", "tomates → los") },
          { tipo: "vf", f: F.sopa, alt: SO, p: "Es una sopa. Digo: «me gustan».", k: 1, e: t("Una sopa: me gusta.", "One soup: me gusta.", "Uma sopa: me gusta.") }
        ]
      },
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la comida.", "Complete the food crossword.", "Complete as palavras cruzadas da comida."),
        items: [
          { k: "sopa", c: t("Es caliente y se come con cuchara.", "Soup, in Spanish.", "É quente e se come com colher.") },
          { k: "arroz", c: t("Es blanco y son muchos granos pequeños.", "Rice, in Spanish.", "É branco e tem muitos grãos pequenos.") },
          { k: "queso", c: t("Se hace con leche. Al ratón le gusta.", "Cheese, in Spanish.", "É feito com leite. O rato gosta dele.") },
          { k: "arepa", c: t("Es redonda y de maíz.", "A round corn bread from Colombia.", "É redonda e de milho, típica da Colômbia.") },
          { k: "huevo", c: t("Viene de la gallina.", "Egg, in Spanish.", "Vem da galinha.") },
          { k: "tomate", c: t("Es rojo y va en la ensalada.", "Tomato, in Spanish.", "É vermelho e vai na salada.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Habla con la mamá de tu amigo.", "Talk to your friend's mum.", "Fale com a mãe do seu amigo."),
        items: [
          { tipo: "ordena", pista: "e", k: "Me gusta la sopa.", x: ["gustan", "yo"], p: t("La sopa: ¡qué rica!", "The soup: yummy!", "A sopa: que delícia!"), e: UNO },
          { tipo: "completa", p: "¿Te ___ los huevos?", k: ["gustan"], e: DOS },
          { tipo: "ordena", k: "No me gustan los tomates.", x: ["gusta"], p: t("Los tomates: no, gracias.", "Tomatoes: no, thank you.", "Os tomates: não, obrigado."), e: DOS },
          { tipo: "completa", p: "No me ___ el queso.", k: ["gusta"], e: UNO },
          { tipo: "ordena", pista: "e", k: "¿Te gustan las arepas?", x: ["gusta"], p: t("Pregúntale a tu amigo por las arepas.", "Ask your friend about arepas.", "Pergunte ao seu amigo sobre as arepas."), e: DOS },
          { tipo: "completa", p: "A mí ___ gusta el jugo de mango.", k: ["me"], e: t("a mí → me gusta", "a mí → me gusta", "a mí → me gusta") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige la frase. Escríbela bien.", "Fix the sentence. Write it correctly.", "Corrija a frase. Escreva certo."),
        items: [
          { p: "Me gusta los huevos.", k: ["Me gustan los huevos."], e: DOS, h: t("Me gust…", "Me gust…", "Me gust…") },
          { p: "Yo gusto la sopa.", k: ["Me gusta la sopa.", "A mí me gusta la sopa."], e: t("Di: me gusta.", "Say: me gusta.", "Diga: me gusta.") },
          { p: "No me gustan el queso.", k: ["No me gusta el queso."], e: UNO },
          { p: "¿Te gusta las arepas?", k: ["¿Te gustan las arepas?"], e: DOS },
          { p: "Me gusta arroz.", k: ["Me gusta el arroz."], e: t("Falta «el»: el arroz.", "«el» is missing: el arroz.", "Falta «el»: el arroz.") },
          { p: "Me no gustan los tomates.", k: ["No me gustan los tomates."], e: t("«No» va primero.", "«No» goes first.", "«No» vem primeiro.") }
        ]
      }
    ],
    reto: {
      consigna: t("Mañana almuerzas en casa de un amigo. Escríbele a su mamá qué te gusta y qué no. ¡Ups! No hay lo que te gusta: escribe otra comida. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tomorrow you are having lunch at a friend's house. Write to your friend's mum what you like and don't like. Oops! They don't have what you like: write another food. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Amanhã você almoça na casa de um amigo. Escreva para a mãe dele do que você gosta e do que não gosta. Ops! Não tem o que você gosta: escreva outra comida. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Me gusta ___.", "No me gustan ___.", "También me gustan ___."],
      lista: [
        t("Digo qué me gusta.", "I say what I like.", "Digo do que eu gosto."),
        t("Digo qué no me gusta.", "I say what I don't like.", "Digo do que eu não gosto."),
        t("Digo otra comida que me gusta.", "I say another food I like.", "Digo outra comida de que gosto.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
