/* Práctica autónoma · B1 · Si nos ganáramos la lotería (adultos · G25 si + imperfecto de subjuntivo) · contexto nuevo: seis compañeros de oficina y un carro en una rifa · estilo libro (dic. 2026) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-si-nos-ganaramos-la-loteria"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "hipotesis",
    objetivo: t("Al terminar, podrás imaginar una situación con «si» y contar qué harías.", "By the end, you'll be able to imagine a situation with «si» and say what you would do.", "Ao terminar, você conseguirá imaginar uma situação com «si» e contar o que faria."),
    repaso: [
      t("Si tuviera plata, viajaría.", "If I had money, I'd travel.", "Se eu tivesse dinheiro, viajaria."),
      t("Si gano, te invito.", "If I win, it's on me.", "Se eu ganhar, eu pago."),
      t("¿Qué harías si fueras yo?", "What would you do if you were me?", "O que você faria se fosse eu?"),
      t("Me tocó el premio.", "I won the prize.", "Fui sorteado."),
      t("Me quedé por fuera.", "I was left out.", "Fiquei de fora.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Seis compañeros ganan un carro en una rifa. Une las dos partes.", "Six colleagues win one car in a raffle. Match the two halves.", "Seis colegas ganham um carro numa rifa. Una as duas partes."),
        pares: [
          ["Si cupiéramos los seis,", t("iríamos juntos al trabajo.", "iríamos juntos al trabajo.", "iríamos juntos al trabajo.")],
          ["Si supiera manejar,", t("me lo llevaría los lunes.", "me lo llevaría los lunes.", "me lo llevaría los lunes.")],
          ["Si lo vendiéramos,", t("cada uno tendría su parte.", "cada uno tendría su parte.", "cada uno tendría su parte.")],
          ["Si alguien lo chocara,", t("¿quién pagaría el arreglo?", "¿quién pagaría el arreglo?", "¿quién pagaría el arreglo?")],
          ["Si fuera eléctrico,", t("no gastaríamos en gasolina.", "no gastaríamos en gasolina.", "no gastaríamos en gasolina.")],
          ["Si viviera cerca de la oficina,", t("yo no lo necesitaría.", "yo no lo necesitaría.", "yo no lo necesitaría.")]
        ]
      },
      {
        tipo: "completa",
        consigna: t("¿De quién es el carro? Escribe el verbo.", "Whose car is it? Write the verb.", "De quem é o carro? Escreva o verbo."),
        items: [
          { p: "Si el carro ___ mío, lo pintaría de azul. (ser)", k: ["fuera", "fuese"], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: t("fueron → …", "fueron → …", "fueron → …") },
          { p: "Si ___ garaje, lo guardaría en mi casa. (yo, tener)", k: ["tuviera", "tuviese"], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: t("tuvieron → …", "tuvieron → …", "tuvieron → …") },
          { p: "Si lo compartiéramos, ___ un horario. (nosotros, hacer)", k: ["haríamos", "hariamos"], e: t("La otra parte va con -ría.", "The other part takes -ría.", "A outra parte vai com -ría."), h: t("har-", "har-", "har-") },
          { p: "Si Teresa no ___ su parte, sería más fácil. (querer)", k: ["quisiera", "quisiese"], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: t("quisieron → …", "quisieron → …", "quisieron → …") },
          { p: "¿Qué ___ tú si nadie se pusiera de acuerdo? (decir)", k: ["dirías", "dirias"], e: t("La otra parte va con -ría.", "The other part takes -ría.", "A outra parte vai com -ría."), h: t("dir-", "dir-", "dir-") },
          { p: "Si lo vendemos hoy, nos ___ más plata. (dar)", k: ["dan", "darán", "daran", "van a dar"], e: t("Es posible de verdad: «si» + presente.", "It is really possible: «si» + present.", "É possível de verdade: «si» + presente."), h: t("«Si vendemos»: es posible.", "«Si vendemos»: it is possible.", "«Si vendemos»: é possível.") },
          { p: "Si ___ esperar un mes, valdría lo mismo. (nosotros, poder)", k: ["pudiéramos", "pudieramos", "pudiésemos", "pudiesemos"], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: t("pudieron → …", "pudieron → …", "pudieron → …") },
          { p: "Si me lo dejaran a mí, los ___ a todos. (yo, llevar)", k: ["llevaría", "llevaria"], e: t("La otra parte va con -ría.", "The other part takes -ría.", "A outra parte vai com -ría."), h: t("llevar + -ía", "llevar + -ía", "llevar + -ía") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("La reunión de los seis: elige, arma y completa.", "The meeting of the six: choose, build and complete.", "A reunião dos seis: escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Teresa", "¿Lo vendemos?"], ["Camilo", "Si ___ por mí, lo venderíamos hoy."]], o: [m("es"), m("fuera"), m("sería")], k: 1, e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara».") },
          { tipo: "elige", p: "Si lo ___ hoy, mañana tenemos la plata.", o: [m("vendemos"), m("vendiéramos"), m("venderíamos")], k: 0, e: t("Es posible de verdad: «si» + presente.", "It is really possible: «si» + present.", "É possível de verdade: «si» + presente.") },
          { tipo: "ordena", p: t("Camilo piensa en los fines de semana.", "If I had the car, I would go to the river.", "Se eu tivesse o carro, iria ao rio."), k: ["Si tuviera el carro, iría al río.", "Iría al río si tuviera el carro."], x: ["tendría", "voy"], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara».") },
          { tipo: "elige", p: "Nadie maneja bien. Si alguien lo chocara, todos ___.", o: [m("perdemos"), m("perdiéramos"), m("perderíamos")], k: 2, e: t("La otra parte va con -ría.", "The other part takes -ría.", "A outra parte vai com -ría.") },
          { tipo: "dialogo", l: [["Rosa", "Yo no compré boleta."], ["Teresa", "Ay, Rosa, entonces te ___."]], o: [m("tocó el carro"), m("quedaste por fuera"), m("pusiste de acuerdo")], k: 1, e: t("No está en el grupo que ganó.", "She is not in the winning group.", "Ela não está no grupo que ganhou.") },
          { tipo: "completa", p: "Si yo ___ ustedes, le daría una parte a Rosa. (ser)", k: ["fuera", "fuese"], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: t("fueron → …", "fueron → …", "fueron → …") },
          { tipo: "ordena", p: t("Rosa se ríe.", "If you gave me a wheel, I would be happy.", "Se me dessem uma roda, eu ficaria feliz."), k: ["Si me dieran una rueda, sería feliz.", "Sería feliz si me dieran una rueda."], x: ["darían", "soy"], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara».") },
          { tipo: "elige", p: "Al final, si nadie ___ más plata, se lo queda Camilo.", o: [m("ofrece"), m("ofreciera"), m("ofrecería")], k: 0, e: t("Es posible de verdad: «si» + presente.", "It is really possible: «si» + present.", "É possível de verdade: «si» + presente.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("No es verdad, pero imagínalo. Escribe la frase con «si».", "It isn't true, but imagine it. Write the sentence with «si».", "Não é verdade, mas imagine. Escreva a frase com «si»."),
        items: [
          { p: "No tengo tiempo; por eso no viajo.", k: ["Si tuviera tiempo, viajaría.", "Viajaría si tuviera tiempo.", "Si yo tuviera tiempo, viajaría."], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: m("Si tuviera…") },
          { p: "No soy rico; por eso no compro la casa.", k: ["Si fuera rico, compraría la casa.", "Compraría la casa si fuera rico.", "Si yo fuera rico, compraría la casa.", "Si fuera rica, compraría la casa."], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: m("Si fuera…") },
          { p: "No puedo salir; por eso no voy a la fiesta.", k: ["Si pudiera salir, iría a la fiesta.", "Iría a la fiesta si pudiera salir.", "Si pudiera, iría a la fiesta."], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: m("Si pudiera…") },
          { p: "No sé la respuesta; por eso no te la digo.", k: ["Si supiera la respuesta, te la diría.", "Te la diría si supiera la respuesta.", "Te diría la respuesta si la supiera.", "Si la supiera, te la diría."], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: m("Si supiera…") },
          { p: "No hace sol; por eso no salimos.", k: ["Si hiciera sol, saldríamos.", "Saldríamos si hiciera sol."], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: m("Si hiciera…") },
          { p: "Luis no viene; por eso no jugamos.", k: ["Si Luis viniera, jugaríamos.", "Jugaríamos si Luis viniera.", "Si viniera Luis, jugaríamos.", "Jugaríamos si viniera Luis."], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: m("Si Luis…") },
          { p: "No vivimos cerca; por eso no nos vemos.", k: ["Si viviéramos cerca, nos veríamos.", "Nos veríamos si viviéramos cerca."], e: t("Después de «si», para imaginar: «tuviera», «ganara».", "After «si», to imagine: «tuviera», «ganara».", "Depois de «si», para imaginar: «tuviera», «ganara»."), h: m("Si viviéramos…") },
          { p: "No hay cama; por eso no te quedas.", k: ["Si hubiera cama, te quedarías.", "Te quedarías si hubiera cama.", "Si hubiera una cama, te quedarías.", "Te quedarías si hubiera una cama."], e: t("haber: hubiera", "haber: hubiera", "haber: hubiera"), h: m("Si hubiera…") }
        ]
      }
    ],
    reto: {
      consigna: t("Tú y cinco compañeros ganan un solo viaje para dos personas. Escribe al grupo: qué harías tú y qué pasaría si nadie cediera. Pero uno ya hizo la maleta: contéstale. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You and five colleagues win one trip for two. Write to the group: what you would do and what would happen if nobody gave in. But one of them has already packed: answer them. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Você e cinco colegas ganham uma única viagem para duas pessoas. Escreva ao grupo: o que você faria e o que aconteceria se ninguém cedesse. Mas um deles já fez a mala: responda a ele. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Hola a todos. Si fuera por mí, …", "Si nadie cediera, …", "Y tú, que ya hiciste la maleta, …"],
      lista: [
        t("Dos frases con «si» + -ra.", "Two sentences with «si» + -ra.", "Duas frases com «si» + -ra."),
        t("Qué harías tú.", "What you would do.", "O que você faria."),
        t("Una respuesta al de la maleta.", "An answer to the one who packed.", "Uma resposta ao da mala.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
