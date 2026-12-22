# Validación técnica del 22 de diciembre de 2026

Respuesta a la parte técnica de la auditoría de Arley del 22-dic (§4.1, §4.2, §4.3 y §5). Commit 27b707b.

## 1. Hallazgos comprobados y corregidos

| Hallazgo | Qué se comprobó | Qué se cambió |
| --- | --- | --- |
| §4.1 Instrucción duplicada | Cierto, y no solo en portugués: en los ítems de ordenar con pista arriba, `practica.js` pintaba el mismo texto dos veces. Afectaba a 47 ítems de 21 prácticas, en las tres lenguas. | Se pinta una sola vez. `tests/e2e/recorrer.py` falla si una tarjeta repite un texto (falló antes del arreglo y pasa después). |
| §4.2 Controles en español | «Reiniciar página», «Anterior», «Siguiente» y la barra de la sala son mandos de quien conduce. En una sala, el estudiante no los ve. La regla del proyecto dice que los mandos del profe van en español. Quien sí los leía en español sin ser profe era el visitante de la clase gratuita. | Sin cuenta de profe, esos mandos y la barra («Entrar como profe para abrir una sala», «Ocultar la barra de la sala») salen en la lengua del tablero (ES/EN/PT). Con cuenta de profe siguen en español. |
| §4.2 Tablero en español, práctica en portugués | Cierto: la práctica usaba la lengua guardada de otra vez y no sabía en qué lengua estaba el tablero. | El enlace de la misión lleva la lengua del tablero (`?l=`) y la práctica la respeta. El selector ES/EN/PT de la práctica sigue sirviendo. |
| §4.3 Retroalimentación ante errores | Decisión de Arley: «Pista solo en la clase gratuita». | En la clase gratuita (sin profe) aparece una pista corta, flotante, que no mueve nada, y se puede volver a intentar. En los demás tableros y en las salas sigue solo el color. La pista es general («Inténtalo otra vez. Lee de nuevo la instrucción.»); el motor acepta una pista propia por ejercicio (`data-pista`, `data-pista-en`, `data-pista-pt`), que habría que escribir dentro del tablero. |
| Señal además del color | Arley eligió «Color y un icono dentro», lo vio en uso y lo retiró el mismo día: no le gustan el visto ni la equis en los ejercicios de los tableros. | Se quitaron. Al comprobar solo cambia el color (verde o rojo) y nada se mueve. El resultado en texto para lectores de pantalla, que no se ve, se conserva. |

## 2. Funciones de §5: qué está probado y cómo

«Simulado» quiere decir: navegador real (Chrome, y Firefox y WebKit donde se indica) contra un servidor de pruebas que imita a Firebase con las reglas reales de `database.rules.json`. No es una cuenta real ni un aparato físico.

| Función | Criterio | Simulado | Con cuentas y equipos reales |
| --- | --- | --- | --- |
| Inicio de sesión | Acceso y sesión al recargar | Pasa (`entrar_*_navegador.py`, `acceso_navegador.py`) | Falta: Google en Safari, iPhone y vista web de Instagram |
| Asignar tablero | El estudiante recibe el elegido | Pasa (`aud6_navegador.py`, 22 pruebas) | Falta |
| Cambiar tablero | La nueva selección sustituye a la anterior | Pasa (`aud6_navegador.py`, incluye dos equipos a la vez: gana el último) | Falta |
| Sala en vivo | Los dos ven la misma actividad | Pasa en Chrome, Firefox y WebKit (`sala_ensayo_navegador.py`, 15 pruebas; `clase_completa_navegador.py`, clase de 11 páginas) | Falta |
| Reconexión | Se recupera sección y estado | Pasa (cortes de red, recargas, giro de tablet, entrada tardía) | Falta: cortar la red de verdad una vez |
| Entrega de tareas | El profe recibe las respuestas completas | Pasa (`tareas_navegador.py`, `entrega_audio_navegador.py`) | Falta: audio grabado en Safari real |
| Progreso | Resultados del estudiante correcto | Pasa (`avance_navegador.py`, `progreso.test.mjs`, `dispositivo-compartido.test.mjs`) | Falta |
| Tablet y computador | Controles accesibles | Pasa en tamaños simulados (1024×768, 1366×650, 1920×880) | Falta: iPad y tablet Android físicos |
| Safari, Chrome y Firefox | Funcionamiento equivalente | Chrome completo; Firefox y WebKit solo en la sala | Falta: Safari real (WebKit de pruebas no es Safari) y Edge |

Además, en esta ronda: 219 pruebas de `node --test`, la batería de navegador de la publicación y `herramientas/verificar.py`, todas en verde.

## 3. Lo que solo se puede cerrar con Arley

1. Una clase de prueba con dos aparatos y dos cuentas reales (uno de ellos iPad con Safari), siguiendo `docs/auditoria/equipos-reales.md`: entrar, asignar, cambiar el tablero, abrir sala, responder, cortar la red una vez, entregar la tarea y mirar el progreso.
2. Desde la nube no se llega a Firebase: el tablero de muestra publicado solo se puede mirar en el Chrome de Arley.

## 4. Observación

La prueba de sala en WebKit falló una vez en esta publicación con «TypeError: Load failed» (una petición al servidor de pruebas cortada por una recarga, propia del simulador) y pasó al repetirla. Las 15 pruebas de sala pasaron en las dos ejecuciones.
