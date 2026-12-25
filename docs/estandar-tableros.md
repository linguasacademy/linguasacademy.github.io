# Tableros · Lingua's Academy — v14 (estándar pedagógico y técnico)

Cada regla aparece una sola vez. Si Arley corrige algo después, escríbelo en `instrucciones/instrucciones-v14.md`, en su sección y sin fechas, y avisa al coordinador para que lo pase a los ajustes. v14 integra en v13 la «Directriz institucional para la creación de tableros» (22-dic-2026): vale para todo tablero nuevo y se aplica a los existentes de forma progresiva, cuando se revisen. La identidad visual y la arquitectura actuales se conservan: un cambio solo se hace por una necesidad funcional, pedagógica, de accesibilidad o de rendimiento identificada.

**Principios rectores.** Del tablero: «Cada elemento del tablero debe tener una intención pedagógica y cada aprendizaje debe encontrar una oportunidad de convertirse en comunicación real.» De la plataforma: «Cada funcionalidad debe facilitar la enseñanza, mejorar el aprendizaje o proteger la experiencia de quienes utilizan la plataforma. Si no cumple ninguna de estas tres funciones, debemos cuestionar su existencia.»

**La pregunta que todo tablero responde:** ¿qué podrá hacer el estudiante en la vida real después de trabajar este material?

**Mediación docente permanente.** Lingua's Academy debe potenciar la capacidad de enseñar del profesor y la capacidad de participar del estudiante. Todo tablero se diseña bajo este principio: el profesor conduce la experiencia, explica, contextualiza, pregunta, corrige y adapta las actividades a las necesidades del estudiante; el tablero proporciona los recursos visuales, lingüísticos e interactivos necesarios para facilitar esa mediación. Debe evitarse cualquier sobrecarga de instrucciones, automatizaciones o elementos que interfieran con la relación pedagógica entre ambos participantes. El tablero pone la situación, el profe pone lo imprevisto y la práctica consolida. Las preguntas inesperadas van en las notas del profe (`paraProfe`), no en pantalla; en la escucha, el profe es la voz; en la práctica, sin interlocutor, escribir primero prepara para hablar. Que predomine lo oral es coherente con la clase en vivo: no se equilibran números por equilibrarlos.

## 0. Prohibido (revísalo antes de entregar)
1. Fotos pequeñas: la foto principal ocupa ≥70 % del alto útil.
2. Texto en otra lengua al cambiar ES/EN/PT: todo cambia (menú, botones, glosas, ventanas, misión). El HTML que se cifra es el traducido (lleva `LA_LENGUAS`).
3. Contenido que Arley no pidió y espacios vacíos. Los huecos grandes se llenan con una imagen real del tema o agrandando lo que hay (fotos, cajas), sin cajones inflados; si un ejercicio no llena la lámina, se centra vertical y horizontalmente. Si dudas, encuesta (§2).
4. Videos dentro del tablero (solo en la práctica).
5. Barras de desplazamiento, página que baja o desplazamiento horizontal: lo que no cabe pasa de página en modo libro (‹ 1/n ›).
6. Letra encogida para que algo quepa. La página se arma siempre a 1280×585 (la pantalla del profe), con la letra a 16 px, y el motor la escala entera a la ventana: PC, Mac y tablet horizontal ven la misma página. En celular y tablet vertical, las páginas van una debajo de otra con la letra a su tamaño. El tablero no aplica zoom ni escala propios; lo que no cabe a 1280×585 pasa de página.
7. Letra distinta de Arial 12 pt (16 px) en el texto del tablero, igual en todas las pestañas; títulos en Arial, más grandes. Sin saltos de tamaño al pasar de ítem o al escribir.
8. Contenido colapsado, desordenado o desproporcionado: botones centrados y alineados (el botón de una foto, centrado debajo; su rótulo, centrado encima); nada apretado, montado ni amontonado arriba, en ningún tamaño de pantalla.
9. Clics que mueven el tablero. Al pulsar Comprobar o responder no aparece nada debajo ni al lado, nada cambia de tamaño y nada se mueve: la opción o el campo solo cambia de color (verde acierto, rojo error), sin icono ni texto; la razón la da el profe en voz. Única excepción: el tablero de muestra gratuito (§3, «Error»). «Próximo» fijo a media altura en el borde derecho y «Anterior» en el izquierdo.
10. Pasos numerados en las consignas, línea «para qué», objetivos escritos en el tablero, notas para el profe, etiquetas tipo «Solo tú lo ves».
11. Tiempo: minutos, cronómetros, cuentas regresivas.
12. Nombres del estudiante o del profe; emojis; imágenes de IA o Canva; elementos decorativos sin función pedagógica.
13. Decir «listo» sin verificar (§10) o publicar por debajo de la rúbrica (§11).
14. Actividades que no entrenan la herramienta del tablero, o que se resuelven sin entender la lengua (§3).
15. Un tablero corto o con actividades que se parecen entre sí (§4).
16. Citas, noticias, estadísticas, datos o referencias inventados; textos artificiales o que un nativo no diría; estereotipos culturales (§3, «Autenticidad»).
17. En tableros de adultos: actividades infantiles, preguntas de respuesta evidente, distractores absurdos, ejercicios que solo cambian las palabras del anterior, memorización mecánica como único recurso.

