# Sexta auditoría (AUD6): preparar, asignar y cambiar clases

Fecha: 21-dic-2026. Alcance: panel del profe (ficha, lista, Inicio). No se tocó el diseño de los tableros.

## Causa del problema

1. **Dos fuentes que competían.** La acción principal de la ficha y de la lista daba prioridad al tablero sin terminar
   (`avance/…`) sobre el tablero preparado (`fichaNotas/…/prep`). Al cambiar la clase preparada, el botón seguía
   abriendo el tablero viejo.
2. **La lista y el Inicio no leían la preparación.** Solo la ficha la cargaba, así que la lista seguía mostrando la sugerencia.
3. **Estudiante nuevo.** La ficha de «Primeros pasos» no mostraba la clase preparada: parecía que no se guardaba.
4. **«Preparar clase» abría el catálogo** (antes) o el tablero sugerido (arreglo del mismo día), en vez de un selector
   vinculado al estudiante. Abrir con `?con=` identifica al estudiante pero no guarda ninguna asignación.

## Qué cambió

- **Fuente única.** `fichaNotas/<profe>/<est>/prep` = `{ tablero, estado: 'asignada', origen: 'manual', claseId?, objetivo?, actividad?, nota?, t, actualizada }`.
  Las horas `t` y `actualizada` son del servidor. Se conserva `t` por compatibilidad: los registros viejos, sin
  `estado`, siguen valiendo. Asignar o cambiar hace una sola escritura de varias rutas a la vez, que conserva el
  objetivo, la actividad y la nota. El progreso (`avance/…`) y las clases (`clases/…`) no se tocan.
- **Prioridad.** El tablero asignado manda sobre el tablero sin terminar y sobre la sugerencia, en la ficha, en la lista
  y en el buscador del Inicio. Deja de figurar como próxima clase cuando ese tablero se termina después de asignarlo.
- **Selector** (`abrirSelector`). Muestra al estudiante, su idioma y su nivel, el último tablero y el asignado ahora. La
  sugerencia aparece rotulada «Sugerencia». Hay filtros por nivel, habilidad y tema, que se recuerdan en la sesión.
  Cada tablero tiene «Ver el tablero» (pestaña aparte, sin `?con=`, no cambia nada) y «Asignar tablero».
- **Cambiar.** Pide confirmación con el tablero actual y el nuevo («El progreso de las clases anteriores se conservará»).
  Cancelar no toca nada.
- **Guardado** (AUD6-02/10). Mientras guarda, el botón queda desactivado (sin doble envío) y aparece el estado. Solo
  confirma cuando el servidor responde. Sin conexión dice «Aún no está confirmada…» y confirma cuando vuelve la conexión.
  Si hay un error, lee lo guardado antes de decir nada: si la selección anterior sigue intacta, muestra el mensaje de
  Arley; si no se puede saber, pide recargar. Al terminar vuelve a la ficha del estudiante con
  «El tablero «X» ha sido asignado correctamente a Nombre.»
- **Tarjeta «Próxima clase»** (AUD6-03). Muestra el título, la línea «A1 · Español · Habilidad», el objetivo,
  «Tablero asignado» y los botones Comenzar la clase · Cambiar tablero · Editar preparación. Editar preparación cambia
  solo el objetivo, la actividad y la nota, y desde ahí se puede quitar la asignación (con confirmación).
- **Clase pendiente** (AUD6-05). Si el tablero sin terminar es distinto del asignado, salen dos tarjetas: «Clase
  pendiente» con «Continuar clase» y «Próxima clase» con «Comenzar la clase».
- **Reglas.** `database.rules.json` valida `estado`, `origen`, `claseId` y `actualizada`, y nada más. El estudiante no lee `fichaNotas`.

Archivos: `assets/panel-espacio.js`, `assets/espacio.js`, `assets/espacio.css`, `assets/i18n.js` (ES/EN/PT),
`database.rules.json`, `tests/e2e/aud6_navegador.py` (nueva, en la lista de Publicar), `tests/e2e/espacio_navegador.py`,
`tests/carga/asignacion_carga.py` (nueva), `tests/navegador.py` y las versiones `?v=` de los html.
No se tocaron `avance.js`, `abrir.js`, `vivo.js` ni los tableros.

