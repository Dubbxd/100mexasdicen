import { Body, Controller, Get, Param, Post, Req, UseGuards } from "@nestjs/common";
import type { AuthenticatedRequest } from "../../common/guards/jwt-auth.guard";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { CreateGameDto, JoinGameDto } from "./dto/games.dto";
import { GamesService } from "./games.service";

@Controller("games")
export class GamesController {
  constructor(private readonly games: GamesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() request: AuthenticatedRequest, @Body() dto: CreateGameDto) {
    return this.games.create(request.user!.sub, dto);
  }

  @Get(":code")
  findByCode(@Param("code") code: string) {
    return this.games.findByCode(code);
  }

  @Post(":code/join")
  join(@Param("code") code: string, @Body() dto: JoinGameDto) {
    return this.games.join(code, dto);
  }

  @Post(":code/start")
  @UseGuards(JwtAuthGuard)
  start(@Req() request: AuthenticatedRequest, @Param("code") code: string) {
    return this.games.start(code, request.user!.sub);
  }

  @Post(":code/pause")
  @UseGuards(JwtAuthGuard)
  pause(@Req() request: AuthenticatedRequest, @Param("code") code: string) {
    return this.games.pause(code, request.user!.sub);
  }

  @Post(":code/resume")
  @UseGuards(JwtAuthGuard)
  resume(@Req() request: AuthenticatedRequest, @Param("code") code: string) {
    return this.games.resume(code, request.user!.sub);
  }

  @Post(":code/finish")
  @UseGuards(JwtAuthGuard)
  finish(@Req() request: AuthenticatedRequest, @Param("code") code: string) {
    return this.games.finish(code, request.user!.sub);
  }
}
