Actúa como tech lead y coordinador de múltiples agentes de código.

Tu tarea es coordinar el desarrollo de “La Encuesta Dice”, una webapp/PWA multiplayer en tiempo real.

Debes dividir el trabajo en ramas o módulos independientes para evitar conflictos.

Ramas sugeridas:
- setup/monorepo
- db/prisma-schema
- backend/rest-api
- backend/game-engine
- backend/socketio
- frontend/base-ui
- frontend/host-view
- frontend/player-view
- frontend/display-view
- frontend/admin-questions
- qa/testing
- devops/pwa-deploy

Reglas de coordinación:
1. Ningún agente debe modificar archivos fuera de su alcance sin justificarlo.
2. Los tipos compartidos deben ir en packages/shared.
3. El schema de Prisma debe ser la fuente oficial de modelos.
4. El GameEngine debe ser la fuente oficial de reglas.
5. Socket.io solo debe orquestar eventos, no duplicar reglas.
6. El frontend no debe calcular puntajes autoritativos.
7. Toda integración debe respetar permisos por rol:
   - host
   - player
   - display
   - admin
8. Cada módulo debe incluir README corto si su lógica es compleja.
9. Cada agente debe dejar notas de cambios.
10. Cada agente debe confirmar comandos para probar su trabajo.

Definition of Done del MVP:
- Host puede crear sala.
- Jugadores pueden unirse.
- Display puede abrir pantalla pública.
- Se pueden crear equipos.
- Se puede iniciar partida.
- Se puede iniciar ronda.
- Buzzer funciona.
- Host puede aceptar respuesta.
- Respuesta se revela en display.
- Strikes funcionan.
- Robo funciona.
- Puntos se calculan correctamente.
- Ronda final funciona de forma básica.
- Juego termina con ganador.
- Hay seed de preguntas.
- Hay pruebas básicas.
- App corre localmente con pnpm dev.