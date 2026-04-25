import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import type { AuthenticatedRequest } from "../../common/guards/jwt-auth.guard";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { CreateQuestionBankDto, UpdateQuestionBankDto } from "./dto/question-bank.dto";
import { QuestionBanksService } from "./question-banks.service";

@Controller("question-banks")
export class QuestionBanksController {
  constructor(private readonly banks: QuestionBanksService) {}

  @Get()
  list() {
    return this.banks.list();
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() request: AuthenticatedRequest, @Body() dto: CreateQuestionBankDto) {
    return this.banks.create(request.user!.sub, dto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.banks.findOne(id);
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard)
  update(@Param("id") id: string, @Body() dto: UpdateQuestionBankDto) {
    return this.banks.update(id, dto);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard)
  remove(@Param("id") id: string) {
    return this.banks.remove(id);
  }
}
