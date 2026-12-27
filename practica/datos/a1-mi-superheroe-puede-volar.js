/* Práctica autónoma · A1 niños · Mi superhéroe puede volar (poder + infinitivo) · estilo libro (dic. 2026)
   Contexto nuevo: un robot que ayuda en la casa. Sopa, mezcla, clasifica, mezcla, corrige y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id, x) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60" + (x || ""); };
  var F = { robot: U("1546776230-bb86256870ce", "&crop=focalpoint&fp-x=.55&fp-y=.45"), dos: U("1768323102367-3b324501f01d", "&crop=focalpoint&fp-x=.75&fp-y=.5") };
  var R1 = t("Un robot de juguete azul con dos brazos", "A blue toy robot with two arms", "Um robô de brinquedo azul com dois braços"), R2 = t("Un robot naranja levanta la mano", "An orange robot raises its hand", "Um robô laranja levanta a mão");
  var IN = t("Después de «puede», el verbo termina en -r.", "After «puede», the verb ends in -r.", "Depois de «puede», o verbo termina em -r.");
  var YO = t("yo puedo · tú puedes · él puede", "yo puedo · tú puedes · él puede", "yo puedo · tú puedes · él puede");

  (window.PRACTICA = window.PRACTICA || {})["a1-mi-superheroe-puede-volar"] = {
    estilo: "libro",
    tematica: "ocio",
    repasoTipo: "tarjetas",
    objetivo: t("Al terminar, podrás presentar un robot y decir qué puede hacer: puede cocinar, no puede correr.", "By the end, you'll be able to present a robot and say what it can do: puede cocinar, no puede correr.", "Ao terminar, você conseguirá apresentar um robô e dizer o que ele consegue fazer: puede cocinar, no puede correr."),
    repaso: [
      t("Mi robot puede cocinar.", "My robot can cook.", "Meu robô consegue cozinhar."),
      t("Puede limpiar la casa.", "It can clean the house.", "Consegue limpar a casa."),
      t("No puede correr.", "It can't run.", "Não consegue correr."),
      t("Yo puedo dibujar.", "I can draw.", "Eu consigo desenhar."),
      t("¿Tú puedes cantar?", "Can you sing?", "Você consegue cantar?")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca seis cosas que puede hacer un robot.", "Find six things a robot can do.", "Procure seis coisas que um robô consegue fazer."),
        items: [
          { k: "limpiar", g: t("dejar la casa sin polvo", "to clean", "limpar") },
          { k: "cantar", g: t("la, la, la", "to sing", "cantar") },
          { k: "hablar", g: t("decir palabras", "to speak", "falar") },
          { k: "ver", g: t("con los ojos", "to see", "ver") },
          { k: "correr", g: t("ir muy rápido", "to run", "correr") },
          { k: "bailar", g: t("mover el cuerpo con música", "to dance", "dançar") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("En la tienda de robots. Mira y responde.", "At the robot shop. Look and answer.", "Na loja de robôs. Olhe e responda."),
        items: [
          { tipo: "vf", f: F.robot, alt: R1, p: "Este robot tiene dos brazos. Puede levantar cosas.", k: 0, e: t("Sí: con los brazos.", "Yes: with its arms.", "Sim: com os braços.") },
          { tipo: "elige", p: "El robot puede ___ la casa.", o: [m("limpia"), m("limpiar"), m("limpio")], k: 1, e: IN },
          { tipo: "dialogo", l: [["A", "¿El robot ___ cocinar?"], ["B", "Sí, hace arroz."]], o: [m("puedo"), m("puedes"), m("puede")], k: 2, e: YO },
          { tipo: "vf", f: F.dos, alt: R2, p: "Este robot no puede levantar la mano.", k: 1, e: t("Sí puede: mira la mano.", "Yes, it can: look at its hand.", "Consegue, sim: olhe a mão.") },
          { tipo: "dialogo", l: [["A", "¿Tú puedes dibujar?"], ["B", "Sí, ___."]], o: [m("puedo"), m("puedes"), m("puede")], k: 0, e: YO },
          { tipo: "elige", p: "Yo no ___ hablar con la boca llena.", o: [m("puede"), m("puedo"), m("poder")], k: 1, e: YO },
          { tipo: "elige", p: "No tiene pies. No puede ___.", o: [m("correr"), m("corre"), m("corro")], k: 0, e: IN }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("¿Puedo, puedes o puede?", "Puedo, puedes or puede?", "Puedo, puedes ou puede?"),
        grupos: [m("puedo"), m("puedes"), m("puede")],
        items: [
          { p: "el robot", k: 2, e: YO },
          { p: "yo", k: 0, e: YO },
          { p: "mi hermana", k: 2, e: t("mi hermana = ella → puede", "mi hermana = ella → puede", "mi hermana = ella → puede") },
          { p: "tú", k: 1, e: YO },
          { p: "la máquina", k: 2, e: t("la máquina = ella → puede", "la máquina = ella → puede", "la máquina = ella → puede") },
          { p: "¿tú también?", k: 1, e: YO },
          { p: "yo no", k: 0, e: YO }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Escribe el anuncio del robot.", "Write the advert for the robot.", "Escreva o anúncio do robô."),
        items: [
          { tipo: "ordena", pista: "e", k: "El robot puede limpiar la casa.", x: ["limpia"], p: t("La casa está sucia. ¡El robot ayuda!", "The house is dirty. The robot helps!", "A casa está suja. O robô ajuda!"), e: IN },
          { tipo: "completa", p: "Yo ___ cantar.", k: ["puedo"], e: YO },
          { tipo: "ordena", k: "No puede correr.", x: ["corre", "puedo"], p: t("El robot es muy lento.", "The robot is very slow.", "O robô é muito lento."), e: IN },
          { tipo: "completa", p: "¿Tú ___ bailar?", k: ["puedes"], e: YO },
          { tipo: "ordena", pista: "e", k: "Puede hablar tres lenguas.", x: ["habla"], p: t("Dice: hola, hello, olá.", "It says: hola, hello, olá.", "Ele diz: hola, hello, olá."), e: IN },
          { tipo: "completa", p: "Mi hermano ___ cocinar.", k: ["puede"], e: YO }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("El robot habla mal. Corrige la frase.", "The robot speaks badly. Fix the sentence.", "O robô fala errado. Corrija a frase."),
        items: [
          { p: "El robot puede canta.", k: ["El robot puede cantar."], e: IN, h: t("…puede cant…", "…puede cant…", "…puede cant…") },
          { p: "Yo puede bailar.", k: ["Yo puedo bailar.", "Puedo bailar."], e: YO },
          { p: "¿Tú puede cocinar?", k: ["¿Tú puedes cocinar?", "¿Puedes cocinar?", "¿Puedes cocinar tú?"], e: YO },
          { p: "El robot no puedo correr.", k: ["El robot no puede correr."], e: YO },
          { p: "Mi robot pode hablar.", k: ["Mi robot puede hablar."], e: t("Se escribe con «ue»: puede.", "It is written with «ue»: puede.", "Escreve-se com «ue»: puede.") },
          { p: "Puede a limpiar.", k: ["Puede limpiar."], e: t("Sin «a»: puede limpiar.", "No «a»: puede limpiar.", "Sem «a»: puede limpiar.") }
        ]
      }
    ],
    reto: {
      consigna: t("Inventa un robot para tu casa y preséntalo. ¡Ups! Hoy no hay luz: escribe qué no puede hacer. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Invent a robot for your home and present it. Oops! There is no electricity today: write what it can't do. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Invente um robô para a sua casa e apresente-o. Ops! Hoje não há luz: escreva o que ele não consegue fazer. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Mi robot se llama ___.", "Puede ___ y puede ___.", "Hoy no puede ___."],
      lista: [
        t("Digo cómo se llama.", "I say its name.", "Digo como se chama."),
        t("Digo dos cosas que puede hacer.", "I say two things it can do.", "Digo duas coisas que consegue fazer."),
        t("Digo algo que no puede hacer.", "I say something it can't do.", "Digo algo que não consegue fazer.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
