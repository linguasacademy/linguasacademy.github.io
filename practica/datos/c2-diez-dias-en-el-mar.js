/* Práctica autónoma · C2 · Diez días en el mar (adultos · G43 cohesión y puntuación del discurso, con el caso del Relato de un náufrago) · estilo libro (dic. 2026)
   Sopa de letras, une cada idea con su continuación, mezcla de foto / sí o no / chat / armar, transforma (une dos frases con un conector) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { mar: U("1488278905738-514111aa236c"), ola: U("1524679166686-04237b4667b4"), bote: U("1784584390877-e5183de2f2b6"), playa: U("1580163490045-183de0c98b25") };
  var A = {
    mar: t("Mar picado bajo un cielo lleno de nubes", "Rough sea under a cloudy sky", "Mar agitado sob um céu cheio de nuvens"),
    ola: t("Una ola enorme rompe junto a un barco", "A huge wave breaks beside a ship", "Uma onda enorme quebra junto a um navio"),
    bote: t("Un bote salvavidas naranja sobre el mar azul", "An orange lifeboat above the blue sea", "Um bote salva-vidas laranja sobre o mar azul"),
    playa: t("Una playa sola con árboles junto al mar", "A lonely beach with trees by the sea", "Uma praia deserta com árvores junto ao mar")
  };

  (window.PRACTICA = window.PRACTICA || {})["c2-diez-dias-en-el-mar"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "relatos",
    objetivo: t("Al terminar, podrás contar una historia real con cohesión: unir las ideas con conectores de oposición, consecuencia y reformulación, y puntuarlas como en un texto publicado.", "By the end, you'll be able to tell a true story cohesively: link ideas with contrast, consequence and rephrasing connectors, and punctuate them as in a published text.", "Ao terminar, você conseguirá contar uma história real com coesão: ligar as ideias com conectores de oposição, consequência e reformulação, e pontuá-las como num texto publicado."),
    repaso: [
      t("Estaba agotado; no obstante, siguió.", "He was exhausted; nevertheless, he kept going.", "Estava esgotado; no entanto, continuou."),
      t("De ahí que pareciera contado por él.", "Hence it seemed to be told by him.", "Daí que parecesse contado por ele."),
      t("Es decir, la culpa era de la carga.", "In other words, the cargo was to blame.", "Ou seja, a culpa era da carga."),
      t("Pasó diez días a la deriva.", "He spent ten days adrift.", "Passou dez dias à deriva."),
      t("Era el único sobreviviente.", "He was the only survivor.", "Era o único sobrevivente.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras del relato.", "Find the words from the story.", "Encontre as palavras do relato."),
        items: [
          { k: "balsa", g: m("barca sin motor") },
          { k: "deriva", g: m("ir sin rumbo: a la ___") },
          { k: "entrega", g: m("cada parte") },
          { k: "cronica", g: m("relato real") },
          { k: "carga", g: m("lo que lleva") },
          { k: "playa", g: m("arena y mar") },
          { k: "heroe", g: m("así lo llamaron") },
          { k: "pleito", g: m("juicio") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada comienzo con la continuación que tiene sentido.", "Match each beginning with the continuation that makes sense.", "Ligue cada começo com a continuação que faz sentido."),
        pares: [
          ["Dijeron que hubo tormenta;", m("sin embargo, el mar estaba en calma.")],
          ["El barco llevaba demasiada carga;", m("por consiguiente, era inestable.")],
          ["Lo llamaron héroe,", m("es decir, alguien admirado por todos.")],
          ["El relato iba en primera persona;", m("de ahí que pareciera suyo.")],
          ["El Gobierno culpó al mal tiempo;", m("el periódico, en cambio, a la carga.")],
          ["No tenía agua ni comida;", m("aun así, aguantó diez días.")],
          ["Leyó la primera entrega.", m("Acto seguido, llamó al periódico.")],
          ["Cerraron el periódico.", m("A fin de cuentas, la verdad salió.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.ola, alt: A.ola, p: "El mar está en calma.", k: 1, e: t("No: una ola enorme rompe junto al barco.", "No: a huge wave breaks beside the ship.", "Não: uma onda enorme quebra junto ao navio.") },
          { tipo: "dialogo", l: [["Sara", "¿Hubo tormenta ese día?"], ["Pedro", "Eso dijo el Gobierno; ___, nadie la vio."]], o: [m("de ahí que"), m("no obstante"), m("es decir")], k: 1, e: t("Oposición: no obstante.", "Contrast: no obstante.", "Oposição: no obstante.") },
          { tipo: "foto", p: "Una playa sola, sin nadie.", f: [F.bote, F.playa, F.mar], alt: [A.bote, A.playa, A.mar], k: 1, e: t("Arena, árboles y mar.", "Sand, trees and sea.", "Areia, árvores e mar.") },
          { tipo: "ordena", p: t("Dices que el relato parecía suyo porque iba en primera persona.", "You say the story seemed his because it was in the first person.", "Você diz que o relato parecia dele porque estava em primeira pessoa."), k: "Iba en primera persona; de ahí que pareciera suyo.", x: ["parecía", "obstante"], e: t("«De ahí que» + subjuntivo.", "«De ahí que» + subjunctive.", "«De ahí que» + subjuntivo.") },
          { tipo: "vf", f: F.bote, alt: A.bote, p: "El bote salvavidas es naranja.", k: 0, e: t("Sí: es naranja, sobre el mar azul.", "Yes: it's orange, above the blue sea.", "Sim: é laranja, sobre o mar azul.") },
          { tipo: "dialogo", l: [["Ana", "¿Por qué cayeron al mar?"], ["Luis", "Por la carga; ___, no fue el mal tiempo."]], o: [m("es decir"), m("aun así"), m("acto seguido")], k: 0, e: t("Reformular: es decir.", "Rephrasing: es decir.", "Reformular: es decir.") },
          { tipo: "foto", p: "Nubes grises sobre un mar picado.", f: [F.mar, F.bote, F.playa], alt: [A.mar, A.bote, A.playa], k: 0, e: t("El cielo está lleno de nubes.", "The sky is full of clouds.", "O céu está cheio de nuvens.") },
          { tipo: "ordena", p: t("Cuentas que, al cabo de diez días, llegó a una playa.", "You say that, after ten days, he reached a beach.", "Você conta que, depois de dez dias, ele chegou a uma praia."), k: ["Al cabo de diez días, llegó a una playa.", "Llegó a una playa al cabo de diez días."], x: ["obstante", "ahí"], e: t("Tiempo: al cabo de…", "Time: al cabo de…", "Tempo: al cabo de…") },
          { tipo: "dialogo", l: [["Pedro", "¿Y qué pasó con el periódico?"], ["Sara", "Publicó la verdad; ___, lo cerraron."]], o: [m("en cambio"), m("por el contrario"), m("por consiguiente")], k: 2, e: t("Consecuencia: por consiguiente.", "Consequence: por consiguiente.", "Consequência: por consiguiente.") },
          { tipo: "vf", f: F.playa, alt: A.playa, p: "En la playa hay mucha gente.", k: 1, e: t("No: está sola.", "No: it's empty.", "Não: está vazia.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Une las dos frases con el conector que se indica. Compara después tu puntuación con la del modelo.", "Join the two sentences with the given connector. Then compare your punctuation with the model.", "Una as duas frases com o conector indicado. Depois compare a sua pontuação com a do modelo."),
        items: [
          { p: "Estaba agotado. Siguió hablando. (no obstante)", k: ["Estaba agotado; no obstante, siguió hablando.", "Estaba agotado. No obstante, siguió hablando."], e: t("Punto y coma antes, coma después.", "Semicolon before, comma after.", "Ponto e vírgula antes, vírgula depois."), h: t("Estaba agotado; no obstante, …", "Estaba agotado; no obstante, …", "Estaba agotado; no obstante, …") },
          { p: "No hubo tormenta. Hubo contrabando. (sino)", k: ["No hubo tormenta, sino contrabando.", "No hubo tormenta sino contrabando."], e: t("«No…, sino…» corrige la primera idea.", "«No…, sino…» corrects the first idea.", "«No…, sino…» corrige a primeira ideia."), h: t("No hubo tormenta, sino…", "No hubo tormenta, sino…", "No hubo tormenta, sino…") },
          { p: "Iba en primera persona. Parecía suyo. (de ahí que)", k: ["Iba en primera persona; de ahí que pareciera suyo.", "Iba en primera persona, de ahí que pareciera suyo.", "Iba en primera persona; de ahí que pareciese suyo."], e: t("«De ahí que» + subjuntivo: pareciera.", "«De ahí que» + subjunctive: pareciera.", "«De ahí que» + subjuntivo: pareciera."), h: t("…; de ahí que pareciera…", "…; de ahí que pareciera…", "…; de ahí que pareciera…") },
          { p: "Publicó la verdad. Lo cerraron. (por consiguiente)", k: ["Publicó la verdad; por consiguiente, lo cerraron.", "Publicó la verdad. Por consiguiente, lo cerraron."], e: t("Consecuencia, con coma después.", "Consequence, with a comma after.", "Consequência, com vírgula depois."), h: t("Publicó la verdad; por consiguiente, …", "Publicó la verdad; por consiguiente, …", "Publicó la verdad; por consiguiente, …") },
          { p: "Era un héroe. Todos lo admiraban. (es decir)", k: ["Era un héroe, es decir, todos lo admiraban.", "Era un héroe; es decir, todos lo admiraban."], e: t("«Es decir» va entre comas.", "«Es decir» goes between commas.", "«Es decir» vai entre vírgulas."), h: t("Era un héroe, es decir, …", "Era un héroe, es decir, …", "Era un héroe, es decir, …") },
          { p: "El Gobierno culpó al tiempo. El periódico culpó a la carga. (en cambio)", k: ["El Gobierno culpó al tiempo; el periódico, en cambio, culpó a la carga.", "El Gobierno culpó al tiempo; en cambio, el periódico culpó a la carga."], e: t("«En cambio» entre comas, después del sujeto.", "«En cambio» between commas, after the subject.", "«En cambio» entre vírgulas, depois do sujeito."), h: t("…; el periódico, en cambio, …", "…; el periódico, en cambio, …", "…; el periódico, en cambio, …") },
          { p: "Leyó la entrega. Llamó al periódico. (acto seguido)", k: ["Leyó la entrega. Acto seguido, llamó al periódico.", "Leyó la entrega; acto seguido, llamó al periódico."], e: t("Tiempo: «acto seguido» con coma.", "Time: «acto seguido» with a comma.", "Tempo: «acto seguido» com vírgula."), h: t("Leyó la entrega. Acto seguido, …", "Leyó la entrega. Acto seguido, …", "Leyó la entrega. Acto seguido, …") },
          { p: "No tenía agua. Aguantó diez días. (aun así)", k: ["No tenía agua; aun así, aguantó diez días.", "No tenía agua. Aun así, aguantó diez días."], e: t("Oposición: «aun así», sin tilde en «aun».", "Contrast: «aun así», no accent on «aun».", "Oposição: «aun así», sem acento em «aun»."), h: t("No tenía agua; aun así, …", "No tenía agua; aun así, …", "No tenía agua; aun así, …") }
        ]
      }
    ],
    reto: {
      consigna: t("Eres reportero y solo tienes estas notas sueltas: «Lunes, 6 a. m. Se va la luz en el barrio. La empresa: un árbol caído. Una vecina: no hubo viento. El martes aparece un cable cortado». Escribe la noticia: une las notas con conectores y puntúala. Pero cuando ya casi terminas, alguien te da un dato que cambia el final: inclúyelo y ajusta la conclusión. Para terminar, léela en voz alta y marca bien las pausas. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You're a reporter with only these loose notes: «Lunes, 6 a. m. Se va la luz en el barrio. La empresa: un árbol caído. Una vecina: no hubo viento. El martes aparece un cable cortado». Write the news story: link the notes with connectors and punctuate it. But when you're almost done, someone gives you a fact that changes the ending: include it and adjust your conclusion. To finish, read it out loud and mark the pauses well. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você é repórter e só tem estas notas soltas: «Lunes, 6 a. m. Se va la luz en el barrio. La empresa: un árbol caído. Una vecina: no hubo viento. El martes aparece un cable cortado». Escreva a notícia: ligue as notas com conectores e pontue. Mas quando você está quase terminando, alguém dá um dado que muda o final: inclua-o e ajuste a conclusão. Para terminar, leia em voz alta e marque bem as pausas. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Todo empezó…", "En un primer momento, …", "Sin embargo, …", "Es decir, …", "Acto seguido, … ; de ahí que…", "A fin de cuentas, …"],
      lista: [
        t("Orden claro: empezar, seguir y cerrar.", "Clear order: start, go on and close.", "Ordem clara: começar, continuar e fechar."),
        t("Oposición y consecuencia: «no obstante», «de ahí que» + subjuntivo.", "Contrast and consequence: «no obstante», «de ahí que» + subjunctive.", "Oposição e consequência: «no obstante», «de ahí que» + subjuntivo."),
        t("Punto y coma y dos puntos bien usados; sin coma entre sujeto y verbo.", "Semicolons and colons used well; no comma between subject and verb.", "Ponto e vírgula e dois-pontos bem usados; sem vírgula entre sujeito e verbo."),
        t("El dato nuevo y cómo cambia el final.", "The new fact and how it changes the ending.", "O dado novo e como ele muda o final.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
