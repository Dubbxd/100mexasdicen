import { Injectable } from "@nestjs/common";
import type {
  AnswerSuggestion,
  GameState} from "@100-mexas-dicen/shared";
import {
  normalizeAnswer,
  scoreTextMatch
} from "@100-mexas-dicen/shared";
import { DomainError } from "../../common/errors/domain-error";
import { PrismaService } from "../prisma/prisma.service";

type PrismaTx = any;

@Injectable()
export class GameEngineService {
  constructor(private readonly prisma: PrismaService) {}

  async createGameState(gameId: string): Promise<GameState> {
    const game = await this.prisma.game.findUniqueOrThrow({
      where: { id: gameId },
      include: this.stateInclude()
    });

    return this.mapGameState(game);
  }

  async getGameStateByCode(gameCode: string): Promise<GameState> {
    const game = await this.prisma.game.findUniqueOrThrow({
      where: { code: gameCode.toUpperCase() },
      include: this.stateInclude()
    });

    return this.mapGameState(game);
  }

  async startGame(gameCode: string) {
    const game = await this.prisma.game.update({
      where: { code: gameCode.toUpperCase() },
      data: {
        status: "READY",
        events: { create: { type: "GAME_STARTED", payload: {} } }
      }
    });

    return this.createGameState(game.id);
  }

  async startRound(gameCode: string, questionId: string, multiplier = 1) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.findUniqueOrThrow({
        where: { code: gameCode.toUpperCase() },
        include: { rounds: true }
      });

      if (game.status === "FINISHED") {
        throw new DomainError("invalid_game_state", "Cannot start a round after the game is finished");
      }

      const round = await tx.gameRound.create({
        data: {
          gameId: game.id,
          questionId,
          roundNumber: game.rounds.length + 1,
          multiplier,
          status: "FACEOFF",
          startedAt: new Date()
        }
      });

      await tx.game.update({
        where: { id: game.id },
        data: {
          status: "FACEOFF",
          currentRoundId: round.id,
          events: {
            create: {
              type: "ROUND_STARTED",
              payload: { roundId: round.id, questionId, multiplier }
            }
          }
        }
      });

