/* Práctica autónoma · A2 · ¿Cómo es tu mejor amigo? (adultos, apoyo en inglés y portugués)
   Describir a una persona y su carácter: ser / estar / parecer + adjetivo, con repaso en espiral
   de lo/la/los/las, tener que, acabar de e ir a. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["a2-como-es-tu-mejor-amigo"] = {
    tematica: "presentaciones",
    objetivo: t("Describir a un amigo: cómo es, cómo está estos días y qué impresión da", "Describe a friend: what they are like, how they are these days and what impression they give", "Descrever um amigo: como ele é, como está estes dias e que impressão passa"),
    repaso: [
      t("Es alta. Tiene el pelo largo y rizado. Lleva gafas.", "She is tall. She has long curly hair. She wears glasses.", "Ela é alta. Tem o cabelo comprido e cacheado. Usa óculos."),
      t("Es conversadora, generosa y un poco desordenada.", "She is talkative, generous and a bit messy.", "Ela é conversadora, generosa e um pouco bagunceira."),
      t("Esta semana está nerviosa y cansada.", "This week she is nervous and tired.", "Esta semana ela está nervosa e cansada."),
      t("Parece seria, pero es muy divertida.", "She looks serious, but she is a lot of fun.", "Ela parece séria, mas é muito divertida."),
      t("trabajador · tranquilo · serio · simpático", "hard-working · calm · serious · nice", "trabalhador · calmo · sério · simpático")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con lo que significa.", "Match each word with its meaning.", "Ligue cada palavra ao seu significado."),
        pares: [
          ["conversador", t("habla mucho, con todos", "talkative", "conversador, fala muito")],
          ["generoso", t("da y comparte mucho", "generous", "generoso")],
          ["desordenado", t("sus cosas están por todas partes", "messy", "bagunceiro")],
          ["trabajador", t("trabaja mucho y bien", "hard-working", "trabalhador")],
          ["rizado", t("pelo con rizos", "curly", "cacheado")],
          ["lleva gafas", t("tiene gafas puestas", "wears glasses", "usa óculos")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("Toca la forma que va.", "Tap the form that fits.", "Toque a forma certa."),
        items: [
          { p: "Mi hermana ___ muy alta.", g: g("My sister is very tall.", "Minha irmã é muito alta."), o: ["es", "está"], k: 0,
            e: t("La estatura: cómo se ve, siempre → es.", "Height: how she looks, always → es.", "Altura: aparência, sempre → es."), h: t("¿siempre o ahora?", "always or now?", "sempre ou agora?") },
          { p: "Hoy ___ cansado: trabajé doce horas.", g: g("Today I am tired: I worked twelve hours.", "Hoje estou cansado: trabalhei doze horas."), o: ["soy", "estoy"], k: 1,
            e: t("Hoy + una razón: un estado → estoy.", "Today + a reason: a state → estoy.", "Hoje + um motivo: um estado → estoy."), h: t("mira «hoy»", "look at «hoy»", "olhe «hoy»") },
          { p: "No conozco a tu jefe, pero ___ serio.", g: g("I don’t know your boss, but he seems serious.", "Não conheço seu chefe, mas ele parece sério."), o: ["es", "parece"], k: 1,
            e: t("No lo conoces: es una impresión → parece.", "You don’t know him: an impression → parece.", "Você não o conhece: uma impressão → parece."), h: t("no lo conoces", "you don’t know him", "você não o conhece") },
          { p: "Mis abuelos ___ de Pasto.", g: g("My grandparents are from Pasto.", "Meus avós são de Pasto."), o: ["son", "están"], k: 0,
            e: t("Origen → ser: son de…", "Origin → ser: son de…", "Origem → ser: son de…"), h: t("el origen", "origin", "a origem") },
          { p: "¿Dónde ___ Daniela? —En el banco.", g: g("Where is Daniela? —At the bank.", "Onde está a Daniela? —No banco."), o: ["es", "está"], k: 1,
            e: t("Lugar → estar.", "Place → estar.", "Lugar → estar."), h: t("un lugar", "a place", "um lugar") },
          { p: "La película ___ aburrida: me dormí.", g: g("The film is boring: I fell asleep.", "O filme é chato: eu dormi."), o: ["es", "está"], k: 0,
            e: t("Ser aburrido = no entretiene.", "Ser aburrido = boring.", "Ser aburrido = chato."), h: t("cómo es la película", "how the film is", "como o filme é") },
          { p: "Mis amigos ___ muy divertidos: siempre nos reímos.", g: g("My friends are a lot of fun: we always laugh.", "Meus amigos são muito divertidos: sempre rimos."), o: ["son", "están"], k: 0,
            e: t("«Siempre»: carácter → son.", "«Always»: character → son.", "«Sempre»: jeito → son."), h: t("mira «siempre»", "look at «siempre»", "olhe «siempre»") },
          { p: "Camila no dice nada y mira al piso: ___ triste.", g: g("Camila says nothing and looks at the floor: she seems sad.", "Camila não diz nada e olha para o chão: parece triste."), o: ["parece", "es"], k: 0,
            e: t("Solo ves señales → parece.", "You only see signs → parece.", "Você só vê sinais → parece."), h: t("solo lo ves", "you only see it", "você só vê") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la palabra que falta.", "Write the missing word.", "Escreva a palavra que falta."),
        items: [
          { p: "Mi mejor amigo ___ el pelo corto.", g: g("My best friend has short hair.", "Meu melhor amigo tem o cabelo curto."), k: ["tiene"],
            e: t("El pelo va con tener.", "Hair goes with tener.", "O cabelo vai com tener."), h: t("verbo tener", "verb tener", "verbo tener") },
          { p: "Nosotros ___ contentos con la noticia.", g: g("We are happy about the news.", "Nós estamos contentes com a notícia."), k: ["estamos"],
            e: t("Un estado ahora, nosotros → estamos.", "A state now, we → estamos.", "Um estado agora, nós → estamos."), h: t("estar, nosotros", "estar, we", "estar, nós") },
          { p: "—¿Y las maletas? —Yo ___ llevo.", g: g("And the suitcases? —I’ll carry them.", "E as malas? —Eu levo."), k: ["las"],
            e: t("Las maletas → las.", "Las maletas → las.", "Las maletas → las."), h: t("femenino plural", "feminine plural", "feminino plural") },
          { p: "Acabo ___ llamar a Daniela.", g: g("I have just called Daniela.", "Acabei de ligar para a Daniela."), k: ["de"],
            e: t("acabar de + infinitivo.", "acabar de + infinitive.", "acabar de + infinitivo."), h: t("dos letras", "two letters", "duas letras") },
          { p: "Tu hermano ___ serio en la foto, pero es muy divertido.", g: g("Your brother looks serious in the photo, but he’s a lot of fun.", "Seu irmão parece sério na foto, mas é muito divertido."), k: ["parece"],
            e: t("La foto da una impresión → parece.", "The photo gives an impression → parece.", "A foto dá uma impressão → parece."), h: t("una impresión", "an impression", "uma impressão") },
          { p: "Mi papá ___ profesor de matemáticas.", g: g("My dad is a maths teacher.", "Meu pai é professor de matemática."), k: ["es"],
            e: t("Trabajo → ser.", "Job → ser.", "Trabalho → ser."), h: t("ser, él", "ser, he", "ser, ele") },
          { p: "¿Tú ___ listo? Ya nos vamos.", g: g("Are you ready? We are leaving now.", "Você está pronto? Já vamos."), k: ["estás", "estas"],
            e: t("Estar listo = preparado ahora.", "Estar listo = ready now.", "Estar listo = pronto agora."), h: t("estar, tú", "estar, you", "estar, você") },
          { p: "Mi hermana siempre ___ gafas grandes.", g: g("My sister always wears big glasses.", "Minha irmã sempre usa óculos grandes."), k: ["lleva"],
            e: t("llevar gafas.", "llevar gafas = to wear glasses.", "llevar gafas = usar óculos."), h: t("verbo llevar", "verb llevar", "verbo llevar") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la frase.", "Put the words in order.", "Coloque as palavras em ordem."),
        items: [
          { k: "Mi mejor amiga es muy divertida.", g: g("My best friend is a lot of fun.", "Minha melhor amiga é muito divertida."),
            e: t("Mi mejor amiga + es + muy divertida.", "Mi mejor amiga + es + muy divertida.", "Mi mejor amiga + es + muy divertida."), h: t("Empieza con Mi.", "Start with Mi.", "Comece com Mi.") },
          { k: "Hoy está nervioso porque tiene un examen.", g: g("Today he is nervous because he has an exam.", "Hoje ele está nervoso porque tem uma prova."),
            e: t("Hoy + está + nervioso + porque…", "Hoy + está + nervioso + porque…", "Hoy + está + nervioso + porque…"), h: t("Empieza con Hoy.", "Start with Hoy.", "Comece com Hoy.") },
          { k: "Parece serio, pero es simpático.", g: g("He looks serious, but he is nice.", "Ele parece sério, mas é simpático."),
            e: t("Parece… pero es…", "Parece… pero es…", "Parece… pero es…"), h: t("Empieza con Parece.", "Start with Parece.", "Comece com Parece.") },
          { k: "Tengo que estar en el aeropuerto a las cuatro.", g: g("I have to be at the airport at four.", "Tenho que estar no aeroporto às quatro."),
            e: t("Tengo que + estar…", "Tengo que + estar…", "Tengo que + estar…"), h: t("Empieza con Tengo.", "Start with Tengo.", "Comece com Tengo.") },
          { k: "Mis primos son de Cartagena.", g: g("My cousins are from Cartagena.", "Meus primos são de Cartagena."),
            e: t("Mis primos + son + de Cartagena.", "Mis primos + son + de Cartagena.", "Mis primos + son + de Cartagena."), h: t("Empieza con Mis.", "Start with Mis.", "Comece com Mis.") },
          { k: "Tiene el pelo largo y lleva gafas.", g: g("She has long hair and wears glasses.", "Ela tem o cabelo comprido e usa óculos."),
            e: t("Tiene el pelo… y lleva…", "Tiene el pelo… y lleva…", "Tiene el pelo… y lleva…"), h: t("Empieza con Tiene.", "Start with Tiene.", "Comece com Tiene.") },
          { k: "¿Dónde está Andrés?", g: g("Where is Andrés?", "Onde está o Andrés?"),
            e: t("¿Dónde + está + …?", "¿Dónde + está + …?", "¿Dónde + está + …?"), h: t("Empieza con ¿Dónde.", "Start with ¿Dónde.", "Comece com ¿Dónde.") },
          { k: "Acabo de llamar a mi mejor amiga.", g: g("I have just called my best friend.", "Acabei de ligar para minha melhor amiga."),
            e: t("Acabo de + llamar…", "Acabo de + llamar…", "Acabo de + llamar…"), h: t("Empieza con Acabo.", "Start with Acabo.", "Comece com Acabo.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Escribe la frase con es, está o parece.", "Rewrite with es, está or parece.", "Reescreva com es, está ou parece."),
        items: [
          { p: "Daniela · nerviosa · hoy → Daniela…", k: ["Daniela está nerviosa hoy.", "Hoy Daniela está nerviosa."],
            e: t("Hoy → está.", "Today → está.", "Hoje → está."), h: t("Daniela está…", "Daniela está…", "Daniela está…") },
          { p: "mi abuelo · muy generoso → Mi abuelo…", k: ["Mi abuelo es muy generoso."],
            e: t("Carácter → es.", "Character → es.", "Jeito de ser → es."), h: t("Mi abuelo es…", "Mi abuelo es…", "Mi abuelo es…") },
          { p: "la vecina nueva · simpática (no la conoces) → La vecina nueva…", k: ["La vecina nueva parece simpática."],
            e: t("Impresión → parece.", "Impression → parece.", "Impressão → parece."), h: t("La vecina nueva parece…", "La vecina nueva parece…", "La vecina nueva parece…") },
          { p: "los niños · aburridos · sin internet → Los niños…", k: ["Los niños están aburridos sin internet."],
            e: t("Sin ganas ahora → están aburridos.", "Bored now → están aburridos.", "Entediados agora → están aburridos."), h: t("Los niños están…", "Los niños están…", "Los niños están…") },
          { p: "mis primos · de Cartagena → Mis primos…", k: ["Mis primos son de Cartagena."],
            e: t("Origen → son de…", "Origin → son de…", "Origem → son de…"), h: t("Mis primos son…", "Mis primos son…", "Mis primos son…") },
          { p: "(nosotros) · cansados · después del viaje → Estamos…", k: ["Estamos cansados después del viaje."],
            e: t("Un estado después del viaje → estamos.", "A state after the trip → estamos.", "Um estado depois da viagem → estamos."), h: t("Estamos cansados…", "Estamos cansados…", "Estamos cansados…") },
          { p: "tu jefa · seria (no la conoces) → Tu jefa…", k: ["Tu jefa parece seria."],
            e: t("Impresión → parece.", "Impression → parece.", "Impressão → parece."), h: t("Tu jefa parece…", "Tu jefa parece…", "Tu jefa parece…") },
          { p: "mi mejor amigo · muy alto → Mi mejor amigo…", k: ["Mi mejor amigo es muy alto."],
            e: t("Estatura → es.", "Height → es.", "Altura → es."), h: t("Mi mejor amigo es…", "Mi mejor amigo es…", "Mi mejor amigo es…") },
          { p: "¿dónde · (tú)? → ¿Dónde…?", k: ["¿Dónde estás?"],
            e: t("Lugar → estás.", "Place → estás.", "Lugar → estás."), h: t("¿Dónde estás?", "¿Dónde estás?", "¿Dónde estás?") },
          { p: "Lucía · divertida · pero hoy aburrida → Lucía es divertida, pero hoy…", k: ["Lucía es divertida, pero hoy está aburrida."],
            e: t("Carácter → es; hoy → está.", "Character → es; today → está.", "Jeito → es; hoje → está."), h: t("…pero hoy está aburrida.", "…pero hoy está aburrida.", "…pero hoy está aburrida.") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe el retrato de tu mejor amigo o amiga: cómo es, cómo está estos días y qué impresión da.", "Write a portrait of your best friend: what they are like, how they are these days and what impression they give.", "Escreva o retrato do seu melhor amigo ou amiga: como é, como está estes dias e que impressão passa."),
      ruta: ["Mi mejor amigo se llama…", "Es… y un poco…", "Tiene el pelo… / Lleva…", "Esta semana está… porque…", "Parece…, pero es…"],
      lista: [
        t("Usa es / son con dos adjetivos de carácter o físico.", "It uses es / son with two adjectives of character or looks.", "Usa es / son com dois adjetivos de jeito ou aparência."),
        t("Usa está / están para cómo está estos días.", "It uses está / están for how the person is these days.", "Usa está / están para como a pessoa está estes dias."),
        t("Usa parece una vez.", "It uses parece once.", "Usa parece uma vez."),
        t("Tiene una razón (porque) o un contraste (pero).", "It has a reason (porque) or a contrast (pero).", "Tem um motivo (porque) ou um contraste (pero).")
      ],
      min: 3, max: 5, unidad: "frases"
    }
  };
})();
