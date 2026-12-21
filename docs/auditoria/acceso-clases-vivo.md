# Auditoría de acceso y clases en vivo (21-dic-2026) · informe de cierre

Tablero auditado: B2 «Siempre y cuando», desde la vista del estudiante. Este informe junta las tres partes del trabajo:

- **sala en vivo** (5.2, 3.1, 3.2, 6.1 y 6.2): este documento;
- **acceso y perfiles** (4.1–4.4, 5.1 y 5.3): detalle en `acceso-perfiles.md`;
- **tableros** (3.3, 3.4, §7 y la decisión de Arley en 4.3): detalle en `/mnt/project-files/auditoria6/filas-tableros.md`, sección «Actualización 21-dic, 20:10».

Cada punto lleva una de estas etiquetas:

- **A**: prueba automática en navegador real sin pantalla, con la base emulada y las reglas reales (`database.rules.json`);
- **S**: simulación (pestaña congelada, red cortada, agente de usuario, tamaño de pantalla);
- **P**: pendiente en un equipo físico.

**Nada de esto se probó en un equipo físico.** Ninguna prueba tocó la base de producción.

## 1. Sala en vivo

| Punto | Causa encontrada | Qué se hizo | Prueba (¿falla con el código anterior?) | Tipo |
|---|---|---|---|---|
| **5.2** (urgente) | Es cierto. `abrirClase()` (espacio.js) creaba la sala sin `creada`. Las reglas solo admiten salas sin fecha hasta el 23-dic 00:00 UTC (22-dic, 7:00 p. m. en Colombia). | Una sola forma de crear salas, `LA_FB.sala.crear` (fb.js), con la hora del servidor: la usan vivo.js y `abrirClase`. Una sala se reutiliza solo si sigue abierta y le queda al menos 1 h. | `salas-caducidad.test.mjs`, con el reloj después de la fecha límite: 6 pruebas. **Sí falla**: el código anterior pasa 4 de 6. (2c9c7fd) | A |
| **3.1** Página 1 al recargar | `conectar()` pintaba enseguida con la página 0 y la del profe llegaba después. | Con sala, el tablero queda detrás de «Preparando tu clase…» hasta tener el estado de la clase (página, lengua y reinicios) y el registro de la página activa. Si en 10 s no llega todo, se muestra lo que haya. | sala_ensayo n.º 11: un vigía revisa cada cuadro. **Sí falla**: con el código anterior el estudiante veía las páginas 1 y 2; ahora solo la 2. | A |
| **3.2** Avisos confusos | Se mostraba «Sincronizado» antes de tener el tablero y el aviso cambiaba con cada parpadeo de la presencia. | «Sincronizando el tablero…» mientras se prepara. El estudiante lee «Tu profe está en línea», «Estás conectado. Esperando a tu profe.», «Conectado», «Reconectando…», «Guardando tus respuestas…» y «La clase ha terminado», en la lengua del tablero o de su navegador. Una ausencia del otro se anuncia a los 4 s y un corte de conexión a los 2 s. | sala_ensayo n.º 11: nunca «Conectado» con el tablero tapado. clase_completa, min 36: un corte de 1 s no muestra «Sin estudiante». clase_completa, min 41: con el tablero en inglés los avisos salen en inglés. sala_vivo: los estados en 3 motores. | A |
| **6.1** Acciones perdidas | Tres causas reales, explicadas abajo. | El estudiante conserva cada acción hasta que el profe la acusa, y el profe solo la acusa cuando ya quedó escrita en el registro. El profe aplica la cola en orden y, si aún no tiene el registro de esa página, espera en vez de saltarla. La cola respeta el límite de 4096 caracteres de las reglas porque cada texto nuevo reemplaza al anterior del mismo campo. El registro guarda solo el último valor de cada campo y así cabe en 64 KB. | sala_ensayo n.º 12, 13 y 14. **13 falla con el código anterior** (el texto largo no llegaba nunca). **14 también falla** (llegaban 21 de 25 acciones). La causa 2 hacía fallar la prueba n.º 4 (el profe recarga) en 2 de cada 10 corridas; la 12 la cubre ahora. | A |
| **6.2** Suspensión | Al volver se esperaba al siguiente cambio. Si faltaba un tramo, la página se rehacía y borraba lo que el estudiante había escrito sin red. | Al volver a la pestaña, recuperar la red o salir de bfcache se revisan el estado y el registro. Si falta algo, se trae del registro solo lo que falta, sin rehacer la página y sin pisar lo pendiente del estudiante. La presencia se marca después de preparar la desconexión (`onDisconnect`), como pide Firebase. Al recargar, el estudiante conserva su identidad y lo que el profe aún no ha acusado. | sala_ensayo n.º 15. clase_completa, min 9: pestaña congelada 6 s en Chromium. clase_completa, min 27: estudiante sin red 15 s. | A + S |

