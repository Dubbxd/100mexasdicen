import { Body, Controller, Delete, Param, Patch } from "@nestjs/common";
import { TeamsService } from "../teams/teams.service";
import { PlayersService } from "./players.service";

@Controller("games/:code/players")
export class PlayersController {
  constructor(
    private readonly players: PlayersService,
    private readonly teams: TeamsService
  ) {}

  @Patch(":playerId/team")
  selectTeam(@Param("code") code: string, @Param("playerId") playerId: string, @Body("teamId") teamId: string) {
    return this.teams.updatePlayerTeam(code, playerId, teamId);
  }

  @Patch(":playerId/status")
  updateStatus(@Param("playerId") playerId: string, @Body("status") status: string) {
    return this.players.updateStatus(playerId, status);
  }

  @Delete(":playerId")
  remove(@Param("playerId") playerId: string) {
    return this.players.remove(playerId);
  }
}