      return this.createGameStateTx(tx, game.id);
    });
  }

  async startFaceoff(gameCode: string, roundId: string) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.update({
        where: { code: gameCode.toUpperCase() },
        data: {
          status: "FACEOFF",
          currentRoundId: roundId,
          events: { create: { type: "FACEOFF_STARTED", payload: { roundId } } }
        }
      });

      await tx.gameRound.update({
        where: { id: roundId },
        data: { status: "FACEOFF" }
      });

      return this.createGameStateTx(tx, game.id);
    });
  }

  async resolveBuzzer(gameCode: string, roundId: string, playerId: string) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
      const existingWinner = await tx.buzzer.findFirst({
        where: { roundId, isWinner: true },
        orderBy: { serverReceivedAt: "asc" }
      });

      const buzzer = await tx.buzzer.create({
        data: {
          roundId,
          playerId,
          isWinner: !existingWinner
        }
      });

      if (buzzer.isWinner) {
        const player = await tx.player.findUniqueOrThrow({ where: { id: playerId } });
        await tx.gameRound.update({
          where: { id: roundId },
          data: {
            controlTeamId: player.teamId,
            status: "TEAM_CONTROL"
          }
        });
        await tx.game.update({
          where: { id: game.id },
          data: {
            status: "TEAM_CONTROL",
            activeTeamId: player.teamId,
            events: {
              create: {
                type: "BUZZER_WINNER",
                actorPlayerId: playerId,
                payload: { roundId, playerId, teamId: player.teamId }
              }
            }
          }
        });
      }

      return {
        buzzer,
        gameState: await this.createGameStateTx(tx, game.id)
      };
    });
  }

  async submitAnswer(gameCode: string, roundId: string, playerId: string, rawAnswer: string) {
    const game = await this.prisma.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
    const round = await this.prisma.gameRound.findUniqueOrThrow({ where: { id: roundId } });
    const suggestions = await this.suggestAnswerMatch(round.questionId, rawAnswer);
    const best = suggestions[0];

    const submitted = await this.prisma.playerAnswer.create({
      data: {
        roundId,
        playerId,
        rawAnswer,
        normalizedAnswer: normalizeAnswer(rawAnswer),
        questionAnswerId: best && best.score >= 0.92 ? best.answerId : undefined,
        isCorrect: Boolean(best && best.score >= 0.92),
        isAccepted: false,
        pointsAwarded: best && best.score >= 0.92 ? best.points : 0
      }
    });

    await this.recordEvent(game.id, "ANSWER_SUBMITTED", {
      actorPlayerId: playerId,
      payload: { roundId, rawAnswer, playerAnswerId: submitted.id }
    });

    if (best) {
      await this.recordEvent(game.id, "ANSWER_SUGGESTION", {
        actorPlayerId: playerId,
        payload: { roundId, playerAnswerId: submitted.id, suggestion: best }
      });
    }

    return { submitted, suggestions, gameState: await this.createGameState(game.id) };
  }

  async suggestAnswerMatch(questionId: string, rawAnswer: string): Promise<AnswerSuggestion[]> {
    const answers = await this.prisma.questionAnswer.findMany({
      where: { questionId, isActive: true },
      orderBy: { position: "asc" }
    });

    return answers
      .map((answer) => {
        const aliases = Array.isArray(answer.aliases) ? answer.aliases.map(String) : [];
        const bestScore = Math.max(
          scoreTextMatch(answer.answerText, rawAnswer),
          scoreTextMatch(answer.normalizedAnswer, rawAnswer),
          ...aliases.map((alias) => scoreTextMatch(alias, rawAnswer))
        );

        return {
          answerId: answer.id,
          answerText: answer.answerText,
          points: answer.points,
          score: Number(bestScore.toFixed(3)),
          needsHostApproval: bestScore < 0.92
        };
      })
      .filter((suggestion) => suggestion.score >= 0.45)
      .sort((a, b) => b.score - a.score);
  }

  async acceptAnswer(gameCode: string, roundId: string, playerId: string, answerId: string) {
    await this.prisma.playerAnswer.updateMany({
      where: { roundId, playerId, questionAnswerId: answerId },
      data: { isAccepted: true, isCorrect: true }
    });

    return this.revealAnswer(gameCode, roundId, answerId);
  }

  async rejectAnswer(gameCode: string, roundId: string, playerId: string) {
    const game = await this.prisma.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
    await this.recordEvent(game.id, "ANSWER_SUBMITTED", {
      actorPlayerId: playerId,
      payload: { roundId, rejected: true }
    });

    return this.createGameState(game.id);
  }

  async revealAnswer(gameCode: string, roundId: string, answerId: string) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
      const answer = await tx.questionAnswer.findUniqueOrThrow({ where: { id: answerId } });

      await tx.roundRevealedAnswer.upsert({
        where: { roundId_answerId: { roundId, answerId } },
        update: {},
        create: {
          roundId,
          answerId,
          pointsAwarded: answer.points
        }
      });

      const bankedPoints = await this.calculateRoundScoreTx(tx, roundId);

      await tx.gameRound.update({
        where: { id: roundId },
        data: { bankedPoints }
      });

      await tx.gameEvent.create({
        data: {
          gameId: game.id,
          type: "ANSWER_REVEALED",
          payload: { roundId, answerId, points: answer.points, bankedPoints }
        }
      });

      return this.createGameStateTx(tx, game.id);
    });
  }

  async addStrike(gameCode: string, roundId: string, teamId: string) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
      const round = await tx.gameRound.update({
        where: { id: roundId },
        data: { strikes: { increment: 1 } }
      });

      // Strikes per team are derived from STRIKE_ADDED events for this round.
      const teamStrikeEvents = await tx.gameEvent.findMany({
        where: { gameId: game.id, type: "STRIKE_ADDED" }
      });
      const teamStrikes = teamStrikeEvents.filter((e) => {
        const p = (e.payload ?? {}) as { roundId?: string; teamId?: string };
        return p.roundId === roundId && p.teamId === teamId;
      }).length + 1; // +1 includes the strike about to be created below

      const reachedLimit = teamStrikes >= 3;
      await tx.gameEvent.create({
        data: {
          gameId: game.id,
          type: "STRIKE_ADDED",
          payload: { roundId, teamId, strikes: round.strikes, teamStrikes, reachedLimit }
        }
      });

      if (reachedLimit) {
        await this.startStealTx(tx, game.id, roundId);
      }

      return this.createGameStateTx(tx, game.id);
    });
  }

  async startSteal(gameCode: string, roundId: string) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
      await this.startStealTx(tx, game.id, roundId);
      return this.createGameStateTx(tx, game.id);
    });
  }

  async resolveSteal(gameCode: string, roundId: string, teamId: string, answerId: string | undefined, isCorrect: boolean) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
      if (isCorrect && answerId) {
        await this.revealAnswerTx(tx, game.id, roundId, answerId);
      }

      await tx.gameEvent.create({
        data: {
          gameId: game.id,
          type: "STEAL_RESOLVED",
          payload: { roundId, teamId, answerId, isCorrect }
        }
      });

      return this.completeRoundTx(tx, game.id, roundId, isCorrect ? teamId : undefined);
    });
  }

  async completeRound(gameCode: string, roundId: string) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
      return this.completeRoundTx(tx, game.id, roundId);
    });
  }

  async calculateRoundScore(roundId: string) {
    return this.calculateRoundScoreTx(this.prisma, roundId);
  }

  applyMultiplier(points: number, multiplier: number) {
    return points * multiplier;
  }

  async startFastMoney(gameCode: string, teamId: string, playerOneId: string, playerTwoId: string) {
    const game = await this.prisma.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
    const round = await this.prisma.fastMoneyRound.create({
      data: {
        gameId: game.id,
        teamId,
        playerOneId,
        playerTwoId,
        status: "FACEOFF",
        startedAt: new Date()
      }
    });

    await this.prisma.game.update({
      where: { id: game.id },
      data: {
        status: "FAST_MONEY",
        mode: "FAST_MONEY",
        events: {
          create: {
            type: "FAST_MONEY_STARTED",
            payload: { fastMoneyRoundId: round.id, teamId, playerOneId, playerTwoId }
          }
        }
      }
    });

    return { round, gameState: await this.createGameState(game.id) };
  }

  async submitFastMoneyAnswer(fastMoneyRoundId: string, playerId: string, questionId: string, rawAnswer: string) {
    const duplicate = await this.detectDuplicateFastMoneyAnswer(fastMoneyRoundId, rawAnswer);
    const suggestions = await this.suggestAnswerMatch(questionId, rawAnswer);
    const best = suggestions[0];

    const answer = await this.prisma.fastMoneyAnswer.create({
      data: {
        fastMoneyRoundId,
        playerId,
        questionId,
        rawAnswer,
        normalizedAnswer: normalizeAnswer(rawAnswer),
        questionAnswerId: duplicate ? undefined : best?.answerId,
        points: duplicate ? 0 : best?.points ?? 0,
        isDuplicate: duplicate
      }
    });

    const fmRound = await this.prisma.fastMoneyRound.findUniqueOrThrow({
      where: { id: fastMoneyRoundId },
      select: { gameId: true }
    });

    await this.prisma.gameEvent.create({
      data: {
        gameId: fmRound.gameId,
        actorPlayerId: playerId,
        type: "FAST_MONEY_ANSWER_SUBMITTED",
        payload: {
          fastMoneyRoundId,
          questionId,
          answerId: answer.id,
          points: answer.points,
          isDuplicate: duplicate
        }
      }
    });

    return { answer, duplicate, suggestions };
  }

  async detectDuplicateFastMoneyAnswer(fastMoneyRoundId: string, rawAnswer: string) {
    const normalized = normalizeAnswer(rawAnswer);
    const existing = await this.prisma.fastMoneyAnswer.findFirst({
      where: { fastMoneyRoundId, normalizedAnswer: normalized }
    });

    return Boolean(existing);
  }

  async completeFastMoney(fastMoneyRoundId: string) {
    const answers = await this.prisma.fastMoneyAnswer.findMany({ where: { fastMoneyRoundId } });
    const totalPoints = answers.reduce((total, answer) => total + answer.points, 0);

    const round = await this.prisma.fastMoneyRound.update({
      where: { id: fastMoneyRoundId },
      data: {
        status: "COMPLETED",
        completedAt: new Date(),
        totalPoints
      }
    });

    await this.prisma.game.update({
      where: { id: round.gameId },
      data: {
        status: "FINISHED",
        events: {
          create: {
            type: "FAST_MONEY_COMPLETED",
            payload: { fastMoneyRoundId, totalPoints, reachedTarget: totalPoints >= 200 }
          }
        }
      }
    });

    return { round, totalPoints, reachedTarget: totalPoints >= 200 };
  }

  async finishGame(gameCode: string) {
    const game = await this.prisma.game.update({
      where: { code: gameCode.toUpperCase() },
      data: {
        status: "FINISHED",
        events: { create: { type: "GAME_FINISHED", payload: {} } }
      }
    });

    return this.createGameState(game.id);
  }

  private async startStealTx(tx: PrismaTx, gameId: string, roundId: string) {
    const round = await tx.gameRound.findUniqueOrThrow({ where: { id: roundId } });
    const teams = await tx.team.findMany({ where: { gameId }, orderBy: { sortOrder: "asc" } });
    const stealTeam = teams.find((team: { id: string }) => team.id !== round.controlTeamId);

    await tx.gameRound.update({
      where: { id: roundId },
      data: {
        status: "STEAL_ATTEMPT",
        stealTeamId: stealTeam?.id
      }
    });
    await tx.game.update({
      where: { id: gameId },
      data: {
        status: "STEAL_ATTEMPT",
        activeTeamId: stealTeam?.id,
        events: {
          create: {
            type: "STEAL_STARTED",
            payload: { roundId, stealTeamId: stealTeam?.id }
          }
        }
      }
    });
  }

  private async revealAnswerTx(tx: PrismaTx, gameId: string, roundId: string, answerId: string) {
    const answer = await tx.questionAnswer.findUniqueOrThrow({ where: { id: answerId } });
    await tx.roundRevealedAnswer.upsert({
      where: { roundId_answerId: { roundId, answerId } },
      update: {},
      create: { roundId, answerId, pointsAwarded: answer.points }
    });

    const bankedPoints = await this.calculateRoundScoreTx(tx, roundId);
    await tx.gameRound.update({ where: { id: roundId }, data: { bankedPoints } });
    await tx.gameEvent.create({
      data: {
        gameId,
        type: "ANSWER_REVEALED",
        payload: { roundId, answerId, points: answer.points, bankedPoints }
      }
    });
  }

  private async completeRoundTx(tx: PrismaTx, gameId: string, roundId: string, forcedWinnerTeamId?: string) {
    const round = await tx.gameRound.findUniqueOrThrow({ where: { id: roundId } });
    const winningTeamId = forcedWinnerTeamId ?? round.controlTeamId ?? round.stealTeamId;
    const awardedPoints = this.applyMultiplier(round.bankedPoints, round.multiplier);

    if (winningTeamId) {
      await tx.team.update({
        where: { id: winningTeamId },
        data: { score: { increment: awardedPoints } }
      });
    }

    await tx.gameRound.update({
      where: { id: roundId },
      data: {
        status: "COMPLETED",
        completedAt: new Date(),
        winningTeamId,
        awardedPoints
      }
    });
    await tx.game.update({
      where: { id: gameId },
      data: {
        status: "ROUND_SUMMARY",
        activeTeamId: null,
        events: {
          create: [
            {
              type: "SCORE_UPDATED",
              payload: { roundId, winningTeamId, awardedPoints }
            },
            {
              type: "ROUND_COMPLETED",
              payload: { roundId, winningTeamId, awardedPoints }
            }
          ]
        }
      }
    });

    return this.createGameStateTx(tx, gameId);
  }

  private async calculateRoundScoreTx(tx: PrismaTx | PrismaService, roundId: string) {
    const revealed = await tx.roundRevealedAnswer.findMany({ where: { roundId } });
    return revealed.reduce((total: number, item: { pointsAwarded: number }) => total + item.pointsAwarded, 0);
  }

  private async recordEvent(
    gameId: string,
    type: string,
    event: { actorPlayerId?: string; actorUserId?: string; payload: Record<string, unknown> }
  ) {
    await this.prisma.gameEvent.create({
      data: {
        gameId,
        type: type as never,
        actorPlayerId: event.actorPlayerId,
        actorUserId: event.actorUserId,
        payload: event.payload as never
      }
    });
  }

  private async createGameStateTx(tx: PrismaTx, gameId: string): Promise<GameState> {
    const game = await tx.game.findUniqueOrThrow({
      where: { id: gameId },
      include: this.stateInclude()
    });

    return this.mapGameState(game);
  }

  private stateInclude() {
    return {
      teams: { include: { players: true }, orderBy: { sortOrder: "asc" as const } },
      players: { orderBy: { joinedAt: "asc" as const } },
      currentRound: {
        include: {
          question: { include: { answers: { orderBy: { position: "asc" as const } } } },
          revealedAnswers: true
        }
      },
      events: { orderBy: { createdAt: "desc" as const }, take: 30 }
    };
  }

  private mapGameState(game: any): GameState {
    const revealedIds = new Set<string>(game.currentRound?.revealedAnswers?.map((item: any) => item.answerId) ?? []);
    const teamStrikes: Record<string, number> = {};
    if (game.currentRound?.id) {
      for (const ev of game.events ?? []) {
        if (ev.type !== "STRIKE_ADDED") continue;
        const p = (ev.payload ?? {}) as { roundId?: string; teamId?: string };
        if (p.roundId !== game.currentRound.id || !p.teamId) continue;
        teamStrikes[p.teamId] = (teamStrikes[p.teamId] ?? 0) + 1;
      }
    }

    return {
      id: game.id,
      code: game.code,
      name: game.name,
      status: this.toClientStatus(game.status),
      mode: game.mode === "FAST_MONEY" ? "fast_money" : "classic",
      activeTeamId: game.activeTeamId,
      currentRoundId: game.currentRoundId,
      settings: game.settings ?? {},
      teams: game.teams.map((team: any) => ({
        id: team.id,
        name: team.name,
        score: team.score,
        color: team.color,
        sortOrder: team.sortOrder,
        isActive: team.isActive,
        players: team.players?.map((player: any) => this.mapPlayer(player)) ?? []
      })),
      players: game.players.map((player: any) => this.mapPlayer(player)),
      currentRound: game.currentRound
        ? {
            id: game.currentRound.id,
            roundNumber: game.currentRound.roundNumber,
            status: this.toClientStatus(game.currentRound.status) as never,
            multiplier: game.currentRound.multiplier,
            strikes: game.currentRound.strikes,
            teamStrikes,
            bankedPoints: game.currentRound.bankedPoints,
            awardedPoints: game.currentRound.awardedPoints,
            controlTeamId: game.currentRound.controlTeamId,
            stealTeamId: game.currentRound.stealTeamId,
            winningTeamId: game.currentRound.winningTeamId,
            question: game.currentRound.question
              ? {
                  id: game.currentRound.question.id,
                  text: game.currentRound.question.questionText,
                  category: game.currentRound.question.category,
                  difficulty: game.currentRound.question.difficulty,
                  answers: game.currentRound.question.answers.map((answer: any) => ({
                    id: answer.id,
                    text: answer.answerText,
                    points: answer.points,
                    position: answer.position,
                    aliases: Array.isArray(answer.aliases) ? answer.aliases.map(String) : [],
                    isRevealed: revealedIds.has(answer.id)
                  }))
                }
              : null
          }
        : null,
      events: game.events.map((event: any) => ({
        id: event.id,
        type: this.toClientStatus(event.type) as never,
        payload: event.payload ?? {},
        createdAt: event.createdAt.toISOString()
      }))
    };
  }

  private mapPlayer(player: any) {
    return {
      id: player.id,
      name: player.name,
      teamId: player.teamId,
      status: this.toClientStatus(player.status) as never,
      isConnected: player.isConnected,
      joinedAt: player.joinedAt.toISOString()
    };
  }

  private toClientStatus<T extends string>(value: string): T {
    return value.toLowerCase() as T;
  }
}
