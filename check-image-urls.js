const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.production' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function check() {
  const { data: projects, error } = await supabase
    .from('Project')
    .select('slug, coverImage, media, contentBlocks')
    .limit(5);

  if (error) {
    console.error('Error:', error);
    return;
  }

  console.log('\nChecking image URLs in production database:\n');

  projects.forEach(project => {
    console.log(`\n📁 ${project.slug}`);
    console.log(`   Cover: ${project.coverImage}`);

    if (project.media && project.media.length > 0) {
      console.log(`   Media (first): ${project.media[0]}`);
    }

    if (project.contentBlocks && project.contentBlocks.length > 0) {
      const firstImage = project.contentBlocks.find(b => b.type === 'image');
      if (firstImage) {
        console.log(`   ContentBlock (first): ${firstImage.content}`);
      }
    }
  });
}

check();
