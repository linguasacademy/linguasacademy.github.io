# Tercera auditoría (21-dic-2026) · estado de la implementación

Este documento cubre los puntos de la tercera auditoría que se trabajaron en el hilo «Implementar la tercera
auditoría». Otros hilos trabajan los demás:

- el hilo de perfiles: AUD3-03, AUD3-08, AUD3-13 y la sección 10.3;
- el hilo de tableros: AUD3-09 y AUD3-10.

Cada punto lleva su prueba automática. Las pruebas de navegador están en la lista PUBLICAR de `tests/navegador.py`
o en el workflow de la sala en vivo, así que un fallo frena la publicación.

## Hecho

- **AUD3-05 · Restauración real.** Se restauró una copia real de producción en un entorno aparte, en el equipo
  de Arley. Fue correcta y tardó 0,8 s. La clave privada no salió de su equipo.
  Informe: `restauracion-real-2026-12-21.md`.
- **AUD3-07 · Prueba inestable del catálogo.** `m3-catalog-upgrade.test.mjs` ya no pasaba a veces sí y a veces
  no. La causa: el botón «Probar» del visitante comparte clase con «Abrir». Ahora la prueba espera al catálogo
  del profe. Quedó en verde en 14 corridas seguidas o en paralelo.
- **AUD3-01 · Continuar donde lo dejaste.**
  - La práctica guarda la pregunta exacta: ejercicio, ítem, orden de las fichas y borrador escrito.
  - La tarjeta dice «Te quedaste aquí: Ejercicio a de b · Pregunta c de d», con «Continuar» y «Empezar de nuevo».
  - Al terminar, se borra lo guardado.
  - Prueba: `tests/e2e/retomar_navegador.py`.
  - De paso se arregló el corte del contenido detrás de la barra de botones en 1280×585 y 1366×650. Prueba:
    `tests/e2e/corte_navegador.py`, con las 21 prácticas.
- **AUD3-04 · Audio pendiente tras recargar.**
  - Si la entrega quedó guardada y el audio no subió, al recargar sale «Falta tu grabación» con «Reintentar el
    audio».
  - El audio espera en la sesión del navegador y nunca se pierde sin avisar: hay aviso antes de salir de la
    página.
  - Arreglo real: después de recargar, el reintento fallaba porque Firebase no estaba cargado (`tareas.js`,
    `conectar`).
  - Prueba: `tests/e2e/entrega_audio_navegador.py`.
- **AUD3-02 · Explicación según el tipo de error** (solo prácticas).
  - En el primer error, el aviso dice qué tipo de error es: persona del verbo, género, número o preposición.
    Señala la palabra del estudiante, sin dar la solución. En el segundo error, la explicación acompaña a la
    respuesta correcta.
  - La tilde sola ya contaba como acierto, con aviso.
  - Para falsos amigos, registro o casos concretos, cada ítem puede traer su propia explicación (`err` en
    `practica/datos/*.js`). Ejemplo, en *En el café*: «Tengo empanadas hoy» → «“Tengo” significa “eu tenho”.
    Como você está perguntando ao garçom, use “¿Tiene…?”».
  - Pruebas: `practica-motor.test.mjs` y `tests/e2e/diagnostico_navegador.py`.
- **AUD3-11 · Indicador de conexión en la sala en vivo.**
  - Es un punto pequeño, abajo a la izquierda, que no cambia el diseño del tablero:
    - verde: sincronizado;
    - amarillo: «Cambios pendientes» o «Reconectando…»;
    - rojo: «Sin conexión».
  - El profe lo ve en su barra. El estudiante ve el punto y el texto en su lengua.
  - «Clase finalizada» ya tenía su propia pantalla.
  - El SDK de prueba ahora simula cortes de conexión y escrituras lentas. La prueba de la sala comprueba los
    estados y que lo escrito sin red llega al volver (`tests/e2e/sala_vivo_navegador.py`).
- **AUD3-14 · Búsqueda vacía según el filtro.**
  - Cuando el catálogo queda en cero, el mensaje nombra el filtro culpable y ofrece quitar solo ese. Culpable es
    el último filtro tocado, o el que, quitado solo, devuelve más tableros. Por ejemplo: «En C2 no hay tableros
    con estos filtros. En los otros niveles hay 1 tablero.», con el botón «Ver todos los niveles».
  - Está en español, inglés y portugués.
  - Prueba: `tests/e2e/busqueda_vacia_navegador.py`.
- **AUD3-06 · Equipos reales.** El guion y la matriz están listos en `equipos-reales.md`:
  - sala en vivo en Windows (Chrome y Edge), Mac Safari, iPad Safari y tablet Android;
  - prácticas en el celular;
  - interrupciones: bloqueo, cambio de pestaña, red cortada 10 s, wifi a datos, recarga, volver a abrir y
    micrófono.

  **Falta hacer la sesión con los equipos**: no se puede automatizar.

## Bloqueado

- **AUD3-12 · Audios reales.** No se implementa por ahora:
  - Explora Audios tiene licencia CC BY-NC-ND, que no permite uso comercial ni obras derivadas.
  - ElevenLabs solo se usará cuando haya créditos (regla de Arley, 20-dic).

  Mientras tanto, las prácticas no usan ejercicios de escucha sin audio real.
