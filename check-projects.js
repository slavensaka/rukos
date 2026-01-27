const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function checkProject(slug) {
  console.log(`\n=== ${slug} ===\n`);

  const { data: project, error } = await supabase
    .from('Project')
    .select('coverImage, media, contentBlocks')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error:', error);
    return;
  }

  console.log('Cover Image:');
  console.log(`  ${project.coverImage || '(none)'}\n`);

  if (project.media && project.media.length > 0) {
    console.log(`Media (${project.media.length} images):`);
    project.media.slice(0, 3).forEach((url, i) => console.log(`  [${i}]: ${url}`));
    if (project.media.length > 3) {
      console.log(`  ... and ${project.media.length - 3} more`);
    }
    console.log('');
  }

  if (project.contentBlocks) {
    const imageBlocks = project.contentBlocks.filter(b => b.type === 'image');
    if (imageBlocks.length > 0) {
      console.log(`Content Blocks (${imageBlocks.length} images):`);
      imageBlocks.slice(0, 3).forEach((b, i) => console.log(`  [${i}]: ${b.content}`));
      if (imageBlocks.length > 3) {
        console.log(`  ... and ${imageBlocks.length - 3} more`);
      }
    }
  }
}

async function main() {
  const slugs = process.argv.slice(2);

  if (slugs.length === 0) {
    console.log('Usage: node check-projects.js <slug1> [slug2] ...');
    return;
  }

  for (const slug of slugs) {
    await checkProject(slug);
  }
}

main().catch(console.error);
