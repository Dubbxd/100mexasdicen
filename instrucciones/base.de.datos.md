Actúa como database architect especializado en PostgreSQL y Prisma ORM.

Tu tarea es crear el modelo de datos completo para la app “La Encuesta Dice”.

La app permite:
- Crear partidas.
- Crear equipos.
- Unir jugadores.
- Crear bancos de preguntas.
- Crear preguntas.
- Crear respuestas con puntos.
- Manejar aliases de respuestas.
- Manejar rondas.
- Registrar respuestas reveladas.
- Registrar respuestas enviadas por jugadores.
- Registrar buzzers.
- Manejar ronda rápida.
- Guardar eventos de auditoría.

Crea un schema.prisma completo con los siguientes modelos mínimos:

User
QuestionBank
Question
QuestionAnswer
Game
Team
Player
GameRound
RoundRevealedAnswer
PlayerAnswer
Buzzer
FastMoneyRound
FastMoneyAnswer
GameEvent

Requisitos:
- Usar UUID como primary key.
- Usar relaciones correctas.
- Usar cascade delete donde tenga sentido.
- Agregar createdAt y updatedAt donde aplique.
- Agregar enums para:
  - UserRole
  - GameStatus
  - RoundStatus
  - PlayerStatus
  - GameMode
  - GameEventType
- Guardar settings de Game como JSON.
- Guardar aliases de QuestionAnswer como JSON.
- Crear índices útiles:
  - gameCode unique
  - questionId
  - gameId
  - roundId
  - playerId
  - teamId
- Preparar seed.ts con datos de prueba:
  - 1 usuario host
  - 1 banco de preguntas
  - mínimo 10 preguntas
  - cada pregunta con 5 a 8 respuestas
  - respuestas con aliases
  - puntos realistas que sumen aproximadamente 100

También genera:
- Comandos de migración.
- Explicación corta de cada modelo.
- Ejemplos de consultas Prisma para:
  - Crear partida
  - Obtener partida por código
  - Cargar pregunta con respuestas
  - Registrar buzzer
  - Registrar respuesta revelada
  - Sumar puntos a un equipo

Importante:
El servidor será la fuente de verdad. Diseña la base de datos para soportar auditoría y reconstrucción de una partida usando GameEvent.