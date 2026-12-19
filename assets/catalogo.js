/* Catálogo de tableros · Lingua's Academy
   Un objeto por tablero. Para añadir uno nuevo, copia una línea y cambia sus campos:
   archivo    nombre del .html (español: <nivel>-<tema>.html; inglés: en-<nivel>-<tema>.html; portugués: pt-<nivel>-<tema>.html)
   idioma     el idioma que se enseña: "es", "en" o "pt"
   nivel      "A1", "A2", "B1", "B2", "C1" o "C2"
   habilidad  la habilidad que el tablero desarrolla (Arley, 12 dic. 2026: los tableros son temáticas por
              habilidad, no clases de 50 minutos): "comprension-oral", "expresion-oral", "interaccion-oral",
              "comprension-lectora" o "expresion-escrita"
   consignas  el idioma de las instrucciones: "en", "pt" o "es"
   publico    "ninos" o "adultos"
   prueba     true si es una clase de prueba
   vivo       true si el tablero funciona en sala en vivo
   nota       la situación de la clase en pocas palabras, en español (nota manuscrita de la tarjeta), p. ej. "En la plaza de mercado"
   notaEn     la misma nota en inglés (la ve el profesor que usa la web en inglés)
   notaPt     la misma nota en portugués de Brasil
              El título y la descripción no se traducen: son contenido del curso. La nota sí.
   foto       URL base de la foto de portada en images.unsplash.com, sin parámetros (el catálogo añade ?auto=format&fit=crop&w=…)
              Solo fotos reales con licencia libre (Unsplash gratuitas, nunca Unsplash+ ni IA); idealmente la misma de la Introducción o la lectura
   fotoAutor  autor de la foto (dato interno; el sitio no muestra créditos de fotos)
   fotoPagina página de la foto en unsplash.com (dato interno)
   fotoAlt    texto alternativo en español: qué se ve en la foto
   Si falta la foto o no carga, la tarjeta muestra el color suave del nivel con el título. */
window.CATALOGO = [
  {"archivo":"a1-en-el-cafe.html","idioma":"es","nivel":"A1","habilidad":"interaccion-oral","titulo":"En el café","desc":"S2 pedir en un café (estilo libro): quiero, ¿me regala?, ¿tiene?, hay, ¿cuánto es?, son … mil pesos, para llevar","consignas":"es","publico":"adultos","prueba":false,"vivo":true,"nota":"Libro de 9 dobles: palabras sobre la foto, la carta, escucha de pedidos, el tinto, así se dice en Colombia, juego de rol y el pedido secreto.","notaEn":"A 9-spread book: words on the photo, the menu, listening to orders, the tinto, how they say it in Colombia, role play and the secret order game.","notaPt":"Um livro de 9 páginas duplas: palavras na foto, o cardápio, escuta de pedidos, o tinto, como se diz na Colômbia, encenação e o jogo do pedido secreto.","foto":"https://images.unsplash.com/photo-1753351055117-f24d8baa682e","fotoAutor":"Vitaly Gariev","fotoPagina":"","fotoAlt":"Un mesero anota el pedido de tres amigos en un café"},
  {"archivo":"a2-en-el-medico.html","idioma":"es","nivel":"A2","habilidad":"interaccion-oral","titulo":"En el médico","desc":"S11 en el médico y la farmacia (estilo libro): me duele / me duelen, tengo fiebre, estoy enfermo, tienes que / debes / hay que, ¿tiene algo para…?, cada ocho horas","consignas":"es","publico":"adultos","prueba":false,"vivo":true,"nota":"Libro de 9 dobles: el consultorio en la foto, me duele o me duelen, tres pacientes, cada movimiento cuenta (OMS), así se dice en Colombia, la droguería y el juego ¿Qué me pasa?","notaEn":"A 9-spread book: the doctor's office in the photo, me duele or me duelen, three patients, every move counts (WHO), how they say it in Colombia, the pharmacy and the game «¿Qué me pasa?».","notaPt":"Um livro de 9 páginas duplas: o consultório na foto, me duele ou me duelen, três pacientes, cada movimento conta (OMS), como se diz na Colômbia, a farmácia e o jogo «¿Qué me pasa?».","foto":"https://images.unsplash.com/photo-1758691462863-9e1b8a863140","fotoAutor":"Vitaly Gariev","fotoPagina":"","fotoAlt":"Una doctora escucha a un paciente en el consultorio"},
  {"archivo":"b1-la-entrevista.html","idioma":"es","nivel":"B1","habilidad":"interaccion-oral","titulo":"La entrevista de trabajo","desc":"S19 entrevista de trabajo (estilo libro): llevo … años trabajando, trabajé, acabo de, sigo + gerundio, se me da(n) bien, soy una persona…, me gustaría / quisiera, preguntas con usted","consignas":"es","publico":"adultos","prueba":false,"vivo":true,"nota":"Libro de 10 dobles: palabras sobre la foto, ¿qué respuesta es mejor?, errores para cazar, Ana o Bruno, se buscan trabajadores (ManpowerGroup 2025), así se dice en Colombia, simulacro de entrevista y el juego Dos verdades y una mentira.","notaEn":"A 10-spread book: words on the photo, which answer is better?, spot the mistakes, Ana or Bruno, workers wanted (ManpowerGroup 2025), watch out English speakers, a mock interview and the game Two truths and a lie.","notaPt":"Um livro de 10 páginas duplas: palavras na foto, qual resposta é melhor?, caça aos erros, Ana ou Bruno, procuram-se trabalhadores (ManpowerGroup 2025), cuidado brasileiros, simulação de entrevista e o jogo Duas verdades e uma mentira.","foto":"https://images.unsplash.com/photo-1758520144437-f068ecaf0d83","fotoAutor":"Vitaly Gariev","fotoPagina":"","fotoAlt":"Una entrevistadora escucha a un candidato y toma notas"}
];
