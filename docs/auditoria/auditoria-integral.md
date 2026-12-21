# Auditoría integral (21-dic-2026): informe final y verificación punto por punto

Este informe cubre tres auditorías del 21 de diciembre:

- la **integral** (secciones 1–13);
- la **AUD6** (preparar, asignar y cambiar clases);
- la **de Lino** (el juego de los tableros de niños y su relación con el perfil).

Cada punto lo comprobé yo, en el sitio publicado o con una prueba que corrí yo, sin copiar lo que dijo el hilo que lo hizo. Cuando no pude comprobar algo, lo digo.

## Estados y tipos de comprobación

| Estado | Qué quiere decir |
|---|---|
| **Cumplido y comprobado** | Lo comprobé en el sitio publicado o con una prueba automática que corrí |
| **Cumplido sin comprobar** | El cambio existe, pero no pude comprobarlo yo |
| **Parcial** | Se hizo una parte; se dice cuál falta |
| **No hecho** | No se hizo; se dice el motivo |
| **Pendiente de equipos o personas reales** | Solo se cierra con un celular o una tablet físicos, o con personas reales |

Tipos de comprobación:

- **P**: en el sitio publicado (linguasacademy.github.io).
- **A**: prueba automática con el emulador de Firebase y las reglas reales.
- **S**: simulación de tamaño de pantalla o de red en un navegador; no equivale a un equipo físico.

Desde la nube no se llega a Firebase. Por eso revisé el tablero de muestra cifrado en Chrome de escritorio, dentro de un marco del tamaño exacto de cada pantalla. **Ningún punto se probó en un celular ni en una tablet físicos.**

## Auditoría integral

### 2. Página principal

Hecho por el hilo del sitio, commit f4e31eb.

| Punto | Estado | Comprobación propia |
|---|---|---|
| 2.1 Terminología | Cumplido y comprobado | P: en ES, EN y PT no aparece «Explorar clases», «Ver todas las clases» ni «Probar esta clase» |
| 2.2 Menos repetición | Cumplido y comprobado | P: «Una plataforma, dos experiencias» tiene 3 puntos por lado (antes 5). Los 8 pasos siguen en el desplegable |
| 2.3 Primera pantalla en celular | Cumplido y comprobado (S) | P a 360×800: la vista del tablero empieza en y=573 y sus 215 px se ven enteros sin desplazar |
| 2.4 Dispositivos | Cumplido y comprobado | P: el texto recomendado aparece en ES, EN y PT. Ninguna respuesta dice ya «computador o celular» |
| 2.5 Contacto | Cumplido y comprobado | P: el pie usa `mailto:` con asunto y deja la dirección visible, en las tres lenguas. Arley eligió esta opción |

### 3. Catálogo

| Punto | Estado | Comprobación propia |
|---|---|---|
| 3.1 29 frente a 30 tableros | Cumplido y comprobado | Ver el detalle debajo de la tabla |
| 3.2 «Clase de prueba» vacía | Cumplido y comprobado | P: la opción está oculta mientras ningún tablero esté marcado como de prueba |
| 3.3 «Solo en vivo» | Cumplido y comprobado | P: está oculto, porque los 31 tableros tienen sala |
| 3.4 Tableros visibles en celular | Parcial | P: habilidad y público quedan bajo «Más filtros». A 390×844 la primera tarjeta empieza en y=788: se ven sus primeros 56 px (la franja y el borde de la foto), y el título queda en y=1032, fuera de la pantalla. A 360×800 solo se ven 12 px. Se alcanza a ver el comienzo, pero apenas |
| 3.5 «Próximamente» | Cumplido y comprobado | P a 390×844: inglés y portugués dicen «Próximamente», con borde punteado |

Detalle del punto 3.1:

- Causa: «Siempre y cuando» se publicó a las 17:25 y los auditores revisaron antes.
- Hoy (P): 31 tableros en el catálogo y 31 prácticas en el índice. La portada dice 31 y 31, y esas cifras salen del catálogo.
- Cada despliegue compara ahora el sitio publicado con lo desplegado: 152 archivos idénticos y el mismo inventario.

### 4. Tableros

Hecho por el hilo de tableros, commits 7482b9a y aea803e. Sin sesión solo se abre el tablero de muestra («En el café»); el hilo de tableros revisó los 31 sin cifrar en local.