Las tres causas de 6.1, cada una ya corregida y con su prueba:

1. El profe marcaba como vista una acción del estudiante antes de poder aplicarla, porque el registro de esa página aún no había cargado, y la acción se perdía.
2. Al recargar, el profe leía la cola del estudiante antes de tener el estado de la clase y descartaba las acciones por creer que eran de una página reiniciada.
3. La cola del estudiante se recortaba a 20 acciones y un texto largo superaba el límite de las reglas.

El SDK falso de las pruebas ya no entrega cambios mientras no hay conexión, como el real. Por eso las pruebas de corte ahora prueban algo.

Comprobado en GitHub con la sala de ensayo (15 pruebas): **Chromium, Firefox y WebKit pasan** (flujo «Sala en vivo», 37457c4). En local: 9 corridas seguidas en Chromium sin un fallo.

**Límite conocido:** un texto de más de unos 3.000 caracteres en un solo campo no cabe en la presencia. Se queda en la pantalla del estudiante y no llega al profe. Los tableros piden como máximo 220 palabras (unos 1.500 caracteres).

## 2. Clase completa simulada (criterio de cierre 2)

`tests/e2e/clase_completa_navegador.py` (en «Publicar») simula una clase de 50 minutos comprimidos, unos 90 s reales. El tablero de prueba tiene 11 páginas, el profe es una cuenta y el estudiante entra sin cuenta en una tablet de 1024×768. En cada página el estudiante elige, completa, comprueba y escribe por partes. A propósito pasan estas cosas:

| Min | Qué pasa | Resultado |
|---|---|---|
| 9 | El estudiante cambia de app: la pestaña se congela 6 s y el profe cambia de página. | Vuelve a la página del profe. A, S |
| 14 | El estudiante recarga justo después de escribir. | No pierde nada y entra directo en la página 4. A |
| 18 | Gira la tablet a vertical, responde y vuelve a horizontal. | Conserva todo. A, S |
| 23 | El profe se queda 6 s sin conexión mientras el estudiante responde. | Todo llega al volver. A, S |
| 27 | El estudiante se queda 15 s sin conexión mientras el profe escribe 22 veces. | Se pone al día y conserva lo que escribió sin red. A, S |
| 32 | El profe recarga. | Sigue la clase sin perder nada. A |
| 36 | La presencia del estudiante falla 1 s. | El profe no ve «Sin estudiante». A |
| 41 | El profe cambia la lengua a inglés. | Los avisos del estudiante salen en inglés. A |
| 46 | El estudiante escribe un texto de 200 palabras. | Llega entero. A |
| 48–50 | Repaso final y cierre. | Las 11 páginas son iguales en las dos pantallas y en los registros, la base no rechazó ninguna escritura y el estudiante ve que la clase terminó. A |

Pasa en local y en GitHub. Lo que esta prueba **no** cubre es la consulta posterior del estudiante. Eso lo cubren `avance_navegador` (el avance del tablero por estudiante), `acceso_navegador` (el perfil se actualiza solo) y `continuidad_navegador` (la práctica retomada).

## 3. Regresiones en las 7 áreas (criterio 1)

Resultado de «Publicar» en 485ffbd, después de los cambios: **34 de 34 pruebas en navegador**, 211 pruebas node y `verificar.py` sin errores. Las de la sala, Lino, avance, AUD6 y acceso las corrí también en local.

