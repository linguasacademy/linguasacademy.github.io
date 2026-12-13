/* Práctica autónoma · A1 · ¿Cómo se escribe? (adultos, apoyo en inglés)
   Deletrear y dar tus datos en una recepción: el alfabeto (be larga, ve corta), me llamo / te llamas / se llama,
   soy de / es de, tengo … años, con yo, tú y usted. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a1-como-se-escribe"] = {
    tematica: "presentaciones",
    objetivo: t("Deletrear tu nombre y dar tus datos en una recepción", "Spell your name and give your details at a reception", "Soletrar o seu nome e dar os seus dados numa recepção"),
    repaso: [
      t("¿Cómo se llama usted? — Me llamo Laura.", "What is your name? — My name is Laura.", "Como o senhor/a senhora se chama? — Eu me chamo Laura."),
      t("¿Cómo se escribe su apellido? — Se escribe cu, u, i, ene, te, e, erre, o.", "How do you spell your surname? — Q, U, I, N, T, E, R, O.", "Como se escreve o seu sobrenome? — Q, U, I, N, T, E, R, O."),
      t("Soy de Canadá. Mi mamá es de Colombia.", "I’m from Canada. My mum is from Colombia.", "Sou do Canadá. A minha mãe é da Colômbia."),
      t("Tengo cuarenta y dos años.", "I’m forty-two.", "Tenho quarenta e dois anos."),
      t("En Colombia: be larga (B) y ve corta (V).", "In Colombia: «be larga» (B) and «ve corta» (V).", "Na Colômbia: be larga (B) e ve corta (V)."),
      t("la recepción · la escarapela · la ficha de registro", "reception · name badge · registration card", "a recepção · o crachá · a ficha de cadastro"),
      t("la habitación · la llave · la puerta", "the room · the key · the door", "o quarto · a chave · a porta"),
      t("el apellido · se escribe · con tilde", "surname · it’s spelled · with an accent mark", "o sobrenome · se escreve · com acento")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada letra con su nombre.", "Match each letter with its name.", "Ligue cada letra ao seu nome."),
        pares: [
          ["hache", t("H", "H", "H")],
          ["jota", t("J", "J", "J")],
          ["ge", t("G", "G", "G")],
          ["ve corta", t("V", "V", "V")],
          ["be larga", t("B", "B", "B")],
          ["eñe", t("Ñ", "Ñ", "Ñ")],
          ["cu", t("Q", "Q", "Q")],
          ["zeta", t("Z", "Z", "Z")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la palabra que va.", "Tap the word that fits.", "Toque a palavra certa."),
        items: [
          { p: "¿Cómo se llama usted? — ___ llamo Tomás.", g: g("What is your name? — My name is Tomás.", "Como o senhor se chama? — Eu me chamo Tomás."), o: ["Me", "Mi"], k: 0,
            e: t("yo → me llamo.", "«mi» means «my». For «I am called» → me llamo.", "«mi» é «meu/minha». Para «eu me chamo» → me llamo."),
            h: t("me llamo", "I am called = me llamo", "eu me chamo = me llamo") },
          { p: "Y tú, ¿cómo te ___?", g: g("And you, what’s your name?", "E você, como se chama?"), o: ["llamas", "llama"], k: 0,
            e: t("tú → te llamas.", "With «tú» → te llamas. «se llama» is for usted, él, ella.", "Com «tú» → te llamas."),
            h: t("tú → -s", "tú → ends in -s", "tú → termina em -s") },
          { p: "Mi esposa se ___ Ana.", g: g("My wife’s name is Ana.", "A minha esposa se chama Ana."), o: ["llama", "llamo"], k: 0,
            e: t("ella → se llama.", "She → se llama.", "Ela → se llama."),
            h: t("ella = usted = él", "she = he = usted", "ela = ele = usted") },
          { p: "Yo ___ de Canadá.", g: g("I’m from Canada.", "Eu sou do Canadá."), o: ["soy", "estoy"], k: 0,
            e: t("De dónde eres → ser: soy de.", "Where you are from → ser: soy de.", "De onde você é → ser: soy de."),
            h: t("soy de…", "soy de…", "soy de…") },
          { p: "¿Usted ___ profesor?", g: g("Are you a teacher?", "O senhor é professor?"), o: ["es", "eres"], k: 0,
            e: t("usted → es.", "«eres» is for tú. With usted → es.", "«eres» é para tú. Com usted → es."),
            h: t("usted = él / ella", "usted uses the same form as él / ella", "usted = él / ella") },
          { p: "Tengo 34 ___.", g: g("I’m 34.", "Tenho 34 anos."), o: ["años", "anos"], k: 0,
            e: t("años, con eñe.", "años, with ñ (eñe).", "años, com ñ (eñe)."),
            h: t("eñe", "the letter ñ", "a letra ñ") },
          { p: "Mi hijo ___ diez años.", g: g("My son is ten.", "O meu filho tem dez anos."), o: ["tiene", "es"], k: 0,
            e: t("La edad va con tener: tiene diez años.", "Age goes with tener: tiene diez años.", "A idade vai com tener: tiene diez años."),
            h: t("has = tiene", "he has … years", "ele tem") },
          { p: "¿Cómo se ___ su apellido?", g: g("How do you spell your surname?", "Como se escreve o seu sobrenome?"), o: ["escribe", "llama"], k: 0,
            e: t("¿Cómo se escribe? = las letras.", "¿Cómo se escribe? = how do you spell it.", "¿Cómo se escribe? = como se escreve."),
            h: t("escribir = write", "escribir = to write", "escribir = escrever") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra que deletrean.", "Write the word they spell.", "Escreva a palavra que soletram."),
        items: [
          { p: "eme · a · te · e · o → ___", g: g("A name.", "Um nome."), k: ["Mateo"],
            e: t("M-A-T-E-O.", "M-A-T-E-O.", "M-A-T-E-O."),
            h: t("Empieza con M.", "It starts with M.", "Começa com M.") },
          { p: "hache · u · ge · o → ___", g: g("A name. The H is silent.", "Um nome. O H não se pronuncia."), k: ["Hugo"],
            e: t("hache = H.", "hache = H, you write it but don’t say it.", "hache = H."),
            h: t("Empieza con H.", "It starts with H.", "Começa com H.") },
          { p: "ve corta · a · ele · e · erre · i · a → ___", g: g("A name.", "Um nome."), k: ["Valeria"],
            e: t("ve corta = V.", "ve corta = V.", "ve corta = V."),
            h: t("Empieza con V.", "It starts with V.", "Começa com V.") },
          { p: "be larga · o · ge · o · te · a (con tilde) → ___", g: g("A city in Colombia.", "Uma cidade da Colômbia."), k: ["Bogotá", "Bogota"],
            e: t("Bogotá, con tilde en la a.", "Bogotá, with an accent on the last a.", "Bogotá, com acento no último a."),
            h: t("B _ g _ t á", "B _ g _ t á", "B _ g _ t á") },
          { p: "cu · u · i · te · o → ___", g: g("A city in Ecuador.", "Uma cidade do Equador."), k: ["Quito"],
            e: t("cu = Q, siempre con u.", "cu = Q, always followed by u.", "cu = Q, sempre com u."),
            h: t("Empieza con Qu…", "It starts with Qu…", "Começa com Qu…") },
          { p: "jota · u · a · ene → ___", g: g("A name.", "Um nome."), k: ["Juan"],
            e: t("jota = J.", "jota = J (ge is G).", "jota = J."),
            h: t("Empieza con J.", "It starts with J.", "Começa com J.") },
          { p: "e · ese · pe · a · eñe · a → ___", g: g("A country.", "Um país."), k: ["España", "Espana"],
            e: t("eñe = Ñ.", "eñe = Ñ.", "eñe = Ñ."),
            h: t("Tiene una ñ.", "It has an ñ.", "Tem um ñ.") },
          { p: "ye · o · ele · a · ene · de · a → ___", g: g("A name.", "Um nome."), k: ["Yolanda"],
            e: t("ye = Y.", "ye = Y.", "ye = Y."),
            h: t("Empieza con Y.", "It starts with Y.", "Começa com Y.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "¿Cómo se llama usted?", g: g("What is your name? (polite)", "Como o senhor se chama?"),
            e: t("¿Cómo + se llama + usted?", "¿Cómo + se llama + usted?", "¿Cómo + se llama + usted?"),
            h: t("Empieza con ¿Cómo.", "Start with ¿Cómo.", "Comece com ¿Cómo.") },
          { k: "Me llamo Laura Quintero.", g: g("My name is Laura Quintero.", "Eu me chamo Laura Quintero."),
            e: t("Me llamo + nombre + apellido.", "Me llamo + first name + surname.", "Me llamo + nome + sobrenome."),
            h: t("Empieza con Me.", "Start with Me.", "Comece com Me.") },
          { k: "¿Cómo se escribe su apellido?", g: g("How do you spell your surname?", "Como se escreve o seu sobrenome?"),
            e: t("¿Cómo se escribe…?", "¿Cómo se escribe…? = How do you spell…?", "¿Cómo se escribe…?"),
            h: t("Termina con apellido.", "It ends with apellido.", "Termina com apellido.") },
          { k: "Soy de Canadá.", g: g("I’m from Canada.", "Sou do Canadá."),
            e: t("Soy de + país.", "Soy de + country.", "Soy de + país."),
            h: t("Empieza con Soy.", "Start with Soy.", "Comece com Soy.") },
          { k: "Mi hijo tiene diez años.", g: g("My son is ten.", "O meu filho tem dez anos."),
            e: t("tiene + número + años.", "tiene + number + años.", "tiene + número + años."),
            h: t("Empieza con Mi hijo.", "Start with Mi hijo.", "Comece com Mi hijo.") },
          { k: "¿De dónde es usted?", g: g("Where are you from? (polite)", "De onde o senhor é?"),
            e: t("¿De dónde + es + usted?", "¿De dónde + es + usted?", "¿De dónde + es + usted?"),
            h: t("Empieza con ¿De dónde.", "Start with ¿De dónde.", "Comece com ¿De dónde.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cambia la frase de yo a usted (o él, ella).", "Change the sentence from yo to usted (or él, ella).", "Mude a frase de yo para usted (ou él, ella)."),
        items: [
          { p: "Me llamo Laura. → Usted…", k: ["Usted se llama Laura.", "Se llama Laura."],
            e: t("yo me llamo → usted se llama.", "yo me llamo → usted se llama.", "yo me llamo → usted se llama."),
            h: t("se llama", "se llama", "se llama") },
          { p: "Soy de Canadá. → Ella…", k: ["Ella es de Canadá.", "Es de Canadá."],
            e: t("yo soy → ella es.", "yo soy → ella es.", "yo soy → ella es."),
            h: t("es de", "es de", "es de") },
          { p: "Tengo 42 años. → Usted…", k: ["Usted tiene 42 años.", "Tiene 42 años."],
            e: t("yo tengo → usted tiene.", "yo tengo → usted tiene.", "yo tengo → usted tiene."),
            h: t("tiene", "tiene", "tiene") },
          { p: "Soy médica. → Ella…", k: ["Ella es médica.", "Es médica."],
            e: t("yo soy → ella es. Médica, con tilde.", "yo soy → ella es. Médica has an accent.", "yo soy → ella es. Médica, com acento."),
            h: t("es médica", "es médica", "es médica") },
          { p: "Me llamo Mateo. → Él…", k: ["Él se llama Mateo.", "El se llama Mateo.", "Se llama Mateo."],
            e: t("yo me llamo → él se llama.", "yo me llamo → él se llama.", "yo me llamo → él se llama."),
            h: t("se llama", "se llama", "se llama") },
          { p: "Tengo diez años. → Tú…", k: ["Tú tienes diez años.", "Tu tienes diez años.", "Tienes diez años."],
            e: t("yo tengo → tú tienes.", "yo tengo → tú tienes.", "yo tengo → tú tienes."),
            h: t("tienes", "tienes", "tienes") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe un mensaje corto al hotel con tus datos antes de llegar.", "Write a short message to the hotel with your details before you arrive.", "Escreva uma mensagem curta ao hotel com os seus dados antes de chegar."),
      ruta: ["Buenos días.", "Me llamo…", "Mi apellido se escribe…", "Soy de…", "Tengo … años."],
      lista: [
        t("Tiene una frase con Me llamo…", "It has a sentence with Me llamo…", "Tem uma frase com Me llamo…"),
        t("Deletrea tu apellido: se escribe…", "It spells your surname: se escribe…", "Soletra o seu sobrenome: se escribe…"),
        t("Usa soy de y tengo … años.", "It uses soy de and tengo … años.", "Usa soy de e tengo … años.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
