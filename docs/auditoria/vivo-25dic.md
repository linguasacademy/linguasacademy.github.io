# Auditoría de la clase en vivo (25-dic-2026)

Pedido de Arley: otra auditoría de mejora pedagógica y de funciones «en la parte de en vivo». Se lee como una sola auditoría de la sala de clase, con dos preguntas:

1. **Funciones:** ¿la sala hace lo que promete y no pierde nada?
2. **Pedagogía:** ¿la sala potencia la capacidad de enseñar del profe y la de participar del estudiante (mediación docente permanente)?

**Cómo se comprobó.** Todo en la sala de ensayo: el motor real (`vivo.js`, `libro.js`, `abrir.js`) con la base emulada y las reglas reales, en Chromium sin pantalla, con un profe y un estudiante en tablet de 1024×768. **Nada se probó hoy en un equipo físico ni en la base de producción.** WebKit no está en este entorno: su prueba corre en GitHub. El código de la sala no cambia desde la prueba con cuenta real del 22-dic, salvo la letra de las pantallas de carga (23-dic).

## 1. Lo que funciona (comprobado hoy)

| Prueba | Resultado |
|---|---|
| Sala de ensayo (`sala_ensayo_navegador.py`) | 17 de 17 antes de tocar nada; 19 de 19 con las dos pruebas nuevas |
| Clase completa simulada, 12 momentos con cortes, recargas y giro | Pasa |
| Diez estudiantes en una sala | Pasa, 0 escrituras rechazadas |
| Sala en Chromium (`sala_vivo_navegador.py`) | Pasa |
| Pruebas de datos y reglas (`node --test`) | 231 pasan, 1 omitida |
| `verificar.py` | Sin errores |

## 2. Dos fallos encontrados y corregidos (rama `claude/auditoria-vivo-25dic`, sin publicar)

| Fallo | Cómo se vio | Arreglo | Prueba |
|---|---|---|---|
| **Lo que el profe señala dentro de una foto le llega corrido al estudiante en tablet.** El profe selecciona el rótulo «la taza» y el estudiante ve resaltado el círculo «2». | Es el mismo caso de los clics del 22-dic, pero en la función de señalar de `vivo.js`: la capa de fondo que la foto recibe solo en pantallas estrechas corría la cuenta. | La ruta de la selección ya no cuenta esa capa. | Prueba 18. Falla con el código anterior. |
| **Avisos de la sala en otra lengua que el tablero.** Con el tablero en inglés, el estudiante leía «Your teacher is online», pero el indicador de conexión y la pantalla «Tu profe cerró la clase» salían solo en español si su navegador no estaba en inglés o portugués. | Esos textos miraban solo la lengua del navegador. | Manda la lengua en que el profe tiene el tablero; si está en español, sigue contando la del navegador. | Prueba 19. |

No cambia nada más: ni mandos, ni diseño, ni reglas de la base.

## 3. Hallazgos sin corregir (son decisiones de Arley; las funciones nuevas siguen congeladas)

| N.º | Hallazgo | Evidencia | Propuesta | Tamaño |
|---|---|---|---|---|
| H1 | **«Reiniciar página» borra sin preguntar lo que escribió el estudiante**, en las dos pantallas y sin deshacer. | Sonda: el texto del estudiante queda vacío tras un toque del profe. | Preguntar solo cuando la página tiene texto escrito; con solo clics, reiniciar como hoy. | Hecho el 25-dic |
| H2 | **El cierre deja al estudiante sin salida.** La pantalla final dice «Ya puedes cerrar esta pestaña»; la misión y el botón lima de la práctica desaparecen con el tablero. | Sonda: 0 enlaces en la pantalla final. | Un botón a la práctica de ese tablero, en la lengua de la clase. | Hecho el 25-dic |
| H3 | **Sala abierta sin estudiante elegido: al cerrar no queda nada de lo escrito.** Abierta desde «Comenzar» o «Continuar» del panel sí se guarda como avance. | Sonda: tras el cierre quedan solo `dueno`, `creada` y `cerrada`. | Que la pregunta de cierre lo diga cuando la clase no está a nombre de nadie. | Hecho el 25-dic |
| H4 | **El profe no puede señalar una palabra dentro del texto del estudiante.** La selección dentro de un campo no viaja. | Sonda: el profe selecciona «cabeza» en el texto y al estudiante no le llega nada. | Que la selección dentro del campo también se vea. Hay que diseñarla. | Mediano |
| H5 | **Las notas del profe quedan fuera de la clase.** `paraProfe` (63 de 63 tableros: secuencia, lo esencial, preguntas inesperadas) solo se lee en el catálogo. | Lectura del código (`tableros.js`). | Un botón en la barra del profe que las abra en una ventana que el estudiante no ve. | Mediano |
| H6 | **«← Catálogo» saca al profe de la clase con un toque.** El estudiante se queda esperando; con «atrás» el profe vuelve a la misma sala. | Sonda. | Dentro de una sala abierta, preguntar antes de salir. | Pequeño |

