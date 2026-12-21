# Prueba en equipos reales: guion y matriz (tercera auditoría, AUD3-06)

Actualizado: 21-dic-2026. Reemplaza la «lista corta» que había al final de `navegadores.md`.

Las pruebas automáticas corren en Linux (Chromium, Firefox y WebKit) con una base emulada. Este guion cubre lo
que solo se puede comprobar con equipos de verdad. Se hace con dos personas o dos equipos: **P** es el profe
y **E** es el estudiante.

- **Los tableros en vivo se abren en computador o tablet** (Arley, 21-dic). El celular no se usa para la sala.
- **El celular** se usa para las prácticas, las tareas y la portada.

## Antes de empezar

1. P entra con su cuenta de profe en un computador y abre un tablero publicado, por ejemplo *En el café*.
2. P abre la sala en vivo y copia el enlace del estudiante.
3. E abre el enlace en el equipo que toca probar.
4. Al lado del equipo, tengan esta hoja para marcar cada casilla: **OK**, **Falla** (con una nota de qué pasó)
   o **N/A**.

**Indicador de conexión (nuevo, AUD3-11).** Está abajo a la izquierda. P lo ve dentro de la barra de la sala y,
con la barra plegada, como el color del punto del botón redondo. E lo ve como un punto pequeño.

| Estado | Cómo se ve |
|---|---|
| Sincronizado | Punto verde, sin texto |
| Cambios pendientes | Punto amarillo y el texto «Cambios pendientes», si una escritura tarda más de 1,5 s |
| Reconectando… | Punto amarillo y el texto «Reconectando…», justo al cortarse la conexión |
| Sin conexión | Punto rojo y el texto «Sin conexión», a los 4 s sin red. Además sale el aviso «Sin conexión con la sala. Reconectando…» |

## Guion de la sala en vivo (computador o tablet)

| # | Paso | Resultado esperado |
|---|---|---|
| S1 | E abre el enlace. | El tablero se descifra y se ve. El punto se pone verde. |
| S2 | P pasa de pestaña o de sección. | E ve el mismo cambio en un instante. |
| S3 | E escribe «ñ ç ã á ü ¿ ¡» en un campo. | P lo ve igual, con todas las letras. |
| S4 | **Bloqueo de pantalla.** E bloquea la tablet o suspende el computador 1 minuto y vuelve. | E sigue en la sala, ve la sección actual de P y conserva lo escrito. El punto vuelve a verde. |
| S5 | **Cambio de pestaña o de aplicación.** E se va a otra pestaña o aplicación 1 minuto y vuelve. P, mientras tanto, cambia de sección. | Al volver, E ve la sección nueva. |
| S6 | **Corte de red de 10 s.** E apaga el wifi 10 s y escribe algo mientras no hay red. Luego lo enciende. | Mientras no hay red, el indicador de E dice «Reconectando…» y luego «Sin conexión». Al volver sale «Conexión recuperada.», el punto se pone verde y P recibe lo que E escribió sin red. |
| S7 | **Wifi → datos.** En la tablet Android, E pasa del wifi a los datos móviles a mitad de clase. | Igual que S6: corte breve y vuelta sin perder lo escrito. |
| S8 | **Recarga.** E recarga la página. | E vuelve a la sala, en la sección de P, con lo escrito. |
| S9 | **Volver a abrir.** E cierra la pestaña y abre otra vez el enlace. | E entra a la misma sala, igual que en S8. |
| S10 | Corte de red en el equipo de **P** (10 s). | En la barra de P se ve «Reconectando…» y luego verde. E sigue viendo el tablero, y lo que haga P al volver le llega. |
| S11 | P cierra la sala, con su confirmación. | E ve en el momento «Tu profe cerró la clase». El enlace ya no abre el tablero. |

## Guion de prácticas y tareas (celular)