| Punto | Estado | Comprobación propia |
|---|---|---|
| 4.1 Conservar el estilo | Cumplido y comprobado | El diseño no cambió; los cambios son del motor y solo se notan en tablet o celular |
| 4.2 Círculos tapados | Parcial | Ver el detalle debajo de la tabla |
| 4.3 Tablet horizontal | No hecho: pendiente de la decisión de Arley | P a 1024×768: la página sigue con la foto arriba y la actividad abajo (1097 px de alto), así que hay que desplazarse. Ver el detalle debajo de la tabla |
| 4.4 Controles que tapan ejercicios | Cumplido y comprobado (S) | P, página 1, en los 10 tamaños de la §11: ninguna opción ni campo queda bajo un control flotante, y no hay desplazamiento horizontal. El teclado virtual real queda sin probar |
| 4.5 Accesibilidad | Cumplido y comprobado | P: los círculos se llaman «Ver la palabra 1…6» (antes «1», «2»…) y las opciones llevan su texto. El aviso para lectores de pantalla no lo probé con un lector real |

Detalle del punto 4.2:

- P, página 1 de la muestra, en los 10 tamaños: ningún círculo visible queda tapado. Antes estaban tapados el 2 y el 3 a 360×800.
- En mi revisión encontré oculto el círculo 6 a 1180×820 y a 1440×900, es decir, una palabra que no se podía tocar. Se lo avisé al hilo de tableros.
- 1440×900: arreglado en aea803e, según la medición del hilo de tableros en los 31 tableros. No pude volver a comprobarlo yo, porque el Chrome de escritorio dejó de responder.
- 1180×820: siguen ocultos 1 o 2 círculos en la portada de 20 tableros. Se resuelve con la decisión de 4.3.

Detalle del punto 4.3:

- El hilo de tableros midió que a 1024×768 caben en dos columnas 15 de los 31 tableros; en los otros 16, de 1 a 3 páginas se cortarían.
- Le propuso a Arley dos columnas solo en las páginas que caben, con captura de antes y después.
- Las dos columnas ya aparecen desde 1180 px.

### 5. Pedagogía

| Punto | Estado | Comprobación propia |
|---|---|---|
| 5.1 Inventario | Informativo | Hoy hay 31 tableros: se sumó «Queridas familias» (C1) |
| 5.2 Observaciones por tablero | Parcial, a propósito | Ver el detalle debajo de la tabla |
| 5.3 Dos objetivos | Cumplido y comprobado | P: «Así se prepara» dice «pasiva refleja», y «Redes a debate» dice «creo que» + indicativo y «no creo que» + subjuntivo |

Detalle del punto 5.2:

- Se corrigió la única falla comprobable: en «¡Qué maravilla!», el hueco «¡Ni que ___ nuevo!» acepta ahora «fuera» y «fuese» (ca39091).
- El hilo revisó las 135 respuestas con huecos; 51 ya admitían variantes.
- Las demás filas son sugerencias editoriales sin una falla concreta, y no se tocaron por la regla de preservar los tableros. No pude comprobarlo yo, porque esos tableros están cifrados.

### 6. Prácticas

| Punto | Estado | Comprobación propia |
|---|---|---|
| 6.1 Ejercicios iguales seguidos | Cumplido y comprobado | P: en las 31 prácticas publicadas ninguna mezcla tiene más de 3 ejercicios seguidos del mismo tipo. A: el barajado tampoco pasa de 3 (25 semillas por mezcla, en practica-motor.test.mjs) |
| 6.2 Habilidad y evaluación | Cumplido y comprobado | Los retos escritos se conservan. En los 27 tableros de habilidad oral, el reto termina pidiendo decirlo en voz alta sin leer y, si es tarea, grabarlo (ES/EN/PT, 87c9acd). Revisé las etiquetas del catálogo y no las cambié, porque describen la clase en vivo |
| 6.3 Imprevistos | Se conservan | Ningún reto perdió su imprevisto |
| 6.4 Referencias | Cumplido y comprobado | P: las 44 referencias tienen fecha. Tres (IEEE Spectrum, Time, Time Out) llevan solo la fecha de consulta. verificar.py exige ahora texto, enlace https y año en cada una |

### 7. Perfil del profe y asignación

Hecho por el hilo de perfiles, commit e063df2. Corrí yo `aud6_navegador.py` y pasaron las 22 pruebas.

| Punto | Estado | Comprobación propia |
|---|---|---|
| 7.1 Las diez pruebas | Cumplido y comprobado (A) | Pasan las diez, incluida la 23 (dos equipos a la vez: gana el último guardado, sin mezclar campos) |
| 7.2 Guardado tardío | Cumplido y comprobado (A) | Prueba 22: solo se pone al día ese estudiante, con aviso, y la ficha abierta no cambia. Con el código anterior el error se reproducía |
| 7.3 Objetivo al cambiar de tablero | Cumplido y comprobado (A) | Prueba 21: los textos propios se conservan, con aviso de revisarlos |
| 7.4 Espacios del perfil | Cumplido (S); pendiente de equipos reales | Pruebas 17 y 18 a 390×844, 768×1024 y 1024×768 |

### 8. Sala en vivo

Hecho por este hilo, commit 9596699.

