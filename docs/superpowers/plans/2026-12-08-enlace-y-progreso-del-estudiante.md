# Enlace personal y panel «Mi progreso» del estudiante · plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cada estudiante (con o sin cuenta) tiene un enlace personal; al abrirlo entra con Google, su cuenta queda unida a su ficha y ve un panel con su progreso, vocabulario, errores para mejorar, tareas y tableros trabajados.

**Architecture:** La ficha del profe (`alumnos/<profe>/<id>`, con `id` = `m…` o uid) sigue siendo la identidad del estudiante. Al entrar con el enlace, la cuenta de Google se une a la ficha (`cuenta`, `cuentaEn/<uid>/<profe>`, `cuentaDe/<id>`). Las reglas dejan a esa cuenta leer lo de la ficha, sin copiar datos. El panel se calcula en el navegador con clases, tareas dirigidas, entregas, `CATALOGO` y `practica/datos/*.js`.

**Tech Stack:** HTML, CSS y JS sin compilar; Firebase Realtime Database (SDK compat 10.12.2) con `database.rules.json`; pruebas `node --test` (reglas con `tests/e2e/helpers/rtdb-rules.mjs`) y Playwright en Python (`tests/e2e/*_navegador.py`, servidor `tests/e2e/helpers/rtdb-servidor.mjs`).

**Spec:** `docs/superpowers/specs/2026-12-08-enlace-y-progreso-del-estudiante-design.md`

## Global Constraints

- Todo en español en el código y en los textos; la interfaz del estudiante en ES/EN/PT (`perfil.js` tiene su propio diccionario `t()`; Mi espacio usa `assets/i18n.js`, claves `esp.*`).
- Reglas: se publican solas al unir a `main` (`.github/workflows/reglas.yml`). Todo cambio de reglas lleva su prueba en `tests/e2e/espacio-reglas.test.mjs`.
- Código del enlace: 16 caracteres `[0-9a-z]` con `crypto.getRandomValues` (como `azar` de `espacio.js`).
- Nada de inventar datos en el panel: solo clases, tareas dirigidas, entregas, `CATALOGO` y `practica/datos`.
- Estilo del sitio (`tokens.css`, `componentes.css`, `site.css`, `practica.css`), «reducir movimiento», celular primero, sin desborde a 320, 390 y 1366.
- Cada archivo `.js` o `.css` que cambie sube su `?v=` en los HTML que lo cargan. `python3 herramientas/verificar.py` pasa antes de cada commit.
- Rama `claude/trabajo-diario`; nunca commit en `main`.

## Review Focus

- **Enlace abierto por una segunda cuenta de Google:** ve «Este enlace ya se usó; pide uno nuevo a tu profe» y no lee nada de la ficha (prueba en Task 1 y Task 3).
- **Enlace cambiado por el profe:** el viejo deja de funcionar y la cuenta unida pierde acceso al instante (Task 1 y Task 2).
- **Estudiante con cuenta que ya estaba en la lista (ficha = su uid) abre su enlace:** entra a su panel sin duplicar nada (Task 3).
- **Estudiante sin nada todavía** (sin clases, sin tareas, sin entregas): el panel no queda vacío ni roto; cada sección dice qué viene (Task 5).
- **Tablero sin práctica, o que ya no está en el catálogo:** el panel lo muestra con su nombre de archivo y sin «Repasar», sin errores (Task 5 y Task 6).

---

### Task 1: Reglas de enlaces y de la cuenta unida

**Files:**
- Modify: `database.rules.json`
- Test: `tests/e2e/espacio-reglas.test.mjs` (añadir al final)

**Interfaces:**
- Produce (rutas):
  - `enlaces/<cod16>`: `{profe, alumno, nombre, nombreProfe, creado}`.
  - `alumnos/<p>/<e>/{enlace, cuenta, cuentaNombre}`.
  - `estudiantes/<uid>/enlace`.
  - `cuentaEn/<uid>/<p>` = `<e>`; `cuentaDe/<e>` = `<uid>`.
