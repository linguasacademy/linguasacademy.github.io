---
name: crear-tablero
description: Úsala cuando el profe pida en el chat un tablero nuevo, varias propuestas o ideas de tableros para un nivel (por ejemplo «hazme cinco tableros de A2», «dame alternativas para ser y estar», «crea un tablero sobre…»). Propone más ideas de las pedidas, espera la elección, crea un tablero con su práctica, lo prueba y lo entrega sin publicar.
---

# Crear tableros desde el chat

El estándar es `docs/estandar-tableros.md`: léelo completo antes de construir. Aquí solo está el orden del trabajo.

## 1. Mira lo que ya existe
En `assets/catalogo.js`, para el nivel pedido y el anterior: temas, gramática, destreza y estructura (al comienzo de `paraProfe`; los tableros antiguos no la declaran). En `practica/datos/`, la combinación de ejercicios de las últimas prácticas del nivel. Ningún tema ni foto se repite.

## 2. Propón más de lo que pidieron
Si piden 5, propón 8; si piden 1, propón 3. Una tabla con: título, situación real, lengua nueva, qué retoma de tableros anteriores, estructura (una de las ocho del §4) y por qué le conviene. Varía temas, destrezas y estructuras. Mezcla formas cuando la situación lo pida de verdad (ser y estar, pasados, presente y estar + gerundio). Marca cuál harías primero y por qué. No inventes códigos del mapa de habilidades: si no lo tienes, dilo.

## 3. El profe escoge
No construyas nada antes. Si ya nombró un tema concreto, muestra la ficha previa (§2 del estándar) y pide el visto bueno.

## 4. Crea uno solo, con su práctica
- El original va en `originales/<nombre>.html`: esa carpeta no entra en git. **Nunca pongas un original sin cifrar en el repositorio.**
- Usa `assets/libro.css` y `assets/libro.js` sin cambiarlos. El diseño no se toca.
- Todo dato de la lectura tiene una fuente que abriste. Si solo viste un extracto, dilo al entregar.
- La práctica se prepara también en `originales/`; pasa a `practica/datos/` al publicar, porque sin su línea en el catálogo `verificar.py` falla.

## 5. Pruébalo de verdad
- Computador 1280×585, 1366×650 y 1920×880; tablet 1024×768; celular 390×844; ES, EN y PT.
- Cada ejercicio bien y mal, reiniciar, cambiar de lengua a mitad, teclado, una partida del juego.
- Sala en vivo con dos navegadores y el emulador (`tests/e2e/sala_ensayo_navegador.py` sirve de base). Nunca con datos reales.
- La práctica entera hasta «Enviar», acertando y fallando.
- `python3 herramientas/patrones.py originales/<nombre>.html`.

## 6. Entrega para revisar
Envía una vista previa que se abra sin conexión y una imagen con todas las páginas. Di la puntuación de la rúbrica (§11), con lo que falta en cada dimensión, y lo que no pudiste comprobar.

## 7. Publica solo con un sí explícito
`herramientas/tablero.py agregar`, completar la ficha del catálogo, mover la práctica, `herramientas/indice_practica.py` y `herramientas/verificar.py`. Publicar es subir a `main`: pídelo con esas palabras. Después, el siguiente tablero de la lista.
