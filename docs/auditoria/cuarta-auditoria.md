# Cuarta auditoría (21-dic-2026): prácticas, sala en vivo, calidad pedagógica y publicación

Este documento cubre la parte de un solo hilo de trabajo. Los demás puntos los llevan otros hilos:

- AUD4-01 a 08 y la sección 9 (perfiles del profe y del estudiante);
- AUD4-15 a 18 (tableros);
- AUD4-25 y 26 (portada y catálogo).

Durante esta intervención no se agregaron funciones nuevas y no se tocó el diseño de los tableros.

**Cómo se comprobó cada punto:**

- **Directo:** se ejecutó en un navegador real (Chromium) o contra el sitio publicado, y el resultado se miró o se midió.
- **Simulado:** se comprobó con el SDK de Firebase falso de las pruebas, que imita cortes de red y escrituras lentas.
  También cuenta como simulado lo que depende de un motor que aquí solo existe como emulación (Firefox y WebKit en CI).
- **Pendiente en equipos:** solo se puede validar con aparatos físicos. Va en el guion `docs/auditoria/equipos-reales.md`.

## Prácticas autónomas del estudiante

| Punto | Qué se hizo | Cómo se comprobó |
|---|---|---|
| AUD4-09 rejilla de temáticas | `.pr-temas[data-n]`: 1 compacta, 2, 3, 4, 5 (5 si caben, si no 3+2), 6 en dos filas de tres. En celular, una columna. Sin relleno artificial. | **Directo** a 1366 px: A1 (5 temáticas) en 5 columnas, C2 (2) en 2, A2–C1 (4) en 4. En celular, 1 columna. Prueba `navegacion_practicas_navegador.py`. |
| AUD4-10 navegación | Una temática con una sola práctica la abre directo, y «volver» va a las temáticas del mismo nivel. `?tema=` con una sola práctica también la abre. La lista recuerda la posición al volver. Se conservan el nivel y la lengua de apoyo. | **Directo**, en la misma prueba. Cubre también el regreso con «atrás» en el celular a la misma altura. |
| AUD4-11 continuar con el estado completo | Se guardan y recuperan: ejercicio, pregunta, orden, fichas puestas, borrador, intento gastado, último error, su aviso (en la lengua actual), la opción ya descartada y lo resuelto a medias en parejas, sopa, crucigrama, clasifica y video. «Continuar» del inicio va directo a la pregunta. «Empezar de nuevo» sigue en la portada de cada práctica. | **Directo** (pruebas `navegacion_practicas` y `retomar`): falla a propósito, recarga, vuelve por la portada, fichas puestas y parejas hechas tras recargar. Lo guardado por la versión anterior sigue sirviendo: la prueba `celular` entra con sesiones del formato viejo. |
| AUD4-12 idiomas | Se quitó el botón «Cambiar» de la línea «Explicaciones en…», que repetía el ES/EN/PT de la barra. «Estoy aprendiendo» y «Explicaciones en» siguen separados. Cambiar la lengua a media pregunta ya no devuelve el intento ni reabre la pregunta respondida. | **Directo**: la prueba cambia a EN con un intento gastado, recarga y comprueba ejercicio, pregunta e intento. Las 162 claves de la interfaz existen en es, en y pt. Ningún texto de las 25 prácticas queda sin traducir. |
| AUD4-13 portada de la práctica | En computador, la foto pasa a 4:3 a la altura del texto (antes ocupaba todo el alto del marco), y foto y texto se centran juntos. | **Directo**: capturas a 1366×800 y 1280×585. La foto bajó de 604 a 342 px de alto. |
| AUD4-14 espacios del ejercicio | En computador, ordena, completa, transforma, elige, diálogo, foto, verdadero/falso y parejas ya no se estiran a todo el marco. Consigna → actividad: 36 px. Actividad → botones: 47 px. Antes eran de 150 a 240 px. La línea de fichas ya tiene su alto final, así que poner una ficha no mueve nada. El aviso sigue flotando sobre la barra. | **Directo**: medido en todos los ejercicios de las 25 prácticas a 1366×800. La prueba `navegacion_practicas` vigila los rangos 24–40 y 24–48 y que la barra no se mueva. La prueba `celular` (21 prácticas a 360 y 390 px) vigila que nada quede detrás de la barra. |

Sopa, crucigrama, clasifica y video siguen ocupando el marco entero, porque su tablero se calcula con el alto disponible.

## Calidad pedagógica

| Punto | Qué se hizo | Cómo se comprobó |
|---|---|---|
| AUD4-21 retroalimentación | Cuatro pistas daban la respuesta entera: «derecho», «Cuánto», «llevar» y «pesar». Se reescribieron. Una prueba revisa las 202 pistas en cada publicación. Siguen vigentes: la misma respuesta errada no gasta intento, la explicación sale en la lengua de apoyo, y la solución mostrada no cuenta como acierto, porque solo cuenta el acierto a la primera. | **Directo**: prueba de node `pistas (AUD4-21)`. |
| AUD4-22 consignas | En las secciones mezcladas, cada pregunta lleva la consigna de su tipo: «Ordena las palabras.», «Elige la respuesta correcta.», «Escribe la palabra que falta.» (o «Escribe lo que falta.» si son varias palabras), «Observa y decide.», «Elige la foto correcta.». | **Directo**: la prueba recorre la sección mezclada y compara cada consigna con el tipo de pregunta. |
| AUD4-23 contador de oraciones | `contar()` ya no corta en: miles (10.000), decimales (3,5), abreviaturas (Sr., p. ej., a. m., EE. UU., etc.), iniciales (J. K.), ni puntos suspensivos seguidos de minúscula. «Tengo 10.000 pesos.» cuenta 1. Las listas de comprobación de los 25 retos caben en su rango de extensión. Pasarse del máximo solo da un aviso («puedes recortar»), sin penalizar. | **Directo**: prueba de node con 14 casos, incluido el obligatorio. |
| AUD4-24 mensajes de éxito | «Todo salió a la primera» pasó a «Todos los ejercicios salieron a la primera», porque el texto final del reto no lo verifica la máquina. «Buena extensión» habla solo de la extensión. «Lo que salió bien» lista solo los ejercicios acertados a la primera. | Revisión del código y de los textos en es, en y pt. |

