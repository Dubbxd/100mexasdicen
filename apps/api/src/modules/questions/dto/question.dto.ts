import { Type } from "class-transformer";
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Min,
  ValidateNested
} from "class-validator";

export class AnswerInputDto {
  @IsString()
  @Length(1, 120)
  answerText!: string;

  @IsInt()
  @Min(1)
  points!: number;

  @IsInt()
  @Min(1)
  position!: number;

  @IsArray()
  @IsString({ each: true })
  aliases!: string[];
}

export class CreateQuestionDto {
  @IsString()
  bankId!: string;

  @IsString()
  @Length(4, 200)
  questionText!: string;

  @IsString()
  @Length(2, 80)
  category!: string;

  @IsOptional()
  @IsString()
  difficulty?: string;

  @IsOptional()
  @IsInt()
  sortOrder?: number;

  @IsArray()
  @ArrayMinSize(3)
  @ValidateNested({ each: true })
  @Type(() => AnswerInputDto)
  answers!: AnswerInputDto[];
}

export class UpdateQuestionDto {
  @IsOptional()
  @IsString()
  @Length(4, 200)
  questionText?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  difficulty?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
