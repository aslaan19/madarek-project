import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const members = [
    'فيصل الزهراني',
    'أحمد أمير',
    'وليد الرميحي',
    'محمد الغامدي',
    'عبدالله السعيد'
  ];

  for (const name of members) {
    await prisma.member.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());