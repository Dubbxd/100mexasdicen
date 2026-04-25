# Memoria de agentes - 100 mexas dicen

Fecha inicial: 2026-04-24

Esta memoria existe para que otros agentes puedan entender el flujo de trabajo,
las decisiones tomadas y el estado real del proyecto sin depender del contexto
de una conversacion anterior.

## Estado actual

Fase: MVP vertical conectado y validado.

Completado:
- Se revisaron todos los archivos `.md` ubicados en la raiz del proyecto.
- Se confirmo que la carpeta `instrucciones/` estaba vacia antes de crear esta
  memoria.
- Se definio `proyecto.maestro.md` como documento base.
- Se creo `AGENTS.md` como guia rapida para futuros agentes.
- Se adopto `100 mexas dicen` como nombre oficial de la app.
- Se creo el monorepo pnpm en el root actual.
- Se crearon `apps/web`, `apps/api`, `packages/shared` y `packages/database`.
- Se implemento schema Prisma inicial y migracion SQL inicial.
- Se aplico la migracion inicial en PostgreSQL remoto de Railway.
- Se cargo seed demo familiar.
- Se creo backend NestJS base con REST, GameEngine y gateway Socket.io inicial.
- Se creo frontend Next.js base con rutas host/player/display/admin.
- Se agrego PWA manifest basico.
- Se dejaron comandos `lint`, `typecheck`, `test`, `build`, `db:migrate`,
  `db:seed` y `db:verify`.
- Se conecto login host real contra `/auth/login`.
- Se conecto creacion de partida desde `/host/create`.
- Se conectaron vistas `/host/game/[code]`, `/play/[code]` y
  `/display/[code]` a Socket.io.
- Se valido un smoke test host/display/player con partida real.

No iniciado todavia:
- CRUD admin real conectado a API.
- Tests E2E y socket completos.
- Adaptador Redis para escalar sockets entre instancias.
- Deploy final.

## Documento base

Documento rector:
- `proyecto.maestro.md`

Motivo:
- Define producto completo, experiencias principales, stack, estados, reglas,
  permisos, auditoria, reconexion, entregables y restricciones legales.

## Jerarquia de instrucciones

1. `proyecto.maestro.md`
   - Vision global.
   - Reglas del juego.
   - Experiencias host/player/display.
   - Stack recomendado.
   - Restricciones legales.

2. `agente.cordinador.md`
   - Ownership por modulo.
   - Reglas para multiples agentes.
   - Definition of Done del MVP.

3. `flujo.de.trabajo.md`
   - Orden sugerido de fases:
     - Dia 1: monorepo, Prisma schema, design system, seed.
     - Dia 2: REST API, GameEngine, frontend base, admin.
     - Dia 3: Socket.io, host view, player view, display view.
     - Dia 4: integracion.
     - Dia 5: QA, PWA/deploy.

4. Documentos por dominio:
   - `arquitectura.general.md`
   - `base.de.datos.md`
   - `backend.rest.md`
   - `motor.general.md`
   - `socker.io.md`
   - `frontend.base.md`
   - `vista.privada.host.md`
   - `vista.judador.md`
   - `pantalla.publica.md`
   - `admin.md`
   - `design.md`
   - `seed.data.md`
   - `qa.testing.md`
   - `pwa.md`

## Decision de nombre

Nombre oficial para implementar:
- `100 mexas dicen`

Nota:
- Los `.md` originales usan el nombre provisional `La Encuesta Dice`.
- Ese nombre debe tratarse como historico/provisional.
- La app debe mantener identidad original y no copiar marcas, logos, frases,
  sonidos, musica, colores exactos, assets ni diseno de programas existentes.

## Decision de estructura

`arquitectura.general.md` propone un root llamado `survey-game/`.

Decision local:
- Usar `C:\Users\xsend\Documents\100mexasdicen` como root del monorepo.
- No crear una carpeta anidada `survey-game/` salvo que el usuario lo pida.

Estructura objetivo:

