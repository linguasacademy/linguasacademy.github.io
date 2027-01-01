/* Práctica autónoma · A2 · Hay que subir despacio (adultos · G20 consejo y obligación) · estilo libro (dic. 2026)
   Clasifica (obligatorio, consejo, no es necesario), empareja problema y consejo, mezcla de foto / sí o no / chat / armar, transforma (de «tienes que» a «hay que») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { llamas: U("1560262324-865100c6194c"), camino: U("1637580981009-c13f27517703"), grupo: U("1723474313928-382adfa4e54c") };
  var A = {
    llamas: t("Dos llamas comen pasto en una montaña verde", "Two llamas eating grass on a green mountain", "Duas lhamas comem capim numa montanha verde"),
    camino: t("Una persona camina sola por un camino de madera hacia las montañas", "A person walking alone on a wooden path towards the mountains", "Uma pessoa caminha sozinha por um caminho de madeira em direção às montanhas"),
    grupo: t("Tres personas con morrales suben una montaña", "Three people with backpacks walking up a mountain", "Três pessoas com mochilas sobem uma montanha")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a2-hay-que-subir-despacio"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "viajes",
    objetivo: t("Al terminar, podrás decir qué es obligatorio y dar un consejo: tienes que llevar el pasaporte, hay que reservar la entrada y deberías descansar el primer día.", "By the end, you'll be able to say what is necessary and give advice: tienes que llevar el pasaporte, hay que reservar la entrada y deberías descansar el primer día.", "Ao terminar, você conseguirá dizer o que é obrigatório e dar um conselho: tienes que llevar el pasaporte, hay que reservar la entrada y deberías descansar el primer día."),
    repaso: [
      t("Tienes que llevar el pasaporte.", "You have to take your passport.", "Você tem que levar o passaporte."),
      t("Hay que reservar la entrada.", "You have to book the ticket (everyone).", "É preciso reservar a entrada."),
      t("Deberías descansar.", "You should rest.", "Você deveria descansar."),
      t("No deberías tomar alcohol.", "You shouldn't drink alcohol.", "Você não deveria beber álcool."),
      t("No tienes que llevar mucha ropa.", "You don't have to take many clothes.", "Você não precisa levar muita roupa.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Es obligatorio, es un consejo o no es necesario? Pon cada frase en su grupo.", "Is it necessary, is it advice or is it not necessary? Put each sentence in its group.", "É obrigatório, é um conselho ou não é necessário? Coloque cada frase no seu grupo."),
        grupos: [t("Obligatorio", "Necessary", "Obrigatório"), t("Consejo", "Advice", "Conselho"), t("No es necesario", "Not necessary", "Não é necessário")],
        items: [
          { p: "Tienes que llevar el pasaporte.", k: 0, e: m("tienes que: obligatorio") },
          { p: "Deberías descansar el primer día.", k: 1, e: m("deberías: consejo") },
          { p: "No tienes que llevar mucha ropa.", k: 2, e: m("no tienes que: no es necesario") },
          { p: "Deberías tomar mucha agua.", k: 1, e: m("deberías: consejo") },
          { p: "Hay que pagar la entrada.", k: 0, e: m("hay que: obligatorio") },
          { p: "No tienes que reservar hoy.", k: 2, e: m("no tienes que: no es necesario") },
          { p: "Tenemos que salir a las cinco.", k: 0, e: m("tenemos que: obligatorio") },
          { p: "No tienes que comprar pastillas.", k: 2, e: m("no tienes que: no es necesario") },
          { p: "No deberías tomar alcohol.", k: 1, e: m("no deberías: consejo") }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("Une cada problema con su solución.", "Match each problem with its solution.", "Ligue cada problema à sua solução."),
        pares: [
          ["No conozco la ciudad.", m("Deberías comprar un mapa.")],
          ["Se me dañó el celular.", m("Tienes que llevarlo a arreglar.")],
          ["La maleta pesa mucho.", m("Deberías sacar algunas cosas.")],
          ["Hay mucho sol.", m("Deberías usar bloqueador.")],
          ["Tengo un examen mañana.", m("Deberías estudiar hoy.")],
          ["No tengo hotel.", m("Tienes que reservar uno.")],
          ["Viajo a otro país.", m("Tienes que llevar pasaporte.")],
          ["El vuelo sale a las seis.", m("Tienes que salir temprano.")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.grupo, alt: A.grupo, p: "Las personas suben una montaña.", k: 0, e: t("Sí: suben despacio.", "Yes: they are walking up slowly.", "Sim: sobem devagar.") },
          { tipo: "dialogo", l: [["Camila", "¿Qué tengo que llevar a Cusco?"], ["Nicolás", "Tienes ___ llevar el pasaporte."]], o: [m("de"), m("que"), m("a")], k: 1, e: t("tienes que + verbo", "tienes que + verbo", "tienes que + verbo") },
          { tipo: "foto", p: "Una persona camina sola hacia las montañas.", f: [F.llamas, F.camino, F.grupo], alt: [A.llamas, A.camino, A.grupo], k: 1, e: t("Camina por un camino de madera.", "The person is walking on a wooden path.", "Caminha por um caminho de madeira.") },
          { tipo: "ordena", p: t("Le dices a un amigo que es obligatorio reservar el hotel.", "You tell a friend that booking the hotel is necessary.", "Você diz a um amigo que é obrigatório reservar o hotel."), k: "Tienes que reservar el hotel.", x: ["de", "reservas"], e: t("tienes que + reservar", "tienes que + reservar", "tienes que + reservar") },
          { tipo: "vf", f: F.llamas, alt: A.llamas, p: "En la foto hay una ciudad grande.", k: 1, e: t("No: hay dos llamas en una montaña.", "No: there are two llamas on a mountain.", "Não: há duas lhamas numa montanha.") },
          { tipo: "dialogo", l: [["Camila", "Estoy muy cansada hoy."], ["Nicolás", "___ descansar en el hotel."]], o: [m("Deberías"), m("Hay"), m("Tienes")], k: 0, e: t("deberías + verbo", "deberías + verbo", "deberías + verbo") },
          { tipo: "foto", p: "Tres personas caminan en la montaña.", f: [F.camino, F.llamas, F.grupo], alt: [A.camino, A.llamas, A.grupo], k: 2, e: t("Las tres suben despacio.", "The three of them are walking up slowly.", "As três sobem devagar.") },
          { tipo: "ordena", p: t("Das un consejo: el primer día, no tomar alcohol.", "You give advice: on the first day, no alcohol.", "Você dá um conselho: no primeiro dia, nada de álcool."), k: ["No deberías tomar alcohol el primer día.", "El primer día no deberías tomar alcohol."], x: ["que", "tomas"], e: t("no deberías + tomar", "no deberías + tomar", "no deberías + tomar") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dilo para todas las personas: cambia «tengo que», «tienes que»… por «hay que».", "Say it for everyone: change «tengo que», «tienes que»… to «hay que».", "Diga para todas as pessoas: troque «tengo que», «tienes que»… por «hay que»."),
        items: [
          { p: "Tienes que llevar abrigo. →", k: V("Hay que llevar abrigo."), e: m("hay que + llevar"), h: m("Hay que…") },
          { p: "Tenemos que hacer fila. →", k: V("Hay que hacer fila."), e: m("hay que + hacer"), h: m("Hay que…") },
          { p: "Tengo que mostrar el pasaporte. →", k: V("Hay que mostrar el pasaporte."), e: m("hay que + mostrar"), h: m("Hay que…") },
          { p: "Tienen que pagar la entrada. →", k: V("Hay que pagar la entrada."), e: m("hay que + pagar"), h: m("Hay que…") },
          { p: "Tiene que subir despacio. →", k: V("Hay que subir despacio."), e: m("hay que + subir"), h: m("Hay que…") },
          { p: "Tienes que tomar mucha agua. →", k: V("Hay que tomar mucha agua."), e: m("hay que + tomar"), h: m("Hay que…") },
          { p: "Tenemos que salir temprano. →", k: V("Hay que salir temprano."), e: m("hay que + salir"), h: m("Hay que…") },
          { p: "Tengo que reservar el hotel. →", k: V("Hay que reservar el hotel."), e: m("hay que + reservar"), h: m("Hay que…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo va a viajar a tu ciudad por primera vez. Escríbele qué tiene que llevar, qué hay que hacer y qué debería visitar. Pero hay un problema: el día del viaje llueve mucho y tú no puedes ir por él al aeropuerto. Dile qué tiene que hacer para llegar. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend is travelling to your city for the first time. Tell them what they have to take, what has to be done and what they should visit. But there is a problem: on the day of the trip it rains a lot and you can't pick them up at the airport. Tell them what they have to do to get there. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo vai viajar para a sua cidade pela primeira vez. Escreva o que ele tem que levar, o que é preciso fazer e o que ele deveria visitar. Mas há um problema: no dia da viagem chove muito e você não pode buscá-lo no aeroporto. Diga o que ele tem que fazer para chegar. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Tienes que llevar…", "Aquí hay que…", "Deberías visitar…", "Para llegar, tienes que…"],
      lista: [
        t("Usas «tienes que» o «hay que».", "You use «tienes que» or «hay que».", "Você usa «tienes que» ou «hay que»."),
        t("Das un consejo con «deberías» o «no deberías».", "You give advice with «deberías» or «no deberías».", "Você dá um conselho com «deberías» ou «no deberías»."),
        t("Dices qué tiene que hacer para llegar.", "You say what they have to do to get there.", "Você diz o que ele tem que fazer para chegar.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