Nota de código, sin efecto para nadie: en `vivo.js` la vía moderna de resaltado nunca se usa, porque una constante llamada `CSS` tapa la del navegador; siempre se pinta con la capa de recuadros, que funciona. No se tocó.

No concluyente: si la pestaña «Ver como estudiante» hace decir «Estudiante en línea» sin estudiante real. La sala de ensayo no simula la salida de un participante.

## 4. Mirada pedagógica: ¿la sala sirve a la mediación?

**Lo que ya la sostiene** (56 originales revisados):

- El profe conduce página y lengua; el estudiante solo responde. Probado: sus flechas no pasan de página.
- Ante un error, solo color. La escalera (pista, explicación, modelo) la da el profe en voz.
- El profe ve al instante cada toque del estudiante (destello amarillo) y lo que escribe, letra a letra: hay evaluación formativa en cada actividad.
- El guion que solo ve el profe está en 53 de 56 tableros (los 3 que no lo llevan son de niños); la tarjeta de rol con el imprevisto, en 24; el marcador de juego, en los 56.

**Lo que la sala condiciona:**

- **La escucha solo es escucha dentro de la sala.** El guion se oculta al estudiante únicamente cuando entra por el enlace. Si la clase se da compartiendo pantalla, el estudiante lee el guion y la actividad pasa a ser lectura.
- **La corrección de la escritura en vivo es solo oral** (H4): es el momento en que señalar más ayuda.
- **El producto final de la clase no deja evidencia** fuera del tablero (H3): el criterio de logro se observa en clase, pero lo escrito no llega a la ficha.
- **Lo imprevisto depende de la memoria del profe** (H5): las preguntas inesperadas están bien fuera de la pantalla, pero también fuera de su alcance durante la clase.
- **El paso de la clase a la práctica se corta** (H2): la transferencia que el tablero prepara con la misión termina en una pantalla sin continuación.

## 5. Cómo repetirla

`python3 tests/e2e/sala_ensayo_navegador.py chromium`, `clase_completa_navegador.py`, `sala_varios_navegador.py` y `sala_vivo_navegador.py`. Las sondas de esta auditoría (señalar, reiniciar, cierre, catálogo) están en `/mnt/project-files/auditoria/vivo-25dic/`; lo que encontraron en los dos fallos corregidos queda cubierto por las pruebas 18 y 19.

## Decisión y cambios (25-dic, tarde)

Arley eligió publicar los dos arreglos y construir tres protecciones: H1, H2 y H3. Quedan sin hacer H4, H5 y H6.

- H1 (`assets/libro.js`): si la página tiene texto escrito, el primer toque de «Reiniciar página» avisa y el segundo, dentro de 6 segundos, borra. Con solo clics reinicia al primer toque, como antes. Prueba 20.
- H3 (`vivo.js`): la pregunta de cierre añade «Esta clase no está a nombre de ningún estudiante: lo escrito no se guardará». Prueba 21.
- H2 (`vivo.js`): la pantalla de cierre lleva el botón de la práctica del tablero, en la lengua de la clase. Los 56 originales revisados traen ese enlace una sola vez. Prueba 22.
