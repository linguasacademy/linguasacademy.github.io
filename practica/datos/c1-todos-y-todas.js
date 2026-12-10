/* Práctica autónoma · C1 · Todos y todas (adultos, apoyo en inglés)
   Lenguaje inclusivo y registro en una convocatoria: desdoblamiento, sustantivos colectivos,
   quien / quienes / las personas que, impersonalidad (se, hay que) y atenuación
   (agradeceríamos que + imperfecto de subjuntivo, convendría, ¿podrían…?). */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["c1-todos-y-todas"] = {
    tematica: "opiniones",
    objetivo: t("Escribir avisos y correos inclusivos y con el tono adecuado", "Write inclusive notices and emails with the right tone", "Escrever avisos e e-mails inclusivos e com o tom adequado"),
    repaso: [
      t("la comunidad · el vecindario · la ciudadanía", "the community · the neighbourhood · the citizens", "a comunidade · a vizinhança · a cidadania"),
      t("el personal · el profesorado · el alumnado", "the staff · the teaching staff · the students", "o pessoal · o corpo docente · o corpo discente"),
      t("la presidencia · la dirección · la junta", "the chair (office) · the management · the board", "a presidência · a direção · a junta"),
      t("quienes viven en arriendo · las personas mayores", "those who rent · older people", "quem mora de aluguel · as pessoas idosas"),
      t("Les agradeceríamos que avisaran.", "We would be grateful if you let us know.", "Agradeceríamos se vocês avisassem.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con su forma colectiva.", "Match each word with its collective form.", "Ligue cada palavra à sua forma coletiva."),
        pares: [
          ["los profesores", "el profesorado"],
          ["los vecinos", "el vecindario"],
          ["los ciudadanos", "la ciudadanía"],
          ["los empleados", "el personal"],
          ["los niños", "la niñez"],
          ["el presidente", "la presidencia"]
        ]
      },
      {
        tipo: "elige",
        consigna: t("¿Cuál publicarías en un aviso oficial?", "Which one would you publish in an official notice?", "Qual você publicaria num aviso oficial?"),
        items: [
          { p: "Los profesores se reunirán el lunes. → ___", g: g("The teachers will meet on Monday.", "Os professores se reunirão na segunda."), o: ["El profesorado se reunirá el lunes.", "Les profesores se reunirán el lunes."], k: 0,
            e: t("Colectivo + verbo en singular; «les» no es normativo.", "Collective + singular verb; «les» is not normative.", "Coletivo + verbo no singular; «les» não é normativo."), h: t("Busca la forma normativa.", "Look for the normative form.", "Procure a forma normativa.") },
          { p: "Todos deben traer su documento. → ___", g: g("Everyone must bring their ID.", "Todos devem trazer seu documento."), o: ["Tod@s deben traer su documento.", "Cada persona debe traer su documento."], k: 1,
            e: t("«Cada persona» + singular; la @ no se lee en voz alta.", "«Cada persona» + singular; @ can’t be read aloud.", "«Cada persona» + singular; o @ não se lê em voz alta."), h: t("¿Se puede leer en voz alta?", "Can it be read aloud?", "Dá para ler em voz alta?") },
          { p: "El que no venga pagará multa. → ___", g: g("Whoever doesn’t come will pay a fine.", "Quem não vier pagará multa."), o: ["Quien no pueda venir puede enviar una nota.", "El o la que no venga pagará multa."], k: 0,
            e: t("«Quien» incluye a todos y el tono es amable.", "«Quien» includes everyone and the tone is kind.", "«Quien» inclui todos e o tom é gentil."), h: t("Piensa en el tono.", "Think about the tone.", "Pense no tom.") },
          { p: "Bienvenidos a la asamblea. → ___", g: g("Welcome to the assembly.", "Bem-vindos à assembleia."), o: ["Bienvenides a la asamblea.", "Bienvenidas y bienvenidos a la asamblea."], k: 1,
            e: t("En el saludo funciona la forma doble.", "The double form works in a greeting.", "Na saudação funciona a forma dupla."), h: t("La terminación -e no es normativa.", "The -e ending is not normative.", "A terminação -e não é normativa.") },
          { p: "Deben avisar antes del viernes. → ___", g: g("You must let us know before Friday.", "Vocês devem avisar antes de sexta."), o: ["Les agradeceríamos que avisaran antes del viernes.", "Les agradeceríamos que avisan antes del viernes."], k: 0,
            e: t("Condicional → imperfecto de subjuntivo: avisaran.", "Conditional → imperfect subjunctive: avisaran.", "Condicional → imperfeito do subjuntivo: avisaran."), h: t("agradeceríamos que + …-ran", "agradeceríamos que + …-ran", "agradeceríamos que + …-ran") },
          { p: "Los vecinos deben barrer su andén. → ___", g: g("Neighbours must sweep their pavement.", "Os vizinhos devem varrer a calçada."), o: ["Hay que barrer el andén.", "Se debe que barran el andén."], k: 0,
            e: t("Hay que + infinitivo: sin sujeto.", "Hay que + infinitive: no subject.", "Hay que + infinitivo: sem sujeito."), h: t("«Se debe que» no existe.", "«Se debe que» doesn’t exist.", "«Se debe que» não existe.") },
          { p: "Los usuarios pueden pedir cita. → ___", g: g("Users can ask for an appointment.", "Os usuários podem marcar consulta."), o: ["Lxs usuarixs pueden pedir cita.", "Quienes lo necesiten pueden pedir cita."], k: 1,
            e: t("Quienes + subjuntivo para personas que no conocemos.", "Quienes + subjunctive for people we don’t know.", "Quienes + subjuntivo para pessoas que não conhecemos."), h: t("La x no se pronuncia.", "The x can’t be pronounced.", "O x não se pronuncia.") },
          { p: "Traigan sillas. → ___", g: g("Bring chairs.", "Tragam cadeiras."), o: ["Sería bueno que cada familia trajera una silla.", "Sería bueno que cada familia trae una silla."], k: 0,
            e: t("Sería bueno que + imperfecto de subjuntivo: trajera.", "Sería bueno que + imperfect subjunctive: trajera.", "Sería bueno que + imperfeito do subjuntivo: trajera."), h: t("traer → trajeron → trajera", "traer → trajeron → trajera", "traer → trajeron → trajera") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la forma que falta.", "Write the missing form.", "Escreva a forma que falta."),
        items: [
          { p: "Les agradeceríamos que ___ (confirmar) su asistencia.", g: g("We would be grateful if you confirmed your attendance.", "Agradeceríamos se confirmassem presença."), k: ["confirmaran", "confirmasen"],
            e: t("confirmaron → confirmaran.", "confirmaron → confirmaran.", "confirmaron → confirmaran."), h: t("Termina en -aran.", "It ends in -aran.", "Termina em -aran.") },
          { p: "Quien ___ (querer) intervenir debe pedir la palabra.", g: g("Whoever wants to speak must ask for the floor.", "Quem quiser falar deve pedir a palavra."), k: ["quiera"],
            e: t("Quien + subjuntivo cuando no sabemos quién.", "Quien + subjunctive when we don’t know who.", "Quien + subjuntivo quando não sabemos quem."), h: t("querer → quiera", "querer → quiera", "querer → quiera") },
          { p: "El personal ___ (recibir) el pago el viernes.", g: g("The staff will receive their pay on Friday.", "O pessoal receberá o pagamento na sexta."), k: ["recibirá"],
            e: t("Colectivo + singular: recibirá.", "Collective + singular: recibirá.", "Coletivo + singular: recibirá."), h: t("Futuro, singular, con tilde.", "Future, singular, with an accent.", "Futuro, singular, com acento.") },
          { p: "___ firmará la lista de asistencia al final.", g: g("The attendance list will be signed at the end.", "A lista de presença será assinada no final."), k: ["Se"],
            e: t("Se impersonal: la acción sin sujeto.", "Impersonal se: the action without a subject.", "Se impessoal: a ação sem sujeito."), h: t("Una palabra de dos letras.", "A two-letter word.", "Uma palavra de duas letras.") },
          { p: "Quienes ___ (vivir) en arriendo también pueden votar.", g: g("Those who rent can vote too.", "Quem mora de aluguel também pode votar."), k: ["viven"],
            e: t("Aquí son personas conocidas: indicativo, viven.", "Here they are known people: indicative, viven.", "Aqui são pessoas conhecidas: indicativo, viven."), h: t("Es un hecho.", "It’s a fact.", "É um fato.") },
          { p: "Convendría ___ (revisar) la propuesta antes de votarla.", g: g("It would be wise to review the proposal before voting on it.", "Conviria revisar a proposta antes de votar."), k: ["revisar"],
            e: t("Convendría + infinitivo cuando no hay sujeto.", "Convendría + infinitive when there is no subject.", "Convendría + infinitivo quando não há sujeito."), h: t("No cambia.", "It doesn’t change.", "Não muda.") },
          { p: "Es importante que ___ (asistir) toda la comunidad.", g: g("It is important that the whole community attends.", "É importante que toda a comunidade compareça."), k: ["asista"],
            e: t("Es importante que + subjuntivo; comunidad = singular.", "Es importante que + subjunctive; comunidad = singular.", "Es importante que + subjuntivo; comunidad = singular."), h: t("Singular: asist…", "Singular: asist…", "Singular: asist…") },
          { p: "¿___ (poder, ustedes) evitar el ruido después de las diez?", g: g("Could you avoid noise after ten?", "Vocês poderiam evitar barulho depois das dez?"), k: ["Podrían"],
            e: t("Condicional de cortesía: podrían.", "Polite conditional: podrían.", "Condicional de cortesia: podrían."), h: t("Termina en -rían.", "It ends in -rían.", "Termina em -rían.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Reescribe la frase con la estrategia que se pide.", "Rewrite the sentence with the strategy given.", "Reescreva a frase com a estratégia pedida."),
        items: [
          { p: "Los empleados deben llenar el formulario. → (colectivo)", k: ["El personal debe llenar el formulario."], e: t("el personal + debe.", "el personal + debe.", "el personal + debe."), h: t("El personal…", "El personal…", "El personal…") },
          { p: "Los usuarios no pueden fumar aquí. → (sin sujeto)", k: ["No se puede fumar aquí.", "Está prohibido fumar aquí.", "No se permite fumar aquí."], e: t("No se puede + infinitivo.", "No se puede + infinitive.", "No se puede + infinitivo."), h: t("No se…", "No se…", "No se…") },
          { p: "El que llegue tarde no podrá votar. → (quien)", k: ["Quien llegue tarde no podrá votar."], e: t("Quien + subjuntivo.", "Quien + subjunctive.", "Quien + subjuntivo."), h: t("Quien…", "Quien…", "Quien…") },
          { p: "Paguen la cuota antes del 5. → (muy suave)", k: ["Les agradeceríamos que pagaran la cuota antes del 5.", "Les agradeceríamos que pagasen la cuota antes del 5."], e: t("agradeceríamos que + pagaran.", "agradeceríamos que + pagaran.", "agradeceríamos que + pagaran."), h: t("Les agradeceríamos que…", "Les agradeceríamos que…", "Les agradeceríamos que…") },
          { p: "Bienvenidos al taller. → (las dos formas)", k: ["Bienvenidas y bienvenidos al taller.", "Bienvenidos y bienvenidas al taller."], e: t("Forma doble en el saludo.", "Double form in the greeting.", "Forma dupla na saudação."), h: t("Bienvenidas y…", "Bienvenidas y…", "Bienvenidas y…") },
          { p: "Los asistentes votarán la propuesta. → (se impersonal)", k: ["Se votará la propuesta.", "La propuesta se votará."], e: t("Se votará: sin decir quién.", "Se votará: without saying who.", "Se votará: sem dizer quem."), h: t("Se votará…", "Se votará…", "Se votará…") },
          { p: "Los ancianos pueden pedir ayuda. → (personas)", k: ["Las personas mayores pueden pedir ayuda."], e: t("«Personas mayores» es más respetuoso.", "«Personas mayores» is more respectful.", "«Personas mayores» é mais respeitoso."), h: t("Las personas…", "Las personas…", "Las personas…") },
          { p: "Hagan silencio. → (muy suave)", k: ["Les agradeceríamos que hicieran silencio.", "Les agradeceríamos que hiciesen silencio."], e: t("hacer → hicieron → hicieran.", "hacer → hicieron → hicieran.", "hacer → hicieron → hicieran."), h: t("…que hicieran…", "…que hicieran…", "…que hicieran…") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase de la convocatoria.", "Put the sentence from the notice in order.", "Coloque a frase da convocatória em ordem."),
        items: [
          { k: "Queridos vecinos y vecinas, los esperamos el sábado.", g: g("Dear neighbours, we look forward to seeing you on Saturday.", "Queridos vizinhos e vizinhas, esperamos vocês no sábado."), e: t("Saludo con forma doble.", "Greeting with the double form.", "Saudação com forma dupla."), h: t("Empieza con Queridos.", "Start with Queridos.", "Comece com Queridos.") },
          { k: "Es importante que asista toda la comunidad.", g: g("It is important that the whole community attends.", "É importante que toda a comunidade compareça."), e: t("Es importante que + subjuntivo.", "Es importante que + subjunctive.", "Es importante que + subjuntivo."), h: t("Empieza con Es.", "Start with Es.", "Comece com Es.") },
          { k: "Quien no pueda venir puede enviar una nota.", g: g("Whoever can’t come can send a note.", "Quem não puder vir pode mandar um bilhete."), e: t("Quien + subjuntivo.", "Quien + subjunctive.", "Quien + subjuntivo."), h: t("Empieza con Quien.", "Start with Quien.", "Comece com Quien.") },
          { k: "Les agradeceríamos que confirmaran su asistencia.", g: g("We would be grateful if you confirmed your attendance.", "Agradeceríamos se confirmassem presença."), e: t("Condicional + imperfecto de subjuntivo.", "Conditional + imperfect subjunctive.", "Condicional + imperfeito do subjuntivo."), h: t("Empieza con Les.", "Start with Les.", "Comece com Les.") },
          { k: "Se votará el presupuesto al final de la reunión.", g: g("The budget will be voted on at the end of the meeting.", "O orçamento será votado no final da reunião."), e: t("Se impersonal.", "Impersonal se.", "Se impessoal."), h: t("Empieza con Se.", "Start with Se.", "Comece com Se.") },
          { k: "Sería bueno que cada familia trajera una silla.", g: g("It would be good if each family brought a chair.", "Seria bom que cada família trouxesse uma cadeira."), e: t("Sería bueno que + imperfecto de subjuntivo.", "Sería bueno que + imperfect subjunctive.", "Sería bueno que + imperfeito do subjuntivo."), h: t("Empieza con Sería.", "Start with Sería.", "Comece com Sería.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe la convocatoria de una reunión (del edificio, del trabajo o de un grupo) que incluya a todo el mundo.", "Write the notice for a meeting (your building, work or a group) that includes everyone.", "Escreva a convocatória de uma reunião (do prédio, do trabalho ou de um grupo) que inclua todo mundo."),
      ruta: ["Queridas vecinas y vecinos:", "Les recordamos que…", "Es importante que asista toda la comunidad…", "Quienes no puedan venir…", "Les agradeceríamos que…"],
      lista: [
        t("Tiene un saludo que incluye a todo el mundo.", "It has a greeting that includes everyone.", "Tem uma saudação que inclui todo mundo."),
        t("Usa dos palabras colectivas.", "It uses two collective words.", "Usa duas palavras coletivas."),
        t("Tiene una frase con quien o quienes.", "It has a sentence with quien or quienes.", "Tem uma frase com quien ou quienes."),
        t("Pide algo con un tono muy suave.", "It asks for something in a very soft tone.", "Pede algo com um tom muito suave.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
