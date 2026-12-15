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
  {"archivo":"a1-como-es-el-animal.html","idioma":"es","nivel":"A1","habilidad":"comprension-oral","titulo":"¿Cómo es el animal?","desc":"Los animales: cómo es y qué tiene: es / tiene, son con plural","consignas":"en","publico":"ninos","prueba":false,"vivo":true,"nota":"Animales de la sabana: la profe lee, el niño señala.","notaEn":"Savanna animals: the teacher reads, the child points.","notaPt":"Animais da savana: o professor lê, a criança aponta.","foto":"https://images.unsplash.com/photo-1738701243287-df5b46011c2f","fotoAutor":"Mustafa Masetic","fotoPagina":"https://unsplash.com/photos/Ya5ROMorHpg","fotoAlt":"Una jirafa de pie en el pasto"},
  {"archivo":"a1-adonde-vas.html","idioma":"es","nivel":"A1","habilidad":"expresion-escrita","titulo":"¿Adónde vas?","desc":"Lugares y transporte: adónde vas y cómo: voy a / al / a la, en + transporte, voy a + infinitivo","consignas":"en","publico":"adultos","prueba":false,"vivo":true,"nota":"Lugares y transporte: la parada, el mercado, el parque; se escribe adónde vas y cómo.","notaEn":"Places and transport: the bus stop, the market, the park; you write where you go and how.","notaPt":"Lugares e transporte: o ponto, a feira, o parque; você escreve aonde vai e como.","foto":"https://images.unsplash.com/photo-1696545720052-b2c622c058b5","fotoAutor":"Jana Shnipelson","fotoPagina":"https://unsplash.com/photos/VPl2Wa8UyPE","fotoAlt":"Personas esperan en el banco de una parada de bus en un día de lluvia"},
  {"archivo":"a2-duermes-bien.html","idioma":"es","nivel":"A2","habilidad":"comprension-lectora","titulo":"¿Duermes bien?","desc":"Dormir bien: una noticia real sobre el sueño en Colombia: tener que y hay que + infinitivo","consignas":"es","publico":"adultos","prueba":false,"vivo":true,"nota":"Tablero de prueba v12: lectura de una noticia real, consejos con tener que y hay que.","notaEn":"Test board v12: real news reading, advice with tener que and hay que.","notaPt":"Quadro de teste v12: leitura de notícia real, conselhos com tener que e hay que.","foto":"https://images.unsplash.com/photo-1585577529540-a8095ea25427","fotoAutor":"Shane","fotoPagina":"https://unsplash.com/photos/a8095ea25427","fotoAlt":"Un hombre duerme en la cama"},
  {"archivo":"a2-has-probado.html","idioma":"es","nivel":"A2","habilidad":"expresion-oral","titulo":"¿Alguna vez has probado…?","desc":"Probar comidas: sabores, frutas y postres del mundo: pretérito perfecto de experiencia: he probado, nunca he probado, ya / todavía no","consignas":"pt","publico":"adultos","prueba":false,"vivo":true,"nota":"Un mercado de frutas y comida de la calle: qué has probado y qué no.","notaEn":"A fruit market and street food: what you have tried and what you haven't.","notaPt":"Uma feira de frutas e comida de rua: o que você já provou e o que não.","foto":"https://images.unsplash.com/photo-1609780447631-05b93e5a88ea","fotoAutor":"Alexander Schimmeck","fotoPagina":"https://unsplash.com/photos/market-stall-with-fresh-tropical-fruit-2zJhA9RSkys","fotoAlt":"Un puesto de mercado lleno de frutas"},
  {"archivo":"a2-que-paso-el-domingo.html","idioma":"es","nivel":"A2","habilidad":"comprension-lectora","titulo":"¿Qué pasó el domingo?","desc":"Un concurso de paella: una noticia real y cómo contar el domingo: pretérito indefinido (G13): cociné, comimos, fue, hizo, estuvo, tuvo","consignas":"es","publico":"adultos","prueba":false,"vivo":true,"nota":"Una noticia real de un concurso de paella y el pretérito indefinido para contar lo que pasó.","notaEn":"A real news story about a paella contest and the simple past (pretérito indefinido) to tell what happened.","notaPt":"Uma notícia real sobre um concurso de paella e o pretérito indefinido para contar o que aconteceu.","foto":"https://images.unsplash.com/photo-1694685367640-05d6624e57f1","fotoAutor":"Rook of Arts","fotoPagina":"https://unsplash.com/photos/a-large-paella-of-seafood-and-rice-on-a-grill-3hVU03NA4q0","fotoAlt":"Una paellera enorme llena de arroz, camarones y mejillones"}
];