```text
apps/
  web/
  api/
packages/
  shared/
  database/
docker-compose.yml
README.md
.env.example
```

## Reglas globales que todos los agentes deben respetar

- Backend como fuente de verdad.
- Frontend sin calculo autoritativo de puntajes.
- Buzzer resuelto en backend con orden/timestamp del servidor.
- Host tiene permisos especiales.
- Players solo pueden unirse, elegir equipo, presionar buzzer y enviar
  respuestas permitidas.
- Display solo escucha eventos y nunca ejecuta acciones administrativas.
- No enviar respuestas ocultas completas a jugadores ni display.
- Cada accion importante crea `GameEvent`.
- Prisma schema es fuente oficial de modelos.
- GameEngine es fuente oficial de reglas.
- Socket.io no duplica reglas; solo coordina eventos y emite estado.
- Mantener separacion clara entre frontend, backend, sockets, base de datos,
  motor de juego y QA.

## Modulos y ownership sugerido

- Setup/monorepo: raiz, configs, workspace, Docker, README.
- Database: `packages/database`.
- Shared types: `packages/shared`.
- REST API: `apps/api`.
- GameEngine: servicio dentro de backend, desacoplado de controllers/gateway.
- Socket.io: gateway principal `GamesGateway`.
- Frontend base: `apps/web`, libs, stores, layout y componentes compartidos.
- Host view: `/host/game/[code]`.
- Player view: `/play/[code]`.
- Display view: `/display/[code]`.
- Admin questions: rutas `/admin/*`.
- QA: unit, API, socket y E2E.
- PWA/deploy: manifest, Dockerfiles, deploy docs, envs.

## Bitacora

### 2026-04-24 - Coordinacion inicial

Agente: Codex principal.

Cambios:
- Creado `AGENTS.md`.
- Creado `instrucciones/memoria-agentes.md`.

Decisiones:
- `proyecto.maestro.md` es el documento base.
- `100 mexas dicen` es el nombre oficial.
- El root actual del repo sera el root del monorepo.

Comandos ejecutados:
- `Get-ChildItem -Force`
- `Get-ChildItem -Recurse -Filter *.md`
- `Get-Content -Raw` sobre todos los `.md` principales.

Resultado:
- Lectura completada.
- No se inicio implementacion funcional todavia.

Siguiente paso recomendado:
- Ejecutar fase Dia 1, empezando por `arquitectura.general.md`:
  crear monorepo pnpm, `apps/web`, `apps/api`, `packages/shared`,
  `packages/database`, configs base, Docker Compose, `.env.example` y README.

### 2026-04-24 - Scaffold funcional inicial

Agente: Codex principal.

Cambios principales:
- Root:
  - Actualizados `package.json`, `pnpm-workspace.yaml`, `tsconfig.base.json`,
    `eslint.config.mjs`, `.env.example`, `docker-compose.yml`, `README.md`.
  - Creado `pnpm-lock.yaml` tras instalar dependencias.
  - Creado `.env` local ignorado por git con URLs remotas proporcionadas por el
    usuario. No copiar secretos a archivos trackeados.
- `packages/shared`:
  - Tipos y enums compartidos.
  - DTOs compartidos.
  - Normalizacion y scoring de respuestas.
  - `sanitizeGameStateForRole`.
  - Test base para normalizacion.
- `packages/database`:
  - `schema.prisma` completo con modelos requeridos.
  - Migracion inicial en `prisma/migrations/20260424203000_init/migration.sql`.
  - `seed.ts` con banco familiar original.
  - `verify.ts` para conteos de datos.
  - Scripts leen `.env` raiz con `dotenv-cli`.
- `apps/api`:
  - NestJS app base.
  - Auth REST con JWT.
  - Question banks/questions REST.
  - Games/players/rounds/fast-money/events REST.
  - `GameEngineService` inicial.
  - `GamesGateway` Socket.io inicial.
  - Dev script carga `../../.env` y apunta al entrypoint emitido del monorepo.
