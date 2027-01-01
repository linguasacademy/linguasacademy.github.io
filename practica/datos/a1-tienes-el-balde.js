/* Práctica autónoma · A1 niños · ¿Tienes el balde? (G3: tener — tengo, tienes, tiene; un, una, unos, unas; ¿Tienes…? Sí, tengo… / No, no tengo) · estilo libro (dic. 2026)
   Como un juego: crucigrama de la playa, mezcla de fotos / sí o no / chat / elegir, clasifica (un / una / unos / unas), arma y completa, corrige y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { balde: U("1606459881381-2240e5f87bd4"), pelota: U("1498747946579-bde604cb8f44"), chanclas: U("1683808417467-4a4e20c011da"), gafas: U("1559582125-d397e59103f0"), sombrero: U("1732024696005-b729da3151da"), toalla: U("1752993199307-66911e813abc") };
  var YO = t("Con «yo»: tengo.", "With «yo»: tengo.", "Com «yo»: tengo.");
  var TU = t("Con «tú»: tienes.", "With «tú»: tienes.", "Com «tú»: tienes.");
  var EL = t("Con «él» o «ella»: tiene.", "With «él» or «ella»: tiene.", "Com «él» ou «ella»: tiene.");

  (window.PRACTICA = window.PRACTICA || {})["a1-tienes-el-balde"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás decir qué tienes y preguntar qué tiene otra persona: tengo, tienes, tiene; un, una, unos, unas.", "By the end, you'll be able to say what you have and ask what someone else has: tengo, tienes, tiene; un, una, unos, unas.", "Ao terminar, você conseguirá dizer o que tem e perguntar o que outra pessoa tem: tengo, tienes, tiene; un, una, unos, unas."),
    repaso: [
      t("Tengo un balde y una pala.", "I have a bucket and a spade.", "Tenho um balde e uma pá."),
      t("¿Tienes una toalla? · Sí, tengo una toalla.", "Do you have a towel? · Yes, I have a towel.", "Você tem uma toalha? · Sim, tenho uma toalha."),
      t("Ella tiene un sombrero.", "She has a hat.", "Ela tem um chapéu."),
      t("No, no tengo gafas de sol.", "No, I don't have sunglasses.", "Não, não tenho óculos de sol."),
      t("Tengo unas chanclas.", "I have some flip-flops.", "Tenho uns chinelos.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Escribe las cosas de la playa.", "Write the beach things.", "Escreva as coisas da praia."),
        items: [
          { k: "balde", c: t("Llevas agua o arena en él.", "bucket", "balde") },
          { k: "pala", c: t("Con ella sacas arena.", "spade", "pá") },
          { k: "pelota", c: t("Es redonda. Juegas con ella.", "ball", "bola") },
          { k: "toalla", c: t("Para secarte.", "towel", "toalha") },
          { k: "sombrero", c: t("Va en la cabeza, contra el sol.", "hat", "chapéu") },
          { k: "arena", c: t("El piso de la playa.", "sand", "areia") },
          { k: "mar", c: t("Mucha agua salada.", "sea", "mar") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("¿Qué tiene? Mira y responde.", "What does he or she have? Look and answer.", "O que ele ou ela tem? Olhe e responda."),
        items: [
          { tipo: "foto", p: "Ana tiene unas gafas de sol.", f: [F.sombrero, F.chanclas, F.gafas], alt: [t("un sombrero", "a hat", "um chapéu"), t("unas chanclas", "some flip-flops", "uns chinelos"), t("unas gafas de sol", "some sunglasses", "uns óculos de sol")], k: 2, e: t("gafas de sol = para los ojos.", "gafas de sol = sunglasses.", "gafas de sol = óculos de sol.") },
          { tipo: "vf", f: F.pelota, alt: t("Una pelota de colores en el agua", "A colourful ball in the water", "Uma bola colorida na água"), p: "Tengo una toalla.", k: 1, e: t("No: es una pelota.", "No: it is a ball.", "Não: é uma bola.") },
          { tipo: "dialogo", l: [["A", "¿Tienes una pala?"], ["B", "Sí, ___ una pala."]], o: [m("tienes"), m("tengo"), m("tiene")], k: 1, e: YO },
          { tipo: "elige", p: "Mi hermano ___ un balde.", o: [m("tiene"), m("tengo"), m("tienes")], k: 0, e: EL },
          { tipo: "foto", p: "Tengo un sombrero.", f: [F.toalla, F.sombrero, F.balde], alt: [t("una toalla", "a towel", "uma toalha"), t("un sombrero", "a hat", "um chapéu"), t("un balde", "a bucket", "um balde")], k: 1, e: t("sombrero = para la cabeza.", "sombrero = hat.", "sombrero = chapéu.") },
          { tipo: "vf", f: F.chanclas, alt: t("Unas chanclas en la arena", "Some flip-flops in the sand", "Uns chinelos na areia"), p: "Tengo unas chanclas.", k: 0, e: t("Sí: unas chanclas.", "Yes: some flip-flops.", "Sim: uns chinelos.") },
          { tipo: "dialogo", l: [["A", "¿Tú ___ gafas de sol?"], ["B", "No, no tengo."]], o: [m("tengo"), m("tiene"), m("tienes")], k: 2, e: TU },
          { tipo: "elige", p: "Tengo ___ sombrilla.", o: [m("un"), m("una"), m("unos")], k: 1, e: t("la sombrilla → una sombrilla.", "la sombrilla → una sombrilla.", "la sombrilla → una sombrilla.") }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿un, una, unos o unas? Pon cada cosa en su grupo.", "un, una, unos or unas? Put each thing in its group.", "un, una, unos ou unas? Coloque cada coisa no seu grupo."),
        grupos: [m("un"), m("una"), m("unos"), m("unas")],
        items: [
          { p: "balde", k: 0, e: t("el balde → un balde", "el balde → un balde", "el balde → un balde") },
          { p: "toalla", k: 1, e: t("la toalla → una toalla", "la toalla → una toalla", "la toalla → una toalla") },
          { p: "chanclas", k: 3, e: t("las chanclas → unas chanclas", "las chanclas → unas chanclas", "las chanclas → unas chanclas") },
          { p: "sombrero", k: 0, e: t("el sombrero → un sombrero", "el sombrero → un sombrero", "el sombrero → un sombrero") },
          { p: "baldes", k: 2, e: t("los baldes → unos baldes", "los baldes → unos baldes", "los baldes → unos baldes") },
          { p: "pelota", k: 1, e: t("la pelota → una pelota", "la pelota → una pelota", "la pelota → una pelota") },
          { p: "gafas de sol", k: 3, e: t("las gafas → unas gafas", "las gafas → unas gafas", "las gafas → unas gafas") },
          { p: "sombreros", k: 2, e: t("los sombreros → unos sombreros", "los sombreros → unos sombreros", "los sombreros → unos sombreros") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["Tengo una toalla y un balde.", "Tengo un balde y una toalla."], x: ["tiene", "unos"], p: t("Hablas de ti: dos cosas tuyas para la playa.", "You talk about yourself: two of your beach things.", "Você fala de você: duas coisas suas para a praia."), e: YO },
          { tipo: "completa", p: "¿Tú ___ una pelota?", k: ["tienes"], e: TU },
          { tipo: "ordena", k: "¿Tienes un sombrero?", p: t("Preguntas a tu amigo por algo para la cabeza.", "You ask your friend about something for the head.", "Você pergunta ao amigo por algo para a cabeça."), x: ["tengo", "una"], e: TU },
          { tipo: "completa", p: "Mi mamá ___ unas gafas de sol.", k: ["tiene"], e: EL },
          { tipo: "ordena", pista: "e", k: "No, no tengo chanclas.", x: ["tiene", "sí"], p: t("Tu amigo pregunta. Tú no las tienes.", "Your friend asks. You don't have them.", "Seu amigo pergunta. Você não os tem."), e: t("No, no tengo…", "No, no tengo… = No, I don't have…", "No, no tengo… = Não, não tenho…") },
          { tipo: "completa", p: "Tengo ___ camisetas. (una / unas)", k: ["unas"], e: t("las camisetas → unas camisetas", "las camisetas → unas camisetas", "las camisetas → unas camisetas") },
          { tipo: "ordena", k: "Ella tiene un balde.", p: t("Hablas de una niña y de su balde.", "You talk about a girl and her bucket.", "Você fala de uma menina e do balde dela."), x: ["tengo", "una"], e: EL }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige la frase. Escríbela bien.", "Fix the sentence. Write it correctly.", "Corrija a frase. Escreva certo."),
        items: [
          { p: "Yo tiene una pelota.", k: ["Yo tengo una pelota.", "Tengo una pelota."], e: YO, h: t("Yo ten…", "Yo ten…", "Yo ten…") },
          { p: "Tengo un toalla.", k: ["Tengo una toalla."], e: t("la toalla → una toalla", "la toalla → una toalla", "la toalla → una toalla") },
          { p: "¿Tú tiene un balde?", k: ["¿Tú tienes un balde?", "¿Tienes un balde?"], e: TU },
          { p: "Mi papá tengo un sombrero.", k: ["Mi papá tiene un sombrero."], e: EL },
          { p: "Tengo unos chanclas.", k: ["Tengo unas chanclas."], e: t("las chanclas → unas chanclas", "las chanclas → unas chanclas", "las chanclas → unas chanclas") },
          { p: "No, no tienes gafas. (yo)", k: ["No, no tengo gafas."], e: YO }
        ]
      }
    ],
    reto: {
      consigna: t("Vas a la playa. Escribe qué tienes en tu bolso. ¡Ups! Tu hermano tiene tu pelota. Escribe qué tiene él ahora. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are going to the beach. Write what you have in your bag. Oops! Your brother has your ball. Write what he has now. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você vai à praia. Escreva o que tem na sua bolsa. Ops! Seu irmão está com a sua bola. Escreva o que ele tem agora. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Tengo un ___ y una ___.", "No tengo ___.", "Mi hermano tiene mi ___."],
      lista: [
        t("Uso «tengo».", "I use «tengo».", "Uso «tengo»."),
        t("Uso un, una, unos o unas.", "I use un, una, unos or unas.", "Uso un, una, unos ou unas."),
        t("Digo qué tiene mi hermano ahora.", "I say what my brother has now.", "Digo o que meu irmão tem agora.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
