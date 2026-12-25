# Auditoría del 20-dic-2026 · estado de la implementación

Este documento resume qué se hizo con cada punto, qué falta y por qué. El código y las pruebas están en este repositorio. La seguridad tiene sus propios documentos, en `docs/seguridad/`. La tercera auditoría (21-dic) tiene su estado en `tercera-auditoria.md`, y la cuarta (parte de prácticas, sala, calidad pedagógica y publicación) en `cuarta-auditoria.md`. La auditoría integral, la AUD6 y la de Lino (21-dic) tienen su informe final y su verificación punto por punto en `auditoria-integral.md`. La auditoría de acceso y clases en vivo (21-dic) tiene su informe de cierre, con la clase completa simulada, las regresiones en 7 áreas, los 7 tipos de estudiante y la matriz por dispositivo, en `acceso-clases-vivo.md`.

## Fase 1 · Estabilización (hecha)
- **P0-01**: `verificar.py` reconoce las páginas que no son tableros. El workflow «Publicar» solo despliega si pasan `verificar.py` y las pruebas (`node --test tests/e2e/*.test.mjs`). La rama `main` está protegida.
- **P0-02**: el borrado completo de una tarea quita también sus entregas, grabaciones, índices y comentarios (`LA_TAREAS.rutasBorrado`). Al quitar un estudiante se borra todo lo suyo.
- **P0-03 / SEG-01**: las reglas son por rol; un profe no aprobado no lee datos. Las pruebas de permisos se ejecutan antes de publicar las reglas.
- **P0-04**: al salir o cambiar de cuenta se limpia lo personal. **Pendiente**: separar `la-practica` por estudiante en `practica.js`, cuando el hilo de tableros termine con ese archivo.

## Seguridad y respaldos (hecha)
Ver `docs/seguridad/arquitectura.md` y `docs/seguridad/recuperacion.md`. Hay copias cifradas en un bucket solo-crear y un simulacro semanal de recuperación en el emulador (superado). Las claves, el bucket y los secretos ya existen. **21-dic**: se restauró una copia real de producción en un entorno aparte, en el equipo de Arley, con resultado correcto: `docs/auditoria/restauracion-real-2026-12-21.md`.

## Fase 2 · Experiencia de usuario
- **UX-03**: cada muestra de la portada lleva a su tablero dentro del catálogo y lo resalta.
- **UX-04**: los filtros ya se guardaban; ahora, al volver atrás, el catálogo regresa a la misma posición.
- **UX-07**: se quitaron el botón «Estudiante» y «Mostrar menú al estudiante» (pedido de Arley).
- **UX-09**: los textos vacíos del panel explican qué hacer y ya no hablan del botón quitado.
- **UX-10**: las acciones destructivas ya piden confirmación.
- **Accesibilidad**: axe (WCAG 2.2 AA) da 0 fallos en portada, catálogo, entrar, panel, estudiantes, privacidad, suscripción y 404. Se corrigió el contraste en privacidad. Lighthouse da 100 en accesibilidad. El foco es visible y se respeta el movimiento reducido.
- **I18N-02**: las etiquetas de habilidad del catálogo ya se traducen.

## Fase 3 · Consolidación pedagógica
- **PED-08**: hay una rúbrica sencilla en la corrección. Son tres criterios por destreza (escritura: se entiende, gramática, vocabulario; oral: fluidez, gramática, pronunciación), con tres niveles: todavía no, casi, logrado. El estudiante la ve en su perfil.
- **PRA-10**: `verificar.py` valida la estructura de las 19 prácticas y el índice.
- **Esperan a Arley** (chocan con sus reglas; se le hizo una sola pregunta):
  - PED-01, objetivos visibles;
  - PED-09, notas para el profe;
  - PED-06 y PRA-06, explicación escrita del error;
  - PED-12, fuentes y fechas;
  - accesibilidad «no solo color» frente a la regla 0.9.
- **Contenido de los tableros** (PED-02/04/05/07/10/11, habilidades): son del hilo «Rehacer los tableros uno por uno», con las instrucciones v13.
- **PRA-01/02/03/07/08 y TAR-01/02/03/08**: viven en `practica.js` y esperan al hilo de tableros.

## Fase 4 · Seguimiento académico
- **EST-07**: el perfil distingue entre pendiente, entregada y «Revisada por tu profe».
- **DOC-07**: la ficha tiene «Imprimir informe o guardarlo en PDF», con una hoja de impresión sin mandos ni formularios.
- **Ya existían o se hicieron hoy**:
  - DOC-01, tarjetas con «Por corregir» y «Sin entregar»;
  - DOC-05, ficha con revisión, «Para retomar en clase» y tableros vistos;
  - EST-02, «Continuar» el tablero sin terminar;
  - EST-05, errores para retomar;
  - EST-06, comentarios en el perfil.
- Arley pidió ver solo la última tarea de cada estudiante. Las anteriores quedan guardadas y cuentan en sus números.

## Fase 5 · Escalabilidad
- **PERF-01**: medición con Lighthouse (simulación móvil) el 20-dic: portada 96, catálogo 100 y entrar 99 en rendimiento. CLS 0 y TBT 0 ms. La portada tenía un LCP de unos 2,5–2,7 s por una foto de 1400 px en el celular; ahora usa `srcset` por ancho (PERF-02).
- **PERF-07**: `verificar.py` exige que los `?v=` del cargador y de los tableros coincidan.
- **SEG-08**: Dependabot vigila las acciones de GitHub.
- **Arquitectura**: no se dividieron archivos grandes. `tablero-ajustes-prueba.js` es a propósito el banco de pruebas del motor: solo se carga si el navegador lo pide. Dividir `practica.js` o `vivo.js` queda para cuando no haya clases en curso que dependan de ellos.
- **Clases en vivo** (VIVO-01): el cierre automático de salas se hizo y se revirtió el 20-dic. Se volverá a activar con un arreglo para las salas creadas sin latido.

## Fase 6 · Expansión
- La portada aclara que hoy los tableros enseñan español (A1–C2) y que inglés y portugués están en preparación.
- **I18N-03**: una prueba automática exige las mismas claves en español, inglés y portugués, y ningún texto vacío.
- Crear los catálogos de inglés y portugués significa crear tableros, y eso solo se hace cuando Arley lo pide.

## Hallazgos sin cambiar
- La prueba gratis anónima da una clave por cada sesión anónima nueva.
- `invitaciones/<código>` es de lectura pública: hace falta para unirse sin cuenta.

- Auditoría integral, nueva revisión (21-dic): grabaciones pendientes por tarea (§12.2), versionado (§14.1), módulo de audio (§14.2) y privacidad (§15): [integral-2-datos.md](integral-2-datos.md).
- Matriz de cierre de la nueva revisión (§17) y comprobación integrada: [integral-2-matriz.md](integral-2-matriz.md).
- Auditoría de código y estilo (23-dic): análisis estático, tres capas de estilo, pruebas que dependían de la fecha y propuestas de limpieza: [codigo-23dic.md](codigo-23dic.md).
- Auditoría de la clase en vivo (25-dic): pruebas de la sala, dos arreglos (señalar en fotos desde tablet, avisos en la lengua del tablero), seis hallazgos pendientes de Arley y mirada pedagógica: [vivo-25dic.md](vivo-25dic.md).