- Orden de escritura del estudiante al unirse:
  1. `estudiantes/<uid>`, con `enlace`.
  2. `alumnos/<p>/<e>/cuenta` y `cuentaNombre`.
  3. `cuentaEn/<uid>/<p>`.
  4. `cuentaDe/<e>`.
  5. `estudiantes/<uid>/profes/<p>`.

- [ ] **Step 1: Escribir las pruebas que fallan**

Pruebas nuevas, con `MANUAL = 'm0a1b2c3d4'` y `ENL = 'e'.repeat(16)`:
- `Enlace · PROFE crea enlaces/ENL para una ficha suya; OTRO_PROFE y EST no; código de 16 [0-9a-z]; PROFE lo borra`
- `Enlace · cualquiera con sesión lee enlaces/ENL; nadie lista enlaces/`
- `Unir · EST con estudiantes/est1/enlace = ENL escribe alumnos/profe1/MANUAL/cuenta = est1, luego cuentaEn/est1/profe1 = MANUAL y cuentaDe/MANUAL = est1`

`Unir · no se une` cuando:
- `cuenta` ya existe (otra cuenta);
- `estudiantes/est1/enlace` no coincide con el `enlace` de la ficha;
- es anónimo;
- ya tiene `cuentaEn/est1/profe1` (otra ficha del mismo profe);
- `cuenta` lleva el uid de otro.

`Leer como la ficha` (EST unido a MANUAL lee):
- `alumnos/profe1/MANUAL`;
- `clasesDe/MANUAL/profe1`;
- `clases/profe1/<id>` donde está MANUAL;
- `tareasDe/MANUAL`;
- `tareas/<c>` con `para: MANUAL`.

EST2 (no unido) no lee nada de eso.

`Cambiar enlace · PROFE borra` `alumnos/profe1/MANUAL/cuenta`, `cuentaEn/est1/profe1` y `cuentaDe/MANUAL`; después EST ya no lee `clasesDe/MANUAL/profe1`.

`estudiantes/est1/profes/profe1` vale con `cuentaEn/est1/profe1` aunque no exista `alumnos/profe1/est1`.

- [ ] **Step 2: Correr para ver que fallan**

Run: `node --test tests/e2e/espacio-reglas.test.mjs`
Esperado: los tests nuevos FALLAN (rutas sin reglas); los 21 anteriores PASAN.

- [ ] **Step 3: Escribir las reglas en `database.rules.json`**

- `enlaces/$c`:
  - lectura: `auth != null`. Escritura: crear cuando `newData.child('profe').val() === auth.uid`, el profe está aprobado y `root.child('alumnos').child(auth.uid).child(newData.child('alumno').val()).exists()`; borrar cuando `data.child('profe').val() === auth.uid`.
  - validate: `$c.matches(/^[0-9a-z]{16}$/)`, `nombre` and `nombreProfe` ≤ 80, `creado === now`, `$other` false.
- `alumnos/$p/$e`:
  - lectura: añadir `|| data.child('cuenta').val() === auth.uid`.
  - hijos nuevos: `enlace` (valida 16 [0-9a-z]); `cuentaNombre` (texto ≤ 80).
  - `cuenta`: el estudiante solo la escribe si se cumple todo esto:
    - `!data.exists() && newData.val() === auth.uid`;
    - no es anónimo;
    - `root.child('estudiantes').child(auth.uid).child('enlace').val() === data.parent().child('enlace').val()`;
    - `enlaces/<ese código>/alumno === $e` y `profe === $p`;
    - `!root.child('cuentaEn').child(auth.uid).child($p).exists()`.
  - El profe conserva su cláusula actual (`auth.uid === $p && data.exists()`), que ya le deja borrar `cuenta`.