## Pruebas de aceptación (AUD6-11)

A = automatizada (Chromium sin interfaz + base emulada con las reglas reales). S = simulada: un tamaño de pantalla o un
contexto nuevo, no un aparato físico. P = pendiente.

| ID | Prueba | Tipo | Resultado |
|----|--------|------|-----------|
| 01 | Preparar la primera clase | A | Pasa: el selector muestra a la estudiante, su contexto y la sugerencia, y deja elegir los 28 tableros, de cualquier nivel |
| 02 | Asignar un tablero | A | Pasa: se guarda con estado, origen y hora del servidor |
| 03 | Recargar | A | Pasa |
| 04 | Cerrar y abrir sesión | A/S | Pasa (contexto de navegador nuevo) |
| 05 | Cambiar de dispositivo | S | Pasa (contexto nuevo a 390, 768×1024 y 1024×768) |
| 06 | Cambiar el tablero | A | Pasa: reemplaza el tablero y conserva la nota privada |
| 07 | Cancelar un cambio | A | Pasa |
| 08 | Otro estudiante | A | Pasa: las asignaciones son independientes, también entre profes |
| 09 | Vista previa | A | Pasa: no guarda nada y los filtros se conservan |
| 10 | Clase incompleta | A | Pasa: salen las dos tarjetas |
| 11 | Comenzar la clase | A | Pasa: abre `<tablero>.html?con=<est>` exacto |
| 12 | Modificar una clase programada | P | No aplica: el panel no tiene agenda con eventos (ver abajo) |
| 13 | Finalizar una clase | A (parcial) | Pasa: al terminar el tablero asignado deja de ser la próxima clase y se puede preparar otra. No hay botón «Finalizar clase» (ver abajo) |
| 14 | Doble clic | A | Pasa: una sola escritura |
| 15 | Perder la conexión | A | Pasa: sin conexión no confirma; con error dice que la selección anterior se conserva |
| 16 | Cambiar rápido de ficha | A | Pasa |
| 17 | Celular | S | Pasa: 390×844 sin desborde, botones de 44 px. Falta en un teléfono real |
| 18 | Tablet | S | Pasa: 768×1024 y 1024×768. Falta en una tablet real |
| 19 | Cambiar el idioma | A | Pasa (EN) |
| 20 | Sala en vivo | P | El enlace lleva al estudiante (`?con=`) y lo vincula `abrir.js`, que no cambió. No se pudo abrir un tablero cifrado en el entorno de pruebas: falta comprobarlo en el sitio |

## Simulación con 10 profes y 100 estudiantes (AUD6-12)

`python3 tests/carga/asignacion_carga.py 10 10`, en el entorno local de pruebas (no en producción). Cada profe hizo todo
por la interfaz: 10 asignaciones, 5 cambios, 2 cancelaciones, consulta en otro orden, recarga, sesión nueva y
comprobación de «Comenzar la clase».

Resultado (220 s):

- 100 asignaciones, 50 cambios y 20 cancelaciones.
- 100 de 100 asignaciones correctas en la base.
- 100 enlaces de «Comenzar la clase» correctos.
- 0 asignaciones cruzadas y 0 fallos.
- 0 errores de JavaScript.
- 100 registros (uno por estudiante, sin duplicados).
- 0 clases creadas al asignar.
- El progreso previo se conservó en los 10 profes.

## Pendiente o por decidir

- **AUD6-06, agenda:** el panel no tiene hoy agenda ni clases programadas con fecha (el «Avance/Agenda» se quitó el
  20-dic). Quedó el campo `claseId` para vincularla si se crea. No se creó como función nueva: es decisión de Arley.
- **AUD6-07, finalizar:** no hay botón «Finalizar clase». La clase se registra al abrir el tablero con el estudiante, y
  el tablero se da por terminado al llegar a la última actividad. Una clase puede quedar a medias y se continúa después.
- **Reglas:** se publican con el flujo de reglas al subir a main. Se probaron con el emulador local.
- **Equipos reales:** falta revisar en el sitio publicado, en un celular y una tablet reales.
