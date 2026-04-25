# API - 100 mexas dicen

NestJS API for REST endpoints, Socket.io events, Prisma access, and the game
engine.

## Main Modules

- `AuthModule`
- `UsersModule`
- `QuestionBanksModule`
- `QuestionsModule`
- `GamesModule`
- `TeamsModule`
- `PlayersModule`
- `GameEngineModule`
- `RoundsModule`
- `FastMoneyModule`
- `GameEventsModule`
- `RealtimeModule`

## Local Commands

```bash
pnpm --filter @100-mexas-dicen/api dev
pnpm --filter @100-mexas-dicen/api typecheck
pnpm --filter @100-mexas-dicen/api test
```

## Rule Ownership

Controllers and Socket.io handlers delegate game rules to `GameEngineService`.
Do not duplicate scoring, buzzer, strike, steal, or fast money logic in the
gateway or frontend.
