/* Práctica autónoma · A2 · Las llaves del apartamento (adultos · S13 arrendar: preguntar por el arriendo, los servicios y las reglas; una habitación en una casa compartida) · estilo libro (dic. 2026)
   Crucigrama de la casa, clasifica (dinero / casa / reglas), mezcla de elegir / chat / armar, transforma (de la nota a la pregunta) y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var EST = t("Cómo está algo ahora (amoblado, incluido, disponible): con «estar».", "How something is now (furnished, included, available): with «estar».", "Como algo está agora (mobiliado, incluído, disponível): com «estar».");
  var SEP = t("Regla general, sin decir quién: «se puede» + infinitivo.", "A general rule, without saying who: «se puede» + infinitive.", "Regra geral, sem dizer quem: «se puede» + infinitivo.");
  var QUE = t("Para decir dónde está un lugar, en Colombia se usa mucho «queda».", "To say where a place is, in Colombia people often use «queda».", "Para dizer onde fica um lugar, na Colômbia se usa muito «queda».");
  var TIE = t("Lo que el lugar trae: «tiene». Lo que existe en un sitio: «hay».", "What the place comes with: «tiene». What exists somewhere: «hay».", "O que o lugar traz: «tiene». O que existe num lugar: «hay».");
  var CUE = t("El precio: «¿Cuánto cuesta…?» y «Cuesta… al mes».", "The price: «¿Cuánto cuesta…?» and «Cuesta… al mes».", "O preço: «¿Cuánto cuesta…?» e «Cuesta… al mes».");
  var DIN = t("Habla de lo que pagas.", "It is about what you pay.", "Fala do que você paga.");
  var CAS = t("Describe cómo es el lugar.", "It describes what the place is like.", "Descreve como é o lugar.");
  var REG = t("Dice lo que se puede o no se puede hacer.", "It says what is or is not allowed.", "Diz o que pode ou não pode ser feito.");

  (window.PRACTICA = window.PRACTICA || {})["a2-las-llaves-del-apartamento"] = {
    repasoTipo: "huecos",
    estilo: "libro",
    tematica: "casa",
    objetivo: t("Al terminar, podrás preguntar por un lugar para arrendar (precio, servicios, muebles y reglas) y decidir si te sirve.", "By the end, you'll be able to ask about a place to rent (price, bills, furniture and rules) and decide whether it suits you.", "Ao terminar, você conseguirá perguntar sobre um lugar para alugar (preço, contas, móveis e regras) e decidir se serve para você."),
    repaso: [
      t("¿Cuánto cuesta el arriendo de la habitación?", "How much is the rent for the room?", "Quanto custa o aluguel do quarto?"),
      t("Los servicios están incluidos.", "Bills are included.", "As contas estão incluídas."),
      t("La habitación está amoblada y tiene escritorio.", "The room is furnished and has a desk.", "O quarto está mobiliado e tem escrivaninha."),
      t("No se puede hacer fiestas en la casa.", "Parties are not allowed in the house.", "Não se pode fazer festas na casa."),
      t("La casa queda cerca de la universidad.", "The house is near the university.", "A casa fica perto da universidade.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la casa.", "Complete the house crossword.", "Complete as palavras cruzadas da casa."),
        items: [
          { k: "arriendo", c: "El dinero que pagas cada mes por vivir en un lugar." },
          { k: "nevera", c: "Ahí guardas la comida fría." },
          { k: "lavadora", c: "La máquina que lava la ropa." },
          { k: "ascensor", c: "Sube y baja a las personas en un edificio." },
          { k: "portero", c: "La persona que cuida la entrada del edificio." },
          { k: "mascota", c: "Un animal que vive contigo." },
          { k: "contrato", c: "El papel que firman el dueño y el inquilino." },
          { k: "estufa", c: "Ahí cocinas." }
        ]
      },
      {
        tipo: "clasifica",
        consigna: t("Una estudiante arrienda una habitación. ¿De qué habla cada frase? Ponla en su grupo.", "A student rents out a room. What is each sentence about? Put it in its group.", "Uma estudante aluga um quarto. De que fala cada frase? Coloque-a no seu grupo."),
        grupos: [t("el dinero", "money", "o dinheiro"), t("la casa", "the house", "a casa"), t("las reglas", "the rules", "as regras")],
        items: [
          { p: "El arriendo cuesta seiscientos mil pesos al mes.", k: 0, e: DIN },
          { p: "La habitación tiene una ventana grande.", k: 1, e: CAS },
          { p: "No se puede cocinar después de las diez.", k: 2, e: REG },
          { p: "El depósito es de cien mil pesos.", k: 0, e: DIN },
          { p: "Se puede invitar amigos los sábados.", k: 2, e: REG },
          { p: "La casa queda cerca de la universidad.", k: 1, e: CAS },
          { p: "El internet se paga aparte.", k: 0, e: DIN },
          { p: "El baño está al lado de la cocina.", k: 1, e: CAS },
          { p: "La basura se saca los lunes.", k: 2, e: REG }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Lee, elige y arma.", "Read, choose and build.", "Leia, escolha e monte."),
        items: [
          { tipo: "elige", p: "La habitación ___ amoblada.", o: [m("tiene"), m("está"), m("hay")], k: 1, e: EST },
          { tipo: "dialogo", l: [["A", "¿Se puede tener mascotas?"], ["B", "Gatos sí, pero no se ___ tener perros."]], o: ["puede", m("puedo"), m("puedes")], k: 0, e: SEP },
          { tipo: "ordena", k: ["Los servicios están incluidos en el arriendo", "En el arriendo están incluidos los servicios"], x: ["son", "es"], p: t("Explicas que no pagas el agua ni la luz aparte.", "You explain that you don't pay water or electricity separately.", "Você explica que não paga a água nem a luz à parte."), e: EST },
          { tipo: "elige", p: "La casa ___ cerca de una estación de bus.", o: ["cuesta", m("tiene"), m("queda")], k: 2, e: QUE },
          { tipo: "dialogo", l: [["A", "¿La casa ___ lavadora?"], ["B", "Sí, está al lado de la cocina."]], o: ["está", m("tiene"), m("queda")], k: 1, e: TIE },
          { tipo: "elige", p: "¿Cuánto cuesta la habitación ___ mes?", o: ["al", m("en"), m("de")], k: 0, e: CUE },
          { tipo: "ordena", k: ["No se puede hacer fiestas en la casa", "En la casa no se puede hacer fiestas"], x: ["puedo", "hace"], p: t("Lees la regla más importante de la casa.", "You read the most important house rule.", "Você lê a regra mais importante da casa."), e: SEP },
          { tipo: "dialogo", l: [["A", "¿Qué hay en la cocina?"], ["B", "___ una nevera y una estufa de gas."]], o: ["Está", m("Queda"), m("Hay")], k: 2, e: TIE },
          { tipo: "elige", p: "El agua y la luz ___ incluidas.", o: ["son", m("están"), m("tienen")], k: 1, e: EST }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Quieres saber esto de una habitación. Escribe la pregunta completa.", "You want to know this about a room. Write the full question.", "Você quer saber isto sobre um quarto. Escreva a pergunta completa."),
        items: [
          { p: "el precio del arriendo", k: ["¿Cuánto cuesta el arriendo?", "Cuánto cuesta el arriendo?", "Cuánto cuesta el arriendo", "¿Cuánto cuesta el arriendo al mes?", "Cuánto cuesta el arriendo al mes", "¿Cuánto es el arriendo?", "¿Cuánto vale el arriendo?"], e: CUE },
          { p: "servicios: ¿incluidos?", k: ["¿Los servicios están incluidos?", "Los servicios están incluidos?", "Los servicios están incluidos", "¿Están incluidos los servicios?", "¿Están los servicios incluidos?", "Están incluidos los servicios"], e: EST },
          { p: "habitación: ¿amoblada?", k: ["¿La habitación está amoblada?", "La habitación está amoblada?", "La habitación está amoblada", "¿Está amoblada la habitación?", "Está amoblada la habitación", "¿Está amoblada?", "Está amoblada"], e: EST },
          { p: "fiestas: ¿sí o no?", k: ["¿Se puede hacer fiestas?", "Se puede hacer fiestas?", "Se puede hacer fiestas", "¿Se pueden hacer fiestas?", "Se pueden hacer fiestas", "¿Puedo hacer fiestas?", "Puedo hacer fiestas"], e: SEP },
          { p: "escritorio: ¿sí o no?", k: ["¿La habitación tiene escritorio?", "La habitación tiene escritorio?", "La habitación tiene escritorio", "¿Tiene escritorio?", "Tiene escritorio", "¿Tiene escritorio la habitación?", "¿Hay escritorio?", "Hay escritorio", "¿Hay escritorio en la habitación?", "Hay escritorio en la habitación"], e: TIE },
          { p: "el lugar de la casa", k: ["¿Dónde queda la casa?", "¿En dónde queda la casa?", "¿Dónde queda la habitación?", "¿Dónde está la habitación?", "Dónde queda la casa?", "Dónde queda la casa", "¿Dónde queda?", "Dónde queda", "¿Dónde está la casa?", "Dónde está la casa"], e: QUE },
          { p: "cocinar de noche: ¿sí o no?", k: ["¿Se puede cocinar de noche?", "¿Puedo cocinar por la noche?", "¿Puedo cocinar en la noche?", "Se puede cocinar de noche?", "Se puede cocinar de noche", "¿Se puede cocinar por la noche?", "Se puede cocinar por la noche", "¿Se puede cocinar en la noche?", "Se puede cocinar en la noche", "¿Puedo cocinar de noche?", "Puedo cocinar de noche"], e: SEP },
          { p: "el precio del depósito", k: ["¿Cuánto cuesta el depósito?", "¿Cuánto vale el depósito?", "Cuánto cuesta el depósito?", "Cuánto cuesta el depósito", "¿De cuánto es el depósito?", "De cuánto es el depósito", "¿Cuánto es el depósito?", "Cuánto es el depósito"], e: CUE }
        ]
      }
    ],
    reto: {
      consigna: t("Vas a estudiar seis meses en otra ciudad y viste este aviso: «Se arrienda habitación en casa compartida». Escribe un mensaje a la dueña: di quién eres, haz tres preguntas (precio, servicios, reglas) y cuenta algo de ti. ¡Ups! Ella responde: «La habitación no tiene escritorio». Dile si te sirve o no, y por qué. Después, dilo en voz alta sin leer, como una nota de voz. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "You are going to study for six months in another city and you saw this ad: «Se arrienda habitación en casa compartida». Write a message to the owner: say who you are, ask three questions (price, bills, rules) and say something about yourself. Oops! She replies: «La habitación no tiene escritorio». Tell her whether it suits you or not, and why. Then say it aloud without reading, like a voice note. If this is homework from your teacher, you can record yourself when you hand it in, or hand it in without audio.", "Você vai estudar seis meses em outra cidade e viu este anúncio: «Se arrienda habitación en casa compartida». Escreva uma mensagem à proprietária: diga quem você é, faça três perguntas (preço, contas, regras) e conte algo sobre você. Ops! Ela responde: «La habitación no tiene escritorio». Diga se serve ou não para você, e por quê. Depois, diga em voz alta sem ler, como um áudio. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Buenas tardes. Me llamo… y busco…", "¿Cuánto cuesta…? ¿Los servicios…?", "¿Se puede…?", "Me sirve / No me sirve porque…"],
      lista: [
        t("Digo quién soy y qué busco.", "I say who I am and what I am looking for.", "Digo quem sou e o que procuro."),
        t("Pregunto el precio y los servicios.", "I ask about the price and the bills.", "Pergunto o preço e as contas."),
        t("Pregunto una regla con «¿se puede…?».", "I ask about a rule with «¿se puede…?».", "Pergunto uma regra com «¿se puede…?»."),
        t("Digo si me sirve y por qué.", "I say whether it suits me and why.", "Digo se serve para mim e por quê.")
      ],
      min: 3, max: 6, unidad: "frases"
    }
  };
})();