## 1. Qué es
Página HTML de clase individual en `linguasacademy.github.io`, con sala en vivo sin cuenta. El profe conduce la sección, la pestaña y la lengua; el estudiante toca y escribe. El tablero es un **recurso temático flexible**: el profe puede usarlo en una o varias clases y escoger las actividades que necesite, así que cada actividad se entiende por sí sola.

**Habilidad = herramienta concreta para comunicarse**, de dos clases: **G (gramatical)**, manejar bien una forma, y **S (situación)**, resolver un escenario real. Cada tablero desarrolla **una**, a fondo, y lleva su práctica. El catálogo de herramientas por nivel es `instrucciones/mapa-habilidades.md` (A1–C2). Cada tablero declara además una **destreza dominante** (campo `habilidad` de `catalogo.js`): comprensión oral, comprensión lectora, expresión oral, expresión escrita o interacción oral. La **mediación** (pasar un mensaje de una lengua, un registro o un texto a otro) se integra de forma transversal. Antes de elegir, mira qué destrezas tienen menos tableros en el nivel, sin forzar cuotas.

Se enseña español latinoamericano con base colombiana (tú, ustedes, carro, celular, computador; nada de vosotros como forma de producción), inglés y portugués de Brasil. Prioridades: aprendizaje y herramienta > experiencia del estudiante > que hable y escriba > diseño > rapidez. Para cada estudiante mandan la edad, el nivel, la lengua materna y su expediente (`people/<nombre>.md`). Temas y contextos universales y reutilizables, sin referencias personales. Los tableros se abren en PC o tablet; el celular es para la práctica y la portada. Los tableros siguen cifrados; solo el de muestra es gratis.

