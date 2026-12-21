# Auditoría integral, nueva revisión (21-dic-2026) · matriz de cierre (§17)

Versión auditada: `373374f`. Versión publicada al cerrar: `97f8fe9`. Sin funciones nuevas.

Tipo de comprobación: **Prod** = visto en el sitio publicado · **Auto** = prueba automática que corre en cada publicación · **Sim** = navegador de pruebas o emulador · **Físico** = equipo real. **Ningún punto se comprobó en equipos físicos**: eso queda para Arley (fila 8).

La causa, la solución y la prueba completas de cada fila están en el informe de su parte:
[grabaciones, versionado, módulos y privacidad](integral-2-datos.md) · [acceso, clases y perfil](integral2-acceso-perfiles.md) · sitio y catálogo (`/mnt/project-files/auditoria-integral/nueva-revision-acceso-catalogo.md`) · tableros (`/mnt/project-files/auditoria6/filas-tableros.md`, sección «Nueva revisión integral»).

## Orden de trabajo de la §16

| N.º | Intervención | Estado | Causa | Solución | Prueba de regresión | Evidencia | Tipo | Commit |
|---:|---|---|---|---|---|---|---|---|
| 1 | Audios entre tareas diferentes (§12.2) | Hecho | Una sola clave temporal para todas las tareas: entregar la tarea B borraba la grabación pendiente de A. | Una copia por tarea y entrega; solo se borra la confirmada. | `entrega_audio_navegador.py` (dos tareas en una pestaña), `practica-audio.test.mjs` | Falla con el código anterior, pasa con el nuevo. | Auto, Sim | 36cad67 |
| 2 | Tablero sustituido y sala existente (§7.1) | Hecho | `guardarClase()` copiaba siempre la sala al editar. | La sala se conserva solo si el tablero no cambió. | `espacio.test.mjs` | Pasa. Hoy el panel no tiene pantalla para editar clases programadas. | Auto | 49a3ea7 |
| 3 | Formulario docente un instante (§6.2) | Hecho | `entrar.html` nacía con el formulario activo. | La página nace neutra («Comprobando tu acceso…»); respaldo a los 4 s y aviso si falla. | `entrar_google_navegador.py` (qué se ve en cada cuadro de la carga) | Solo aparece el selector. En producción la página trae el estado neutro. | Auto, Prod (texto presente) | 49a3ea7 |
| 4 | Reconstrucción del perfil del estudiante (§8.2) | Hecho | `ponerAlDia` vaciaba y repintaba todo. | Se compara nodo por nodo y se reemplaza solo lo distinto; foco y desplegables se conservan. | `acceso_navegador.py` | Una fila con foco sigue siendo el mismo nodo tras dos cambios. | Auto | 49a3ea7 |
| 5 | Títulos y marcadores superpuestos (§5.1) | Hecho | El título iba sobre la foto y coincidía con círculos. | Sin `z-index`: el título sale de la foto o cambia de esquina cuando hay choque. | Medición de choques en los 31 tableros, 9 tamaños | Antes 115 choques a 360×800; después 0 de 360 a 1366. | Sim | ece5d53 |
| 6 | Información comercial y de acceso (§3.2, §13) | Hecho, salvo el precio | Textos escritos en momentos distintos; contacto vacío. | Una sola explicación en ES/EN/PT; «Acceso para profesores» con tres pasos y contacto; sin precios ni promesas inactivas. | `auditoria_integral_navegador.py` (`nueva_revision`), `verificar.py` | Pasa. En producción el título es «Acceso para profesores». | Auto, Prod | 3c609af |
| 7 | Actualizaciones simultáneas (§8.3) | Hecho | Un cambio que llegaba durante una lectura se descartaba; solo 20 entregas escuchadas; el vencimiento de la sala no avisaba. | Se anota y se comprueba al terminar; se escuchan todas (tope 300); el perfil relee a la hora de vencimiento. | `acceso_navegador.py` (50 actividades, 40 correcciones, dos profes) | La corrección n.º 35 editada aparece sin recargar. | Auto | 49a3ea7 |
| 8 | Safari, iPad y Android físicos | Pendiente | No hay equipos físicos en este entorno. | — | Matriz en `equipos-reales.md` | — | Físico (pendiente) | — |
| 9 | Versionado de recursos (§14.1) | Ya estaba resuelto | El auditor leyó el repositorio, donde los `?v=` son números viejos; el sitio publicado lleva la huella del contenido que pone `versionar.py` en cada publicación. | Ninguna. | `versionar.test.mjs`, `comprobar_publicado.py` | En producción, 7 páginas y 26 recursos: ninguno con más de una versión. | Prod, Auto | — |
| 10 | Numeración de páginas (§5.3) | Hecho | «7 / 11» se confundía con la página; el número tocaba el recuadro en tablet. | La barra dice «Sección 7 / 11»; el número interior tiene margen propio. | Medición de contactos a 768, 1024 y 1366 | 0 contactos en *Siempre y cuando*. | Sim | ece5d53 |
| 11 | Etiquetas accesibles (§5.4) | Hecho en nombres; VoiceOver pendiente | Campos llamados solo «1.» o «2.»; resultado solo por color. | El nombre incluye la consigna; resultado como texto para lectores de pantalla (lo visible sigue siendo color, regla de Arley). | Recorrido de 594 campos | 0 sin nombre, 0 repetidos. | Sim. Físico pendiente (VoiceOver) | ece5d53 |
| 12 | Clases realizadas (§7.2) | Hecho | Abrir el tablero escribía `hecha: true`. | Abrir deja la clase en curso; pasa a hecha con el primer avance guardado. | `avance_navegador.py` | Tras abrir no hay `hecha`; tras avanzar, sí. | Auto | 49a3ea7 |
| 13 | Referencias pedagógicas (§11.3) | Hecho | Lecturas con datos sin fuente registrada. | Campo «fuentes» en el catálogo (RAE 2020 en *Queridas familias*, entre otras). | `verificar.py` | Catálogo válido. | Auto | ece5d53 |
| 14 | Modularización (§14.2) | Un paso | `practica.js` reunía también la grabación. | `assets/practica-audio.js` aparte. Sin reescritura. | `practica-audio.test.mjs` | Pasa. | Auto | 36cad67 |
| 15 | Detalles de composición (§4.2, §5.2) | Hecho | Encabezado alto en el catálogo móvil; foto recortada en dos columnas. | Catálogo compacto y filtros recordados; la doble se apila si la foto no cabe entera. | `nueva_revision`; medición a 1024×768 y 1180×820 | Primera tarjeta a 665 px en 360×800; mesero completo. | Auto, Sim | 3c609af, ece5d53 |