| # | Paso | Resultado esperado |
|---|---|---|
| C1 | E abre una práctica, responde 2 preguntas, cierra la pestaña y la abre de nuevo. | La tarjeta dice «Te quedaste aquí: Ejercicio a de b · Pregunta c de d». «Continuar» vuelve a esa misma pregunta (AUD3-01). |
| C2 | E responde mal a propósito, por ejemplo «Tengo empanadas hoy» donde va «¿Tiene empanadas hoy?». | El aviso explica el tipo de error, no solo «Casi» (AUD3-02). |
| C3 | **Bloqueo** del celular 1 minuto en medio de la práctica. | Al desbloquearlo, la práctica sigue en la misma pregunta y conserva lo escrito sin comprobar. |
| C4 | **Micrófono: permitir.** E graba su audio en la entrega y entrega. | El audio queda grabado y llega con la tarea. P lo escucha en el panel. |
| C5 | **Micrófono: negar.** E niega el permiso del micrófono. | Sale «Permite el micrófono para grabar.» y E puede entregar sin audio. |
| C6 | **Audio que no sube.** E apaga la red justo al entregar con audio y luego recarga. | Al recargar, la práctica muestra «Falta tu grabación» con «Reintentar el audio». Con red, el audio sube (AUD3-04). |
| C7 | **Wifi → datos** durante la entrega. | La entrega termina, o sale un aviso claro para reintentar. Nada se pierde sin avisar. |

## Matriz

Marquen OK, Falla o N/A en cada casilla.

**Sala en vivo** (S1–S11), en el equipo de E:

| Paso | Windows · Chrome | Windows · Edge | Mac · Safari | iPad · Safari | Tablet Android · Chrome |
|---|---|---|---|---|---|
| S1 | | | | | |
| S2 | | | | | |
| S3 | | | | | |
| S4 | | | | | |
| S5 | | | | | |
| S6 | | | | | |
| S7 | N/A | N/A | N/A | si tiene datos | |
| S8 | | | | | |
| S9 | | | | | |
| S10 (equipo de P) | | | | | |
| S11 | | | | | |

**Prácticas** (C1–C7), en el celular de E:

| Paso | Android · Chrome | Android · Samsung Internet | iPhone · Safari |
|---|---|---|---|
| C1 | | | |
| C2 | | | |
| C3 | | | |
| C4 | | | |
| C5 | | | |
| C6 | | | |
| C7 | | | |

## Matriz de la cuarta auditoría (AUD4-19): diez parejas de equipos

Cada pareja hace las once comprobaciones de la auditoría. P = profe, E = estudiante. Las comprobaciones se
apoyan en el guion de la sala: 1 = abrir la sala, 2 = S1, 3 = vista inicial (sin barras de desplazamiento
laterales ni botones fuera de la pantalla), 4 = S2, 5 = S3, 6 = P y E escriben a la vez en campos distintos,
7 = girar la tablet (solo si hay tablet), 8 = S8, 9 = S6 o S10, 10 = S9, 11 = S11.
Marquen ✓, ✗ o «n/a» (por ejemplo, 7 cuando no hay tablet).

| # | P | E | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M1 | PC Chrome | PC Chrome | | | | | | | n/a | | | | |
| M2 | PC Chrome | PC Edge | | | | | | | n/a | | | | |
| M3 | PC Chrome | PC Firefox | | | | | | | n/a | | | | |
| M4 | PC Chrome | iPad Safari | | | | | | | | | | | |
| M5 | PC Chrome | Tablet Android Chrome | | | | | | | | | | | |
| M6 | PC Edge | iPad Safari | | | | | | | | | | | |
| M7 | Mac Safari | PC Chrome | | | | | | | n/a | | | | |
| M8 | Mac Safari | Tablet Android | | | | | | | | | | | |
| M9 | Tablet Android | PC | | | | | | | | | | | |
| M10 | iPad | PC | | | | | | | | | | | |

**Lo que ya está comprobado sin equipos** (Chromium en este repositorio; Chromium, Firefox y WebKit en el
workflow «Sala en vivo (navegadores)»), en `tests/e2e/sala_vivo_navegador.py`: 1, 2, 4, 5, 8, 9, 10 y 11, más que
al recuperar la red el profe sigue en su sección, el estudiante conserva lo escrito y la sala no duplica a nadie
(dos presencias, no tres). Quedan solo para equipos: 3 en pantallas reales, 6 con dos personas, 7 (girar) y todo
lo que depende de Safari de verdad, de Edge y de Android.

