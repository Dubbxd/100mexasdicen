import { Controller, Get, Param } from "@nestjs/common";
import { GameEventsService } from "./game-events.service";

@Controller("games/:code/events")
export class GameEventsController {
  constructor(private readonly events: GameEventsService) {}

  @Get()
  list(@Param("code") code: string) {
    return this.events.listForGame(code);
  }
}
