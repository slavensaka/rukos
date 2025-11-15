const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkProjects() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { order: 'asc' }
    });

    console.log('Total projects in database:', projects.length);
    console.log('\nAll projects:');
    projects.forEach(p => {
      console.log(`- ${p.title} (${p.slug}) - Order: ${p.order}, Archived: ${p.archived}`);
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkProjects();
