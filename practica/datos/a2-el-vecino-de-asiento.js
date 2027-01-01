/* Práctica autónoma · A2 · El vecino de asiento (adultos · clase de prueba · S17 contar un viaje y mostrar interés) · estilo libro (dic. 2026)
   Contexto nuevo: los mensajes de Daniela sobre su fin de semana en la playa. Sopa de palabras, completa (el relato), mezcla (foto / sí o no / chat / elegir / armar), transforma (del presente al pasado) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { sillas: U("1793843389273-e0ddfa0ea6aa"), sol: U("1496275068113-fff8c90750d1"), grupo: U("1767206106390-111946396767") };
  var A = {
    sillas: t("Dos personas descansan en sillas frente al mar", "Two people rest on chairs facing the sea", "Duas pessoas descansam em cadeiras diante do mar"),
    sol: t("Cinco personas caminan por la playa al atardecer", "Five people walk on the beach at sunset", "Cinco pessoas caminham pela praia ao pôr do sol"),
    grupo: t("Un grupo de amigos sentado en la arena, cerca de unos árboles", "A group of friends sitting on the sand near some trees", "Um grupo de amigos sentado na areia, perto de umas árvores")
  };
  var PAS = t("Es una acción terminada: usa el pasado.", "It is a finished action: use the past.", "É uma ação terminada: use o passado.");
  // La misma frase, con o sin «El sábado» delante.
  var S = function () { var r = []; for (var i = 0; i < arguments.length; i++) { var x = arguments[i]; r.push(x, "El sábado " + (/^Daniela/.test(x) ? x : x.charAt(0).toLowerCase() + x.slice(1))); } return r; };

  (window.PRACTICA = window.PRACTICA || {})["a2-el-vecino-de-asiento"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "viajes",
    objetivo: t("Al terminar, podrás contar un fin de semana en orden, comparar dos lugares y mostrar interés por lo que cuenta otra persona.", "By the end, you'll be able to tell a weekend in order, compare two places and show interest in what someone else tells you.", "Ao terminar, você conseguirá contar um fim de semana em ordem, comparar dois lugares e mostrar interesse pelo que outra pessoa conta."),
    repaso: [
      t("la arena", "the sand", "a areia"),
      t("el atardecer", "the sunset", "o pôr do sol"),
      t("la ola", "the wave", "a onda"),
      t("la lancha", "the motorboat", "a lancha"),
      t("¡Qué envidia!", "I'm so jealous!", "Que inveja!")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del viaje.", "Find the travel words.", "Encontre as palavras da viagem."),
        items: [
          { k: "arena", g: m("en la playa, bajo tus pies") },
          { k: "lancha", g: m("va rápido por el mar") },
          { k: "paisaje", g: m("lo que ves: mar, montañas") },
          { k: "recuerdo", g: m("lo guardas en la memoria") },
          { k: "ruidoso", g: m("no es tranquilo") },
          { k: "vecino", g: m("vive a tu lado") },
          { k: "olas", g: m("el mar las mueve") },
          { k: "lleno", g: m("con mucha gente") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Daniela cuenta su fin de semana. Completa.", "Daniela talks about her weekend. Complete it.", "A Daniela conta o fim de semana dela. Complete."),
        items: [
          { p: "(viajar) El viernes yo ___ a la playa con mi prima.", k: ["viajé"], e: m("yo → viajé") },
          { p: "(llegar) Nosotras ___ de noche al hotel.", k: ["llegamos"], e: m("nosotras → llegamos") },
          { p: "El hotel era más pequeño ___ en las fotos.", k: ["que"], e: t("Para comparar: más… que.", "To compare: más… que.", "Para comparar: más… que.") },
          { p: "(empezar) De repente, ___ a llover muy fuerte.", k: ["empezó"], e: m("empezó a llover") },
          { p: "(prestar) Una vecina del hotel nos ___ un paraguas.", k: ["prestó"], e: m("ella → prestó") },
          { p: "(comer) Después, nosotras ___ pescado frente al mar.", k: ["comimos"], e: m("nosotras → comimos") },
          { p: "(ser) Lo mejor ___ el atardecer.", k: ["fue"], e: m("Lo mejor fue…") },
          { p: "La playa no es tan ruidosa ___ mi barrio.", k: ["como"], e: t("Para comparar: tan… como.", "To compare: tan… como.", "Para comparar: tan… como.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, lee y responde a Daniela.", "Look, read and answer Daniela.", "Olhe, leia e responda à Daniela."),
        items: [
          { tipo: "foto", p: "Al final del día, caminamos por la playa.", f: [F.sillas, F.sol, F.grupo], alt: [A.sillas, A.sol, A.grupo], k: 1, e: t("El sol está bajo y ellos caminan.", "The sun is low and they are walking.", "O sol está baixo e eles caminham.") },
          { tipo: "dialogo", l: [["Daniela", "¡El sábado perdí mis llaves en la arena!"], ["Tú", "¿En serio? ¿Y qué ___?"]], o: [m("pasa"), m("pasé"), m("pasó")], k: 2, e: t("Preguntas por la historia: ¿y qué pasó?", "You ask about the story: ¿y qué pasó?", "Você pergunta pela história: ¿y qué pasó?") },
          { tipo: "vf", f: F.sillas, alt: A.sillas, p: "Estas personas nadan en el mar.", k: 1, e: t("No: están sentadas frente al mar.", "No: they are sitting facing the sea.", "Não: estão sentadas diante do mar.") },
          { tipo: "ordena", p: t("Di cuál fue la mejor parte.", "Say what the best part was.", "Diga qual foi a melhor parte."), k: ["Lo mejor fue la comida.", "La comida fue lo mejor."], x: ["es", "más"], e: m("Lo mejor fue…") },
          { tipo: "elige", p: "Esta playa es ___ tranquila que la otra.", o: [m("más"), m("muy"), m("tan")], k: 0, e: t("Con «que», usa «más» o «menos».", "With «que», use «más» or «menos».", "Com «que», use «más» ou «menos».") },
          { tipo: "vf", f: F.grupo, alt: A.grupo, p: "Los amigos conversan sentados en la arena.", k: 0, e: t("Sí: están juntos en la arena.", "Yes: they are together on the sand.", "Sim: estão juntos na areia.") },
          { tipo: "dialogo", l: [["Daniela", "Encontré las llaves dentro de mi zapato."], ["Tú", "¡___! ¿Y tu prima qué dijo?"]], o: [m("Qué risa"), m("Qué lástima"), m("Qué miedo")], k: 0, e: t("Es una historia con final gracioso.", "It is a story with a funny ending.", "É uma história com final engraçado.") },
          { tipo: "ordena", p: t("Pregunta a Daniela con quién viajó.", "Ask Daniela who she travelled with.", "Pergunte à Daniela com quem ela viajou."), k: "¿Con quién fuiste a la playa?", x: ["vas", "dónde"], e: t("Preguntas por una persona y por un viaje terminado.", "You ask about a person and a finished trip.", "Você pergunta por uma pessoa e por uma viagem terminada.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Daniela escribió esto en la playa. Hoy ya está en casa: escribe lo mismo en pasado.", "Daniela wrote this at the beach. Today she is back home: write the same in the past.", "A Daniela escreveu isto na praia. Hoje já está em casa: escreva o mesmo no passado."),
        items: [
          { p: "Voy a la playa en lancha.", k: S("Fui a la playa en lancha.", "Yo fui a la playa en lancha."), e: PAS, h: m("Fui…") },
          { p: "Comemos arroz con coco.", k: S("Comimos arroz con coco.", "Nosotras comimos arroz con coco.", "Nosotros comimos arroz con coco."), e: PAS, h: m("Comimos…") },
          { p: "Mi prima pierde el sombrero.", k: S("Mi prima perdió el sombrero."), e: PAS, h: m("Mi prima perdió…") },
          { p: "Un señor nos ayuda.", k: S("Un señor nos ayudó."), e: PAS, h: m("Un señor nos…") },
          { p: "Me quedo dos días más.", k: S("Me quedé dos días más.", "Yo me quedé dos días más."), e: PAS, h: m("Me quedé…") },
          { p: "La gente baila en la calle.", k: S("La gente bailó en la calle.", "La gente bailaba en la calle."), e: t("«La gente» es una sola: bailó.", "«La gente» is singular: bailó.", "«La gente» é singular: bailó.") },
          { p: "Conozco a una familia de Chile.", k: S("Conocí a una familia de Chile.", "Yo conocí a una familia de Chile."), e: PAS, h: m("Conocí…") },
          { p: "Volvemos muy cansadas.", k: S("Volvimos muy cansadas.", "Nosotras volvimos muy cansadas."), e: PAS, h: m("Volvimos…") }
        ]
      }
    ],
    reto: {
      consigna: t("Daniela te escribe: «¿Y tú? Cuéntame de un fin de semana tuyo que no olvidas». Respóndele: a dónde fuiste, qué pasó y qué fue lo mejor. ¡Ups! También pregunta: «¿Ese lugar es más caro que la playa?». Respóndele y hazle una pregunta. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Daniela writes to you: «¿Y tú? Cuéntame de un fin de semana tuyo que no olvidas». Answer: where you went, what happened and what the best part was. Oops! She also asks: «¿Ese lugar es más caro que la playa?». Answer and ask her a question. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "A Daniela escreve para você: «¿Y tú? Cuéntame de un fin de semana tuyo que no olvidas». Responda: aonde você foi, o que aconteceu e o que foi o melhor. Ops! Ela também pergunta: «¿Ese lugar es más caro que la playa?». Responda e faça uma pergunta. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Una vez fui a ___ con ___.", "Primero… De repente… Al final…", "Lo mejor fue…", "Es más / menos ___ que… ¿Y tú…?"],
      lista: [
        t("Cuento qué pasó, en orden.", "I say what happened, in order.", "Conto o que aconteceu, em ordem."),
        t("Digo qué fue lo mejor.", "I say what the best part was.", "Digo o que foi o melhor."),
        t("Comparo los dos lugares y pregunto algo.", "I compare the two places and ask something.", "Comparo os dois lugares e pergunto algo.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
