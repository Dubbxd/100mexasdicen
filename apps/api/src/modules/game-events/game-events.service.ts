import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class GameEventsService {
  constructor(private readonly prisma: PrismaService) {}

  async listForGame(code: string) {
    const game = await this.prisma.game.findUniqueOrThrow({ where: { code: code.toUpperCase() } });
    return this.prisma.gameEvent.findMany({
      where: { gameId: game.id },
      orderBy: { createdAt: "desc" },
      take: 100
    });
  }
}
