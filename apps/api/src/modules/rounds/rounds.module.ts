import { Module } from "@nestjs/common";
import { GameEngineModule } from "../game-engine/game-engine.module";
import { RoundsController } from "./rounds.controller";

@Module({
  imports: [GameEngineModule],
  controllers: [RoundsController]
})
export class RoundsModule {}
