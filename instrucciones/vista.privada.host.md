Actúa como senior frontend engineer especializado en paneles de control en tiempo real.

Tu tarea es construir la vista privada del host en:

/host/game/[code]

Esta vista es el centro de control del juego.

Debe mostrar:

1. Header de partida:
- Nombre del juego.
- Código de sala.
- Estado actual.
- Botón copiar link.
- Botón abrir display.
- Botón pausar/reanudar.
- Botón terminar juego.

2. Equipos:
- Equipo A con puntaje.
- Equipo B con puntaje.
- Jugadores conectados.
- Equipo con control actual.
- Strikes actuales.

3. Pregunta actual:
- Texto de pregunta.
- Número de ronda.
- Multiplicador.
- Estado de ronda.

4. Respuestas correctas:
- Lista completa de respuestas.
- Puntos.
- Estado: oculta/revelada.
- Botón revelar.
- Botón aceptar como respuesta.
- Aliases opcionales.

5. Control de respuestas:
- Mostrar respuesta enviada por jugador.
- Mostrar match sugerido.
- Botones:
  - Aceptar
  - Rechazar
  - Marcar strike
  - Asignar manualmente a respuesta
  - Crear respuesta manual temporal

6. Controles de ronda:
- Iniciar cara a cara.
- Iniciar turno de equipo.
- Agregar strike.
- Iniciar robo.
- Resolver robo.
- Completar ronda.
- Siguiente ronda.

7. Controles de ronda rápida:
- Seleccionar jugador 1.
- Seleccionar jugador 2.
- Iniciar timer.
- Validar respuestas.
- Revelar puntos.
- Finalizar juego.

8. Log de eventos:
- Últimos eventos importantes.
- Jugador entró.
- Buzzer presionado.
- Respuesta enviada.
- Strike agregado.
- Puntos actualizados.

Reglas de UX:
- El host debe poder dirigir la partida sin confundirse.
- Botones peligrosos deben pedir confirmación.
- Las acciones más usadas deben estar visibles.
- Debe funcionar bien en tablet y laptop.
- Nunca ocultar al host las respuestas correctas.
- Mostrar alertas visuales cuando sea momento de robo o cuando haya 3 strikes.

No construyas pantalla de jugador ni display, solo host.