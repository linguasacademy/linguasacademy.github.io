/* Práctica autónoma · B2 · Si lo hubiera sabido… (adultos, interacción oral)
   Hipótesis del pasado: si + hubiera + participio, habría + participio. */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };

  (window.PRACTICA = window.PRACTICA || {})["b2-si-lo-hubiera-sabido"] = {
    tematica: "hipotesis",
    objetivo: t("Lamentarte de algo que pasó, imaginar otro final y aconsejar a alguien sobre el pasado", "Express regret about the past, imagine another ending and advise someone about what already happened", "Lamentar algo que aconteceu, imaginar outro final e aconselhar alguém sobre o passado"),
    repaso: [
      t("la bifurcación · el sendero · el andén · la maleta", "the fork · the path · the platform · the suitcase", "a bifurcação · a trilha · a plataforma · a mala"),
      t("culparse · lamentarse · arrepentirse · consolar", "to blame oneself · to regret · to be sorry · to comfort", "culpar-se · lamentar-se · arrepender-se · consolar"),
      t("atascado · a tiempo · el horario · la entrevista", "stuck · on time · the timetable · the interview", "preso (no trânsito) · a tempo · o horário · a entrevista"),
      t("Si hubiera salido antes, habría llegado.", "If I had left earlier, I would have arrived.", "Se eu tivesse saído antes, teria chegado."),
      t("hecho · dicho · visto · puesto · vuelto · escrito · roto · abierto", "done · said · seen · put · returned · written · broken · opened", "feito · dito · visto · posto · voltado · escrito · quebrado · aberto")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("¿Pasó de verdad o lo imaginas? Pon cada frase en su caja.", "Did it really happen or are you imagining it? Put each sentence in its box.", "Aconteceu de verdade ou você imagina? Coloque cada frase na sua caixa."),
        grupos: [t("Pasó (hecho)", "It happened (fact)", "Aconteceu (fato)"), t("Lo imagino (hipótesis)", "I imagine it (hypothesis)", "Eu imagino (hipótese)")],
        items: [
          { p: "Perdí el vuelo a Bogotá.", k: 0, e: t("Es un hecho: pretérito.", "It is a fact: simple past.", "É um fato: pretérito."), h: t("¿Pasó de verdad?", "Did it really happen?", "Aconteceu de verdade?") },
          { p: "Si hubiera salido antes, habría llegado al vuelo.", k: 1, e: t("Imagina otro pasado: hubiera + habría.", "It imagines another past: hubiera + habría.", "Imagina outro passado: hubiera + habría."), h: t("Mira el «si hubiera».", "Look at «si hubiera».", "Olhe o «si hubiera».") },
          { p: "Mi jefe no leyó el informe.", k: 0, e: t("Cuenta lo que pasó.", "It tells what happened.", "Conta o que aconteceu."), h: t("No hay hipótesis.", "There is no hypothesis.", "Não há hipótese.") },
          { p: "Si hubiera leído el informe, no habría cometido el error.", k: 1, e: t("Hipótesis del pasado.", "A hypothesis about the past.", "Hipótese sobre o passado."), h: t("¿Lo leyó de verdad?", "Did he really read it?", "Ele leu de verdade?") },
          { p: "Nos quedamos sin batería en medio de la carretera.", k: 0, e: t("Un hecho del pasado.", "A fact from the past.", "Um fato do passado."), h: t("Es lo que ocurrió.", "It is what happened.", "É o que ocorreu.") },
          { p: "Habríamos llegado antes si hubiéramos tomado otra ruta.", k: 1, e: t("«Habríamos» y «hubiéramos»: imaginamos otra ruta.", "«Habríamos» and «hubiéramos»: we imagine another route.", "«Habríamos» e «hubiéramos»: imaginamos outra rota."), h: t("Busca «hubiéramos».", "Find «hubiéramos».", "Procure «hubiéramos».") },
          { p: "Ella rechazó la oferta de trabajo.", k: 0, e: t("Es lo que hizo.", "It is what she did.", "É o que ela fez."), h: t("Pretérito simple.", "Simple past.", "Pretérito simples.") },
          { p: "Si ella hubiera aceptado, ahora viviría en Madrid.", k: 1, e: t("Mixta: condición del pasado, resultado de hoy.", "Mixed: past condition, present result.", "Mista: condição do passado, resultado de hoje."), h: t("Ella no aceptó.", "She did not accept.", "Ela não aceitou.") }
        ]
      },
      {
        tipo: "elige",
        consigna: t("Elige la forma correcta para imaginar el pasado.", "Choose the correct form to imagine the past.", "Escolha a forma correta para imaginar o passado."),
        items: [
          { p: "Si ___ el mensaje, habría llegado a tiempo.", o: ["hubiera leído", "habría leído", "leía"], k: 0, e: t("Después de «si»: hubiera + participio.", "After «si»: hubiera + participle.", "Depois de «si»: hubiera + particípio."), h: t("«Habría» va en la consecuencia.", "«Habría» goes in the consequence.", "«Habría» vai na consequência.") },
          { p: "Si hubiéramos reservado, no ___ de pie.", o: ["estaríamos", "habríamos estado", "hubimos estado"], k: 1, e: t("Consecuencia del pasado: habría + participio.", "Past consequence: habría + participle.", "Consequência do passado: habría + particípio."), h: t("Es el pasado del pasado.", "It is the past of the past.", "É o passado do passado.") },
          { p: "¿Qué habrías hecho si ___ ganado el premio?", o: ["hubieras", "habrías", "habías"], k: 0, e: t("«Si» + hubieras + participio.", "«Si» + hubieras + participle.", "«Si» + hubieras + particípio."), h: t("Después de «si» no va «habrías».", "After «si» «habrías» doesn't go.", "Depois de «si» não vai «habrías».") },
          { p: "Si me lo ___ dicho, te habría ayudado.", o: ["hubieras", "has", "dirías"], k: 0, e: t("hubieras + dicho.", "hubieras + dicho.", "hubieras + dicho."), h: t("Falta el auxiliar «haber».", "The auxiliary «haber» is missing.", "Falta o auxiliar «haber».") },
          { p: "Si no hubiera llovido, no ___ el partido.", o: ["habrían suspendido", "suspendieran", "han suspendido"], k: 0, e: t("habrían + suspendido.", "habrían + suspendido.", "habrían + suspendido."), h: t("Consecuencia imaginaria del pasado.", "Imaginary past consequence.", "Consequência imaginária do passado.") },
          { p: "Si hubiera abierto la puerta, ___ el regalo.", o: ["habría visto", "habría ver", "habría vistas"], k: 0, e: t("ver → visto (participio irregular).", "ver → visto (irregular participle).", "ver → visto (particípio irregular)."), h: t("El participio de «ver» es irregular.", "The participle of «ver» is irregular.", "O particípio de «ver» é irregular.") },
          { p: "Si ___ más temprano, no nos habríamos perdido la salida.", o: ["hubiéramos salido", "habríamos salido", "salimos"], k: 0, e: t("hubiéramos + salido.", "hubiéramos + salido.", "hubiéramos + salido."), h: t("Condición del pasado: hubiéramos.", "Past condition: hubiéramos.", "Condição do passado: hubiéramos.") },
          { p: "Habría ido a la fiesta si me ___ invitado.", o: ["hubieran", "habrían", "habían"], k: 0, e: t("si + hubieran + participio, aunque la condición vaya al final.", "si + hubieran + participle, even if the condition goes last.", "si + hubieran + particípio, mesmo que a condição vá no fim."), h: t("La condición lleva «hubieran».", "The condition takes «hubieran».", "A condição leva «hubieran».") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("Escribe la forma del verbo que falta: hubiera + participio o habría + participio.", "Write the missing verb form: hubiera + participle or habría + participle.", "Escreva a forma do verbo que falta: hubiera + particípio ou habría + particípio."),
        items: [
          { p: "Si (yo) ___ (estudiar) más, habría aprobado el examen.", k: ["hubiera estudiado", "hubiese estudiado"], e: t("yo → hubiera estudiado.", "yo → hubiera estudiado.", "yo → hubiera estudiado."), h: t("hubiera + participio.", "hubiera + participle.", "hubiera + particípio.") },
          { p: "Si hubiera tenido tiempo, (yo) ___ (viajar) a Cartagena.", k: ["habría viajado", "hubiera viajado", "hubiese viajado"], e: t("habría + viajado.", "habría + viajado.", "habría + viajado."), h: t("Consecuencia: habría + participio.", "Consequence: habría + participle.", "Consequência: habría + particípio.") },
          { p: "Si tú me ___ (avisar), yo te habría esperado.", k: ["hubieras avisado", "hubieses avisado"], e: t("tú → hubieras avisado.", "tú → hubieras avisado.", "tú → hubieras avisado."), h: t("Mira el «tú».", "Look at «tú».", "Olhe o «tú».") },
          { p: "Si nosotros ___ (comprar) los boletos, habríamos entrado.", k: ["hubiéramos comprado", "hubiésemos comprado"], e: t("nosotros → hubiéramos comprado.", "nosotros → hubiéramos comprado.", "nós → hubiéramos comprado."), h: t("Lleva tilde: hubiéramos.", "It takes an accent: hubiéramos.", "Leva acento: hubiéramos.") },
          { p: "Si ella hubiera dicho la verdad, nadie ___ (enojarse).", k: ["se habría enojado", "se hubiera enojado", "se hubiese enojado"], e: t("se habría enojado.", "se habría enojado.", "se habría enojado."), h: t("Verbo reflexivo: se + habría.", "Reflexive verb: se + habría.", "Verbo reflexivo: se + habría.") },
          { p: "Si ustedes ___ (hacer) la tarea, la profesora no se habría molestado.", k: ["hubieran hecho", "hubiesen hecho"], e: t("hacer → hecho (irregular).", "hacer → hecho (irregular).", "hacer → hecho (irregular)."), h: t("El participio de «hacer» es irregular.", "The participle of «hacer» is irregular.", "O particípio de «hacer» é irregular.") },
          { p: "Si no hubieras roto el vaso, no ___ (tener) que comprar otro.", k: ["habrías tenido", "hubieras tenido", "hubieses tenido"], e: t("tú → habrías tenido.", "tú → habrías tenido.", "tú → habrías tenido."), h: t("Consecuencia con «tú».", "Consequence with «tú».", "Consequência com «tú».") },
          { p: "Si ellos nos ___ (escribir), habríamos sabido la hora.", k: ["hubieran escrito", "hubiesen escrito"], e: t("escribir → escrito (irregular).", "escribir → escrito (irregular).", "escribir → escrito (irregular)."), h: t("El participio de «escribir» es irregular.", "The participle of «escribir» is irregular.", "O particípio de «escribir» é irregular.") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Imagina otro final: escribe la frase con «si hubiera…, habría…». Cuidado con las tildes.", "Imagine another ending: write the sentence with «si hubiera…, habría…». Watch the accents.", "Imagine outro final: escreva a frase com «si hubiera…, habría…». Cuidado com os acentos."),
        items: [
          { p: "no llamé a mi abuela · estar contenta", k: ["Si hubiera llamado a mi abuela, habría estado contenta.", "Si hubiese llamado a mi abuela, habría estado contenta.", "Si hubiera llamado a mi abuela, ella habría estado contenta."], e: t("hubiera + llamado, habría + estado.", "hubiera + llamado, habría + estado.", "hubiera + llamado, habría + estado."), h: t("Si hubiera llamado…", "Si hubiera llamado…", "Si hubiera llamado…") },
          { p: "no guardé el archivo · perder el trabajo", k: ["Si hubiera guardado el archivo, no habría perdido el trabajo.", "Si hubiese guardado el archivo, no habría perdido el trabajo."], e: t("no + habría + perdido.", "no + habría + perdido.", "no + habría + perdido."), h: t("La consecuencia es negativa.", "The consequence is negative.", "A consequência é negativa.") },
          { p: "ellos salieron tarde · llegar a tiempo", k: ["Si ellos hubieran salido antes, habrían llegado a tiempo.", "Si hubieran salido antes, habrían llegado a tiempo.", "Si ellos no hubieran salido tarde, habrían llegado a tiempo.", "Si no hubieran salido tarde, habrían llegado a tiempo."], e: t("ellos → hubieran salido, habrían llegado.", "ellos → hubieran salido, habrían llegado.", "eles → hubieran salido, habrían llegado."), h: t("Si hubieran salido…", "Si hubieran salido…", "Si hubieran salido…") },
          { p: "tú no me avisaste · yo ir contigo", k: ["Si me hubieras avisado, habría ido contigo.", "Si tú me hubieras avisado, habría ido contigo.", "Si me hubieses avisado, habría ido contigo."], e: t("hubieras avisado, habría ido.", "hubieras avisado, habría ido.", "hubieras avisado, habría ido."), h: t("Si me hubieras…", "Si me hubieras…", "Si me hubieras…") },
          { p: "no abrimos la ventana · hacer menos calor", k: ["Si hubiéramos abierto la ventana, habría hecho menos calor.", "Si hubiésemos abierto la ventana, habría hecho menos calor."], e: t("abrir → abierto; hacer → hecho.", "abrir → abierto; hacer → hecho.", "abrir → abierto; hacer → hecho."), h: t("Dos participios irregulares.", "Two irregular participles.", "Dois particípios irregulares.") },
          { p: "ella no vio el letrero · tomar el desvío", k: ["Si ella hubiera visto el letrero, habría tomado el desvío.", "Si hubiera visto el letrero, habría tomado el desvío."], e: t("ver → visto.", "ver → visto.", "ver → visto."), h: t("Participio irregular de «ver».", "Irregular participle of «ver».", "Particípio irregular de «ver».") },
          { p: "yo no puse la alarma · despertarse a tiempo", k: ["Si hubiera puesto la alarma, me habría despertado a tiempo.", "Si hubiese puesto la alarma, me habría despertado a tiempo."], e: t("poner → puesto; me + habría despertado.", "poner → puesto; me + habría despertado.", "poner → puesto; me + habría despertado."), h: t("Participio irregular de «poner».", "Irregular participle of «poner».", "Particípio irregular de «poner».") },
          { p: "nosotros no dijimos la verdad · confiar en nosotros", k: ["Si hubiéramos dicho la verdad, habrían confiado en nosotros.", "Si hubiésemos dicho la verdad, habrían confiado en nosotros.", "Si hubiéramos dicho la verdad, ellos habrían confiado en nosotros."], e: t("decir → dicho; hubiéramos lleva tilde.", "decir → dicho; «hubiéramos» has an accent.", "decir → dicho; «hubiéramos» leva acento."), h: t("hubiéramos + dicho.", "hubiéramos + dicho.", "hubiéramos + dicho.") }
        ]
      }
    ],
    reto: {
      consigna: t("Un amigo te escribe: «Ayer me ofrecieron un trabajo en otra ciudad y dije que no porque tenía miedo. Hoy pienso que fue un error». Respóndele con consuelo y con hipótesis del pasado.", "A friend writes: «Ayer me ofrecieron un trabajo en otra ciudad y dije que no porque tenía miedo. Hoy pienso que fue un error». Reply with comfort and past hypotheses.", "Um amigo escreve: «Ayer me ofrecieron un trabajo en otra ciudad y dije que no porque tenía miedo. Hoy pienso que fue un error». Responda com consolo e com hipóteses sobre o passado."),
      ruta: ["Querido…: Entiendo cómo te sientes.", "Si hubieras aceptado, habrías… Si hubieras…, habrías…", "No te culpes: es normal… Todavía puedes…", "Un abrazo."],
      lista: [
        t("Tres hipótesis del pasado con «si hubiera…, habría…».", "Three past hypotheses with «si hubiera…, habría…».", "Três hipóteses sobre o passado com «si hubiera…, habría…»."),
        t("Una palabra de consuelo («no te culpes», «es normal»).", "A word of comfort («no te culpes», «es normal»).", "Uma palavra de consolo («no te culpes», «es normal»)."),
        t("Una mirada al futuro («todavía puedes…», «la próxima vez…»).", "A look at the future («todavía puedes…», «la próxima vez…»).", "Um olhar para o futuro («todavía puedes…», «la próxima vez…»)."),
        t("Un saludo y una despedida.", "A greeting and a goodbye.", "Uma saudação e uma despedida.")
      ],
      min: 100, max: 150, unidad: "palabras"
    }
  };
})();