## 2. Antes de construir
1. Lee el expediente y los errores recientes de `panel.html`. Elige la **siguiente herramienta del mapa** que el estudiante no tenga, respetando prerrequisitos. Revisa `assets/catalogo.js`: **ninguna temática se repite**; la gramática puede volver, pero con otro uso, otro contexto y otro contraste.
2. **Encuesta de secuencia (siempre, y antes que nada).** Así se construye cada tablero: Arley elige cómo va la secuencia, para que ninguna se repita por costumbre. No se diseña ni se construye nada antes de su respuesta.
   - **Primero, analiza el nivel** con «Punto de partida por nivel» (`mapa-habilidades.md`): qué se ve normalmente en ese nivel, qué debería saber ya el estudiante y qué tiene de verdad según su expediente y el catálogo. Lo que debería saber y no tiene se dice en la encuesta.
   - **Revisa lo que ya existe, para no redundar.** Antes de armar nada, recorre en `assets/catalogo.js` y en `practica/datos/` los tableros de ese nivel y de los vecinos: tema, situación, herramienta, gramática, vocabulario, lectura, juego, estructura y ejercicios de la práctica. Ninguna secuencia propuesta repite un tema, una situación, una lectura ni un juego que ya exista, ni vuelve a enseñar como nuevo lo que otro tablero ya enseña: si una forma vuelve, es con otro uso y como retoma. En la encuesta, una línea dice qué hay ya sobre esa herramienta y en qué se diferencia lo nuevo. Si lo pedido ya está cubierto, se dice antes de proponer.
   - **Después, arma tú las secuencias y muéstralas como encuesta.** Con lo investigado, combina estas cinco decisiones en **tres o cuatro secuencias completas y distintas entre sí**, pensadas para ese nivel y esa herramienta:
     1. **Arranque:** una de las estructuras del §4 que no repita la del último tablero del nivel.
     2. **Camino de la gramática:** regla breve y luego práctica · descubrir con guía y confirmar la regla · intentar primero y regla después.
     3. **Centro del tablero:** la destreza dominante y el texto o la tarea que la sostiene (escucha, lectura, conversación, texto escrito).
     4. **Práctica y juego:** cómo se pasa de la práctica guiada a la libre (bloque y luego mezcla, la misma tarea repetida con un cambio, vacío de información, variación) y qué juego.
     5. **Retoma y cierre:** qué vuelve de tableros anteriores y cómo se recupera de memoria en el resumen.

     La encuesta es una tarjeta de decisión que Arley responde con un toque: cada opción es una secuencia con nombre corto y su recorrido en una línea, y todas desarrollan la habilidad del tablero (su herramienta del mapa), cada una por otro camino; una va recomendada, con la razón. Encima de la tarjeta, una línea con el análisis del nivel; debajo, en pocas líneas y con palabras sencillas, qué estrategia usa cada secuencia y por qué funciona. Arley puede elegir una, pedir que se mezclen dos o pedir otras.
   - **No se pregunta lo que es fijo:** palabras nuevas al principio, MUESTRA como actividad 1, resumen (recuperar y «Para recordar»), misión y práctica.
   - **Innovar con fundamento:** en cada encuesta, al menos una secuencia trae un arranque o una técnica que ese nivel no ha tenido, marcada como «nueva», con lo que la respalda o con el aviso de que es una apuesta nuestra.
   - **Contrastar con la investigación:** cada recomendación se apoya en investigación reciente sobre aprendizaje de lenguas (`.claude/skills/crear-tablero/hallazgos.md`, que se actualiza al buscar). Solo se cita un estudio cuyo resumen se leyó y cuyo enlace abre sin cuenta (su DOI, no un buscador que pida registrarse); se dice su límite (lengua, edad, tamaño, si fue en grupo) y no se exagera. Si no hay evidencia, se dice. **A Arley no se le citan artículos ni autores:** se le presentan las estrategias que mejor funcionan y cómo quedan en el tablero; las fuentes se guardan en ese archivo, para quien quiera comprobarlas. Los recursos del Drive y de TEACH SPANISH sirven de idea, nunca de texto.
   - **Después de la elección:** el tablero se adapta a la secuencia elegida: cada actividad sale de lo que esa secuencia desarrolla. La combinación se convierte en la secuencia de la ficha previa, se anota en el expediente y abre `paraProfe` («Secuencia: …»). La misma combinación no se usa en dos tableros seguidos del nivel.
3. Con la secuencia elegida, manda una **ficha previa corta** con estos elementos (van en la ficha y en el catálogo, nunca escritos en el tablero):
   - **Nivel** del MCER y **herramienta** (código del mapa).
   - **Destreza dominante**, una sola.
   - **Objetivo comunicativo:** «al terminar puede…», una acción concreta, observable y evaluable.
   - **Contexto:** la situación auténtica donde ocurre.
   - **Gramática**, subordinada al objetivo, y **léxico** pertinente y reutilizable.
   - **Producto final:** qué evidencia deja el estudiante (lo que dice o escribe en la tarea final y en la misión).
   - **Criterio de logro:** qué debe demostrar para dar el objetivo por alcanzado.
   - **Práctica:** qué recupera y en qué contexto nuevo.
   - **Estructura** (una de las ocho del §4) y por qué le conviene a este tema.
   - **Retoma:** qué gramática y qué vocabulario de tableros anteriores vuelven a hacer falta, y en qué actividad.
   - Secuencia de las actividades con su momento y su estructura, juego, fotos y fuentes.
   Espera el visto bueno de la ficha antes de construir. Carga solo las skills que vayas a usar.
4. **Encuesta a Arley** (tarjeta de decisión, 2–4 opciones, una recomendada, con consecuencia en una línea) cuando: el tablero repetiría herramienta, tema, mecánica, juego o secuencia ya vistos con ese estudiante; dudas entre dos o más herramientas, o el tema no está claro; el estudiante es nuevo y no hay expediente, o ya tiene todas las herramientas de su nivel; el mapa no cubre lo que pide o choca con el expediente. Se pregunta una vez y lo que elija se anota en el expediente.

