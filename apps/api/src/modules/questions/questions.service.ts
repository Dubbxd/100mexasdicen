import { BadRequestException, Injectable } from "@nestjs/common";
import { normalizeAnswer } from "@100-mexas-dicen/shared";
import { PrismaService } from "../prisma/prisma.service";
import type { AnswerInputDto, CreateQuestionDto, UpdateQuestionDto } from "./dto/question.dto";

@Injectable()
export class QuestionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateQuestionDto) {
    this.validateAnswerPositions(dto.answers);

    return this.prisma.question.create({
      data: {
        bankId: dto.bankId,
        questionText: dto.questionText,
        normalizedQuestion: normalizeAnswer(dto.questionText),
        category: dto.category,
        difficulty: dto.difficulty ?? "easy",
        sortOrder: dto.sortOrder ?? 0,
        answers: {
          create: dto.answers.map((answer) => ({
            answerText: answer.answerText,
            normalizedAnswer: normalizeAnswer(answer.answerText),
            points: answer.points,
            position: answer.position,
            aliases: answer.aliases.map(normalizeAnswer)
          }))
        }
      },
      include: { answers: { orderBy: { position: "asc" } } }
    });
  }

  findOne(id: string) {
    return this.prisma.question.findUniqueOrThrow({
      where: { id },
      include: { answers: { orderBy: { position: "asc" } } }
    });
  }

  update(id: string, dto: UpdateQuestionDto) {
    return this.prisma.question.update({
      where: { id },
      data: {
        ...dto,
        normalizedQuestion: dto.questionText ? normalizeAnswer(dto.questionText) : undefined
      },
      include: { answers: { orderBy: { position: "asc" } } }
    });
  }

  remove(id: string) {
    return this.prisma.question.delete({ where: { id } });
  }

  createAnswer(questionId: string, dto: AnswerInputDto) {
    return this.prisma.questionAnswer.create({
      data: {
        questionId,
        answerText: dto.answerText,
        normalizedAnswer: normalizeAnswer(dto.answerText),
        points: dto.points,
        position: dto.position,
        aliases: dto.aliases.map(normalizeAnswer)
      }
    });
  }

  updateAnswer(id: string, dto: Partial<AnswerInputDto>) {
    return this.prisma.questionAnswer.update({
      where: { id },
      data: {
        answerText: dto.answerText,
        normalizedAnswer: dto.answerText ? normalizeAnswer(dto.answerText) : undefined,
        points: dto.points,
        position: dto.position,
        aliases: dto.aliases?.map(normalizeAnswer)
      }
    });
  }

  removeAnswer(id: string) {
    return this.prisma.questionAnswer.delete({ where: { id } });
  }

  private validateAnswerPositions(answers: AnswerInputDto[]) {
    const positions = new Set(answers.map((answer) => answer.position));
    if (positions.size !== answers.length) {
      throw new BadRequestException("Answer positions cannot repeat");
    }
  }
}