**Hallazgo que queda abierto (AUD4-21).** En 126 ítems «ordena» de los antiguos ejercicios de escucha, la
explicación del ítem se muestra arriba como guía (AUD-05). En algunos, esa explicación nombra la forma que
distingue la respuesta del distractor; por ejemplo: «Los pies son dos: «duelen»». No es una pista que se pida,
sino el enunciado del ítem. Reescribir los 126 cambiaría el contenido pedagógico de las prácticas, así que se deja
para decidirlo con Arley.

## Sala en vivo

| Punto | Qué se hizo | Cómo se comprobó |
|---|---|---|
| AUD4-19 sincronía entre equipos distintos | Se agregó al guion de equipos reales la matriz de la auditoría: 10 parejas × 11 comprobaciones. | **Simulado**: 8 de las 11 comprobaciones están automatizadas en `sala_vivo_navegador.py` y pasan en Chromium, Firefox y WebKit (workflow «Sala en vivo (navegadores)»). Son: abrir, entrar, cambiar de sección, escribir con ñ ç ã ¿ ¡, recargar, corte de red, volver a abrir y cerrar. **Pendiente en equipos**: las 10 parejas reales (Safari de verdad, Edge, Android, iPad), el giro de la tablet y dos personas escribiendo a la vez. |
| AUD4-20 estabilidad | El indicador sigue siendo un punto pequeño, abajo a la izquierda (AUD3-11), con los estados sincronizado, cambios pendientes, reconectando, sin conexión y clase finalizada. Se agregó la comprobación de que, al recuperar la red, el profe sigue en su sección, el estudiante conserva lo escrito y la sala no duplica presencias (siguen siendo 2). | **Simulado**: SDK falso con cortes (`__fbRed`) y escrituras lentas (`__fbLento`), en tres motores. **Pendiente en equipos**: la red real, el `onDisconnect` del SDK verdadero y el paso de wifi a datos. |

## Seguridad, pruebas y publicación

| Punto | Qué se hizo | Cómo se comprobó |
|---|---|---|
| AUD4-27 seguridad | No se tocaron las reglas ni los respaldos. Siguen operando: las pruebas de permisos por profe (`permisos-reglas.test.mjs`, dentro de las 192 pruebas de node); el workflow «Reglas», que compara las reglas desplegadas con las del repositorio (última corrida correcta el 21-dic a la 01:08 UTC); el «Respaldo» diario (última corrida correcta el 21-dic a la 01:08 UTC); el cierre automático de salas a las 12 h; y la restauración real superada el 21-dic. | **Directo**: corridas de GitHub Actions y pruebas locales. |
| AUD4-28 prueba intermitente | `m1-exit-navigation.test.mjs` ya no usa esperas fijas: `esperar()` aguarda el estado concreto («Abrir sala en vivo» visible, filtros restaurados, etc.). Las pruebas de Chromium, Firefox y WebKit siguen iguales. | **Directo**: con 24 copias a la vez (máquina cargada), la versión anterior falló 8 de 24 veces y la nueva 0 de 24. |
| AUD4-29 repositorio contra producción | Ver la sección siguiente. | **Directo** contra https://linguasacademy.github.io/. |

## AUD4-29: comparación con producción

Hecho el 21-dic-2026, después de que «Publicar» terminara bien con el commit 039f45f.

- **Archivos:** 85 comparados por sha1 entre el repositorio y https://linguasacademy.github.io/ (html de los tableros, `.bin` cifrados, datos de las prácticas y motores principales). Ninguno difiere.
- **Tableros:** 25 en el catálogo publicado, todos disponibles.
- **Prácticas:** 25, cada una con su tablero; ninguna huérfana.
- **Fotos:** 128 direcciones probadas; todas cargan. El único «fallo» fue `https://images.unsplash.com/photo-`, un pedazo que el propio script cortó mal, no una foto del sitio.
- **Referencias internas:** 62 probadas; ninguna rota. El único «fallo» fue un fragmento de plantilla JavaScript (`' + x.foto + '`), también un error de lectura del script.
- **Sesión nueva de navegador** (Chromium sin caché ni datos, contra producción): carga `practica.js?v=2026122240`; en A1 la rejilla de temáticas tiene `data-n="5"` y 5 columnas; no hay botón «Cambiar»; 5 de 5 fotos cargadas; sin errores de JavaScript.
- **Usuario que vuelve:** se guardó en `la-practica` una sesión con el formato anterior (sin `orden`, `intento`, `fbCasi` ni `pantalla`). La portada mostró «Ejercicio 3 de 4 · Pregunta 2 de 8» y «Continuar» llevó directo a ese ejercicio y esa pregunta (2 / 8), sin perder el avance y sin pasar por la pantalla de retomar.

Queda para equipos reales lo que figura en la matriz de `equipos-reales.md` (comprobaciones 3, 6 y 7: vista inicial en pantallas reales, profe y estudiante escribiendo a la vez, girar la tablet; además todo lo que depende de Safari, Edge y Android de verdad).