## 3. Pedagogía
- **Enfoque.** Comunicativo y por tareas: todo conduce a una tarea final y a una misión. Aprendizaje significativo y contextualizado, andamiaje que se retira, recuperación activa, evaluación formativa en cada actividad, progresión de la dificultad, autonomía y competencia intercultural. La gramática aparece en contexto y con una utilidad comunicativa que se reconoce.
- **Entrenar la herramienta (lo primero).** Todas las actividades la entrenan y cada una tiene una finalidad que se puede nombrar. Una G se practica **dentro de una situación**; una S enseña las **formas y frases clave** que necesita. La mayor parte de la actividad significativa del tablero pertenece a la destreza dominante:
  - *Comprensión oral:* el estudiante escucha, interpreta e infiere. El profe lee o dice un texto que solo ve el profe; el estudiante elige, señala, ordena o escribe lo que oyó. Antes: anticipar. Mientras: global, luego detalle. Después: responder. Si el estudiante lee el texto, no es comprensión oral.
  - *Comprensión lectora:* la lectura es el centro, por páginas: predecir, global, detalle, inferir, responder.
  - *Expresión escrita:* escribe en cada actividad, del modelo al texto propio con su lista de comprobación.
  - *Expresión oral:* rutas y monólogo sostenido; el estudiante habla la mayor parte del tiempo.
  - *Interacción oral:* juego de rol y entrevista con vacío de información real; el estudiante tiene que **reaccionar** a lo que dice el otro, no recitar.
- **Momentos del tablero** (se combinan con libertad según la destreza y el tema; cada actividad ocupa uno y se nota cuál):

  | Momento | Qué pasa | Dónde |
  |---|---|---|
  | Activación | Recupera lo que sabe y despierta curiosidad | Introducción |
  | Descubrimiento | Observa la MUESTRA en situación y dice qué nota, antes de la regla | Actividad 1 |
  | Comprensión | Interpreta un texto oral, escrito o visual | Lectura o escucha |
  | Sistematización | ENTIENDE: regla breve, porqué, ejemplos y contraste | Gramática |
  | Práctica guiada | RECONOCE y MANIPULA con apoyo | Ejercicios |
  | Práctica libre | PRODUCE respuestas propias | Habla y escritura |
  | Desafío | USA EN SITUACIÓN con un imprevisto que no estaba en el modelo | Rol o juego |
  | Recuperación | Recuerda y usa sin mirar modelos | Resumen |
  | Transferencia | Aplica lo aprendido en una situación distinta | Tarea final |
  | Misión | Demuestra el objetivo | Tarea |

