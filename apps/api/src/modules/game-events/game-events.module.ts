import { Module } from "@nestjs/common";
import { GameEventsController } from "./game-events.controller";
import { GameEventsService } from "./game-events.service";

@Module({
  controllers: [GameEventsController],
  providers: [GameEventsService]
})
export class GameEventsModule {}
