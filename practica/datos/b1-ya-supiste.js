/* Práctica autónoma · B1 · ¿Ya supiste? (adultos · S24 contar una noticia y reaccionar + pluscuamperfecto) · estilo libro (dic. 2026)
   Clasifica reacciones, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (dos frases → había + participio) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { amigos: U("1790749870822-208ff573d53b"), bus: U("1734170636542-8cc9bb339bea"), selva: U("1769794305664-cfb57957246f"), cafe: U("1758525225773-6636bcd83875"), amigas: U("1653762378336-4ff600604792") };

  (window.PRACTICA = window.PRACTICA || {})["b1-ya-supiste"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "noticias",
    objetivo: t("Al terminar, podrás contar una noticia («¿Ya supiste…?», «Resulta que…»), decir qué había pasado antes y reaccionar.", "By the end, you'll be able to tell a piece of news («¿Ya supiste…?», «Resulta que…»), say what had happened before and react.", "Ao terminar, você conseguirá contar uma notícia («¿Ya supiste…?», «Resulta que…»), dizer o que tinha acontecido antes e reagir."),
    repaso: [
      t("¿Ya supiste lo de Camilo? · Resulta que se cayó de la bicicleta.", "Have you heard about Camilo? · It turns out he fell off his bike.", "Você ficou sabendo do Camilo? · Acontece que ele caiu da bicicleta."),
      t("¡No me digas! · ¿Cómo así? · ¡Qué pesar! · ¡Qué alivio! · ¡Qué chévere!", "No way! · What do you mean? · What a pity! · What a relief! · How cool!", "Não me diga! · Como assim? · Que pena! · Que alívio! · Que legal!"),
      t("había / habías / había / habíamos / habían + -ado / -ido", "había … + -ado / -ido (= had + past participle)", "había … + -ado / -ido (= tinha + particípio)"),
      t("Cuando llegué al paradero, el bus ya había salido.", "When I got to the bus stop, the bus had already left.", "Quando cheguei ao ponto, o ônibus já tinha saído."),
      t("hecho, dicho, visto, puesto, vuelto, escrito, roto, abierto", "hecho, dicho, visto, puesto, vuelto, escrito, roto, abierto", "hecho, dicho, visto, puesto, vuelto, escrito, roto, abierto")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Cómo reaccionas? Pon cada noticia en su grupo.", "How do you react? Put each piece of news in its group.", "Como você reage? Coloque cada notícia no seu grupo."),
        grupos: [t("¡Qué chévere!", "¡Qué chévere!", "¡Qué chévere!"), t("¡Qué pesar!", "¡Qué pesar!", "¡Qué pesar!"), t("¡Qué alivio!", "¡Qué alivio!", "¡Qué alivio!"), t("¿Cómo así?", "¿Cómo así?", "¿Cómo así?")],
        items: [
          { p: "Me gané una beca.", k: 0, e: t("Una buena noticia: «¡Qué chévere!».", "Good news: «¡Qué chévere!».", "Boa notícia: «¡Qué chévere!».") },
          { p: "Se murió el gato de mi vecina.", k: 1, e: t("Algo triste: «¡Qué pesar!».", "Something sad: «¡Qué pesar!».", "Algo triste: «¡Qué pesar!».") },
          { p: "Encontraron a mi perro perdido.", k: 2, e: t("El problema terminó bien: «¡Qué alivio!».", "The problem ended well: «¡Qué alivio!».", "O problema terminou bem: «¡Qué alivio!».") },
          { p: "Dicen que mi jefe renunció, pero hoy lo vi en la oficina.", k: 3, e: t("No lo entiendes: «¿Cómo así?».", "You don't get it: «¿Cómo así?».", "Você não entende: «¿Cómo así?».") },
          { p: "Mi hermana tuvo un bebé.", k: 0, e: t("Una buena noticia.", "Good news.", "Boa notícia.") },
          { p: "Perdí el vuelo a Cartagena.", k: 1, e: t("Algo malo que pasó.", "Something bad that happened.", "Algo ruim que aconteceu.") },
          { p: "El examen no era hoy: es la otra semana.", k: 2, e: t("Tienes más tiempo: «¡Qué alivio!».", "You have more time: «¡Qué alivio!».", "Você tem mais tempo: «¡Qué alivio!».") },
          { p: "Dicen que el lunes no hay clase, pero el lunes no es festivo.", k: 3, e: t("Algo raro: «¿Cómo así?».", "Something strange: «¿Cómo así?».", "Algo estranho: «¿Cómo así?».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.amigos, alt: t("Cuatro amigos miran un celular en un café", "Four friends look at a phone in a café", "Quatro amigos olham um celular num café"), p: "Los amigos están en un café.", k: 0, e: t("Sí: hay tazas en la mesa.", "Yes: there are cups on the table.", "Sim: há xícaras na mesa.") },
          { tipo: "dialogo", l: [["Ana", "¿___ supiste lo de Marta?"], ["Luis", "No, ¿qué pasó?"]], o: [m("Ya"), m("Todavía"), m("Siempre")], k: 0, e: t("Para empezar: «¿Ya supiste…?».", "To start: «¿Ya supiste…?».", "Para começar: «¿Ya supiste…?».") },
          { tipo: "ordena", p: t("Explicas qué pasó.", "It turns out she lost her job.", "Acontece que ela perdeu o emprego."), k: "Resulta que perdió el trabajo.", x: ["resultó", "trabajó"], e: t("«Resulta que…» para explicar.", "«Resulta que…» to explain.", "«Resulta que…» para explicar.") },
          { tipo: "foto", p: "Cuando llegué al paradero, el bus ya había salido.", f: [F.selva, F.bus, F.cafe], alt: [t("Un río en la selva", "A river in the rainforest", "Um rio na selva"), t("Personas en un paradero de bus", "People at a bus stop", "Pessoas num ponto de ônibus"), t("Dos mujeres en un café", "Two women in a café", "Duas mulheres num café")], k: 1, e: t("El paradero es donde esperas el bus.", "The «paradero» is where you wait for the bus.", "O «paradero» é o ponto de ônibus.") },
          { tipo: "elige", p: "Cuando llegué al cine, la película ya ___.", o: [m("había empezado"), m("ha empezado"), m("había empezada")], k: 0, e: t("Primero empezó la película; después llegué.", "The film started first; then I arrived.", "Primeiro começou o filme; depois cheguei.") },
          { tipo: "dialogo", l: [["Sofía", "Se fue la luz en todo el barrio."], ["Pedro", "¡Uy, ___! ¿Y hasta cuándo?"]], o: [m("no"), m("qué chévere"), m("qué alivio")], k: 0, e: t("Algo malo: «¡Uy, no!».", "Something bad: «¡Uy, no!».", "Algo ruim: «¡Uy, no!».") },
          { tipo: "vf", f: F.selva, alt: t("Un río en medio de la selva", "A river in the middle of the rainforest", "Um rio no meio da selva"), p: "Los niños de la noticia estuvieron 14 días en la selva.", k: 1, e: t("No: fueron 40 días, del 1 de mayo al 9 de junio de 2023.", "No: it was 40 days, from 1 May to 9 June 2023.", "Não: foram 40 dias, de 1º de maio a 9 de junho de 2023.") },
          { tipo: "elige", p: "Me dijo que nunca había ___ el mar.", o: [m("visto"), m("veído"), m("vido")], k: 0, e: t("ver → visto (irregular).", "ver → visto (irregular).", "ver → visto (irregular).") },
          { tipo: "ordena", p: t("No pudiste entrar: las llaves estaban adentro.", "I couldn't get in because I had left the keys inside.", "Não consegui entrar porque tinha deixado as chaves dentro."), k: "No pude entrar porque había dejado las llaves adentro.", x: ["dejé", "tenía"], e: t("Lo que pasó antes: «había dejado».", "What happened before: «había dejado».", "O que aconteceu antes: «había dejado».") },
          { tipo: "dialogo", l: [["Camila", "Encontraron al niño perdido."], ["Andrés", "¡Qué ___!"]], o: [m("alivio"), m("pesar"), m("pena")], k: 0, e: t("Terminó bien: «¡Qué alivio!».", "It ended well: «¡Qué alivio!».", "Terminou bem: «¡Qué alivio!».") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["¿Ya supiste lo de Camilo?", "Ya supiste lo de Camilo"], e: t("«supiste», de «saber».", "«supiste», from «saber».", "«supiste», de «saber».") },
          { tipo: "ordena", pista: "e", k: ["Resulta que la reunión ya había terminado.", "Resulta que ya había terminado la reunión."], x: ["terminó", "habían"], p: t("Algo pasado antes de otro pasado: pluscuamperfecto. El sujeto es singular.", "A past before another past: pluperfect. The subject is singular.", "Um passado antes de outro passado: mais-que-perfeito. O sujeito é singular."), e: t("había + terminado.", "había + terminado.", "había + terminado.") },
          { tipo: "completa", p: "¡Qué ___!", k: ["pesar"], e: t("Algo triste: «¡Qué pesar!».", "Something sad: «¡Qué pesar!».", "Algo triste: «¡Qué pesar!»."), h: t("Una reacción a algo triste. Es un verbo en -ar que también sirve para decir cuánto pesa algo.", "A reaction to something sad. It is an -ar verb that also means ‘to weigh’.", "Uma reação a algo triste. É um verbo em -ar que também serve para medir o peso.") },
          { tipo: "ordena", pista: "e", k: ["¡No me digas!", "No me digas"], p: t("Reacciona con sorpresa ante una noticia inesperada.", "React with surprise to unexpected news.", "Reaja com surpresa diante de uma notícia inesperada."), e: t("Sorpresa: «¡No me digas!».", "Surprise: «¡No me digas!».", "Surpresa: «¡No me digas!».") },
          { tipo: "ordena", pista: "e", k: ["No había puesto la alarma.", "No había puesto la alarma"], e: t("poner → puesto (irregular).", "poner → puesto (irregular).", "poner → puesto (irregular).") },
          { tipo: "ordena", pista: "e", k: ["Cuando llegamos, los niños ya habían comido.", "Los niños ya habían comido cuando llegamos.", "Cuando llegamos, ya habían comido los niños."], x: ["comieron", "llegaron"], p: t("Los niños comieron primero y el grupo llegó después: lo anterior va en pluscuamperfecto. Quien llega: nosotros.", "The children ate first, then the group arrived: the earlier action in the pluperfect. Who arrives: «nosotros».", "As crianças comeram antes e o grupo chegou depois: a ação anterior no mais-que-perfeito. Quem chega: «nosotros»."), e: t("Ellos → habían comido.", "They → habían comido.", "Eles → habían comido.") },
          { tipo: "dialogo", l: [["Juan", "Se fue a vivir a la playa y dejó todo."], ["Lina", "¿Cómo ___? ¿Y el trabajo?"]], o: [m("así"), m("asá"), m("es")], k: 0, e: t("En Colombia: «¿Cómo así?».", "In Colombia: «¿Cómo así?» = what do you mean?", "Na Colômbia: «¿Cómo así?» = como assim?") },
          { tipo: "ordena", pista: "e", k: ["Me di cuenta de que había dejado el celular.", "Me di cuenta de que había dejado el celular"], e: t("darse cuenta de que…", "darse cuenta de que… = to realise that…", "darse cuenta de que… = perceber que…") },
          { tipo: "ordena", pista: "e", k: "Imagínate que se ganó un viaje.", x: ["imagina", "ganaron"], p: t("Para empezar una noticia: imperativo con «te». Quien gana es una sola persona.", "To start a piece of news: imperative with «te». One person wins.", "Para começar uma notícia: imperativo com «te». Uma só pessoa ganha."), e: t("Para empezar: «Imagínate que…».", "To start: «Imagínate que…».", "Para começar: «Imagínate que…».") },
          { tipo: "ordena", pista: "e", k: ["Nunca había estado en Cartagena.", "Nunca había estado en Cartagena", "En Cartagena nunca había estado."], e: t("estar → estado.", "estar → estado.", "estar → estado.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases. Empieza con «Cuando…»; lo que pasó antes va con «ya había».", "Join the two sentences. Start with «Cuando…»; what happened first goes with «ya había».", "Junte as duas frases. Comece com «Cuando…»; o que aconteceu antes vai com «ya había»."),
        items: [
          { p: "El bus salió. Después llegué al paradero.", k: ["Cuando llegué al paradero, el bus ya había salido.", "Cuando llegué al paradero, el bus ya había salido", "Cuando llegué al paradero el bus ya había salido.", "El bus ya había salido cuando llegué al paradero.", "Cuando llegué al paradero, ya había salido el bus."], e: t("salió → ya había salido", "salió → ya había salido", "salió → ya había salido"), h: t("Cuando llegué al paradero, el bus ya…", "Cuando llegué al paradero, el bus ya…", "Cuando llegué al paradero, el bus ya…") },
          { p: "El concierto terminó. Después encontramos el teatro.", k: ["Cuando encontramos el teatro, el concierto ya había terminado.", "Cuando encontramos el teatro, ya había terminado el concierto.", "El concierto ya había terminado cuando encontramos el teatro."], e: t("terminó → ya había terminado", "terminó → ya había terminado", "terminó → ya había terminado"), h: t("Cuando encontramos el teatro, el concierto ya…", "Cuando encontramos el teatro, el concierto ya…", "Cuando encontramos el teatro, el concierto ya…") },
          { p: "Mi hermano se fue. Después llamé.", k: ["Cuando llamé, mi hermano ya se había ido.", "Cuando llamé, mi hermano ya se había ido", "Cuando llamé mi hermano ya se había ido.", "Mi hermano ya se había ido cuando llamé.", "Cuando llamé, ya se había ido mi hermano."], e: t("se fue → ya se había ido", "se fue → ya se había ido", "se fue → ya se había ido"), h: t("Cuando llamé, mi hermano ya se…", "Cuando llamé, mi hermano ya se…", "Cuando llamé, mi hermano ya se…") },
          { p: "Ellos comieron. Después llegamos.", k: ["Cuando llegamos, ellos ya habían comido.", "Cuando llegamos, ellos ya habían comido", "Cuando llegamos ellos ya habían comido.", "Ellos ya habían comido cuando llegamos.", "Cuando llegamos, ya habían comido."], e: t("comieron → ya habían comido", "comieron → ya habían comido", "comieron → ya habían comido"), h: t("Cuando llegamos, ellos ya…", "Cuando llegamos, ellos ya…", "Cuando llegamos, ellos ya…") },
          { p: "La tienda cerró. Después salí de la casa.", k: ["Cuando salí de la casa, la tienda ya había cerrado.", "Cuando salí de la casa, la tienda ya había cerrado", "Cuando salí de la casa la tienda ya había cerrado.", "La tienda ya había cerrado cuando salí de la casa.", "Cuando salí de la casa, ya había cerrado la tienda."], e: t("cerró → ya había cerrado", "cerró → ya había cerrado", "cerró → ya había cerrado"), h: t("Cuando salí de la casa, la tienda ya…", "Cuando salí de la casa, la tienda ya…", "Cuando salí de la casa, la tienda ya…") },
          { p: "Alguien rompió la ventana. Después volvimos.", k: ["Cuando volvimos, alguien ya había roto la ventana.", "Cuando volvimos, alguien ya había roto la ventana", "Cuando volvimos, alguien había roto la ventana."], e: t("romper → roto (irregular)", "romper → roto (irregular)", "romper → roto (irregular)"), h: t("Cuando volvimos, alguien ya había r…", "Cuando volvimos, alguien ya había r…", "Cuando volvimos, alguien ya había r…") },
          { p: "Le dijeron la noticia. Después la vi.", k: ["Cuando la vi, ya le habían dicho la noticia.", "Cuando la vi, ya le habían dicho la noticia", "Cuando la vi ya le habían dicho la noticia."], e: t("decir → dicho (irregular)", "decir → dicho (irregular)", "decir → dicho (irregular)"), h: t("Cuando la vi, ya le habían…", "Cuando la vi, ya le habían…", "Cuando la vi, ya le habían…") },
          { p: "Los soldados llegaron. Antes, los niños se fueron.", k: ["Cuando llegaron los soldados, los niños ya se habían ido.", "Cuando llegaron los soldados, los niños ya se habían ido", "Cuando los soldados llegaron, los niños ya se habían ido."], e: t("se fueron → ya se habían ido", "se fueron → ya se habían ido", "se fueron → ya se habían ido"), h: t("Cuando llegaron los soldados, los niños ya se…", "Cuando llegaron los soldados, los niños ya se…", "Cuando llegaron los soldados, los niños ya se…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escríbele a un amigo por WhatsApp: cuéntale una noticia de tu semana. Tu amigo ya había oído otra versión de la historia: aclárale qué pasó de verdad. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write to a friend on WhatsApp: tell them a piece of news from your week. Your friend had already heard another version of the story: tell them what really happened. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva para um amigo no WhatsApp: conte uma notícia da sua semana. Seu amigo já tinha ouvido outra versão da história: esclareça o que aconteceu de verdade. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["¿Ya supiste…? / Imagínate que…", "Resulta que…", "Cuando…, ya había…", "Y entonces…", "¡Qué…! ¿Tú qué opinas?", "No, lo que pasó fue que… Cuando…, ya había…"],
      lista: [
        t("Empiezas con «¿Ya supiste…?» o «Imagínate que…».", "You start with «¿Ya supiste…?» or «Imagínate que…».", "Começa com «¿Ya supiste…?» ou «Imagínate que…»."),
        t("Explicas con «Resulta que…».", "You explain with «Resulta que…».", "Explica com «Resulta que…»."),
        t("Una cosa que había pasado antes (había + participio).", "Something that had happened before (había + participle).", "Uma coisa que tinha acontecido antes (había + particípio)."),
        t("Una reacción al final.", "A reaction at the end.", "Uma reação no final."),
        t("La aclaración: qué pasó de verdad.", "The clarification: what really happened.", "O esclarecimento: o que aconteceu de verdade.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
