# Auditoría de código y estilo · 23-dic-2026

Pedido de Arley: auditar la plataforma, decir qué le falta, cómo mejorar sus funciones y dejar un estilo limpio con buenas prácticas de programación.

Las auditorías anteriores (20 a 22-dic) miraron sobre todo la experiencia, la pedagogía, la sala y la seguridad. Esta mira lo que ellas dejaron de lado: **el código mismo**. No repite lo ya cerrado en `estado.md`, `auditoria-integral.md` y `quinta-auditoria.md`.

## 1. ¿Qué se examinó y qué no?

**Sí se examinó**, sobre el commit `8c57593` de `main`:

- `herramientas/verificar.py` y las 232 pruebas de `tests/e2e/*.test.mjs`.
- Análisis estático de los 26 archivos JavaScript del sitio (ESLint 9, reglas recomendadas) y de los archivos Python de `herramientas/` y `tests/` (ruff, reglas F y B).
- Referencias entre archivos, CSS, páginas HTML y flujos de GitHub.

**No se examinó**, y por eso nada de lo que sigue lo afirma:

- El sitio en un navegador real. Desde la nube no se llega a Firebase, así que un tablero se queda en «Abriendo…».
- El interior de los 62 tableros, que están cifrados.
- Equipos físicos, que siguen pendientes desde `equipos-reales.md`.

## 2. ¿Hay algo roto hoy?

Sí, una cosa, y era urgente.

**Tres pruebas fallan desde hoy a las 00:00 UTC, y con ellas se bloquea cualquier publicación.** «Publicar» solo despliega si pasan las pruebas.

- Causa: las salas sin hora de creación dejaron de valer el 23-dic (`CORTE_VIEJAS` en `assets/fb.js`, repetido en `database.rules.json`). Es la regla de Arley del 21-dic y funciona como debe.
- Pero cuatro salas de mentira de las pruebas no tenían hora de creación. Ayer valían; hoy están vencidas.
- Una cuarta prueba pasaba por la razón equivocada: comprobaba que el estudiante no ve la barra del profe, y no la veía porque la sala estaba muerta.

**Arreglado en la rama `claude/auditoria-23dic`**: las salas de las pruebas llevan `creada`. Resultado: 231 pasan, 0 fallan, 1 se salta (necesita Playwright). Falta llevarlo a `main`.

Lección de buena práctica: una prueba no debe depender de la fecha del día. Las pruebas de caducidad ya fijan su propio reloj; estas no lo hacían.

## 3. ¿Qué dice el análisis del código?

| Hallazgo | Cuánto | Dónde, sobre todo | Gravedad |
|---|---|---|---|
| Errores silenciados (`catch` vacío) | 100 | `tablero-ajustes.js` 22, `abrir.js` 15, `panel-espacio.js` 15, `vivo.js` 12 | Media |
| Variables y funciones que nadie usa | 21 | `panel-espacio.js` 8 (entre ellas `graficos`, `irAlGrupo`, `listaErrores`) | Baja |
| Claves de traducción repetidas | 3 | `i18n.js`, `nav.tableros` dos veces por lengua | Baja, **corregido** |
| Código que nunca se ejecuta | 1 | `tablero-ajustes.js:85`, `if (false) z *= …` | Baja |
| Nombres globales implícitos | 28 | `lino-libro.js` usa `ic`, `esc` y `semilla` de `window` | Baja |
| Importaciones Python sin usar | 4 | pruebas de navegador | Baja, **corregido** |
| Avisos Python de estilo | 41 | `raise` sin `from`, variables de bucle en funciones | Baja |
| Líneas de más de 300 caracteres | 122 | una de 4.567 en `tablero-ajustes.js`, una de 1.609 en `lino-libro.js` | Baja |

Lo que el análisis **no** encontró: errores de sintaxis, variables sin definir que rompan algo, ni `TODO` abandonados. Los únicos `console.log` están en el motor `tablero-ajustes.js` (3).

Sobre los `catch` vacíos: muchos son legítimos (el navegador puede negar `sessionStorage`). El problema es que no se distinguen de los que esconden un fallo real. Bastaría un comentario de una palabra en los legítimos y un aviso en los demás.

