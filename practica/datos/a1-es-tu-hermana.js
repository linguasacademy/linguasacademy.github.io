/* Práctica autónoma · A1 · ¿Es tu hermana? (adultos · Base P4 posesivos) · estilo libro (dic. 2026)
   Crucigrama de la familia, empareja (de quién es → su, sus), mezcla de foto / sí o no / chat / armar, transforma (de «yo» a «ella») y reto. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };
  var U = function (id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=400&h=400&q=60"; };
  var F = { celular: U("1758102776704-8389e082e035"), pared: U("1781208745207-e8a4c9985de7"), campo: U("1655070748916-75871ab03c87") };
  var A = {
    celular: t("Dos mujeres miran un celular", "Two women looking at a phone", "Duas mulheres olham um celular"),
    pared: t("Una pared llena de fotos con marco", "A wall full of framed photos", "Uma parede cheia de fotos com moldura"),
    campo: t("Una familia grande en el campo", "A big family in the countryside", "Uma família grande no campo")
  };
  var V = function (s) { var o = [s, s.replace(/[.]$/, "")]; return o.filter(function (x, i) { return o.indexOf(x) === i; }); };

  (window.PRACTICA = window.PRACTICA || {})["a1-es-tu-hermana"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "familia",
    objetivo: t("Al terminar, podrás decir de quién es algo y presentar a tu familia con mi, tu, su y nuestro.", "By the end, you'll be able to say whose something is and introduce your family with mi, tu, su and nuestro.", "Ao terminar, você conseguirá dizer de quem é algo e apresentar a sua família com mi, tu, su e nuestro."),
    repaso: [
      t("mi hermano, mis hermanos", "my brother, my brothers", "o meu irmão, os meus irmãos"),
      t("tu mamá, tus papás", "your mum, your parents", "a sua mãe, os seus pais"),
      t("la casa de Laura = su casa", "Laura's house = her house", "a casa da Laura = a casa dela"),
      t("nuestro perro, nuestra casa", "our dog, our house", "o nosso cachorro, a nossa casa"),
      t("¿Quién es? Es mi prima.", "Who is she? She's my cousin.", "Quem é? É a minha prima.")
    ],
    ejercicios: [
      {
        tipo: "crucigrama",
        consigna: t("Completa el crucigrama de la familia.", "Complete the family crossword.", "Complete as palavras cruzadas da família."),
        items: [
          { k: "abuela", c: "La mamá de tu mamá." },
          { k: "tio", c: "El hermano de tu papá." },
          { k: "prima", c: "La hija de tu tía." },
          { k: "nieto", c: "El hijo de tu hijo." },
          { k: "hermana", c: "La otra hija de tus papás." },
          { k: "esposo", c: "Ana es la esposa; Juan es el…" },
          { k: "papas", c: "Tu papá y tu mamá: tus…" },
          { k: "perro", c: "El animal de la casa." }
        ]
      },
      {
        tipo: "empareja",
        consigna: t("¿De quién es? Une las dos formas de decirlo.", "Whose is it? Match the two ways of saying it.", "De quem é? Una as duas formas de dizer."),
        pares: [
          ["la casa de Laura", m("su casa")],
          ["los hijos de Laura", m("sus hijos")],
          ["mi familia y yo tenemos una casa", m("nuestra casa")],
          ["mi hermano y yo tenemos primos", m("nuestros primos")],
          ["yo tengo un perro", m("mi perro")],
          ["tú tienes dos hermanas", m("tus hermanas")]
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Mira, toca y arma.", "Look, tap and build.", "Olhe, toque e monte."),
        items: [
          { tipo: "vf", f: F.celular, alt: A.celular, p: "Las dos mujeres miran un celular.", k: 0, e: t("Sí: miran el celular.", "Yes: they are looking at the phone.", "Sim: olham o celular.") },
          { tipo: "dialogo", l: [["Andrés", "¿Quién es la persona de la foto?"], ["Camila", "Es ___ prima Laura."]], o: [m("mis"), m("mi"), m("sus")], k: 1, e: t("Una prima: mi prima.", "One cousin: mi prima.", "Uma prima: mi prima.") },
          { tipo: "foto", p: "Aquí está toda la familia: abuelos, hijos y nietos.", f: [F.pared, F.celular, F.campo], alt: [A.pared, A.celular, A.campo], k: 2, e: t("Es la familia grande en el campo.", "It is the big family in the countryside.", "É a família grande no campo.") },
          { tipo: "ordena", p: t("Di cómo se llaman tus papás: Rosa y Luis.", "Say your parents' names: Rosa and Luis.", "Diga como se chamam os seus pais: Rosa e Luis."), k: ["Mis papás se llaman Rosa y Luis.", "Mis papás se llaman Luis y Rosa."], x: ["mi", "llama"], e: t("Dos personas: mis papás se llaman.", "Two people: mis papás se llaman.", "Duas pessoas: mis papás se llaman.") },
          { tipo: "dialogo", l: [["Andrés", "¿Laura tiene hijos? ¿Cómo se llaman?"], ["Camila", "Sí. ___ hijos se llaman Pablo y Sofía."]], o: [m("Sus"), m("Su"), m("Mis")], k: 0, e: t("Los hijos de Laura: sus hijos.", "Laura's children: sus hijos.", "Os filhos da Laura: sus hijos.") },
          { tipo: "vf", f: F.pared, alt: A.pared, p: "En la pared hay una sola foto.", k: 1, e: t("No: hay muchas fotos.", "No: there are many photos.", "Não: há muitas fotos.") },
          { tipo: "ordena", p: t("Tú y tu hermano tienen un perro: Max.", "You and your brother have a dog: Max.", "Você e o seu irmão têm um cachorro: Max."), k: "Nuestro perro se llama Max.", x: ["nuestra", "sus"], e: t("El perro: nuestro perro.", "El perro: nuestro perro.", "El perro: nuestro perro.") },
          { tipo: "dialogo", l: [["Camila", "Aquí están mis papás. ¿Y tus papás?"], ["Andrés", "___ papás viven en Cali."]], o: [m("Tus"), m("Mi"), m("Mis")], k: 2, e: t("Habla Andrés de sus papás: mis papás.", "Andrés talks about his parents: mis papás.", "O Andrés fala dos pais dele: mis papás.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Habla Camila. Ahora di lo mismo de ella: cambia mi por su.", "Camila is speaking. Now say the same about her: change mi to su.", "A Camila fala. Agora diga o mesmo sobre ela: troque mi por su."),
        items: [
          { p: "Mi prima se llama Laura.", k: V("Su prima se llama Laura."), e: t("mi → su", "mi → su", "mi → su"), h: t("Su prima…", "Su prima…", "Su prima…") },
          { p: "Mis papás se llaman Rosa y Luis.", k: V("Sus papás se llaman Rosa y Luis."), e: t("mis → sus", "mis → sus", "mis → sus"), h: t("Sus…", "Sus…", "Sus…") },
          { p: "Mi hermano se llama Juan.", k: V("Su hermano se llama Juan."), e: t("mi → su", "mi → su", "mi → su"), h: t("Su…", "Su…", "Su…") },
          { p: "Mis abuelos tienen siete hijos.", k: V("Sus abuelos tienen siete hijos."), e: t("mis → sus", "mis → sus", "mis → sus"), h: t("Sus…", "Sus…", "Sus…") },
          { p: "Mi perro se llama Max.", k: V("Su perro se llama Max."), e: t("mi → su", "mi → su", "mi → su"), h: t("Su…", "Su…", "Su…") },
          { p: "Mis primas viven en Cali.", k: V("Sus primas viven en Cali."), e: t("mis → sus", "mis → sus", "mis → sus"), h: t("Sus…", "Sus…", "Sus…") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo mira una foto de tu familia en tu celular. Escribe quién es cada persona. Pero en la foto no están tus papás: di con quién viven o cómo se llaman. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "A friend looks at a photo of your family on your phone. Write who each person is. But your parents are not in the photo: say who they live with or what their names are. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "Um amigo olha uma foto da sua família no seu celular. Escreva quem é cada pessoa. Mas os seus pais não estão na foto: diga com quem eles moram ou como se chamam. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Es mi… Se llama…", "Su… se llama…", "Mis papás…"],
      lista: [
        t("Dos personas con mi o mis.", "Two people with mi or mis.", "Duas pessoas com mi ou mis."),
        t("Algo de otra persona con su o sus.", "Something about another person with su or sus.", "Algo de outra pessoa com su ou sus."),
        t("Dónde están o cómo se llaman tus papás.", "Where your parents are or what they are called.", "Onde estão ou como se chamam os seus pais.")
      ],
      min: 2, max: 3, unidad: "frases"
    }
  };
})();
