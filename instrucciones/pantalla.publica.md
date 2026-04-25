Actúa como frontend engineer especializado en interfaces para pantallas grandes, eventos y visualización en vivo.

Tu tarea es construir la pantalla pública del juego en:

/display/[code]

Esta pantalla se usará en una TV, proyector o streaming.

Debe mostrar:
- Nombre del juego.
- Código de sala o QR en lobby.
- Equipos.
- Puntajes.
- Pregunta actual.
- Tablero de respuestas.
- Respuestas ocultas.
- Respuestas reveladas.
- Puntos por respuesta cuando se revela.
- Strikes.
- Equipo en turno.
- Estado de robo.
- Temporizador.
- Ganador de ronda.
- Ganador final.
- Ronda rápida.

Estados:
1. LobbyDisplay:
- QR para unirse.
- Código de sala.
- Jugadores conectados.
- Esperando host.

2. GameDisplay:
- Pregunta.
- Tablero.
- Puntajes.
- Strikes.
- Equipo activo.

3. RevealAnimation:
- Animación al revelar respuesta.
- Sonido opcional.

4. StrikeAnimation:
- Mostrar X grande.
- Sonido de error.

5. StealDisplay:
- Mensaje “Oportunidad de robo”.
- Equipo que intenta robar.

6. RoundSummary:
- Puntos ganados.
- Equipo ganador de ronda.

7. FastMoneyDisplay:
- Preguntas.
- Respuestas ocultas.
- Revelación de puntos uno por uno.
- Total acumulado.
- Meta 200.

8. WinnerDisplay:
- Ganador.
- Confetti.
- Resultado final.

Reglas:
- Esta pantalla no puede ejecutar acciones.
- Solo escucha sockets.
- No debe mostrar respuestas no reveladas, excepto en modo host, que no aplica aquí.
- Debe verse bien en 1920x1080.
- Debe ser responsiva para pantallas grandes.
- Usar animaciones con Framer Motion.
- Usar sonidos desde assets locales, pero sin copiar sonidos oficiales de programas existentes.

Diseño:
- Game show original.
- Fondo oscuro.
- Iluminación tipo escenario.
- Tarjetas grandes.
- Tipografía grande.
- Contraste alto.
- Animaciones fluidas.