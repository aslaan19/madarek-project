// 📄 prisma/seed.ts
// Create this file to seed your database with all members

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const members = [
    // From Image 1
    'أحمد أمير',
    'إياد سالم',
    'تميم القاسم',
    'حسن الغضبان',
    'خالد آل سيف',
    'خالد الديحاني',
    'خالد العولقي',
    'خالد النجدي',
    'راكان العبداللطيف',
    'سعود العلمي',
    'عامر سفياني',
    'عبدالرحمن البركان',
    'عبدالحسن الشهري',
    'عبدالحسن الغامدي',
    
    // From Image 2
    'عبدالله أصلان',
    'عبدالله الخالدي',
    'فيصل الزهراني',
    'محمد الزهراني',
    'مصعب اللحياني',
    'ناصر القحطاني',
    'نواف الخان',
    'هارون فاضل',
    'وليد الرميحي',
    'يوسف الصباح'
  ];

  console.log('🌱 Starting to seed database...');

  for (const name of members) {
    try {
      await prisma.member.upsert({
        where: { name },
        update: {},
        create: { name }
      });
      console.log(`✅ Added: ${name}`);
    } catch (error) {
      console.error(`❌ Failed to add: ${name}`, error);
    }
  }

  console.log('✨ Seeding completed!');
  console.log(`📊 Total members: ${members.length}`);
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });