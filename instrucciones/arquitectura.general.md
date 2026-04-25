Actúa como arquitecto de software senior y DevOps engineer.

Tu tarea es crear la estructura base de un monorepo para la webapp “La Encuesta Dice”, una plataforma de juego en tiempo real basada en encuestas populares.

Usa esta estructura:

survey-game/
  apps/
    web/
    api/
  packages/
    shared/
    database/
  docker-compose.yml
  README.md
  .env.example

Stack:
- apps/web: Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui.
- apps/api: NestJS o Express con TypeScript, Socket.io, Prisma.
- packages/shared: tipos compartidos, enums, DTOs y utilidades.
- packages/database: Prisma schema, migrations y seed.
- Base de datos: PostgreSQL.
- Redis opcional para estado temporal.
- Package manager: pnpm.

Debes configurar:
1. Monorepo con pnpm workspaces.
2. TypeScript base config compartido.
3. ESLint y Prettier.
4. Docker Compose con PostgreSQL y Redis.
5. Variables de entorno.
6. Scripts principales:
   - dev
   - dev:web
   - dev:api
   - db:migrate
   - db:seed
   - lint
   - build
7. README con instrucciones claras para correr el proyecto.

El resultado debe permitir que otros agentes trabajen simultáneamente en:
- frontend
- backend
- sockets
- base de datos
- game engine
- QA

No implementes toda la lógica del juego todavía. Solo prepara la arquitectura, configuración y estructura base robusta.