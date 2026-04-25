import { Module } from "@nestjs/common";
import { GameEngineModule } from "../modules/game-engine/game-engine.module";
import { GamesModule } from "../modules/games/games.module";
import { TeamsModule } from "../modules/teams/teams.module";
import { GamesGateway } from "./games.gateway";

@Module({
  imports: [GameEngineModule, GamesModule, TeamsModule],
  providers: [GamesGateway]
})
export class RealtimeModule {}
