/* Práctica autónoma · A2 · Última llamada (adultos, apoyo en inglés)
   Un vuelo con problemas en el aeropuerto: facturar, el pasabordo, la puerta de embarque, el vuelo retrasado,
   y acabar de / tener que / ir a + infinitivo. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-ultima-llamada"] = {
    tematica: "viajes",
    objetivo: t("Resolver un problema con un vuelo en el aeropuerto y contar qué acabas de hacer, qué tienes que hacer y qué vas a hacer", "Solve a flight problem at the airport and say what you have just done, what you have to do and what you are going to do", "Resolver um problema com um voo no aeroporto e contar o que você acabou de fazer, o que tem que fazer e o que vai fazer"),
    repaso: [
      t("facturar la maleta · el pasabordo", "to check in your suitcase · the boarding pass", "despachar a mala · o cartão de embarque"),
      t("el control de seguridad · la puerta de embarque · abordar", "security check · the boarding gate · to board", "o controle de segurança · o portão de embarque · embarcar"),
      t("El vuelo está retrasado. · El vuelo está cancelado.", "The flight is delayed. · The flight is cancelled.", "O voo está atrasado. · O voo está cancelado."),
      t("Acabo de facturar la maleta.", "I have just checked in my suitcase.", "Acabei de despachar a mala."),
      t("Tengo que correr a la puerta 12.", "I have to run to gate 12.", "Tenho que correr até o portão 12."),
      t("Voy a tomar el vuelo de las 11:30.", "I am going to take the 11:30 flight.", "Vou pegar o voo das 11h30.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con lo que significa.", "Match each word with its meaning.", "Ligue cada palavra ao seu significado."),
        pares: [
          ["facturar la maleta", t("entregar la maleta en el mostrador", "to check in your suitcase", "despachar a mala")],
          ["el pasabordo", t("el papel o código para subir al avión", "the boarding pass", "o cartão de embarque")],
          ["abordar", t("subir al avión", "to board", "embarcar")],
          ["la escala", t("una parada en otra ciudad", "the stopover", "a escala")],
          ["retrasado", t("sale más tarde", "delayed", "atrasado")],
          ["la última llamada", t("el último aviso para abordar", "the final call", "a última chamada")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la forma que va.", "Tap the form that fits.", "Toque a forma certa."),
        items: [
          { p: "Llegué hace un minuto: ___ llegar.", g: g("I arrived a minute ago.", "Cheguei há um minuto."), o: ["Acabo de", "Voy a"], k: 0,
            e: t("Hace un momento → acabar de.", "Just now → acabar de.", "Agora mesmo → acabar de."), h: t("pasó hace poco", "it happened a moment ago", "aconteceu agora há pouco") },
          { p: "Es obligatorio: ___ mostrar el pasaporte.", g: g("It’s compulsory: I have to show my passport.", "É obrigatório: tenho que mostrar o passaporte."), o: ["Tengo que", "Acabo de"], k: 0,
            e: t("Obligación → tener que.", "Obligation → tener que.", "Obrigação → tener que."), h: t("no hay opción", "no choice", "não há opção") },
          { p: "Mi plan: ___ dormir en el avión.", g: g("My plan: to sleep on the plane.", "Meu plano: dormir no avião."), o: ["voy a", "tengo de"], k: 0,
            e: t("Plan → ir a + infinitivo.", "Plan → ir a + infinitive.", "Plano → ir a + infinitivo."), h: t("un plan", "a plan", "um plano") },
          { p: "El avión ___ aterrizar.", g: g("The plane has just landed.", "O avião acabou de pousar."), o: ["acaba de", "acaba"], k: 0,
            e: t("acabar + de + infinitivo.", "acabar + de + infinitive.", "acabar + de + infinitivo."), h: t("falta una palabra", "a word is missing", "falta uma palavra") },
          { p: "Ustedes ___ esperar en la sala.", g: g("You have to wait in the waiting area.", "Vocês têm que esperar na sala."), o: ["tienen que", "tienen de"], k: 0,
            e: t("tener + que, nunca «de».", "tener + que, never «de».", "tener + que, nunca «de»."), h: t("tener + ?", "tener + ?", "tener + ?") },
          { p: "Nosotros ___ tomar un taxi.", g: g("We are going to take a taxi.", "Nós vamos pegar um táxi."), o: ["vamos a", "vamos"], k: 0,
            e: t("ir + a + infinitivo: nunca sin «a».", "ir + a + infinitive: never without «a».", "ir + a + infinitivo: nunca sem «a»."), h: t("falta una palabra", "a word is missing", "falta uma palavra") },
          { p: "«Su vuelo está ___»: sale a las 2:15, no a las 10:40.", g: g("Your flight is delayed.", "Seu voo está atrasado."), o: ["retrasado", "cancelado"], k: 0,
            e: t("Sale más tarde → retrasado.", "It leaves later → retrasado.", "Sai mais tarde → retrasado."), h: t("hay una hora nueva", "there is a new time", "há um horário novo") },
          { p: "¿Me ___ ayudar? (al agente)", g: g("Can you help me? (to the agent, formal)", "Pode me ajudar? (ao atendente)"), o: ["puede", "puedes"], k: 0,
            e: t("Con el agente, usted: puede.", "With the agent, usted: puede.", "Com o atendente, usted: puede."), h: t("usted", "formal", "formal") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra que falta.", "Write the missing word.", "Escreva a palavra que falta."),
        items: [
          { p: "Voy ___ facturar la maleta.", g: g("I am going to check in my suitcase.", "Vou despachar a mala."), k: ["a"],
            e: t("ir a + infinitivo.", "ir a + infinitive.", "ir a + infinitivo."), h: t("una letra", "one letter", "uma letra") },
          { p: "Tengo ___ correr.", g: g("I have to run.", "Tenho que correr."), k: ["que"],
            e: t("tener que + infinitivo.", "tener que + infinitive.", "tener que + infinitivo."), h: t("tres letras", "three letters", "três letras") },
          { p: "Acabamos ___ llegar.", g: g("We have just arrived.", "Acabamos de chegar."), k: ["de"],
            e: t("acabar de + infinitivo.", "acabar de + infinitive.", "acabar de + infinitivo."), h: t("dos letras", "two letters", "duas letras") },
          { p: "Tienes que ___ (mostrar) el pasabordo.", g: g("You have to show the boarding pass.", "Você tem que mostrar o cartão de embarque."), k: ["mostrar"],
            e: t("Después de «que»: el infinitivo.", "After «que»: the infinitive.", "Depois de «que»: o infinitivo."), h: t("termina en -ar", "it ends in -ar", "termina em -ar") },
          { p: "Ana ___ a comprar un café. (ir)", g: g("Ana is going to buy a coffee.", "A Ana vai comprar um café."), k: ["va"],
            e: t("ella → va a.", "she → va a.", "ela → va a."), h: t("dos letras", "two letters", "duas letras") },
          { p: "El vuelo sale por la ___ 12.", g: g("The flight leaves from gate 12.", "O voo sai pelo portão 12."), k: ["puerta"],
            e: t("la puerta de embarque.", "the boarding gate.", "o portão de embarque."), h: t("empieza con p", "it starts with p", "começa com p") },
          { p: "Un vuelo con ___ en Medellín.", g: g("A flight with a stopover in Medellín.", "Um voo com escala em Medellín."), k: ["escala"],
            e: t("la escala = una parada.", "la escala = the stopover.", "la escala = a escala."), h: t("empieza con e", "it starts with e", "começa com e") },
          { p: "Aquí tiene su ___. Puerta 12.", g: g("Here is your boarding pass. Gate 12.", "Aqui está seu cartão de embarque."), k: ["pasabordo"],
            e: t("En Colombia: el pasabordo.", "In Colombia: el pasabordo.", "Na Colômbia: el pasabordo."), h: t("empieza con p", "it starts with p", "começa com p") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "Mi vuelo está retrasado.", g: g("My flight is delayed.", "Meu voo está atrasado."),
            e: t("Mi vuelo + está + retrasado.", "Mi vuelo + está + retrasado.", "Mi vuelo + está + retrasado."), h: t("Empieza con Mi.", "Start with Mi.", "Comece com Mi.") },
          { k: "¿Hay otro vuelo más temprano?", g: g("Is there an earlier flight?", "Tem outro voo mais cedo?"),
            e: t("¿Hay + otro vuelo…?", "¿Hay + otro vuelo…?", "¿Hay + otro vuelo…?"), h: t("Empieza con ¿Hay.", "Start with ¿Hay.", "Comece com ¿Hay.") },
          { k: "Acabo de facturar la maleta.", g: g("I have just checked in my suitcase.", "Acabei de despachar a mala."),
            e: t("acabo de + infinitivo.", "acabo de + infinitive.", "acabo de + infinitivo."), h: t("Empieza con Acabo.", "Start with Acabo.", "Comece com Acabo.") },
          { k: "Tengo que llegar antes de las cuatro.", g: g("I have to arrive before four.", "Tenho que chegar antes das quatro."),
            e: t("tengo que + infinitivo.", "tengo que + infinitive.", "tengo que + infinitivo."), h: t("Empieza con Tengo.", "Start with Tengo.", "Comece com Tengo.") },
          { k: "Voy a tomar el vuelo de las once.", g: g("I am going to take the eleven o’clock flight.", "Vou pegar o voo das onze."),
            e: t("voy a + infinitivo.", "voy a + infinitive.", "voy a + infinitivo."), h: t("Empieza con Voy.", "Start with Voy.", "Comece com Voy.") },
          { k: "¿Me puede ayudar, por favor?", g: g("Can you help me, please?", "Pode me ajudar, por favor?"),
            e: t("¿Me + puede + ayudar?", "¿Me + puede + ayudar?", "¿Me + puede + ayudar?"), h: t("Empieza con ¿Me.", "Start with ¿Me.", "Comece com ¿Me.") },
          { k: "El avión acaba de aterrizar.", g: g("The plane has just landed.", "O avião acabou de pousar."),
            e: t("acaba de + infinitivo.", "acaba de + infinitive.", "acaba de + infinitivo."), h: t("Empieza con El avión.", "Start with El avión.", "Comece com El avión.") },
          { k: "Usted tiene que ir al control de seguridad.", g: g("You have to go to security.", "O senhor tem que ir ao controle de segurança."),
            e: t("tiene que + ir + al…", "tiene que + ir + al…", "tiene que + ir + al…"), h: t("Empieza con Usted.", "Start with Usted.", "Comece com Usted.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase con acabar de, tener que o ir a.", "Rewrite with acabar de, tener que or ir a.", "Reescreva com acabar de, tener que ou ir a."),
        items: [
          { p: "Llegué hace un momento. → Acabo…", k: ["Acabo de llegar."],
            e: t("hace un momento → acabo de.", "just now → acabo de.", "agora há pouco → acabo de."), h: t("acabo de llegar", "acabo de llegar", "acabo de llegar") },
          { p: "Es obligatorio facturar la maleta. → (Yo) Tengo…", k: ["Tengo que facturar la maleta."],
            e: t("obligación → tengo que.", "obligation → tengo que.", "obrigação → tengo que."), h: t("tengo que facturar", "tengo que facturar", "tengo que facturar") },
          { p: "Mi plan: comer en Medellín. → Voy…", k: ["Voy a comer en Medellín."],
            e: t("plan → voy a.", "plan → voy a.", "plano → voy a."), h: t("voy a comer", "voy a comer", "voy a comer") },
          { p: "El vuelo salió hace un minuto. → El vuelo…", k: ["El vuelo acaba de salir."],
            e: t("hace un minuto → acaba de.", "a minute ago → acaba de.", "há um minuto → acaba de."), h: t("acaba de salir", "acaba de salir", "acaba de salir") },
          { p: "Es obligatorio: (tú) correr. → Tienes…", k: ["Tienes que correr."],
            e: t("tú → tienes que.", "tú → tienes que.", "tú → tienes que."), h: t("tienes que correr", "tienes que correr", "tienes que correr") },
          { p: "Nuestro plan: tomar un taxi. → Vamos…", k: ["Vamos a tomar un taxi."],
            e: t("nosotros → vamos a.", "we → vamos a.", "nós → vamos a."), h: t("vamos a tomar", "vamos a tomar", "vamos a tomar") },
          { p: "Mi prima llamó hace un momento. → Mi prima…", k: ["Mi prima acaba de llamar.", "Mi prima acaba de llamarme."],
            e: t("ella → acaba de.", "she → acaba de.", "ela → acaba de."), h: t("acaba de llamar", "acaba de llamar", "acaba de llamar") },
          { p: "Es obligatorio: (ustedes) mostrar la cédula. → Ustedes…", k: ["Ustedes tienen que mostrar la cédula."],
            e: t("ustedes → tienen que.", "you (plural) → tienen que.", "vocês → tienen que."), h: t("tienen que mostrar", "tienen que mostrar", "tienen que mostrar") }
        ]
      }
    ],
    reto: {
      consigna: t("Tu vuelo está retrasado. Escribe un mensaje a un amigo: qué acaba de pasar, qué tienes que hacer y qué vas a hacer.", "Your flight is delayed. Write a message to a friend: what just happened, what you have to do and what you are going to do.", "Seu voo está atrasado. Escreva uma mensagem a um amigo: o que acabou de acontecer, o que você tem que fazer e o que vai fazer."),
      ruta: ["¡Hola! Acabo de…", "Mi vuelo está retrasado…", "Tengo que…", "Voy a…", "Llego a las…"],
      lista: [
        t("Usa acabar de + infinitivo una vez.", "It uses acabar de + infinitive once.", "Usa acabar de + infinitivo uma vez."),
        t("Usa tener que + infinitivo una vez.", "It uses tener que + infinitive once.", "Usa tener que + infinitivo uma vez."),
        t("Usa ir a + infinitivo una vez.", "It uses ir a + infinitive once.", "Usa ir a + infinitivo uma vez."),
        t("Dice a qué hora llegas.", "It says what time you arrive.", "Diz a que horas você chega.")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