- `cuentaEn/$u/$p`:
  - lectura: `auth.uid === $u`.
  - escritura del estudiante: `auth.uid === $u` y `root.child('alumnos').child($p).child(newData.val()).child('cuenta').val() === auth.uid`.
  - borrado: por `auth.uid === $u` o por `auth.uid === $p`.
- `cuentaDe/$e`:
  - lectura: `auth != null && data.val() === auth.uid`.
  - escritura: `newData.val() === auth.uid` y existe un profe `$p` en `cuentaEn/<uid>` cuyo `alumnos/$p/$e/cuenta === auth.uid`. Se comprueba a través de `estudiantes/<uid>/enlace` → `enlaces/<código>/profe`.
  - borrado: por el estudiante, o por un profe con `root.child('alumnos').child(auth.uid).child($e).exists()`.
- Lecturas de la cuenta unida:
  - `clasesDe/$e`: `|| root.child('cuentaDe').child($e).val() === auth.uid`.
  - `tareasDe/$e`: igual.
  - `clases/$p/$id`: `|| (root.child('cuentaEn').child(auth.uid).child($p).exists() && data.child('estudiantes').child(root.child('cuentaEn').child(auth.uid).child($p).val()).exists())`.
  - `tareas/$c`: `|| (data.child('para').exists() && root.child('cuentaDe').child(data.child('para').val()).val() === auth.uid)`.
- `estudiantes/$e`:
  - hijo nuevo `enlace` (16 [0-9a-z]);
  - `profes/$p` también valida con `root.child('cuentaEn').child($e).child($p).exists()`.

- [ ] **Step 4: Correr las pruebas**

Run: `node --test tests/e2e/espacio-reglas.test.mjs && python3 herramientas/verificar.py`
Esperado: todo PASA; «Verificación completada sin errores».

- [ ] **Step 5: Commit** — `Reglas: enlace personal del estudiante y lectura con la cuenta unida`

### Hecho antes de empezar (8 dic. 2026, pedido de Arley)

- **El enlace del tablero es la tarea del estudiante.** Al escribir un estudiante en la ventana «Estudiante» del tablero, `abrir.js` emite `la:estudiantes` con `[{id, nombre}]`. Entonces `tablero-ajustes.js`:
  - crea o reutiliza una tarea dirigida por estudiante (`para: <id>`, etiqueta «Desde el tablero · <nombre>», `tareasDe/<id>/<c>`);
  - con un solo estudiante, pone su código en el enlace de práctica del tablero y en la sala; con varios, deja la tarea general.
- **`entregasDe` en `espacio.js`** ya cuenta como del estudiante la entrega más reciente de una tarea con `para === id`, sea cual sea el uid. Queda hecha esa parte de la Task 2.
- Prueba: `tests/e2e/estudiante_tablero_navegador.py`.

### Task 2: Profe · enlace en la ficha, cambiar enlace y tareas dirigidas que cuentan

**Files:**
- Modify: `assets/espacio.js`, `assets/panel-espacio.js`, `assets/i18n.js` (`esp.fi.*` en es/en/pt), `panel.html` (`?v=`)
- Test: `tests/e2e/enlace_navegador.py` (crear; servidor y contexto de `tareas_navegador`, semilla como `estudiante_tablero_navegador.py`)

**Interfaces:**
- Produce en `window.LA_ESPACIO`:
  - `enlaceDe(idEst) → Promise<string>`: la dirección completa `estudiantes.html?enlace=<cod>`. Crea el código si falta, escribiendo `enlaces/<cod>` y `alumnos/<p>/<id>/enlace`.
  - `cambiarEnlace(idEst) → Promise<string>`: borra el código viejo, `cuenta`, `cuentaNombre`, `cuentaEn/<cuenta>/<p>` y `cuentaDe/<id>`, y crea uno nuevo.
- `ficha(idEst)` añade `alumno.cuenta` y `alumno.cuentaNombre`. Sus `entregas` incluyen ahora:
  - de cada tarea con `para === idEst`, su entrega más reciente con cualquier uid;
  - las entregas bajo `idEst` y bajo `alumno.cuenta`.
