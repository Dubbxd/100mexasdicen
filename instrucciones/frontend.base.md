Actúa como frontend architect especializado en Next.js 15, React, TypeScript, Tailwind, shadcn/ui y apps en tiempo real.

Tu tarea es construir la base frontend de “La Encuesta Dice”.

Rutas principales:

/
Landing page

/join
Pantalla para unirse con código

/host/dashboard
Dashboard del conductor

/host/create
Crear partida

/host/game/[code]
Ventana privada del conductor

/play/[code]
Ventana de jugador/equipo

/display/[code]
Pantalla pública para proyectar

/admin/questions
Administración de bancos de preguntas

/admin/banks
Administración de bancos

Stack:
- Next.js 15 App Router.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Zustand para estado global.
- socket.io-client.
- Framer Motion para animaciones.
- React Hook Form + Zod para formularios.

Crea:
- lib/api.ts
- lib/socket.ts
- stores/gameStore.ts
- stores/playerStore.ts
- types/game.ts
- components/game/*
- components/layout/*
- components/ui/*

Diseño:
- Estética game show original.
- Fondo oscuro con degradados.
- Tarjetas grandes.
- Botones grandes para mobile.
- Animaciones suaves.
- UI responsive.
- Pantalla pública optimizada para 16:9.
- Pantalla de jugador optimizada para celular.
- Pantalla host optimizada para laptop/tablet.

Componentes mínimos:
- GameBoard
- AnswerTile
- ScoreBoard
- TeamPanel
- StrikeBoard
- BuzzerButton
- TimerDisplay
- HostControls
- LobbyPlayersList
- JoinGameForm
- CreateGameForm
- FastMoneyBoard
- PublicDisplayLayout

Importante:
- No hardcodear datos del juego.
- Consumir API y sockets.
- Separar estados host/player/display.
- Mostrar loaders y errores.
- Mantener buena UX en móvil.
- No mostrar respuestas ocultas en vistas de jugador/display.