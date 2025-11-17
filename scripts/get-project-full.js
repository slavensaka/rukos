const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function getProject() {
  const slug = process.argv[2];
  if (!slug) {
    console.error('Usage: node get-project-full.js <slug>');
    process.exit(1);
  }

  try {
    const project = await prisma.project.findUnique({
      where: { slug },
      include: {
        content: {
          orderBy: { order: 'asc' }
        }
      }
    });

    if (!project) {
      console.error(`Project with slug "${slug}" not found`);
      process.exit(1);
    }

    console.log(JSON.stringify(project, null, 2));
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

getProject();
