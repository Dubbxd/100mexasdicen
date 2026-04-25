import { IsOptional, IsString, Length } from "class-validator";

export class CreateGameDto {
  @IsString()
  @Length(2, 80)
  name!: string;

  @IsString()
  questionBankId!: string;

  @IsOptional()
  @IsString()
  teamAName?: string;

  @IsOptional()
  @IsString()
  teamBName?: string;
}

export class JoinGameDto {
  @IsString()
  @Length(2, 40)
  name!: string;

  @IsOptional()
  @IsString()
  teamId?: string;

  @IsOptional()
  @IsString()
  playerId?: string;
}