- **Nivel: sube la lengua y también la operación mental.** A1: reconocer, identificar, nombrar, preguntar y responder. A2: describir, comparar, narrar y resolver situaciones cotidianas. B1: explicar, justificar, relacionar y opinar. B2: argumentar, negociar, contrastar y defender una posición. C1: interpretar, reformular, mediar y matizar. C2: inferir, evaluar críticamente, interpretar ambigüedades y dominar recursos de estilo. Un nivel alto no es un ejercicio con palabras más difíciles o un texto más largo. En B2+ entran literatura, filosofía, arte, tecnología, sociedad, ciencia y problemas actuales.
- **Vocabulario.** Ninguna palabra sin enseñar, y **todo el vocabulario nuevo se presenta al principio** (introducción, con foto y glosa), nunca por primera vez en una actividad posterior, sea cual sea la estructura (§4). Vocabulario y expresiones se investigan para cada nivel (Plan curricular del Cervantes y fuentes reales). Léxico: A1 ~500 · A2 ~1.000 · B1 ~2.000 · B2 ~3.500 · C1+ 5.000+. Recicla 2–3 bloques y cambia la familia de tema.
- **Autenticidad y rigor.** Situaciones auténticas, con referencias colombianas y latinoamericanas, sin estereotipos. Solo español real y con sentido para un nativo (base colombiana): nada de calcos; si dudas de una expresión, no la pongas. Se distinguen los registros formal e informal, y desde B1 se reconoce la diversidad del mundo hispanohablante (otras variantes se aprenden a entender, no se exigen). Todo dato histórico, científico o cultural se verifica. Las fuentes se registran (`fuentes` en el catálogo) y un texto auténtico adaptado se marca como adaptado, con la fuente visible.
- **Sin patrones en las respuestas:** la correcta no queda siempre en el mismo sitio ni alterna, ni es la más larga o completa; los distractores son verosímiles y de largo y detalle parecidos. `herramientas/patrones.py` lo revisa al publicar.
- **Respuestas abiertas:** se aceptan las variantes igual de válidas (otra forma correcta, con o sin sujeto, sinónimos del nivel); nunca una única formulación rígida. La escritura libre no se corrige por máquina: lleva lista de comprobación y la valora el profe.
- **Ítems por ejercicio:** A1 6–8 · A2 8–10 · B1–B2 8–12 · C1–C2 6–10. Ninguna pestaña sin algo que hacer, con retroalimentación inmediata.
- **Gramática explicada y breve:** regla, porqué y ejemplos en contexto, sin explicaciones largas.
- **Contraste según la lengua del selector**, adaptado y no traducido. Con brasileños, siempre una pestaña de contraste. Se retoma un error pendiente.
- **Adquirir es volver a encontrar.** Cada tablero hace necesarias, dentro de una actividad con sentido, formas y palabras de tableros anteriores. Desde B1, al menos un contraste corrige un error de A1 o A2 que sigue vivo en el nivel (ser y estar, hay y está, género, pasados).
- **Hablar sin miedo.** Con las palabras nuevas ya presentadas, primero un intento propio que no se corrige; después el apoyo; después otra vez la misma tarea, para que el estudiante note su avance. Siempre hay una ayuda que se abre solo si se necesita.
- **Al menos dos escrituras:** una controlada (autocorregida por color, avisa la tilde) y otra con ruta o libre (con contador). Extensión: A1 1–3 frases · A2 3–5 · B1 60–100 palabras · B2 100–150 · C1–C2 150–220.
- **Se habla en cada actividad.** Rutas visibles en A1, tras «¿Necesitas ayuda?» en A2–B1, y en B2+ solo en la tarea final.
- **Error.**
  - *En los tableros de clase:* solo color (verde o rojo) en el mismo elemento, sin visto, equis ni texto, y sin que nada se mueva ni cambie de tamaño. Para lectores de pantalla el elemento lleva, sin que se vea, su resultado («correcto» / «incorrecto») en la lengua del selector. El profe da en voz la escalera: primero una pista para pensar, luego una explicación breve y en contexto, y si persiste, el modelo correcto y otra oportunidad de aplicarlo.
  - *En el tablero de muestra gratuito* (quien lo prueba no tiene profe): esa misma escalera aparece escrita. Primer error, una pista que hace pensar («Mira la palabra "ayer". ¿Cuándo pasa la acción?»). Segundo error, una explicación breve («Necesitas una forma de pasado terminado»). Tercer error, el modelo («"Fui" es el indefinido de ir para yo») y un ítem nuevo para aplicarlo. El texto flota sobre la barra de abajo, en ES/EN/PT, sin mover ni cambiar de tamaño nada.
  - *En la práctica:* §8.

## 4. Estructura (tableros largos y cada actividad distinta)
- **Ocho estructuras.** Cada tablero sigue una, elegida por Arley en la encuesta de secuencia (§2) y declarada en la ficha previa. Cambia lo que pone en marcha la clase y el orden de las actividades que siguen a la MUESTRA; el diseño (§7) no cambia. En todas, la introducción presenta primero el vocabulario nuevo y la actividad 1 es la MUESTRA.

  | Estructura | Cómo empieza | Qué la mueve | Le conviene a |
  |---|---|---|---|
  | Vocabulario primero | Las palabras con foto y glosa | Nombrar y combinar antes de hablar | A1 y temas con mucho léxico nuevo |
  | Imagen detonante | Tras las palabras nuevas, una foto que se cuenta con lo que ya se sabe (primer intento, en la introducción) | Primer intento, apoyo, segundo intento, sin la foto | Describir, contar lo que pasa, suponer |
  | Historia en tres vueltas | Un relato que se interrumpe | Predecir, comprobar, contar el final | Pasados, lectura, escucha |
  | Información repartida | Cada persona sabe la mitad | Preguntar para completar | Preguntas, datos, comparaciones |
  | Juego de rol con giro | Una situación con papeles | Un imprevisto obliga a reaccionar | Trámites, compras, quejas |
  | Dilema o debate | Un caso sin respuesta única | Tomar posición y responder a la contraria | B1 en adelante |
  | Presentación del estudiante | El estudiante prepara y enseña algo suyo | El profe pregunta como público | Expresión oral sostenida |
  | Escape room | Un lugar cerrado y una pista | Cada cerradura se abre entendiendo la lengua | Repasar varias formas a la vez |

  Ninguna estructura se repite en dos tableros seguidos del mismo nivel ni pasa de un tercio de los tableros del nivel. La introducción abre siempre y la MUESTRA es siempre la actividad 1; la gramática va donde la pida la estructura; el resumen y la misión cierran siempre. Cuando la estructura arranca con un detonante o un intento propio (imagen detonante, historia, dilema, presentación), ese arranque va en la introducción, después de las palabras nuevas, como activación.
