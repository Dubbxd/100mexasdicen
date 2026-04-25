import { Body, Controller, Param, Post } from "@nestjs/common";
import { GameEngineService } from "../game-engine/game-engine.service";

@Controller("games/:code/fast-money")
export class FastMoneyController {
  constructor(private readonly engine: GameEngineService) {}

  @Post("start")
  start(
    @Param("code") code: string,
    @Body("teamId") teamId: string,
    @Body("playerOneId") playerOneId: string,
    @Body("playerTwoId") playerTwoId: string
  ) {
    return this.engine.startFastMoney(code, teamId, playerOneId, playerTwoId);
  }

  @Post("submit-answer")
  submitAnswer(
    @Body("fastMoneyRoundId") fastMoneyRoundId: string,
    @Body("playerId") playerId: string,
    @Body("questionId") questionId: string,
    @Body("rawAnswer") rawAnswer: string
  ) {
    return this.engine.submitFastMoneyAnswer(fastMoneyRoundId, playerId, questionId, rawAnswer);
  }

  @Post("complete")
  complete(@Body("fastMoneyRoundId") fastMoneyRoundId: string) {
    return this.engine.completeFastMoney(fastMoneyRoundId);
  }
}