## Matriz de la quinta auditoría (AUD5-13): diez parejas, once pasos

Estado: **pendiente**, porque necesita equipos físicos y dos personas. Nada de esta matriz está aprobado todavía.
Son las parejas y los pasos que pide la auditoría, en su orden. P = profe, E = estudiante.
Pasos: 1 = P abre una sala · 2 = E entra con el enlace (S1) · 3 = P cambia de sección (S2) · 4 = P y E escriben a la
vez, cada uno en su campo · 5 = E escribe «ñ ç ã ¿» (S3) · 6 = girar la tablet (n/a si no hay tablet) · 7 = E recarga
(S8) · 8 = cortar la red de E 10 s (S6) · 9 = volver la red: el punto se pone verde y llega lo escrito sin red ·
10 = seguir la actividad: P cambia de sección y E la ve · 11 = P cierra la sala (S11).
Marquen ✓, ✗ (con nota) o n/a.

| # | P | E | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Q1 | Windows Chrome | Android Chrome | | | | | | n/a | | | | | |
| Q2 | Windows Edge | iPad Safari | | | | | | | | | | | |
| Q3 | Windows Chrome | iPhone Safari | | | | | | n/a | | | | | |
| Q4 | Mac Safari | Android Chrome | | | | | | n/a | | | | | |
| Q5 | Mac Chrome | Windows Edge | | | | | | n/a | | | | | |
| Q6 | Windows Chrome | Tablet Samsung | | | | | | | | | | | |
| Q7 | Tablet Samsung | Windows Chrome | | | | | | | | | | | |
| Q8 | iPad Safari | Windows Chrome | | | | | | | | | | | |
| Q9 | Windows Firefox | Android Chrome | | | | | | n/a | | | | | |
| Q10 | Mac Safari | iPad Safari | | | | | | | | | | | |

Ojo con Q1, Q3, Q4 y Q9: el estudiante entra desde un **celular**, y los tableros en vivo se pensaron para
computador o tablet (Arley, 20-dic). Se puede hacer la prueba para ver que la sala no se rompe, pero si el tablero
se ve apretado en el celular eso no es una falla nueva, es la decisión de diseño.

**Lo que ya está automatizado** (Chromium en este contenedor; Chromium, Firefox y WebKit en el workflow «Sala en
vivo (navegadores)»): pasos 1, 2, 3, 5, 7, 8, 9, 10 y 11 en `tests/e2e/sala_vivo_navegador.py`, y el paso 4 con
diez estudiantes a la vez en `tests/e2e/sala_varios_navegador.py` (AUD5-14). Solo en equipos: el paso 6, las
pantallas táctiles reales, Safari de iPhone y iPad, Edge, Samsung y la red real.

## Qué no se puede validar sin equipos (y por qué)

- **Safari real (Mac, iPad, iPhone).** WebKit en Linux no reproduce estas tres cosas:
  - que iOS congele las pestañas en segundo plano;
  - la caché de páginas al volver atrás;
  - el permiso de micrófono de iOS y su formato de audio (mp4/aac).
- **Chrome y Edge en Windows, Chrome en Android y Samsung Internet.** En las pruebas solo hay Chromium en Linux,
  y Samsung Internet no tiene motor de pruebas.
- **La red real.** Las pruebas sí cubren el corte y la vuelta de la conexión, porque el SDK de prueba ahora
  simula la desconexión y las escrituras en espera (S6 automatizado en `tests/e2e/sala_vivo_navegador.py`).
  No cubren:
  - la latencia real;
  - el cambio de wifi a datos;
  - el `onDisconnect` del SDK verdadero de Firebase.
- **Suspender o bloquear el equipo.** No existe en un navegador automatizado.
- **El micrófono de verdad.** Las pruebas usan un micrófono falso de Chromium.

Cuando hagan la sesión, guarden esta hoja con las casillas marcadas, por ejemplo como foto o como copia del
archivo, y anoten cada «Falla» con el equipo, el paso y lo que se vio. Con eso se abre el arreglo.