- `avance(idEst)` usa la misma regla.

- [ ] **Step 1: Escribir la prueba de navegador que falla** `enlace_navegador.py · profe()`. Semilla: `profe1`, un estudiante sin cuenta `m0a1b2c3d4` «Julián Pérez» y una tarea `t000000001` con `para: m0a1b2c3d4` y una entrega anónima `anon9` de 6/8.
  - En `panel.html`, «Ver la ficha de Julián Pérez» muestra «Aún no se registra».
  - «Copiar su enlace» deja en el portapapeles `estudiantes.html?enlace=` + 16 caracteres, y `enlaces/<cod>` tiene `alumno: m0a1b2c3d4`.
  - «Tareas entregadas» muestra el 6/8.
  - «Cambiar enlace» da otro código y borra el viejo de `enlaces`.
  - Sin desborde a 390 ni a 1366.
- [ ] **Step 2: Correr** `python3 tests/e2e/enlace_navegador.py` → FALLA (no hay «Copiar su enlace»).
- [ ] **Step 3: Implementar** `enlaceDe`, `cambiarEnlace` y el cambio de `entregasDe`/`ficha`/`avance` en `espacio.js`; el bloque «Su enlace» de la ficha en `panel-espacio.js`.
  - El bloque tiene un botón para copiar, «Cambiar enlace» con confirmación (se reutiliza `#dlg-confirmar`) y la línea de estado: «Aún no se registra» o «Registrado con Google: <cuentaNombre>».
  - Los textos van en `i18n.js` con claves `esp.fi.enlace*`.
- [ ] **Step 4: Correr** `python3 tests/e2e/enlace_navegador.py && python3 tests/e2e/espacio_navegador.py && python3 herramientas/verificar.py` → PASA.
- [ ] **Step 5: Commit** — `Mi espacio: enlace personal de cada estudiante y tareas dirigidas que cuentan aunque no tenga cuenta`

### Task 3: Estudiante · abrir el enlace, entrar con Google y unirse

**Files:**
- Modify: `assets/espacio.js`, `assets/perfil.js` (`?enlace=`), `estudiantes.html` (`?v=`)
- Test: `tests/e2e/enlace_navegador.py · estudiante()`

**Interfaces:**
- Produce: `LA_ESPACIO.unirseConEnlace(cod) → Promise<{profe, nombreProfe, alumno}>`. Lanza `Error('enlace-vencido')`, `Error('enlace-usado')` o `Error('otra-ficha')`. Escribe en el orden de la Task 1; el `nombre` del estudiante sale de Google, como en `unirse`.
- `perfil.js`:
  - `ENLACE = q.get('enlace')`; `LA_PERFIL.toma` toma la página cuando `ENLACE != null`.
  - Vista nueva `vistaEnlace()`: «Hola, <nombre>. <profe> te invitó a ver tu progreso», con botón de Google. Al unirse, quita `?enlace` de la dirección y llama a `perfil()`.

- [ ] **Step 1: Escribir las pruebas que fallan**
  - Sin sesión, `?enlace=<cod>` muestra «Hola, Julián Pérez» y «Ana Profe».
  - Al entrar como EST «Julián» (proveedor google): `alumnos/profe1/m0a1b2c3d4/cuenta == "est1"`, `cuentaEn/est1/profe1 == "m0a1b2c3d4"` y `cuentaDe/m0a1b2c3d4 == "est1"`, y el perfil muestra la tarea «Mucho gusto» entregada con 6/8.
  - Una segunda cuenta (EST2) con el mismo enlace ve «Este enlace ya se usó» y no se escribe nada.
  - Un enlace cambiado muestra «Este enlace ya no funciona».
  - EST que ya estaba en la lista (ficha = est1) entra con su enlace sin duplicar nada (`alumnos/profe1` conserva el mismo número de entradas).
