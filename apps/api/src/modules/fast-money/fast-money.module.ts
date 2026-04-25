import { Module } from "@nestjs/common";
import { GameEngineModule } from "../game-engine/game-engine.module";
import { FastMoneyController } from "./fast-money.controller";

@Module({
  imports: [GameEngineModule],
  controllers: [FastMoneyController]
})
export class FastMoneyModule {}
