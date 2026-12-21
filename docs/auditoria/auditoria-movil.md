# Auditoría móvil (21-dic-2026): práctica del estudiante

Parte de este hilo: la sección 4 (experiencia del estudiante) y la fila del teclado de la sección 1, en las
resoluciones de la sección 5, más los celulares en horizontal (568×320, 800×360, 844×390, 915×412). El perfil del
profesor, el inicio y el catálogo van en otros hilos.

| Escenario de la auditoría | Qué se encontró | Qué se hizo | Cómo se comprobó |
|---|---|---|---|
| El teclado no cubre respuestas ni botones | En Android la barra de botones quedaba detrás del teclado (la página no se achicaba); en iPhone, igual | `interactive-widget=resizes-content` en `estudiantes.html` (Android); en iPhone, `visualViewport` mide el teclado, la barra sube lo mismo y el campo se lleva encima de la barra | **Simulado**: `tests/e2e/movil_navegador.py` (página que se achica y `visualViewport` falso) en 320×568, 390×844 y 844×390, en «transforma» y en el reto |
| Las pistas no ocultan el ejercicio | En 320×568, un aviso largo (solución) quedaba en parte bajo la barra o bajo el borde | En el celular el aviso se lleva a la vista al aparecer y si la frase armada crece después | **Simulado**: recorrido de las 25 prácticas en los 10 tamaños; prueba `movil` |
| Respuestas largas se leen completas | Ningún texto cortado en opciones, fichas, parejas, globos ni avisos | — | **Simulado**: recorrido de las 25 prácticas |
| Posición de lectura al avanzar | Al pasar de pregunta la página vuelve arriba; con el celular en horizontal la consigna queda bajo el menú si la página es larga | Ajuste en horizontal | **Simulado**: recorrido |
| Botones inferiores en horizontal | **Fallo real**: en 568×320 a 915×412 la barra con «Comprobar»/«Siguiente» quedaba 20–800 px por debajo de la pantalla | Con menos de 480 px de alto se usan las medidas del celular: barra pegada abajo, menos aire arriba | **Simulado**: recorrido y prueba `movil` (844×390 y 568×320) |
| Tablet vertical (768×1024) | El aviso flotante de «transforma» rozaba el campo hasta 25 px | Más aire bajo el ejercicio solo en tablet vertical | **Simulado** |

También (Arley, 21-dic): en los 51 ejercicios de ordenar con pista arriba y palabras trampa, 43 pistas nombraban la
forma correcta (p. ej. «duelen» frente a «duele»). Ahora cada uno lleva su pista propia (`p`, ES/EN/PT) que da la regla
sin la forma; la explicación completa sale al responder. Prueba: `practica-motor.test.mjs`, «pistas de ordenar».

**Pendiente en equipos reales:** el teclado de verdad en iPhone (Safari) y en Android (Chrome y Samsung Internet), en
vertical y en horizontal; la barra de direcciones que aparece y desaparece al desplazarse.