- `apps/web`:
  - Next.js 15 App Router.
  - Tailwind config y estilos base.
  - Rutas:
    - `/`
    - `/join`
    - `/host/dashboard`
    - `/host/create`
    - `/host/game/[code]`
    - `/play/[code]`
    - `/display/[code]`
    - `/admin/banks`
    - `/admin/questions`
  - Componentes base del juego.
  - Stores Zustand.
  - API/socket helpers.
  - Manifest PWA basico.

Base de datos:
- Se uso PostgreSQL remoto de Railway proporcionado por el usuario.
- Se uso Redis remoto de Railway en `.env`, aunque todavia no hay logica Redis.
- `pnpm db:migrate` aplica Prisma migrations con `migrate deploy`.
- `pnpm db:verify` confirmo:
  - users: 1
  - banks: 1
  - questions: 31
  - answers: 186

Problemas encontrados y resueltos:
- `rg` no estaba disponible por permisos, se uso PowerShell.
- `corepack pnpm` requirio permisos elevados en este entorno.
- `migrate dev` quedo colgado contra Railway; se detuvieron procesos locales
  Prisma colgados y se cambio a migracion SQL + `migrate deploy`.
- La migracion SQL generada tenia BOM; se reescribio como UTF-8 sin BOM y se
  marco el intento fallido como rolled back antes de aplicar de nuevo.
- Nest no podia resolver DI tras `eslint --fix` porque algunos providers se
  habian convertido en `import type`; se restauraron imports runtime y se apago
  la regla `consistent-type-imports`.
- API necesitaba consumir packages compilados desde `dist`; se ajustaron
  package exports y scripts dev.
- Next dev quedo con cache vieja tras cambiar packages compartidos; se reinicio
  el servidor web.

Validacion ejecutada:
- `pnpm db:generate` paso.
- `pnpm db:migrate` paso, sin migraciones pendientes despues de aplicar init.
- `pnpm db:seed` paso.
- `pnpm db:verify` paso con conteos correctos.
- `pnpm lint` paso.
- `pnpm typecheck` paso.
- `pnpm test` paso.
- `pnpm build` paso.
- `GET http://localhost:4000/question-banks` respondio 200.
- `GET http://localhost:3000` respondio 200.

Servicios locales activos al cierre de esta fase:
- Web: `http://localhost:3000`
- API: `http://localhost:4000`

Siguiente paso recomendado:
- Conectar la UI con API/sockets:
  1. Login host real usando `/auth/login`.
  2. `/host/create` debe listar bancos y crear partida.
  3. `/host/game/[code]`, `/play/[code]` y `/display/[code]` deben usar
     `socket.io-client`, stores y estado sanitizado real.
  4. Completar permisos host en REST/socket antes de exponer acciones de juego.

### 2026-04-24 - Integracion vertical frontend/API/sockets

Agente: Codex principal.

Cambios principales:
- `apps/web`:
  - Agregado store de auth persistente.
  - Agregada ruta `/host/login` con login real contra API.
  - `/host/create` lista bancos reales y crea partidas reales.
  - `/host/game/[code]` entra por socket como host y permite iniciar juego,
    iniciar ronda, revelar respuestas, marcar strikes y cerrar ronda.
  - `/play/[code]` entra por socket como jugador, conserva datos del jugador,
    permite buzzer y envio de respuesta.
  - `/display/[code]` entra por socket como display publico y renderiza estado
    sanitizado.
- Root:
  - Ajustados scripts `dev`, `dev:api`, `typecheck` y `build` para no ejecutar
    `db:generate` automaticamente.

Decision tecnica:
- `pnpm db:generate` queda como comando explicito para correr despues de
  instalar dependencias o cambiar `schema.prisma`.
- En Windows, regenerar Prisma mientras el API esta vivo puede fallar por un
  lock del DLL `query_engine-windows.dll.node`; por eso `typecheck` y `build`
  no deben regenerar Prisma automaticamente.

