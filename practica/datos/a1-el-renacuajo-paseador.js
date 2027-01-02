/* Práctica autónoma · A1 niños · El renacuajo paseador (presente con él / ella) · estilo libro (dic. 2026)
   Contexto nuevo: la fábula de la tortuga y el conejo (Esopo, dominio público; contada con palabras propias). Empareja, mezcla, crucigrama, mezcla, corrige y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id, x) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60" + (x || ""); };
  var F = { tortuga: U("1531413260055-c474aa3ee74d"), corre: U("1788877886754-ea3674b8cd0b", "&crop=focalpoint&fp-x=.38&fp-y=.6&fp-z=1.3"), descansa: U("1637448025640-f609b8d2d3f1") };
  var TT = t("una tortuga camina por el pasto", "a tortoise walks on the grass", "uma tartaruga anda na grama"), CC = t("un conejo corre", "a rabbit runs", "um coelho corre"), CD = t("un conejo descansa", "a rabbit rests", "um coelho descansa");
  var AR = t("-ar → -a: caminar → camina", "-ar → -a: caminar → camina", "-ar → -a: caminar → camina");
  var ER = t("-er / -ir → -e: correr → corre", "-er / -ir → -e: correr → corre", "-er / -ir → -e: correr → corre");

  (window.PRACTICA = window.PRACTICA || {})["a1-el-renacuajo-paseador"] = {
    estilo: "libro",
    tematica: "relatos",
    repasoTipo: "huecos",
    objetivo: t("Al terminar, podrás leer un cuento corto y contar qué hace cada animal: la tortuga camina, el conejo corre.", "By the end, you'll be able to read a short story and tell what each animal does: la tortuga camina, el conejo corre.", "Ao terminar, você conseguirá ler um conto curto e contar o que cada animal faz: la tortuga camina, el conejo corre."),
    repaso: [
      t("El conejo corre muy rápido.", "The rabbit runs very fast.", "O coelho corre muito rápido."),
      t("La tortuga camina despacio.", "The tortoise walks slowly.", "A tartaruga anda devagar."),
      t("El conejo duerme.", "The rabbit sleeps.", "O coelho dorme."),
      t("La tortuga llega primero.", "The tortoise arrives first.", "A tartaruga chega primeiro."),
      t("La tortuga gana.", "The tortoise wins.", "A tartaruga ganha.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une el verbo con «él» o «ella».", "Match the verb with «él» or «ella».", "Ligue o verbo com «él» ou «ella»."),
        pares: [
          ["caminar", m("ella camina")],
          ["correr", m("él corre")],
          ["dormir", m("él duerme")],
          ["llegar", m("ella llega")],
          ["ganar", m("ella gana")],
          ["comer", m("él come")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("La tortuga y el conejo hacen una carrera. Lee y responde.", "The tortoise and the rabbit have a race. Read and answer.", "A tartaruga e o coelho fazem uma corrida. Leia e responda."),
        items: [
          { tipo: "foto", p: "El conejo sale primero. Corre muy rápido.", f: [F.descansa, F.corre, F.tortuga], alt: [CD, CC, TT], k: 1, e: t("corre = va muy rápido", "corre = goes very fast", "corre = vai muito rápido") },
          { tipo: "vf", f: F.tortuga, alt: TT, p: "La tortuga camina despacio.", k: 0, e: t("Sí: no corre, camina.", "Yes: it doesn't run, it walks.", "Sim: ela não corre, ela anda.") },
          { tipo: "elige", p: "El conejo dice: «¡Yo gano!». Pero está cansado y ___.", o: [m("dormir"), m("duermo"), m("duerme")], k: 2, e: t("él → duerme", "él → duerme", "él → duerme") },
          { tipo: "foto", p: "El conejo no corre. Descansa.", f: [F.descansa, F.tortuga, F.corre], alt: [CD, TT, CC], k: 0, e: t("descansa = no hace nada", "descansa = rests", "descansa = não faz nada") },
          { tipo: "elige", p: "La tortuga no duerme. Ella ___ y no para.", o: [m("camino"), m("camina"), m("caminar")], k: 1, e: AR },
          { tipo: "dialogo", l: [["A", "¿Quién llega primero?"], ["B", "La tortuga. ¡Ella ___!"]], o: [m("gana"), m("gano"), m("ganar")], k: 0, e: AR },
          { tipo: "vf", f: F.corre, alt: CC, p: "Al final, el conejo gana.", k: 1, e: t("No: gana la tortuga.", "No: the tortoise wins.", "Não: a tartaruga ganha.") }
        ]
      },
      {
        tipo: "crucigrama",
        consigna: t("¿Qué hace? Escribe el verbo con él o ella.", "What does it do? Write the verb with él or ella.", "O que faz? Escreva o verbo com él ou ella."),
        items: [
          { k: "corre", c: t("correr: el conejo ___", "correr: el conejo ___", "correr: el conejo ___") },
          { k: "camina", c: t("caminar: la tortuga ___", "caminar: la tortuga ___", "caminar: la tortuga ___") },
          { k: "come", c: t("comer: el conejo ___ pasto", "comer: el conejo ___ pasto", "comer: el conejo ___ pasto") },
          { k: "llega", c: t("llegar: la tortuga ___ primero", "llegar: la tortuga ___ primero", "llegar: la tortuga ___ primero") },
          { k: "salta", c: t("saltar: el conejo ___ muy alto", "saltar: el conejo ___ muy alto", "saltar: el conejo ___ muy alto") },
          { k: "gana", c: t("ganar: la tortuga ___ la carrera", "ganar: la tortuga ___ la carrera", "ganar: la tortuga ___ la carrera") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Cuenta la carrera.", "Tell the story of the race.", "Conte a corrida."),
        items: [
          { tipo: "ordena", pista: "e", k: "El conejo corre muy rápido.", x: ["correr"], p: t("¿Cómo va el conejo?", "How does the rabbit go?", "Como vai o coelho?"), e: ER },
          { tipo: "completa", p: "La tortuga ___ despacio. (caminar)", k: ["camina"], e: AR },
          { tipo: "completa", p: "El conejo ___ pasto. (comer)", k: ["come"], e: ER },
          { tipo: "ordena", k: ["La tortuga llega primero.", "Primero llega la tortuga."], x: ["llego", "llegar"], p: t("El final de la carrera.", "The end of the race.", "O final da corrida."), e: AR },
          { tipo: "completa", p: "El conejo ___ los ojos. (abrir)", k: ["abre"], e: ER },
          { tipo: "ordena", pista: "e", k: "El conejo duerme en el pasto.", x: ["dormir"], p: t("El conejo está cansado.", "The rabbit is tired.", "O coelho está cansado."), e: t("dormir → duerme", "dormir → duerme", "dormir → duerme") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Corrige el cuento. Escribe bien la frase.", "Fix the story. Write the sentence correctly.", "Corrija o conto. Escreva certo a frase."),
        items: [
          { p: "La tortuga caminar.", k: ["La tortuga camina."], e: AR, h: t("La tortuga cam…", "La tortuga cam…", "La tortuga cam…") },
          { p: "El conejo corro.", k: ["El conejo corre."], e: ER },
          { p: "La tortuga gano la carrera.", k: ["La tortuga gana la carrera."], e: AR },
          { p: "El conejo salte.", k: ["El conejo salta."], e: t("saltar → salta", "saltar → salta", "saltar → salta") },
          { p: "El conejo coma pasto.", k: ["El conejo come pasto."], e: t("comer → come", "comer → come", "comer → come") },
          { p: "La tortuga llegar a la casa.", k: ["La tortuga llega a la casa."], e: AR }
        ]
      }
    ],
    reto: {
      consigna: t("La tortuga y el conejo hacen otra carrera. Escribe qué pasa. ¡Ups! Llega un perro: escribe qué hace. Después, cuéntalo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "The tortoise and the rabbit have another race. Write what happens. Oops! A dog arrives: write what it does. Then tell it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "A tartaruga e o coelho fazem outra corrida. Escreva o que acontece. Ops! Chega um cachorro: escreva o que ele faz. Depois, conte em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["La tortuga ___.", "El conejo ___.", "Llega un perro y ___."],
      lista: [
        t("Digo qué hace la tortuga.", "I say what the tortoise does.", "Digo o que a tartaruga faz."),
        t("Digo qué hace el conejo.", "I say what the rabbit does.", "Digo o que o coelho faz."),
        t("Digo qué hace el perro.", "I say what the dog does.", "Digo o que o cachorro faz.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
