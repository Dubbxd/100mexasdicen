import { Injectable, NotFoundException } from "@nestjs/common";
import { randomBytes } from "node:crypto";
import { PrismaService } from "../prisma/prisma.service";
import type { CreateGameDto, JoinGameDto } from "./dto/games.dto";

@Injectable()
export class GamesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(hostId: string, dto: CreateGameDto) {
    const code = await this.createUniqueGameCode();
    const game = await this.prisma.game.create({
      data: {
        code,
        hostId,
        questionBankId: dto.questionBankId,
        name: dto.name,
        settings: {
          appName: "100 mexas dicen",
          strikeLimit: 3,
          fastMoneyTarget: 200
        },
        teams: {
          create: [
            { name: dto.teamAName ?? "Equipo Sol", sortOrder: 1, color: "#FACC15" },
            { name: dto.teamBName ?? "Equipo Neon", sortOrder: 2, color: "#22C55E" }
          ]
        },
        events: {
          create: {
            type: "GAME_CREATED",
            actorUserId: hostId,
            payload: { code }
          }
        }
      },
      include: this.gameInclude()
    });

    return game;
  }

  findByCode(code: string) {
    return this.prisma.game.findUniqueOrThrow({
      where: { code: code.toUpperCase() },
      include: this.gameInclude()
    });
  }

  async join(code: string, dto: JoinGameDto) {
    const game = await this.prisma.game.findUnique({
      where: { code: code.toUpperCase() },
      include: { teams: true }
    });

    if (!game) {
      throw new NotFoundException("Game not found");
    }

    const teamId = dto.teamId ?? game.teams.sort((a, b) => a.sortOrder - b.sortOrder)[0]?.id;
    const player = dto.playerId
      ? await this.prisma.player.update({
          where: { id: dto.playerId },
          data: { name: dto.name, teamId, isConnected: true, lastSeenAt: new Date(), status: "JOINED" }
        })
      : await this.prisma.player.create({
          data: {
            gameId: game.id,
            name: dto.name,
            teamId,
            status: "JOINED",
            isConnected: true
          }
        });

    await this.prisma.gameEvent.create({
      data: {
        gameId: game.id,
        actorPlayerId: player.id,
        type: "PLAYER_JOINED",
        payload: { playerId: player.id, name: player.name, teamId: player.teamId }
      }
    });

    return { player, game: await this.findByCode(game.code) };
  }

  start(code: string, hostId: string) {
    return this.updateStatus(code, "READY", "GAME_STARTED", hostId);
  }

  pause(code: string, hostId: string) {
    return this.updateStatus(code, "PAUSED", "GAME_PAUSED", hostId);
  }

  resume(code: string, hostId: string) {
    return this.updateStatus(code, "READY", "GAME_RESUMED", hostId);
  }

  finish(code: string, hostId: string) {
    return this.updateStatus(code, "FINISHED", "GAME_FINISHED", hostId);
  }

  private async updateStatus(code: string, status: "READY" | "PAUSED" | "FINISHED", eventType: "GAME_STARTED" | "GAME_PAUSED" | "GAME_RESUMED" | "GAME_FINISHED", hostId: string) {
    const game = await this.prisma.game.update({
      where: { code: code.toUpperCase() },
      data: {
        status,
        events: {
          create: {
            type: eventType,
            actorUserId: hostId,
            payload: { status }
          }
        }
      },
      include: this.gameInclude()
    });

    return game;
  }

  private async createUniqueGameCode() {
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const code = randomBytes(3).toString("hex").toUpperCase();
      const existing = await this.prisma.game.findUnique({ where: { code } });
      if (!existing) {
        return code;
      }
    }

    throw new Error("Unable to create unique game code");
  }

  private gameInclude() {
    return {
      teams: { include: { players: true }, orderBy: { sortOrder: "asc" as const } },
      players: { orderBy: { joinedAt: "asc" as const } },
      currentRound: {
        include: {
          question: { include: { answers: { orderBy: { position: "asc" as const } } } },
          revealedAnswers: true
        }
      },
      events: { orderBy: { createdAt: "desc" as const }, take: 25 }
    };
  }
}
