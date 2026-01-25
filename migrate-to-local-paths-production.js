const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.production' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Transform CDN URL back to local path
const transformUrl = (url) => {
  if (!url) return url;
  if (typeof url !== 'string') return url;

  // If it's a CDN URL, extract the path
  if (url.includes('cdn.jsdelivr.net/gh/slavensaka/rukos@')) {
    // Extract path after /public
    const match = url.match(/\/public(\/projects\/.+)$/);
    if (match) {
      return match[1];
    }
  }

  // Already a local path or other URL
  return url;
};

// Migrate a single project's URLs back to local paths
const migrateProject = (project) => {
  const updated = {
    coverImage: transformUrl(project.coverImage),
    media: project.media ? project.media.map(transformUrl) : project.media,
    contentBlocks: project.contentBlocks ? project.contentBlocks.map(block => {
      if (block.type === 'image' && block.content) {
        return { ...block, content: transformUrl(block.content) };
      }
      return block;
    }) : project.contentBlocks
  };

  return updated;
};

// Main migration function
async function migrate(options = {}) {
  const { dryRun = false, singleSlug = null } = options;

  console.log('\n🚀 Starting PRODUCTION migration to local paths...\n');
  console.log(`Mode: ${dryRun ? 'DRY RUN (no changes will be made)' : 'LIVE MIGRATION'}`);

  try {
    // Fetch projects
    let query = supabase.from('Project').select('*');

    if (singleSlug) {
      query = query.eq('slug', singleSlug);
      console.log(`📦 Fetching single project: ${singleSlug}\n`);
    } else {
      console.log('📦 Fetching all projects...\n');
    }

    const { data: projects, error } = await query;

    if (error) {
      console.error('❌ Error fetching projects:', error);
      process.exit(1);
    }

    if (!projects || projects.length === 0) {
      console.log('⚠️  No projects found.');
      process.exit(0);
    }

    console.log(`✓ Found ${projects.length} project(s)\n`);
    console.log('━'.repeat(80));

    let successCount = 0;
    let errorCount = 0;
    const changes = [];

    // Process each project
    for (const project of projects) {
      console.log(`\n📁 Processing: ${project.slug}`);
      console.log(`   Title: ${project.title}`);

      const updatedFields = migrateProject(project);

      // Log changes
      const projectChanges = {
        slug: project.slug,
        coverImage: {
          old: project.coverImage,
          new: updatedFields.coverImage
        },
        mediaCount: project.media?.length || 0,
        imageBlocksCount: project.contentBlocks?.filter(b => b.type === 'image').length || 0
      };

      changes.push(projectChanges);

      console.log(`   Cover: ${project.coverImage}`);
      console.log(`       → ${updatedFields.coverImage}`);

      if (project.media && project.media.length > 0) {
        console.log(`   Media: ${project.media.length} images`);
      }

      if (project.contentBlocks) {
        const imageBlocks = project.contentBlocks.filter(b => b.type === 'image');
        if (imageBlocks.length > 0) {
          console.log(`   Content blocks: ${imageBlocks.length} image(s)`);
        }
      }

      // Update database
      if (!dryRun) {
        const { error: updateError } = await supabase
          .from('Project')
          .update(updatedFields)
          .eq('slug', project.slug);

        if (updateError) {
          console.log(`   ❌ Error updating project:`, updateError.message);
          errorCount++;
        } else {
          console.log(`   ✅ Updated successfully`);
          successCount++;
        }
      } else {
        console.log(`   🔍 Would update (dry run)`);
        successCount++;
      }
    }

    console.log('\n' + '━'.repeat(80));
    console.log('\n📊 PRODUCTION Migration Summary:');
    console.log(`   Total projects: ${projects.length}`);
    console.log(`   ${dryRun ? 'Would update' : 'Updated'}: ${successCount}`);
    if (errorCount > 0) {
      console.log(`   Errors: ${errorCount}`);
    }
    console.log(`   Total images migrated: ${changes.reduce((sum, c) => sum + c.mediaCount + c.imageBlocksCount + 1, 0)}`);

    if (dryRun) {
      console.log('\n💡 This was a dry run. Run without --dry-run to apply changes.');
    } else {
      console.log('\n✅ PRODUCTION Migration completed successfully!');
    }

    console.log('\n');

  } catch (error) {
    console.error('\n❌ Unexpected error:', error);
    process.exit(1);
  }
}

// Parse command line arguments
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const testIndex = args.indexOf('--test');
const singleSlug = testIndex !== -1 ? args[testIndex + 1] : null;

// Run migration
migrate({ dryRun, singleSlug });
