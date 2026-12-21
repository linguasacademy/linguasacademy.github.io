# Restauración de una copia real · 21-dic-2026 (AUD-04 / AUD3-05)

Se restauró la última copia real de producción en un entorno aparte, en el computador de Arley. La clave privada no salió de su equipo y no se tocó la base de producción.

| Evidencia | Resultado |
|---|---|
| Última copia satisfactoria | `respaldo-20261220-192028.lar`, creada el 20-dic-2026 a las 19:20:28 UTC por el workflow «Respaldo» (commit `ab20ddb`) |
| Verificación de integridad | Correcta: el sha256 del archivo (`2544a33e…`, 49 334 bytes) coincide con su manifiesto |
| Descifrado | Correcto, en memoria, con la clave privada que solo existe en el equipo de Arley |
| Huella de los datos | Correcta: la huella de los datos descifrados coincide con la del manifiesto |
| Registros recuperados | Los conteos coinciden con el manifiesto en los 19 nodos (ver abajo) |
| Restauración independiente | Correcta: una base emulada local, con las reglas del repositorio, quedó idéntica a la copia (misma huella) |
| Permisos tras restaurar | Sin sesión no se leen `profes`, `alumnos`, `tareas` ni `clases`; un profe no lee los estudiantes de otro |
| Tiempo de recuperación | 0,8 s, desde la verificación del archivo hasta la base restaurada y comprobada. No incluye descargar la copia del bucket, que hace Arley a mano en un par de minutos |
| Información personal en el informe | Ninguna: solo nombres de nodos y conteos |

Conteos por nodo (hijos de primer nivel): admins 1, alumnos 1, avance 1, avanceD 1, clases 1, clasesDe 9, claves 57, cuentaEn 4, enlaces 9, estudiantes 6, invitacionDe 1, invitaciones 1, profes 2, prueba 4, salas 94, tareas 82, tareasDe 8, tareasPara 1, tareasPorProfe 1.

## Cómo se hizo
1. Arley descargó del bucket `linguas-respaldos-copias` la copia y su manifiesto.
2. En su equipo se ejecutó `python3 herramientas/ensayo_real.py <copia>.lar --privada <ruta de RESPALDO_PRIVADO.pem>`.
3. La herramienta escribió el informe `ensayo-real-respaldo-20261220-192028.txt`, copiado abajo tal cual.

```
Ensayo de restauración REAL · 2026-12-21T01:43:31+00:00
Copia: respaldo-20261220-192028.lar
1. Integridad: OK (sha256 2544a33e872ef0c2…, 49334 bytes, copia del 2026-12-20T19:20:28.870003+00:00)
2. Descifrado en memoria: OK
3. Huella y conteos de los datos: OK · admins 1, alumnos 1, avance 1, avanceD 1, clases 1, clasesDe 9, claves 57, cuentaEn 4, enlaces 9, estudiantes 6, invitacionDe 1, invitaciones 1, profes 2, prueba 4, salas 94, tareas 82, tareasDe 8, tareasPara 1, tareasPorProfe 1
4. Restaurado en un entorno aparte (http://127.0.0.1:37755, reglas del repositorio): idéntico a la copia
5. Con los datos restaurados, sin sesión no se lee profes, alumnos, tareas, clases; un profe no lee lo de otro: OK
RESULTADO: RESTAURACIÓN REAL SUPERADA
```

## Límites
- Las reglas de la base no van en la copia, porque la cuenta lectora no puede leerlas; se restauran desde `database.rules.json` del repositorio.
- El entorno aparte es la base emulada de las pruebas, no un segundo proyecto de Firebase. Para volver a poner los datos en un Firebase real habría que importar el JSON descifrado desde la consola. Ese paso no se ensayó para no tocar producción.
- Conviene repetir este ensayo cada mes con la copia más reciente.
