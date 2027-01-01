/* Práctica autónoma · A1 · Casi nunca (adultos · siempre, a veces, nunca, nada, nadie y doble negación) · contexto nuevo: una semana con Canelo, el perro de la vecina · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["a1-casi-nunca"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "rutina",
    objetivo: t("Al terminar, podrás escribir qué pasa siempre, a veces y nunca, y usar bien nada y nadie.", "By the end, you'll be able to write what always, sometimes and never happens, and use nada and nadie correctly.", "Ao terminar, você conseguirá escrever o que acontece sempre, às vezes e nunca, e usar bem nada e nadie."),
    repaso: [
      t("siempre · casi siempre · a veces · casi nunca · nunca", "always · almost always · sometimes · hardly ever · never", "sempre · quase sempre · às vezes · quase nunca · nunca"),
      t("Nunca ladra. = No ladra nunca.", "It never barks.", "Nunca late."),
      t("No quiere nada.", "It doesn't want anything.", "Não quer nada."),
      t("No hay nadie. · Nadie viene.", "There is nobody. · Nobody comes.", "Não há ninguém. · Ninguém vem.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Canelo, el perro de la vecina. Une cada pregunta con su respuesta.", "Canelo, the neighbour's dog. Match each question with its answer.", "Canelo, o cachorro da vizinha. Ligue cada pergunta à sua resposta."),
        pares: [
          ["¿Qué come Canelo por la noche?", m("Nada. Solo come por la mañana.")],
          ["¿Quién vive con él?", m("Nadie más: solo mi vecina.")],
          ["¿Cuándo sale al parque?", m("Siempre a las seis de la mañana.")],
          ["¿Sube al sofá?", m("Casi nunca: prefiere el piso.")],
          ["¿Le gusta el agua?", m("No, no se baña nunca.")],
          ["¿Ladra mucho?", m("A veces, cuando ve un gato.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lunes a miércoles: elige, arma y completa.", "Monday to Wednesday: choose, build and complete.", "Segunda a quarta: escolha, monte e complete."),
        items: [
          { tipo: "elige", p: "Es tarde. Todos se fueron y en el parque no hay ___.", o: [m("nada"), m("nadie")], k: 1, e: t("Personas: «no… nadie».", "People: «no… nadie».", "Pessoas: «no… nadie».") },
          { tipo: "dialogo", l: [["Hermano", "¿Canelo come pan?"], ["Tú", "No, ___ come pan."]], o: [m("nunca"), m("siempre"), m("nadie")], k: 0, e: t("Antes del verbo, «nunca» va solo.", "Before the verb, «nunca» stands alone.", "Antes do verbo, «nunca» vai sozinho.") },
          { tipo: "ordena", p: t("Canelo es muy tranquilo.", "He never runs in the house.", "Ele nunca corre em casa."), k: ["Nunca corre en la casa.", "En la casa nunca corre."], x: ["nada", "corren"], e: t("Antes del verbo, «nunca» va solo.", "Before the verb, «nunca» stands alone.", "Antes do verbo, «nunca» vai sozinho.") },
          { tipo: "elige", p: "El plato está vacío: no hay ___.", o: [m("nadie"), m("nunca"), m("nada")], k: 2, e: t("Cosas: «no… nada».", "Things: «no… nada».", "Coisas: «no… nada».") },
          { tipo: "dialogo", l: [["Hermano", "¿Quién juega con él?"], ["Tú", "Los lunes, ___: todos trabajan."]], o: [m("nada"), m("nadie"), m("siempre")], k: 1, e: t("Antes del verbo, «nadie» va solo.", "Before the verb, «nadie» stands alone.", "Antes do verbo, «nadie» vai sozinho.") },
          { tipo: "completa", p: "Canelo duerme conmigo todas las noches: ___ duerme en mi cuarto.", k: ["siempre"], e: t("Todas las noches = siempre.", "Every night = siempre.", "Todas as noites = siempre."), h: t("Es el 100 %.", "It is 100%.", "É 100%.") },
          { tipo: "ordena", p: t("Hoy está enfermo.", "He does not want anything.", "Ele não quer nada."), k: ["No quiere nada."], x: ["muy", "la"], e: t("Cosas: «no… nada».", "Things: «no… nada».", "Coisas: «no… nada».") },
          { tipo: "elige", p: "De diez paseos, dos son por la noche: salimos de noche ___.", o: [m("casi siempre"), m("siempre"), m("a veces")], k: 2, e: t("Unos días sí y otros no: «a veces».", "Some days yes, some no: «a veces».", "Alguns dias sim, outros não: «a veces».") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("El diario de la semana. Completa.", "The diary of the week. Complete.", "O diário da semana. Complete."),
        items: [
          { p: "En la casa no hay ___: la vecina está de viaje.", k: ["nadie"], e: t("Personas: «no… nadie».", "People: «no… nadie».", "Pessoas: «no… nadie»."), h: t("¿Personas o cosas?", "People or things?", "Pessoas ou coisas?") },
          { p: "Canelo está enfermo y hoy no come ___.", k: ["nada"], e: t("Cosas: «no… nada».", "Things: «no… nada».", "Coisas: «no… nada»."), h: t("¿Personas o cosas?", "People or things?", "Pessoas ou coisas?") },
          { p: "Canelo ___ sube a la mesa: sabe que está mal.", k: ["nunca", "no", "casi nunca"], e: t("Antes del verbo, «nunca» va solo.", "Before the verb, «nunca» stands alone.", "Antes do verbo, «nunca» vai sozinho."), h: t("Cero veces.", "Zero times.", "Zero vezes.") },
          { p: "___ hay comida en la bolsa: tengo que comprar.", k: ["No", "Ya no", "Nunca"], e: t("«Nada» y «nadie» no están: solo «no».", "No «nada» or «nadie» here: just «no».", "Não há «nada» nem «nadie»: só «no»."), h: t("Una palabra de dos letras.", "A two-letter word.", "Uma palavra de duas letras.") },
          { p: "Salimos todos los días: ___ salimos a las seis.", k: ["siempre", "casi siempre"], e: t("Todos los días = siempre.", "Every day = siempre.", "Todos os dias = siempre."), h: t("Es el 100 %.", "It is 100%.", "É 100%.") },
          { p: "Hoy llueve y ___ quiere salir: ni él ni yo.", k: ["nadie", "ninguno"], e: t("Antes del verbo, «nadie» va solo.", "Before the verb, «nadie» stands alone.", "Antes do verbo, «nadie» vai sozinho."), h: t("Cero personas.", "Zero people.", "Zero pessoas.") },
          { p: "Canelo juega mucho, ___ no corre con otros perros.", k: ["pero", "aunque"], e: t("Una idea contraria: «pero».", "An opposite idea: «pero».", "Uma ideia contrária: «pero»."), h: t("Sirve para unir dos ideas contrarias.", "It joins two opposite ideas.", "Une duas ideias contrárias.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Di lo mismo con la palabra entre paréntesis.", "Say the same with the word in brackets.", "Diga o mesmo com a palavra entre parênteses."),
        items: [
          { p: "Nunca duerme en el sofá. (no… nunca)", k: ["No duerme nunca en el sofá.", "No duerme en el sofá nunca."], e: t("Después del verbo: «no… nunca».", "After the verb: «no… nunca».", "Depois do verbo: «no… nunca»."), h: m("No duerme…") },
          { p: "No viene nadie. (nadie, al principio)", k: ["Nadie viene."], e: t("Antes del verbo, «nadie» va solo.", "Before the verb, «nadie» stands alone.", "Antes do verbo, «nadie» vai sozinho."), h: m("Nadie…") },
          { p: "No ladra nunca. (nunca, al principio)", k: ["Nunca ladra."], e: t("Antes del verbo, «nunca» va solo.", "Before the verb, «nunca» stands alone.", "Antes do verbo, «nunca» vai sozinho."), h: m("Nunca…") },
          { p: "La bolsa está vacía. (no hay)", k: ["No hay nada en la bolsa.", "En la bolsa no hay nada."], e: t("Cosas: «no… nada».", "Things: «no… nada».", "Coisas: «no… nada»."), h: m("No hay…") },
          { p: "Come carne todos los días. (siempre)", k: ["Siempre come carne.", "Come siempre carne.", "Come carne siempre."], e: t("Todos los días = siempre.", "Every day = siempre.", "Todos os dias = siempre."), h: m("Siempre…") },
          { p: "Nadie sale con lluvia. (no… nadie)", k: ["No sale nadie con lluvia.", "Con lluvia no sale nadie."], e: t("Personas: «no… nadie».", "People: «no… nadie».", "Pessoas: «no… nadie»."), h: m("No sale…") },
          { p: "Sale de noche dos veces al año. (casi nunca)", k: ["Casi nunca sale de noche.", "No sale casi nunca de noche.", "De noche casi nunca sale.", "No sale de noche casi nunca."], e: t("Muy pocas veces = casi nunca.", "Very few times = casi nunca.", "Pouquíssimas vezes = casi nunca."), h: m("Casi nunca…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo cuida tu casa o tu mascota esta semana. Escríbele qué pasa siempre, qué pasa a veces y qué no pasa nunca. El sábado no hay nadie en tu edificio: dile qué hacer. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend is looking after your home or pet this week. Write what always happens, what sometimes happens and what never happens. On Saturday there is nobody in your building: say what to do. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo cuida da sua casa ou do seu bicho esta semana. Escreva o que acontece sempre, o que acontece às vezes e o que nunca acontece. No sábado não há ninguém no seu prédio: diga o que fazer. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Siempre…, pero a veces…", "No… nunca", "El sábado no hay nadie: tienes que…"],
      lista: [
        t("«Siempre» y «a veces».", "«Siempre» and «a veces».", "«Siempre» e «a veces»."),
        t("Una frase con «no… nunca» o «no… nada».", "A sentence with «no… nunca» or «no… nada».", "Uma frase com «no… nunca» ou «no… nada»."),
        t("Qué hacer el sábado.", "What to do on Saturday.", "O que fazer no sábado.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
