# Seguridad de Lingua's Academy · arquitectura

Principios: defensa en profundidad, mínimo privilegio, privacidad desde el diseño y recuperación ante desastres.
Regla central: **ninguna cuenta ni automatización puede borrar a la vez la base de producción y sus copias.**

## Capas

| Capa | Qué protege | Dónde está |
|---|---|---|
| Reglas de Firebase por rol | Cada profe solo ve y cambia lo suyo; un profe no aprobado o revocado no lee datos de estudiantes; sin sesión no se lee nada privado | `database.rules.json` |
| Pruebas de permisos | Matriz dueño / otro profe / revocado / admin / estudiante / anónimo / sin sesión | `tests/e2e/permisos-reglas.test.mjs`, `tareas-reglas.test.mjs` |
| Publicación con freno | Las reglas solo se publican si pasan esas pruebas; el sitio solo se despliega si pasan todas | `.github/workflows/reglas.yml`, `publicar.yml` |
| Borrado completo | Borrar una tarea o un estudiante quita también entregas, grabaciones, índices y notas | `assets/tareas.js` (`rutasBorrado`), `assets/espacio.js` |
| Dispositivo compartido | Al salir o cambiar de cuenta se borra lo personal del navegador | `assets/auth.js` (`limpiarPersonales`) |
| Copias cifradas diarias | Datos + reglas, cifrados con una clave pública; la privada solo la tiene Arley, fuera de línea | `herramientas/respaldo.py`, `.github/workflows/respaldo.yml` |
| Copias inborrables | Bucket en **otro proyecto de Google Cloud**, con retención bloqueada; la automatización solo puede crear | consola de Google Cloud (pasos en `recuperacion.md`) |
| Monitoreo | Cada copia se compara con la anterior; si un nodo pierde >30 % o desaparece, se abre un aviso en GitHub | `respaldo.py vigilar` |
| Grabaciones | La voz de las tareas se borra a los 90 días, tras la copia del día; se conservan las de «Escúchate» y las de tareas sin corregir | `herramientas/caducar_audios.py`, `respaldo.yml` |
| Simulacro | Cada lunes y con cada cambio de reglas: copia → desastre → alerta → restauración completa en el emulador → verificación | `herramientas/ensayo_recuperacion.py` |
| Rama protegida | `main` no se puede borrar ni reescribir con force push | ajuste de GitHub (ruleset) |

## Separación de cuentas (mínimo privilegio)

| Cuenta / secreto | Puede | No puede |
|---|---|---|
| `FIREBASE_SA` (workflow Reglas y borrado de grabaciones) | Publicar reglas y borrar grabaciones vencidas | (hoy es administradora de la base: ver «pendiente») |
| `FIREBASE_RESPALDO_SA` (copia diaria) | Leer la base | Escribir ni borrar (verificar al crearla, ver `recuperacion.md`) |
| `RESPALDO_GCS_SA` (copia diaria) | Crear objetos y listarlos en el bucket de copias | Borrar o sobrescribir (`ifGenerationMatch=0` + retención bloqueada) |
| Clave privada de copias | Descifrar | Está solo en el equipo de Arley y en un respaldo fuera de línea; nunca en GitHub ni Firebase |
| Cuenta de Google de Arley | Todo en ambos proyectos | Borrar copias antes de que venza la retención (ni siquiera el dueño, una vez bloqueada) |

Así, quien robe GitHub (y con él `FIREBASE_SA`) puede dañar producción, pero no tocar las copias; quien
robe el bucket de copias no puede leerlas (cifradas) ni borrarlas (retención).

**Pendiente:** `FIREBASE_SA` puede borrar la base. Lo ideal es que el workflow de reglas use una cuenta
solo para reglas; mientras tanto, las copias inborrables cubren ese riesgo.

## Hallazgos conocidos, aún sin cambiar
- La prueba gratis anónima (`prueba/<uid>`) entrega una clave de tablero por cada sesión anónima nueva: alguien
  podría juntar claves abriendo sesiones nuevas. Es una decisión de producto; queda para hablarla.
- `invitaciones` es de lectura pública (el enlace de invitación funciona sin sesión).


Estado de toda la auditoría del 20-dic-2026 (fases 1 a 6): `docs/auditoria/estado.md`.
