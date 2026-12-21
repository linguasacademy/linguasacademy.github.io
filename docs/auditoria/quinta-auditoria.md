# Quinta auditoría integral (21-dic-2026): matriz de los 27 puntos

Versión revisada por los auditores: c0c2cfe. Versión publicada al cerrar: f5d5bbc (practica.js 2026122300), y los commits posteriores de los otros hilos.
Durante la quinta auditoría no se agregaron funciones nuevas.

Cuatro hilos de trabajo se repartieron los puntos:

- perfiles: AUD5-01 a 08;
- tableros: AUD5-09 a 11;
- sitio: AUD5-22 y 23;
- este documento y el resto: AUD5-12 a 21 y 24 a 27.

Las filas de los otros hilos se copian de sus informes:

- `/mnt/project-files/auditoria5/aud5-09-11-tableros.md`;
- `/mnt/project-files/auditoria-5/aud5-22-23.md`;
- `docs/auditoria/quinta-perfiles.md`.

## Cómo leer la matriz

**Estado**, con las palabras de la auditoría:

- **Aprobado:** se comprobó y no había nada que corregir.
- **Corregido:** había un problema, se corrigió y la corrección se comprobó.
- **Pendiente:** falta una comprobación que no se pudo hacer aquí.
- **Bloqueado:** no se puede avanzar sin una decisión o un recurso de Arley.

Nada se marca aprobado solo por estar implementado.

**Tipo de prueba**, que la auditoría pide distinguir:

- **Automatizado:** una prueba del repositorio que corre sola. Muchas corren en cada publicación (Publicar se
  detiene si fallan).
- **Simulado:** se ejecutó en un navegador real (Chromium en Linux), en un emulador de Firebase o con medidas de
  pantalla emuladas, pero no en el aparato ni en el servicio de verdad.
- **Equipos físicos:** en aparatos reales. **Ninguna prueba de esta quinta auditoría se hizo en equipos físicos.**
  El guion para hacerlo está en `docs/auditoria/equipos-reales.md`.

## Matriz

