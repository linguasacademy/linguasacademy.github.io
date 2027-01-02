/* Práctica autónoma · A2 · ¡Cuánto tiempo! (adultos · hace… que, todavía, ya no) · contexto nuevo: la cancha de un barrio, antes y ahora · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a2-cuanto-tiempo"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás contar qué cambió en un lugar, qué sigue igual y desde cuándo.", "By the end, you'll be able to say what has changed in a place, what is still the same and for how long.", "Ao terminar, você conseguirá contar o que mudou num lugar, o que continua igual e desde quando."),
    repaso: [
      t("Hace diez años que juego aquí.", "I've been playing here for ten years.", "Faz dez anos que jogo aqui."),
      t("Empecé hace diez años.", "I started ten years ago.", "Comecei há dez anos."),
      t("Todavía vengo los domingos.", "I still come on Sundays.", "Ainda venho aos domingos."),
      t("Ya no hay arena.", "There is no sand any more.", "Não tem mais areia."),
      t("¿Cuánto hace que no vienes?", "How long is it since you last came?", "Há quanto tempo você não vem?")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama.", "Complete the crossword.", "Complete as palavras cruzadas."),
        items: [
          { k: "reencuentro", c: t("Una reunión de gente que no se ve hace años.", "A meeting of people who haven't seen each other for years.", "Um encontro de gente que não se vê há anos.") },
          { k: "recreo", c: t("El descanso en el colegio.", "The break at school.", "O intervalo na escola.") },
          { k: "apodo", c: t("A Beatriz le dicen «Bea»: es su ___.", "Beatriz is called «Bea»: it is her ___.", "Chamam a Beatriz de «Bea»: é o seu ___.") },
          { k: "retrato", c: t("Foto o pintura de una persona.", "Photo or painting of a person.", "Foto ou pintura de uma pessoa.") },
          { k: "uniforme", c: t("Ropa igual para todo el equipo.", "The same clothes for the whole team.", "Roupa igual para o time todo.") },
          { k: "cancha", c: t("Ahí se juega fútbol o baloncesto.", "Football or basketball is played there.", "Ali se joga futebol ou basquete.") },
          { k: "gemelos", c: t("Dos hermanos que nacieron el mismo día.", "Two brothers born on the same day.", "Dois irmãos que nasceram no mesmo dia.") },
          { k: "mudarse", c: t("Irse a vivir a otra casa.", "To go and live in another house.", "Ir morar em outra casa.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("La cancha del barrio. Escribe: hace, que, todavía o ya no.", "The neighbourhood court. Write: hace, que, todavía or ya no.", "A quadra do bairro. Escreva: hace, que, todavía ou ya no."),
        items: [
          { p: "Don Jorge cuida la cancha: ___ treinta años que trabaja ahí.", k: ["hace"], e: t("Empezó antes y sigue: «hace… que» + presente.", "It started before and goes on: «hace… que» + present.", "Começou antes e continua: «hace… que» + presente."), h: t("¿Cuánto tiempo?", "How long?", "Quanto tempo?") },
          { p: "Antes el piso era de arena; ahora ___ hay arena.", k: ["ya no"], e: t("Antes sí y ahora no: «ya no».", "It was so before but not now: «ya no».", "Antes sim e agora não: «ya no»."), h: t("Antes sí, ahora no.", "Before yes, now no.", "Antes sim, agora não.") },
          { p: "El árbol grande ___ está: ahí se sientan los abuelos.", k: ["todavía", "todavia", "aún"], e: t("Antes sí y ahora también: «todavía».", "It was so before and it still is: «todavía».", "Antes sim e agora também: «todavía»."), h: t("Antes sí, ahora también.", "Before yes, now yes too.", "Antes sim, agora também.") },
          { p: "Pintaron las paredes ___ dos meses.", k: ["hace"], e: t("Pasó y terminó: pasado + «hace…».", "It happened and ended: past + «hace…» (ago).", "Aconteceu e terminou: passado + «hace…»."), h: t("Dos meses antes de hoy.", "Two months before today.", "Dois meses antes de hoje.") },
          { p: "Hace mucho ___ no juegan los del equipo viejo.", k: ["que"], e: t("Empezó antes y sigue: «hace… que» + presente.", "It started before and goes on: «hace… que» + present.", "Começou antes e continua: «hace… que» + presente."), h: t("Hace + tiempo + …", "Hace + time + …", "Hace + tempo + …") },
          { p: "El torneo ___ es los domingos, como siempre.", k: ["todavía", "todavia", "aún"], e: t("Antes sí y ahora también: «todavía».", "It was so before and it still is: «todavía».", "Antes sim e agora também: «todavía»."), h: t("Es igual que antes.", "It is the same as before.", "É igual a antes.") },
          { p: "La tienda de al lado cerró: ___ venden helados.", k: ["ya no"], e: t("Antes sí y ahora no: «ya no».", "It was so before but not now: «ya no».", "Antes sim e agora não: «ya no»."), h: t("Antes sí, ahora no.", "Before yes, now no.", "Antes sim, agora não.") },
          { p: "Pusieron luz ___ un año y ahora juegan de noche.", k: ["hace"], e: t("Pasó y terminó: pasado + «hace…».", "It happened and ended: past + «hace…» (ago).", "Aconteceu e terminou: passado + «hace…»."), h: t("Un año antes de hoy.", "One year before today.", "Um ano antes de hoje.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Marcela vuelve al barrio: elige, arma y completa.", "Marcela comes back to the neighbourhood: choose, build and complete.", "A Marcela volta ao bairro: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Don Jorge", "¡Marcela! ¡Cuánto tiempo!"], ["Marcela", "Sí, hace ocho años que no ___."]], o: [m("vengo"), m("vine"), m("viene")], k: 0, e: t("«Hace… que no» + presente.", "«Hace… que no» + present.", "«Hace… que no» + presente.") },
          { tipo: "elige", p: "Marcela se mudó ___.", o: [m("hace que ocho años"), m("hace ocho años"), m("desde ocho años")], k: 1, e: t("Pasó y terminó: pasado + «hace…».", "It happened and ended: past + «hace…» (ago).", "Aconteceu e terminou: passado + «hace…».") },
          { tipo: "ordena", p: t("Marcela mira las paredes.", "My name is still here.", "O meu nome ainda está aqui."), k: ["Todavía está aquí mi nombre.", "Mi nombre todavía está aquí.", "Todavía está mi nombre aquí.", "Aquí todavía está mi nombre."], x: ["ya", "no"], e: t("Antes sí y ahora también: «todavía».", "It was so before and it still is: «todavía».", "Antes sim e agora também: «todavía».") },
          { tipo: "dialogo", l: [["Marcela", "¿Los gemelos todavía juegan?"], ["Don Jorge", "No, ___ juegan: ahora son los árbitros."]], o: [m("todavía"), m("ya no"), m("hace")], k: 1, e: t("Antes sí y ahora no: «ya no».", "It was so before but not now: «ya no».", "Antes sim e agora não: «ya no».") },
          { tipo: "elige", p: "«¿___ que trabaja aquí, don Jorge?». «Treinta años».", o: [m("Cuánto hace"), m("Cuándo"), m("Hace cuándo")], k: 0, e: t("Pregunta por el tiempo: «¿Cuánto hace que…?».", "To ask how long: «¿Cuánto hace que…?».", "Para perguntar o tempo: «¿Cuánto hace que…?».") },
          { tipo: "completa", p: "Marcela ___ juega: le duele la rodilla. (antes sí, ahora no)", k: ["ya no"], e: t("Antes sí y ahora no: «ya no».", "It was so before but not now: «ya no».", "Antes sim e agora não: «ya no»."), h: t("Son dos palabras.", "It is two words.", "São duas palavras.") },
          { tipo: "ordena", p: t("Pero viene a ver el torneo.", "I have liked this team for years.", "Faz anos que gosto deste time."), k: ["Hace años que me gusta este equipo.", "Hace años que este equipo me gusta."], x: ["ya", "gustó"], e: t("Empezó antes y sigue: «hace… que» + presente.", "It started before and goes on: «hace… que» + present.", "Começou antes e continua: «hace… que» + presente.") },
          { tipo: "elige", p: "Marcela ___ en Tunja: le gusta mucho y no quiere irse.", o: [m("ya no vive"), m("todavía vive")], k: 1, e: t("Antes sí y ahora también: «todavía».", "It was so before and it still is: «todavía».", "Antes sim e agora também: «todavía».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase con las palabras entre paréntesis.", "Write the sentence with the words in brackets.", "Escreva a frase com as palavras entre parênteses."),
        items: [
          { p: "Trabajo aquí desde hace tres años. (hace… que)", k: ["Hace tres años que trabajo aquí.", "Hace tres años que yo trabajo aquí."], e: t("Empezó antes y sigue: «hace… que» + presente.", "It started before and goes on: «hace… que» + present.", "Começou antes e continua: «hace… que» + presente."), h: m("Hace tres años…") },
          { p: "Antes vivía en Cali; ahora no. (ya no)", k: ["Ya no vivo en Cali.", "Yo ya no vivo en Cali.", "Ahora ya no vivo en Cali."], e: t("Antes sí y ahora no: «ya no».", "It was so before but not now: «ya no».", "Antes sim e agora não: «ya no»."), h: m("Ya no…") },
          { p: "Antes jugaba tenis y ahora también. (todavía)", k: ["Todavía juego tenis.", "Yo todavía juego tenis.", "Juego tenis todavía."], e: t("Antes sí y ahora también: «todavía».", "It was so before and it still is: «todavía».", "Antes sim e agora também: «todavía»."), h: m("Todavía…") },
          { p: "Me gradué en 2016. Es 2026. (hace)", k: ["Me gradué hace diez años.", "Hace diez años me gradué.", "Hace diez años que me gradué."], e: t("Pasó y terminó: pasado + «hace…».", "It happened and ended: past + «hace…» (ago).", "Aconteceu e terminou: passado + «hace…»."), h: m("Me gradué…") },
          { p: "No veo a mi prima desde hace un mes. (hace… que)", k: ["Hace un mes que no veo a mi prima.", "Hace un mes que no la veo."], e: t("Empezó antes y sigue: «hace… que» + presente.", "It started before and goes on: «hace… que» + present.", "Começou antes e continua: «hace… que» + presente."), h: m("Hace un mes…") },
          { p: "Mi abuelo manejaba; ahora no. (ya no)", k: ["Mi abuelo ya no maneja.", "Ya no maneja mi abuelo.", "Ya mi abuelo no maneja."], e: t("Antes sí y ahora no: «ya no».", "It was so before but not now: «ya no».", "Antes sim e agora não: «ya no»."), h: m("Mi abuelo…") },
          { p: "Son las doce y la tienda sigue abierta. (todavía)", k: ["La tienda todavía está abierta.", "Todavía está abierta la tienda.", "La tienda está abierta todavía.", "Todavía la tienda está abierta.", "Son las doce y la tienda todavía está abierta."], e: t("Antes sí y ahora también: «todavía».", "It was so before and it still is: «todavía».", "Antes sim e agora também: «todavía»."), h: m("La tienda…") },
          { p: "Estudio español desde enero. Es junio. (hace… que)", k: ["Hace cinco meses que estudio español."], e: t("Empezó antes y sigue: «hace… que» + presente.", "It started before and goes on: «hace… que» + present.", "Começou antes e continua: «hace… que» + presente."), h: t("Cuenta los meses: de enero a junio.", "Count the months: January to June.", "Conte os meses: de janeiro a junho.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe a un amigo de un lugar de tu infancia: qué había, qué hay todavía y qué ya no está. Pero tu amigo dice: «Yo creo que todo está igual». Convéncelo con un ejemplo. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Write to a friend about a place from your childhood: what was there, what is still there and what is gone. But your friend says: «I think everything is the same». Convince them with an example. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Escreva a um amigo sobre um lugar da sua infância: o que havia, o que ainda há e o que não está mais. Mas o seu amigo diz: «Acho que está tudo igual». Convença-o com um exemplo. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["¿Te acuerdas de…? Hace… que no voy.", "Todavía está…, pero ya no…", "No está igual: …"],
      lista: [
        t("«Hace… que» o «hace…».", "«Hace… que» or «hace…».", "«Hace… que» ou «hace…»."),
        t("Algo que todavía está.", "Something that is still there.", "Algo que ainda está lá."),
        t("Algo que ya no está.", "Something that is no longer there.", "Algo que não está mais lá.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