Smoke test ejecutado:
- Login host por REST.
- Lectura de bancos por REST.
- Creacion de partida real.
- Conexion simultanea por Socket.io de host, display y player.
- `host:join`, `display:join`, `player:join`.
- `host:start_game` y `host:start_round`.
- Resultado: los tres clientes recibieron estados de juego reales.

Validacion ejecutada:
- `pnpm typecheck` paso.
- `pnpm build` paso.
- `pnpm lint` paso.
- `pnpm test` paso.
- `GET http://localhost:4000/question-banks` respondio 200.
- `GET http://localhost:3000` respondio 200.

Servicios locales activos:
- Web: `http://localhost:3000`
- API: `http://localhost:4000`

Siguiente paso recomendado:
- Implementar CRUD admin real para bancos, preguntas y respuestas.
- Agregar tests E2E/socket formales para el flujo host/player/display.
- Conectar Redis como adapter de Socket.io si se planea correr mas de una
  instancia del API.
- Pulir UX visual y responsive de las tres pantallas principales.

## Rediseño visual "Teatro de Concurso" (2026-04-24)

Se aplico una identidad visual original inspirada en el genero clasico de game
show (sin copiar logos, fuentes ni paletas de programas existentes).

Tokens principales (Tailwind, en `apps/web/tailwind.config.ts`):
- Cortina: `stage.curtain #7A1020`, `stage.curtainDark #3D0810`.
- Dorado: `stage.gold #F5C518`, `stage.goldDark #8A6A0A`, `stage.bulb #FFE680`.
- Tablero central: `stage.board #0A1A3D`, `stage.boardDeep #040A1F`.
- Crema/texto: `stage.white #F4ECD8`.
- Estados: `stage.strike #E11D2E`, `stage.green #1FB85A`, `stage.digit #FFD83D`.

Tipografias (Google Fonts, importadas en `globals.css`):
- Display/titulos/marcadores: `Bungee` (clase `.font-display`).
- Marquee/efecto LED: `Bungee Inline`, `Share Tech Mono` (`.segment`).
- UI body: `Oswald`.

Animaciones nuevas:
- `bulb-chase`, `bulb-flicker` (focos de marquesina).
- `stamp-in`, `shake-x` (strikes).
- `shimmer`, `pulse-gold` (acentos).
- Flip 3D para `AnswerTile` via clases `.flip-card` / `.is-flipped`.

Componentes nuevos:
- `apps/web/components/layout/MarqueeLights.tsx` — fila/marco de focos con
  animacion escalonada.
- `apps/web/components/game/SegmentDigits.tsx` — display de digitos tipo LED
  con padding de ceros y digito fantasma de fondo.

Componentes rediseñados:
- `PublicStageBackground` — escenario con cortinas laterales, marquesinas
  arriba/abajo y spotlight central.
- `GameShell` — header con placa dorada y tira de focos.
- `PublicDisplayLayout` — layout 16:9 con cabinas de equipo a los lados,
  tablero central, strikes grandes y marco de focos.
- `GameBoard`, `AnswerTile` (flip 3D), `ScoreBoard`, `TeamPanel`,
  `StrikeBoard` (con stamp-in), `BuzzerButton` (fisico, dorado/cortina),
  `TimerDisplay`, `FastMoneyBoard`.
- UI primitives `Button`, `Card`, `Input` con bordes dorados y tipografia
  display.

Theme color en `app/layout.tsx` y `app/manifest.ts` actualizado a `#0B0612`.

Restricciones respetadas:
- Sin nombres, logos, fuentes ni colores exactos de programas existentes.
- Marca usada: `100 mexas dicen`.
- Inspiracion: marquesinas de teatro, scoreboards de pinball, cortina de
  terciopelo generica del genero game show.

Pendiente de pulido:
- Validar contraste AA en todos los componentes (esp. texto crema sobre
  cortina).
- Animacion explicita de "reveal" con sonido/flash dorado al voltear tile.
- Confeti de ganador.

## Hardening de tiempo real y eventos (2026-04-24)

Se cerraron las brechas criticas detectadas en la auditoria.

