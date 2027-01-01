/* Práctica autónoma · A2 · Me quedó muy corto (adultos · me queda, me quedó, muy y demasiado) · contexto nuevo: una modista y un pantalón apretado · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a2-me-quedo-muy-corto"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ropa-y-tiempo",
    objetivo: t("Al terminar, podrás decir cómo te queda algo y pedir un arreglo con amabilidad.", "By the end, you'll be able to say how something fits you and ask politely for an alteration.", "Ao terminar, você conseguirá dizer como algo fica em você e pedir um ajuste com gentileza."),
    repaso: [
      t("Este pantalón me queda apretado.", "These trousers are tight on me.", "Esta calça fica apertada em mim."),
      t("La falda me quedó muy corta.", "The skirt turned out very short on me.", "A saia ficou muito curta em mim."),
      t("Las mangas me quedan largas.", "The sleeves are long on me.", "As mangas ficam compridas em mim."),
      t("Es demasiado ancho: se me cae.", "It is too loose: it falls down.", "É largo demais: cai."),
      t("¿Me lo puede arreglar?", "Can you alter it for me?", "A senhora pode ajustar para mim?")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca ocho palabras de la ropa y los arreglos.", "Find eight words about clothes and alterations.", "Encontre oito palavras de roupa e ajustes."),
        items: [
          { k: "modista", g: t("Hace y arregla ropa.", "She makes and alters clothes.", "Faz e ajusta roupa.") },
          { k: "tijeras", g: t("Con ellas cortas la tela.", "You cut fabric with them.", "Com elas você corta o tecido.") },
          { k: "manga", g: t("La parte de la camisa para el brazo.", "The part of a shirt for your arm.", "A parte da camisa para o braço.") },
          { k: "apretado", g: t("Es pequeño para ti: no puedes respirar.", "It is small for you: you can't breathe.", "É pequeno para você: não dá para respirar.") },
          { k: "ancho", g: t("Lo contrario de apretado.", "The opposite of tight.", "O contrário de apertado.") },
          { k: "falda", g: t("Va en la cintura y no es un pantalón.", "It goes on your waist and it isn't trousers.", "Vai na cintura e não é uma calça.") },
          { k: "espejo", g: t("Ahí te miras.", "You look at yourself in it.", "Ali você se olha.") },
          { k: "queja", g: t("Lo que dices cuando algo quedó mal.", "What you say when something went wrong.", "O que você diz quando algo ficou ruim.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Donde la modista. Completa con queda, quedan, quedó, muy o demasiado.", "At the dressmaker's. Complete with queda, quedan, quedó, muy or demasiado.", "Na costureira. Complete com queda, quedan, quedó, muy ou demasiado."),
        items: [
          { p: "Me pongo el pantalón ahora y me ___ apretado.", k: ["queda"], e: t("El resultado de ayer: «quedó». Hoy: «queda».", "Yesterday's result: «quedó». Now: «queda».", "O resultado de ontem: «quedó». Hoje: «queda»."), h: t("Es ahora, y es una cosa.", "It is now, and one thing.", "É agora, e é uma coisa.") },
          { p: "Los zapatos me ___ bien. ¡Los compro!", k: ["quedan"], e: t("Son varios: «quedan», «quedaron».", "More than one: «quedan», «quedaron».", "São vários: «quedan», «quedaron»."), h: t("Los zapatos: varios.", "«Los zapatos»: more than one.", "«Los zapatos»: vários.") },
          { p: "Ayer corté la falda y me ___ corta.", k: ["quedó", "quedo"], e: t("El resultado de ayer: «quedó». Hoy: «queda».", "Yesterday's result: «quedó». Now: «queda».", "O resultado de ontem: «quedó». Hoje: «queda»."), h: t("Fue ayer.", "It was yesterday.", "Foi ontem.") },
          { p: "El vestido es ___ caro: no tengo tanta plata.", k: ["demasiado", "muy"], e: t("Más de lo que quiero, hay un problema: «demasiado».", "More than I want, there is a problem: «demasiado».", "Mais do que eu quero, há um problema: «demasiado»."), h: t("Hay un problema.", "There is a problem.", "Há um problema.") },
          { p: "Te queda ___ bien. ¡Llévatelo!", k: ["muy"], e: t("Mucho, pero está bien: «muy».", "A lot, but it is fine: «muy».", "Bastante, mas está bem: «muy»."), h: t("No hay problema.", "There is no problem.", "Não há problema.") },
          { p: "Las mangas le ___ largas: no se le ven las manos.", k: ["quedan"], e: t("Son varios: «quedan», «quedaron».", "More than one: «quedan», «quedaron».", "São vários: «quedan», «quedaron»."), h: t("Las mangas: varias.", "«Las mangas»: more than one.", "«Las mangas»: várias.") },
          { p: "La silla es ___ pequeña: no me puedo sentar.", k: ["demasiado", "muy"], e: t("Más de lo que quiero, hay un problema: «demasiado».", "More than I want, there is a problem: «demasiado».", "Mais do que eu quero, há um problema: «demasiado»."), h: t("Hay un problema.", "There is a problem.", "Há um problema.") },
          { p: "Doña Inés trabaja ___ rápido y sin errores.", k: ["muy"], e: t("Mucho, pero está bien: «muy».", "A lot, but it is fine: «muy».", "Bastante, mas está bem: «muy»."), h: t("No hay problema.", "There is no problem.", "Não há problema.") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("El pantalón de Rubén: elige, arma y completa.", "Rubén's trousers: choose, build and complete.", "A calça do Rubén: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Modista", "¿Cómo le queda el pantalón?"], ["Rubén", "Me queda ___: no puedo cerrarlo."]], o: [m("muy bien"), m("demasiado apretado"), m("un poco ancho y largo")], k: 1, e: t("Más de lo que quiero, hay un problema: «demasiado».", "More than I want, there is a problem: «demasiado».", "Mais do que eu quero, há um problema: «demasiado».") },
          { tipo: "elige", p: "La modista lo arregla. Al otro día, el pantalón le ___ ancho.", o: [m("queda que"), m("quedó"), m("quedaron")], k: 1, e: t("El resultado de ayer: «quedó». Hoy: «queda».", "Yesterday's result: «quedó». Now: «queda».", "O resultado de ontem: «quedó». Hoje: «queda».") },
          { tipo: "ordena", p: t("Rubén se mira en el espejo.", "Now it is too loose on me.", "Agora ficou largo demais em mim."), k: ["Ahora me queda demasiado ancho.", "Me queda demasiado ancho ahora."], x: ["muy", "quedan"], e: t("Más de lo que quiero, hay un problema: «demasiado».", "More than I want, there is a problem: «demasiado».", "Mais do que eu quero, há um problema: «demasiado».") },
          { tipo: "dialogo", l: [["Rubén", "Perdone, yo pedí ___ más ancho."], ["Modista", "Tiene razón, qué pena."]], o: [m("un poquito"), m("demasiado"), m("muy")], k: 0, e: t("Algo pequeño: «un poquito más».", "Just a little: «un poquito más».", "Só um pouco: «un poquito más».") },
          { tipo: "elige", p: "«Perdone, el pantalón no me quedó bien. ¿___?».", o: [m("Por qué trabaja tan mal"), m("Me lo puede arreglar")], k: 1, e: t("Con amabilidad se pide la solución.", "Politely, you ask for the solution.", "Com gentileza, pede-se a solução.") },
          { tipo: "completa", p: "La chaqueta también le quedó ___. (corto)", k: ["corta"], e: t("La palabra cambia con la cosa: el pantalón corto, la falda corta.", "The word matches the thing: el pantalón corto, la falda corta.", "A palavra muda com a coisa: el pantalón corto, la falda corta."), h: t("La chaqueta…", "«La chaqueta…»", "«La chaqueta…»") },
          { tipo: "ordena", p: t("La modista mide otra vez.", "This side was left longer.", "Este lado ficou mais comprido."), k: ["Este lado quedó más largo.", "Quedó más largo este lado."], x: ["larga", "muy"], e: t("La palabra cambia con la cosa: el pantalón corto, la falda corta.", "The word matches the thing: el pantalón corto, la falda corta.", "A palavra muda com a coisa: el pantalón corto, la falda corta.") },
          { tipo: "dialogo", l: [["Modista", "Listo. Mírese ahora."], ["Rubén", "¡Me queda ___ bien! Gracias."]], o: [m("demasiado"), m("muy"), m("más")], k: 1, e: t("Mucho, pero está bien: «muy».", "A lot, but it is fine: «muy».", "Bastante, mas está bem: «muy».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase completa con «me queda» o «me quedó».", "Write the full sentence with «me queda» or «me quedó».", "Escreva a frase completa com «me queda» ou «me quedó»."),
        items: [
          { p: "hoy · la camisa · muy ancho", k: ["Hoy la camisa me queda muy ancha.", "La camisa me queda muy ancha hoy.", "La camisa me queda muy ancha.", "Hoy me queda muy ancha la camisa."], e: t("La palabra cambia con la cosa: el pantalón corto, la falda corta.", "The word matches the thing: el pantalón corto, la falda corta.", "A palavra muda com a coisa: el pantalón corto, la falda corta."), h: m("Hoy la camisa…") },
          { p: "ayer · el corte · demasiado corto", k: ["Ayer el corte me quedó demasiado corto.", "El corte me quedó demasiado corto ayer.", "El corte me quedó demasiado corto.", "Ayer me quedó demasiado corto el corte."], e: t("El resultado de ayer: «quedó». Hoy: «queda».", "Yesterday's result: «quedó». Now: «queda».", "O resultado de ontem: «quedó». Hoje: «queda»."), h: m("Ayer el corte…") },
          { p: "hoy · los zapatos · un poco grande", k: ["Hoy los zapatos me quedan un poco grandes.", "Los zapatos me quedan un poco grandes hoy.", "Los zapatos me quedan un poco grandes.", "Hoy me quedan un poco grandes los zapatos."], e: t("Son varios: «quedan», «quedaron».", "More than one: «quedan», «quedaron».", "São vários: «quedan», «quedaron»."), h: m("Hoy los zapatos…") },
          { p: "ayer · la falda · muy largo", k: ["Ayer la falda me quedó muy larga.", "La falda me quedó muy larga ayer.", "La falda me quedó muy larga.", "Ayer me quedó muy larga la falda."], e: t("La palabra cambia con la cosa: el pantalón corto, la falda corta.", "The word matches the thing: el pantalón corto, la falda corta.", "A palavra muda com a coisa: el pantalón corto, la falda corta."), h: m("Ayer la falda…") },
          { p: "hoy · el sombrero · muy bien", k: ["Hoy el sombrero me queda muy bien.", "El sombrero me queda muy bien hoy.", "El sombrero me queda muy bien.", "Hoy me queda muy bien el sombrero."], e: t("El resultado de ayer: «quedó». Hoy: «queda».", "Yesterday's result: «quedó». Now: «queda».", "O resultado de ontem: «quedó». Hoje: «queda»."), h: m("Hoy el sombrero…") },
          { p: "ayer · las mangas · demasiado corto", k: ["Ayer las mangas me quedaron demasiado cortas.", "Las mangas me quedaron demasiado cortas ayer.", "Las mangas me quedaron demasiado cortas.", "Ayer me quedaron demasiado cortas las mangas."], e: t("Son varios: «quedan», «quedaron».", "More than one: «quedan», «quedaron».", "São vários: «quedan», «quedaron»."), h: m("Ayer las mangas…") },
          { p: "hoy · la chaqueta · apretado", k: ["Hoy la chaqueta me queda apretada.", "La chaqueta me queda apretada hoy.", "La chaqueta me queda apretada.", "Hoy me queda apretada la chaqueta."], e: t("La palabra cambia con la cosa: el pantalón corto, la falda corta.", "The word matches the thing: el pantalón corto, la falda corta.", "A palavra muda com a coisa: el pantalón corto, la falda corta."), h: m("Hoy la chaqueta…") },
          { p: "ayer · el vestido · muy bonito", k: ["Ayer el vestido me quedó muy bonito.", "El vestido me quedó muy bonito ayer.", "El vestido me quedó muy bonito.", "Ayer me quedó muy bonito el vestido."], e: t("El resultado de ayer: «quedó». Hoy: «queda».", "Yesterday's result: «quedó». Now: «queda».", "O resultado de ontem: «quedó». Hoje: «queda»."), h: m("Ayer el vestido…") }
        ]
      }
    ],
    reto: {
      consigna: t("La modista te arregló un pantalón y quedó mal. Escríbele: qué pediste, cómo te quedó y qué solución quieres. Pero viajas el viernes y ella no tiene tiempo: propón algo. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "The dressmaker altered your trousers and they came out wrong. Write to her: what you asked for, how they fit now and what solution you want. But you travel on Friday and she has no time: suggest something. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "A costureira ajustou uma calça sua e ficou ruim. Escreva para ela: o que você pediu, como ficou e que solução você quer. Mas você viaja na sexta e ela não tem tempo: proponha algo. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Yo pedí…, pero me quedó…", "Es demasiado…", "Viajo el viernes. ¿Me puede…?"],
      lista: [
        t("Qué pediste y cómo quedó.", "What you asked for and how it came out.", "O que você pediu e como ficou."),
        t("«Muy» o «demasiado».", "«Muy» or «demasiado».", "«Muy» ou «demasiado»."),
        t("Una solución antes del viernes, con amabilidad.", "A solution before Friday, politely.", "Uma solução antes de sexta, com gentileza.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
