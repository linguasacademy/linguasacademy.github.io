/* Práctica autónoma · B2 · Si el bosque hablara (adultos, apoyo en inglés)
   Problemas y soluciones del bosque tropical: hipótesis poco probables o imaginadas con
   si + imperfecto de subjuntivo y el condicional para el resultado. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var g = function (en, pt) { return { en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["b2-si-el-bosque-hablara"] = {
    tematica: "hipotesis",
    objetivo: t("Imaginar soluciones para el bosque tropical con si + imperfecto de subjuntivo y el condicional", "Imagine solutions for the rainforest with si + imperfect subjunctive and the conditional", "Imaginar soluções para a floresta tropical com si + imperfeito do subjuntivo e o condicional"),
    repaso: [
      t("la tala · talar · el tocón", "logging · to cut down · the stump", "o desmatamento · derrubar · o toco"),
      t("la sequía · la orilla · la quebrada", "the drought · the riverbank · the stream", "a seca · a margem · o córrego"),
      t("la minería ilegal · el mercurio", "illegal mining · mercury", "a mineração ilegal · o mercúrio"),
      t("sembrar árboles · un potrero · la cuenca", "to plant trees · a pasture · the river basin", "plantar árvores · um pasto · a bacia"),
      t("Si tuviera plata, sembraría cacao.", "If I had money, I would plant cacao.", "Se eu tivesse dinheiro, plantaria cacau.")
    ],
    ejercicios: [
      {
        tipo: "empareja",
        consigna: t("Une cada palabra con su significado.", "Match each word with its meaning.", "Ligue cada palavra ao seu significado."),
        pares: [
          ["la tala", t("cortar muchos árboles", "cutting down many trees", "cortar muitas árvores")],
          ["el tocón", t("lo que queda del árbol cortado", "what is left of a cut tree", "o que sobra da árvore cortada")],
          ["la sequía", t("mucho tiempo sin lluvia", "a long time without rain", "muito tempo sem chuva")],
          ["la orilla", t("el borde del río", "the edge of the river", "a margem do rio")],
          ["la quebrada", t("un río pequeño", "a small river", "um rio pequeno")],
          ["un potrero", t("terreno con pasto para el ganado", "land with grass for cattle", "terreno com pasto para o gado")],
          ["sembrar", t("poner plantas en la tierra", "to put plants in the ground", "pôr plantas na terra")],
          ["la cuenca", t("toda la tierra cuyas aguas van a un río", "all the land whose water flows to one river", "toda a terra cujas águas vão para um rio")]
        ]
      },
      {
        tipo: "elige",
        consigna: t("¿Posible o imaginado? Toca la forma que va.", "Possible or imagined? Tap the form that fits.", "Possível ou imaginado? Toque a forma certa."),
        items: [
          { p: "Si ___ mañana, el río crece.", g: g("If it rains tomorrow, the river rises.", "Se chover amanhã, o rio sobe."), o: ["llueve", "lloviera"], k: 0,
            e: t("Mañana puede pasar: si + presente.", "Tomorrow it can happen: si + present.", "Amanhã pode acontecer: si + presente."), h: t("Mira el otro verbo: crece.", "Look at the other verb: crece.", "Olhe o outro verbo: crece.") },
          { p: "Si el gobierno ___ la minería, el agua estaría limpia.", g: g("If the government banned mining, the water would be clean.", "Se o governo proibisse a mineração, a água estaria limpa."), o: ["prohíbe", "prohibiera"], k: 1,
            e: t("Estaría (condicional) pide si + -ra.", "Estaría (conditional) calls for si + -ra.", "Estaría (condicional) pede si + -ra."), h: t("Mira «estaría».", "Look at «estaría».", "Olhe «estaría».") },
          { p: "Si yo tuviera una finca, no la ___.", g: g("If I had a farm, I wouldn’t sell it.", "Se eu tivesse uma fazenda, não a venderia."), o: ["vendiera", "vendería"], k: 1,
            e: t("El resultado va en condicional: vendería.", "The result is in the conditional: vendería.", "O resultado vai no condicional: vendería."), h: t("Después de la coma: -ría.", "After the comma: -ría.", "Depois da vírgula: -ría.") },
          { p: "Si ___ más árboles, habría menos calor.", g: g("If there were more trees, it would be less hot.", "Se houvesse mais árvores, faria menos calor."), o: ["hubiera", "habría"], k: 0,
            e: t("Después de si: hubiera, nunca habría.", "After si: hubiera, never habría.", "Depois de si: hubiera, nunca habría."), h: t("Nunca «si + -ría».", "Never «si + -ría».", "Nunca «si + -ría».") },
          { p: "Si nosotros ___ la orilla, el río no perdería tierra.", g: g("If we planted the riverbank, the river wouldn’t lose soil.", "Se nós plantássemos a margem, o rio não perderia terra."), o: ["sembráramos", "sembraríamos"], k: 0,
            e: t("Nosotros con si: sembráramos, con tilde.", "Nosotros with si: sembráramos, with an accent.", "Nosotros com si: sembráramos, com acento."), h: t("Termina en -ramos.", "It ends in -ramos.", "Termina em -ramos.") },
          { p: "Si los turistas ___ con guías locales, el pueblo tendría trabajo.", g: g("If tourists came with local guides, the town would have work.", "Se os turistas viessem com guias locais, o povoado teria trabalho."), o: ["vinieran", "vendrían"], k: 0,
            e: t("Venir: vinieron → vinieran.", "Venir: vinieron → vinieran.", "Venir: vinieron → vinieran."), h: t("Parte del pretérito: vinieron.", "Start from the preterite: vinieron.", "Parta do pretérito: vinieron.") },
          { p: "Si pudiera hablar, el bosque nos ___ ayuda.", g: g("If it could speak, the forest would ask us for help.", "Se pudesse falar, a floresta nos pediria ajuda."), o: ["pidiera", "pediría"], k: 1,
            e: t("Resultado imaginado: pediría.", "Imagined result: pediría.", "Resultado imaginado: pediría."), h: t("Ya hay un -ra en la frase.", "There is already a -ra in the sentence.", "Já há um -ra na frase.") },
          { p: "Si mañana ___ sol, vamos al río.", g: g("If it’s sunny tomorrow, we’ll go to the river.", "Se fizer sol amanhã, vamos ao rio."), o: ["hace", "hiciera"], k: 0,
            e: t("Plan real: si + presente, vamos.", "A real plan: si + present, vamos.", "Plano real: si + presente, vamos."), h: t("Mira «vamos».", "Look at «vamos».", "Olhe «vamos».") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe el verbo en imperfecto de subjuntivo.", "Write the verb in the imperfect subjunctive.", "Escreva o verbo no imperfeito do subjuntivo."),
        items: [
          { p: "Si las empresas ___ (pagar) por el agua, la cuidarían.", g: g("If companies paid for water, they would look after it.", "Se as empresas pagassem pela água, cuidariam dela."), k: ["pagaran"],
            e: t("pagaron → paga- → pagaran.", "pagaron → paga- → pagaran.", "pagaron → paga- → pagaran."), h: t("Termina en -ran.", "It ends in -ran.", "Termina em -ran.") },
          { p: "Si yo ___ (tener) tierra, sembraría cacao.", g: g("If I had land, I would plant cacao.", "Se eu tivesse terra, plantaria cacau."), k: ["tuviera", "tuviese"],
            e: t("tuvieron → tuvie- → tuviera.", "tuvieron → tuvie- → tuviera.", "tuvieron → tuvie- → tuviera."), h: t("Irregular: tuv-.", "Irregular: tuv-.", "Irregular: tuv-.") },
          { p: "Si tú ___ (poder) cambiar una ley, ¿cuál cambiarías?", g: g("If you could change a law, which one would you change?", "Se você pudesse mudar uma lei, qual mudaria?"), k: ["pudieras", "pudieses"],
            e: t("pudieron → pudie- → pudieras.", "pudieron → pudie- → pudieras.", "pudieron → pudie- → pudieras."), h: t("Tú: termina en -s.", "Tú: it ends in -s.", "Tú: termina em -s.") },
          { p: "Si el turismo ___ (ser) responsable, ayudaría.", g: g("If tourism were responsible, it would help.", "Se o turismo fosse responsável, ajudaria."), k: ["fuera", "fuese"],
            e: t("Ser: fueron → fuera.", "Ser: fueron → fuera.", "Ser: fueron → fuera."), h: t("Cinco letras.", "Five letters.", "Cinco letras.") },
          { p: "Si nosotros ___ (hacer) una campaña, la gente escucharía.", g: g("If we ran a campaign, people would listen.", "Se nós fizéssemos uma campanha, as pessoas ouviriam."), k: ["hiciéramos", "hiciésemos"],
            e: t("hicieron → hicié- → hiciéramos.", "hicieron → hicié- → hiciéramos.", "hicieron → hicié- → hiciéramos."), h: t("Nosotros lleva tilde.", "Nosotros takes an accent.", "Nosotros leva acento.") },
          { p: "Si ___ (haber) menos minas, habría más peces.", g: g("If there were fewer mines, there would be more fish.", "Se houvesse menos minas, haveria mais peixes."), k: ["hubiera", "hubiese"],
            e: t("Haber: hubieron → hubiera.", "Haber: hubieron → hubiera.", "Haber: hubieron → hubiera."), h: t("Empieza con hub-.", "It starts with hub-.", "Começa com hub-.") },
          { p: "Si los vecinos ___ (decir) que no, la empresa se iría.", g: g("If the neighbours said no, the company would leave.", "Se os vizinhos dissessem não, a empresa iria embora."), k: ["dijeran", "dijesen"],
            e: t("dijeron → dije- → dijeran (sin i).", "dijeron → dije- → dijeran (no i).", "dijeron → dije- → dijeran (sem i)."), h: t("Ojo: no es «dijieran».", "Careful: not «dijieran».", "Atenção: não é «dijieran».") },
          { p: "Si el río ___ (volver) a estar limpio, los niños se bañarían.", g: g("If the river were clean again, the children would swim.", "Se o rio voltasse a estar limpo, as crianças tomariam banho."), k: ["volviera", "volviese"],
            e: t("volvieron → volvie- → volviera.", "volvieron → volvie- → volviera.", "volvieron → volvie- → volviera."), h: t("Termina en -iera.", "It ends in -iera.", "Termina em -iera.") }
        ]
      },
      {
        tipo: "ordena",
        consigna: t("Ordena la hipótesis.", "Put the hypothesis in order.", "Coloque a hipótese em ordem."),
        items: [
          { k: "Si talaran el bosque, el río se secaría.", g: g("If they cut down the forest, the river would dry up.", "Se derrubassem a floresta, o rio secaria."), e: t("Si + -ra, coma, -ría.", "Si + -ra, comma, -ría.", "Si + -ra, vírgula, -ría."), h: t("Empieza con Si.", "Start with Si.", "Comece com Si.") },
          { k: "Si tuviera una finca, sembraría cacao.", g: g("If I had a farm, I would plant cacao.", "Se eu tivesse uma fazenda, plantaria cacau."), e: t("Primero la condición.", "The condition first.", "Primeiro a condição."), h: t("Empieza con Si.", "Start with Si.", "Comece com Si.") },
          { k: "Los peces volverían si cerraran las minas.", g: g("The fish would come back if they closed the mines.", "Os peixes voltariam se fechassem as minas."), e: t("También puede ir el resultado primero.", "The result can also go first.", "O resultado também pode vir primeiro."), h: t("Empieza con Los.", "Start with Los.", "Comece com Los.") },
          { k: "Si fuera alcalde, compraría buses eléctricos.", g: g("If I were mayor, I would buy electric buses.", "Se eu fosse prefeito, compraria ônibus elétricos."), e: t("Fuera + compraría.", "Fuera + compraría.", "Fuera + compraría."), h: t("Empieza con Si.", "Start with Si.", "Comece com Si.") },
          { k: "Aunque costara mucho, sembraríamos la orilla.", g: g("Even if it cost a lot, we would plant the riverbank.", "Mesmo que custasse muito, plantaríamos a margem."), e: t("Aunque + -ra también imagina.", "Aunque + -ra also imagines.", "Aunque + -ra também imagina."), h: t("Empieza con Aunque.", "Start with Aunque.", "Comece com Aunque.") },
          { k: "Si el bosque pudiera hablar, pediría ayuda.", g: g("If the forest could speak, it would ask for help.", "Se a floresta pudesse falar, pediria ajuda."), e: t("El título de la clase.", "The title of the class.", "O título da aula."), h: t("Empieza con Si.", "Start with Si.", "Comece com Si.") },
          { k: "¿Qué harías si vivieras en el Chocó?", g: g("What would you do if you lived in the Chocó?", "O que você faria se morasse no Chocó?"), e: t("Pregunta: condicional + si + -ra.", "Question: conditional + si + -ra.", "Pergunta: condicional + si + -ra."), h: t("Empieza con Qué.", "Start with Qué.", "Comece com Qué.") },
          { k: "Si hubiera guías locales, habría más trabajo.", g: g("If there were local guides, there would be more work.", "Se houvesse guias locais, haveria mais trabalho."), e: t("Hubiera + habría.", "Hubiera + habría.", "Hubiera + habría."), h: t("Empieza con Si.", "Start with Si.", "Comece com Si.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Pasa la frase de posible a imaginada.", "Change the sentence from possible to imagined.", "Passe a frase de possível a imaginada."),
        items: [
          { p: "Si llueve, el río crece.", k: ["Si lloviera, el río crecería."],
            e: t("llueve → lloviera; crece → crecería.", "llueve → lloviera; crece → crecería.", "llueve → lloviera; crece → crecería."), h: t("Si lloviera, …", "Si lloviera, …", "Si lloviera, …") },
          { p: "Si vendo la madera, tengo plata.", k: ["Si vendiera la madera, tendría plata."],
            e: t("vendo → vendiera; tengo → tendría.", "vendo → vendiera; tengo → tendría.", "vendo → vendiera; tengo → tendría."), h: t("Si vendiera…", "Si vendiera…", "Si vendiera…") },
          { p: "Si sembramos árboles, hay más sombra.", k: ["Si sembráramos árboles, habría más sombra."],
            e: t("Nosotros con tilde: sembráramos; hay → habría.", "Nosotros with an accent: sembráramos; hay → habría.", "Nosotros com acento: sembráramos; hay → habría."), h: t("Si sembráramos…", "Si sembráramos…", "Si sembráramos…") },
          { p: "Si cierran las minas, los peces vuelven.", k: ["Si cerraran las minas, los peces volverían."],
            e: t("cierran → cerraran (sin ie); vuelven → volverían.", "cierran → cerraran (no ie); vuelven → volverían.", "cierran → cerraran (sem ie); vuelven → volverían."), h: t("Si cerraran…", "Si cerraran…", "Si cerraran…") },
          { p: "Si puedo, ayudo a la comunidad.", k: ["Si pudiera, ayudaría a la comunidad."],
            e: t("puedo → pudiera; ayudo → ayudaría.", "puedo → pudiera; ayudo → ayudaría.", "puedo → pudiera; ayudo → ayudaría."), h: t("Si pudiera…", "Si pudiera…", "Si pudiera…") },
          { p: "Si eres alcalde, haces algo.", k: ["Si fueras alcalde, harías algo."],
            e: t("eres → fueras; haces → harías.", "eres → fueras; haces → harías.", "eres → fueras; haces → harías."), h: t("Si fueras…", "Si fueras…", "Si fueras…") },
          { p: "Si vienen turistas, el pueblo gana.", k: ["Si vinieran turistas, el pueblo ganaría."],
            e: t("vienen → vinieran; gana → ganaría.", "vienen → vinieran; gana → ganaría.", "vienen → vinieran; gana → ganaría."), h: t("Si vinieran…", "Si vinieran…", "Si vinieran…") },
          { p: "Si hay sequía, perdemos la cosecha.", k: ["Si hubiera sequía, perderíamos la cosecha."],
            e: t("hay → hubiera; perdemos → perderíamos.", "hay → hubiera; perdemos → perderíamos.", "hay → hubiera; perdemos → perderíamos."), h: t("Si hubiera…", "Si hubiera…", "Si hubiera…") }
        ]
      }
    ],
    reto: {
      consigna: t("Escribe una propuesta corta para cuidar un bosque, un río o un parque de tu ciudad.", "Write a short proposal to protect a forest, a river or a park in your city.", "Escreva uma proposta curta para cuidar de uma floresta, um rio ou um parque da sua cidade."),
      ruta: ["Si la ciudad…, …", "Si nosotros sembráramos…", "Aunque costara…, …", "Si no hiciéramos nada, …"],
      lista: [
        t("Tiene 3 hipótesis con si + -ra.", "It has 3 hypotheses with si + -ra.", "Tem 3 hipóteses com si + -ra."),
        t("Tiene 3 resultados en condicional.", "It has 3 results in the conditional.", "Tem 3 resultados no condicional."),
        t("Reconoce un problema con aunque o sin embargo.", "It admits a problem with aunque or sin embargo.", "Reconhece um problema com aunque ou sin embargo."),
        t("Termina con una invitación a actuar.", "It ends with a call to act.", "Termina com um convite para agir.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
