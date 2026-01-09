require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function updateSapatDunavaPaths() {
  try {
    console.log('🔄 Updating Sapat Dunava image paths...\n');

    // Get current project
    const { data: project, error: fetchError } = await supabase
      .from('Project')
      .select('*')
      .eq('slug', 'sapat-dunava')
      .single();

    if (fetchError) {
      console.error('❌ Error fetching project:', fetchError);
      throw fetchError;
    }

    console.log('Current coverImage:', project.coverImage);
    console.log('Current media count:', project.media?.length || 0);
    console.log('Current content blocks:', project.contentBlocks?.length || 0);

    // Update paths by removing /slike/ from all paths
    const updatedCoverImage = project.coverImage.replace('/sapat_dunava/slike/', '/sapat_dunava/');
    const updatedMedia = project.media.map(path =>
      path.replace('/sapat_dunava/slike/', '/sapat_dunava/')
    );
    const updatedContentBlocks = project.contentBlocks.map(block => {
      if (block.type === 'image' || block.type === 'pdf') {
        return {
          ...block,
          content: block.content?.replace('/sapat_dunava/slike/', '/sapat_dunava/') || block.content,
          contentHr: block.contentHr?.replace('/sapat_dunava/slike/', '/sapat_dunava/') || block.contentHr
        };
      }
      return block;
    });

    // Update in database
    const { data, error: updateError } = await supabase
      .from('Project')
      .update({
        coverImage: updatedCoverImage,
        media: updatedMedia,
        contentBlocks: updatedContentBlocks
      })
      .eq('slug', 'sapat-dunava')
      .select();

    if (updateError) {
      console.error('❌ Error updating project:', updateError);
      throw updateError;
    }

    console.log('\n✅ Paths updated successfully!');
    console.log('New coverImage:', data[0].coverImage);
    console.log('New media paths:');
    data[0].media.forEach((path, i) => console.log(`  ${i + 1}. ${path}`));

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

updateSapatDunavaPaths();
