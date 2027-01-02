/* Práctica autónoma · Portugués A1 · Me vê um coco, por favor (adultos · PT-S2 comprar y pagar, PT-P3 números y precios) · contexto nuevo: la panadería del barrio · estilo libro (ene. 2027) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["pt-a1-me-ve-um-coco"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "comida",
    objetivo: t("Al terminar, podrás pedir en portugués, decir cuántos quieres, entender el precio y pagar.", "By the end, you'll be able to order in Portuguese, say how many you want, understand the price and pay.", "Ao terminar, você conseguirá pedir, dizer quantos quer, entender o preço e pagar."),
    repaso: [
      t("En el mostrador, pides un solo café.", "Can I get a coffee, please?", "Me vê um café, por favor."),
      t("Pides dos botellas de agua y dices que no quieres más.", "Two waters, that's all.", "Duas águas, só isso."),
      t("Preguntas el precio y te lo dicen.", "How much is it? · It's sixteen reais.", "Quanto é? · São dezesseis reais."),
      t("Quieres saber si puedes pagar sin billetes.", "Do you take cards?", "Aceita cartão?"),
      t("Pagaste con un billete grande y no te devuelven nada.", "Where's my change?", "Cadê o meu troco?")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "canudo", c: t("Lo usas para tomarte el coco.", "You drink the coconut with it.", "Você bebe o coco com ele.") },
          { k: "troco", c: t("Las vueltas: lo que te devuelven.", "The money you get back.", "O dinheiro que volta para você.") },
          { k: "sede", c: t("Si la tienes, quieres agua.", "When you have it, you want water.", "Quem tem quer beber água.") },
          { k: "cadeira", c: t("En ella te sientas.", "You sit on it.", "Você senta nela.") },
          { k: "dinheiro", c: t("Billetes y monedas.", "Notes and coins.", "Notas e moedas.") },
          { k: "maquininha", c: t("Por ella pasas la tarjeta.", "You tap your card on it.", "Você passa o cartão nela.") },
          { k: "gelado", c: t("Muy frío.", "Very cold.", "Muito frio.") },
          { k: "errado", c: t("Que no está bien.", "Not right.", "Não está certo.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Ocho personas piden en la panadería. Escribe el número con palabras.", "Eight people order at the bakery. Write the number in words.", "Oito pessoas pedem na padaria. Escreva o número com palavras."),
        items: [
          { p: "Me vê ___ cafés, por favor. (2)", k: ["dois"], e: t("o café. Con «o»: «dois cafés».", "o café. With «o»: «dois cafés».", "o café. Com «o»: «dois cafés»."), h: m("d…") },
          { p: "Quero ___ água sem gás. (1)", k: ["uma"], e: t("a água. Con «a»: «uma água».", "a água. With «a»: «uma água».", "a água. Com «a»: «uma água»."), h: m("u…") },
          { p: "Me vê ___ limonadas. (2)", k: ["duas"], e: t("a limonada. Con «a»: «duas limonadas».", "a limonada. With «a»: «duas limonadas».", "a limonada. Com «a»: «duas limonadas»."), h: m("d…") },
          { p: "Eu quero ___ pão com queijo. (1)", k: ["um"], e: t("o pão. Con «o»: «um pão».", "o pão. With «o»: «um pão».", "o pão. Com «o»: «um pão»."), h: m("u…") },
          { p: "São ___ pães, por favor. (6)", k: ["seis"], e: t("El seis no cambia.", "Six does not change.", "O seis não muda."), h: m("s…") },
          { p: "Me vê ___ sucos de laranja. (2)", k: ["dois"], e: t("o suco. Con «o»: «dois sucos».", "o suco. With «o»: «dois sucos».", "o suco. Com «o»: «dois sucos»."), h: m("d…") },
          { p: "Cadê as ___ águas? (2)", k: ["duas"], e: t("a água. Con «a»: «duas águas».", "a água. With «a»: «duas águas».", "a água. Com «a»: «duas águas»."), h: m("d…") },
          { p: "Me vê ___ pizzas. (3)", k: ["três"], e: t("El tres no cambia, pero lleva tilde: «três».", "Three does not change, but it has an accent: «três».", "O três não muda e tem acento: «três»."), h: m("t…") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Es tu turno en la panadería: elige, arma y completa.", "It is your turn at the bakery: choose, build and complete.", "É a sua vez na padaria: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Padeiro", "Oi! O que vai ser?"], ["Você", "___ um pão com queijo, por favor."]], o: [m("Me vê"), m("Cadê")], k: 0, e: t("Para pedir: «me vê…». «Cadê» pregunta dónde está algo.", "To order: «me vê…». «Cadê» asks where something is.", "Para pedir: «me vê…». «Cadê» pergunta onde está.") },
          { tipo: "dialogo", l: [["Padeiro", "Mais alguma coisa?"], ["Você", "Não, ___."]], o: [m("com sede"), m("errado"), m("só isso")], k: 2, e: t("Ya no quieres nada más: «só isso».", "You want nothing else: «só isso».", "Você não quer mais nada: «só isso».") },
          { tipo: "ordena", p: t("Preguntas si puedes pagar con tarjeta.", "Do you take cards here?", "Você pergunta se pode pagar com cartão."), k: ["Vocês aceitam cartão?"], x: ["troco", "aceito"], e: t("Con «vocês»: «aceitam».", "With «vocês»: «aceitam».", "Com «vocês»: «aceitam».") },
          { tipo: "elige", p: "O bolo custa 60 reais: ___ reais.", o: [m("setenta"), m("sessenta")], k: 1, e: t("60 es «sessenta», como «seis». 70 es «setenta», como «sete».", "60 is «sessenta», like «seis». 70 is «setenta», like «sete».", "60 é «sessenta», como «seis». 70 é «setenta», como «sete».") },
          { tipo: "completa", p: "Quanto é? São 15 reais: ___ reais.", k: ["quinze"], e: t("15 se escribe «quinze», con z.", "15 is «quinze», with a z.", "15 é «quinze», com z."), h: m("q…") },
          { tipo: "dialogo", l: [["Padeiro", "Aqui estão os três cafés."], ["Você", "Desculpa, são ___, não três."]], o: [m("duas"), m("dois")], k: 1, e: t("o café. Con «o»: «dois cafés».", "o café. With «o»: «dois cafés».", "o café. Com «o»: «dois cafés».") },
          { tipo: "ordena", p: t("Pagaste con 50 y falta algo.", "Where is my change?", "Você pagou com 50 e falta alguma coisa."), k: ["Cadê o meu troco?"], x: ["minha", "quanto"], e: t("«O troco» es masculino: «o meu troco».", "«Troco» is masculine: «o meu troco».", "«Troco» é masculino: «o meu troco».") },
          { tipo: "elige", p: "São 32 cadeiras: trinta e ___.", o: [m("dois"), m("duas")], k: 1, e: t("a cadeira. Con «a»: «trinta e duas cadeiras».", "a cadeira. With «a»: «trinta e duas cadeiras».", "a cadeira. Com «a»: «trinta e duas cadeiras».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa. Los números, con palabras.", "Write the full sentence. Numbers in words.", "Escreva a frase completa. Os números, com palavras."),
        items: [
          { p: "me vê · 2 · café", k: ["Me vê dois cafés.", "Me vê dois cafés, por favor."], e: t("o café. Con «o»: «dois cafés».", "o café. With «o»: «dois cafés».", "o café. Com «o»: «dois cafés»."), h: m("Me vê…") },
          { p: "me vê · 2 · limonada", k: ["Me vê duas limonadas.", "Me vê duas limonadas, por favor."], e: t("a limonada. Con «a»: «duas limonadas».", "a limonada. With «a»: «duas limonadas».", "a limonada. Com «a»: «duas limonadas»."), h: m("Me vê…") },
          { p: "quero · 1 · água gelada", k: ["Quero uma água gelada.", "Eu quero uma água gelada.", "Quero uma água gelada, por favor.", "Eu quero uma água gelada, por favor."], e: t("a água. Con «a»: «uma água gelada».", "a água. With «a»: «uma água gelada».", "a água. Com «a»: «uma água gelada»."), h: m("Quero…") },
          { p: "são · 29 · real", k: ["São vinte e nove reais."], e: t("El plural de «real» es «reais», y va «e» entre los números.", "The plural of «real» is «reais», with «e» between the numbers.", "O plural de «real» é «reais», com «e» entre os números."), h: m("São…") },
          { p: "são · 16 · real", k: ["São dezesseis reais."], e: t("16 es una sola palabra: «dezesseis».", "16 is one word: «dezesseis».", "16 é uma palavra só: «dezesseis»."), h: m("São…") },
          { p: "eu · pagar · cartão", k: ["Eu vou pagar no cartão.", "Vou pagar no cartão.", "Eu pago no cartão.", "Pago no cartão.", "Eu vou pagar com cartão.", "Vou pagar com cartão.", "Eu pago com cartão.", "Pago com cartão."], e: t("Se dice «no cartão» o «com cartão».", "You can say «no cartão» or «com cartão».", "Pode ser «no cartão» ou «com cartão»."), h: m("Vou…") }
        ]
      }
    ],
    reto: {
      consigna: t("Llegas a la panadería y pides el desayuno para tres personas: dos quieren lo mismo y una quiere algo diferente. Di cuántas cosas quieres, pregunta el precio y di cómo pagas. El panadero te dice: «Hoje não tem café». Contesta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are at the bakery and order breakfast for three people: two want the same and one wants something different. Say how many of each, ask the price and say how you will pay. The baker says: «Hoje não tem café». Answer. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você chega à padaria e pede o café da manhã para três pessoas: duas querem a mesma coisa e uma quer outra. Diga quantas coisas quer, pergunte o preço e diga como paga. O padeiro diz: «Hoje não tem café». Responda. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Oi! Me vê dois… e uma…, por favor.", "Quanto é? Aceita…?", "Então me vê…"],
      lista: [
        t("Cuántos: um, uma, dois o duas.", "How many: um, uma, dois or duas.", "Quantos: um, uma, dois ou duas."),
        t("La pregunta del precio y cómo pagas.", "The price question and how you pay.", "A pergunta do preço e como você paga."),
        t("Qué pides si no hay café.", "What you order if there is no coffee.", "O que você pede se não tem café.")
      ],
      min: 3, max: 4, unidad: "frases"
    }
  };
})();