- [ ] **Step 2: Correr** → FALLA.
- [ ] **Step 3: Implementar** `unirseConEnlace` y la vista en `perfil.js` (textos en el diccionario de `perfil.js`, es/en/pt).
- [ ] **Step 4: Correr** `python3 tests/e2e/enlace_navegador.py && python3 tests/e2e/espacio_navegador.py` → PASA.
- [ ] **Step 5: Commit** — `Estudiantes: entrar con el enlace personal y unir la cuenta de Google a su ficha`

### Task 4: Estudiante · sus datos a través de la ficha unida

**Files:**
- Modify: `assets/espacio.js` (`misProfes`, `miAgenda`, `misTareas`)
- Test: `tests/e2e/enlace_navegador.py · datos()`, `tests/e2e/espacio_navegador.py` (must stay green)

**Interfaces:**
- `misProfes` devuelve `{uid, nombre, ficha}`, donde `ficha` = `cuentaEn/<uid>/<p>`, o el propio uid si existe `alumnos/<p>/<uid>`.
- `miAgenda` lee `clasesDe/<ficha>/<p>`.
- `misTareas` lee `tareasDe/<ficha>` de cada ficha (sin duplicados). Una tarea cuenta como entregada si tiene alguna entrega (la más reciente) cuando `para === ficha`, o `entregas[uid]` en los demás casos.

- [ ] **Step 1: Escribir la prueba que falla**
  - Semilla: una clase pasada hecha con MANUAL, una clase futura y dos tareas para MANUAL (una entregada por `anon9`).
  - Ya unido, el perfil muestra la próxima clase, las dos tareas (una entregada con 6/8) y «Mucho gusto» en los tableros vistos.
- [ ] **Step 2: Correr** → FALLA.
- [ ] **Step 3: Implementar** los tres cambios.
- [ ] **Step 4: Correr** las pruebas del estudiante (`enlace`, `espacio`, `practica`, `tareas`) → PASA.
- [ ] **Step 5: Commit** — `Estudiantes: el perfil ve clases y tareas de su ficha unida`

### Task 5: Panel «Mi progreso» · cuadro, tareas, tableros trabajados y próxima clase

**Files:**
- Create: `assets/progreso.js` (datos: `window.LA_PROGRESO.calcular(perfil) → resumen`, funciones puras, sin Firebase)
- Modify: `assets/perfil.js` (`vistaPerfil` → panel), `assets/perfil.css`, `estudiantes.html` (carga `progreso.js`, `?v=`)
- Test: `tests/e2e/progreso.test.mjs` (node, funciones puras), `tests/e2e/enlace_navegador.py · panel()`

**Interfaces:**
- `calcular({agenda, tareas, catalogo, ahora})` devuelve:
  - `{cifras: {clases, temas, tareasHechas, tareasTotal, aciertos|null}, porHacer[], hechas[], vistosPorNivel: {<nivel>: {vistos[], total}}, siguiente: <archivo>|null, proxima: clase|null}`;
  - `aciertos` = % redondeado de la suma de aciertos / total de las tareas entregadas; null si no hay.
  - `siguiente` = el primer tablero sin ver del idioma y nivel más vistos, en el orden del catálogo.

- [ ] **Step 1: Escribir las pruebas que fallan** `progreso.test.mjs`, con tres casos:
  - sin datos (todo en cero y null, listas vacías);
  - 2 clases hechas + 1 tarea con 6/8 + 1 pendiente (clases 2, temas 2, tareasHechas 1 de 2, aciertos 75, siguiente = el siguiente A1 sin ver);
  - un tablero fuera del catálogo (cuenta en `clases`, queda fuera de `vistosPorNivel`, sin error).
