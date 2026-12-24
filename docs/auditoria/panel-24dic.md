# Auditoría del panel y las fichas (24-dic-2026)

Pedido de Arley: auditar otro apartado de la página para mejorarla. Apartado elegido: `panel.html` (Inicio, lista de
estudiantes, ficha con Resumen, Historial, Progreso y Notas, preparar y asignar clase). La corrección de tareas quedó
fuera: se revisó ese mismo día en otros hilos.

## Cómo se revisó

En el emulador de las pruebas (`tests/e2e/helpers`), con los cuatro estudiantes ficticios de `sugerencia_navegador.py`
más «Prueba», agregado por la interfaz. Recorrido a 1366×650 y a 390×844 (celular, táctil), en español e inglés. En cada
pantalla: errores de JavaScript, desborde horizontal, botones fuera de la pantalla, controles sin nombre accesible,
tamaño de las zonas táctiles, títulos y texto. No se usó ninguna cuenta ni estudiante real, ni Safari.

## Lo que está bien

- Ningún error de JavaScript ni desborde horizontal en ninguna pantalla, en PC ni en celular.
- Inicio, lista y ficha se leen completos en inglés; fechas y plurales cambian con la lengua.
- Preparar clase, Asignar tablero, Cambiar tablero y Comenzar la clase funcionan; la sugerencia dice su motivo.
- Todos los controles tienen nombre accesible.

## Corregido en la rama `claude/auditoria-panel`

1. **Errores recurrentes en celular (Progreso).** Lo que el estudiante escribió y la corrección se partían letra por
   letra, en columnas de unos 40 px. Dos reglas tardías de `espacio.css` pisaban la de pantallas angostas. Ahora, por
   debajo de 720 px, cada texto ocupa media fila y las acciones van debajo.
2. **Ventana abierta al ir atrás.** Con «Preparar clase» abierta, el botón Atrás del celular cambiaba de sección y la
   ventana quedaba encima de otra pantalla. Ahora toda ventana se cierra al cambiar de sección, sin guardar nada.
3. **Fila de la lista con clase preparada.** Decía «Aún sin tableros» y «—» junto al botón «Comenzar». Ahora muestra
   el tablero asignado y «Tablero asignado».
4. **Portugués.** 18 textos de preparar y asignar clase decían «tablero»; el resto del sitio dice «quadro». Unificados.
5. **Cabecera de «Preparar clase».** Decía «Español» aunque la ficha tuviera el idioma «Sin indicar». Ahora solo
   muestra el idioma que el profe indicó.
6. **Lector de pantalla.** «1 veces» pasa a «1 vez» (y «once», «1 vez» en inglés y portugués).

## Observado y sin tocar (propuestas)

- **Idioma y nivel «Sin indicar» tras asignar.** Al asignar un tablero A1 de español a un estudiante sin idioma ni
  nivel, la ficha sigue en «Sin indicar» y la lista en «Sin nivel»: el filtro por nivel no lo encuentra. Propuesta: que
  la primera asignación tome idioma y nivel del tablero, editables después.
- **Filtros de la lista en celular.** «Todos los idiomas» y «Todos los niveles» se cortan a 390 px.
- **Nombre del estudiante en la lista, en celular.** Su zona táctil mide 36 px de alto; lo cómodo son 44.
- **Dos títulos vacíos** (`h3`) en Progreso, dentro de «Estadísticas detalladas».
