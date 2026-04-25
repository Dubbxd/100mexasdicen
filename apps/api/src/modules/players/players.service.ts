import { BadRequestException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

const allowedStatuses = new Set(["JOINED", "READY", "DISCONNECTED", "KICKED"]);

@Injectable()
export class PlayersService {
  constructor(private readonly prisma: PrismaService) {}

  updateStatus(playerId: string, status: string) {
    const normalized = status.toUpperCase();
    if (!allowedStatuses.has(normalized)) {
      throw new BadRequestException("Invalid player status");
    }

    return this.prisma.player.update({
      where: { id: playerId },
      data: { status: normalized as "JOINED" | "READY" | "DISCONNECTED" | "KICKED" }
    });
  }

  remove(playerId: string) {
    return this.prisma.player.delete({ where: { id: playerId } });
  }
}
