# Cómo crear un tablero nuevo

> Nota (22 dic. 2026): esta guía corta y `herramientas/plantilla-tablero.html` describen la plantilla anterior (`assets/tokens.css` y `assets/componentes.css`: verde bosque, Newsreader, Caveat). Los tableros publicados usan el estilo libro de `assets/libro.css` con el marco «Hoja de libro». El estilo vigente está en [`estilo.html`](../estilo.html) y las reglas, en [`estandar-tableros.md`](estandar-tableros.md).

Todos los tableros salen de la misma plantilla, así que se ven igual y cambian juntos: si cambia un color en `assets/tokens.css`, cambia en todos.

## 1. Copia la plantilla fuera del repositorio

```bash
mkdir -p originales
cp herramientas/plantilla-tablero.html originales/a1-tema.html
```

`originales/` está en `.gitignore`: **un original nunca se sube**. El nombre va en minúsculas, con nivel y tema: `a1-tema`, `b2-otro-tema`, `en-a2-tema`, `pt-b1-tema`.

## 2. Cambia solo dos cosas

**La ficha**, al principio del último `<script>`:

```js
const CLASE = { titulo: 'Primer día', idioma: 'Español', nivel: 'A1', tema: 'Saludos y presentaciones · Expresión oral' };
```

También el `<title>` con el mismo título.

**Las secciones**, dentro de `<div id="contenido">`. Una `<section>` por pantalla, en orden:

```html
<section data-tipo="act" data-titulo="Preséntate">
  <p class="consigna">Completa en voz alta con tus datos.</p>
  <ul class="fichas"><li><span class="es">Me llamo…</span></li></ul>
</section>
```

| `data-tipo` | Nombre en pantalla | Color |
| --- | --- | --- |
| `intro` | Introducción | naranja |
| `obj` | Objetivos | lima |
| `act` | Actividad | cielo |
| `res` | Resumen | hoja |
| `tarea` | Tarea | bosque |

Los tableros no llevan minutos ni cronómetro (Arley, 12 dic. 2026: cada tablero desarrolla una habilidad, no es una clase de 50 minutos). La habilidad va en `assets/catalogo.js` (`habilidad`). Un `data-min` que quede en un original viejo se ignora.

## 3. Piezas que puedes usar dentro de una sección

| Pieza | Para qué |
| --- | --- |
| `<p class="consigna">` | La instrucción, un poco más grande |
| `<span class="es">` | La palabra o frase en el idioma que se aprende (en negrita) |
| `<ul class="fichas">` | Palabras o frases en fichas |
| `<p class="mano">` | Una frase corta a mano (Caveat) |
| `<p class="ayuda">` | Nota de apoyo, en gris |
| `<button class="btn btn--ghost btn--sm" data-ventana="x">` | Abre la ventana con el contenido de `<template id="v-x">`; el título de la ventana va en `<h3 id="popT">` |
| Botones, etiquetas, avisos y figuras | Los de `assets/componentes.css` (`btn`, `etiqueta`, `aviso`, `figura`); `estilo.html` ya no los muestra |

Reglas:

- No pongas colores ni fuentes fijos: usa las variables de `assets/tokens.css` (`var(--bosque)`, `var(--naranja)`…).
- Cada texto debe aportar. Nada de relleno.
- No cambies los `id` de la estructura (`app`, `top`, `bMenu`, `lado`, `escena`, `lamina`, `velo`, `popup`, `popC`): los usan `vivo.js` y `assets/tablero-ajustes.js`.
- Las animaciones nuevas van con `@media (prefers-reduced-motion: reduce)`, como en la plantilla.
- Deja `<body data-ajuste="pantalla">`: en computador agranda el tablero en pantallas grandes. Si el tablero tiene una actividad de arrastrar con coordenadas propias, quítalo y pruébalo.

