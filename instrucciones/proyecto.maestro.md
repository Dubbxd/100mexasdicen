Actúa como un senior full-stack engineer especializado en aplicaciones web en tiempo real, arquitectura escalable, UI/UX moderna y desarrollo de juegos interactivos para navegador.

Estamos construyendo una webapp/PWA llamada provisionalmente “La Encuesta Dice”, un mini juego de encuestas populares inspirado en dinámicas tipo game show, pero sin utilizar nombres, logos, música, diseño visual exacto, frases registradas ni assets de programas existentes como “100 mexicanos dijeron” o “Family Feud”.

El objetivo es crear una plataforma web en tiempo real donde un host/conductor pueda crear una partida, dos equipos puedan conectarse desde sus dispositivos, y una pantalla pública pueda mostrar el tablero principal del juego.

El sistema debe tener tres experiencias principales:

1. Host privado:
- El conductor ve todas las respuestas correctas.
- Puede iniciar rondas.
- Puede revelar respuestas.
- Puede asignar strikes.
- Puede controlar el robo.
- Puede sumar puntos.
- Puede avanzar a la siguiente ronda.
- Puede iniciar ronda final.
- Puede controlar sonidos, temporizadores y estado general del juego.

2. Jugadores/equipos:
- Los jugadores entran por código o QR.
- Eligen o son asignados a un equipo.
- Pueden presionar buzzer.
- Pueden enviar respuestas.
- Ven su turno, puntaje y estado del juego.
- No deben ver respuestas ocultas ni controles privados.

3. Pantalla pública/display:
- Vista para proyectar en TV o pantalla grande.
- Muestra pregunta actual, tablero, respuestas ocultas/reveladas, puntaje, strikes, ronda, temporizador y ganador.
- No debe permitir acciones administrativas.

Stack técnico recomendado:
- Frontend: Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui, Zustand, Framer Motion.
- Backend: NestJS o Node.js con Express, TypeScript, Socket.io, Prisma ORM.
- Base de datos: PostgreSQL.
- Tiempo real: Socket.io.
- Estado temporal/opcional: Redis.
- Validación: Zod o class-validator.
- Autenticación: JWT para host/admin. Jugadores pueden entrar como invitados usando gameCode.
- PWA: preparar estructura para instalarse en móvil.

Principios importantes:
- El servidor es la fuente de verdad.
- El frontend nunca debe calcular puntajes finales de forma autoritativa.
- El buzzer debe resolverse en backend con timestamp del servidor.
- El host tiene permisos especiales.
- Los jugadores no pueden revelar respuestas, modificar puntos ni iniciar rondas.
- La pantalla pública solo escucha eventos.
- Toda acción importante debe generar un game_event para auditoría.
- El juego debe soportar reconexión básica.
- El sistema debe estar pensado para jugarse en celular, tablet y desktop.
- Diseño moderno, responsivo, con estética de game show original: oscuro, luces, tarjetas grandes, animaciones, sonido y experiencia visual llamativa.

Estados principales del juego:
- waiting_room
- ready
- faceoff
- team_control
- steal_attempt
- round_summary
- fast_money
- finished
- paused

Reglas principales:
- Dos equipos.
- Cada ronda tiene una pregunta con varias respuestas ocultas.
- Cada respuesta tiene puntos.
- El equipo que gana el cara a cara toma control.
- Si el equipo responde correctamente, se revela respuesta y se acumulan puntos de tablero.
- Si falla, recibe strike.
- Con 3 strikes, el equipo contrario puede robar.
- Si el equipo contrario acierta una respuesta faltante, roba los puntos de la ronda.
- Si falla, el equipo original conserva los puntos.
- Algunas rondas pueden tener multiplicador 1x, 2x o 3x.
- Al final, el equipo ganador puede jugar ronda rápida con 2 jugadores.
- En ronda rápida, dos jugadores responden 5 preguntas, buscando llegar a 200 puntos combinados.
- El segundo jugador no puede repetir respuestas del primero.

Entregables esperados:
- Código limpio.
- Tipado fuerte.
- Componentes reutilizables.
- Separación clara entre frontend, backend, sockets y base de datos.
- Comentarios útiles donde haya lógica compleja.
- Evitar hardcoding innecesario.
- Incluir seed data para probar.
- Incluir instrucciones para correr el proyecto localmente.

No uses marcas registradas, assets oficiales ni nombres protegidos del programa original. Todo debe sentirse original y propio.