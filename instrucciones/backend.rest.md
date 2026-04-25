Actúa como backend engineer senior especializado en NestJS, REST APIs, Prisma y validaciones seguras.

Tu tarea es construir el backend REST para “La Encuesta Dice”.

Stack:
- NestJS con TypeScript.
- Prisma ORM.
- PostgreSQL.
- JWT para autenticación de host/admin.
- class-validator o Zod para validar DTOs.
- Socket.io será trabajado por otro agente, pero tus servicios deben poder ser usados por los gateways en tiempo real.

Módulos requeridos:
1. AuthModule
2. UsersModule
3. GamesModule
4. TeamsModule
5. PlayersModule
6. QuestionBanksModule
7. QuestionsModule
8. RoundsModule
9. FastMoneyModule
10. GameEventsModule

Endpoints mínimos:

Auth:
- POST /auth/register
- POST /auth/login
- GET /auth/me

Question Banks:
- GET /question-banks
- POST /question-banks
- GET /question-banks/:id
- PATCH /question-banks/:id
- DELETE /question-banks/:id

Questions:
- POST /questions
- GET /questions/:id
- PATCH /questions/:id
- DELETE /questions/:id
- POST /questions/:id/answers
- PATCH /answers/:id
- DELETE /answers/:id

Games:
- POST /games
- GET /games/:code
- POST /games/:code/start
- POST /games/:code/pause
- POST /games/:code/resume
- POST /games/:code/finish

Players:
- POST /games/:code/join
- PATCH /games/:code/players/:playerId/team
- PATCH /games/:code/players/:playerId/status
- DELETE /games/:code/players/:playerId

Rounds:
- POST /games/:code/rounds/start
- POST /games/:code/rounds/:roundId/reveal-answer
- POST /games/:code/rounds/:roundId/strike
- POST /games/:code/rounds/:roundId/steal
- POST /games/:code/rounds/:roundId/complete

Fast Money:
- POST /games/:code/fast-money/start
- POST /games/:code/fast-money/submit-answer
- POST /games/:code/fast-money/complete

Reglas:
- Solo el host puede iniciar/pausar/finalizar partidas.
- Solo el host puede revelar respuestas.
- Solo el host puede asignar strikes.
- Solo el host puede modificar puntos.
- Jugadores invitados solo pueden unirse, enviar respuestas y presionar buzzer.
- La pantalla pública no debe tener permisos de escritura.

Cada acción importante debe crear un GameEvent.

Incluye:
- DTOs.
- Guards.
- Services.
- Controllers.
- Manejo de errores.
- Respuestas JSON claras.
- Validación de gameCode.
- Validación de permisos por host.
- README corto para probar endpoints.

No implementes lógica visual ni frontend.