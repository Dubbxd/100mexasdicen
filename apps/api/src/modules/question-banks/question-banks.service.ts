import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import type { CreateQuestionBankDto, UpdateQuestionBankDto } from "./dto/question-bank.dto";

@Injectable()
export class QuestionBanksService {
  constructor(private readonly prisma: PrismaService) {}

  list(ownerId?: string) {
    return this.prisma.questionBank.findMany({
      where: ownerId ? { ownerId } : undefined,
      include: { _count: { select: { questions: true } } },
      orderBy: { updatedAt: "desc" }
    });
  }

  create(ownerId: string, dto: CreateQuestionBankDto) {
    return this.prisma.questionBank.create({
      data: {
        ownerId,
        title: dto.title,
        description: dto.description
      }
    });
  }

  findOne(id: string) {
    return this.prisma.questionBank.findUniqueOrThrow({
      where: { id },
      include: {
        questions: {
          include: { answers: { orderBy: { position: "asc" } } },
          orderBy: { sortOrder: "asc" }
        }
      }
    });
  }

  update(id: string, dto: UpdateQuestionBankDto) {
    return this.prisma.questionBank.update({
      where: { id },
      data: dto
    });
  }

  remove(id: string) {
    return this.prisma.questionBank.delete({ where: { id } });
  }
}
