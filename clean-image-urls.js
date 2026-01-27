const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

function sanitizeUrl(url) {
  if (!url) return '';

  // Remove HTML tags
  const withoutTags = url.replace(/<[^>]*>/g, '').trim();

  // Decode HTML entities
  const decoded = withoutTags
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");

  return decoded;
}

async function cleanImageUrls() {
  console.log('=== Cleaning Image URLs in Database ===\n');

  const { data: projects, error } = await supabase
    .from('Project')
    .select('*');

  if (error) {
    console.error('Error fetching projects:', error);
    return;
  }

  console.log(`Checking ${projects.length} projects...\n`);

  let fixedCount = 0;

  for (const project of projects) {
    let needsUpdate = false;
    const updates = {};

    // Check coverImage
    if (project.coverImage && project.coverImage.includes('<')) {
      const cleanUrl = sanitizeUrl(project.coverImage);
      console.log(`\n❌ ${project.slug} - coverImage has HTML tags`);
      console.log(`   Before: ${project.coverImage.substring(0, 100)}`);
      console.log(`   After:  ${cleanUrl}`);
      updates.coverImage = cleanUrl;
      needsUpdate = true;
    }

    // Check media array
    if (project.media && Array.isArray(project.media)) {
      const dirtyMedia = project.media.filter(url => url.includes('<'));
      if (dirtyMedia.length > 0) {
        const cleanMedia = project.media.map(url => sanitizeUrl(url));
        console.log(`\n❌ ${project.slug} - ${dirtyMedia.length} media URLs have HTML tags`);
        updates.media = cleanMedia;
        needsUpdate = true;
      }
    }

    // Check contentBlocks
    if (project.contentBlocks && Array.isArray(project.contentBlocks)) {
      const dirtyBlocks = project.contentBlocks.filter(
        block => block.type === 'image' && block.content && block.content.includes('<')
      );

      if (dirtyBlocks.length > 0) {
        const cleanBlocks = project.contentBlocks.map(block => {
          if (block.type === 'image' && block.content) {
            return { ...block, content: sanitizeUrl(block.content) };
          }
          return block;
        });
        console.log(`\n❌ ${project.slug} - ${dirtyBlocks.length} content block images have HTML tags`);
        updates.contentBlocks = cleanBlocks;
        needsUpdate = true;
      }
    }

    // Update if needed
    if (needsUpdate) {
      const { error: updateError } = await supabase
        .from('Project')
        .update(updates)
        .eq('id', project.id);

      if (updateError) {
        console.log(`   ✗ Failed to update: ${updateError.message}`);
      } else {
        console.log(`   ✓ Updated successfully!`);
        fixedCount++;
      }
    } else {
      console.log(`✓ ${project.slug} - All URLs clean`);
    }
  }

  console.log(`\n=== Summary ===`);
  console.log(`Total projects: ${projects.length}`);
  console.log(`Fixed projects: ${fixedCount}`);
  console.log(`Clean projects: ${projects.length - fixedCount}`);
}

cleanImageUrls();
