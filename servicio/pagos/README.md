# Servicio de cobro · plan mensual y anual con PayPal

Une PayPal con el acceso de los profes. Es un Cloudflare Worker sin dependencias (`worker.js`); no se publica con el sitio.
Mientras `LA_SUSCRIPCION.servicio` esté vacío en `assets/site.js`, la página no ofrece planes ni cobra.

## Cómo funciona

1. El profe crea su cuenta, elige plan en `suscripcion.html` y paga en la página de PayPal.
2. PayPal avisa al servicio (o la página le pregunta al volver). El servicio consulta la suscripción en PayPal y escribe `suscripciones/<uid>` en Firebase, con la fecha `hasta`. Si el profe estaba pendiente, queda aprobado.
3. Las reglas de la base (`database.rules.json`) cierran los tableros y las salas nuevas cuando pasa `hasta`. Los estudiantes, las tareas y las notas se conservan.

| Caso | Acceso |
|---|---|
| Aprobado sin vencimiento en `admin.html` | No vence |
| Prueba gratis (`plan: 'prueba'`, la abre la administración al aprobar) | 15 días; si se suscribe antes, el primer cobro es el día en que termina |
| Activa, o con un cobro fallido | Hasta el último día pagado, más 6 días de gracia (`GRACIA`) |
| Cancelada | Hasta el último día pagado |
| Cobro devuelto completo | Se cierra en la fecha de ese cobro |
| Vuelve antes de que termine lo pagado | El primer cobro nuevo empieza ese día |

Dos cosas se hacen a mano: devolver un cobro (en PayPal) y cancelar en PayPal la suscripción de un profe al que se le quita el acceso o se le elimina la cuenta; rechazarlo en `admin.html` no detiene el cobro.

## Ponerlo en marcha, primero en el ensayo de PayPal (sandbox)

Las cuentas las crea la dueña o el dueño del proyecto. Ninguna clave va en el repositorio, que es público.

1. **PayPal** (developer.paypal.com, modo Sandbox): crear una aplicación con «Subscriptions» y copiar su Client ID y su Secret.
2. **Planes**: crear un producto y dos planes en USD, uno que cobre cada mes y otro cada año, sin periodo de prueba. Los importes deben ser los mismos de `LA_SUSCRIPCION.planes`. Sus códigos (`P-…`) van en `PLAN_MENSUAL` y `PLAN_ANUAL` de `wrangler.toml`.
3. **Firebase**: crear una cuenta de servicio con permiso de escritura en Realtime Database y descargar su archivo JSON.
4. **Cloudflare**, desde esta carpeta: `npx wrangler deploy` y después, uno por uno, `npx wrangler secret put NOMBRE` con `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET`, `PAYPAL_WEBHOOK_ID` y `FIREBASE_SA` (el contenido del JSON).
5. **Avisos**: en la aplicación de PayPal, un webhook a `https://<servicio>/paypal` con todos los `BILLING.SUBSCRIPTION.*`, `PAYMENT.SALE.COMPLETED`, `PAYMENT.SALE.REFUNDED` y `PAYMENT.SALE.REVERSED`. Su código es `PAYPAL_WEBHOOK_ID`.
6. **Sitio**: poner la dirección del servicio en `LA_SUSCRIPCION.servicio` de una copia de ensayo y añadir su dirección a `ORIGENES`. Probar pagar, cancelar, cobro fallido y devolución.

Para cobrar de verdad se repiten los pasos 1, 2, 4 y 5 en modo Live, con `PAYPAL_API = "https://api-m.paypal.com"`. Las reglas nuevas de la base deben estar publicadas antes de encender el servicio.

Antes de abrir: términos, cancelación y devoluciones, política de privacidad (PayPal recibe los datos del pago).

## Cambiar un precio

Crear el plan nuevo en PayPal, ponerlo **primero** en `PLAN_MENSUAL` o `PLAN_ANUAL` y dejar el anterior después de una coma, para quien ya lo paga. Cambiar también `LA_SUSCRIPCION.planes`.

## Pruebas

`node --test tests/e2e/suscripcion-servicio.test.mjs` y `python3 tests/e2e/suscripcion_navegador.py`. Simulan PayPal, Google y Firebase; no reemplazan el ensayo en el sandbox.
