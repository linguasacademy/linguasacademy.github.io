# Enlace personal y panel de progreso del estudiante · diseño

Fecha: 8 dic. 2026 · Pedido de Arley · Estado: borrador para aprobar (revisado por un constructor independiente)

## Por qué

Arley da clase a muchos estudiantes que nunca han entrado a la plataforma. Desde el 8 dic. 2026 puede escribir su nombre al abrir un tablero y la clase queda en la ficha del estudiante (Mi espacio), aunque no tenga cuenta (`alumnos/<profe>/m…`, `manual: true`).

Ahora quiere que ese historial le sirva al estudiante:

- **Las tareas que le deje** también entran a su historial.
- **Un enlace personal:** de ese historial sale un enlace que Arley le manda.
- **Registro con Google:** con ese enlace el estudiante se registra en la plataforma.
- **Su panel:** después ve su avance en un panel, con el vocabulario que maneja, la gramática que puede mejorar, sus tareas disponibles y los tableros trabajados, y puede repasar cualquier tema.

Arley pidió «sé creativa»: las decisiones de cómo construirlo son de Claude y están marcadas como tales.

## Objetivos

1. **Un enlace por estudiante** (`estudiantes.html?enlace=<código>`), visible y copiable en su ficha de Mi espacio. El profe puede cambiarlo si se filtra.
2. **Registro con Google y unión de la cuenta:** al abrir el enlace, el estudiante entra con Google, y su cuenta queda unida a esa ficha. Ve todo lo anterior al instante: clases, tableros y tareas.
3. **Tareas dirigidas a cualquier estudiante:** «Dejar tarea» desde la ficha funciona también con estudiantes sin cuenta, y la tarea aparece en su panel.
4. **Entregas a su nombre:** lo que entrega desde su panel queda a su nombre en la ficha del profe, sin escribir el nombre a mano.
5. **Un panel de progreso** («Mi progreso») claro y motivador (detalle abajo).

## No se busca

- Unir automáticamente entregas antiguas hechas con nombre escrito a mano (no hay forma segura de saber que son de él).
- PIN o contraseña aparte: Arley eligió solo el enlace, y Google ya protege la entrada.
- Pagos, notas oficiales o certificados.

## Anti-objetivos (fracaso aunque «funcione»)

- Que alguien que tiene el enlace pero no es el estudiante vea su historial. Solo la primera cuenta de Google que lo usa queda unida. Las demás ven «Este enlace ya se usó; pide uno nuevo a tu profe». Si se unió la cuenta equivocada, «Cambiar enlace» la desune.
- Que un estudiante vea datos de otro estudiante o de otro profe.
- Que el panel muestre cosas inventadas: todo sale de clases, tareas, entregas y de los datos de práctica de cada tablero.
- Que se rompa lo que ya funciona: la invitación general del profe, los estudiantes con cuenta, la prueba gratis y las salas en vivo.

## Caminos considerados (decisión de Claude)

| Camino | Cómo | A favor | En contra |
| --- | --- | --- | --- |
| **A · Unir la cuenta a la ficha (elegido)** | La ficha sigue siendo el estudiante (`m…` o su uid). Al entrar con el enlace se guarda `alumnos/<profe>/<id>/cuenta = <uid>`, y las reglas dejan a esa cuenta leer lo de esa ficha | Ve su historial al instante; no hay que copiar datos; sirve igual para estudiantes con o sin cuenta | Reglas de lectura algo más largas |
| B · Mudar los datos a la cuenta | Al registrarse se copian clases y tareas de `m…` a su uid | Una sola identidad | El estudiante no puede escribir en los datos del profe: la mudanza tendría que esperar a que el profe abra Mi espacio (historial vacío mientras tanto) o a un servidor |
| C · Página sin cuenta | El enlace muestra un resumen sin entrar | Lo más simple | Arley pidió registro con Google; menos privado |

## Cómo funciona

### Datos nuevos (decisión de Claude)

```
enlaces/<codigo>                 { profe, alumno, creado }       código: 16 caracteres [0-9a-z], al azar
alumnos/<profe>/<id>/enlace      <codigo>                        lo escribe el profe
alumnos/<profe>/<id>/cuenta      <uid de Google>                 lo escribe el estudiante, una sola vez
alumnos/<profe>/<id>/cuentaNombre <nombre de Google>             lo escribe con cuenta (para que el profe vea quién se unió)
cuentaEn/<uid>/<profe>           <id de la ficha>                la escribe el estudiante (índice para su panel)
cuentaDe/<id>                    <uid>                           la escribe el estudiante (lecturas por id: clasesDe, tareasDe, tareas)
```