| Punto | Estado | Problema encontrado | Acción realizada | Archivos | Evidencia | Dispositivos y tipo | Resultado | Commit |
|---|---|---|---|---|---|---|---|---|
| AUD5-01 | Corregido | La pestaña de tareas por corregir pintaba todas las entregas seguidas. Inicio, lista y ficha no tenían tarjetas infladas. | Tareas por tandas (ver AUD5-02). El resto se revisó y quedó igual. | assets/panel-espacio.js, assets/espacio.css | Capturas a 1366×768 y 390×844 | Chromium · simulado | Sin desbordes; la próxima actividad queda arriba | 3065e73 |
| AUD5-02 | Corregido | Con 50 estudiantes y 200 tareas, la página de tareas medía 26.422 px en el computador y 38.627 px en el celular. | Tareas de 15 en 15 con «Mostrar 15 más · quedan N». | assets/panel-espacio.js, assets/i18n.js, assets/espacio.css | Escenarios 0/0, 3/5, 10/30, 30/100 y 50/200. Con 50/200 la página baja a 4.430 px en el computador y 6.371 px en el celular. | Chromium · simulado | Navegable en los cinco escenarios | 3065e73 |
| AUD5-03 | Corregido | Sin conexión, el aviso de error reemplazaba el nombre del primer estudiante. Las notas se quedaban en «Guardando…» sin fin. No había reintento. | Aviso propio, «quedó guardado en este equipo» y reintento al volver la red. | assets/panel.js, assets/panel-espacio.js, assets/i18n.js, assets/espacio.css | Prueba con la red cortada: 13 comprobaciones | Chromium · simulado | Sin pantallas en blanco ni cargas sin fin | 3065e73 |
| AUD5-04 | Aprobado en el panel (simulado); sala automatizada | Ninguno en el panel. Al terminar la clase no hay «Volver a la ficha» en el tablero (los tableros no se tocan). | Ninguna. | — | Recorrido completo con datos falsos. Los pasos 7 a 11 (abrir la sala, compartir el enlace, dar la clase, cerrarla) los cubre `sala_vivo_navegador.py` en cada publicación. | Chromium · simulado y automatizado | Sin pasos sobrantes | 3065e73 |
| AUD5-05 | Corregido | Agregar un estudiante y salir mientras se guardaba devolvía al profe a la ficha. | Agregar un estudiante respeta la vista elegida. El caso obligatorio de crear una tarea ya estaba bien. | assets/panel-espacio.js | Búsqueda y filtros al volver y al recargar; crear una tarea e ir a Inicio deja al profe en Inicio | Chromium · simulado | Todas las comprobaciones OK | 3065e73 |
| AUD5-06 | Corregido | Si el profe cambiaba de estudiante mientras se guardaba, la ficha a la vista podía mostrar datos del anterior. En la base siempre quedaba en el estudiante correcto. | Al terminar de guardar, solo se toca la ficha si sigue siendo la del mismo estudiante. | assets/panel-espacio.js | Doble clic (una sola llamada), recarga, cinco estudiantes seguidos, segunda pestaña | Chromium · simulado | 13 de 13 OK | 3065e73 |
| AUD5-07 | Corregido (simulado); pendiente con personas | El estudiante nuevo veía «Practicar este tema» sin tema, y ningún lugar decía qué idioma aprende. | «Para empezar» y «Aprendes español · Nivel A1». | assets/perfil.js, assets/perfil.css | Capturas a 1366 y 390 | Chromium · simulado | Falta la prueba con personas que no conocen la plataforma | 3065e73 |
| AUD5-08 | Aprobado | Ninguno: el código ya conservaba el estado. | Prueba nueva: recarga en cada momento pedido. | tests/e2e/continuidad_navegador.py | La prueba pasa en cada publicación | Chromium · automatizado | Sin respuestas duplicadas ni notas que cambien | 3065e73 |
| AUD5-09 | Aprobado | Ninguno: el diseño de los tableros se conservó. | Sin rediseño. | — | Barrido de los 25 tableros a 768×1024, 1024×768, 1180×820 y 1920×1080: 0 fallas. | Chromium · automatizado y simulado | PC y tablet iguales que en la cuarta auditoría. | 11afe2d |
| AUD5-10 | Corregido; quedan pendientes | En celular vertical se cortaban el «−» del marcador, algunas opciones y las fichas de «Palabras nuevas». | En pantallas de menos de 560 px: marcador en dos líneas, pregunta arriba y opciones debajo. | assets/libro.css | 250 combinaciones. Secciones con fallas antes: 44 a 320 px, 29 a 360 px y 27 a 390 px. Después: 5 a 320 px y 0 a 360 y 390 px. | Chromium · simulado | Quedan 5 secciones a 320 px. El teclado virtual y el giro real se comprueban en equipos. | 11afe2d |
| AUD5-11 | Aprobado (simulado) | Algunos botones medían de 28 a 36 px. | Área táctil invisible de 44 px sin cambiar el diseño (cuarta auditoría). | assets/libro.css | 5.888 objetivos táctiles: el 98 % tiene sus 44 px libres. | Chromium con toque emulado · simulado | Falta probarlo con el dedo en tablets reales. | 2982a61, 11afe2d |
| AUD5-12 | Pendiente (parcial) | En el entorno aparte no hubo pérdidas ni errores. La latencia sube con la escala porque un solo equipo de pruebas de 4 núcleos corre todos los navegadores. Además, el plan gratuito de Firebase admite 100 conexiones a la vez y el escenario objetivo usa 110. | Prueba de carga nueva y contador de lecturas y escrituras en el emulador. Ver «Carga». | tests/carga/sala_carga.py, tests/e2e/helpers/rtdb-servidor.mjs | Corridas de 5 min por escenario. Resultados abajo. | Chromium en Linux + emulador local · simulado | 0 errores JS, 0 escrituras rechazadas, 0 presencias mal contadas en 13 corridas. No se cumplieron los 45 min ni Firebase de verdad. | b1e6559 |
| AUD5-13 | Pendiente | Necesita equipos físicos y dos personas. | Guion con las 10 parejas y los 11 pasos de la auditoría, y qué parte ya está automatizada. | docs/auditoria/equipos-reales.md | La matriz Q1–Q10, lista para marcar. | — | Pendiente de la sesión con equipos. | b1e6559 |
| AUD5-14 | Aprobado | Ninguno. Ver «Qué es compartido y qué es individual». | Prueba nueva con 1 profe y 10 estudiantes. | tests/e2e/sala_varios_navegador.py, tests/navegador.py | Cinco escriben a la vez (con ñ, ç, ã y ¿), tres eligen opciones distintas, dos entran tarde, uno pierde la red, otro recarga cinco veces, el profe cambia de sección y cierra la sala. Resultado: 0 rechazos, 11 presencias y ningún texto pisado. | Chromium + emulador con las reglas reales · automatizado (en Publicar) | Ninguna respuesta individual se sobrescribe. | b1e6559 |
| AUD5-15 | Corregido | La pista de «¡No me digas!» daba la respuesta en ES, EN y PT. | La pista propuesta por la auditoría, en las tres lenguas. La explicación sigue saliendo después de responder. | practica/datos/b1-ya-supiste.js | Prueba AUD5-16. Falla con el dato viejo y pasa con el nuevo. | Node · automatizado | Corregido. | 0fdcec1 |
| AUD5-16 | Corregido | Las pruebas no miraban el texto que el estudiante ve antes de responder. | Prueba nueva: ítems con y sin trampas, pistas h y p, explicación usada como pista, todas las respuestas de k, ES/EN/PT, sin importar signos ni mayúsculas. Incluye una prueba de control de la normalización. | tests/e2e/practica-motor.test.mjs | Cobertura exigida: 50 o más ítems con trampas, 70 o más sin trampas, 44 o más con pista p. | Node · automatizado (en Publicar) | Ningún texto visible contiene una respuesta. | 0fdcec1 |
| AUD5-17 | Corregido; hay decisiones pendientes | Una frase modelo de C2 incompleta, tres distractores discutibles y un ejercicio que repite el mismo molde. | Frase corregida. Los distractores quedan para decidir. | practica/datos/c2-argumentar-con-matices.js, docs/auditoria/revision-pedagogica-5.md | Revisión de las 25 prácticas con los 9 criterios. | Lectura + indicadores automáticos | Las 25 cumplen pertinencia, nivel, progresión y transferencia (reto con imprevisto). 582 de 582 ítems tienen explicación. | b1e6559 |
| AUD5-18 | Corregido | El aviso solo distinguía persona, género, número, preposición y tilde. | Agregados: orden, palabra que falta, palabra que sobra, respuesta incompleta, ortografía y vocabulario, en ES/EN/PT. Los signos y las mayúsculas no penalizan. | assets/practica.js | Prueba «AUD5-18: tipos de error y diferencias irrelevantes» y diagnostico_navegador.py. | Node + Chromium · automatizado | «Bogotá voy a» → orden; «Voy Bogotá» → falta; tilde → «Ojo con la tilde» sin fallo. | 0fdcec1 |
| AUD5-19 | Aprobado | Ninguno. | Prueba nueva de paridad. | tests/e2e/practica-motor.test.mjs | 167 claves de la interfaz con es/en/pt; 2.058 textos de datos en las tres lenguas; cambiar de lengua conserva el progreso (prueba de la cuarta auditoría). | Node · automatizado | Sin textos sin traducir. La naturalidad de EN y PT se revisó por lectura, no con hablantes nativos. | 0fdcec1 |
| AUD5-20 | Corregido en parte; queda un pendiente | Con 4G lento y CPU 4× más lenta, la práctica C2 tenía un LCP de 3,06 s (meta: 2,5 s). | Medición en el sitio publicado. Ver «Rendimiento». | — | Ver «Rendimiento». | Chromium en Linux, sin caché, red del contenedor · simulado | Con red rápida, todas las metas se cumplen. Con 4G lento, la práctica C2 baja a 2,61 s y sigue 0,1 s por encima de la meta. Ningún error de JavaScript. | — |
| AUD5-21 | Corregido | La foto de portada de la práctica se pedía a 1.100 px también en el celular. | Se pide al ancho real, hasta 2×, y con prioridad alta. Además se revisaron imágenes, código duplicado, escuchas de Firebase y memoria. | assets/practica.js, estudiantes.html | Medidas de pesos, escuchas y memoria. | Chromium · simulado | En el celular la foto pasa de 208 a 124 KB. No hay imágenes de más de 300 KB, no hay escuchas que queden activas ni fugas de memoria. | f5d5bbc |
| AUD5-22 | Corregido; quedan pendientes | Contraste de la portada en celular, nombres accesibles del selector y movimiento automático. | Portada nueva, aria-label, sin movimiento automático. | index.html, assets/i18n.js, assets/practica.js | axe-core a 1366 y 390 px: 0 fallas en 6 páginas. | Chromium · automatizado | Faltan los lectores de pantalla reales y el panel del profe con sesión. | ab74e58, 4723512 |
| AUD5-23 | Corregido en la portada; resto observado | La portada mezclaba estilos. | Portada unificada e inventario de estilos por página. | index.html | Estilos calculados. | Chromium · automatizado | Pendiente acordar los h1 de entrar.html (52 px) y estudiantes.html (56 px), más grandes que el resto (35–37 px). | 4723512 |
| AUD5-24 | Aprobado | Ninguno. | Prueba nueva: una semana simulada contra las reglas reales. | tests/e2e/semana-datos.test.mjs | 10 profes, 100 estudiantes, 50 clases, 500 tareas, 500 entregas, 500 escrituras de avance y 250 comentarios con rúbrica: 2.900 escrituras. Al cierre de cada jornada lo guardado es igual a lo esperado, y cuadran las tareas pendientes y las completadas. 2.520 intentos ajenos o falsos rechazados. | Node + evaluador de reglas · automatizado (en Publicar) | 0 escrituras legítimas rechazadas, 0 diferencias, 0 cruces. | b1e6559 |
| AUD5-25 | Aprobado | Ninguno. | El simulacro acepta el volumen de la semana (`ENSAYO_ESCALA=10,10,5`) y mide los tiempos. | herramientas/ensayo_recuperacion.py | Copia cifrada en 0,2 s y restauración en otra instancia en 0,6 s, con 500 tareas y 100 estudiantes. Datos y reglas idénticos; sin sesión, 401 en alumnos, tareas, audios y notas. Permisos por rol: permisos-reglas.test.mjs. | Emulador de Firebase local · simulado | Simulacro superado. Ya existía una restauración real de una copia de producción en el equipo de Arley (0,8 s, 21-dic). | b1e6559 |
| AUD5-26 | Aprobado | Ninguno. | Publicar corre todo antes de publicar y se detiene si algo falla. | .github/workflows/publicar.yml, tests/navegador.py | Publicar de f5d5bbc corrió: verificar.py (archivos, enlaces y datos de las 25 prácticas); las pruebas de Node, que cubren el motor pedagógico, las reglas y permisos y la semana simulada; y las pruebas en navegador, que cubren navegación, sala en vivo, diez estudiantes, tareas, recuperación del progreso, continuidad, celular y móvil. El workflow «Sala en vivo (navegadores)» corre en Chromium, Firefox y WebKit. | GitHub Actions (Ubuntu) · automatizado | La publicación salió con todas las pruebas en verde. | f5d5bbc |
| AUD5-27 | Aprobado | Ninguno. | Comparación del sitio publicado con el repositorio. | — | 123 de 123 archivos del sitio son idénticos al repositorio en f5d5bbc (sha1, pedidos sin caché). Se sirve practica.js 2026122300, así que no queda una versión vieja en caché. Los 25 tableros responden 200 sin errores de consola. Las 25 prácticas abren su portada sin errores. Una sesión nueva ve «Empezar». Un usuario recurrente que avanzó y vuelve ve «Te quedaste aquí: Ejercicio 1 de 4 · Pregunta 1 de 8». | Chromium contra github.io · simulado | Producción es igual al repositorio y conserva el progreso. | f5d5bbc |

