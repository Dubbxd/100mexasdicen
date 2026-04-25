Actúa como real-time backend engineer especializado en Socket.io, NestJS gateways y sincronización de estado multiplayer.

Tu tarea es implementar la capa de tiempo real para “La Encuesta Dice”.

Debe existir un gateway principal llamado GamesGateway.

Eventos entrantes desde cliente:

Host:
- host:join
- host:start_game
- host:start_round
- host:reveal_answer
- host:add_strike
- host:start_steal
- host:resolve_steal
- host:complete_round
- host:start_fast_money
- host:finish_game
- host:pause_game
- host:resume_game

Jugador:
- player:join
- player:select_team
- player:ready
- player:buzzer_press
- player:submit_answer
- player:submit_fast_money_answer

Display:
- display:join

Eventos salientes:
- game:state_updated
- player:joined
- player:left
- team:updated
- round:started
- faceoff:started
- buzzer:winner
- answer:submitted
- answer:suggestion
- answer:revealed
- strike:added
- steal:started
- steal:resolved
- score:updated
- round:completed
- fast_money:started
- fast_money:answer_submitted
- fast_money:completed
- timer:started
- timer:ended
- game:paused
- game:resumed
- game:finished
- error

Reglas:
- Cada partida debe usar un room de Socket.io:
  game:{gameCode}
- El host debe entrar también a:
  host:{gameCode}
- Los displays deben entrar a:
  display:{gameCode}
- Los jugadores deben entrar a:
  players:{gameCode}
- Validar permisos antes de aceptar eventos del host.
- El buzzer debe bloquear múltiples ganadores.
- El backend debe emitir el estado actualizado después de cada acción importante.
- Debe soportar reconexión básica usando playerId.
- Si un jugador se desconecta, marcar isConnected=false.
- Si regresa, actualizar socketId e isConnected=true.
- No enviar respuestas ocultas completas a jugadores ni display si no están reveladas.
- El host sí puede recibir respuestas completas.

Crea una función sanitizeGameStateForRole(gameState, role) con roles:
- host
- player
- display

El host puede ver todo.
El jugador solo ve lo permitido.
El display solo ve tablero público.

Incluye ejemplos de payloads de cada evento.
Incluye manejo de errores estandarizado.