## 4. Míralo antes de publicar

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000/originales/a1-tema.html` en el computador y con el tamaño de un celular. Las flechas ← → cambian de sección y la tecla S oculta el menú. Arriba dirá «Solo esta sesión»: es normal, la sala en vivo solo existe cuando el tablero está publicado.

## 4b. Todo el tablero en español, inglés (y portugués)

Desde el 12 dic. 2026 todos los tableros traen **ES / EN / PT** (`herramientas/lenguas/lenguas.js` arma siempre las tres; antes PT solo venía en los de consignas en portugués). Desde el 9 dic. 2026 el selector cambia **todo** el tablero, no solo las consignas: menú lateral, etiquetas (ACTIVIDAD / ACTIVITY), botones (Hecha / Done, Comprobar / Check), avisos de acierto y error, pistas y la misión. Lo que el estudiante aprende (diálogos, frases modelo, lecturas en la lengua meta) no cambia. En español, las traducciones paralelas de un diálogo o una frase quedan vacías en vez de repetir la misma frase. Los mandos del profe siguen en español.

Cómo funciona: el tablero lleva dentro de su cifrado una copia de su script principal ya traducida a cada lengua (`<script type="text/plain" id="laMotor-es">`…) y `window.LA_LENGUAS`. Al cambiar de lengua se guarda la elección y la página se recarga; el avance sigue en la sala o en la cuenta, y en la sala en vivo el estudiante recarga con la lengua del profe.

```bash
# 1) qué falta traducir (una línea por texto; ¤ = hueco de ${...})
node herramientas/lenguas/faltan.js originales/a1-tema.html diccionario.json es > faltan-es.txt
# 2) añade las traducciones a diccionario.json: { "texto original": { "es": "…", "en": "…" } }
# 3) arma el tablero con todas sus lenguas (base = lengua de las consignas originales)
node herramientas/lenguas/lenguas.js originales/a1-tema.html diccionario.json en originales/a1-tema.html
node herramientas/lenguas/residuo.js originales/a1-tema.html es   # textos que siguen en otra lengua
```

Necesita `npm i acorn acorn-walk`. El diccionario común (botones, etiquetas y los textos de los tableros ya hechos) no va al repositorio porque lleva el texto de los tableros: está en los archivos del proyecto, `plantilla-v10/lenguas/diccionario.json`. Una traducción tiene que conservar los mismos huecos ¤ que el original.

### Antes: solo consignas

Los tableros sin `LA_LENGUAS` siguen cambiando solo las consignas con `window.LA_CONSIGNAS`. Todo tablero trae sus consignas en las dos lenguas: el profe las cambia con el selector **ES / EN** de la barra de arriba (lo pinta `assets/tablero-ajustes.js`; en la sala en vivo el estudiante ve la que elige el profe). Las consignas son los `<p class="consigna">` (y, en la plantilla v10, `instr`, `para` y `pasos`).

```bash
python3 herramientas/poner-consignas.py lista originales/a1-tema.html > originales/consignas-a1-tema.json
# rellena la otra lengua de cada consigna ("es" o "en"; las dos si el original está en portugués)
python3 herramientas/poner-consignas.py poner originales/a1-tema.html originales/consignas-a1-tema.json --base es
```

Español latinoamericano con *tú*; los nombres de botones se dejan como se ven en pantalla.

## 5. Publícalo

```bash
python3 herramientas/tablero.py agregar originales/a1-tema.html --nivel A1 --idioma es \
    --titulo "Primer día" --tema "Saludos y presentaciones" --gramatica "ser, llamarse" --consignas es \
    --foto "https://images.unsplash.com/photo-…" --foto-alt "Dos personas se saludan" \
    --nota "Para la primera clase" --nota-en "For the first class" --nota-pt "Para a primeira aula"
python3 herramientas/verificar.py
git add -A && git commit -m "Tablero nuevo: Primer día" && git push
```

`agregar` cifra el tablero, escribe su cargador y su línea en el catálogo. Al hacer push, el workflow **Tableros** guarda la clave en Firebase; tarda uno o dos minutos. Las demás opciones están en el `README.md`.

## Si cambia la pantalla de carga

Si cambias `herramientas/cargador.html`, rehaz los cargadores de todos los tableros:

```bash
python3 herramientas/tablero.py cargadores
```

`verificar.py` avisa si alguno quedó desactualizado.

## Si cambia `assets/tokens.css` o `assets/tablero-ajustes.js`

Sube su `?v=` en `assets/abrir.js` (y el de `abrir.js` en `herramientas/cargador.html`, luego `tablero.py cargadores`) para que los navegadores no usen la copia vieja.
