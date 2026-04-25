import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const [users, banks, questions, answers] = await Promise.all([
    prisma.user.count(),
    prisma.questionBank.count(),
    prisma.question.count(),
    prisma.questionAnswer.count()
  ]);

  console.log(
    JSON.stringify(
      {
        users,
        banks,
        questions,
        answers
      },
      null,
      2
    )
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
