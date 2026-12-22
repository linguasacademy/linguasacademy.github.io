/* Práctica autónoma · C2 · Oro parece (adultos · G41 doble sentido: calambur, polisemia, homonimia y ambigüedad sintáctica; titulares y avisos de un periódico de barrio) · estilo libro (dic. 2026)
   Empareja (una palabra, dos sentidos), clasifica (palabra / construcción / sonido), mezcla de elegir / chat / armar, transforma (una sola lectura) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var PAL = t("La ambigüedad está en una palabra con dos sentidos.", "The ambiguity lies in one word with two meanings.", "A ambiguidade está numa palavra com dois sentidos.");
  var CON = t("La ambigüedad está en el orden: no se sabe a qué palabra se une el complemento.", "The ambiguity lies in the word order: it is unclear which word the complement attaches to.", "A ambiguidade está na ordem: não se sabe a que palavra o complemento se liga.");
  var SON = t("Es un calambur: la respuesta aparece al unir o separar las sílabas.", "It is a calambur: the answer appears when you join or split the syllables.", "É um calembur: a resposta aparece ao juntar ou separar as sílabas.");
  var FIG = t("Es sentido figurado: las palabras no dicen lo que dicen una por una.", "It is figurative: the words do not mean what they say one by one.", "É sentido figurado: as palavras não dizem o que dizem uma a uma.");
  var HOM = t("Son dos palabras distintas que suenan y se escriben igual.", "They are two different words that sound and are spelt the same.", "São duas palavras diferentes que soam e se escrevem igual.");
  var POS = t("«Su» puede ser de él, de ella, de usted o de ellos: hay que nombrar al dueño.", "«Su» can mean his, her, your or their: you have to name the owner.", "«Su» pode ser dele, dela, seu ou deles: é preciso nomear o dono.");
  var REC = t("Cuando es a propósito, el doble sentido es un recurso para atraer al lector.", "When it is deliberate, a double meaning is a device to attract the reader.", "Quando é de propósito, o duplo sentido é um recurso para atrair o leitor.");
  var ORD = t("Acerca el complemento a la palabra que modifica, o cambia el orden.", "Move the complement next to the word it modifies, or change the order.", "Aproxime o complemento da palavra que ele modifica, ou mude a ordem.");

  (window.PRACTICA = window.PRACTICA || {})["c2-oro-parece"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "opiniones",
    objetivo: t("Al terminar, podrás reconocer por qué una frase tiene dos lecturas y reescribirla para que solo tenga una.", "By the end, you'll be able to recognise why a sentence has two readings and rewrite it so that it has only one.", "Ao terminar, você conseguirá reconhecer por que uma frase tem duas leituras e reescrevê-la para que tenha só uma."),
    repaso: [
      t("Un aviso ambiguo tiene dos lecturas.", "An ambiguous notice has two readings.", "Um aviso ambíguo tem duas leituras."),
      t("El calambur esconde la respuesta en el sonido.", "A calambur hides the answer in the sound.", "O calembur esconde a resposta no som."),
      t("Cambia el orden para deshacer la ambigüedad.", "Change the order to undo the ambiguity.", "Mude a ordem para desfazer a ambiguidade."),
      t("Me dejó plantado es sentido figurado.", "«Me dejó plantado» is figurative.", "«Me dejó plantado» é sentido figurado.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Una palabra, dos sentidos. Une cada palabra con sus dos sentidos.", "One word, two meanings. Match each word with its two meanings.", "Uma palavra, dois sentidos. Ligue cada palavra aos seus dois sentidos."),
        pares: [
          ["la muñeca", m("juguete, o parte del brazo")],
          ["el gato", m("animal, o herramienta para levantar un carro")],
          ["la cola", m("fila de gente, o parte de un animal")],
          ["la carta", m("mensaje en papel, o lista de platos")],
          ["la copa", m("vaso con pie, o parte alta de un árbol")],
          ["la pila", m("batería pequeña, o montón de cosas")],
          ["la hoja", m("parte de una planta, o lámina de papel")],
          ["la bolsa", m("saco para llevar cosas, o mercado de valores")]
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Titulares, avisos y adivinanzas del periódico del barrio. ¿De dónde sale el doble sentido? Ponlo en su grupo.", "Headlines, notices and riddles from the neighbourhood paper. Where does the double meaning come from? Put it in its group.", "Manchetes, avisos e adivinhas do jornal do bairro. De onde vem o duplo sentido? Coloque no seu grupo."),
        grupos: [t("una palabra", "one word", "uma palavra"), t("la construcción", "the construction", "a construção"), t("el sonido", "the sound", "o som")],
        items: [
          { p: "Vendo bicicleta para niña en buen estado.", k: 1, e: CON },
          { p: "Se perdió la muñeca de la bailarina.", k: 0, e: PAL },
          { p: "Blanca por dentro, verde por fuera: si quieres que te lo diga, espera.", k: 2, e: SON },
          { p: "El ministro habló de la crisis en el avión.", k: 1, e: CON },
          { p: "Ya ves, ya ves, tan claro que es.", k: 2, e: SON },
          { p: "El gato estaba debajo del carro.", k: 0, e: PAL },
          { p: "Detuvieron al ladrón del banco con un cuchillo.", k: 1, e: CON },
          { p: "En la mesa quedó la carta.", k: 0, e: PAL },
          { p: "Este banco está ocupado por un padre y por un hijo: el hijo ya te lo he dicho.", k: 2, e: SON }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, elige y arma.", "Read, choose and build.", "Leia, escolha e monte."),
        items: [
          { tipo: "elige", p: "«La dejaron plantada» quiere decir que ___.", o: ["no fueron a la cita", m("le dieron una planta"), m("la sembraron ayer")], k: 0, e: FIG },
          { tipo: "dialogo", l: [["A", "¿Viste a Carla?"], ["B", "Sí, la vi ___ del banco: yo entraba y ella ya se iba."]], o: ["cuando ella salía", m("saliendo los dos"), m("al salir yo")], k: 0, e: ORD },
          { tipo: "ordena", k: "Vendo bicicleta en buen estado para niña", x: ["de", "con"], p: t("Lo que está en buen estado es la bicicleta.", "What is in good condition is the bicycle.", "O que está em bom estado é a bicicleta."), e: ORD },
          { tipo: "elige", p: "En «si quieres que te lo diga, espera», la respuesta sale por ___.", o: ["polisemia", m("calambur"), m("homonimia")], k: 1, e: SON },
          { tipo: "dialogo", l: [["A", "Titular: «Hallan a un hombre dormido en su casa». ¿La casa de quién?"], ["B", "No se sabe: el problema está en ___."]], o: ["«hallan»", m("«dormido»"), m("«su»")], k: 2, e: POS },
          { tipo: "elige", p: "«Nada» (de nadar) y «nada» (ninguna cosa) son ___.", o: ["homónimos", m("sinónimos"), m("antónimos")], k: 0, e: HOM },
          { tipo: "ordena", k: "El ministro habló en el avión de la crisis", x: ["sobre", "desde"], p: t("La crisis no es del avión: el ministro iba en el avión cuando habló.", "The crisis is not the plane's: the minister was on the plane when he spoke.", "A crise não é do avião: o ministro estava no avião quando falou."), e: ORD },
          { tipo: "elige", p: "Un titular ambiguo a propósito busca ___.", o: ["informar mejor", m("llamar la atención"), m("ahorrar palabras")], k: 1, e: REC }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Reescribe la frase para que solo tenga una lectura. Empieza con las palabras que están entre paréntesis.", "Rewrite the sentence so that it has only one reading. Start with the words in brackets.", "Reescreva a frase para que tenha só uma leitura. Comece com as palavras entre parênteses."),
        items: [
          { p: "Vi a tu prima saliendo del cine. (Cuando yo salía…)", k: ["Cuando yo salía del cine, vi a tu prima.", "Cuando yo salía del cine, vi a tu prima", "Cuando yo salía del cine vi a tu prima.", "Cuando yo salía del cine vi a tu prima", "Cuando yo salia del cine vi a tu prima", "Cuando yo salia del cine, vi a tu prima"], e: ORD },
          { p: "Vendo cama para niño de madera. (Vendo cama de…)", k: ["Vendo cama de madera para niño.", "Vendo cama de madera para niño", "Vendo cama de madera para nino"], e: ORD },
          { p: "Se alquila apartamento a estudiante con balcón. (Se alquila apartamento con…)", k: ["Se alquila apartamento con balcón a estudiante.", "Se alquila apartamento con balcón a estudiante", "Se alquila apartamento con balcon a estudiante", "Se alquila apartamento con balcón a un estudiante.", "Se alquila apartamento con balcón a un estudiante", "Se alquila apartamento con balcón para estudiante.", "Se alquila apartamento con balcón para estudiante"], e: ORD },
          { p: "Hablaron del partido en la oficina. (En la oficina…)", k: ["En la oficina, hablaron del partido.", "En la oficina, hablaron del partido", "En la oficina hablaron del partido.", "En la oficina hablaron del partido"], e: ORD },
          { p: "Recibió a los invitados en pantuflas. (Estaba en pantuflas cuando…)", k: ["Estaba en pantuflas cuando recibió a los invitados.", "Estaba en pantuflas cuando recibió a los invitados", "Estaba en pantuflas cuando recibio a los invitados"], e: ORD },
          { p: "Regalo gatos a familias sin vacunar. (Regalo gatos sin…)", k: ["Regalo gatos sin vacunar a familias.", "Regalo gatos sin vacunar a familias", "Regalo gatos sin vacunar a las familias.", "Regalo gatos sin vacunar a las familias"], e: ORD },
          { p: "Ana quiere más a su perro que Luis. (Ana quiere a su perro más que a…)", k: ["Ana quiere a su perro más que a Luis.", "Ana quiere a su perro más que a Luis", "Ana quiere a su perro mas que a Luis"], e: ORD },
          { p: "El banco está roto. (El banco del parque…)", k: ["El banco del parque está roto.", "El banco del parque está roto", "El banco del parque esta roto"], e: PAL }
        ]
      }
    ],
    reto: {
      consigna: t("El periódico de tu barrio publicó este titular: «Vecinos piden al alcalde que no cierre la calle con carteles». Escribe una carta al director: cita el titular, explica las dos lecturas, di qué consecuencia tendría cada una y propón dos titulares claros, uno para cada lectura. ¡Ups! El director te responde: «Fue a propósito: así nos leen más». Añade un párrafo: ¿le das la razón? Para terminar, lee tu carta en voz alta. Si es una tarea de tu profe, grábala al entregar.", "Your neighbourhood paper ran this headline: «Vecinos piden al alcalde que no cierre la calle con carteles». Write a letter to the editor: quote the headline, explain the two readings, say what consequence each would have and suggest two clear headlines, one for each reading. Oops! The editor replies: «Fue a propósito: así nos leen más». Add a paragraph: do you agree with him? To finish, read your letter aloud. If your teacher assigned it, record it when you hand it in.", "O jornal do seu bairro publicou esta manchete: «Vecinos piden al alcalde que no cierre la calle con carteles». Escreva uma carta ao diretor: cite a manchete, explique as duas leituras, diga que consequência teria cada uma e proponha duas manchetes claras, uma para cada leitura. Ops! O diretor responde: «Fue a propósito: así nos leen más». Acrescente um parágrafo: você lhe dá razão? Para terminar, leia a sua carta em voz alta. Se for uma tarefa do seu professor, grave ao entregar."),
      ruta: ["Señor director: Leí el titular ___.", "Por un lado, puede entenderse que ___; por otro, que ___.", "Propongo ___ o bien ___.", "En cuanto a su respuesta, ___."],
      lista: [
        t("Cito el titular y explico sus dos lecturas.", "I quote the headline and explain its two readings.", "Cito a manchete e explico as duas leituras."),
        t("Digo de dónde sale la ambigüedad: una palabra o el orden.", "I say where the ambiguity comes from: a word or the order.", "Digo de onde vem a ambiguidade: uma palavra ou a ordem."),
        t("Propongo dos titulares que solo se leen de una manera.", "I suggest two headlines that can only be read one way.", "Proponho duas manchetes que só se leem de uma maneira."),
        t("Respondo al director con un argumento, no solo con una opinión.", "I answer the editor with an argument, not just an opinion.", "Respondo ao diretor com um argumento, não só com uma opinião.")
      ],
      min: 150, max: 220, unidad: "palabras"
    }
  };
})();