## Carga (AUD5-12)

**Entorno:** aparte de producción. Todo corre en este contenedor:

- equipo de pruebas Linux con 4 núcleos y 16 GB;
- una sola instancia de Chromium con una pestaña por persona;
- la base emulada del repositorio (`tests/e2e/helpers/rtdb-servidor.mjs`), con las reglas reales y el vivo.js real;
- un tablero de prueba cifrado.

**Uso simulado:** cada estudiante escribe en su presencia unas cada 3 s, y cada profe cambia de sección cada 20 s.

**Qué no se pudo cumplir:**

- Corridas de 5 minutos, no de 45. Con 15 corridas de 45 minutos serían más de 11 horas en este equipo.
- El escenario de 220 personas tuvo una sola corrida de las tres: el equipo ya pasaba de 12 GB de memoria y carga 20, así que repetirla no aportaba datos nuevos.
- No es Firebase de verdad.

| Escenario (profes + estudiantes) | Corridas | Abrir sala p50 / p95 | Entrar p50 / p95 | Estudiante → profe p50 / p95 / máx | Profe → estudiante p50 / p95 | Errores JS | Escrituras rechazadas | Presencias mal contadas | Escrituras (5 min) | Bytes escritos |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 + 1 | 3 | 274 / 274 ms | 190 / 190 ms | 23 / 40 / 121 ms | 28 / 56 ms | 0 | 0 | 0 | 310 | 21102 |
| 10 + 10 | 3 | 384 / 464 ms | 309 / 374 ms | 163 / 246 / 782 ms | 589 / 859 ms | 0 | 0 | 0 | 836 | 56096 |
| 10 + 50 | 3 | 365 / 448 ms | 504 / 806 ms | 503 / 713 / 4577 ms | 2210 / 3765 ms | 0 | 0 | 0 | 786 | 52746 |
| 10 + 100 | 3 | 366 / 451 ms | 708 / 1181 ms | 868 / 1159 / 7034 ms | 4506 / 7163 ms | 0 | 0 | 0 | 518 | 34290 |
| 20 + 200 | 1 | 427 / 617 ms | 1348 / 2384 ms | 1769 / 2395 / 26624 ms | 22579 / 25857 ms | 0 | 0 | 0 | 260 | 17108 |
| **Control: 1 + 10** (una clase real, equipo sin saturar) | 1 | 257 ms | 189 / 216 ms | 91 / 131 / 178 ms | 108 / 132 ms | 0 | 0 | 0 | 790 | 54190 |

