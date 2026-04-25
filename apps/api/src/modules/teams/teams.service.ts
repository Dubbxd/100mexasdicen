import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  updatePlayerTeam(gameCode: string, playerId: string, teamId: string) {
    return this.prisma.$transaction(async (tx) => {
      const game = await tx.game.findUniqueOrThrow({ where: { code: gameCode.toUpperCase() } });
      const player = await tx.player.update({
        where: { id: playerId },
        data: { teamId }
      });

      await tx.gameEvent.create({
        data: {
          gameId: game.id,
          actorPlayerId: playerId,
          type: "TEAM_UPDATED",
          payload: { playerId, teamId }
        }
      });

      return player;
    });
  }
}