## 4. ¿El estilo es uno solo?

No. Conviven tres capas, y esa es la deuda de estilo más clara.

1. **`tokens.css` + `componentes.css`**: el estilo anterior (verde bosque, crema, Newsreader).
2. **`site.css`**: el estilo intermedio.
3. **`libro-sitio.css`**: «Hoja de libro», el que Arley eligió el 21-dic. No reemplaza a `site.css`: lo pisa por encima, con 67 `!important`.

Consecuencias que se pueden señalar con el dedo:

- Los **62 cargadores de tablero** todavía enlazan `tokens.css`, el archivo del estilo anterior.
- El recuadro «Estudiante de la clase» que pinta `abrir.js` (líneas 231 a 250) usa verde bosque `#1E3F2F` y naranja `#D96C38`: es el estilo pasado dentro del marco del tablero, que Arley pidió pasar a «Hoja de libro».
- `componentes.css` ya solo lo usa `herramientas/plantilla-tablero.html`, la plantilla vieja.
- `tableros.html` lleva 270 líneas de CSS y 634 de JavaScript dentro de la página; `entrar.html`, 204 de JavaScript y 12 estilos en línea. Lo que va dentro de la página no se comparte, no se prueba suelto y no se guarda en caché.

## 5. ¿La estructura ayuda o estorba?

- **Archivos muy grandes**: `i18n.js` 3.352 líneas, `practica.js` 3.160, `tablero-ajustes.js` 1.781, `panel-espacio.js` 1.746, `perfil.js` 1.475. Ya se sabía (quinta auditoría) y se aplazó para no tocar clases en curso.
- **Copia exacta**: `tablero-ajustes-prueba.js` es idéntico byte a byte a `tablero-ajustes.js`. Se sabía y es a propósito (banco de pruebas). Sigue siendo 1.781 líneas duplicadas que hay que acordarse de copiar.
- **Hipótesis por comprobar**: `tablero-ajustes.js` nació para la plantilla anterior (`#lamina`, `#lado`, zoom de niños). Los tableros de hoy usan `libro.js`. Es probable que buena parte de ese archivo ya no haga nada, pero no pude comprobarlo sin abrir un tablero. Lo que sí hace todavía es el enlace de la tarea con código de entrega.
- **Dos estilos de JavaScript**: `practica.js` tiene 604 `var`, `tablero-ajustes.js` 397; `vivo.js`, `fb.js` y `abrir.js` usan `const` y `let`. No es un error, pero delata dos épocas.
- **Sin herramientas de estilo en el repositorio**: no hay `.editorconfig`, ni configuración de ESLint, ni formateador. La limpieza depende de la memoria de quien escribe.
- **Regla ya muerta**: la excepción para salas sin `creada` (`now < 1797984000000`) sigue escrita en cada regla de sala de `database.rules.json` y ya nunca se cumple. Se puede quitar, y las reglas quedan más cortas y más fáciles de leer.
- **Dependencias externas**: Firebase 10.12.2 desde el CDN de Google, sin integridad (SRI) y sin política de contenido (CSP). No vi fallo alguno atribuible a esa versión.

## 6. ¿Qué le falta a la plataforma?

Arley congeló las funciones nuevas el 21-dic, así que esto son faltas ya conocidas que siguen abiertas, comprobadas hoy en el código, y no funciones nuevas:

- **El aviso de «guardado» solo cubre dos sitios.** `LA_estadoGuardado` lo usa únicamente `panel-espacio.js` (nota de la ficha y asignación). Tareas, correcciones y progreso guardan sin decir si se guardó.
- **El progreso de la práctica no se separa por estudiante.** `practica.js` sigue con una sola clave `la-practica` (pendiente P0-04). En un aparato compartido, dos estudiantes pueden pisarse.
- **Catálogo de inglés y de portugués vacío**: el catálogo no tiene ningún tablero con otro idioma. La portada ya lo aclara.
- **Prueba en equipos reales**, sobre todo iPad con Safari (pendiente de `equipos-reales.md`).
- **Plan de Firebase**: la quinta auditoría anotó que el plan gratuito admite 100 conexiones a la vez y que Arley debía confirmar el plan. No lo volví a medir.