Las cifras son medianas de las corridas. Cada corrida dura 5 minutos.

**Corrida de control (1 profe + 10 estudiantes):** es una clase real en un equipo sin saturar. Sincroniza en 131–132 ms (p95) en los dos sentidos, dentro de la meta de 500 ms.

**Lectura honesta de los números:**

- **Sin pérdidas.** En ningún escenario hubo errores de JavaScript, escrituras rechazadas ni salas con presencias de
  más o de menos.
- **Con 2 personas la latencia está muy por debajo de la meta:** p95 de 40 ms del estudiante al profe y de 56 ms del
  profe al estudiante. Abrir la sala tarda 0,3 s y entrar 0,2 s, frente a la meta de 3 s.
- **Desde 60 personas la latencia supera la meta de 500 ms.** Eso mide la saturación del equipo de pruebas, no la
  plataforma:
  - la carga del sistema pasó de 4 núcleos a 7 con 60 personas y a 11 con 110 (registro en el contenedor);
  - el emulador vuelve a leer la sala entera para cada oyente en cada cambio: 236.400 lecturas en 5 minutos con 60
    personas. Firebase manda solo el cambio;
  - el propio guion escribe menos cuanto más grande es la prueba (518 escrituras en 5 minutos con 110 personas,
    frente a 836 con 20).

  Con estos datos no se puede afirmar que la plataforma cumpla la meta de sincronización con 110 o 220 personas. Hay
  que repetirlo en las condiciones reales.
