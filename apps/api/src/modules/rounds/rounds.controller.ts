import { Body, Controller, Param, Post } from "@nestjs/common";
import { GameEngineService } from "../game-engine/game-engine.service";

@Controller("games/:code/rounds")
export class RoundsController {
  constructor(private readonly engine: GameEngineService) {}

  @Post("start")
  startRound(@Param("code") code: string, @Body("questionId") questionId: string, @Body("multiplier") multiplier?: number) {
    return this.engine.startRound(code, questionId, multiplier ?? 1);
  }

  @Post(":roundId/faceoff")
  startFaceoff(@Param("code") code: string, @Param("roundId") roundId: string) {
    return this.engine.startFaceoff(code, roundId);
  }

  @Post(":roundId/reveal-answer")
  revealAnswer(@Param("code") code: string, @Param("roundId") roundId: string, @Body("answerId") answerId: string) {
    return this.engine.revealAnswer(code, roundId, answerId);
  }

  @Post(":roundId/strike")
  addStrike(@Param("code") code: string, @Param("roundId") roundId: string, @Body("teamId") teamId: string) {
    return this.engine.addStrike(code, roundId, teamId);
  }

  @Post(":roundId/steal")
  resolveSteal(
    @Param("code") code: string,
    @Param("roundId") roundId: string,
    @Body("teamId") teamId: string,
    @Body("answerId") answerId: string | undefined,
    @Body("isCorrect") isCorrect: boolean
  ) {
    return this.engine.resolveSteal(code, roundId, teamId, answerId, isCorrect);
  }

  @Post(":roundId/complete")
  completeRound(@Param("code") code: string, @Param("roundId") roundId: string) {
    return this.engine.completeRound(code, roundId);
  }
}