## Otros puntos

| Punto | Estado | Detalle | Tipo |
|---|---|---|---|
| §15 Menores | Hecho | La sección 7 de la política describe ahora el tratamiento real: quién autoriza, qué se guarda, quién lo ve, uso sin cuenta y derechos del representante, en ES, EN y PT. Arley indicó que hoy la autorización se da de palabra; el texto dice que la pide el profe y no afirma que se conserva. Commits f8a67f6 y 97f8fe9. | Prod |
| §15 Cambio de cuenta, borrado, respaldo | Ya resuelto; prueba ampliada | Ver `integral-2-datos.md`. | Auto, Sim; restauración real del 21-dic |
| §11.2 Objetivo, actividades, misión y progreso | Hecho | Arley aprobó las nueve propuestas: 8 misiones reescritas en ES, EN y PT y la destreza de *La reseña* (commit c3b5cf5). Tabla en `/mnt/project-files/auditoria6/correspondencia-11-2.md`. | Auto (según el informe de tableros) |
| §13 Precio | Fuera por ahora | «El precio por ahora no.» | Decisión de Arley |
| §7.2 Estado «Programada» (agenda) | Fuera por ahora | «La agenda tampoco.» | Decisión de Arley |
| §10 Lino en iPad, cinco minutos, dos dedos | Pendiente | Requiere equipo físico. | Físico (pendiente) |

## Comprobación integrada (publicación controlada)

Con las cuatro partes juntas en `main`, la publicación `97f8fe9` (flujo «Publicar», ejecución 50911671955):

- **Automático:** 218 pruebas de Node sin fallos; `verificar.py` sin errores; 34 de 34 pruebas de navegador, entre ellas el recorrido completo de profe y estudiante (clase completa de 11 páginas, sala de ensayo, sala con diez estudiantes, tareas con entrega y audio, acceso y perfil).
- **Producción:** las 7 páginas revisadas piden 26 recursos compartidos y ninguno aparece con más de una versión. Están en línea el estado neutro de `entrar.html`, «Acceso para profesores», el título fuera de los círculos (`libro.js`), la clase en curso (`abrir.js`), el módulo de audio y la sección de menores.
- **No comprobado:** nada en equipos físicos; ninguna sesión real de 50 minutos; ningún recorrido manual con cuentas reales en producción.

Recomendación: pedir la autorización de las familias por mensaje escrito. La ley pide poder mostrarla, y hoy se da de palabra.
