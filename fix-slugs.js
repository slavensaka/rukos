const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function fixSlugs() {
  console.log('=== Checking for corrupted slugs ===\n');

  const { data: projects, error } = await supabase
    .from('Project')
    .select('id, slug, title');

  if (error) {
    console.error('Error fetching projects:', error);
    return;
  }

  console.log(`Checking ${projects.length} projects...\n`);

  let fixedCount = 0;

  for (const project of projects) {
    // Check if slug contains HTML tags or is too long
    if (project.slug.includes('<') || project.slug.includes('>') || project.slug.length > 100) {
      console.log(`\n❌ CORRUPTED SLUG FOUND:`);
      console.log(`   Project: ${project.title}`);
      console.log(`   Bad slug: ${project.slug.substring(0, 100)}...`);

      // Generate proper slug from title
      const properSlug = project.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      console.log(`   Fixed slug: ${properSlug}`);

      // Update in database
      const { error: updateError } = await supabase
        .from('Project')
        .update({ slug: properSlug })
        .eq('id', project.id);

      if (updateError) {
        console.log(`   ✗ Failed to update: ${updateError.message}`);
      } else {
        console.log(`   ✓ Updated successfully!`);
        fixedCount++;
      }
    } else {
      console.log(`✓ ${project.title}: OK (${project.slug})`);
    }
  }

  console.log(`\n=== Summary ===`);
  console.log(`Total projects: ${projects.length}`);
  console.log(`Fixed slugs: ${fixedCount}`);
  console.log(`Healthy slugs: ${projects.length - fixedCount}`);
}

fixSlugs();