| Área | Pruebas | Resultado |
|---|---|---|
| Asignación y cambio de tableros | aud6 (22 de aceptación), espacio | Pasa (A) |
| Sesiones en vivo | sala_vivo (3 motores), sala_ensayo (15; 3 motores), sala_varios (10 estudiantes), clase_completa | Pasa (A) |
| Autenticación | entrar, entrar_confirmacion, entrar_errores, entrar_google, entrar_clave, acceso | Pasa (A). Google en Safari: **P** |
| Tareas y correcciones | tareas, respuestas, entrega_audio, practica, diagnostico | Pasa (A) |
| Progreso del estudiante | avance, continuidad, retomar, `progreso.test.mjs` | Pasa (A) |
| Juego de Lino | lino_navegador, incluidos tamaños de tablet | Pasa (A, en local) |
| Compatibilidad entre dispositivos | movil, celular, corte, sala en Chromium, Firefox y WebKit | Pasa (A, S). Equipos reales: **P** |

## 4. Siete tipos de estudiante (criterio 3)

| Estudiante | Cómo se comprobó | Tipo |
|---|---|---|
| Entra por primera vez | sala_ensayo (entra por el enlace y recibe la página y lo hecho) y clase_completa | A |
| Sin cuenta | Mismo recorrido: entra por el enlace, sin registro | A |
| Registrado | entrar_google (llega a su perfil, no al registro de profe) y acceso (el perfil se actualiza solo) | A |
| Con varios profesores | espacio_navegador: un estudiante con clases de dos profes | A |
| Cambia de dispositivo | sala_ensayo n.º 9 (otro navegador entra tarde y recibe el estado). La sala vive en la base, no en el equipo. | A. Equipo real: **P** |
| Vuelve después de varias semanas | La sala vence a las 12 h y no se reutiliza (salas-caducidad). La práctica guardada se retoma (retomar, continuidad). `semana-datos.test.mjs` simula una semana. | A. **No hay prueba con semanas reales de por medio.** |
| Con conexión lenta | sala_vivo (escrituras lentas: «Guardando tus respuestas…»), cortes de clase_completa y 4G lento medido en producción (portada 1,72 s, práctica C2 2,32 s) | A, S |

## 5. Conservación del trabajo (criterio 4)

- **Respuestas en clase:** verificadas, véase §1 (6.1 y 6.2) y §2.
- **Tareas, correcciones y progreso:** las pruebas de §3 siguen pasando.
- **Salas viejas:** el cambio de 5.2 no toca las salas ya creadas. Las que no tienen fecha siguen abiertas hasta el corte del 22-dic, y luego las reglas las cierran, como ya estaba previsto.
- **Nada borrado:** ninguna de estas correcciones borra datos guardados.

## 6. Matriz funcionalidad × dispositivo

Este entorno no tiene ningún equipo físico. «Pendiente» significa que nadie lo ha probado en un aparato real.

| Funcionalidad | Dispositivo | Resultado | Evidencia |
|---|---|---|---|
| Sala en vivo (sincronía, recarga, cortes) | Windows o Mac, Chrome | A: pasa (Chromium). Equipo: Pendiente | sala_ensayo, clase_completa |
| Sala en vivo | Firefox | A: pasa (Firefox de Playwright). Equipo: Pendiente | flujo «Sala en vivo», 37457c4 |
| Sala en vivo | iPad Safari | A: pasa (WebKit de Playwright, que no es Safari). Equipo: **Pendiente** | flujo «Sala en vivo», 37457c4 |
| Sala en vivo | Mac Safari | Pendiente | — |
| Sala en vivo | Tablet Android, Chrome | Pendiente | — |
| Sala en vivo | Samsung Internet, Edge | Pendiente | — |
| Reconexión tras suspensión | iPad o MacBook (tapa cerrada, cambio de wifi) | S: pasa (pestaña congelada en Chromium). Equipo: **Pendiente** | clase_completa, min 9 y 27 |
| Inicio de sesión con Google | Mac Safari, iPhone | S (código revisado). Equipo: **Pendiente** | acceso-perfiles.md 4.2 |
| Aviso de navegador integrado | WhatsApp, Instagram | S (agente de usuario). Equipo: Pendiente | acceso-perfiles.md 4.3 |
| Círculos visibles y dos columnas | 14 tamaños, de 360×800 a 2560×1440 | A: pasa. Equipo: Pendiente | filas-tableros.md 3.3 y 4.3 |
| Lector de pantalla (VoiceOver) | iPad, Mac | A (nombres de los 594 campos). Lector real: **Pendiente** | filas-tableros.md 3.4 |
| Matriz §8 de la auditoría (10 parejas profe-estudiante) | Todos | **Pendiente** | docs/auditoria/equipos-reales.md |
