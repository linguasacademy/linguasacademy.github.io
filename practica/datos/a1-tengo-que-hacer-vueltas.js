/* Práctica autónoma · A1 · Tengo que hacer vueltas (adultos · G3 tener y tener que) · estilo libro (dic. 2026)
   Sopa de letras de las vueltas, empareja (problema y solución), mezcla de foto / sí o no / chat / armar, transforma (yo → ella) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { lista: U("1768055105012-4c53791b2877"), sello: U("1614605844432-731c32334c49"), fila: U("1663786056091-fcb790594901") };
  var A = {
    lista: t("Una mano marca una lista en un cuaderno", "A hand ticks off a list in a notebook", "Uma mão marca uma lista num caderno"),
    sello: t("Una mujer pone un sello en un documento", "A woman stamps a document", "Uma mulher carimba um documento"),
    fila: t("Varias personas hacen fila frente a un edificio", "Several people stand in line outside a building", "Várias pessoas fazem fila diante de um prédio")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-tengo-que-hacer-vueltas"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "ciudad",
    objetivo: t("Al terminar, podrás decir qué tienes y qué tienes que hacer, y dar un consejo con «tienes que».", "By the end, you'll be able to say what you have and what you have to do, and give advice with «tienes que».", "Ao terminar, você conseguirá dizer o que tem e o que tem que fazer, e dar um conselho com «tienes que»."),
    repaso: [
      t("tengo, tienes, tiene, tenemos, tienen", "I have, you have, he/she has, we have, they have", "tenho, você tem, ele tem, temos, eles têm"),
      t("Tengo una cita en el banco.", "I have an appointment at the bank.", "Tenho um horário marcado no banco."),
      t("Tengo que pagar un recibo.", "I have to pay a bill.", "Tenho que pagar uma conta."),
      t("No tengo que cocinar hoy.", "I don't have to cook today.", "Não tenho que cozinhar hoje."),
      t("Tienes que ir a la droguería.", "You have to go to the pharmacy.", "Você tem que ir à farmácia.")
    ],
    ejercicios: [
      {
        tipo: "sopa",
        consigna: t("Busca las palabras de las vueltas.", "Find the errand words.", "Encontre as palavras do dia de resolver coisas na rua."),
        items: [
          { k: "banco", g: t("aquí está tu plata", "bank", "banco") },
          { k: "fila", g: t("esperar tu turno", "line", "fila") },
          { k: "cita", g: t("día y hora para ir", "appointment", "horário marcado") },
          { k: "pagar", g: t("dar plata por algo", "to pay", "pagar") },
          { k: "firmar", g: t("escribir tu nombre", "to sign", "assinar") },
          { k: "recibo", g: t("papel para pagar", "bill", "conta") },
          { k: "plata", g: t("el dinero", "money", "dinheiro") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada problema con su solución.", "Match each problem with its solution.", "Una cada problema com a sua solução."),
        pares: [
          ["No tengo plata.", m("Tienes que ir al banco.")],
          ["Estoy enfermo.", m("Tienes que ir al médico.")],
          ["Tengo el pelo muy largo.", m("Tienes que ir a la peluquería.")],
          ["No tengo comida en casa.", m("Tienes que comprar comida.")],
          ["Mi ropa está sucia.", m("Tienes que lavar la ropa.")],
          ["Tengo un recibo del agua.", m("Tienes que pagar el recibo.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.fila, alt: A.fila, p: "Estas personas tienen que hacer fila.", k: 0, e: t("Sí: esperan una detrás de otra.", "Yes: they wait one behind another.", "Sim: esperam uma atrás da outra.") },
          { tipo: "dialogo", l: [["Ana", "¿Vamos al cine?"], ["Rosa", "No puedo, ___ que ir a la notaría."]], o: [m("tienes"), m("tiene"), m("tengo")], k: 2, e: t("Con «yo»: tengo que ir.", "With «yo»: tengo que ir.", "Com «yo»: tengo que ir.") },
          { tipo: "foto", p: "Una mujer trabaja con documentos.", f: [F.lista, F.sello, F.fila], alt: [A.lista, A.sello, A.fila], k: 1, e: t("La mujer del sello trabaja con papeles.", "The woman with the stamp works with papers.", "A mulher do carimbo trabalha com papéis.") },
          { tipo: "ordena", p: t("Di que tienes que pagar un recibo.", "Say that you have to pay a bill.", "Diga que você tem que pagar uma conta."), k: "Tengo que pagar un recibo.", x: ["pago", "de"], e: t("Tengo + que + pagar.", "Tengo + que + pagar.", "Tengo + que + pagar.") },
          { tipo: "dialogo", l: [["Rosa", "¿Tu hijo va a la peluquería?"], ["Ana", "Sí, ___ una cita hoy."]], o: [m("tiene"), m("tiene que"), m("tengo")], k: 0, e: t("Una cita es una cosa: tiene una cita.", "An appointment is a thing: tiene una cita.", "Um horário é uma coisa: tiene una cita.") },
          { tipo: "vf", f: F.lista, alt: A.lista, p: "La persona de la foto firma un documento en la notaría.", k: 1, e: t("No: marca una lista en un cuaderno.", "No: the person ticks off a list in a notebook.", "Não: marca uma lista num caderno.") },
          { tipo: "ordena", p: t("Pregunta a un amigo si tiene que trabajar hoy.", "Ask a friend if they have to work today.", "Pergunte a um amigo se ele tem que trabalhar hoje."), k: ["¿Tienes que trabajar hoy?", "¿Hoy tienes que trabajar?"], x: ["tengo", "trabajas"], e: t("Con «tú»: tienes que trabajar.", "With «tú»: tienes que trabajar.", "Com «tú»: tienes que trabajar.") },
          { tipo: "dialogo", l: [["Ana", "¿Ustedes van al banco hoy?"], ["Rosa", "Sí, ___ que hacer fila."]], o: [m("tienen"), m("tenemos"), m("tengo")], k: 1, e: t("Con «nosotros»: tenemos que hacer fila.", "With «nosotros»: tenemos que hacer fila.", "Com «nosotros»: tenemos que hacer fila.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Gimnasio de verbos. Escribe la forma de «tener».", "Verb gym. Write the form of «tener».", "Academia de verbos. Escreva a forma de «tener»."),
        items: [
          { p: "Yo ___ una cita.", k: ["tengo"], e: m("yo → tengo") },
          { p: "Ana ___ que comprar una medicina.", k: ["tiene"], e: m("ella → tiene") },
          { p: "Tú ___ que hacer fila.", k: ["tienes"], e: m("tú → tienes") },
          { p: "Nosotros ___ que ir al banco.", k: ["tenemos"], e: m("nosotros → tenemos") },
          { p: "Mis hijos ___ que firmar un papel.", k: ["tienen"], e: m("ellos → tienen") },
          { p: "Yo no ___ plata.", k: ["tengo"], e: m("yo → tengo") },
          { p: "¿Tú ___ el recibo?", k: ["tienes"], e: m("tú → tienes") },
          { p: "Ana ___ el pelo largo.", k: ["tiene"], e: m("ella → tiene") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Cuenta las vueltas de Rosa. Cambia «tengo» por «tiene».", "Talk about Rosa's errands. Change «tengo» to «tiene».", "Conte as tarefas da Rosa. Troque «tengo» por «tiene»."),
        items: [
          { p: "Rosa: «Tengo que ir al banco».", k: V("Rosa tiene que ir al banco."), e: t("tengo que → tiene que", "tengo que → tiene que", "tengo que → tiene que"), h: t("Rosa tiene que…", "Rosa tiene que…", "Rosa tiene que…") },
          { p: "Rosa: «Tengo una cita».", k: V("Rosa tiene una cita."), e: t("tengo → tiene", "tengo → tiene", "tengo → tiene"), h: t("Rosa tiene…", "Rosa tiene…", "Rosa tiene…") },
          { p: "Rosa: «Tengo que pagar un recibo».", k: V("Rosa tiene que pagar un recibo."), e: t("tengo que → tiene que", "tengo que → tiene que", "tengo que → tiene que"), h: t("Rosa tiene que…", "Rosa tiene que…", "Rosa tiene que…") },
          { p: "Rosa: «No tengo plata».", k: V("Rosa no tiene plata."), e: t("no tengo → no tiene", "no tengo → no tiene", "no tengo → no tiene"), h: t("Rosa no…", "Rosa no…", "Rosa no…") },
          { p: "Rosa: «Tengo que firmar un papel».", k: V("Rosa tiene que firmar un papel."), e: t("tengo que → tiene que", "tengo que → tiene que", "tengo que → tiene que"), h: t("Rosa tiene que…", "Rosa tiene que…", "Rosa tiene que…") },
          { p: "Rosa: «Tengo que hacer fila».", k: V("Rosa tiene que hacer fila."), e: t("tengo que → tiene que", "tengo que → tiene que", "tengo que → tiene que"), h: t("Rosa tiene que…", "Rosa tiene que…", "Rosa tiene que…") },
          { p: "Rosa: «No tengo que cocinar».", k: V("Rosa no tiene que cocinar."), e: t("no tengo que → no tiene que", "no tengo que → no tiene que", "no tengo que → no tiene que"), h: t("Rosa no tiene que…", "Rosa no tiene que…", "Rosa no tiene que…") },
          { p: "Rosa: «Tengo dos hijos».", k: V("Rosa tiene dos hijos."), e: t("tengo → tiene", "tengo → tiene", "tengo → tiene"), h: t("Rosa tiene…", "Rosa tiene…", "Rosa tiene…") }
        ]
      }
    ],
    reto: {
      consigna: t("Cuenta a un amigo tus vueltas de esta semana: adónde tienes que ir y qué tienes que hacer. Pero el banco está cerrado hoy: di también qué tienes que hacer ahora. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Tell a friend your errands for this week: where you have to go and what you have to do. But the bank is closed today: also say what you have to do now. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Conte a um amigo o que você tem para resolver esta semana: aonde você tem que ir e o que tem que fazer. Mas o banco está fechado hoje: diga também o que você tem que fazer agora. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Esta semana tengo que ir a…", "Tengo que… y tengo que…", "El banco está cerrado: tengo que…"],
      lista: [
        t("Adónde tienes que ir: «tengo que ir a…».", "Where you have to go: «tengo que ir a…».", "Aonde você tem que ir: «tengo que ir a…»."),
        t("Qué tienes que hacer: pagar, comprar, firmar…", "What you have to do: pagar, comprar, firmar…", "O que você tem que fazer: pagar, comprar, firmar…"),
        t("Qué tienes que hacer con el banco cerrado.", "What you have to do with the bank closed.", "O que você tem que fazer com o banco fechado.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
