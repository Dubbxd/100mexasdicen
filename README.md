# 100 mexas dicen

Webapp/PWA multiplayer en tiempo real para jugar encuestas populares con host,
jugadores y pantalla publica.

## Stack

- Monorepo con pnpm workspaces.
- Frontend: Next.js 15, React, TypeScript, Tailwind CSS, Zustand, Framer Motion.
- Backend: NestJS, TypeScript, Socket.io, Prisma.
- Base de datos: PostgreSQL.
- Estado temporal opcional: Redis.

## Estructura

```text
apps/
  web/      # Next.js App Router
  api/      # NestJS API + Socket.io
packages/
  shared/   # tipos, enums, DTOs y utilidades compartidas
  database/ # Prisma schema, client y seed
```

## Primer arranque local

```bash
pnpm install
cp .env.example .env
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm db:verify
pnpm dev
```

Servicios esperados:

- Web: `http://localhost:3000`
- API: `http://localhost:4000`

La base de datos y Redis pueden correr con `docker compose up -d` usando los
valores locales de `.env.example`, o apuntar a servicios externos como Railway
editando `.env`.

## Scripts

```bash
pnpm dev          # web + api
pnpm dev:web      # solo frontend
pnpm dev:api      # solo backend
pnpm db:generate  # Prisma generate
pnpm db:migrate   # Prisma migrate deploy
pnpm db:seed      # seed demo familiar
pnpm db:verify    # conteos basicos de seed
pnpm lint
pnpm typecheck
pnpm build
```

## Reglas de arquitectura

- El backend es la fuente de verdad.
- El frontend no calcula puntajes finales de forma autoritativa.
- El buzzer se resuelve en backend.
- `packages/database/prisma/schema.prisma` es la fuente oficial de modelos.
- El GameEngine es la fuente oficial de reglas.
- Socket.io solo coordina eventos y emite estado.
- Jugadores y display nunca deben recibir respuestas ocultas completas.
- Toda accion importante debe registrar un `GameEvent`.

## Documentos de instrucciones

Lee primero:

- `AGENTS.md`
- `instrucciones/memoria-agentes.md`
- `proyecto.maestro.md`

Los documentos por dominio viven en la raiz y describen la implementacion por
modulo.
