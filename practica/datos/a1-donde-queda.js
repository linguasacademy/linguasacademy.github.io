/* Práctica autónoma · A1 · ¿Dónde queda? (adultos · S3 pedir y dar direcciones) · estilo libro (dic. 2026)
   Clasifica «hay» o «queda», mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { esquina: U("1792352683377-144b0baf9c4f"), barrio: U("1693761935636-fe8aef447e62"), amigas: U("1752650143291-a049c42b15f2"), mapa: U("1550009627-1ff928082793") };

  (window.PRACTICA = window.PRACTICA || {})["a1-donde-queda"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás preguntar si hay un lugar y dónde queda, y dar el camino: siga derecho, voltee, cruce, cuadras.", "By the end, you'll be able to ask if there is a place and where it is, and give directions: siga derecho, voltee, cruce, cuadras.", "Ao terminar, você conseguirá perguntar se tem um lugar e onde fica, e explicar o caminho: siga derecho, voltee, cruce, cuadras."),
    repaso: [
      t("Disculpe, ¿hay un banco por aquí? · Sí, hay uno en la esquina.", "Excuse me, is there a bank near here? · Yes, there's one on the corner.", "Com licença, tem um banco por aqui? · Sim, tem um na esquina."),
      t("¿Dónde queda el parque? · Queda a dos cuadras.", "Where is the park? · It's two blocks away.", "Onde fica o parque? · Fica a dois quarteirões."),
      t("Siga derecho. · Voltee a la derecha. · Voltee a la izquierda.", "Go straight on. · Turn right. · Turn left.", "Siga em frente. · Vire à direita. · Vire à esquerda."),
      t("Cruce la calle. · Camine una cuadra.", "Cross the street. · Walk one block.", "Atravesse a rua. · Ande um quarteirão."),
      t("Muchas gracias. · Con gusto.", "Thank you very much. · You're welcome.", "Muito obrigado. · De nada.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿«hay» o «queda»? Pon cada frase en su grupo.", "«hay» or «queda»? Put each phrase in its group.", "«hay» ou «queda»? Coloque cada frase no seu grupo."),
        grupos: [t("¿Hay…?", "¿Hay…?", "¿Hay…?"), t("¿Dónde queda…?", "¿Dónde queda…?", "¿Dónde queda…?")],
        items: [
          { p: "un banco por aquí", k: 0, e: t("«un»: no sabes si existe.", "«un»: you don't know if it exists.", "«un»: você não sabe se existe.") },
          { p: "el museo", k: 1, e: t("«el»: sabes que existe.", "«el»: you know it exists.", "«el»: você sabe que existe.") },
          { p: "una panadería cerca", k: 0, e: t("«una» va con «hay».", "«una» goes with «hay».", "«una» vai com «hay».") },
          { p: "la estación de bus", k: 1, e: t("«la» va con «queda».", "«la» goes with «queda».", "«la» vai com «queda».") },
          { p: "un cajero", k: 0, e: t("«un» va con «hay».", "«un» goes with «hay».", "«un» vai com «hay».") },
          { p: "el hotel Central", k: 1, e: t("Un lugar con nombre: «queda».", "A place with a name: «queda».", "Um lugar com nome: «queda».") },
          { p: "una farmacia", k: 0, e: t("«una» va con «hay».", "«una» goes with «hay».", "«una» vai com «hay».") },
          { p: "la iglesia", k: 1, e: t("«la» va con «queda».", "«la» goes with «queda».", "«la» vai com «queda».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.esquina, alt: t("Una mujer espera en la esquina", "A woman waits on the corner", "Uma mulher espera na esquina"), p: "Hay un parque en la esquina.", k: 1, e: t("No: en la esquina hay un semáforo.", "No: there is a traffic light on the corner.", "Não: na esquina há um semáforo.") },
          { tipo: "foto", p: "Una amiga le muestra el camino a otra.", f: [F.barrio, F.amigas, F.esquina], alt: [t("Calles vistas desde arriba", "Streets seen from above", "Ruas vistas de cima"), t("Dos amigas con un mapa", "Two friends with a map", "Duas amigas com um mapa"), t("Una mujer en la esquina", "A woman on the corner", "Uma mulher na esquina")], k: 1, e: t("Una señala el camino en el mapa.", "One points the way on the map.", "Uma aponta o caminho no mapa.") },
          { tipo: "dialogo", l: [["Turista", "Disculpe, ¿___ un banco por aquí?"], ["Señora", "Sí, en la esquina."]], o: [m("hay"), m("es"), m("está")], k: 0, e: t("¿Existe? → «¿Hay un…?».", "Does it exist? → «¿Hay un…?».", "Existe? → «¿Hay un…?».") },
          { tipo: "ordena", p: t("Preguntas dónde está el museo.", "Where is the museum?", "Onde fica o museu?"), k: "¿Dónde queda el museo?", x: ["hay", "un"], e: t("«¿Dónde queda» + el / la?", "«¿Dónde queda» + el / la?", "«¿Dónde queda» + el / la?") },
          { tipo: "vf", f: F.barrio, alt: t("Calles con casas vistas desde arriba", "Streets with houses seen from above", "Ruas com casas vistas de cima"), p: "Hay un cruce de calles.", k: 0, e: t("Sí: dos calles se cruzan.", "Yes: two streets cross.", "Sim: duas ruas se cruzam.") },
          { tipo: "dialogo", l: [["Turista", "¿Dónde queda el parque?"], ["Señor", "Siga derecho y ___ a la izquierda."]], o: [m("voltee"), m("volteo"), m("voltear")], k: 0, e: t("A una persona en la calle: «voltee» (usted).", "To a stranger: «voltee» (usted).", "Para um desconhecido: «voltee» (usted).") },
          { tipo: "ordena", p: t("Dices que el banco está a dos cuadras.", "The bank is two blocks away.", "O banco fica a dois quarteirões."), k: "El banco queda a dos cuadras.", x: ["hay", "cuadra"], e: t("queda a + número + cuadras.", "queda a + number + cuadras.", "queda a + número + cuadras.") },
          { tipo: "foto", p: "Señalan un lugar en el mapa.", f: [F.esquina, F.barrio, F.mapa], alt: [t("Una mujer en la esquina", "A woman on the corner", "Uma mulher na esquina"), t("Calles vistas desde arriba", "Streets seen from above", "Ruas vistas de cima"), t("Manos que señalan un mapa", "Hands pointing at a map", "Mãos apontando um mapa")], k: 2, e: t("Tres manos señalan el mapa.", "Three hands point at the map.", "Três mãos apontam o mapa.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "completa", p: "Siga ___.", k: ["derecho", "recto"], e: t("derecho = recto. derecha = el lado.", "derecho = straight on. derecha = right.", "derecho = em frente. derecha = direita."), h: t("No es un lado: es seguir sin girar. Termina en -o.", "Not a side: it means going on without turning. It ends in -o.", "Não é um lado: é seguir sem virar. Termina em -o.") },
          { tipo: "ordena", pista: "e", k: "Voltee a la derecha en la esquina.", x: ["izquierda", "derecho"], p: t("Gira hacia el lado de la flecha →. Después de «a la», palabra femenina.", "Turn right (→). After «a la», a feminine word.", "Vire para o lado da seta →. Depois de «a la», palavra feminina."), e: t("a la derecha: el lado.", "a la derecha: to the right.", "a la derecha: à direita.") },
          { tipo: "ordena", pista: "e", k: ["Cruce la calle.", "Cruce la calle"], e: t("cruce, con c.", "cruce, with c.", "cruce, com c.") },
          { tipo: "dialogo", l: [["Turista", "¿El parque queda lejos?"], ["Señora", "No, queda ___. A una cuadra."]], o: [m("cerca"), m("perto"), m("lejos")], k: 0, e: t("Lo contrario de «lejos»: «cerca».", "The opposite of «lejos»: «cerca».", "«cerca» = perto.") },
          { tipo: "ordena", pista: "e", k: ["Camine dos cuadras.", "Camine dos cuadras", "Camine 2 cuadras."], e: t("camine (usted) + cuadras.", "camine (usted) + cuadras.", "camine (usted) + cuadras.") },
          { tipo: "ordena", pista: "e", k: "Disculpe, ¿dónde queda la biblioteca?", x: ["hay", "una"], p: t("Primero llamas la atención con amabilidad. El lugar es uno conocido: no se usa «hay».", "First, politely get someone's attention. It is a known place: no «hay».", "Primeiro, chame a atenção com educação. O lugar é conhecido: sem «hay»."), e: t("Para llamar a alguien: «Disculpe».", "To stop someone: «Disculpe».", "Para chamar alguém: «Disculpe».") },
          { tipo: "completa", p: "Muchas ___.", k: ["gracias"], e: t("Y te dicen: «Con gusto».", "And they say: «Con gusto».", "E respondem: «Con gusto»."), h: t("Y te dicen: «Con gusto».", "And they say: «Con gusto».", "E respondem: «Con gusto».") },
          { tipo: "dialogo", l: [["Turista", "Muchas gracias."], ["Señor", "Con ___."]], o: [m("gusto"), m("nada"), m("gracias")], k: 0, e: t("En Colombia: «Con gusto».", "In Colombia: «Con gusto».", "Na Colômbia: «Con gusto».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dale la orden a un señor en la calle (usted).", "Give the order to a man in the street (usted).", "Dê a ordem a um senhor na rua (usted)."),
        items: [
          { p: "seguir derecho", k: ["Siga derecho.", "Siga derecho"], e: t("seguir → siga", "seguir → siga", "seguir → siga"), h: t("Si…", "Si…", "Si…") },
          { p: "voltear a la izquierda", k: ["Voltee a la izquierda.", "Voltee a la izquierda"], e: t("voltear → voltee", "voltear → voltee", "voltear → voltee"), h: t("Volt…", "Volt…", "Volt…") },
          { p: "cruzar la calle", k: ["Cruce la calle.", "Cruce la calle"], e: t("cruzar → cruce (z → c)", "cruzar → cruce (z → c)", "cruzar → cruce (z → c)"), h: t("Cru…", "Cru…", "Cru…") },
          { p: "caminar una cuadra", k: ["Camine una cuadra.", "Camine una cuadra"], e: t("caminar → camine", "caminar → camine", "caminar → camine"), h: t("Cami…", "Cami…", "Cami…") },
          { p: "voltear a la derecha en la esquina", k: ["Voltee a la derecha en la esquina.", "Voltee a la derecha en la esquina", "En la esquina voltee a la derecha."], e: t("voltear → voltee", "voltear → voltee", "voltear → voltee"), h: t("Voltee a la…", "Voltee a la…", "Voltee a la…") },
          { p: "seguir derecho dos cuadras", k: ["Siga derecho dos cuadras.", "Siga derecho dos cuadras", "Siga derecho 2 cuadras."], e: t("seguir → siga", "seguir → siga", "seguir → siga"), h: t("Siga…", "Siga…", "Siga…") }
        ]
      }
    ],
    reto: {
      consigna: t("Una amiga te escribe: «¿Cómo llego a tu casa?». Explícale el camino. Pero hoy esa calle está cerrada por obras: dale otro camino. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend writes: «¿Cómo llego a tu casa?». Tell her the way. But today that street is closed for roadworks: give her another way. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Uma amiga escreve: «¿Cómo llego a tu casa?». Explique o caminho. Mas hoje essa rua está fechada por obras: dê outro caminho. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Mi casa queda cerca de…", "Camina… cuadras y voltea a la derecha / a la izquierda.", "La calle… está cerrada. Mejor camina por…"],
      lista: [
        t("Dónde queda tu casa: «queda» o «está».", "Where your home is: «queda» or «está».", "Onde fica sua casa: «queda» ou «está»."),
        t("Una orden con dirección: «camina derecho», «voltea a la derecha»…", "An instruction with a direction: «camina derecho», «voltea a la derecha»…", "Uma ordem com direção: «camina derecho», «voltea a la derecha»…"),
        t("Otro camino, porque la calle está cerrada.", "Another way, because the street is closed.", "Outro caminho, porque a rua está fechada.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
