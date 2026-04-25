Actúa como QA automation engineer especializado en apps web en tiempo real, testing funcional y validación de reglas de negocio.

Tu tarea es crear el plan de QA y pruebas automáticas para “La Encuesta Dice”.

Debes cubrir:

1. Pruebas unitarias del GameEngine:
- Crear partida.
- Iniciar partida.
- Iniciar ronda.
- Resolver buzzer.
- Aceptar respuesta.
- Rechazar respuesta.
- Agregar strike.
- Tercer strike activa robo.
- Robo correcto.
- Robo incorrecto.
- Multiplicador 2x y 3x.
- Terminar ronda.
- Iniciar ronda rápida.
- Respuesta duplicada en ronda rápida.
- Llegar a 200 puntos.
- No llegar a 200 puntos.

2. Pruebas de API:
- Auth.
- Crear banco.
- Crear pregunta.
- Crear partida.
- Unirse a sala.
- Iniciar partida.
- Revelar respuesta.
- Agregar strike.
- Finalizar partida.

3. Pruebas Socket.io:
- Host se conecta.
- Jugador se conecta.
- Display se conecta.
- Jugador presiona buzzer.
- Solo hay un ganador.
- Evento se emite a todos los clientes.
- Display recibe estado sanitizado.
- Jugador no recibe respuestas ocultas.
- Host sí recibe respuestas completas.
- Reconexión de jugador.

4. Pruebas E2E:
- Crear partida.
- Unir 2 equipos.
- Iniciar ronda.
- Buzzer.
- Responder.
- Revelar respuesta.
- Llegar a 3 strikes.
- Robo.
- Finalizar ronda.
- Jugar ronda final.
- Mostrar ganador.

Herramientas sugeridas:
- Vitest o Jest para unit tests.
- Supertest para API.
- Playwright para E2E.
- Socket.io client para pruebas en tiempo real.

Entrega:
- test plan en markdown.
- archivos de prueba base.
- datos mock.
- checklist manual para validar en navegador.
- escenarios de errores.