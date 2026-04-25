# Database - 100 mexas dicen

This package owns the Prisma schema, Prisma client generation, and demo seed.

## Commands

```bash
pnpm --filter @100-mexas-dicen/database db:generate
pnpm --filter @100-mexas-dicen/database db:migrate
pnpm --filter @100-mexas-dicen/database db:seed
pnpm --filter @100-mexas-dicen/database db:verify
```

The scripts read environment variables from the repository root `.env`.

## Seed

The seed creates:

- 1 host user.
- 1 question bank named `Demo Familiar 100 mexas`.
- 30 original family-friendly questions.
- 5 to 6 answers per question with points and aliases.

The seed host credentials come from:

- `SEED_HOST_EMAIL`
- `SEED_HOST_PASSWORD`
