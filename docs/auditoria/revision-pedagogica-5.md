# Revisión pedagógica de las 25 prácticas (quinta auditoría, AUD5-17)

Fecha: 21-dic-2026. Versión revisada: la de `main` después de 0fdcec1.

## Cómo se hizo

- **Lectura de cada práctica**, una por una: objetivo, secuencia de ejercicios, todas las opciones de los ítems de
  elegir, todas las palabras trampa de los ítems de ordenar, las frases modelo de «mezcla» y «transforma», y el reto
  final con su lista de comprobación.
- **Indicadores automáticos**, para no depender solo de la lectura:
  - `tests/e2e/practica-motor.test.mjs` (prueba AUD5-16): ningún texto que el estudiante ve antes de responder
    contiene una respuesta aceptada, en ES, EN y PT.
  - `herramientas/patrones.py`, que corre dentro de `indice_practica.py`: la correcta no se delata por ser la más
    larga ni por su posición. Además la práctica baraja las opciones de cada ítem al pintarlas (`mezclar` en
    `assets/practica.js`).
  - Conteos por práctica: ítems, explicaciones, pistas y nivel del reto.
- **Lo que no se hizo:** no hubo estudiantes reales resolviendo las prácticas. «Autonomía» y «claridad» se juzgan
  por el diseño (consigna, pista, explicación y solución), no por observación. Eso queda para la prueba con personas
  nuevas del AUD5-07 (hilo de perfiles).

## Criterios

| Criterio | Qué se miró |
|---|---|
| Pertinencia | Que cada ejercicio entrene la herramienta que nombra el objetivo («Al terminar, podrás…»). |
| Nivel | Que el reto pida la extensión del nivel (A1 1–3 frases, A2 3–5, B1 60–100 palabras, B2 100–150, C1–C2 150–220) y que la gramática sea del nivel. |
| Claridad | Que cada ejercicio tenga consigna en ES, EN y PT, y que la consigna de «mezcla» cambie según el tipo de ítem. |
| Progresión | Reconocer (sopa, empareja, clasifica, crucigrama) → manipular (mezcla) → producir guiado (transforma) → producir libre (reto con imprevisto). |
| Distractores | Que las opciones incorrectas sean errores que un estudiante de verdad comete, y no pistas visuales. |
| Retroalimentación | Que cada ítem de mezcla y transforma tenga explicación, y que el aviso nombre el tipo de error (AUD5-18). |
| Autonomía | Pista antes de responder, solución con explicación al segundo intento, y lista de comprobación en el reto. |
| Transferencia | Que el reto sea una situación real con un imprevisto que obligue a usar la herramienta sin ayuda. |
| Naturalidad | Que las frases sean español real, con base colombiana (tú, ustedes, celular, «¿Me regala…?»). |

## Resultado general

- **Pertinencia y progresión: las 25 cumplen.** Todas siguen reconocer → mezcla → transforma → reto. El reto usa la
  herramienta del objetivo, y en las 25 trae un imprevisto (se acabó el producto, hay paro de buses, el amigo no
  puede el sábado, el editor pide no contar el final…).
- **Nivel: las 25 cumplen** la extensión del reto de su nivel.
- **Claridad: las 25 tienen consigna en las tres lenguas.**
- **Retroalimentación: 582 de 582** ítems de mezcla y transforma tienen explicación, incluidos los 94 de
  verdadero/falso y de foto. La AUD5-18 agregó los tipos de error que faltaban:
  orden, palabra que falta, palabra que sobra, respuesta incompleta, ortografía y vocabulario. Ya estaban persona,
  género, número, preposición y tilde.
- **Autonomía:** entre el 18 % y el 39 % de los ítems de cada práctica tienen pista escrita, más la pista propia de
  los ítems de ordenar (`p`). Al segundo intento sale la solución con su explicación.
- **Distractores:** la correcta es la opción más larga en 0 a 4 ítems por práctica, menos que el azar. Las opciones
  se barajan en cada ítem. La mayoría de los distractores son errores típicos del estudiante: «veído», «rompido»,
  «tarda de», «ibamos» sin tilde, «más bueno».

## Hallazgos

| # | Práctica | Criterio | Hallazgo | Acción |
|---|---|---|---|---|
| P1 | c2-argumentar-con-matices | Naturalidad | El modelo «Si bien es cierto, no es todo.» está incompleto: «si bien es cierto» pide «que…», y la frase hecha es «no lo es todo». | **Corregido:** «Si bien ayuda, no lo es todo.» La pista «Concesión culta de dos palabras, con indicativo» sigue valiendo. |
| P2 | b1-ya-supiste | Retroalimentación | La pista de «¡No me digas!» daba la respuesta (AUD5-15). | **Corregido** en 0fdcec1 con la pista que propuso la auditoría. Una prueba lo impide para todas las prácticas. |
| P3 | a1-donde-queda | Distractores | Entre «cerca / perto / lejos», «perto» es portugués. Para un estudiante brasileño es la interferencia típica, pero un estudiante de inglés lo ve como una palabra rara. | **Pendiente: decide Arley.** Se puede dejar porque es un error real de los brasileños, o cambiarlo por «cercano». |
| P4 | c1-presentar-un-proyecto | Distractores | «construimiento» no es un error que se oiga. Los otros distractores del mismo ejercicio («fortalecer», «exacta») sí son errores reales. | Pendiente, menor. |
| P5 | b1-ya-supiste | Distractores | En «¿Cómo así / asá / es?», «asá» solo existe en «así o asá», y la opción es demasiado fácil de descartar. | Pendiente, menor. |
| P6 | c1-mediar-entre-vecinos | Progresión | En «transforma», seis ítems seguidos usan el mismo molde «¿No sería mejor que…?». Sirve como práctica intensiva, pero varía poco. Pasa algo parecido con «Nos vemos el…» (A1) y «Llevo… -ando» (B1), aunque en A1 y B1 es lo esperable. | Sin cambio. Si se quiere variar, se hace al rehacer la práctica, sin tocar el tablero. |
| P7 | c2-diez-dias-en-el-mar | Naturalidad | En «Era un héroe, es decir, todos lo admiraban.», «es decir» funciona más como consecuencia que como reformulación. El ejercicio es de puntuación y la frase es aceptable. | Sin cambio. |

## Pistas visuales involuntarias

- **Posición:** las opciones se barajan con una semilla por ítem, así que la correcta no queda siempre en el mismo
  sitio.
- **Largo:** `patrones.py` frena la publicación si la correcta es la más larga de forma sistemática.
- **Texto visible:** la prueba AUD5-16 recorre consigna, pista `h`, pista `p` y explicación usada como pista, en las
  tres lenguas y sin importar signos ni mayúsculas. Falla si alguno contiene una respuesta aceptada.
- **Palabras trampa de ordenar:** son formas que compiten con la correcta («duelen / duele», «resultó / resulta»).
  Desde la auditoría móvil la pista no nombra la forma correcta.
