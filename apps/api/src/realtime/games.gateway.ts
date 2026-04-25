import { Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import type { OnGatewayConnection, OnGatewayDisconnect } from "@nestjs/websockets";
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  WsException
} from "@nestjs/websockets";
import { sanitizeGameStateForRole } from "@100-mexas-dicen/shared";
import type { Server, Socket } from "socket.io";
import { GameEngineService } from "../modules/game-engine/game-engine.service";
import { GamesService } from "../modules/games/games.service";
import { PrismaService } from "../modules/prisma/prisma.service";
import { TeamsService } from "../modules/teams/teams.service";

type SocketRole = "host" | "admin" | "player" | "display" | "guest";

type JoinPayload = {
  gameCode: string;
  playerId?: string;
  name?: string;
  teamId?: string;
};

type RoundPayload = { gameCode: string; roundId: string };

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
    credentials: true
  }
})
export class GamesGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(GamesGateway.name);

  constructor(
    private readonly engine: GameEngineService,
    private readonly games: GamesService,
    private readonly teams: TeamsService,
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService
  ) {}

  // ----- connection lifecycle -----

  async handleConnection(socket: Socket) {
    const token = (socket.handshake.auth as { token?: string } | undefined)?.token;
    socket.data.role = "guest" as SocketRole;

    if (token) {
      try {
        const payload = await this.jwt.verifyAsync<{
          sub: string;
          role: "HOST" | "ADMIN";
        }>(token, {
          secret: this.config.get<string>("JWT_SECRET") ?? "change-me-in-production"
        });
        socket.data.role = payload.role.toLowerCase() as SocketRole;
        socket.data.userId = payload.sub;
      } catch (error) {
        this.logger.warn(`Socket ${socket.id} provided invalid token`, error as Error);
      }
    }

    socket.emit("game:connected", { socketId: socket.id, role: socket.data.role });
  }

  async handleDisconnect(socket: Socket) {
    try {
      const player = await this.prisma.player.findFirst({ where: { socketId: socket.id } });
      if (!player) return;

      await this.prisma.player.update({
        where: { id: player.id },
        data: {
          isConnected: false,
          socketId: null,
          status: "DISCONNECTED",
          lastSeenAt: new Date()
        }
      });

      const game = await this.prisma.game.findUnique({ where: { id: player.gameId } });
      if (game) {
        this.server.to(`game:${game.code}`).emit("player:left", { playerId: player.id });
        await this.emitState(game.code);
      }
    } catch (err) {
      this.logger.error("handleDisconnect failed", err as Error);
    }
  }

  // ----- auth helpers -----

  private assertHost(socket: Socket) {
    const role = socket.data.role as SocketRole | undefined;
    if (role !== "host" && role !== "admin") {
      throw new WsException("Host privileges required");
    }
  }

  // ----- HOST events -----

  @SubscribeMessage("host:join")
  async hostJoin(@ConnectedSocket() socket: Socket, @MessageBody() payload: JoinPayload) {
    this.assertHost(socket);
    socket.data.gameCode = payload.gameCode;
    await socket.join(`game:${payload.gameCode}`);
    await socket.join(`host:${payload.gameCode}`);
    const state = await this.engine.getGameStateByCode(payload.gameCode);
    socket.emit("game:state_updated", sanitizeGameStateForRole(state, "host"));
  }

  @SubscribeMessage("host:start_game")
  async startGame(@ConnectedSocket() socket: Socket, @MessageBody() payload: { gameCode: string }) {
    this.assertHost(socket);
    await this.engine.startGame(payload.gameCode);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:start_round")
  async startRound(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { gameCode: string; questionId: string; multiplier?: number }
  ) {
    this.assertHost(socket);
    await this.engine.startRound(payload.gameCode, payload.questionId, payload.multiplier ?? 1);
    this.server.to(`game:${payload.gameCode}`).emit("round:started", payload);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:reveal_answer")
  async revealAnswer(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { gameCode: string; roundId: string; answerId: string }
  ) {
    this.assertHost(socket);
    await this.engine.revealAnswer(payload.gameCode, payload.roundId, payload.answerId);
    this.server.to(`game:${payload.gameCode}`).emit("answer:revealed", payload);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:add_strike")
  async addStrike(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { gameCode: string; roundId: string; teamId: string }
  ) {
    this.assertHost(socket);
    await this.engine.addStrike(payload.gameCode, payload.roundId, payload.teamId);
    this.server.to(`game:${payload.gameCode}`).emit("strike:added", payload);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:start_steal")
  async startSteal(@ConnectedSocket() socket: Socket, @MessageBody() payload: RoundPayload) {
    this.assertHost(socket);
    await this.engine.startSteal(payload.gameCode, payload.roundId);
    this.server.to(`game:${payload.gameCode}`).emit("steal:started", payload);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:resolve_steal")
  async resolveSteal(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    payload: { gameCode: string; roundId: string; teamId: string; answerId?: string; isCorrect: boolean }
  ) {
    this.assertHost(socket);
    await this.engine.resolveSteal(
      payload.gameCode,
      payload.roundId,
      payload.teamId,
      payload.answerId,
      payload.isCorrect
    );
    this.server.to(`game:${payload.gameCode}`).emit("steal:resolved", payload);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:complete_round")
  async completeRound(@ConnectedSocket() socket: Socket, @MessageBody() payload: RoundPayload) {
    this.assertHost(socket);
    await this.engine.completeRound(payload.gameCode, payload.roundId);
    this.server.to(`game:${payload.gameCode}`).emit("round:completed", payload);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:pause_game")
  async pauseGame(@ConnectedSocket() socket: Socket, @MessageBody() payload: { gameCode: string }) {
    this.assertHost(socket);
    const userId = socket.data.userId as string | undefined;
    if (!userId) throw new WsException("Unauthenticated host");
    await this.games.pause(payload.gameCode, userId);
    this.server.to(`game:${payload.gameCode}`).emit("game:paused", { gameCode: payload.gameCode });
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:resume_game")
  async resumeGame(@ConnectedSocket() socket: Socket, @MessageBody() payload: { gameCode: string }) {
    this.assertHost(socket);
    const userId = socket.data.userId as string | undefined;
    if (!userId) throw new WsException("Unauthenticated host");
    await this.games.resume(payload.gameCode, userId);
    this.server.to(`game:${payload.gameCode}`).emit("game:resumed", { gameCode: payload.gameCode });
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:finish_game")
  async finishGame(@ConnectedSocket() socket: Socket, @MessageBody() payload: { gameCode: string }) {
    this.assertHost(socket);
    await this.engine.finishGame(payload.gameCode);
    this.server.to(`game:${payload.gameCode}`).emit("game:finished", { gameCode: payload.gameCode });
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:start_fast_money")
  async startFastMoney(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    payload: { gameCode: string; teamId: string; playerOneId: string; playerTwoId: string }
  ) {
    this.assertHost(socket);
    const result = await this.engine.startFastMoney(
      payload.gameCode,
      payload.teamId,
      payload.playerOneId,
      payload.playerTwoId
    );
    this.server.to(`game:${payload.gameCode}`).emit("fast_money:started", { roundId: result.round.id });
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("host:complete_fast_money")
  async completeFastMoney(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { gameCode: string; fastMoneyRoundId: string }
  ) {
    this.assertHost(socket);
    const result = await this.engine.completeFastMoney(payload.fastMoneyRoundId);
    this.server.to(`game:${payload.gameCode}`).emit("fast_money:completed", {
      fastMoneyRoundId: payload.fastMoneyRoundId,
      totalPoints: result.totalPoints,
      reachedTarget: result.reachedTarget
    });
    await this.emitState(payload.gameCode);
  }

  // ----- DISPLAY -----

  @SubscribeMessage("display:join")
  async displayJoin(@ConnectedSocket() socket: Socket, @MessageBody() payload: JoinPayload) {
    socket.data.role = "display" as SocketRole;
    socket.data.gameCode = payload.gameCode;
    await socket.join(`game:${payload.gameCode}`);
    await socket.join(`display:${payload.gameCode}`);
    const state = await this.engine.getGameStateByCode(payload.gameCode);
    socket.emit("game:state_updated", sanitizeGameStateForRole(state, "display"));
  }

  // ----- PLAYER -----

  @SubscribeMessage("player:join")
  async playerJoin(@ConnectedSocket() socket: Socket, @MessageBody() payload: JoinPayload) {
    if (socket.data.role === "guest") socket.data.role = "player" as SocketRole;
    socket.data.gameCode = payload.gameCode;
    await socket.join(`game:${payload.gameCode}`);
    await socket.join(`players:${payload.gameCode}`);

    const result = await this.games.join(payload.gameCode, {
      name: payload.name ?? "Jugador",
      teamId: payload.teamId,
      playerId: payload.playerId
    });

    // Bind socket.id so disconnect can locate the player.
    await this.prisma.player.update({
      where: { id: result.player.id },
      data: { socketId: socket.id, isConnected: true, lastSeenAt: new Date() }
    });
    socket.data.playerId = result.player.id;

    this.server.to(`game:${payload.gameCode}`).emit("player:joined", result.player);
    await this.emitState(payload.gameCode);
    return result.player;
  }

  @SubscribeMessage("player:select_team")
  async playerSelectTeam(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { gameCode: string; playerId: string; teamId: string }
  ) {
    // Only the player themselves (or a host) can change a team assignment.
    const role = socket.data.role as SocketRole;
    const ownPlayerId = socket.data.playerId as string | undefined;
    if (role !== "host" && role !== "admin" && ownPlayerId !== payload.playerId) {
      throw new WsException("Cannot reassign another player");
    }
    await this.teams.updatePlayerTeam(payload.gameCode, payload.playerId, payload.teamId);
    this.server.to(`game:${payload.gameCode}`).emit("team:updated", payload);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("player:ready")
  async playerReady(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { gameCode: string; playerId: string }
  ) {
    const ownPlayerId = socket.data.playerId as string | undefined;
    if (ownPlayerId !== payload.playerId) {
      throw new WsException("Cannot mark another player as ready");
    }
    await this.prisma.player.update({
      where: { id: payload.playerId },
      data: { status: "READY" }
    });
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("player:buzzer_press")
  async buzzer(
    @ConnectedSocket() socket: Socket,
    @MessageBody() payload: { gameCode: string; roundId: string; playerId: string }
  ) {
    const ownPlayerId = socket.data.playerId as string | undefined;
    if (ownPlayerId !== payload.playerId) {
      throw new WsException("Cannot buzz on behalf of another player");
    }
    const result = await this.engine.resolveBuzzer(payload.gameCode, payload.roundId, payload.playerId);
    if (result.buzzer.isWinner) {
      this.server.to(`game:${payload.gameCode}`).emit("buzzer:winner", {
        playerId: payload.playerId,
        roundId: payload.roundId
      });
    }
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("player:submit_answer")
  async submitAnswer(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    payload: { gameCode: string; roundId: string; playerId: string; rawAnswer: string }
  ) {
    const ownPlayerId = socket.data.playerId as string | undefined;
    if (ownPlayerId !== payload.playerId) {
      throw new WsException("Cannot submit on behalf of another player");
    }
    const result = await this.engine.submitAnswer(
      payload.gameCode,
      payload.roundId,
      payload.playerId,
      payload.rawAnswer
    );
    this.server.to(`host:${payload.gameCode}`).emit("answer:submitted", result.submitted);
    this.server.to(`host:${payload.gameCode}`).emit("answer:suggestion", result.suggestions);
    await this.emitState(payload.gameCode);
  }

  @SubscribeMessage("player:submit_fast_money_answer")
  async submitFastMoneyAnswer(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    payload: {
      gameCode: string;
      fastMoneyRoundId: string;
      playerId: string;
      questionId: string;
      rawAnswer: string;
    }
  ) {
    const ownPlayerId = socket.data.playerId as string | undefined;
    const role = socket.data.role as SocketRole;
    // Allow the player themselves OR the host (in case host enters answer manually).
    if (role !== "host" && role !== "admin" && ownPlayerId !== payload.playerId) {
      throw new WsException("Cannot submit on behalf of another player");
    }
    const result = await this.engine.submitFastMoneyAnswer(
      payload.fastMoneyRoundId,
      payload.playerId,
      payload.questionId,
      payload.rawAnswer
    );
    this.server.to(`host:${payload.gameCode}`).emit("fast_money:answer_submitted", {
      fastMoneyRoundId: payload.fastMoneyRoundId,
      answer: result.answer,
      duplicate: result.duplicate,
      suggestions: result.suggestions
    });
    await this.emitState(payload.gameCode);
  }

  // ----- helpers -----

  private async emitState(gameCode: string) {
    const state = await this.engine.getGameStateByCode(gameCode);
    this.server.to(`host:${gameCode}`).emit("game:state_updated", sanitizeGameStateForRole(state, "host"));
    this.server.to(`players:${gameCode}`).emit("game:state_updated", sanitizeGameStateForRole(state, "player"));
    this.server.to(`display:${gameCode}`).emit("game:state_updated", sanitizeGameStateForRole(state, "display"));
  }
}