- **Quién lee `enlaces/<codigo>`:** cualquiera con sesión que conozca el código. No se puede listar, igual que `invitaciones/`.
- **Quién lo escribe:** solo el profe dueño, y solo para una ficha de su lista.
- **Unirse** (orden que exigen las reglas):
  1. El estudiante, con sesión de Google (no anónima), escribe `estudiantes/<uid>`. Su ficha propia lleva `enlace: <codigo>`.
  2. Escribe `alumnos/<profe>/<id>/cuenta = <uid>`. Solo se permite si `cuenta` aún no existe, si `enlaces/<su enlace>` apunta a ese profe y a esa ficha, y si `alumnos/<profe>/<id>/enlace` es ese mismo código.
  3. Escribe `cuentaEn/<uid>/<profe> = <id>` y `estudiantes/<uid>/profes/<profe>`.
- **Si la ficha ya es su uid** (estudiante que entró con la invitación general): el enlace solo lo lleva a su panel; `cuenta` = su propio uid.

### Casos límite (decisiones de Claude tras la revisión del diseño)

- **Una ficha por profe.**
  - Una cuenta se une a una sola ficha de cada profe: `cuentaEn/<uid>/<profe> = <id>`.
  - Si la misma persona abre el enlace de otra ficha suya con ese profe, ve «Ya estás unido a otra ficha de Ana; pídele que te dé un solo enlace», y no se une nada.
  - La ventana «Estudiante» del tablero ya pregunta «¿Es…?» antes de crear un nombre parecido, para evitar duplicados.
  - Unir dos fichas desde Mi espacio queda para después.
- **Las tareas dirigidas cuentan para su estudiante, aunque aún no se registre.**
  - Una tarea con `para: <id>` es de ese estudiante, porque Arley pidió que las tareas que le deja entren a su historial.
  - Todas sus entregas cuentan en su ficha y en su panel, también las hechas antes de unirse con un uid anónimo.
  - Si hay varias, cuenta la última.
  - La exclusión de «No se busca» es solo para tareas generales sin destinatario.
- **El panel cuenta lo que es suyo.**
  - Clases donde está su ficha, tareas dirigidas a él y entregas con su cuenta.
  - Las tareas generales del catálogo que entregó con otro nombre no entran.
  - Por eso sus cifras pueden ser algo menores que las que ve el profe en su ficha. Se acepta.
  - Un estudiante solo puede leer las tareas dirigidas a él, que no tienen entregas de otras personas.
- **«Cambiar enlace» también desune.**
  - Si se unió la cuenta equivocada, el profe pulsa «Cambiar enlace».
  - Se borran el código viejo, `cuenta` de la ficha y `cuentaEn/<uid>/<profe>` de esa cuenta; las reglas dejan al profe borrar esa entrada de su propia ficha.
  - El estudiante correcto se une con el enlace nuevo.
  - La ficha muestra qué cuenta está unida (nombre y correo de Google), para que el profe vea si es la correcta.

### Lecturas del estudiante (reglas)

Lo que hoy pide `auth.uid === <id>` acepta también la cuenta unida. Se cumple cuando `root.child('alumnos').child(<profe>).child(<id>).child('cuenta').val() === auth.uid`:

- `clasesDe/<id>/<profe>` y cada `clases/<profe>/<clase>` donde está `<id>`
- `tareasDe/<id>` (se añade el profe a la ruta: `tareasDe/<id>/<codigo>` → se lee por `cuentaEn`)
- `tareas/<codigo>` cuando `para` es `<id>`
- `alumnos/<profe>/<id>` (su propia ficha, sin `enlace`)

Las notas privadas del profe (`notas/`, `notasClase/`) siguen siendo solo del profe.

### Entregas

- La entrega va a `tareas/<codigo>/entregas/<uid>`, como hoy; no lleva ningún campo nuevo.
- Una tarea con `para: <id>` es de ese estudiante: la ficha, el avance del profe y el panel del estudiante cuentan como suyas todas sus entregas, sea cual sea el uid (cuenta la más reciente). Se suman las entregas de `<id>` y de su `cuenta` en las demás tareas del profe.

### Profe · Mi espacio

