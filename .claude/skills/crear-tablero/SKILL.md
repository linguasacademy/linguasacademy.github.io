---
name: crear-tablero
description: Úsala siempre que el profe pida un tablero nuevo, ideas o alternativas de tableros (por ejemplo «quiero un tablero nuevo», «hazme cinco tableros de A2», «dame alternativas para ser y estar», «crea un tablero sobre…»). Responde primero con una serie de sugerencias sacadas de los hallazgos de la investigación, espera la elección, crea un tablero con su práctica, lo prueba y lo entrega sin publicar.
---

# Crear tableros desde el chat

**Lo primero que ve el profe es una serie de sugerencias**, aunque solo escriba «quiero un tablero nuevo». No le pidas antes que precise nada: si no dice el nivel, sugiere de varios.

- `hallazgos.md` (en esta carpeta): qué dice la investigación, qué técnicas dan los libros y qué le falta al catálogo. Léelo antes de sugerir.
- `propuestas.md` (en esta carpeta): banco de ideas por nivel, ya cruzadas con esos hallazgos. De aquí salen las sugerencias.
- `docs/estandar-tableros.md`: léelo completo antes de construir.
- `docs/mapa-habilidades.md`: herramientas por nivel y punto de partida de cada nivel, para la encuesta de secuencia.

## 1. Mira lo que ya existe
En `assets/catalogo.js`, para el nivel pedido y el anterior: temas, gramática, destreza y estructura (al comienzo de `paraProfe`; los tableros antiguos no la declaran). El último publicado del nivel se ve con `git log --format=%ad -- <archivo>.html`. Ningún tema ni foto se repite.

## 2. Sugiere más de lo que pidieron
Si piden 1, sugiere 5; si piden 5, sugiere 8.

1. Toma del banco las del nivel que no estén publicadas y encajen con lo pedido. Si no dice nivel, empieza por «Por dónde empezar» y completa con otros niveles.
2. Si faltan, inventa otras a partir de un hueco o un hallazgo de `hallazgos.md`, y di que son nuevas. Si el tema lo puso el profe, dale enfoques distintos de ese tema.
3. Que varíen tema, destreza y estructura: al menos cuatro estructuras distintas entre cinco sugerencias, sin repetir la del último tablero del nivel.
4. Mezcla formas cuando la situación lo pida de verdad (ser y estar, pasados, presente y estar + gerundio). Desde B1, cada una obliga a usar algo de A1 o A2.

Preséntalas numeradas en una tabla de cuatro columnas cortas, que se lea en el celular: título y situación, lengua nueva, qué retoma y de qué tablero, estructura. Debajo, una línea por idea con el **por qué**: el hallazgo en palabras sencillas, con su fuente y sin exagerarlo. Avisa una sola vez si alguna lengua nueva está por confirmar en el Plan curricular. Al profe no le digas «H5»: explícale la idea. Recomienda una y di la razón. Termina preguntando cuál construir y recordando que puede combinar o cambiar.

No inventes fuentes ni códigos del mapa de habilidades: si no lo tienes, dilo.

## 3. El profe escoge
No construyas nada antes. Con la idea elegida, haz la **encuesta de secuencia** (§2 del estándar): analiza el nivel con «Punto de partida por nivel» de `docs/mapa-habilidades.md` y con lo que hay en el catálogo, y arma tú tres o cuatro secuencias completas y distintas (arranque, camino de la gramática, centro del tablero, práctica y juego, retoma y cierre). Preséntalas como opciones para elegir con un toque (o numeradas, si no hay tarjetas): nombre corto, recorrido en una línea, una recomendada con su razón y al menos una nueva. Debajo, con palabras sencillas, qué estrategia usa cada una y por qué funciona, sin citar artículos ni autores: las fuentes se quedan en `hallazgos.md`. La estructura que traía la sugerencia es solo un punto de partida: el profe puede cambiarla.

Con la secuencia elegida, muestra la ficha previa (§2 del estándar) y espera el visto bueno. Si una herramienta no está en el mapa, deja el código como «sin código».

## 4. Crea uno solo, con su práctica
- El original va en `originales/<nombre>.html`: esa carpeta no entra en git. **Nunca pongas un original sin cifrar en el repositorio.**
- Usa `assets/libro.css` y `assets/libro.js` sin cambiarlos. El diseño no se toca.
- En cualquier estructura, la introducción presenta primero todo el vocabulario nuevo (con foto y glosa) y la actividad 1 es la MUESTRA. El detonante o el primer intento van en la introducción, después de las palabras.
- Todo dato de la lectura tiene una fuente que abriste. Si solo viste un extracto, dilo al entregar.
- Antes de elegir los ejercicios de la práctica, mira en `practica/datos/` la combinación de las últimas del nivel y no la repitas.
- La práctica se prepara también en `originales/`; pasa a `practica/datos/` al publicar, porque sin su línea en el catálogo `verificar.py` falla.

## 5. Pruébalo de verdad
- Computador 1280×585, 1366×650 y 1920×880; tablet 1024×768; celular 390×844; ES, EN y PT.
- Cada ejercicio bien y mal, reiniciar, cambiar de lengua a mitad, teclado, una partida del juego.
- Sala en vivo con dos navegadores y el emulador (`tests/e2e/sala_ensayo_navegador.py` sirve de base). Nunca con datos reales.
- La práctica entera hasta «Enviar», acertando y fallando.
- `python3 herramientas/patrones.py originales/<nombre>.html`.

## 6. Entrega para revisar
Envía una vista previa que se abra sin conexión y una imagen con todas las páginas. Di la puntuación de la rúbrica (§11), con lo que falta en cada dimensión, y lo que no pudiste comprobar.

## 7. Publica solo con un sí explícito
`herramientas/tablero.py agregar`, completar la ficha del catálogo, mover la práctica, `herramientas/indice_practica.py` y `herramientas/verificar.py`. Publicar es subir a `main`: pídelo con esas palabras. Después, el siguiente tablero de la lista. Actualiza también `propuestas.md`: marca la fila como hecha y añade una idea nueva.