- [ ] **Step 2: Correr** `node --test tests/e2e/progreso.test.mjs` → FALLA.
- [ ] **Step 3: Implementar** `calcular` y el panel.
  - Cuatro cifras en fila (dos columnas en celular).
  - Tareas: primero «Por hacer», con «Hacer»; después las hechas, con su puntaje y «Repasar lo que fallé» → `estudiantes.html?t=<tablero>`.
  - Próxima clase.
  - Tableros trabajados por nivel, con barra de progreso y fichas; «Repasar» solo si `conPractica`.
  - «Te espera: <título>».
  - Estados vacíos con un texto que aporte («Cuando tu profe te deje una tarea, aparece aquí»).
  - Se conservan «Tus profes» y «Salir».
- [ ] **Step 4: Correr** las pruebas de node y `enlace_navegador.py` (panel: cifras 2 · 2 · 1 de 2 · 75 %, sin desborde a 320/390/1366) → PASA.
- [ ] **Step 5: Commit** — `Mi progreso: cuadro de cifras, tareas, tableros trabajados y próxima clase`

### Task 6: Panel · lo que ya manejas, para mejorar y avance en el tiempo

**Files:**
- Modify: `assets/progreso.js`, `assets/perfil.js`, `assets/perfil.css`, `assets/espacio.js` (`misTareas` devuelve además `errores[]`, `ejercicios[]` y `fecha` de la entrega que cuenta)
- Test: `tests/e2e/progreso.test.mjs`, `tests/e2e/enlace_navegador.py · panel()`

**Interfaces:**
- `LA_PROGRESO.manejas(vistos, practica, tareas) → [{frase, tablero, dominada}]`:
  - sale de `PRACTICA[<tablero>].repaso[i][<idioma del tablero>]`;
  - `dominada` si la tarea de ese tablero llegó a ≥ 80 %;
  - como máximo 12, primero las dominadas.
- `LA_PROGRESO.mejorar(tareas) → {errores: [{escrito, correcto, tablero}], tipo: {tipo, pct}|null}`: los últimos 5 errores (los más recientes primero); `tipo` = el tipo de ejercicio con menor % si es < 80.
- `LA_PROGRESO.serie(tareas) → [{fecha, pct, tablero}]`.
- Los datos de práctica de cada tablero visto se cargan a pedido con `<script src="practica/datos/<n>.js">` (igual que en `practica.js`).

- [ ] **Step 1: Escribir las pruebas que fallan**:
  - `manejas` con 2 tableros (uno con 90 %, otro sin tarea): primero las frases del primero, marcadas como dominadas;
  - `mejorar` con 7 errores: devuelve los 5 más recientes y `tipo` `completa` con 50 %;
  - `serie` ordenada por fecha.
  - En el navegador: el panel muestra «Lo que ya manejas» con una frase de `practica/datos/a1-mucho-gusto.js`, «Para mejorar» con «escrito → correcto» y la gráfica de avance (solo con 2 entregas o más).
- [ ] **Step 2: Correr** → FALLA.
- [ ] **Step 3: Implementar**.
  - Las frases como tarjetas de cita, con `lang` de su idioma.
  - Los errores como «escrito» tachado → «correcto».
  - Gráfica de línea en SVG en línea, según la guía de datos (una sola serie, eje rotulado, texto alternativo).
  - Todo en es/en/pt.
- [ ] **Step 4: Correr** todas las pruebas (`verificar.py`, `node --test tests/e2e/*.test.mjs` comparado con los fallos previos, y todos los `*_navegador.py`) → PASA.
- [ ] **Step 5: Commit** — `Mi progreso: lo que ya manejas, para mejorar y avance en el tiempo`

### Task 7: Revisión y publicación

- [ ] **Step 1:** Correr todas las pruebas y revisar en celular (320, 390) y computador (1366, 1920): capturas de la ficha del profe, el enlace sin sesión, el panel con datos y el panel vacío.
- [ ] **Step 2:** Revisión de código con superpowers:requesting-code-review (un revisor independiente) sobre toda la rama; corregir lo Crítico y lo Importante.
- [ ] **Step 3:** Pull request «Trabajo diario de Claude» hacia `main`, avisando del cambio de reglas. Publicar solo cuando Arley lo diga.
