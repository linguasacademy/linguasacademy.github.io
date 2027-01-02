/* Práctica autónoma · B2 · La reseña (adultos · S27 reseñar y valorar una película + me gustó / sorprendió / molestó que + subjuntivo imperfecto) · estilo libro (dic. 2026)
   Crucigrama de cine, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (dos frases → me … que + -ra) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { sala: U("1485095329183-d0797cdc5676"), sofa: U("1758876200947-932123412834"), cana: U("1775619427924-16ff07cf2f2e"), amigas: U("1758525862392-1b25015f3fe1") };

  (window.PRACTICA = window.PRACTICA || {})["b2-la-resena"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "ocio",
    objetivo: t("Al terminar, podrás reseñar una película: palabras de cine, expresiones para valorar y «me gustó (sorprendió, molestó) que» + subjuntivo imperfecto.", "By the end, you'll be able to review a film: film words, rating expressions and «me gustó (sorprendió, molestó) que» + imperfect subjunctive.", "Ao terminar, você conseguirá resenhar um filme: palavras de cinema, expressões de avaliação e «me gustó (sorprendió, molestó) que» + subjuntivo imperfeito."),
    repaso: [
      t("el guion · el reparto · la actuación · la fotografía · la banda sonora · el ritmo · el desenlace", "the script · the cast · the acting · the cinematography · the soundtrack · the pace · the ending", "o roteiro · o elenco · a atuação · a fotografia · a trilha sonora · o ritmo · o desfecho"),
      t("Vale la pena. · Se me hizo eterna. · Me dejó pensando. · No me convenció. · Es imperdible.", "It's worth it. · It felt endless. · It got me thinking. · It didn't convince me. · It's a must-see.", "Vale a pena. · Pareceu eterno. · Me deixou pensando. · Não me convenceu. · É imperdível."),
      t("fueron → fuera · tuvieron → tuviera · hablaron → hablara", "fueron → fuera · tuvieron → tuviera · hablaron → hablara (drop -ron, add -ra)", "fueron → fuera · tuvieron → tuviera · hablaron → hablara (= fosse, tivesse, falasse)"),
      t("Me sorprendió que el final fuera tan triste.", "I was surprised that the ending was so sad.", "Me surpreendeu que o final fosse tão triste."),
      t("Me gustó ver la película en el cine. (la misma persona → infinitivo)", "I liked seeing the film at the cinema. (same person → infinitive)", "Gostei de ver o filme no cinema. (mesma pessoa → infinitivo)")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de cine.", "Complete the film crossword.", "Complete as palavras cruzadas de cinema."),
        items: [
          { k: "guion", c: "El texto con la historia y los diálogos." },
          { k: "reparto", c: "Todos los actores de una película." },
          { k: "desenlace", c: "Cómo termina la historia." },
          { k: "ritmo", c: "Si la película es lenta o rápida, hablamos del…" },
          { k: "pantalla", c: "Donde se ve la película en el cine." },
          { k: "butaca", c: "La silla del cine." },
          { k: "espectador", c: "Una persona del público." },
          { k: "protagonista", c: "El personaje principal." }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.sala, alt: t("Una sala de cine llena mira la pantalla", "A full cinema audience looks at the screen", "Uma sala de cinema cheia olha para a tela"), p: "La sala de cine está casi vacía.", k: 1, e: t("No: está llena de público.", "No: it's full of people.", "Não: está cheia de público.") },
          { tipo: "dialogo", l: [["Laura", "¿Qué tal la película?"], ["Tomás", "Muy lenta. Se me hizo ___."]], o: [m("eterna"), m("imperdible"), m("preciosa")], k: 0, e: t("Larga y aburrida: «se me hizo eterna».", "Long and boring: «se me hizo eterna».", "Longa e chata: «se me hizo eterna».") },
          { tipo: "elige", p: "Me sorprendió que el final ___ tan triste.", o: [m("fuera"), m("es"), m("fue")], k: 0, e: t("Me sorprendió que + otra persona → fuera.", "Me sorprendió que + someone else → fuera.", "Me sorprendió que + outra pessoa → fuera.") },
          { tipo: "foto", p: "Alrededor de la casa hay caña de azúcar por todas partes.", f: [F.sofa, F.cana, F.amigas], alt: [t("Una pareja en un sofá", "A couple on a sofa", "Um casal no sofá"), t("Un cultivo de caña de azúcar", "A sugarcane field", "Uma plantação de cana-de-açúcar"), t("Dos amigas con crispetas", "Two friends with popcorn", "Duas amigas com pipoca")], k: 1, e: t("Es el paisaje de «La tierra y la sombra».", "It's the landscape of «La tierra y la sombra».", "É a paisagem de «La tierra y la sombra».") },
          { tipo: "ordena", p: t("Recomiendas una película.", "It's not for everyone, but it's worth it.", "Não é para todo mundo, mas vale a pena."), k: ["No es para todo el mundo, pero vale la pena.", "Vale la pena, pero no es para todo el mundo."], x: ["valor", "gente"], e: t("Dos expresiones para valorar.", "Two rating expressions.", "Duas expressões de avaliação.") },
          { tipo: "dialogo", l: [["Diego", "No me convenció el guion."], ["Ana", "Pues a mí el final me dejó ___."]], o: [m("pensando"), m("pensar"), m("pensado")], k: 0, e: t("«Me dejó pensando»: te hizo reflexionar.", "«Me dejó pensando» = it got me thinking.", "«Me dejó pensando» = me deixou pensando.") },
          { tipo: "ordena", pista: "e", k: ["Te la recomiendo.", "Te la recomiendo"], e: t("te + la (la película).", "te + la (= it, the film).", "te + la (= a, o filme).") },
          { tipo: "vf", f: F.cana, alt: t("Un cultivo de caña de azúcar", "A sugarcane field", "Uma plantação de cana-de-açúcar"), p: "«La tierra y la sombra» ganó la Cámara de Oro en Cannes.", k: 0, e: t("Sí: en 2015, como mejor ópera prima.", "Yes: in 2015, as best first film.", "Sim: em 2015, como melhor primeiro filme.") },
          { tipo: "ordena", p: t("Algo te molestó de la sala.", "It bothered me that people talked.", "Me incomodou que as pessoas falassem."), k: "Me molestó que la gente hablara.", x: ["habló", "hablaba"], e: t("Me molestó que + hablara.", "Me molestó que + hablara.", "Me molestó que + hablara.") },
          { tipo: "dialogo", l: [["Camila", "¿Me la recomiendas?"], ["Andrés", "¡Claro! Es ___. No te la pierdas."]], o: [m("imperdible"), m("eterna"), m("predecible")], k: 0, e: t("No te la puedes perder: «es imperdible».", "You can't miss it: «es imperdible».", "Não pode perder: «es imperdible».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["Vale la pena verla.", "Vale la pena verla", "Verla vale la pena."], e: t("«Vale la pena» + infinitivo.", "«Vale la pena» + infinitive.", "«Vale la pena» + infinitivo.") },
          { tipo: "ordena", pista: "e", k: "Me gustó que la historia pasara en Colombia.", x: ["pasó", "gusta"], p: t("Opinión en pasado sobre algo: el verbo de opinión en pretérito y después imperfecto de subjuntivo.", "An opinion in the past: the opinion verb in the preterite, then imperfect subjunctive.", "Opinião no passado: o verbo de opinião no pretérito e depois imperfeito do subjuntivo."), e: t("pasaron → pasara.", "pasaron → pasara.", "pasaron → pasara.") },
          { tipo: "dialogo", l: [["Juan", "¿Qué te pareció la actuación?"], ["Lina", "Me sorprendió que una actriz tan joven lo ___ tan bien."]], o: [m("hiciera"), m("hizo"), m("hace")], k: 0, e: t("hicieron → hiciera.", "hicieron → hiciera.", "hicieron → hiciera.") },
          { tipo: "ordena", pista: "e", k: ["La banda sonora es preciosa.", "La banda sonora es preciosa", "Es preciosa la banda sonora."], e: t("la banda sonora = la música.", "la banda sonora = the soundtrack.", "la banda sonora = a trilha sonora.") },
          { tipo: "ordena", pista: "e", k: ["No me convenció el desenlace.", "No me convenció el desenlace"], e: t("el desenlace = el final.", "el desenlace = the ending.", "el desenlace = o desfecho.") },
          { tipo: "ordena", pista: "e", k: ["Lo que más me gustó fue la fotografía.", "La fotografía fue lo que más me gustó."], x: ["mejor", "gusta"], p: t("Para destacar lo que preferiste de la película (en pasado).", "To highlight what you liked best in the film (past).", "Para destacar o que você preferiu no filme (passado)."), e: t("Para destacar: «Lo que más me gustó fue…».", "To highlight: «Lo que más me gustó fue…».", "Para destacar: «Lo que más me gustó fue…».") },
          { tipo: "elige", p: "Me encantó ___ la película en pantalla grande.", o: [m("ver"), m("que yo viera"), m("que vi")], k: 0, e: t("La misma persona: infinitivo.", "Same person: infinitive.", "Mesma pessoa: infinitivo.") },
          { tipo: "ordena", pista: "e", k: ["Se me hizo un poco larga.", "Se me hizo un poco larga"], e: t("«Se me hizo larga»: sentiste que duraba mucho.", "«Se me hizo larga» = it felt long.", "«Se me hizo larga» = pareceu longo.") },
          { tipo: "ordena", pista: "e", k: "Me molestó que el final fuera predecible.", x: ["fue", "era"], p: t("Después de una emoción en pasado + «que», imperfecto de subjuntivo.", "After a past emotion + «que», imperfect subjunctive.", "Depois de uma emoção no passado + «que», imperfeito do subjuntivo."), e: t("fueron → fuera.", "fueron → fuera.", "fueron → fuera.") },
          { tipo: "ordena", pista: "e", k: ["El reparto es excelente.", "El reparto es excelente"], e: t("el reparto = todos los actores.", "el reparto = the cast.", "el reparto = o elenco.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos ideas con «que» y el verbo en -ra.", "Join the two ideas with «que» and the verb in -ra.", "Junte as duas ideias com «que» e o verbo em -ra."),
        items: [
          { p: "Me gustó. La actriz cantó.", k: ["Me gustó que la actriz cantara."], e: t("cantaron → cantara", "cantaron → cantara", "cantaron → cantara"), h: t("Me gustó que la actriz…", "Me gustó que la actriz…", "Me gustó que la actriz…") },
          { p: "Me sorprendió. El villano fue tan simpático.", k: ["Me sorprendió que el villano fuera tan simpático."], e: t("fueron → fuera", "fueron → fuera", "fueron → fuera"), h: t("Me sorprendió que el villano…", "Me sorprendió que el villano…", "Me sorprendió que el villano…") },
          { p: "Me molestó. Alguien contestó el celular.", k: ["Me molestó que alguien contestara el celular."], e: t("contestaron → contestara", "contestaron → contestara", "contestaron → contestara"), h: t("Me molestó que alguien…", "Me molestó que alguien…", "Me molestó que alguien…") },
          { p: "Me encantó. La película tuvo un final abierto.", k: ["Me encantó que la película tuviera un final abierto.", "Me encantó que la película tuviera un final abierto"], e: t("tuvieron → tuviera", "tuvieron → tuviera", "tuvieron → tuviera"), h: t("Me encantó que la película…", "Me encantó que la película…", "Me encantó que la película…") },
          { p: "No me gustó. La cámara se movió tanto.", k: ["No me gustó que la cámara se moviera tanto."], e: t("movieron → moviera", "movieron → moviera", "movieron → moviera"), h: t("No me gustó que la cámara…", "No me gustó que la cámara…", "No me gustó que la cámara…") },
          { p: "Me impresionó. El director contó la historia con pocas palabras.", k: ["Me impresionó que el director contara la historia con pocas palabras.", "Me impresionó que el director contara la historia con pocas palabras"], e: t("contaron → contara", "contaron → contara", "contaron → contara"), h: t("Me impresionó que el director…", "Me impresionó que el director…", "Me impresionó que el director…") },
          { p: "Me dio rabia. La sala estuvo muy fría.", k: ["Me dio rabia que la sala estuviera muy fría.", "Me dio rabia que la sala estuviera muy fría"], e: t("estuvieron → estuviera", "estuvieron → estuviera", "estuvieron → estuviera"), h: t("Me dio rabia que la sala…", "Me dio rabia que la sala…", "Me dio rabia que la sala…") },
          { p: "Me pareció raro. La película no tuvo música.", k: ["Me pareció raro que la película no tuviera música.", "Me pareció raro que la película no tuviera música"], e: t("tuvieron → tuviera", "tuvieron → tuviera", "tuvieron → tuviera"), h: t("Me pareció raro que la película no…", "Me pareció raro que la película no…", "Me pareció raro que la película no…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe una reseña para un blog de cine sobre una película o serie que viste. Ojo: el editor del blog te pide no contar el final. Habla del desenlace sin revelarlo. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write a review for a film blog about a film or series you saw. Careful: the blog editor asks you not to give away the ending. Talk about the ending without revealing it. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva uma resenha para um blog de cinema sobre um filme ou série que você viu. Atenção: o editor do blog pede para não contar o final. Fale do desfecho sem revelá-lo. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Título, director y de qué trata", "Lo que más me gustó fue…", "Me sorprendió / molestó que…", "Eso sí, …", "¿Vale la pena? ¿Para quién?", "Sin contar el final, me sorprendió que…"],
      lista: [
        t("Dos palabras de cine (el guion, el reparto, el ritmo…).", "Two film words (el guion, el reparto, el ritmo…).", "Duas palavras de cinema (el guion, el reparto, el ritmo…)."),
        t("Una expresión para valorar (vale la pena, se me hizo larga…).", "A rating expression (vale la pena, se me hizo larga…).", "Uma expressão de avaliação (vale la pena, se me hizo larga…)."),
        t("«Me gustó / sorprendió / molestó que» + verbo en -ra.", "«Me gustó / sorprendió / molestó que» + verb in -ra.", "«Me gustó / sorprendió / molestó que» + verbo em -ra."),
        t("Una recomendación al final.", "A recommendation at the end.", "Uma recomendação no final."),
        t("Hablas del desenlace sin contar el final.", "You talk about the ending without giving it away.", "Você fala do desfecho sem contar o final.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
