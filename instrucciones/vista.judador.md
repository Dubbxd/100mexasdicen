Actúa como frontend engineer especializado en mobile-first UX y experiencias multiplayer.

Tu tarea es construir la vista del jugador en:

/play/[code]

Objetivo:
Que un jugador pueda unirse a una partida, seleccionar equipo, esperar turno, presionar buzzer y enviar respuestas.

Flujo:
1. El jugador abre /play/[code].
2. Ingresa nombre.
3. Selecciona equipo o queda en espera.
4. Entra al lobby.
5. Espera a que el host inicie.
6. Durante cara a cara, si está habilitado, ve botón de buzzer.
7. Si gana buzzer o tiene turno, puede enviar respuesta.
8. Si no es su turno, solo ve estado del juego.
9. En ronda rápida, si fue seleccionado, responde preguntas con timer.

Pantallas/estados:
- Joining
- Lobby
- Waiting
- Faceoff
- BuzzerReady
- Answering
- TeamTurn
- StealAttempt
- FastMoney
- GameFinished

Componentes:
- JoinPlayerForm
- TeamSelector
- PlayerLobby
- MobileScoreBoard
- BuzzerButton
- AnswerInput
- TurnStatusCard
- StrikeIndicator
- FastMoneyPlayerForm
- ConnectionStatus

Reglas:
- El jugador no puede ver respuestas ocultas.
- El jugador no puede modificar puntos.
- El jugador no puede revelar respuestas.
- El botón de buzzer debe ser grande y fácil de presionar.
- Si otro jugador ganó el buzzer, bloquear el botón.
- Si no es su turno, bloquear input.
- Mostrar mensajes claros:
  - “Espera tu turno”
  - “Presiona para responder”
  - “Tu equipo está jugando”
  - “Oportunidad de robo”
  - “Respuesta enviada al conductor”
  - “Conexión perdida, intentando reconectar”

Diseño:
- Mobile first.
- Botones grandes.
- Pocas distracciones.
- Vibración opcional si el navegador lo permite.
- UI clara y rápida.