**Estado:** cumplido y comprobado en el entorno de ensayo (A); pendiente de equipos reales.

- `sala_ensayo_navegador.py` pasa 10 de 10 en el emulador, con las reglas reales y el `libro.js` real. Va en Publicar.
- La prueba encontró un error real: si el profe recargaba antes de 300 ms, se perdía la última respuesta del estudiante. Se arregló en `libro.js`. Con el motor viejo la prueba falla 2 de 2 veces; con el nuevo pasa 4 de 4.
- La volví a correr después de los cambios de Lino y sigue en 10 de 10.
- No se probó en producción. Girar una tablet física y usar una red real quedan para la sesión con equipos.

### 9. Programación

| Punto | Estado | Comprobación propia |
|---|---|---|
| 9.1 Modularizar | Cumplido, primer paso (A) | La preparación pasó a `panel-preparacion.js`: `panel-espacio.js` bajó de 148 k a 134 k y el módulo nuevo tiene 19 k. Las 22 pruebas de AUD6 pasan |
| 9.2 Estilos comunes | Cumplido y comprobado | P: el `libro-sitio.css` publicado define como tokens la escala de 4 a 48 px, las sombras y los radios. Las reglas viejas se migran por partes |
| 9.3 Versiones | Cumplido y comprobado | Publicar pone a cada recurso la huella de su contenido (`herramientas/versionar.py`); nadie sube números a mano. Tras desplegar, compara el sitio publicado con lo desplegado. P: en 6 páginas, cada uno de los 25 recursos se pide con una sola versión |
| 9.4 Más pruebas | Cumplido y comprobado | Ver el detalle debajo de la tabla |
| 9.5 Estados de guardado | Parcial | Hay un módulo común (`estado-guardado.js`) con los estados Guardando, Guardado, Pendiente de conexión, Error y Reintentar. Lo usan la nota de la ficha (prueba 24) y la asignación. **Faltan** tareas, correcciones y progreso; la agenda no existe |

Detalle del punto 9.4:

- `verificar.py` comprueba ahora:
  - que coincidan catálogo, prácticas e índice;
  - las fichas completas;
  - las traducciones (1048 textos en las 3 lenguas);
  - los enlaces internos de 43 páginas.
- En Publicar corren 205 pruebas de node y 45 de navegador.
- Estas pruebas ya existían: los filtros vacíos (`auditoria_integral_navegador`) y las respuestas correctas definidas (`practica-motor`).

### 10. Rendimiento

Lo midió este hilo en el sitio publicado: mediana de 3 cargas sin caché, con Chromium.

| Página, celular 390×844 | 4G rápido: LCP | 4G lento con CPU 4×: LCP antes → después | CLS | INP |
|---|---|---|---|---|
| Portada | 0,27 s | **2,57 → 1,72 s** | 0 | 32 ms |
| Catálogo | 0,25 s | 2,01 s | 0 | 56 ms |
| Entrar | 0,28 s | 2,13 s | 0 | 24 ms |
| Práctica A1 | 0,36 s | 2,17 → 2,08 s | 0,074 | 32 ms |
| Práctica C2 | 0,35 s | **2,58 → 2,32 s** | 0,074 | 32 ms |

En escritorio (1366×768) todas las páginas cargan por debajo de 0,5 s.

**Estado:** cumplido y comprobado (S). Todas las páginas quedan en LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1.

- Arreglo (1a2a4bc):
  - la foto del héroe se sirve en WebP según el ancho de pantalla (31, 54 o 78 KB, antes 164 KB en JPG);
  - en celular, la foto de la práctica se pide a 1,5× en lugar de 2×.
- Lo que ya cumplía antes:
  - el catálogo usa `srcset` con WebP o AVIF y carga diferida desde la tercera tarjeta;
  - las imágenes tienen el tamaño reservado;
  - la foto principal tiene prioridad;
  - las páginas públicas no cargan código de administración.
- Sin medir: el tablero en vivo, porque desde la nube no se llega a Firebase para descifrarlo.

### 11. Matriz visual

**Estado:** parcial (S); pendiente de equipos reales.

- El hilo de tableros recorrió los 31 tableros, todas sus páginas y la vista del estudiante, en 8 tamaños: no hay desplazamiento horizontal, textos cortados, fotos deformadas ni respuestas tapadas.
- Yo lo comprobé en la página 1 de la muestra, en los 10 tamaños.
- Faltan:
  - los círculos a 1180×820 (ver 4.2);
  - el teclado virtual real;
  - el giro real de la tablet.
- Los tableros no tienen audios.

## AUD6: preparar, asignar y cambiar clases

Hilo de perfiles. Corrí yo `tests/e2e/aud6_navegador.py` el 21-dic sobre main: pasaron las 22 pruebas.