## 7. ¿Qué se hizo y qué se propone?

**Hecho en la rama `claude/auditoria-23dic`** (sin tocar nada que el usuario vea):

- Las tres pruebas vuelven a pasar.
- Tres claves de traducción repetidas, fuera.
- Cuatro importaciones Python sin usar, fuera.
- Este informe.

**Propuesto, en orden, para que Arley decida.** Ninguna cambia lo que ve el estudiante salvo la 3:

1. **Publicar la rama**, en un momento sin clase. Sin esto, nadie puede publicar.
2. **Poner un vigilante de estilo**: `.editorconfig` y ESLint en «Verificar», solo con las reglas que hoy ya se cumplen, para que la limpieza no dependa de la memoria.
3. **Pasar el recuadro «Estudiante de la clase» y el cargador a «Hoja de libro»**, con captura de antes y después, y retirar `tokens.css` de los cargadores.
4. **Quitar lo muerto**: las 21 variables y funciones sin uso, el `if (false)`, y la excepción vencida de las reglas.
5. **Sacar el CSS y el JavaScript de `tableros.html` y `entrar.html`** a sus archivos.
6. **Fundir `libro-sitio.css` dentro de `site.css`** y eliminar los `!important` que solo existen para pisar.
7. **Comprobar qué parte de `tablero-ajustes.js` sigue viva** y retirar el resto. Es el de más riesgo: toca todos los tableros y pide la matriz completa de navegadores.

Los pasos 4 a 7 tocan archivos que se cargan en clase. Conviene hacerlos de uno en uno, cada uno con sus pruebas, y nunca durante una clase.

## 8. Seguimiento del mismo día

**Publicado en `main`** (commits `2150a3a` y `6602bb4`): el arreglo de las tres pruebas, las claves repetidas y este informe.

Al publicar apareció un segundo bloqueo, distinto del primero. La prueba de navegador `movil` falló dos veces seguidas con «aviso tapado», cada vez en una práctica distinta. Causa: `practica.js` sube el aviso en el cuadro siguiente (`requestAnimationFrame`) y la prueba lo medía a los 40 ms fijos; en las máquinas de GitHub, más lentas, medía antes de tiempo. Ahora vuelve a medir hasta 1,5 s. En local pasaba siempre, antes y después. Tercera prueba al azar, hallada al subir la rama de limpieza: `tier4-scenarios` fallaba cuando el reloj cambiaba de milisegundo entre el valor del servidor y el `now` de las reglas (`newData.val() === now`); el ayudante `dom-env.mjs` ahora usa un solo instante para los dos. De las 15 corridas anteriores de «Publicar», 5 habían fallado: conviene revisar con el mismo criterio las demás esperas fijas (`continuar_nivel` resultó ser otro caso: daba un segundo clic a ciegas que solo servía si había pantalla de repaso; al volver a una práctica empezada fallaba 5 de cada 12 veces, también en local. Corregido: 0 de 14).

**Paso 1 de la limpieza (aprobado por Arley), en la rama `claude/limpieza-23dic`:**

- Fuera 19 funciones y variables sin uso, 123 líneas: 13 en `panel-espacio.js` (las 8 del análisis y 5 que solo usaban ellas: `metaAlumno`, `graficoNiveles`, `graficoTipos`, `quitarMedia`, `tipoNombre`), 2 en `practica.js`, 1 en `perfil.js`, 2 en `panel.js`, y una pista sin uso en la práctica `b2-aunque-este-cerrada`.
- `.editorconfig` en la raíz.
- `herramientas/eslint.config.mjs` y un paso «Vigilante de estilo (ESLint)» en «Verificar» y en «Publicar», con 15 reglas que el código ya cumple.
- Comprobado: `verificar.py`, 231 pruebas y las 41 pruebas de navegador en local, todas en verde.

**No se tocó el motor de los tableros** (`tablero-ajustes.js`, `vivo.js`, `lino-libro.js`): conserva 8 variables sin uso y el `if (false)`. Cambiar el motor obliga a la matriz completa de navegadores (estándar v14, §10.8), que desde la nube no se puede correr. El vigilante los exceptúa con nombre y motivo.