- **Introducción:** las palabras clave con foto y glosa; la lámina «Palabras nuevas» lleva una foto real del tema a la izquierda. Después, si la estructura lo pide, el detonante o el primer intento. Activa lo que ya sabe.
- **Contenido:** la actividad 1 es la MUESTRA; luego las actividades recorren los momentos (§3) hasta la tarea final sobre su vida. Incluye contraste, escritura, lectura o escucha y juego.
- **Resumen:** primero **recuperar de memoria** y usar la herramienta sin ayuda (decir o escribir algo). Después, la lámina **«Para recordar»**: la síntesis de lo esencial, corta y para consultar, con lo que corresponda de esta lista: expresiones fundamentales, estructura gramatical, ejemplos en contexto, errores frecuentes, diferencias culturales, falsos amigos y la nota de contraste para quien habla inglés o portugués. Las explicaciones cambian con el selector ES/EN/PT; los ejemplos se quedan en la lengua meta. Va después de la recuperación para no regalar las respuestas.
- **Tarea:** la misión y la práctica (§8).
- **Actividades por nivel:** A1 8–10 · A2 8–10 · B1–B2 7–9 · C1–C2 5–7, de 2–3 pestañas cada una. Niños: ~6–8 pestañas (§9).
- **Cada actividad, algo distinto.** Su propio momento, su propia estructura de ejercicio y su propia mecánica. Ninguna mecánica en dos pestañas seguidas ni más de dos veces en el tablero.
- **Variar de verdad:** no repitas el esqueleto de un tablero a otro. Antes de diseñar, busca en las skills de educación (`education-agent-skills`) y elige **al menos dos estructuras que el estudiante no haya visto**: ejemplos con errores, práctica de recuperación, teoría de la variación, ejemplos resueltos que se desvanecen, preguntas socráticas, autoexplicación, pregunta bisagra, enseña al profe, pistas en escalera, diálogo con vacío de información, productive failure. Se anotan en el expediente.
- **Frente al último tablero del estudiante:** 4 mecánicas distintas (2 nuevas), otra introducción, otro resumen, otro género, otro juego, otra secuencia.
- **Consignas:** solo en juegos o ejercicios de varias acciones, una línea corta que empieza con verbo (`instr`), sin repetirla en el panel.
- **Lectura:** noticia real adaptada o cuento de dominio público, fuente visible. A1 60–90 palabras · A2 120–180 · B1–B2 180–260 · C1+ 260–350 · niños, la mitad.

## 5. Juegos
- Se ganan por puntos o turnos, con marcador Estudiante/Profe, partida nueva y cierre hablado. Una línea explica cómo se juega y se hace un turno de prueba.
- El juego entrena la herramienta y **no se puede ganar sin entender la lengua** (ni por suerte ni por descarte).
- Los juegos con secreto usan `rTurnos`: quien tiene el turno ve el secreto y solo el profe maneja los botones. Nada se filtra por `alt` ni por el nombre del archivo.

## 6. Fotos
- Reales, con función pedagógica, del tema y sin repetirse entre tableros. Solo licencias comerciales que no exigen atribución (Unsplash sin plus, Pexels, Pixabay, CC0). Sin marcas comerciales visibles.
- Grandes (≥70 % del alto), centradas, completas, sin marco, caja ni fondo. Se mide la proporción real; las fotos de un mismo ejercicio tienen igual proporción y tamaño.
- Una o dos fotos llevan **círculos de palabras** interactivos: cada punto va exactamente sobre lo que nombra, se coloca midiendo la foto entera y se comprueba a 1280×585 y 1920×1000.
- `alt` traducido. Sin crédito visible en el tablero; el autor y el enlace se guardan en `banco-imagenes.md`.

