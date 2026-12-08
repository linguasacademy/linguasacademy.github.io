# Avance de los tableros por estudiante (8 dic. 2026)

Pedido de Arley: «el avance de cada tablero se vaya guardando en la plataforma… a veces no alcanzo a
terminar los tableros con mis estudiantes… puedes modificar el enlace que hay para la agenda, ese lugar
ya lo ocupa Preply». Aprobó el diseño con «Yes».

## Qué ve Arley

- Abre un tablero, pulsa «Estudiante» y escribe el nombre (como ya hacía). Desde ese momento lo que el
  tablero guarda (pantalla actual, secciones hechas, respuestas que el tablero ya guardaba con
  `claude.use('db')`) se guarda también a nombre de ese estudiante. Con o sin sala en vivo.
- En Mi espacio, la pestaña «Agenda» pasa a ser «Avance»: por estudiante, los tableros que tienen avance
  guardado, con la fecha de la última vez, «Continuar» (abre el tablero donde quedó) y «Quitar».
- «Continuar» abre `<tablero>.html?con=<ficha>`: el tablero arranca en el punto guardado y el estudiante
  ya queda elegido (la clase de hoy se apunta en su historial y el enlace de la tarea es el suyo).
- Al abrir la sala en vivo desde un tablero empezado, la sala arranca con ese avance (antes empezaba de cero).

La agenda y los grupos dejan de verse (Preply agenda). Sus datos no se borran.

## Datos

`avance/<profe>/<ficha>/<tablero> = { t, titulo, d: { <doc>: { j, t } } }`

- `d` usa el mismo formato que `salas/<sala>/d` (texto JSON por documento, ≤ 64 KB).
- Solo el profe aprobado dueño lee y escribe; la ficha tiene que existir en `alumnos/<profe>/<ficha>`.

## Piezas

- `assets/avance.js` (solo para el profe; lo carga `abrir.js` antes que el tablero): una base de datos en
  memoria con la forma de `claude.use('db')`; con `?con=` arranca con lo guardado; con estudiantes
  elegidos (`la:estudiantes`) copia cada cambio a `avance/…` (agrupado, cada 600 ms).
- `vivo.js`: sin sala, `use('db')` devuelve esa base y `use('user')` dice que el profe edita; con sala,
  cada cambio del profe también va al avance; al abrir la sala, la siembra con el avance; los cambios de
  dirección conservan `?con=`.
- Tableros sin `vivo.js`: `abrir.js` deja un `window.claude` mínimo con esa base.
- `panel-espacio.js`: la pestaña «Avance» en lugar de la agenda.