En la ficha de cada estudiante:
- **Su enlace:** «Copiar su enlace» y «Cambiar enlace». Cambiarlo crea uno nuevo y borra el anterior, que deja de funcionar para quien aún no se haya unido.
- **Estado:** «Aún no se registra» o «Registrado con Google · <fecha>».
- **Dejar tarea:** también para estudiantes sin cuenta. La tarea queda con `para: <id>` y se ve en su panel.

Si se quita a un estudiante de la lista, se borran también su enlace y la unión.

### Estudiante · «Mi progreso» (`estudiantes.html`)

Sin sesión, el enlace muestra «Hola, Julián. Ana te invitó a ver tu progreso», con el botón «Entrar con Google». Con sesión muestra el panel:

```
Hola, Julián                                   con Ana · A1
┌──────────┬──────────┬──────────┬──────────┐
│ 6 clases │ 5 temas  │ 3 de 4   │ 82 %     │
│ tomadas  │ vistos   │ tareas   │ aciertos │
└──────────┴──────────┴──────────┴──────────┘
Tareas                                 [Por hacer] [Hechas]
  ● ¿Y si llueve?           para el 12 dic     [Hacer]
  ✓ Mucho gusto             7 de 8             [Repasar lo que fallé]
Tu avance                  (puntaje de cada tarea en el tiempo)
Lo que ya manejas          frases y palabras de los temas vistos
  «Hola, me llamo Ana.»  «Soy de Brasil.»  …        [Practicar]
Para mejorar               de tus errores, con la forma correcta
  Escribiste «yo soy de São Paulo vivo» → «Soy de Brasil y vivo en…»
  Te cuesta: completar (60 %) · lo demás va bien
Tableros trabajados        por nivel, con fecha
  A1 ▓▓▓░░░░ 5 de 21   [Mucho gusto ✓] [Pase, por favor ✓] …
  Te espera: «¿Qué te gusta hacer?» (siguiente del nivel)
Próxima clase             (si el profe la agendó)
```

Decisiones de Claude:

- **Cuadro de cifras:** clases tomadas, temas vistos, tareas hechas de las dejadas y porcentaje de aciertos.
- **Tareas:** por hacer arriba. Las hechas llevan su puntaje y «Repasar lo que fallé», que abre la práctica de ese tablero.
- **Lo que ya manejas:** las frases de `repaso` de la práctica de cada tablero visto. Las de tareas con 80 % o más van marcadas como dominadas.
- **Para mejorar:** sus últimos errores (`errores: {p, escrito, correcto}`), en el idioma que aprende, con la forma correcta; más el tipo de ejercicio con menor porcentaje.
- **Tableros trabajados:** se reutiliza el cálculo de «temas vistos por nivel» de la ficha del profe, más una sugerencia del siguiente tema sin ver del mismo nivel.
- **Con varios profes:** cada uno es una pestaña.
- **Estilo:** el del sitio (`tokens.css`, `componentes.css`, `site.css`), los gráficos con la guía de datos, ES/EN/PT, «reducir movimiento», celular primero.

## Restricciones

- Sitio estático en GitHub Pages; datos en Firebase Realtime Database. Las reglas se publican solas con `reglas.yml` al unir a `main`.
- Nunca se publica el original de un tablero; la práctica está en `practica/datos/*.js` (pública).
- Cada texto en pantalla debe aportar; tipografías y paleta del plan; fotos sin créditos.

## Lo que queda al constructor

- Nombres finales de las funciones y el orden de los archivos.
- El gráfico exacto del avance (la ficha del profe ya tiene uno que se puede reutilizar).
- Los textos finales, en ES/EN/PT.

## Partes (cada una se entrega y se prueba sola)

1. Reglas y datos: `enlaces`, `cuenta`, `cuentaEn`, y lecturas por cuenta unida, con pruebas de reglas.
2. Profe: enlace en la ficha (copiar y cambiar) y estado de registro.
3. Estudiante: abrir el enlace, entrar con Google y unir la cuenta (con «ya se usó» y «enlace cambiado»).
4. Tareas dirigidas a estudiantes sin cuenta, entregas con `alumno` y ficha del profe que las junta.
5. Panel «Mi progreso»: cuadro de cifras, tareas, tableros trabajados y próxima clase.
6. Panel: lo que ya manejas, para mejorar, avance en el tiempo y siguiente tema.
7. Revisión completa en celular y computador, y publicación.