- **Para la prueba real hace falta Arley:**
  - un proyecto de Firebase de pruebas aparte (no linguas-tableros);
  - los clientes repartidos en varios equipos o en un servicio de pruebas;
  - 45 minutos por escenario.

  Crear ese proyecto es una acción de su cuenta.

**Memoria:** 10 MB de JavaScript por pestaña al terminar cada corrida, igual en todos los escenarios (solo se midió al final).

### Costo estimado de Firebase

Precios publicados de Realtime Database (consultados el 21-dic-2026 en firebase.google.com/pricing):

- **Plan Spark (gratis):** 100 conexiones simultáneas, 1 GB guardado y 10 GB de descarga al mes.
- **Plan Blaze:** los mismos 1 GB y 10 GB gratis; después, 5 USD por GB guardado y 1 USD por GB descargado.
  Hasta 200.000 conexiones por base.

Cálculo con lo medido:

- Una actualización de presencia pesa unos 67 bytes (52.746 bytes en 786 escrituras).
- Firebase la entrega a cada persona de la misma sala.
- Con 10 salas de 1 profe y 10 estudiantes que escriben cada 3 s (más de lo que escribe un estudiante real):
  33 escrituras por segundo × 67 bytes × 10 destinatarios ≈ 22 KB/s, o sea unos 80 MB por hora de clase.
