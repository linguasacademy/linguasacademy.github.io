/* Práctica autónoma · B2 · Fue de chiripa (adultos · G34 hipótesis sobre el pasado: si + hubiera + participio, habría + participio) · estilo libro (dic. 2026)
   Sopa diagonal de participios irregulares, mezcla de foto / sí o no / chat / armar, mezcla de escuchar / escribir, transforma (lo que pasó → otro pasado) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { fleming: U("1769454777452-75071eefbda8"), crispetas: U("1505686994434-e3cc5abf1330"), notas: U("1588856122867-363b0aa7f598"), colonias: U("1760861715390-d85bd4eb617e") };
  var A = {
    fleming: t("Un científico con bata en su escritorio, con placas de cultivo", "A scientist in a lab coat at his desk, with culture plates", "Um cientista de jaleco na mesa, com placas de cultura"),
    crispetas: t("Un recipiente lleno de crispetas", "A bowl full of popcorn", "Uma tigela cheia de pipoca"),
    notas: t("Un hombre frente a una pared con notas amarillas", "A man in front of a wall with yellow notes", "Um homem diante de uma parede com notas amarelas"),
    colonias: t("Colonias de bacterias de colores", "Colourful bacterial colonies", "Colônias de bactérias coloridas")
  };

  (window.PRACTICA = window.PRACTICA || {})["b2-fue-de-chiripa"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "hipotesis",
    objetivo: t("Al terminar, podrás imaginar un pasado distinto con «si + hubiera + participio» y «habría + participio», y contar una casualidad.", "By the end, you'll be able to imagine a different past with «si + hubiera + participle» and «habría + participle», and tell a story of chance.", "Ao terminar, você conseguirá imaginar um passado diferente com «si + hubiera + particípio» e «habría + particípio», e contar um acaso."),
    repaso: [
      t("Si lo hubiera sabido, habría venido.", "If I had known, I would have come.", "Se eu tivesse sabido, teria vindo."),
      t("Si no hubiera llovido, hoy no estaría aquí.", "If it hadn't rained, I wouldn't be here today.", "Se não tivesse chovido, hoje eu não estaria aqui."),
      t("Nunca «si habría…»: después de «si», hubiera.", "Never «si habría…»: after «si», use hubiera.", "Nunca «si habría…»: depois de «si», hubiera."),
      t("visto · hecho · dicho · puesto · vuelto · roto · escrito", "irregular participles: seen · done · said · put · returned · broken · written", "particípios irregulares: visto · feito · dito · posto · voltado · quebrado · escrito"),
      t("de chiripa · por pura casualidad · por poco · menos mal que", "by sheer luck · purely by chance · almost · luckily", "por sorte · por puro acaso · por pouco · ainda bem que")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        diagonal: true,
        consigna: t("Busca el participio de cada verbo.", "Find the past participle of each verb.", "Encontre o particípio de cada verbo."),
        items: [
          { k: "visto", g: m("ver → hubiera ___") },
          { k: "hecho", g: m("hacer → habría ___") },
          { k: "dicho", g: m("decir → hubiera ___") },
          { k: "puesto", g: m("poner → habría ___") },
          { k: "vuelto", g: m("volver → hubiera ___") },
          { k: "abierto", g: m("abrir → habría ___") },
          { k: "escrito", g: m("escribir → hubiera ___") },
          { k: "descubierto", g: m("descubrir → habría ___") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.fleming, alt: A.fleming, p: "Este científico trabaja con placas de cultivo.", k: 0, e: t("Sí: hay placas en su escritorio.", "Yes: there are plates on his desk.", "Sim: há placas na mesa dele.") },
          { tipo: "dialogo", l: [["Sara", "¿Por qué no fuiste a la fiesta?"], ["Tomás", "Nadie me avisó. Si me hubieran avisado, ___ ido."]], o: [m("habría"), m("había"), m("habré")], k: 0, e: t("Otro pasado: habría + participio.", "A different past: habría + participle.", "Outro passado: habría + particípio.") },
          { tipo: "foto", p: "Spencer las vio saltar cerca del aparato de radar.", f: [F.notas, F.crispetas, F.colonias], alt: [A.notas, A.crispetas, A.colonias], k: 1, e: t("Las crispetas.", "The popcorn.", "A pipoca.") },
          { tipo: "ordena", p: t("Di qué habría pasado si Fleming hubiera lavado las placas.", "Say what would have happened if Fleming had washed the plates.", "Diga o que teria acontecido se Fleming tivesse lavado as placas."), k: "No habría visto el moho.", x: ["había", "ver"], e: t("habría + visto (participio irregular).", "habría + visto (irregular participle).", "habría + visto (particípio irregular).") },
          { tipo: "vf", f: F.notas, alt: A.notas, p: "En la pared hay notas amarillas pegadas.", k: 0, e: t("Sí: está llena de notas.", "Yes: it's full of notes.", "Sim: está cheia de notas.") },
          { tipo: "dialogo", l: [["Laura", "¡Por poco pierdes el avión!"], ["Iván", "Sí. Si no ___ puesto la alarma, me habría quedado dormido."]], o: [m("hubiera"), m("habría"), m("había")], k: 0, e: t("Después de «si»: hubiera.", "After «si»: hubiera.", "Depois de «si»: hubiera.") },
          { tipo: "foto", p: "Aquí crecen bacterias de colores.", f: [F.colonias, F.fleming, F.crispetas], alt: [A.colonias, A.fleming, A.crispetas], k: 0, e: t("Las colonias de bacterias.", "The bacterial colonies.", "As colônias de bactérias.") },
          { tipo: "ordena", p: t("Cuenta cómo encontraste trabajo: fue por suerte.", "Say how you found a job: it was luck.", "Conte como achou trabalho: foi sorte."), k: ["Conseguí el trabajo de chiripa.", "De chiripa conseguí el trabajo."], x: ["chiripas", "por"], e: t("de chiripa = por pura suerte.", "de chiripa = by sheer luck.", "de chiripa = por pura sorte.") },
          { tipo: "vf", f: F.crispetas, alt: A.crispetas, p: "En la foto hay un huevo que explotó.", k: 1, e: t("No: hay crispetas.", "No: there's popcorn.", "Não: há pipoca.") },
          { tipo: "dialogo", l: [["Abuela", "Si no hubiera perdido el bus ese día…"], ["Nieta", "…no ___ conocido al abuelo en el paradero."]], o: [m("habrías"), m("habrás"), m("habías")], k: 0, e: t("Tú: habrías + participio.", "Tú: habrías + participle.", "Tú: habrías + particípio.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee la pista y arma la frase.", "Read the clue and build the sentence.", "Leia a dica e monte a frase."),
        items: [
          { tipo: "ordena", pista: "e", k: ["Si lo hubiera sabido, habría venido.", "Si lo hubiera sabido, habría venido", "Habría venido si lo hubiera sabido."], e: t("si + hubiera…, habría…", "si + hubiera…, habría…", "si + hubiera…, habría…") },
          { tipo: "ordena", pista: "e", k: ["Fleming no lavó las placas antes de irse.", "Antes de irse, Fleming no lavó las placas."], x: ["lavaba", "después"], e: t("Lo que pasó: pretérito.", "What happened: preterite.", "O que aconteceu: pretérito.") },
          { tipo: "dialogo", l: [["Locutor", "¿Y cómo descubrió el lugar?"], ["Invitada", "Por pura ___: se me varó el carro al frente."]], o: [m("casualidad"), m("acaso"), m("causalidad")], k: 0, e: t("por pura casualidad.", "por pura casualidad = purely by chance.", "por pura casualidad = por puro acaso.") },
          { tipo: "ordena", pista: "e", k: ["Por poco no lo veo.", "Por poco no lo veo"], e: t("por poco + presente = casi.", "por poco + present = almost.", "por poco + presente = quase.") },
          { tipo: "ordena", pista: "e", k: ["Si no hubiera llovido, habríamos salido.", "Habríamos salido si no hubiera llovido."], x: ["habría", "llovía"], p: t("Condición irreal del pasado. Quienes salen: nosotros.", "Unreal past condition. Who goes out: «nosotros».", "Condição irreal do passado. Quem sai: «nosotros»."), e: t("nosotros → habríamos.", "nosotros → habríamos.", "nosotros → habríamos.") },
          { tipo: "ordena", pista: "e", k: ["Menos mal que no me devolví.", "Menos mal que no me devolví"], e: t("menos mal que = por suerte.", "menos mal que = luckily.", "menos mal que = ainda bem que.") },
          { tipo: "dialogo", l: [["Jefe", "Si a nadie se le hubiera ocurrido ese pegante…"], ["Ingeniera", "…hoy no ___ esas notas amarillas."]], o: [m("tendríamos"), m("hubiéramos"), m("tuvimos")], k: 0, e: t("Efecto hoy: condicional simple.", "Effect today: simple conditional.", "Efeito hoje: condicional simples.") },
          { tipo: "ordena", pista: "e", k: ["Si no se me hubiera roto el celular, no habría hablado con él.", "No habría hablado con él si no se me hubiera roto el celular."], x: ["rompido", "habló"], p: t("Participio irregular de «romper». Condición irreal del pasado.", "Irregular participle of «romper». Unreal past condition.", "Particípio irregular de «romper». Condição irreal do passado."), e: t("romper → roto.", "romper → roto.", "romper → roto.") },
          { tipo: "ordena", pista: "e", k: ["Si me hubieras dicho la verdad, te habría ayudado.", "Si me hubieras dicho la verdad, te habría ayudado", "Te habría ayudado si me hubieras dicho la verdad."], e: t("decir → dicho.", "decir → dicho.", "decir → dicho.") },
          { tipo: "ordena", pista: "e", k: ["De haberlo sabido, te habría avisado.", "De haberlo sabido, te habría avisado", "Te habría avisado de haberlo sabido."], e: t("de haberlo sabido = si lo hubiera sabido.", "de haberlo sabido = if I had known.", "de haberlo sabido = se eu tivesse sabido.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Imagina el otro pasado con «si + hubiera».", "Imagine the other past with «si + hubiera».", "Imagine o outro passado com «si + hubiera»."),
        items: [
          { p: "No estudié. No pasé el examen.", k: ["Si hubiera estudiado, habría pasado el examen.", "Si hubiera estudiado, habría pasado el examen", "Si hubiera estudiado, hubiera pasado el examen."], e: t("estudiar → hubiera estudiado", "estudiar → hubiera estudiado", "estudiar → hubiera estudiado"), h: t("Si hubiera estud…", "Si hubiera estud…", "Si hubiera estud…") },
          { p: "Perdí las llaves. Llamé al cerrajero.", k: ["Si no hubiera perdido las llaves, no habría llamado al cerrajero.", "Si no hubiera perdido las llaves, no hubiera llamado al cerrajero."], e: t("perder → perdido", "perder → perdido", "perder → perdido"), h: t("Si no hubiera per…", "Si no hubiera per…", "Si no hubiera per…") },
          { p: "No vi el aviso. Seguí derecho.", k: ["Si hubiera visto el aviso, no habría seguido derecho.", "Si hubiera visto el aviso, no hubiera seguido derecho."], e: t("ver → visto; seguir → seguido", "ver → visto; seguir → seguido", "ver → visto; seguir → seguido"), h: t("Si hubiera vis…", "Si hubiera vis…", "Si hubiera vis…") },
          { p: "Fleming no botó la placa. Descubrió la penicilina.", k: ["Si Fleming hubiera botado la placa, no habría descubierto la penicilina.", "Si Fleming hubiera botado la placa, no habría descubierto la penicilina", "Si hubiera botado la placa, no habría descubierto la penicilina.", "Si Fleming hubiera botado la placa, no hubiera descubierto la penicilina."], e: t("descubrir → descubierto", "descubrir → descubierto", "descubrir → descubierto"), h: t("Si Fleming hubiera bot…", "Si Fleming hubiera bot…", "Si Fleming hubiera bot…") },
          { p: "No pusiste la alarma. Llegaste tarde.", k: ["Si hubieras puesto la alarma, no habrías llegado tarde.", "Si hubieras puesto la alarma, no habrías llegado tarde", "Si hubieras puesto la alarma, no hubieras llegado tarde."], e: t("poner → puesto; tú → hubieras / habrías", "poner → puesto; tú → hubieras / habrías", "poner → puesto; tú → hubieras / habrías"), h: t("Si hubieras pues…", "Si hubieras pues…", "Si hubieras pues…") },
          { p: "Rompí el vaso. Mi mamá se puso brava.", k: ["Si no hubiera roto el vaso, mi mamá no se habría puesto brava.", "Si no hubiera roto el vaso, mi mamá no se habría puesto brava", "Si no hubiera roto el vaso, mi mamá no se hubiera puesto brava."], e: t("romper → roto", "romper → roto", "romper → roto"), h: t("Si no hubiera ro…", "Si no hubiera ro…", "Si no hubiera ro…") },
          { p: "Perdí el bus. Conocí a mi esposa.", k: ["Si no hubiera perdido el bus, no habría conocido a mi esposa.", "Si no hubiera perdido el bus, no habría conocido a mi esposa", "Si no hubiera perdido el bus, no hubiera conocido a mi esposa."], e: t("no + hubiera perdido → no + habría conocido", "no + hubiera perdido → no + habría conocido", "no + hubiera perdido → no + habría conocido"), h: t("Si no hubiera perd…", "Si no hubiera perd…", "Si no hubiera perd…") },
          { p: "No me dijeron nada. No lo hice.", k: ["Si me hubieran dicho, lo habría hecho.", "Si me hubieran dicho, lo habría hecho", "Si me hubieran dicho algo, lo habría hecho.", "Si me lo hubieran dicho, lo habría hecho."], e: t("decir → dicho; hacer → hecho", "decir → dicho; hacer → hecho", "decir → dicho; hacer → hecho"), h: t("Si me hubieran di…", "Si me hubieran di…", "Si me hubieran di…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta algo que te pasó de chiripa y qué habría pasado si no hubiera ocurrido. Y un giro: imagina que al final todo salió mal. ¿Qué habrías hecho distinto? Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tell about something that happened to you by sheer luck and what would have happened if it hadn't. And a twist: imagine that in the end everything went wrong. What would you have done differently? To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte algo que aconteceu com você por acaso e o que teria acontecido se não tivesse ocorrido. E uma virada: imagine que no fim tudo deu errado. O que você teria feito diferente? Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Fue de chiripa: …", "Por poco…", "Menos mal que…", "Si no hubiera…, no habría…", "Hoy no estaría / no tendría…", "Si hubiera sabido…, habría…"],
      lista: [
        t("«Si + hubiera + participio».", "«Si + hubiera + past participle».", "«Si + hubiera + particípio»."),
        t("«habría + participio».", "«habría + past participle».", "«habría + particípio»."),
        t("Una expresión: de chiripa, por poco, menos mal que.", "An expression: de chiripa, por poco, menos mal que.", "Uma expressão: de chiripa, por poco, menos mal que."),
        t("El giro: qué habrías hecho distinto si todo hubiera salido mal.", "The twist: what you would have done differently if everything had gone wrong.", "A virada: o que você teria feito diferente se tudo tivesse dado errado.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