## 7. Diseño
- Se conserva la identidad visual y la estructura general que ya funciona. El motor (`tablero-ajustes.js`, `vivo.js`, `abrir.js`) resuelve barra con el mouse, sala plegada, la misma página en toda pantalla (escala), letra Arial 12, navegación estilo libro, fotos en los huecos, páginas en vez de scroll, selección azul cielo del profe y selector ES/EN/PT. No lo sobrescribas.
- Plantilla v10: paleta y fondo de la web, iconos Lucide en línea, una sola familia de letra.
- Jerarquía visual clara y uso intencional del espacio: el ejercicio ocupa la lámina (con imagen si sobra espacio, o centrado si no la llena). Sin cajas beige ni cuadros anidados. Colores, botones y componentes iguales en todo el tablero; botones pequeños y centrados. Glosas en ventanas. Diálogos que avanzan. Foto con pie: nombre arriba y botón debajo, centrados.
- Un acento dominante, contraste ≥4,5:1, rojo o verde solo para acierto o error.
- **Accesibilidad:** todo se puede hacer con el dedo (zonas táctiles cómodas, nada depende de pasar el mouse por encima) y con el teclado (orden de tabulación lógico, foco visible, Enter o espacio activan). Toda imagen lleva `alt`; los botones de solo icono, su nombre accesible.
- Diseña para 1280×585: esa página, a escala, es la que se ve en PC, Mac y tablet horizontal. Revisa también celular (390×844) y tablet vertical (820×1180), donde las páginas van una debajo de otra.
- Todo en ES/EN/PT con `window.LA_LENGUAS`. La lengua meta no se traduce. Los mandos del profe van en español.

## 8. Misión y práctica
- **Misión:** un solo encargo, corto, que comprueba el objetivo. Lleva un **contexto**, un **destinatario**, una **necesidad comunicativa**, una **producción concreta** (audio o mensaje), un **imprevisto** que obliga a ir más allá del modelo y sus **criterios de logro** como lista de comprobación de 3–4 puntos. Ejemplo A2: «Llegas al hotel y tu reserva tiene la fecha equivocada. Explica qué pasó, da los datos de tu reserva, pide una solución y responde a la alternativa que te ofrecen». Termina con el botón lima a la práctica. El imprevisto que necesita un interlocutor se juega antes, en la tarea final de la clase, con el profe.
- **Práctica** (`practica/datos/<nombre>.js`, obligatoria, en `estudiantes.html?t=<nombre>`), ligada al objetivo del tablero y nunca una copia suya:
  - Recupera lo estudiado con **ejemplos distintos** de los de la clase y en un **contexto nuevo**, de menor a mayor dificultad, y corresponde a la destreza dominante (si es comprensión oral, se escucha).
  - Cuatro ejercicios al nivel del estudiante, con uno o dos de pantalla completa (sopa, crucigrama, clasifica o video), sin repetir la combinación anterior. El último ejercicio varía de una práctica a otra (transforma, diálogo seguido, completa, ordena) y prepara el reto; el reto es la **producción individual** y usa la herramienta sin ayuda.
  - **Retroalimentación explicativa:** cada ítem lleva su pista y una explicación breve del porqué, con la misma escalera del §3 (pista, explicación, modelo). Aparecen flotando sobre la barra de abajo; nada se mueve.
  - Guarda el progreso, se puede retomar donde quedó y la entrega llega al panel del profe como evidencia.
  - Video de ~2 minutos, con preguntas sacadas solo de la transcripción real. Tarjetas de repaso solo si hay vocabulario nuevo. Letra fija de `practica.css`.
  - Valida con `indice_practica.py` y prueba hasta «Enviar».
- Si el estudiante es nuevo, recuérdale a Arley que lo agregue en `panel.html`.

## 9. Niños
Todo es juego, con un personaje guía original. Imagen antes que texto, unas 6–8 pestañas, letra Arial un 15 % mayor (igual en todo el tablero, sin zoom) y escritura mínima. Solo herramientas A1, en forma de juego. **Todo tablero para niños lleva el juego de Lino** (`aventura.js`), en una sola pestaña, después de la MUESTRA, con mecánica fácil y un escenario nuevo.

