# Auditoría integral (21-dic-2026) · §7 y §9.1 · perfil del profe y asignación de clases

A = prueba automática (tests/e2e/aud6_navegador.py, emulador con las reglas reales, Chrome sin interfaz).
S = simulación de tamaño de pantalla en ese mismo navegador. Nada se probó en equipos físicos.

## §7.1 · Las diez pruebas de «Asignar tablero»

| Escenario de la auditoría | Prueba | Tipo | Resultado |
|---|---|---|---|
| Asignar por primera vez | 02 | A | Pasa: queda en fichaNotas/<profe>/<estudiante>/prep con estado, origen y hora del servidor |
| Cambiar de tablero | 06 | A | Pasa: pide confirmación (actual y nuevo) y solo cambia la preparación |
| Cancelar el cambio | 07 | A | Pasa: se conserva la anterior |
| Recargar la página | 03 | A | Pasa |
| Cerrar y volver a iniciar sesión | 04 | A (contexto nuevo) | Pasa |
| Abrir dos estudiantes | 08, 16 | A | Pasa, también con cambio rápido entre fichas |
| Sin internet durante el guardado | 15 | A | Pasa: «Aún no está confirmada…»; confirma solo al guardarse; con error dice que se conserva la anterior |
| Pulsar dos veces | 14 | A | Pasa: una sola escritura |
| Cambiar desde dos equipos | 23 (nueva) | A (escritorio + tablet) | Pasa: gana el último guardado, sin mezclar campos; los dos muestran la misma versión al volver a leer. El otro equipo ve el cambio al recargar o al volver a la pestaña |
| Comenzar la clase | 11 | A | Pasa: abre exactamente <tablero>.html?con=<estudiante> |

## §7.2 · Guardado pendiente y ficha activa

Confirmado: con el código anterior, si el profe cerraba la ventana durante un guardado lento y entraba a otra ficha, al confirmarse
el guardado la plataforma lo devolvía a la ficha del primer estudiante (la prueba 22 falla con el código anterior: «se esperaba
Ángela, se ve Valentina Ríos»). Ahora (assets/panel-preparacion.js, guardar): la respuesta tardía solo pone al día los datos de ese
estudiante y avisa «El tablero … ha sido asignado correctamente a <nombre>»; solo vuelve a la ficha si la ventana seguía abierta
en la misma vista. Si falla con la ventana cerrada, el aviso dice el nombre y si la selección anterior se conserva. Prueba 22: pasa.

## §7.3 · Textos sugeridos y textos del profe

- Automático: el objetivo del tablero sale del catálogo y cambia con el tablero (data-objetivo="tablero").
- Del profe: objetivo, actividad y nota escritos en «Editar preparación» (data-objetivo="propio", rótulo «Tu objetivo»). Se conservan.
- Al cambiar de tablero con textos propios, la confirmación lo dice y la tarjeta muestra «…los escribiste antes de cambiar de tablero.
  Revísalos con «Editar preparación»». El aviso se va al guardar la preparación. Sin cambio en datos ni reglas: se deduce de t (asignación)
  y actualizada (última edición). Prueba 21: pasa.

## §7.4 · Espacios del perfil

- Lista de estudiantes: columna Acción de ancho propio (150 px), botones iguales y alineados; nunca invade Estado (medido 1200–1920 px, S).
- Estudiante nuevo con tablero asignado: «Próxima clase» y «Primeros pasos» lado a lado (5 + 7 columnas), sin media fila vacía; las
  tarjetas no se estiran a la altura de la otra (S, captura 1366).

## §9.1 · Modularizar sin reescribir

Primer paso: la preparación de clase (tarjeta, editar preparación, selector, asignar, cambiar) pasó de assets/panel-espacio.js
(148 k → 134 k caracteres) a assets/panel-preparacion.js (19 k). panel-espacio.js la crea al primer uso con LA_PANEL_PREP({...}) y le
pasa lo que comparten; lo que cambia (ficha abierta, sección, profe) se lee siempre en el momento. Sin cambio de comportamiento:
pruebas de node (204), verificar.py, espacio_navegador, continuidad y AUD6 (22) pasan igual.
Siguientes candidatos, uno por vez: Tareas (corrección), Historial, Progreso.

## §9.5 (con el hilo de la tercera auditoría)

La nota de la ficha usa los estados comunes de assets/estado-guardado.js (Guardando…, Guardado a las…, Pendiente de conexión,
No se pudo guardar + Reintentar). Prueba 24: pasa. La ventana de asignar conserva sus textos de AUD6 y marca data-estado con los
mismos nombres (va, cola, mal).

## Pendiente

- Revisión en equipos físicos (celular, tablet, Safari).
- Agenda y «Finalizar clase»: no existen; no se crearon (funciones congeladas).
