import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { AnswerInputDto, CreateQuestionDto, UpdateQuestionDto } from "./dto/question.dto";
import { QuestionsService } from "./questions.service";

@Controller()
export class QuestionsController {
  constructor(private readonly questions: QuestionsService) {}

  @Post("questions")
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateQuestionDto) {
    return this.questions.create(dto);
  }

  @Get("questions/:id")
  findOne(@Param("id") id: string) {
    return this.questions.findOne(id);
  }

  @Patch("questions/:id")
  @UseGuards(JwtAuthGuard)
  update(@Param("id") id: string, @Body() dto: UpdateQuestionDto) {
    return this.questions.update(id, dto);
  }

  @Delete("questions/:id")
  @UseGuards(JwtAuthGuard)
  remove(@Param("id") id: string) {
    return this.questions.remove(id);
  }

  @Post("questions/:id/answers")
  @UseGuards(JwtAuthGuard)
  createAnswer(@Param("id") questionId: string, @Body() dto: AnswerInputDto) {
    return this.questions.createAnswer(questionId, dto);
  }

  @Patch("answers/:id")
  @UseGuards(JwtAuthGuard)
  updateAnswer(@Param("id") id: string, @Body() dto: Partial<AnswerInputDto>) {
    return this.questions.updateAnswer(id, dto);
  }

  @Delete("answers/:id")
  @UseGuards(JwtAuthGuard)
  removeAnswer(@Param("id") id: string) {
    return this.questions.removeAnswer(id);
  }
}