### Backend (apps/api)
- `apps/api/src/realtime/games.gateway.ts` reescrito:
  - `handleConnection` valida JWT recibido en `socket.handshake.auth.token`
    via `JwtService` y guarda `socket.data.role` (`host`/`admin`/`guest`)
    + `userId`. Tokens invalidos caen a `guest`.
  - `assertHost(socket)` lanza `WsException` en cada handler `host:*`.
  - `handleDisconnect` busca el `Player` por `socketId`, marca
    `isConnected=false`, `status=DISCONNECTED`, libera `socketId` y
    reemite estado al room `game:{code}`.
  - Se anadieron handlers que faltaban: `host:start_steal`,
    `host:resolve_steal`, `host:pause_game`, `host:resume_game`,
    `host:finish_game`, `host:start_fast_money`,
    `host:complete_fast_money`, `player:select_team`, `player:ready`,
    `player:submit_fast_money_answer`.
  - `player:join` ahora actualiza `socketId`/`isConnected` para que el
    desconect-handler pueda localizar al jugador.
  - Verificacion player-vs-self en eventos sensibles (buzzer, submit, ready,
    select_team) para que un cliente no pueda actuar por otro.
- `apps/api/src/realtime/realtime.module.ts` ahora importa `TeamsModule`
  (necesario para `player:select_team`). `JwtService` y `PrismaService`
  ya estaban como modulos globales.
- `apps/api/src/modules/game-engine/game-engine.service.ts`:
  - `submitFastMoneyAnswer` ahora persiste `GameEvent` de tipo
    `FAST_MONEY_ANSWER_SUBMITTED` con `actorPlayerId` y payload
    `{ fastMoneyRoundId, questionId, answerId, points, isDuplicate }`.

### Frontend (apps/web)
- `apps/web/lib/socket.ts` acepta `{ token }` opcional y lo inyecta en
  `handshake.auth`; expone `disconnectSocket()`.
- `apps/web/components/game/HostControls.tsx` ahora soporta
  `onPause`/`onResume`/`onFinish` y conmuta el boton segun
  `paused`.
- `apps/web/app/host/game/[code]/host-game-client.tsx`:
  - Pasa el JWT del `authStore` al socket.
  - Re-emite `host:join` automaticamente en cada `connect` (resiliencia
    ante reconexiones).
  - Panel de revision de respuestas escuchando `answer:submitted` con
    botones `Aceptar y revelar` / `Rechazar (Strike)` / `Descartar`.
  - Botones `Iniciar robo` y `Robo OK` / `Robo fallido` cuando la ronda
    esta en `steal_attempt`.
  - `HostControls` ahora con Pausa/Reanuda/Terminar (con confirm) cableados.
- `apps/web/app/play/[code]/player-client.tsx`:
  - Reconnect automatico: en cada `connect` re-emite `player:join` con el
    `playerId` persistido en `playerStore`.
  - Indicador `ConnectionStatus` (verde/rojo) en cabecera.
  - `TeamSelector` ahora habilitado: emite `player:select_team`.
  - Pantallas para `status === fast_money` (placeholder dirigido por host)
    y `status === finished` (resumen + scoreboard).

### Validacion
- `pnpm typecheck` -> verde en los 4 paquetes (database, shared, api, web).

### Notas / Decisiones de diseno
- Estados `ready` y `round_summary` se modelan en `GameStatus`, no en
  `RoundStatus` (concuerda con `packages/database/prisma/schema.prisma`).
- `SanitizedGameState` aun no expone `fastMoneyRound`. La UI Fast Money
  del jugador es un placeholder hasta que `createGameStateTx` lo incluya;
  el host conduce el flujo desde su panel.

## 2026-04-24 — Rebranding visual + UX display + strikes por equipo