| Prueba | Estado |
|---|---|
| 01–11, 13–16, 19 | Cumplido y comprobado (A) |
| 21–24 (agregadas para la §7) | Cumplido y comprobado (A) |
| 17 Celular y 18 Tablet | Cumplido (S); pendiente en un teléfono y una tablet reales |
| 12 Modificar una clase programada, y «Finalizar clase» | No hecho: la agenda no existe y no se creó por la congelación de funciones |
| 20 Sala en vivo con el estudiante asignado | Pendiente: falta comprobarlo en el sitio con un tablero cifrado y una cuenta real |

## Lino

Hilo «Estabilizar el juego de Lino», commits 21944f2 y ba0faa2.

Corrí yo `lino_navegador.py` (con los tamaños de tablet nuevos) y `avance_navegador.py`. También corrí las tres pruebas de sala con el firebase-falso nuevo. Todo pasa.

| Punto | Estado | Comprobación propia |
|---|---|---|
| 1.1 Escenario estable | Cumplido y comprobado (A) | 0 cambios de tamaño al recoger palabras, en 6 tamaños de PC y tablet |
| 1.2 Sincronización | Cumplido y comprobado (A) | La posición viaja por mensajes de la sala, de 10 a 15 por segundo, con la misma física en las dos pantallas. Diferencia al parar: 0,0. Posiciones guardadas en el registro: 0 |
| 1.3 Cámara | Cumplido sin comprobar | La zona muerta está en el código, pero ninguna prueba la mide aparte |
| 1.4 Rendimiento | Cumplido y comprobado (A) | 60 fps, p95 de 16,7 ms en el contenedor. En una tablet real: pendiente |
| 1.5 Reinicios | Cumplido y comprobado (A) | 1 oyente de teclado antes y después de 20 reinicios |
| 2.1 Respuesta tras el error | Cumplido y comprobado (A) | Se conservan lo escrito y la opción descartada; la tarjeta no se mueve |
| 2.2 Sin sacudida | Cumplido sin comprobar | |
| 2.3 Control en la sala | Cumplido y comprobado (A) | El estudiante conduce y el profe interviene y devuelve el control. Con la dirección pulsada 6 s, las dos pantallas coinciden |
| 3.x Animaciones y escenarios | Cumplido sin comprobar | Barrio, selva y playa. Con «reducir movimiento» todo queda quieto, también el agua (la prueba pasa por esa vista) |
| 4.4 Pantalla final | Cumplido sin comprobar | |
| 5.1 Avance de los tableros de libro | Cumplido y comprobado (A) | `avance.js` lee la página actual y cuenta las páginas dobles (paso 8 de avance_navegador) |
| §7 Tablet: toque, dos dedos, giro, idioma | Cumplido y comprobado (S) | A 1024×768, 768×1024 y 1180×820: dos dedos avanzan y saltan a la vez; al girar o cambiar de lengua a mitad de partida se conservan la fase, las 5 palabras y la posición; la página no baja |
| 4.1 Colección, 4.2 Reconocimientos, 5.2 Lino en el perfil, 5.4 Botones, 5.5 Perfil en vivo, §6 Perfil del estudiante | No hecho: aplazado por la congelación de funciones nuevas, propuesto a Arley | Son funciones nuevas del perfil |
| Partida real entre profe y estudiante en tablet | Pendiente de equipos reales | |

## Lo que queda pendiente

1. **La decisión de Arley sobre 4.3** (dos columnas en tablet horizontal). De ella dependen los círculos ocultos a 1180×820.
2. **Una sesión con equipos físicos:** un celular, una tablet en vertical y horizontal, y Safari. Es lo único que cierra:
   - el 7.4;
   - la §8 en real;
   - la §11;
   - las pruebas 17, 18 y 20 de AUD6;
   - la partida de Lino en tablet.

   El guion está en `equipos-reales.md`.
3. **9.5 en tareas, correcciones y progreso:** sigue pendiente. Hoy solo la nota de la ficha y la asignación usan los estados comunes.
4. **3.4:** a 360×800 apenas asoma la primera tarjeta del catálogo.
5. **Desde la quinta auditoría:** decidir el plan de Firebase (Spark admite 100 conexiones simultáneas) y hacer una prueba de carga en un proyecto aparte.
6. **Funciones aplazadas por la congelación:** agenda, «Finalizar clase», Lino en el perfil y perfil en vivo. Las decide Arley.

---

**Después (21-dic, tarde):** la auditoría de acceso y clases en vivo se verificó punto por punto en `acceso-clases-vivo.md` (5.2, 3.1, 3.2, 6.1, 6.2 de este hilo; 4.x, 5.1, 5.3 del hilo de perfiles; 3.3, 3.4, §7 y 4.3 del hilo de tableros).
