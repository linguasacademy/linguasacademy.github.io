/* Práctica autónoma · A2 · La lista del mercado (adultos, apoyo en inglés)
   Comprar en la plaza de mercado: cantidades (un kilo de, una libra de, una docena de…),
   ¿cuánto / cuánta / cuántos / cuántas?, y lo / la / los / las para no repetir el producto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-la-lista-del-mercado"] = {
    tematica: "compras",
    objetivo: t("Hacer la lista del mercado y comprar en la plaza con cantidades y precios", "Make a shopping list and buy at the market with amounts and prices", "Fazer a lista de compras e comprar na feira com quantidades e preços"),
    repaso: [
      t("un kilo de pollo · una libra de arroz (500 g)", "a kilo of chicken · a pound of rice (500 g in Colombia)", "um quilo de frango · uma libra de arroz (500 g na Colômbia)"),
      t("una docena de huevos · media docena = seis", "a dozen eggs · half a dozen = six", "uma dúzia de ovos · meia dúzia = seis"),
      t("¿A cómo está el kilo de pollo? — A 14.000.", "How much is a kilo of chicken? — 14,000.", "Quanto está o quilo de frango? — 14.000."),
      t("¿Cuánto arroz? ¿Cuánta leche? ¿Cuántos huevos? ¿Cuántas papas?", "How much rice? How much milk? How many eggs? How many potatoes?", "Quanto arroz? Quanto leite? Quantos ovos? Quantas batatas?"),
      t("¿El arroz? Ya lo tengo. ¿La torta? La compra Juli.", "The rice? I already have it. The cake? Juli is buying it.", "O arroz? Já tenho. O bolo? A Juli compra."),
      t("Deme dos kilos, por favor.", "Two kilos, please.", "Me dê dois quilos, por favor.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada cantidad con el producto que va.", "Match each amount with the product.", "Ligue cada quantidade ao produto."),
        pares: [
          ["una docena de", t("huevos", "eggs", "ovos")],
          ["un litro de", t("leche", "milk", "leite")],
          ["una botella de", t("aceite", "oil", "óleo")],
          ["un paquete de", t("café", "coffee", "café")],
          ["un kilo de", t("pollo", "chicken", "frango")],
          ["media libra de", t("queso", "cheese", "queijo")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la palabra que va.", "Tap the word that fits.", "Toque a palavra certa."),
        items: [
          { p: "¿___ huevos necesitamos?", g: g("How many eggs do we need?", "Quantos ovos precisamos?"), o: ["Cuántos", "Cuántas"], k: 0,
            e: t("los huevos → cuántos.", "los huevos is masculine plural → cuántos.", "los huevos é masculino plural → cuántos."),
            h: t("los huevos", "masculine plural", "masculino plural") },
          { p: "¿___ leche hay?", g: g("How much milk is there?", "Quanto leite tem?"), o: ["Cuánta", "Cuánto"], k: 0,
            e: t("la leche → cuánta.", "la leche is feminine → cuánta.", "la leche é feminino em espanhol → cuánta."),
            h: t("la leche", "la leche", "la leche") },
          { p: "¿___ cuesta el kilo?", g: g("How much is a kilo?", "Quanto custa o quilo?"), o: ["Cuánto", "Cuánta"], k: 0,
            e: t("Con un verbo, siempre cuánto.", "With a verb, always cuánto.", "Com verbo, sempre cuánto."),
            h: t("cuesta es un verbo", "cuesta is a verb", "cuesta é um verbo") },
          { p: "¿___ papas te doy?", g: g("How many potatoes shall I give you?", "Quantas batatas te dou?"), o: ["Cuántas", "Cuántos"], k: 0,
            e: t("las papas → cuántas.", "las papas is feminine plural → cuántas.", "las papas → cuántas."),
            h: t("las papas", "feminine plural", "feminino plural") },
          { p: "¿El arroz? Ya ___ tengo.", g: g("The rice? I already have it.", "O arroz? Já tenho."), o: ["lo", "la"], k: 0,
            e: t("el arroz → lo.", "el arroz is masculine → lo.", "el arroz → lo."),
            h: t("el arroz", "masculine", "masculino") },
          { p: "¿La torta? Juli ___ compra.", g: g("The cake? Juli is buying it.", "O bolo? A Juli compra."), o: ["la", "lo"], k: 0,
            e: t("la torta → la.", "la torta is feminine → la.", "la torta → la."),
            h: t("la torta", "feminine", "feminino") },
          { p: "¿Los limones? ___ traigo yo.", g: g("The limes? I’ll bring them.", "Os limões? Eu trago."), o: ["Los", "Las"], k: 0,
            e: t("los limones → los.", "los limones → los.", "los limones → los."),
            h: t("los limones", "masculine plural", "masculino plural") },
          { p: "Deme dos ___ de pollo.", g: g("Give me two kilos of chicken.", "Me dê dois quilos de frango."), o: ["kilos", "kilo"], k: 0,
            e: t("Dos o más → plural: kilos.", "Two or more → plural: kilos.", "Dois ou mais → plural: kilos."),
            h: t("dos → plural", "two → plural", "dois → plural") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la cantidad.", "Write the amount.", "Escreva a quantidade."),
        items: [
          { p: "12 huevos = una ___ de huevos", g: g("12 eggs", "12 ovos"), k: ["docena"],
            e: t("12 = una docena.", "12 = una docena.", "12 = una docena."), h: t("Empieza con d.", "It starts with d.", "Começa com d.") },
          { p: "6 huevos = ___ docena de huevos", g: g("6 eggs", "6 ovos"), k: ["media"],
            e: t("docena es femenina: media docena.", "docena is feminine: media docena.", "docena é feminino: media docena."), h: t("la mitad", "half", "metade") },
          { p: "500 g de arroz = una ___ de arroz", g: g("500 g of rice (in Colombia)", "500 g de arroz (na Colômbia)"), k: ["libra"],
            e: t("En Colombia, una libra = 500 g.", "In Colombia, una libra = 500 g.", "Na Colômbia, una libra = 500 g."), h: t("Empieza con l.", "It starts with l.", "Começa com l.") },
          { p: "½ kg de zanahorias = ___ kilo de zanahorias", g: g("half a kilo of carrots", "meio quilo de cenouras"), k: ["medio"],
            e: t("kilo es masculino: medio kilo.", "kilo is masculine: medio kilo.", "kilo é masculino: medio kilo."), h: t("la mitad", "half", "metade") },
          { p: "Un litro ___ leche.", g: g("A litre of milk.", "Um litro de leite."), k: ["de"],
            e: t("cantidad + de + producto.", "amount + de + product.", "quantidade + de + produto."), h: t("dos letras", "two letters", "duas letras") },
          { p: "40.000 pesos = cuarenta ___ pesos", g: g("forty thousand pesos", "quarenta mil pesos"), k: ["mil"],
            e: t("40.000 = cuarenta mil.", "40,000 = cuarenta mil.", "40.000 = cuarenta mil."), h: t("1.000", "1,000", "1.000") },
          { p: "¿___ cuesta la libra de tomate?", g: g("How much is a pound of tomatoes?", "Quanto custa a libra de tomate?"), k: ["Cuánto", "Cuanto"],
            e: t("Con un verbo, siempre cuánto.", "With a verb, always cuánto.", "Com verbo, sempre cuánto."), h: t("cuesta es un verbo", "cuesta is a verb", "cuesta é um verbo") },
          { p: "¿Las papas? Ya ___ tengo.", g: g("The potatoes? I already have them.", "As batatas? Já tenho."), k: ["las"],
            e: t("las papas → las.", "las papas → las.", "las papas → las."), h: t("femenino plural", "feminine plural", "feminino plural") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "¿A cómo está el kilo de pollo?", g: g("How much is a kilo of chicken?", "Quanto está o quilo de frango?"),
            e: t("¿A cómo está + el kilo de…?", "¿A cómo está + el kilo de…?", "¿A cómo está + el kilo de…?"), h: t("Empieza con ¿A.", "Start with ¿A.", "Comece com ¿A.") },
          { k: "Deme una docena de huevos.", g: g("Give me a dozen eggs.", "Me dê uma dúzia de ovos."),
            e: t("Deme + cantidad + de + producto.", "Deme + amount + de + product.", "Deme + quantidade + de + produto."), h: t("Empieza con Deme.", "Start with Deme.", "Comece com Deme.") },
          { k: "Ya lo tengo.", g: g("I already have it.", "Já tenho."),
            e: t("lo va antes del verbo.", "lo goes before the verb.", "lo vai antes do verbo."), h: t("Empieza con Ya.", "Start with Ya.", "Comece com Ya.") },
          { k: "Las gaseosas las compra Andrés.", g: g("Andrés is buying the sodas.", "O Andrés compra os refrigerantes."),
            e: t("las + compra: antes del verbo.", "las + compra: before the verb.", "las + compra: antes do verbo."), h: t("Empieza con Las gaseosas.", "Start with Las gaseosas.", "Comece com Las gaseosas.") },
          { k: "¿Cuántos aguacates compras?", g: g("How many avocados are you buying?", "Quantos abacates você compra?"),
            e: t("¿Cuántos + producto + verbo?", "¿Cuántos + product + verb?", "¿Cuántos + produto + verbo?"), h: t("Empieza con ¿Cuántos.", "Start with ¿Cuántos.", "Comece com ¿Cuántos.") },
          { k: "La leche ya la tengo.", g: g("I already have the milk.", "O leite eu já tenho."),
            e: t("la va antes del verbo.", "la goes before the verb.", "la vai antes do verbo."), h: t("Empieza con La leche.", "Start with La leche.", "Comece com La leche.") },
          { k: "Son treinta y ocho mil pesos.", g: g("That’s thirty-eight thousand pesos.", "São trinta e oito mil pesos."),
            e: t("Son + número + pesos.", "Son + number + pesos.", "Son + número + pesos."), h: t("Empieza con Son.", "Start with Son.", "Comece com Son.") },
          { k: "¿Cuánta carne quieres?", g: g("How much meat do you want?", "Quanta carne você quer?"),
            e: t("la carne → cuánta.", "la carne → cuánta.", "la carne → cuánta."), h: t("Empieza con ¿Cuánta.", "Start with ¿Cuánta.", "Comece com ¿Cuánta.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("No repitas el producto: usa lo, la, los o las.", "Don’t repeat the product: use lo, la, los or las.", "Não repita o produto: use lo, la, los ou las."),
        items: [
          { p: "Yo compro el pollo. → Yo…", k: ["Yo lo compro.", "Lo compro."],
            e: t("el pollo → lo, antes del verbo.", "el pollo → lo, before the verb.", "el pollo → lo, antes do verbo."), h: t("lo compro", "lo compro", "lo compro") },
          { p: "Juli trae la torta. → Juli…", k: ["Juli la trae.", "La trae."],
            e: t("la torta → la.", "la torta → la.", "la torta → la."), h: t("la trae", "la trae", "la trae") },
          { p: "Ya tengo las servilletas. → Ya…", k: ["Ya las tengo."],
            e: t("las servilletas → las.", "las servilletas → las.", "las servilletas → las."), h: t("las tengo", "las tengo", "las tengo") },
          { p: "Andrés hace el arroz. → Andrés…", k: ["Andrés lo hace.", "Andres lo hace.", "Lo hace."],
            e: t("el arroz → lo.", "el arroz → lo.", "el arroz → lo."), h: t("lo hace", "lo hace", "lo hace") },
          { p: "Lavamos los platos. → (Nosotros)…", k: ["Los lavamos.", "Nosotros los lavamos."],
            e: t("los platos → los.", "los platos → los.", "los platos → los."), h: t("los lavamos", "los lavamos", "los lavamos") },
          { p: "Necesito la leche. → (Yo)…", k: ["La necesito.", "Yo la necesito."],
            e: t("la leche → la.", "la leche → la.", "la leche → la."), h: t("la necesito", "la necesito", "la necesito") },
          { p: "Compramos los aguacates. → (Nosotros)…", k: ["Los compramos.", "Nosotros los compramos."],
            e: t("los aguacates → los.", "los aguacates → los.", "los aguacates → los."), h: t("los compramos", "los compramos", "los compramos") },
          { p: "Caro trae las gaseosas. → Caro…", k: ["Caro las trae.", "Las trae."],
            e: t("las gaseosas → las.", "las gaseosas → las.", "las gaseosas → las."), h: t("las trae", "las trae", "las trae") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe al grupo qué compraste para el almuerzo y quién trae cada cosa.", "Write to the group: what you bought for lunch and who brings what.", "Escreva ao grupo o que você comprou para o almoço e quem traz cada coisa."),
      ruta: ["¡Hola a todos! Ya tengo…", "Compré un kilo de… / una docena de…", "¿Cuántos… compras?", "El jugo lo traigo yo.", "La torta la compra…"],
      lista: [
        t("Tiene 3 cantidades (kilo, libra, docena…).", "It has 3 amounts (kilo, libra, docena…).", "Tem 3 quantidades (kilo, libra, docena…)."),
        t("Hace una pregunta con cuánto / cuánta / cuántos / cuántas.", "It asks a question with cuánto / cuánta / cuántos / cuántas.", "Faz uma pergunta com cuánto / cuánta / cuántos / cuántas."),
        t("Usa lo / la / los / las antes del verbo dos veces.", "It uses lo / la / los / las before the verb twice.", "Usa lo / la / los / las antes do verbo duas vezes.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