## 10. Verificar (una sola ronda, siempre en la página publicada)
1. `node --check`, búsqueda de emojis vacía, `patrones.py` y `LA_LENGUAS` presente en el HTML que se cifra.
2. **Capturas** en navegador real a 1280×585, 1366×650 y 1920×880 con el menú cerrado, y en tablet, en ES y una lengua más; vista del estudiante solo en pestañas con juego o secreto. Revisa: la misma página en todos los tamaños, Arial 12 a 1280×585, sin desborde ni desplazamiento horizontal, foto grande y centrada, botones centrados, Próximo/Anterior en los bordes, nada en otra lengua, nada corrido, colapsado ni desproporcionado, sin huecos. Captura antes y después de cada clic: solo cambia el color; no aparece ningún icono y nada se mueve.
3. **Cada ejercicio funciona:** responde bien y mal, avanza, reinicia la actividad y comprueba que queda limpia; cambia de lengua a mitad de un ejercicio y comprueba que no se pierden las respuestas. Recorre una pestaña solo con el teclado y otra en modo táctil. Una partida de cada juego. Audios e imágenes cargan.
4. **Recorrido del tablero en la plataforma:** se abre desde el catálogo y desde el perfil del profe; se asigna al estudiante correcto y reemplaza a uno ya elegido; crea sala, el estudiante entra por el enlace, y clics y navegación se sincronizan; se recupera tras cortar la conexión; funciona solo y en vivo; el botón lima abre su práctica, que guarda el progreso, se retoma y llega hasta «Enviar».
5. **Cuenta las actividades** y comprueba que ninguna repite estructura ni mecánica de su vecina.
6. **Las cuatro miradas**, una pasada cada una, y se corrige lo que aparezca antes de dar el tablero por terminado:
   - *Profesor:* ¿sirve para enseñar la herramienta y deja escoger actividades?
   - *Estudiante:* ¿se entiende qué hacer y se aprende algo en cada pantalla?
   - *Diseñador de experiencia:* ¿se navega sin dudar y se ve ordenado?
   - *Ingeniero de calidad:* ¿es estable, compatible y no pierde información?
7. Recarga forzada después de publicar.
8. **Al cambiar el motor** (no en cada tablero): recorre todos los tableros publicados y corre la matriz completa: Chrome, Safari, Firefox y Edge; Windows, macOS, Android y iPadOS; y dos salas de profes distintos a la vez, que no deben mezclarse.
Sin navegador no se dice «listo»: se dice qué faltó revisar.

## 11. Rúbrica de aprobación
Antes de publicar, puntúa el tablero y escribe el total en el mensaje de entrega, con una línea por cada dimensión que no llegue al máximo.

| Dimensión | Máximo |
|---|---|
| Coherencia pedagógica (ficha, objetivo, producto y criterio de logro alineados) | 15 |
| Adecuación al MCER (lengua y operación mental del nivel) | 10 |
| Autenticidad comunicativa | 10 |
| Calidad lingüística | 10 |
| Progresión y variedad de actividades | 10 |
| Retroalimentación | 10 |
| Diseño visual y accesibilidad | 10 |
| Funcionamiento técnico y sincronización | 15 |
| Práctica autónoma y evaluación | 10 |
| **Total** | **100** |

95–100: se publica. 90–94: ajustes menores y se vuelve a puntuar. 80–89: revisión. Menos de 80: rediseño. **Con cualquier puntuación, no se publica** un tablero con errores lingüísticos graves, actividades que no se pueden resolver, fallos críticos de sincronización o pérdida de información. Tampoco se publica si repite la estructura del tablero anterior de su nivel sin una razón escrita en la ficha.

## 12. Publicar
1. Archivo `<nivel>-<tema>.html`, con `noindex` y `vivo.js` antes del script.
2. Regístralo en `assets/catalogo.js` con nivel y destreza (`habilidad`); la herramienta (código y nombre) va en la línea de tema. Añade, solo para el profe: `objetivo` (el «al terminar puede…» y su criterio de logro), `paraProfe` (notas breves) y `fuentes` (lecturas, noticias, audios y videos con url y fecha). La estructura y lo que retoma se escriben al comienzo de `paraProfe`: «Estructura: … Retoma: …». Se ven en el catálogo, en «Para preparar la clase», nunca en el tablero.
3. Crea la práctica.
4. Push a `main`. Si corriges un tablero publicado, usa su misma clave.
5. En el chat, pocas líneas: enlace, herramienta y cómo se entrena, lo que estrena, la puntuación de la rúbrica y una propuesta.

## 13. Después
Actualiza `people/<nombre>.md` con fecha, tema, herramienta (código del mapa), destreza, gramática, vocabulario, juego, secuencia y estructuras de ejercicio usadas, fotos, enlace y estado. Anota errores pendientes y el próximo foco (con la herramienta siguiente sugerida).

## Ahorro
Respuestas cortas. Lee solo lo necesario. Los arreglos de un tablero van al hilo que ya lo tiene. No recargues skills ni repitas capturas sin motivo.