- Si se duplica para cubrir lo que el protocolo agrega (supuesto, no medido): unos 160 MB por hora.

Resultado:

- Los 10 GB gratis del mes alcanzan para unas 60 horas de clase con 110 personas a la vez.
- Cada hora de más cuesta unos 0,16 USD en Blaze.
- El estado del tablero que escribe el profe no se midió en esta prueba, porque el tablero de prueba no lo usa.

**Límite importante:** el escenario objetivo, 10 profes + 100 estudiantes, son 110 conexiones. Supera las 100 del plan
Spark. Arley debe confirmar en la consola de Firebase en qué plan está linguas-tableros. Si es Spark, la persona
número 101 no podría conectarse.

## Rendimiento (AUD5-20)

Condiciones de la medición:

- sitio publicado en github.io;
- Chromium en Linux, sin caché;
- red del contenedor, sin limitación;
- 3 corridas por página, de las que se da la mediana;
- escritorio a 1366×768 y celular a 390×844 con pantalla 3×.

INP es aproximado: la interacción más lenta de un clic en el primer botón visible.

| Página | Red rápida, escritorio: LCP / CLS / INP | Red rápida, celular: LCP / CLS / INP | 4G lento + CPU 4× más lenta, celular: LCP / CLS / INP | Peso transferido (celular) |
|---|---|---|---|---|
| portada | 220 ms / 0.001 / 32 ms | 212 ms / 0 / 16 ms | 2000 ms / 0 / 40 ms | 517 KB |
| catalogo | 512 ms / 0.002 / 40 ms | 264 ms / 0 / 16 ms | 2012 ms / 0 / 56 ms | 423 KB |
| entrar | 232 ms / 0.0 / 24 ms | 288 ms / 0 / 16 ms | 2116 ms / 0 / 24 ms | 393 KB |
| practica A1 | 508 ms / 0.058 / 16 ms | 600 ms / 0 / 16 ms | 2188 ms (antes del arreglo: 2,28 s) / 0.074 / 40 ms | 220 KB |
| practica C2 | 428 ms / 0.058 / 16 ms | 444 ms / 0 / 16 ms | 2612 ms (antes del arreglo: 3,06 s) / 0.074 / 32 ms | 299 KB |

**Errores de JavaScript:** 0 en todas las mediciones.

**4G lento** es lo que usa Lighthouse para celulares: 150 ms de latencia y 1,6 Mbps de bajada. La CPU va 4 veces
más lenta.

**Resultado:**

- Con red rápida, todo cumple con holgura: LCP de 0,6 s o menos, CLS de 0,06 o menos, INP de 40 ms o menos.
- Con 4G lento, la portada, el catálogo, la entrada y la práctica A1 cumplen (2,0 a 2,2 s).
- La práctica C2 bajó de 3,06 s a 2,61 s con el arreglo de AUD5-21, pero sigue 0,1 s por encima de la meta.

**Por qué tarda la práctica:** el elemento más grande es la foto de portada. Llega en cadena: la página, después
practica.js, después los datos de la práctica y por último la foto.

**El arreglo de AUD5-21:**

