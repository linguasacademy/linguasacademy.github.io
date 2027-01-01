/* Práctica autónoma · B1 · ¿Para dónde va? (adultos · G29 por y para al mandar una encomienda) · estilo libro (dic. 2026)
   Clasifica el uso de por/para, une las partes, mezcla de foto / sí o no / chat / armar, transforma (datos → frase) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { entrega: U("1566576721346-d4a3b4eaeb55"), dron: U("1795121117094-d130924a66ed"), celular: U("1770013413878-2530e2c3d82b"), abuelos: U("1758691031562-2b8caa832d0a") };
  var A = {
    entrega: t("Una persona le entrega una caja a otra", "One person hands a box to another", "Uma pessoa entrega uma caixa a outra"),
    dron: t("Un dron de reparto vuela sobre unas palmeras", "A delivery drone flies over palm trees", "Um drone de entrega voa sobre palmeiras"),
    celular: t("Una mujer mira su celular con un paquete en la mano", "A woman looks at her phone holding a parcel", "Uma mulher olha o celular com um pacote na mão"),
    abuelos: t("Una pareja de abuelos mira dentro de una caja", "An older couple looks into a box", "Um casal de idosos olha dentro de uma caixa")
  };

  (window.PRACTICA = window.PRACTICA || {})["b1-para-donde-va"] = {
    repasoTipo: "parejas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás mandar una encomienda y explicarla con «por» y «para»: el destino, la persona, el medio, el precio, la causa y la fecha límite.", "By the end, you'll be able to send a parcel and explain it with «por» and «para»: the destination, the person, the means, the price, the cause and the deadline.", "Ao terminar, você conseguirá mandar uma encomenda e explicá-la com «por» e «para»: o destino, a pessoa, o meio, o preço, a causa e o prazo."),
    repaso: [
      t("Quiero mandar esta caja para Pasto.", "I want to send this box to Pasto.", "Quero mandar esta caixa para Pasto."),
      t("Es para mi tía, para su cumpleaños.", "It's for my aunt, for her birthday.", "É para a minha tia, para o aniversário dela."),
      t("Me sale por 32.000 pesos.", "It costs me 32,000 pesos.", "Sai por 32.000 pesos."),
      t("Llegó tarde por la lluvia.", "It arrived late because of the rain.", "Chegou atrasado por causa da chuva."),
      t("La necesito para el viernes.", "I need it by Friday.", "Preciso dela para sexta-feira.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Para qué se usa «por» o «para»? Pon cada frase en su grupo.", "What is «por» or «para» used for? Put each phrase in its group.", "Para que se usa «por» ou «para»? Coloque cada frase no seu grupo."),
        grupos: [t("Para: adónde o a quién", "Para: where to or who for", "Para: aonde ou para quem"), t("Para: para qué o para cuándo", "Para: what for or by when", "Para: para quê ou para quando"), t("Por: cómo o cuánto", "Por: how or how much", "Por: como ou quanto"), t("Por: por qué o por dónde", "Por: why or which way", "Por: por quê ou por onde")],
        items: [
          { p: "La caja va para Manizales.", k: 0, e: t("El destino.", "The destination.", "O destino.") },
          { p: "Lo mandé por correo certificado.", k: 2, e: t("El medio.", "The means.", "O meio.") },
          { p: "Se demoró por el paro.", k: 3, e: t("La causa.", "The cause.", "A causa.") },
          { p: "Es para que llegue a tiempo.", k: 1, e: t("El objetivo.", "The goal.", "O objetivo.") },
          { p: "Me salió por 28.000 pesos.", k: 2, e: t("El precio.", "The price.", "O preço.") },
          { p: "Este sobre es para mi jefe.", k: 0, e: t("La persona que recibe.", "The person who receives it.", "A pessoa que recebe.") },
          { p: "El camión pasa por Ibagué.", k: 3, e: t("El lugar por donde pasa.", "The place it passes through.", "O lugar por onde passa.") },
          { p: "Lo necesito para el lunes.", k: 1, e: t("La fecha límite.", "The deadline.", "O prazo.") },
          { p: "Te aviso por WhatsApp.", k: 2, e: t("El medio.", "The means.", "O meio.") },
          { p: "Los regalos son para los sobrinos.", k: 0, e: t("Las personas que reciben.", "The people who receive them.", "As pessoas que recebem.") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada pregunta de la oficina con la respuesta.", "Match each question at the office with the answer.", "Ligue cada pergunta da agência com a resposta."),
        pares: [
          ["¿Para dónde va la caja?", m("Para Cartagena.")],
          ["¿Para quién es?", m("Para mi sobrina.")],
          ["¿Para cuándo la necesita?", m("Para el sábado, por favor.")],
          ["¿Cuánto me sale?", m("Le sale por 28.000 pesos.")],
          ["¿Cómo la puedo rastrear?", m("Por la página, con el número de guía.")],
          ["¿Por qué no ha llegado?", m("Por la lluvia: se cerró la carretera.")],
          ["¿Cómo prefiere pagar?", m("Contraentrega, por favor.")],
          ["¿Qué lleva?", m("Unos vasos: es frágil.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.dron, alt: A.dron, p: "El dron lleva una caja.", k: 0, e: t("Sí: la caja va debajo del dron.", "Yes: the box hangs under the drone.", "Sim: a caixa vai embaixo do drone.") },
          { tipo: "dialogo", l: [["Empleada", "¿Y cómo le mando la guía?"], ["Cliente", "___ WhatsApp, por favor."]], o: [m("Para"), m("Por"), m("En")], k: 1, e: t("El medio: por.", "The means: por.", "O meio: por.") },
          { tipo: "foto", p: "Alguien revisa un envío en el celular.", f: [F.entrega, F.celular, F.abuelos], alt: [A.entrega, A.celular, A.abuelos], k: 1, e: t("Mira el celular para rastrear el paquete.", "She checks her phone to track the parcel.", "Ela olha o celular para rastrear o pacote.") },
          { tipo: "ordena", p: t("Dices que la caja es para el cumpleaños de tu mamá.", "You say the box is for your mum's birthday.", "Você diz que a caixa é para o aniversário da sua mãe."), k: "Es para el cumpleaños de mi mamá.", x: ["por", "a"], e: t("El objetivo: para.", "The goal: para.", "O objetivo: para.") },
          { tipo: "vf", f: F.abuelos, alt: A.abuelos, p: "Los abuelos mandan una caja por correo.", k: 1, e: t("No: la abren; la reciben.", "No: they're opening it; they received it.", "Não: eles abrem; eles recebem.") },
          { tipo: "dialogo", l: [["Rosa", "¿Por qué no llegó el paquete?"], ["Julián", "___ el derrumbe: se cerró la vía."]], o: [m("Para"), m("Con"), m("Por")], k: 2, e: t("La causa: por.", "The cause: por.", "A causa: por.") },
          { tipo: "foto", p: "Una persona le entrega una caja a otra.", f: [F.dron, F.abuelos, F.entrega], alt: [A.dron, A.abuelos, A.entrega], k: 2, e: t("Dos personas sostienen la caja.", "Two people hold the box.", "Duas pessoas seguram a caixa.") },
          { tipo: "ordena", p: t("Dices que el envío te sale por 20.000 pesos.", "You say the delivery costs you 20,000 pesos.", "Você diz que o envio sai por 20.000 pesos."), k: ["El envío me sale por 20.000 pesos.", "Me sale el envío por 20.000 pesos.", "Me sale por 20.000 pesos el envío."], x: ["para", "en"], e: t("El precio: salir por.", "The price: salir por.", "O preço: salir por.") },
          { tipo: "dialogo", l: [["Empleado", "¿Para cuándo la necesita?"], ["Clienta", "___ el viernes."]], o: [m("Para"), m("Por"), m("Desde")], k: 0, e: t("La fecha límite: para.", "The deadline: para.", "O prazo: para.") },
          { tipo: "vf", f: F.entrega, alt: A.entrega, p: "La caja tiene un papel con datos.", k: 0, e: t("Sí: tiene una etiqueta blanca y amarilla.", "Yes: it has a white and yellow label.", "Sim: tem uma etiqueta branca e amarela.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase con «por» o «para».", "Write the sentence with «por» or «para».", "Escreva a frase com «por» ou «para»."),
        items: [
          { p: "La caja va → destino: Cali", k: ["La caja va para Cali.", "La caja va para Cali"], e: t("Destino → para.", "Destination → para.", "Destino → para."), h: t("La caja va…", "La caja va…", "La caja va…") },
          { p: "Lo mandé → medio: correo", k: ["Lo mandé por correo.", "Lo mandé por correo", "Lo mandé por el correo."], e: t("Medio → por.", "Means → por.", "Meio → por."), h: t("Lo mandé…", "Lo mandé…", "Lo mandé…") },
          { p: "Me salió → precio: 15.000 pesos", k: ["Me salió por 15.000 pesos.", "Me salió por 15.000 pesos", "Me salió por quince mil pesos."], e: t("Precio → por.", "Price → por.", "Preço → por."), h: t("Me salió…", "Me salió…", "Me salió…") },
          { p: "Llegó tarde → causa: el paro", k: ["Llegó tarde por el paro.", "Llegó tarde por el paro"], e: t("Causa → por.", "Cause → por.", "Causa → por."), h: t("Llegó tarde…", "Llegó tarde…", "Llegó tarde…") },
          { p: "Lo necesito → fecha: el martes", k: ["Lo necesito para el martes.", "Lo necesito para el martes"], e: t("Fecha límite → para.", "Deadline → para.", "Prazo → para."), h: t("Lo necesito…", "Lo necesito…", "Lo necesito…") },
          { p: "El regalo es → persona: mi papá", k: ["El regalo es para mi papá.", "El regalo es para mi papá"], e: t("Persona que recibe → para.", "Person who receives → para.", "Pessoa que recebe → para."), h: t("El regalo es…", "El regalo es…", "El regalo es…") },
          { p: "El bus pasa → camino: Armenia", k: ["El bus pasa por Armenia.", "El bus pasa por Armenia"], e: t("Por dónde → por.", "Which way → por.", "Por onde → por."), h: t("El bus pasa…", "El bus pasa…", "El bus pasa…") },
          { p: "Te escribo → medio: WhatsApp", k: ["Te escribo por WhatsApp.", "Te escribo por WhatsApp", "Te escribo por whatsapp."], e: t("Medio → por.", "Means → por.", "Meio → por."), h: t("Te escribo…", "Te escribo…", "Te escribo…") },
          { p: "Lo mando hoy → objetivo: que llegue a tiempo", k: ["Lo mando hoy para que llegue a tiempo.", "Lo mando hoy para que llegue a tiempo"], e: t("Objetivo → para que.", "Goal → para que.", "Objetivo → para que."), h: t("Lo mando hoy…", "Lo mando hoy…", "Lo mando hoy…") }
        ]
      }
    ],
    reto: {
      consigna: t("Mandaste una encomienda a alguien que quieres. Escríbele: qué le mandaste, para qué, por qué medio, cuánto te salió y para cuándo llega. Pero la empresa te avisa: «Por la lluvia, la carretera está cerrada y el paquete llega dos días tarde». Explícale qué pasó y cómo puede rastrear el envío. Para terminar, dilo en voz alta sin mirar el texto, como si se lo contaras a alguien. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You sent a parcel to someone you love. Write to them: what you sent, what for, how, how much it cost and when it arrives. But the company warns you: «Por la lluvia, la carretera está cerrada y el paquete llega dos días tarde». Explain what happened and how they can track it. To finish, say it out loud without looking at the text, as if you were telling someone. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você mandou uma encomenda para alguém que ama. Escreva: o que mandou, para quê, por qual meio, quanto saiu e para quando chega. Mas a empresa avisa: «Por la lluvia, la carretera está cerrada y el paquete llega dos días tarde». Explique o que aconteceu e como rastrear o envio. Para terminar, diga em voz alta sem olhar o texto, como se estivesse contando a alguém. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola, … Te mandé una encomienda para…", "La mandé por… y me salió por…", "Llega el…", "Pero por la lluvia…", "Puedes rastrearla por… con el número de guía…", "¡Ojalá te guste!"],
      lista: [
        t("Qué mandaste y para qué: «para tu cumpleaños», «para que…».", "What you sent and what for: «para tu cumpleaños», «para que…».", "O que você mandou e para quê: «para tu cumpleaños», «para que…»."),
        t("El medio y el precio con «por».", "The means and the price with «por».", "O meio e o preço com «por»."),
        t("La causa del retraso: «por la lluvia».", "The cause of the delay: «por la lluvia».", "A causa do atraso: «por la lluvia»."),
        t("Cuándo llega ahora y cómo rastrear el envío.", "When it arrives now and how to track it.", "Quando chega agora e como rastrear o envio.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
