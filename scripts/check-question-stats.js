const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkStats() {
  try {
    const activeCount = await prisma.question.count({
      where: { archived: false }
    });

    const archivedCount = await prisma.question.count({
      where: { archived: true }
    });

    const mandatoryCount = await prisma.question.count({
      where: { mandatory: true }
    });

    const mandatoryByChapter = await prisma.question.groupBy({
      by: ['chapter'],
      where: { mandatory: true },
      _count: { id: true }
    });

    console.log('Active questions:', activeCount);
    console.log('Archived questions:', archivedCount);
    console.log('Mandatory questions:', mandatoryCount);
    console.log('Mandatory distributed across:', mandatoryByChapter.length, 'chapters');

    console.log('\nMandatory by chapter:');
    mandatoryByChapter.forEach(item => {
      console.log(`Chapter ${item.chapter}: ${item._count.id} mandatory`);
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkStats();