Quedaron sin retirar, porque no son código que se ejecute: las reglas CSS de `.fi__graficos` y `.meta-al` en `espacio.css` y las claves de traducción que solo usaban las funciones borradas.

**Paso 2 (Arley, 23-dic: «déjalo con el después»), en la rama `claude/recuadro-estudiante`:** el recuadro «Estudiante de la clase» de `abrir.js` pasa a «Hoja de libro»: hoja blanca con la línea amarilla arriba, tinta azul noche, Arial, botón principal azul. Solo cambian colores, letra y radios; el tamaño varía 3 px por la línea amarilla. Ya no usa ninguna variable de `tokens.css`. Comprobado con captura del antes y el después y con las pruebas que abren el recuadro (`avance`, `prueba`, `plantilla`, `acceso`, `clase_completa`, `sala_ensayo`). Pendiente del mismo punto: el cargador (`herramientas/cargador.html`) y los 62 cargadores siguen enlazando `tokens.css`.

**Pantalla «Abriendo el tablero…» (aprobado por Arley, 19:02Z).** `herramientas/cargador.html` y los 62 cargadores ya no enlazan `assets/tokens.css`: letra Arial 16, enlace y foco en azul `#1769AA`, texto secundario `#526174`. La pantalla gemela «Preparando tu clase…» de `abrir.js` lleva la misma letra, para que el paso de una a otra no se note. `tokens.css` sigue en el repositorio porque lo usa la plantilla vieja documentada (`herramientas/plantilla-tablero.html`). Comprobado: verificar, 232 pruebas, vigilante de estilo y las pruebas de navegador plantilla, acceso, sala_ensayo, clase_completa, avance y prueba.

## 9. Lo que faltaba corregir (pedido de Arley, 23-dic 20:20Z)

**9.1 Progreso de la práctica en un aparato compartido.** Con cuenta ya estaba resuelto (al salir o cambiar de cuenta se borra lo personal). Sin cuenta no hay identidad fiable: un código de tarea puede servir a varios estudiantes y un mismo estudiante recibe un código nuevo por cada tarea. Por eso no se esconde nada a nadie; lo que cambia es que nada se borra. `practica.js` anota qué tarea dejó el avance de cada práctica (`EST.duenos`). Si otro enlace de tarea abre la misma práctica en el mismo aparato, sigue viendo «Continuar» y «Empezar de nuevo», pero «Empezar de nuevo» guarda lo anterior aparte (`EST.aparte`, dos meses) en vez de borrarlo, y ese avance vuelve cuando se abre otra vez su enlace. Lo guardado antes de este cambio queda como estaba. Prueba: `tests/e2e/aparato_compartido_navegador.py`. No cubre: dos personas en práctica libre sin enlace ni cuenta, y el nombre que se propone al entregar, que sigue siendo el último escrito en el aparato.

**9.2 El corredor de pruebas de navegador** (`tests/navegador.py`) escribe cada resultado al momento y da por fallida la prueba que no termina en 15 minutos.

**9.3 Aviso de «guardado».** En el panel del profe, «Enviar la corrección» y «Crear tarea» muestran junto al botón los estados comunes (`estado-guardado.js`): Guardando…, Guardado, No se pudo guardar. La corrección dice además «Pendiente de conexión» y ofrece «Reintentar»; crear una tarea no queda en cola (tiene su propio límite de 12 s), por eso el ayudante acepta `sinCola`. Prueba: `espacio_navegador.py` (corrección sin red y con red). Ya lo tenían: la nota de la ficha, la asignación y la entrega de la práctica. Sin tocar: el avance del tablero durante la clase (`avance.js`) guarda en silencio; avisarlo sería un elemento nuevo dentro de los tableros y queda a decisión de Arley.