- la foto se pide al ancho real del celular, hasta 2×, y con prioridad alta;
- en el celular pesa un 40 % menos (de 208 a 124 KB);
- no cambia nada de lo que se ve.

**Lo que queda:** bajar más ese tiempo exigiría cambiar cómo se cargan los datos. Eso queda anotado y no se hizo
durante la congelación de funciones.

La apertura del tablero y la entrada a la sala se miden en la prueba de carga: 0,3 s y 0,2 s con 2 personas.
La recuperación tras volver la conexión la comprueba `sala_vivo_navegador.py`: al volver la red, el profe y el
estudiante quedan sincronizados y llega lo escrito sin red. El tiempo de recuperación con Firebase de verdad no se
midió; queda para la sesión en equipos (paso 9 de AUD5-13).

## Recursos (AUD5-21)

- **Imágenes:**
  - ninguna del repositorio pesa más de 300 KB; la mayor es `assets/img/laboratorio-1971-1600.jpg`, de 300 KB;
  - las fotos de las prácticas se piden a Unsplash ya recortadas (`w=` en la URL).
- **JavaScript duplicado:**
  - `assets/tablero-ajustes-prueba.js` es una copia exacta de `tablero-ajustes.js`;
  - solo se descarga en el modo de prueba del motor (abrir.js), nunca en una clase normal, así que no se tocó.
- **Escuchas de Firebase:**
  - vivo.js registra cada escucha (`escucha()`) y las suelta todas al cerrar la sala;
  - las dos escuchas de `tablero-ajustes.js` duran lo que dura el tablero abierto;
  - el panel y el perfil leen con `once()`, sin escuchas permanentes.
- **Fugas de memoria:**
  - una práctica completa de 132 pantallas en la misma página pasó de 2,7 a 3,0 MB de memoria JS (tras liberar
    memoria) y terminó con 113 nodos en la página;
  - en la sala, 10 MB por pestaña al final de cada corrida de 5 minutos, igual con 2 que con 110 personas.

## Qué es compartido y qué es individual en una sala (AUD5-14)

- **Compartido:** el tablero de la clase (`salas/<s>/d`): sección, lengua y lo que el profe aplica. Solo lo escribe el
  profe.
- **De cada estudiante:** su presencia y su cola de acciones (`salas/<s>/pres/<uid>`) y sus avisos
  (`salas/<s>/ev/<uid>`). Las reglas impiden que un estudiante escriba en la entrada de otro. El profe toma la cola de
  cada estudiante y la aplica al tablero compartido.
- **Consecuencia:** si dos estudiantes contestan la misma pregunta del tablero compartido, el tablero muestra la
  última respuesta que aplicó el profe. Lo que escribió cada uno sigue en su propia entrada y nunca se pisa.

## Relación de errores pendientes

1. **Carga real:** repetir AUD5-12 en un proyecto de Firebase de pruebas, con clientes repartidos y 45 minutos.
   Necesita a Arley.
2. **Plan de Firebase:** confirmar que linguas-tableros admite más de 100 conexiones a la vez (plan Blaze).
3. **Equipos físicos:** la matriz Q1–Q10 (AUD5-13), el teclado virtual, el giro real y el toque en tablets
   (AUD5-10/11), los lectores de pantalla (AUD5-22) y las pruebas de AUD5-07 con personas nuevas.
4. **Tableros a 320 px:** 5 secciones con opciones cortadas (AUD5-10). Los tableros son para PC y tablet.
5. **Distractores para decidir (AUD5-17):** «perto» en a1-donde-queda, «construimiento» y «asá».
6. **Títulos h1** de entrar.html y estudiantes.html (AUD5-23).
7. **Perfiles:**
   - AUD5-07 con personas reales;
   - sin conexión en un teléfono real;
   - dos personas que editan la misma nota a la vez: gana la última que guarda, sin aviso. Avisar sería una función
     nueva.

   Detalle en `docs/auditoria/quinta-perfiles.md`.
8. **Rendimiento con 4G lento:** la práctica C2 queda en 2,6 s de LCP, por encima de la meta de 2,5 s (ver
   «Rendimiento»).
