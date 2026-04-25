import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./modules/auth/auth.module";
import { FastMoneyModule } from "./modules/fast-money/fast-money.module";
import { GameEngineModule } from "./modules/game-engine/game-engine.module";
import { GameEventsModule } from "./modules/game-events/game-events.module";
import { GamesModule } from "./modules/games/games.module";
import { PlayersModule } from "./modules/players/players.module";
import { PrismaModule } from "./modules/prisma/prisma.module";
import { QuestionBanksModule } from "./modules/question-banks/question-banks.module";
import { QuestionsModule } from "./modules/questions/questions.module";
import { RoundsModule } from "./modules/rounds/rounds.module";
import { TeamsModule } from "./modules/teams/teams.module";
import { UsersModule } from "./modules/users/users.module";
import { RealtimeModule } from "./realtime/realtime.module";

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ["../../.env", ".env"], isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    QuestionBanksModule,
    QuestionsModule,
    GamesModule,
    TeamsModule,
    PlayersModule,
    GameEngineModule,
    RoundsModule,
    FastMoneyModule,
    GameEventsModule,
    RealtimeModule
  ]
})
export class AppModule {}
