# Recuperación ante desastres · guía paso a paso

## 1. Configuración inicial (una sola vez, la hace Arley)

1. **Claves de las copias**, en tu computador (no en la nube):
   `python3 herramientas/respaldo.py claves --salida ~/claves-linguas`
   Guarda `RESPALDO_PRIVADO.pem` en dos lugares fuera de línea (memoria USB y gestor de contraseñas).
   Sube **solo** `respaldo_publico.pem` al repositorio, en `herramientas/`. Sin la privada nadie puede leer las copias;
   si la pierdes, las copias no sirven.
2. **Proyecto aparte en Google Cloud** (por ejemplo `linguas-respaldos`), distinto de `linguas-tableros`.
3. **Bucket** en ese proyecto, con retención (por ejemplo 90 días) y luego **bloquear** la retención
   (Bucket Lock). Bloqueada, nadie puede borrar una copia antes de los 90 días, ni el dueño.
   Ciclo de vida: borrar objetos de más de 400 días (para no pagar copias viejas).
4. **Cuenta de servicio del bucket** en ese proyecto, con solo *Storage Object Creator* y *Storage Object Viewer*
   sobre ese bucket. Su clave JSON va al secreto `RESPALDO_GCS_SA`; el nombre del bucket, a `RESPALDO_BUCKET`.
5. **Cuenta de solo lectura de la base** en `linguas-tableros`, con *Firebase Realtime Database Viewer*.
   Su clave JSON va al secreto `FIREBASE_RESPALDO_SA`.
   Antes de confiar en ella, comprueba que **no puede escribir**: con esa cuenta, una escritura de prueba
   debe responder 401/403 (Claude puede hacer esta comprobación contigo).
6. En GitHub → Actions → «Respaldo» → *Run workflow*: debe terminar en verde y aparecer la copia en el bucket.

## 2. Qué corre solo

- **Cada día 02:17 (Colombia):** copia cifrada → comprobación → comparación con la anterior → subida.
  Si desaparecen muchos datos, la copia igual se guarda y se abre un aviso «ALERTA: posible borrado masivo».
- **Cada lunes y con cada cambio de reglas o de las herramientas:** simulacro completo en el emulador.
- **Con cada cambio de reglas:** no se publican si fallan las pruebas de permisos.

## 3. Borrado masivo o daño en la base

1. **No borres ni «arregles» nada a mano.** Anota la hora aproximada del problema.
2. Si sospechas que alguien entró: en Google Cloud revoca las claves de `FIREBASE_SA` y crea una nueva
   (guárdala en el secreto); en GitHub revisa *Settings → Security log*; cambia la contraseña de tu cuenta Google.
3. Baja del bucket la última copia **anterior** al problema (`respaldo-AAAAMMDD-HHMMSS.lar` y su `.manifiesto.json`).
4. Compruébala: `python3 herramientas/respaldo.py comprobar respaldo-….lar`
5. **Ensaya primero** en el emulador:
   `java -jar firebase-database-emulator-*.jar --host 127.0.0.1 --port 9000` y luego
   `FIREBASE_NS=ensayo python3 herramientas/respaldo.py restaurar respaldo-….lar --privada RESPALDO_PRIVADO.pem --destino http://127.0.0.1:9000`
   Mira los datos restaurados y confirma que son los correctos.
6. **Restauración real** (reemplaza TODA la base; lo que se escribió después de la copia se pierde):
   `CONFIRMO_RESTAURAR_PRODUCCION=si-reemplazar-todo FIREBASE_SA="$(cat clave-admin.json)" python3 herramientas/respaldo.py restaurar respaldo-….lar --privada RESPALDO_PRIVADO.pem --destino https://linguas-tableros-default-rtdb.firebaseio.com --produccion`
   La herramienta verifica al final que los datos quedaron idénticos a la copia.
7. Abre el panel y un tablero en vivo para confirmar que todo funciona.

## 4. Se borró el repositorio o el sitio

El código está en GitHub y en cada clon (el tuyo y el de Claude). Con `main` protegida no se puede borrar
ni reescribir; si aun así se pierde, sube un clon a un repositorio nuevo `linguasacademy.github.io` y
activa Pages. Las claves de los tableros (`claves/`) también deben tener copia fuera de línea.

## 5. Simulacro manual

`FIREBASE_EMULADOR=127.0.0.1:9000 python3 herramientas/ensayo_recuperacion.py`
(con el emulador encendido). Debe terminar en «SIMULACRO SUPERADO».