**9.4 Errores silenciados.** Revisados los 121 `catch` vacíos. Fuera del motor (61, en 11 archivos) cada uno queda clasificado: 55 callan a propósito y ahora dicen por qué en un comentario (37 por almacenamiento del navegador no disponible, 16 por una función que el navegador no admite, 1 dato ilegible, 1 limpieza ya hecha) y 6 podían esconder un fallo y ahora avisan por consola con `console.warn`, sin cambiar lo que hace la página: la lista de estudiantes del recuadro de `abrir.js`, cuatro lecturas de la sala en `libro.js` y un patrón de respuesta mal escrito en `libro.js`. El vigilante de estilo lleva la regla `no-empty`: un `catch` vacío nuevo sin explicación no pasa. Sin tocar, por ser motor: `tablero-ajustes.js` y su copia de prueba (22 cada uno; 14 envuelven funciones de maquetación), `vivo.js` (12) y `lino-libro.js` (4). Comprobado con las 43 pruebas de navegador, las 232 de unidad y el vigilante.

**9.5 Archivos grandes.** El catálogo (`tableros.html`, de 1.068 a 175 líneas) lleva su código en `assets/tableros.js` y sus estilos en `assets/tableros.css` y `assets/tableros-final.css`; son dos archivos de estilo porque dentro de la página iban en dos sitios, uno antes y otro después de `libro-sitio.css`, y ese orden decide qué regla gana. La página de entrada lleva su código en `assets/entrar.js`. Comprobado con capturas de página entera antes y después (1366, 820 y 390 px): idénticas al píxel. Al salir de la página, el vigilante de estilo empezó a leer ese código: se quitaron tres constantes sin uso (`FLAGS`, `ICO_TAREA`, `PRACTICA`) y se rotularon seis `catch`. Hallazgo sin tocar: en el catálogo, la ventana para crear una tarea desde la tarjeta (`abrirTarea` y su diálogo) ya no la abre nadie. Sin tocar a propósito: los estilos dentro de `index.html` (221 líneas), porque van en la página para que la portada pinte rápido.

**9.6 Unificar los estilos: medido, sin hacer todavía.** `libro-sitio.css` se carga después de las hojas de cada página (`practica.css`, `perfil.css`, `espacio.css`, `tareas.css`, `tableros.css`) y muchas de sus reglas ganan solo por ese orden. Fundirlo en `site.css` sin más las pondría antes y cambiaría lo que se ve. Medición (en cada pantalla que recorren las 43 pruebas de navegador se comparan los estilos calculados de todos los elementos con el orden actual y con el fundido): choques en el fondo de la práctica (pasaría a `#2b2b2b`), la barra del estudiante a 360 px, los botones de idioma y sus letras en el catálogo, y en el panel las pestañas, su barra, los títulos `esp__h`, el formulario de tarea nueva, las etiquetas y `--r-card`. En las seis páginas donde ambos archivos van seguidos (portada, entrada, 404, administración, privacidad, suscripción) no hay choque. Camino seguro: pasar a la hoja de cada página el valor que hoy gana, medir hasta cero y solo entonces fundir, página por página. La herramienta de medición y el registro están en los archivos del proyecto (`auditoria/medir-estilos/`). Límite: no ve `:hover`, `:focus` ni las pantallas que las pruebas no recorren.

**9.7 Recuadro «Estudiante de la clase»: retirado.** Su botón se quitó el 20-dic y desde entonces nadie podía abrirlo. Salió de `assets/abrir.js` (unas 200 líneas). Se conserva lo que usa «Continuar» desde Mi espacio (`?con=`): la clase queda en el historial del estudiante, la barra dice «Con …» y el tablero recibe el aviso `la:estudiantes`. Probado en Chrome; sin probar en Safari ni en dispositivos reales.

**9.8 Unificar los estilos: se deja como está (23-dic, 22:17Z).** Se probó en el catálogo: corregidos los tres choques conocidos, la medición mostró más de 80 diferencias más por pantalla (filtros, niveles, casillas). El choque no es de unas pocas reglas sino de casi toda la hoja de cada página, y el sitio se vería igual antes y después: el riesgo no compra nada visible. Decisión del coordinador, que Arley puede cambiar cuando quiera. El orden que hay que respetar en cada página es: `site.css`, la hoja de la página, `libro-sitio.css`, `tipografia.css` y, si existe, la hoja final de la página. `libro-sitio.css` va después de la hoja de la página porque muchas de sus reglas ganan solo por ir después; cambiar ese orden cambia el aspecto. La herramienta de medición (`medir-estilos`) corta en 80 diferencias por pantalla: una lista corta de choques no prueba que sean pocos.
