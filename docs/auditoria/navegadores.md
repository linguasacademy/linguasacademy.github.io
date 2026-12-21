# Navegadores y equipos: qué está probado y qué no (auditoría 2, AUD-03)

Actualizado: 20-dic-2026.

## Lo que se prueba solo, en cada cambio

| Prueba | Motor | Cuándo |
|---|---|---|
| `tests/e2e/sala_vivo_navegador.py` | Chromium, Firefox y WebKit (el motor de Safari), en Linux | workflow «Sala en vivo (navegadores)»: al cambiar `vivo.js`, `abrir.js`, las reglas o la prueba, y cada lunes |
| La misma prueba, en Chromium | Chromium | workflow «Publicar»: si falla, no se publica |
| `tests/navegador.py` (práctica, entrega con grabación, respuestas, entrar…) | Chromium | workflow «Publicar» |

La prueba de la sala abre dos contextos a la vez (profe con cuenta y estudiante sin cuenta), con la base emulada
que aplica las reglas reales (`helpers/rtdb-servidor.mjs`) y un tablero de prueba cifrado como los reales
(AES-GCM con WebCrypto, descifrado por `abrir.js`). Comprueba:

- crear la sala y que quede su enlace;
- entrar como estudiante por el enlace y descifrar el tablero;
- pasar de sección (profe → estudiante) y escribir (estudiante → profe);
- caracteres especiales: ñ, ç, ã, á, ü, ¿, ¡;
- recargar la página del estudiante y volver a la sala;
- cerrar la sala con la confirmación propia: el estudiante lo ve en el momento y el enlace ya no abre el tablero.

## Lo que NO está probado (hay que verlo en equipos reales)

1. **Safari real (Mac, iPhone, iPad).** WebKit de Playwright en Linux no es Safari: no prueba el bloqueo de
   pestañas en segundo plano de iOS, la caché de páginas, ni el permiso de micrófono de iOS.
2. **Chrome y Edge en Windows, Chrome en Android, Samsung Internet.** Solo se prueba Chromium en Linux.
   Samsung Internet no tiene motor propio en Playwright.
3. **Firefox en Mac y Windows.** Solo Firefox en Linux.
4. **Micrófono de verdad.** La entrega con grabación se prueba con un micrófono falso de Chromium
   (permitido). Falta: negar el permiso, el permiso de iOS y los formatos de audio de Safari (mp4/aac).
5. **Red real.** La base es un emulador local. Desde el 21-dic el SDK falso sí simula el corte y la vuelta
   (`.info/connected`, escrituras en espera; AUD3-11), pero no la latencia real, el modo avión, el cambio de
   wifi a datos ni el `onDisconnect` del SDK real de Firebase.
6. **Celular que se bloquea o cambia de pestaña** durante la clase.
7. **Mensajes de la sala (`emit`/`on`).** El SDK falso solo entrega eventos de valor; la prueba usa la presencia.

Para los puntos 1 a 6 hace falta una sesión con equipos reales. El guion y la matriz están en
`docs/auditoria/equipos-reales.md` (AUD3-06).
