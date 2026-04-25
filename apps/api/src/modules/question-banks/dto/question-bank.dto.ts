import { IsOptional, IsString, Length } from "class-validator";

export class CreateQuestionBankDto {
  @IsString()
  @Length(2, 100)
  title!: string;

  @IsOptional()
  @IsString()
  @Length(0, 400)
  description?: string;
}

export class UpdateQuestionBankDto {
  @IsOptional()
  @IsString()
  @Length(2, 100)
  title?: string;

  @IsOptional()
  @IsString()
  @Length(0, 400)
  description?: string;
}