### Identidad visual (paleta del logo)
- Se extrajeron los colores de `apps/web/public/logo.png` y se aplicaron a
  `tailwind.config.ts` bajo el namespace `stage.*`:
  `ink #04123A`, `curtain #1E5FD9`, `curtainDark #0A2870`,
  `curtainLight #3A82F0`, `gold #F2A82B`, `goldDark #9A5D04`,
  `goldGlow #FFD86B`, `bulb #FFE8A8`, `blue #1E5FD9`, `cyan #3A82F0`,
  `magenta #E63B1E` (rojo logo), `magentaDark #B8120D`, `silver #D5D9DE`,
  `digit #FFD23B`, `green #1FBF6B`.
- Sombras tailwind reescritas: `glow` (oro), `bulb` (cálida), `frame`
  simplificada (`inset 0 0 0 2px rgba(242,168,43,.6) + drop oscuro`),
  `digit`, `neon`.
- Animaciones: `bulb-chase`, `bulb-flicker`, `stamp-in`, `shake-x`,
  `shimmer`, `pulse-gold`, `rays-spin`, `neon-pulse` (con drop-shadow oro).
- `apps/web/app/layout.tsx`: `viewport.themeColor = "#04123A"`.
- `apps/web/app/manifest.ts`: `background_color`/`theme_color = "#04123A"`.
- `globals.css`: `:root` con la paleta, fondo body azul+oro, paneles
  cortina azul, tablero azul con halo oro, conic burst azul con vignette
  `#04123A`, helpers `text-glow-gold/cyan/magenta`, `text-stroke-red`.
- Componentes UI re-skin:
  - `card.tsx`: `border-2 border-stage-gold/70`, gradiente
    `curtainDark→ink`, anillo oro.
  - `input.tsx`: `border-stage-gold/60 bg-stage-ink/70`.
  - `button.tsx`: primario gradiente oro con `text-stage-ink`; secundario
    borde oro/60; danger en rojo logo (`magenta→magentaDark`).
- Landing `/` (`page.tsx`) reconstruido como Client Component:
  `<Image src="/logo.png">` centrado + pill "EN VIVO" en rojo + 3
  tarjetas (Unirse azul, Host rojo, Display oro) con bordes 4px
  oro/rojo, hover scale, `neon-pulse` en hover del icono y tagline con
  backdrop blur.
- `GameShell.tsx`: header con gradiente azul+oro, slot opcional `actions`,
  card de logo a la izquierda con código/título/subtítulo.

### Animación typewriter en respuestas reveladas
- `globals.css`: nuevas keyframes `@keyframes typewriter` (width 0→100%,
  `steps(30, end)`, 0.9s forwards) y `@keyframes caret-blink` (toggle de
  `border-color`); clase `.typewriter` (`inline-block`, `overflow:hidden`,
  `white-space:nowrap`, `border-right:3px solid #ffd23b`, ambas
  animaciones aplicadas).
- `AnswerTile.tsx` reescrito de flip-card a fila horizontal:
  `[N badge] [texto / dotted line] [pts pill]`. Revelado usa
  `<span key={answer.id} className="typewriter ...">`.

### Layout pantalla pública (`/display/[code]`) responsivo
- `PublicStageBackground.tsx`: `min-h-[100dvh]`, `items-stretch`, padding
  fluido `p-2 sm:p-4 lg:p-6`, marquees ocultos en móvil
  (`hidden sm:block`).
- `PublicDisplayLayout.tsx`:
  - Contenedor `h-[100dvh] flex flex-col`, sin `aspect-video` (que
    desbordaba).
  - Grid mobile: 1 col / filas `auto_auto_1fr_auto`; en `md+` cambia a
    `clamp(140px,16vw,240px)_1fr_clamp(...)` con
    `grid-rows-[auto_1fr_auto]`.
  - Header: `<Image src="/logo.png">` centrado
    (`w-[clamp(140px,22vw,360px)]`) + pastilla "Sala" a la derecha.
  - "Bote de la ronda" con `SegmentDigits` mostrando
    `Σ(answers.revealed.points) × multiplier`. En mobile va arriba como
    banda fina; en desktop dentro del centro **arriba** del tablero.
  - Equipos como cabinas laterales (mobile: filas horizontales; desktop:
    columna).
  - `GameBoard` ahora ocupa `flex-1 min-h-0 overflow-auto`; respuestas en
    una sola columna con `flex-1` por fila para repartir alto.
