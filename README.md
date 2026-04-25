<div align="center">

<img src="apps/web/public/logo.png" alt="100 Mexas Dicen" width="380" />

# 🎤 100 Mexas Dicen

**Encuestas populares en tiempo real, al estilo show de televisión, jugables desde cualquier dispositivo.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs)](https://nestjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma)](https://www.prisma.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4-010101?logo=socket.io)](https://socket.io)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?logo=pnpm&logoColor=white)](https://pnpm.io)
[![PWA](https://img.shields.io/badge/PWA-ready-5A0FC8?logo=pwa)](https://web.dev/progressive-web-apps/)
[![License](https://img.shields.io/badge/license-MIT-22C55E)](#-licencia)

</div>

---

## ✨ Resumen

**100 Mexas Dicen** es una webapp/PWA multijugador inspirada en los clásicos shows de encuestas populares. Tres roles, una sola partida en vivo:

| 🎙️ **Host** | 📺 **Pantalla pública** | 🎮 **Jugador** |
|:---:|:---:|:---:|
| Conduce la partida, controla rondas, revela respuestas y asigna puntos. | Visualiza el tablero estilo show: marcadores LED, marquees y respuestas con animación typewriter. | Se une desde su celular con un código de 6 caracteres y compite por equipos. |

Todo el estado se sincroniza por **Socket.IO** desde un único backend autoritativo (NestJS + Prisma + PostgreSQL).

---

## 📸 Vistazo

> _El branding usa la paleta extraída del logo: **azul real (#1E5FD9)**, **dorado (#F2A82B)**, **rojo logo (#E63B1E)** y **amarillo segmento (#FFD23B)** sobre fondo **azul tinta (#04123A)**._

<div align="center">

**Pantalla pública** — `/display/[code]`

```
┌──────────────────────── 100 MEXAS DICEN ────────────────────────┐
│                                                                  │
│   ┌─────────┐         ┌─ Bote de la ronda ─┐         ┌─────────┐│
│   │ EQUIPO A│         │       ▓▓▓ 350 ▓▓▓   │         │ EQUIPO B││
│   │   045   │         └────────────────────┘         │   088   ││
│   │   ✕✕    │                                        │         ││
│   └─────────┘  Ronda 2 · Multiplicador x2             └─────────┘│
│                ¿QUE HACE LA GENTE EN DOMINGO?                    │
│   ┌─ 1 ─ DESCANSAR ─────────────────────────── 35 ─┐             │
│   │ 2 · · · · · · · · · · · · · · · · · · · · · — │             │
│   │ 3 · · · · · · · · · · · · · · · · · · · · · — │             │
│   │ 4 · · · · · · · · · · · · · · · · · · · · · — │             │
│   └─────────────────────────────────────────────────┘             │
└──────────────────────────────────────────────────────────────────┘
```

</div>

> 💡 _Las respuestas reveladas aparecen con animación **typewriter** (cursor dorado parpadeante)._

---

## 🚀 Características

- 🕹️ **3 vistas sincronizadas en tiempo real** — host, jugador y pantalla pública.
- ⚡ **Backend autoritativo** — el motor decide reglas, puntos y buzzer; el frontend nunca falsifica estado.
- 🔌 **20+ eventos WebSocket** con autenticación JWT para el host.
- 🎯 **Modos de juego** — clásico (3 strikes por equipo, robo) y _Fast Money_ (5 preguntas, target 200).
- 🎨 **UI 100% original** — tema "show de TV" con marquees, dígitos LED, marcador estilo cabina.
- 📱 **Responsive + PWA** — pensado para celular del jugador, tablet del host y proyector/TV de la pantalla pública.
- 🛡️ **Sanitizer compartido** — los jugadores nunca reciben respuestas ocultas.
- 📜 **Auditoría completa** — cada acción importante crea un `GameEvent`.
- 🗄️ **14 modelos Prisma** con migraciones versionadas y seed familiar incluido.

---

## 🏗️ Arquitectura

```
┌──────────────────┐    Socket.IO + REST    ┌─────────────────────────┐
│  apps/web        │◄──────────────────────►│  apps/api               │
│  Next.js 15 PWA  │                        │  NestJS + Socket.IO     │
│  · /host/...     │                        │  · GameEngineService    │
│  · /play/[code]  │                        │  · GamesGateway         │
│  · /display/...  │                        │  · JWT Auth             │
│  · /admin/...    │                        └────────────┬────────────┘
└────────┬─────────┘                                     │ Prisma
         │                                               ▼
         │                                   ┌─────────────────────────┐
         │ tipos/DTOs/sanitizer              │  PostgreSQL             │
         ▼                                   │  (Railway / Docker)     │
┌──────────────────┐   ┌──────────────────┐  └─────────────────────────┘
│ packages/shared  │   │ packages/database│
│  · types.ts      │   │  · schema.prisma │
│  · sanitize.ts   │   │  · seed.ts       │
│  · normalize.ts  │   │  · migrations/   │
└──────────────────┘   └──────────────────┘
```

### 📁 Estructura del monorepo

```text
.
├── apps/
│   ├── web/        # Next.js App Router · Tailwind · Zustand · Socket.IO client
│   └── api/        # NestJS · Socket.IO · Prisma · JWT · Argon2
├── packages/
│   ├── shared/     # tipos, enums, DTOs, sanitizer, normalize
│   └── database/   # Prisma schema, migrations, client y seed
├── instrucciones/  # documentos de producto y memoria de agentes
├── docker-compose.yml
└── pnpm-workspace.yaml
```

---

## 🧰 Stack tecnológico

| Capa | Tecnologías |
|---|---|
| **Frontend** | Next.js 15 · React 19 · TypeScript · Tailwind CSS 3 · Zustand · Socket.IO client · React Hook Form · Zod |
| **Backend** | NestJS 11 · Socket.IO · Prisma 6 · JWT · Argon2 · class-validator |
| **Base de datos** | PostgreSQL 16 (Railway en producción · Docker en dev) |
| **Compartido** | TypeScript estricto · DTOs y tipos en `packages/shared` |
| **Tooling** | pnpm workspaces · ESLint · Prettier · Vitest · Jest |

---

## ⚡ Primer arranque local

### Requisitos previos
- **Node.js** ≥ 20
- **pnpm** ≥ 9 (`corepack enable && corepack prepare pnpm@latest --activate`)
- **PostgreSQL** local o remoto (Railway/Neon/Supabase)

### Pasos

```bash
# 1. Clonar e instalar
git clone https://github.com/Dubbxd/100mexasdicen.git
cd 100mexasdicen
pnpm install

# 2. Configurar variables de entorno
cp .env.example .env
# edita DATABASE_URL, JWT_SECRET, etc.

# 3. Preparar la base de datos
pnpm db:generate     # Prisma client
pnpm db:migrate      # Aplica migraciones
pnpm db:seed         # Carga banco demo familiar
pnpm db:verify       # Verifica conteos

# 4. Levantar todo
pnpm dev             # web (3000) + api (4000)
```

| Servicio | URL |
|---|---|
| 🌐 Web (PWA)        | http://localhost:3000 |
| 🔌 API + Socket.IO  | http://localhost:4000 |
| 📺 Display público  | http://localhost:3000/display/[CODE] |
| 🎙️ Host             | http://localhost:3000/host/login |
| 🎮 Jugador          | http://localhost:3000/play/[CODE] |

> 🐳 _Alternativa con Docker:_ `docker compose up -d` levanta PostgreSQL local con los valores de `.env.example`.

---

## 🛠️ Scripts disponibles

| Script | Qué hace |
|---|---|
| `pnpm dev` | Levanta web + api en paralelo |
| `pnpm dev:web` | Sólo frontend Next.js |
| `pnpm dev:api` | Sólo backend NestJS |
| `pnpm build` | Build de producción de ambos apps |
| `pnpm lint` | ESLint en todo el monorepo |
| `pnpm typecheck` | `tsc --noEmit` en los 4 paquetes |
| `pnpm db:generate` | `prisma generate` |
| `pnpm db:migrate` | `prisma migrate deploy` |
| `pnpm db:seed` | Carga banco de preguntas demo |
| `pnpm db:verify` | Conteos rápidos de validación |

---

## 🎨 Sistema de diseño

Paleta extraída pixel-a-pixel del logo y expuesta como tokens Tailwind `stage.*`:

| Token | Hex | Uso |
|:---:|:---:|---|
| 🔵 `stage.curtain` | `#1E5FD9` | Cortinas, paneles, equipos |
| 🟦 `stage.curtainDark` | `#0A2870` | Fondos profundos |
| 🟡 `stage.gold` | `#F2A82B` | Bordes, badges, acentos |
| 💛 `stage.digit` | `#FFD23B` | Dígitos LED de marcadores |
| 🔴 `stage.magenta` | `#E63B1E` | Strikes, alertas, EN VIVO |
| ⚫ `stage.ink` | `#04123A` | Fondo principal |
| ⚪ `stage.silver` | `#D5D9DE` | Texto de hover, borduras |

Animaciones originales: `bulb-chase`, `stamp-in` (X de strike), `typewriter` (revelado de respuestas), `pulse-gold`, `rays-spin` (foco escénico) y `marquee` (luces del frame).

---

## 🎯 Reglas de arquitectura

> Estas reglas son innegociables — el motor del juego es la única fuente de verdad.

- ✅ El backend es la **única** fuente autoritativa de puntos, strikes y resolución de buzzer.
- ✅ El frontend **no** calcula puntajes finales.
- ✅ `packages/database/prisma/schema.prisma` es la fuente oficial de modelos.
- ✅ El `GameEngineService` es la fuente oficial de reglas.
- ✅ Socket.IO **solo** coordina eventos y emite estado.
- 🚫 Jugadores y display **nunca** reciben respuestas ocultas — el `sanitize.ts` las omite.
- 📜 Toda acción importante debe registrar un `GameEvent`.

---

## 📚 Documentación

La documentación completa vive en `instrucciones/`:

| Documento | Contenido |
|---|---|
| [`proyecto.maestro.md`](instrucciones/proyecto.maestro.md) | Visión del producto, reglas del juego, restricciones legales |
| [`AGENTS.md`](instrucciones/AGENTS.md) | Guía rápida para agentes/colaboradores |
| [`memoria-agentes.md`](instrucciones/memoria-agentes.md) | Bitácora histórica de decisiones y cambios |
| [`arquitectura.general.md`](instrucciones/arquitectura.general.md) | Diagrama y decisiones técnicas |
| [`backend.rest.md`](instrucciones/backend.rest.md) | Endpoints REST |
| [`socker.io.md`](instrucciones/socker.io.md) | Catálogo de eventos WS |
| [`base.de.datos.md`](instrucciones/base.de.datos.md) | Modelo Prisma |
| [`motor.general.md`](instrucciones/motor.general.md) | Lógica del GameEngine |
| [`vista.privada.host.md`](instrucciones/vista.privada.host.md) | UX del conductor |
| [`vista.judador.md`](instrucciones/vista.judador.md) | UX del participante |
| [`pantalla.publica.md`](instrucciones/pantalla.publica.md) | UX del display |
| [`design.md`](instrucciones/design.md) | Sistema visual y tokens |
| [`pwa.md`](instrucciones/pwa.md) | Manifest e instalación |
| [`qa.testing.md`](instrucciones/qa.testing.md) | Estrategia de pruebas |
| [`seed.data.md`](instrucciones/seed.data.md) | Banco demo familiar |
| [`admin.md`](instrucciones/admin.md) | CRUD de bancos y preguntas |

---

## 🗺️ Roadmap

- [x] Monorepo + Prisma + seed
- [x] API REST + GameEngine + Sockets base
- [x] Vistas host / player / display conectadas
- [x] Branding completo con paleta del logo
- [x] Strikes por equipo + animación typewriter en revelado
- [x] Display responsivo (todo cabe en una pantalla)
- [ ] Fast Money completo (host + jugador)
- [ ] CRUD admin con React Hook Form + Zod + import CSV
- [ ] HostGuard en gateway + reconexión robusta
- [ ] Tests E2E con Playwright
- [ ] Adaptador Redis para escalar sockets
- [ ] Deploy a producción

---

## 🤝 Contribuir

1. Lee `AGENTS.md` y `instrucciones/proyecto.maestro.md`.
2. Sigue las reglas de arquitectura.
3. Cualquier cambio en estado del juego debe pasar por `GameEngineService` y emitir un `GameEvent`.
4. Mantén `pnpm typecheck` y `pnpm lint` en verde.

---

## 📄 Licencia

MIT © [Dubbxd](https://github.com/Dubbxd)

> Este proyecto es una creación original inspirada en el género de shows de encuestas populares. **No** es un clon ni está afiliado a ninguna marca o programa de televisión registrado.

---

<div align="center">

**Hecho con 🎙️, ⚡ y muchas ganas de jugar en familia.**

</div>
