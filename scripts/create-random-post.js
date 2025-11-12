require('dotenv').config({ path: '.env.local' });
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function createRandomPost() {
  console.log('🎲 Creating random Lorem Ipsum post...\n');

  try {
    const project = await prisma.project.create({
      data: {
        title: 'Lorem Ipsum Design',
        titleHr: 'Lorem Ipsum Dizajn',
        slug: `lorem-ipsum-${Date.now()}`,
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
        descriptionHr: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum. Donec in efficitur leo. In hac habitasse platea dictumst. Mauris dolor felis, sagittis at, luctus sed, aliquam non, tellus. Etiam ligula pede, sagittis quis, interdum ultricies, scelerisque eu.',
        coverImage: `https://picsum.photos/seed/lorem${Date.now()}/940/529`,
        category: 'Branding',
        year: '2024',
        client: 'Lorem Corporation',
        featured: false,
        archived: false,
        order: 1,
      },
    });

    console.log('✅ Project created successfully!');
    console.log(`   ID: ${project.id}`);
    console.log(`   Title: ${project.title}`);
    console.log(`   Slug: ${project.slug}`);
    console.log(`   Cover: ${project.coverImage}`);
    console.log('\n📝 Visit http://localhost:3000/admin to see the new project');
  } catch (error) {
    console.error('❌ Failed to create project:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

createRandomPost();
