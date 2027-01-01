# Mudanza del sitio a Cloudflare y código privado

GitHub Pages solo publica repositorios privados con un plan de pago, y sus condiciones no permiten vender una suscripción. Por eso el sitio pasa a Cloudflare y después se cierra el código. El orden importa: si el repositorio se vuelve privado antes, el sitio se cae.

1. **Cuenta de Cloudflare** (la crea Arley) y, si ya se compró, el dominio en ella.
2. **Permiso para publicar**: una clave de Cloudflare con la plantilla «Edit Cloudflare Workers», guardada en GitHub como secretos `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`. Nunca en el chat ni en el repositorio.
3. **Variable** `SITIO_NUEVO` en GitHub con la dirección nueva (`https://…`). Desde ahí, cada publicación sale en los dos sitios.
4. **Firebase**: añadir la dirección nueva a los dominios autorizados; sin eso no funciona «Entrar con Google».
5. **Ensayo** en la dirección nueva: entrar, abrir un tablero, sala en vivo con un estudiante, práctica hasta «Enviar».
6. **Cambio**: este repositorio se renombra, se quita el trabajo `desplegar` (GitHub Pages) y se vuelve privado. Enseguida se crea uno público llamado `linguasacademy.github.io` con la carpeta `direccion-vieja` (el mismo archivo como `404.html` e `index.html`), para que los enlaces que ya tienen los estudiantes lleven al sitio nuevo.
7. **Después**: `ORIGENES` del servicio de pagos, Search Console y comprobar las copias diarias (`respaldo.yml`).

Lo que se pierde al cambiar de dirección: la sesión abierta (se vuelve a entrar) y el avance de una práctica sin enviar, que vive en cada aparato. Conviene mudarse una sola vez, ya con el dominio.

Con el código privado, GitHub incluye un cupo mensual de minutos para las pruebas; en público no tienen límite. Hay que aligerar las pruebas de «Publicar» antes del paso 6.