- `GameBoard.tsx`: header de pregunta compacto y tipografía fluida
  (`text-base→text-4xl`); single column `grid gap-1.5 sm:gap-2`.

### Strikes por equipo (cambio de modelo)
- Antes: `currentRound.strikes` global; ahora se llevan **por equipo** y
  se muestran **debajo del marcador** del equipo correspondiente; sólo se
  pintan cuando son > 0; al llegar a 3 sigue disparando `startStealTx`.
- `packages/shared/src/types.ts` → `RoundState` agregó
  `teamStrikes: Record<string, number>`.
- `apps/api/src/modules/game-engine/game-engine.service.ts`:
  - `addStrike(...)`: ahora calcula `teamStrikes` para el equipo (cuenta
    eventos `STRIKE_ADDED` previos del round+team y suma 1) y dispara
    `reachedLimit` cuando ese conteo por equipo llega a 3. Sigue
    incrementando `round.strikes` global por compatibilidad.
  - `mapGameState(...)`: deriva `teamStrikes` recorriendo
    `game.events` filtrados por `STRIKE_ADDED + roundId`.
- `apps/web/components/game/StrikeBoard.tsx`: simplificado — sólo renderiza
  las X activas (sin huecos vacíos), tamaño compacto, `animate-stamp-in`.
- `PublicDisplayLayout.tsx`: las X aparecen en cada cabina de equipo
  bajo el `SegmentDigits`. Footer global de strikes eliminado.
- `TeamPanel.tsx` (vista host): nuevo prop opcional `strikes`; muestra X
  alineadas a la derecha cuando > 0.
- `host-game-client.tsx`: pasa
  `strikes={currentRound?.teamStrikes?.[team.id] ?? 0}` a cada
  `<TeamPanel>`.

### Validación
- `get_errors` en `game-engine.service.ts`, `types.ts`,
  `PublicDisplayLayout.tsx`, `StrikeBoard.tsx`, `TeamPanel.tsx`,
  `host-game-client.tsx`, `AnswerTile.tsx`, `GameBoard.tsx` → sin errores.

### Notas / Decisiones de diseño
- `teamStrikes` se deriva de `GameEvent` (no se agregó columna al schema)
  para evitar migración Prisma; los eventos ya estaban siendo creados.
- `StrikeBoard` ya no requiere `large` salvo para tipografía; se mantiene
  el prop por compatibilidad.
- `currentRound.strikes` global sigue existiendo para no romper
  consumidores (player view) hasta que se migre completamente al modelo
  per-team.
- Sesión `host` con guard SSR-safe: `RequireHostSession` lee
  `useAuthStore.persist?.hasHydrated()` con optional chain y suscribe
  `onFinishHydration` en efecto para no crashear en SSR.

### Pendientes (próximas iteraciones)
- Reset de `teamStrikes` al iniciar una nueva ronda (hoy se filtran por
  `roundId`, así que es correcto, pero conviene verificar visualmente).
- Limitar `addStrike` para no permitir 4ª strike por equipo desde host UI.
- Migrar `player-client.tsx` a `teamStrikes` también.
- Resto del backlog vigente: HostGuard en gateway, `handleDisconnect` +
  reconexión, 9 socket handlers faltantes, Fast Money host completo +
  `fastMoneyRound` en `SanitizedGameState`, formulario Fast Money
  jugador, Admin CRUD (4 rutas + RHF/Zod + CSV).
- Pendientes (siguientes iteraciones): admin CRUD completo
  (`/admin/banks/new`, `/admin/banks/[id]`, `/admin/questions/new`,
  `/admin/questions/[id]/edit`) con React Hook Form + Zod e import CSV;
  tablero Fast Money completo en host (5 preguntas, totales, target 200);
  expandir `GameState` con `fastMoneyRound` y formulario para el jugador
  participante.



