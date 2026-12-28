# Skills de Superpowers (copia de respaldo)

Copia de cuatro skills de [obra/superpowers](https://github.com/obra/superpowers) (licencia MIT, ver `LICENSE-superpowers`) para la sesión diaria de Claude.

Si una sesión programada no carga el plugin Superpowers, lee aquí el `SKILL.md` que necesite la porción del día y síguelo igual:

- `test-driven-development/SKILL.md`: siempre que la porción cambie código.
- `verification-before-completion/SKILL.md`: antes de marcar una porción o decir que algo está listo.
- `systematic-debugging/SKILL.md`: cuando algo falle o se comporte raro.
- `requesting-code-review/SKILL.md`: al cerrar una tarea grande.
- `karpathy-guidelines/SKILL.md` (pautas de Andrej Karpathy, añadida por Arley el 23 nov 2026): siempre que la porción escriba o cambie código.

- `crear-tablero/SKILL.md` (propia del proyecto): cuando el profe pida en el chat tableros nuevos o ideas de tableros.

- `impeccable/SKILL.md` ([pbakaus/impeccable](https://github.com/pbakaus/impeccable) 4.13.21, licencia Apache 2.0, añadida por Arley el 27 dic 2026): para revisar o pulir el diseño de la web, los perfiles y los tableros.

- `security-audit/SKILL.md` ([cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill), commit ff8913c, licencia MIT, añadida por Arley el 27 dic 2026): para revisar la seguridad de la plataforma (permisos de Firebase, cuentas, salas, entregas y flujos de publicación).

## Límites de la auditoría de seguridad en este proyecto

- Por defecto se usa como guía, en una revisión enfocada. La auditoría completa lanza decenas de agentes y gasta mucho: solo si Arley la aprueba, después de ver la estimación de `advise.cjs`.
- Este repositorio es público: los informes, la línea base y los hallazgos sin corregir nunca se suben aquí. Van a los archivos privados del proyecto.
- No se prueba contra la base real ni contra salas o cuentas de verdad: se usa el simulador de reglas de `tests/e2e/helpers`.
- No se instalan sus flujos de ejemplo para GitHub sin pedírselo a Arley.

## Límites de Impeccable en este proyecto

- Manda `docs/estandar-tableros.md` y las instrucciones del proyecto. La identidad visual se conserva: Arial en los tableros, Inter en la interfaz, la paleta y la «Hoja de libro». Si la skill marca eso como defecto («overused-font», por ejemplo), no se corrige.
- Se usa para revisar (`critique`, `audit`, `detect`) y para arreglos pequeños (`polish`, `layout`, `adapt`, `harden`). Un rediseño, o `bolder`, `overdrive`, `delight` y `animate`, solo si Arley lo pide, y antes ve alternativas con capturas.
- Los tableros publicados están cifrados: el detector solo ve su página de carga.
- Se instaló sin sus hooks (revisarían cada edición) y sin sus subagentes. No se activan sin pedírselo a Arley. La telemetría va apagada en `.claude/settings.json`; si la sesión no cargó ese archivo, ejecuta antes `export DO_NOT_TRACK=1 IMPECCABLE_NO_TELEMETRY=1 IMPECCABLE_NO_UPDATE_CHECK=1 IMPECCABLE_NO_STALENESS_CHECK=1`.
- La primera vez descarga su motor de GitHub y comprueba su firma (sha256).

Son instrucciones de trabajo, no páginas del sitio; ninguna página las enlaza.
