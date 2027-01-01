/* Práctica autónoma · B1 · La entrevista de trabajo (adultos · S19 entrevista de trabajo) · estilo libro (dic. 2026)
   Una pantalla por ítem, como Duolingo: crucigrama, pregunta y respuesta, escucha y arma, elige, transforma y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { mano: U("1758518730384-be3d205838e8"), notas: U("1758520144437-f068ecaf0d83"), sonrie: U("1573497620053-ea5300f94f21") };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-la-entrevista"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "trabajo",
    objetivo: t("Al terminar, podrás presentarte en una entrevista de trabajo: tu experiencia, tus fortalezas y lo que quieres.", "By the end, you'll be able to introduce yourself at a job interview: your experience, your strengths and what you want.", "Ao terminar, você conseguirá apresentar-se numa entrevista de emprego: sua experiência, seus pontos fortes e o que você quer."),
    repaso: [
      t("Llevo tres años trabajando en ventas. · Trabajé en un hotel.", "I've been working in sales for three years. · I worked in a hotel.", "Trabalho em vendas há três anos. · Trabalhei num hotel."),
      t("Acabo de terminar la universidad. · Sigo estudiando inglés.", "I've just finished university. · I'm still studying English.", "Acabei de terminar a faculdade. · Continuo estudando inglês."),
      t("Se me da bien hablar en público. · Se me dan bien los idiomas.", "I'm good at public speaking. · I'm good at languages.", "Sou bom em falar em público. · Sou bom em idiomas."),
      t("Me gustaría crecer en la empresa. · Quisiera aprender más.", "I'd like to grow in the company. · I'd like to learn more.", "Eu gostaria de crescer na empresa. · Queria aprender mais."),
      t("¿Por qué quiere trabajar con nosotros? · ¿Cuál es su punto débil?", "Why do you want to work with us? · What is your weak point?", "Por que quer trabalhar conosco? · Qual é o seu ponto fraco?")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama con las palabras de la entrevista.", "Complete the crossword with the interview words.", "Complete as palavras cruzadas com as palavras da entrevista."),
        items: [
          { k: "candidato", c: t("La persona que quiere el trabajo.", "The person who wants the job.", "A pessoa que quer o emprego.") },
          { k: "sueldo", c: t("El dinero que recibes cada mes por tu trabajo.", "The money you get every month for your work.", "O dinheiro que você recebe todo mês pelo trabalho.") },
          { k: "vacante", c: t("Un puesto de trabajo libre, sin persona.", "An open position.", "Uma vaga de emprego.") },
          { k: "experiencia", c: t("Los años y los trabajos que ya tienes.", "The years and jobs you already have.", "Os anos e trabalhos que você já tem.") },
          { k: "cargo", c: t("El puesto: «asistente», «gerente»…", "The position: «asistente», «gerente»…", "A função na empresa: «asistente», «gerente»…") },
          { k: "fortaleza", c: t("Algo que haces muy bien. Lo contrario de «punto débil».", "Something you do very well. The opposite of «punto débil».", "Algo que você faz muito bem. O contrário de «punto débil».") },
          { k: "saco", c: t("En Colombia, la chaqueta del traje.", "In Colombia, the suit jacket.", "Na Colômbia, o paletó.") },
          { k: "oficina", c: t("El lugar donde trabajas con un computador.", "The place where you work with a computer.", "O lugar onde você trabalha com um computador.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada pregunta de la entrevistadora con la mejor respuesta.", "Match each interviewer question with the best answer.", "Ligue cada pergunta da entrevistadora com a melhor resposta."),
        pares: [
          ["¿Cuánto tiempo lleva en su trabajo?", m("Llevo cuatro años.")],
          ["¿Qué se le da bien?", m("Se me dan bien los números.")],
          ["¿Cuál es su punto débil?", m("A veces soy impaciente.")],
          ["¿Por qué quiere trabajar aquí?", m("Me gustaría crecer en una empresa grande.")],
          ["¿Dónde trabajó antes?", m("Trabajé en un hotel.")],
          ["¿Qué estudia ahora?", m("Sigo estudiando inglés.")],
          ["¿Cuándo terminó la carrera?", m("Acabo de terminarla.")],
          ["¿Tiene alguna pregunta?", m("Sí: ¿cómo es un día normal aquí?")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, mira y elige.", "Read, look and choose.", "Leia, olhe e escolha."),
        items: [
          { tipo: "ordena", pista: "e", k: ["Llevo seis meses atendiendo clientes.", "Llevo atendiendo clientes seis meses."], x: ["atendido", "hace"], p: t("Tiempo que dura algo hasta hoy: «llevar» + tiempo + gerundio.", "How long something has lasted until now: «llevar» + time + gerund.", "Tempo que algo dura até hoje: «llevar» + tempo + gerúndio."), e: t("«Llevo» + tiempo + gerundio (-ando).", "«Llevo» + time + gerund (-ando).", "«Llevo» + tempo + gerúndio (-ando).") },
          { tipo: "elige", p: "Llevo cinco años ___ en este banco.", o: [m("trabajando"), m("trabajado"), m("trabajar")], k: 0, e: t("«Llevar» + tiempo + gerundio.", "«Llevar» + time + gerund.", "«Llevar» + tempo + gerúndio.") },
          { tipo: "vf", f: F.mano, alt: t("Una entrevistadora y un candidato se dan la mano", "An interviewer and a candidate shake hands", "Uma entrevistadora e um candidato se cumprimentam"), p: "La entrevistadora y el candidato se dan la mano.", k: 0, e: t("Sí: así se saluda en una entrevista.", "Yes: that is how you greet in an interview.", "Sim: é assim que se cumprimenta numa entrevista.") },
          { tipo: "ordena", pista: "e", k: "Acabo de firmar un contrato.", x: ["a", "firmo"], p: t("Algo que pasó hace muy poco: «acabar» + preposición + infinitivo.", "Something that just happened: «acabar» + preposition + infinitive.", "Algo que aconteceu há pouquíssimo: «acabar» + preposição + infinitivo."), e: t("«Acabo de» + infinitivo: hace muy poco.", "«Acabo de» + infinitive: very recently.", "«Acabo de» + infinitivo: há muito pouco.") },
          { tipo: "dialogo", l: [["Entrevistadora", "¿Cuánto tiempo lleva en su trabajo?"], ["Candidata", "___ cuatro años allí."]], o: [m("Llevo"), m("Acabo"), m("Sigo")], k: 0, e: t("«Llevo» + tiempo: cuánto dura.", "«Llevo» + time: how long.", "«Llevo» + tempo: quanto dura.") },
          { tipo: "elige", p: "Se me ___ bien atender a los clientes.", o: [m("da"), m("dan")], k: 0, e: t("Con un verbo: «da».", "With a verb: «da».", "Com um verbo: «da».") },
          { tipo: "ordena", pista: "e", k: "Sigo buscando un trabajo mejor.", x: ["buscar", "a"], e: t("«Sigo» + gerundio: todavía lo hago.", "«Sigo» + gerund: I still do it.", "«Sigo» + gerúndio: ainda faço.") },
          { tipo: "foto", p: "La entrevistadora toma notas.", f: [F.notas, F.mano, F.sonrie], alt: [t("Una entrevistadora toma notas", "An interviewer takes notes", "Uma entrevistadora faz anotações"), t("Dos personas se dan la mano", "Two people shake hands", "Duas pessoas se cumprimentam"), t("Una candidata sonríe y habla", "A candidate smiles and talks", "Uma candidata sorri e fala")], k: 0, e: t("tomar notas = escribir lo que oyes.", "tomar notas = take notes.", "tomar notas = fazer anotações.") },
          { tipo: "elige", p: "Acabo ___ terminar un curso de Excel.", o: [m("de"), m("a"), m("en")], k: 0, e: t("Siempre «acabo de» + infinitivo.", "Always «acabo de» + infinitive.", "Sempre «acabo de» + infinitivo.") },
          { tipo: "dialogo", l: [["Entrevistadora", "¿Qué se le da bien?"], ["Candidato", "Se me ___ bien las ventas."]], o: [m("dan"), m("da"), m("dio")], k: 0, e: t("«las ventas» es plural: «dan».", "«las ventas» is plural: «dan».", "«las ventas» é plural: «dan».") },
          { tipo: "ordena", pista: "e", k: "Me gustaría viajar por la empresa.", x: ["gustarían", "a"], p: t("Deseo amable + una acción en infinitivo: el verbo va en singular y sin preposición.", "Polite wish + an action (infinitive): singular verb, no preposition.", "Desejo educado + uma ação (infinitivo): verbo no singular, sem preposição."), e: t("«Me gustaría» + infinitivo, sin «a».", "«Me gustaría» + infinitive, no «a».", "«Me gustaría» + infinitivo, sem «a».") },
          { tipo: "elige", p: "Todavía ___ estudiando francés.", o: [m("sigo"), m("acabo"), m("llevo de")], k: 0, e: t("«Seguir» + gerundio: algo que no ha terminado.", "«Seguir» + gerund: something not finished.", "«Seguir» + gerúndio: algo que não terminou.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo con «llevar» + tiempo + gerundio. Escribe la frase completa.", "Say it with «llevar» + time + gerund. Write the whole sentence.", "Diga com «llevar» + tempo + gerúndio. Escreva a frase completa."),
        items: [
          { p: "Trabajo aquí desde hace tres años.", k: ["Llevo tres años trabajando aquí.", "Llevo 3 años trabajando aquí."], e: t("desde hace tres años → llevo tres años + -ando.", "desde hace tres años → llevo tres años + -ando.", "desde hace tres años → llevo tres años + -ando."), h: m("Llevo tres años…") },
          { p: "Estudio inglés desde hace dos años.", k: ["Llevo dos años estudiando inglés.", "Llevo 2 años estudiando inglés."], e: t("estudio → estudiando.", "estudio → estudiando.", "estudio → estudiando."), h: m("Llevo dos años…") },
          { p: "Vendo celulares desde hace seis meses.", k: ["Llevo seis meses vendiendo celulares.", "Llevo 6 meses vendiendo celulares."], e: t("vender → vendiendo (-er: -iendo).", "vender → vendiendo (-er: -iendo).", "vender → vendiendo (-er: -iendo)."), h: m("Llevo seis meses…") },
          { p: "Busco trabajo desde hace un mes.", k: ["Llevo un mes buscando trabajo."], e: t("buscar → buscando.", "buscar → buscando.", "buscar → buscando."), h: m("Llevo un mes…") },
          { p: "Vivo en Bogotá desde hace diez años.", k: ["Llevo diez años viviendo en Bogotá.", "Llevo 10 años viviendo en Bogotá."], e: t("vivir → viviendo (-ir: -iendo).", "vivir → viviendo (-ir: -iendo).", "vivir → viviendo (-ir: -iendo)."), h: m("Llevo diez años…") },
          { p: "Escribo en el blog de la empresa desde hace un año.", k: ["Llevo un año escribiendo en el blog de la empresa."], e: t("escribir → escribiendo.", "escribir → escribiendo.", "escribir → escribiendo."), h: m("Llevo un año…") },
          { p: "Ana enseña español desde hace cuatro años.", k: ["Ana lleva cuatro años enseñando español.", "Ana lleva 4 años enseñando español."], e: t("Para ella: «lleva».", "For her: «lleva».", "Para ela: «lleva»."), h: m("Ana lleva…") },
          { p: "Organizamos eventos desde hace tres años.", k: ["Llevamos tres años organizando eventos.", "Llevamos 3 años organizando eventos."], e: t("Para nosotros: «llevamos».", "For us: «llevamos».", "Para nós: «llevamos»."), h: m("Llevamos tres años…") }
        ]
      }
    ],
    reto: {
      consigna: t("Viste un anuncio de trabajo que te gusta. Escribe el correo para presentarte: tu experiencia, lo que se te da bien y por qué te gustaría el cargo. Pero el anuncio pide algo que no tienes (un idioma, un curso…): menciónalo con honestidad y di cómo lo compensas. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You saw a job ad you like. Write the email to introduce yourself: your experience, what you are good at and why you would like the position. But the ad asks for something you don't have (a language, a course…): mention it honestly and say how you make up for it. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você viu um anúncio de emprego de que gostou. Escreva o e-mail para se apresentar: sua experiência, no que você é bom e por que gostaria do cargo. Mas o anúncio pede algo que você não tem (um idioma, um curso…): mencione com honestidade e diga como compensa. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Buenos días:", "Me gustaría presentarme para el cargo de…", "Llevo… años trabajando en… / Trabajé en…", "Se me da bien… / Se me dan bien…", "Me gustaría… porque…", "Quedo atento/a a su respuesta. Cordialmente,", "Aunque todavía no…, acabo de… / llevo…"],
      lista: [
        t("Un saludo y una despedida formales.", "A formal greeting and goodbye.", "Uma saudação e uma despedida formais."),
        t("Tu experiencia: «llevo… -ando» o «trabajé».", "Your experience: «llevo… -ando» or «trabajé».", "Sua experiência: «llevo… -ando» ou «trabajé»."),
        t("Una fortaleza: «se me da(n) bien…».", "A strength: «se me da(n) bien…».", "Um ponto forte: «se me da(n) bien…»."),
        t("Lo que quieres: «me gustaría…» o «quisiera…».", "What you want: «me gustaría…» or «quisiera…».", "O que você quer: «me gustaría…» ou «quisiera…»."),
        t("Lo que pide el anuncio y no tienes, y cómo lo compensas.", "What the ad asks for that you don't have, and how you make up for it.", "O que o anúncio pede e você não tem, e como compensa.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
