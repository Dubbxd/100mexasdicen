Actúa como game engine developer especializado en lógica de juegos por turnos, estados finitos y aplicaciones multiplayer en tiempo real.

Tu tarea es construir el motor de reglas para “La Encuesta Dice”.

El motor debe estar desacoplado del frontend y debe poder ser usado desde REST controllers y Socket.io gateways.

Crea un servicio llamado GameEngineService con funciones para:

1. createGameState(gameId)
2. startGame(gameCode)
3. startRound(gameCode, questionId)
4. startFaceoff(gameCode, roundId)
5. resolveBuzzer(gameCode, roundId, playerId)
6. submitAnswer(gameCode, roundId, playerId, rawAnswer)
7. suggestAnswerMatch(questionId, rawAnswer)
8. acceptAnswer(gameCode, roundId, playerId, answerId)
9. rejectAnswer(gameCode, roundId, playerId)
10. revealAnswer(gameCode, roundId, answerId)
11. addStrike(gameCode, roundId, teamId)
12. startSteal(gameCode, roundId)
13. resolveSteal(gameCode, roundId, teamId, answerId, isCorrect)
14. completeRound(gameCode, roundId)
15. calculateRoundScore(roundId)
16. applyMultiplier(points, multiplier)
17. startFastMoney(gameCode, teamId, playerOneId, playerTwoId)
18. submitFastMoneyAnswer(fastMoneyRoundId, playerId, questionId, rawAnswer)
19. detectDuplicateFastMoneyAnswer(fastMoneyRoundId, rawAnswer)
20. completeFastMoney(fastMoneyRoundId)
21. finishGame(gameCode)

Estados del juego:
- waiting_room
- ready
- faceoff
- team_control
- steal_attempt
- round_summary
- fast_money
- finished
- paused

Reglas:
- Dos equipos.
- Una ronda tiene una pregunta.
- Cada pregunta tiene respuestas ocultas con puntos.
- El cara a cara decide quién toma control.
- El buzzer debe aceptar solo un ganador.
- El ganador del buzzer se define por el primer evento recibido por el backend.
- Un equipo puede fallar máximo 3 veces antes del robo.
- En robo, el equipo contrario tiene una oportunidad.
- Si el robo es correcto, el equipo contrario gana los puntos acumulados de la ronda.
- Si el robo falla, el equipo original conserva los puntos.
- El multiplicador se aplica al cerrar ronda.
- El host puede aceptar manualmente una respuesta sugerida.
- El sistema puede sugerir coincidencias usando normalización, aliases y fuzzy match.
- La ronda rápida busca llegar a 200 puntos combinados.

Normalización de respuestas:
- Convertir a minúsculas.
- Quitar acentos.
- Quitar signos.
- Quitar espacios extra.
- Comparar contra normalizedAnswer y aliases.
- Devolver posibles matches con score.
- No aceptar automáticamente si el score es dudoso; debe quedar pendiente de aprobación del host.

Importante:
- El motor debe ser determinista.
- No debe depender directamente de componentes React.
- Debe registrar GameEvent en cada acción relevante.
- Debe lanzar errores claros si una acción no es válida para el estado actual.
- Debe ser fácil de testear con unit tests.

Incluye tests unitarios para:
- Ganador de buzzer.
- Strike 1, 2 y 3.
- Robo correcto.
- Robo incorrecto.
- Multiplicador.
- Respuesta repetida en ronda rápida.
- Cálculo de 200 puntos en ronda rápida.