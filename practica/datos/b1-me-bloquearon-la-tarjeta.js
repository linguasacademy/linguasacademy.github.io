/* Práctica autónoma · B1 · Me bloquearon la tarjeta (adultos · S23 banco y llamadas, imperativo de usted con pronombres) · contexto nuevo: una cuenta de correo bloqueada · estilo libro (ene. 2027) */
(function () {
  var t = function (es, en, pt) { return { es: es, en: en, pt: pt }; };
  var m = function (s) { return t(s, s, s); };

  (window.PRACTICA = window.PRACTICA || {})["b1-me-bloquearon-la-tarjeta"] = {
    repasoTipo: "tarjetas",
    estilo: "libro",
    tematica: "compras",
    objetivo: t("Al terminar, podrás pedir ayuda y dar consejos de usted para no caer en una estafa.", "By the end, you'll be able to ask for help and give formal advice on avoiding a scam.", "Ao terminar, você conseguirá pedir ajuda e dar conselhos formais para não cair num golpe."),
    repaso: [
      t("Dígame qué pasó.", "Tell me what happened.", "Diga-me o que aconteceu."),
      t("No se la dé a nadie.", "Don't give it to anyone.", "Não a dê a ninguém."),
      t("No reconozco esa compra.", "I don't recognise that purchase.", "Não reconheço essa compra."),
      t("Cuelgue y llame usted.", "Hang up and call them yourself.", "Desligue e ligue o senhor."),
      t("Esto está raro.", "Something's off.", "Isto está estranho.")
    ],
    ejercicios: [
      {
        tipo: "clasifica",
        consigna: t("A don Hernán le bloquearon el correo. ¿Quién le escribe?", "Don Hernán's email is blocked. Who is writing to him?", "Bloquearam o e-mail do seu Hernán. Quem escreve para ele?"),
        grupos: [t("ayuda de verdad", "real help", "ajuda de verdade"), t("estafa", "scam", "golpe")],
        items: [
          { p: "«Mándenos su clave para revisarla».", k: 1, e: t("Nadie serio pide la clave.", "Nobody serious asks for the password.", "Ninguém sério pede a senha.") },
          { p: "«Entre usted mismo a nuestra página».", k: 0, e: t("Usted busca la página: nadie le manda un enlace.", "You find the page: nobody sends you a link.", "O senhor procura a página: ninguém manda um link.") },
          { p: "«Pague hoy o borramos sus fotos».", k: 1, e: t("Dan miedo para que no piense.", "They scare you so you don't think.", "Dão medo para o senhor não pensar.") },
          { p: "«Nunca le pediremos su clave».", k: 0, e: t("Es un aviso para cuidarlo.", "It is a warning to protect him.", "É um aviso para protegê-lo.") },
          { p: "«No se lo cuente a su familia».", k: 1, e: t("Lo quieren solo, sin ayuda.", "They want him alone, without help.", "Querem que ele fique sozinho, sem ajuda.") },
          { p: "«Léanos el código que le llegó».", k: 1, e: t("El código abre su cuenta.", "The code opens his account.", "O código abre a conta dele.") },
          { p: "«Cámbiela por una clave más larga».", k: 0, e: t("Es un consejo, y la cambia él.", "It is advice, and he changes it himself.", "É um conselho, e quem troca é ele.") },
          { p: "«Si no fue usted, avísenos».", k: 0, e: t("No le piden ningún dato.", "They don't ask for any data.", "Não pedem nenhum dado.") }
        ]
      },
      {
        tipo: "completa",
        consigna: t("La asesora le explica. Escribe el verbo de usted, con su pronombre.", "The adviser explains. Write the verb with «usted» and its pronoun.", "A atendente explica. Escreva o verbo de «usted», com o pronome."),
        items: [
          { p: "Don Hernán, ___ qué ve en la pantalla. (decirme)", k: ["dígame", "digame"], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: t("díga…", "díga…", "díga…") },
          { p: "¿La página? ___ en su computador, no en el celular. (abrirla)", k: ["Ábrala", "abrala"], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: t("Ábra…", "Ábra…", "Ábra…") },
          { p: "Ese correo raro no ___. (contestarlo)", k: ["lo conteste"], e: t("Con «no», el pronombre va antes, separado.", "With a «no» order, the pronoun goes before, separate.", "Com «não», o pronome vai antes, separado."), h: t("lo…", "lo…", "lo…") },
          { p: "La clave nueva no ___ a nadie. (dársela)", k: ["se la dé", "se la de"], e: t("«Le lo» y «le la» no existen: «se lo», «se la».", "«Le lo» and «le la» don't exist: «se lo», «se la».", "«Le lo» e «le la» não existem: «se lo», «se la»."), h: t("se la…", "se la…", "se la…") },
          { p: "Si no entiende, ___ otra vez. (llamarme)", k: ["llámeme", "llameme"], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: t("lláme…", "lláme…", "lláme…") },
          { p: "¿Los mensajes viejos? No ___ todavía. (borrarlos)", k: ["los borre"], e: t("Con «no», el pronombre va antes, separado.", "With a «no» order, the pronoun goes before, separate.", "Com «não», o pronome vai antes, separado."), h: t("los…", "los…", "los…") },
          { p: "El código no ___ por teléfono. (decírselo)", k: ["se lo diga"], e: t("«Le lo» y «le la» no existen: «se lo», «se la».", "«Le lo» and «le la» don't exist: «se lo», «se la».", "«Le lo» e «le la» não existem: «se lo», «se la»."), h: t("se lo…", "se lo…", "se lo…") },
          { p: "¿Su número de celular? ___ aquí. (escribirlo)", k: ["Escríbalo", "escribalo"], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: t("Escríba…", "Escríba…", "Escríba…") }
        ]
      },
      {
        tipo: "mezcla",
        consigna: t("Don Hernán recupera su correo. Elige, arma y completa.", "Don Hernán gets his email back. Choose, build and complete.", "O seu Hernán recupera o e-mail. Escolha, monte e complete."),
        items: [
          { tipo: "dialogo", l: [["Don Hernán", "Señorita, no puedo entrar a mi correo."], ["Asesora", "Tranquilo. ___ su nombre, por favor."]], o: [m("Me diga"), m("Dígame"), m("No me dice")], k: 1, e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto.") },
          { tipo: "elige", p: "«¿Necesita mi clave?». «No, señor. ___ para usted».", o: [m("Guárdela"), m("La guarde"), m("Guárdesela a mí")], k: 0, e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto.") },
          { tipo: "ordena", p: t("La asesora le da un consejo.", "Do not open that link.", "Não abra esse link."), k: ["No abra ese enlace.", "Ese enlace no lo abra."], x: ["abre", "se"], e: t("Con «no», el pronombre va antes, separado.", "With a «no» order, the pronoun goes before, separate.", "Com «não», o pronome vai antes, separado.") },
          { tipo: "dialogo", l: [["Asesora", "Le llegó un código al celular."], ["Don Hernán", "¿Se lo leo?"], ["Asesora", "No, ___."]], o: [m("no léamelo"), m("no me lo lee"), m("no me lo lea")], k: 2, e: t("Con «no», el pronombre va antes, separado.", "With a «no» order, the pronoun goes before, separate.", "Com «não», o pronome vai antes, separado.") },
          { tipo: "completa", p: "Entonces, ¿qué hago con el código? ___ usted en la página. (escribirlo)", k: ["Escríbalo", "escribalo"], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: t("Escríba…", "Escríba…", "Escríba…") },
          { tipo: "ordena", p: t("Él no entiende y pide algo.", "Please explain it to me again.", "Explique de novo, por favor."), k: ["Explíquemelo otra vez, por favor.", "Por favor, explíquemelo otra vez."], x: ["me", "explique"], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto.") },
          { tipo: "elige", p: "Alguien entró desde otra ciudad. Don Hernán dice: «No, no ___».", o: [m("fui yo"), m("estuve yo")], k: 0, e: t("Para decir que no fuiste tú: «no fui yo».", "To say it wasn't you: «no fui yo».", "Para dizer que não foi você: «no fui yo».") },
          { tipo: "dialogo", l: [["Don Hernán", "¿Y si me llaman a pedir la clave nueva?"], ["Asesora", "___ y llámenos a nosotros."]], o: [m("No cuelga"), m("Cuelgue"), m("Colgar")], k: 1, e: t("De usted: «busque», «abra», «diga».", "With «usted»: «busque», «abra», «diga».", "De «usted»: «busque», «abra», «diga».") }
        ]
      },
      {
        tipo: "transforma",
        consigna: t("Dale el consejo contrario, de usted.", "Give the opposite advice, using «usted».", "Dê o conselho contrário, de «usted»."),
        items: [
          { p: "Ábralo.", k: ["No lo abra."], e: t("Con «no», el pronombre va antes, separado.", "With a «no» order, the pronoun goes before, separate.", "Com «não», o pronome vai antes, separado."), h: m("No…") },
          { p: "No la cambie.", k: ["Cámbiela."], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: m("Cámbie…") },
          { p: "Dígaselo.", k: ["No se lo diga."], e: t("«Le lo» y «le la» no existen: «se lo», «se la».", "«Le lo» and «le la» don't exist: «se lo», «se la».", "«Le lo» e «le la» não existem: «se lo», «se la»."), h: m("No se…") },
          { p: "No me llame.", k: ["Llámeme."], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: m("Lláme…") },
          { p: "Mándesela.", k: ["No se la mande."], e: t("«Le lo» y «le la» no existen: «se lo», «se la».", "«Le lo» and «le la» don't exist: «se lo», «se la».", "«Le lo» e «le la» não existem: «se lo», «se la»."), h: m("No se…") },
          { p: "No lo busque.", k: ["Búsquelo."], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: m("Búsque…") },
          { p: "Anótela en un papel.", k: ["No la anote en un papel."], e: t("Con «no», el pronombre va antes, separado.", "With a «no» order, the pronoun goes before, separate.", "Com «não», o pronome vai antes, separado."), h: m("No…") },
          { p: "No nos escriba.", k: ["Escríbanos."], e: t("Con «sí», el pronombre va al final, pegado.", "With a «yes» order, the pronoun goes at the end, attached.", "Com «sim», o pronome vai no final, junto."), h: m("Escríba…") }
        ]
      }
    ],
    reto: {
      consigna: t("Tu tío te escribe: «Me llegó un correo: si no pago hoy, me cierran la cuenta. ¿Qué hago?». Contéstale de usted: qué hacer, qué no hacer y por qué. Después, dilo en voz alta sin leer. Si es una tarea de tu profe, puedes grabarte al entregar o entregar sin audio.", "Your uncle writes: «Me llegó un correo: si no pago hoy, me cierran la cuenta. ¿Qué hago?». Reply using «usted»: what to do, what not to do and why. Then say it out loud without reading. If your teacher assigned it, you can record yourself when you hand it in, or hand it in without audio.", "O seu tio escreve: «Me llegó un correo: si no pago hoy, me cierran la cuenta. ¿Qué hago?». Responda de «usted»: o que fazer, o que não fazer e por quê. Depois, diga em voz alta sem ler. Se for uma tarefa do seu professor, você pode se gravar ao entregar ou entregar sem áudio."),
      ruta: ["Tío, tranquilo. No lo…", "Busque… y llámelos.", "Si le piden…, no se…"],
      lista: [
        t("Dos cosas que sí debe hacer.", "Two things he should do.", "Duas coisas que ele deve fazer."),
        t("Dos cosas que no, con «lo», «la» o «se la».", "Two things he shouldn't, with «lo», «la» or «se la».", "Duas que não, com «lo», «la» ou «se la»."),
        t("Una razón.", "One reason.", "Um motivo.")
      ],
      min: 60, max: 100, unidad: "palabras"
    }
  };
})();
