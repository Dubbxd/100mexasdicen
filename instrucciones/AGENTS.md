# 100 mexas dicen - Agent Guide

This file is the shared handoff point for any coding agent working in this
repository. Read it before changing files.

## Source Of Truth

Base document:
- `proyecto.maestro.md`

Persistent project memory:
- `instrucciones/memoria-agentes.md`

Instruction hierarchy:
1. `proyecto.maestro.md` defines the full product, game rules, stack, security
   boundaries, and legal constraints.
2. `agente.cordinador.md` defines module ownership and coordination rules.
3. `flujo.de.trabajo.md` defines the suggested development order.
4. Domain documents define the implementation details for each area:
   architecture, database, REST API, game engine, Socket.io, frontend views,
   admin, seed data, QA, and PWA/deploy.

## Product Name

Official working name: `100 mexas dicen`.

The instruction files still mention the provisional name `La Encuesta Dice`.
Treat that as legacy naming. Implement user-facing copy and project identity as
`100 mexas dicen`, while keeping the game visually and legally original.

## Non-Negotiable Rules

- Do not copy protected names, logos, sounds, music, phrases, assets, or visual
  identity from existing game shows.
- The backend is the source of truth.
- The frontend must not calculate final scores authoritatively.
- The buzzer winner must be resolved by the backend.
- Prisma schema is the official data model source.
- GameEngine is the official rules source.
- Socket.io orchestrates events and state updates; it must not duplicate game
  rules.
- Host, player, display, and admin permissions must remain separated.
- Hidden answers must never be sent to player/display clients.
- Every important action must create a `GameEvent`.
- Keep work scoped to the module being implemented.
- Update `instrucciones/memoria-agentes.md` when making meaningful changes.

## Local Repo Decision

The architecture document names the monorepo root as `survey-game/`. In this
workspace, `C:\Users\xsend\Documents\100mexasdicen` is already the project root,
so create the monorepo structure directly here unless the user asks for a nested
folder.

Expected structure:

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

## Agent Update Protocol

Before handing off or finishing a meaningful chunk, update:

- Current phase/status.
- Files changed.
- Decisions made.
- Commands run and whether they passed.
- Next recommended step.

Use `instrucciones/memoria-agentes.md` for that log.
