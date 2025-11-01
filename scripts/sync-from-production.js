/**
 * Sync data from Supabase (production) to local PostgreSQL database
 * This script downloads all projects from production and inserts them into local database
 */

require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');
const { Client } = require('pg');

// Supabase (Production)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Local PostgreSQL
const localDbUrl = process.env.DATABASE_URL;

if (!localDbUrl) {
  console.error('❌ Missing DATABASE_URL in .env.local');
  process.exit(1);
}

async function syncFromProduction() {
  console.log('🔄 Starting sync from production to local database...\n');

  // Connect to local PostgreSQL
  const client = new Client({
    connectionString: localDbUrl,
  });

  try {
    console.log('📡 Connecting to local PostgreSQL...');
    await client.connect();
    console.log('✅ Connected to local database\n');

    // Fetch all projects from Supabase
    console.log('📥 Fetching projects from Supabase...');
    const { data: projects, error } = await supabase
      .from('Project')
      .select('*')
      .order('order', { ascending: true });

    if (error) {
      throw new Error(`Failed to fetch from Supabase: ${error.message}`);
    }

    console.log(`✅ Found ${projects.length} projects in production\n`);

    if (projects.length === 0) {
      console.log('⚠️  No projects found in production database');
      return;
    }

    // Clear local database
    console.log('🗑️  Clearing local database...');
    await client.query('TRUNCATE TABLE "Project" CASCADE');
    console.log('✅ Local database cleared\n');

    // Insert projects into local database
    console.log('📤 Inserting projects into local database...');

    for (const project of projects) {
      await client.query(
        `INSERT INTO "Project" (
          id, title, "titleHr", slug, description, "descriptionHr",
          "coverImage", media, category, year, client, featured, archived,
          "order", "createdAt", "updatedAt"
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,
        [
          project.id,
          project.title,
          project.titleHr,
          project.slug,
          project.description,
          project.descriptionHr,
          project.coverImage,
          project.media ? JSON.stringify(project.media) : null,
          project.category,
          project.year,
          project.client,
          project.featured,
          project.archived,
          project.order,
          project.createdAt,
          project.updatedAt,
        ]
      );
      console.log(`  ✓ ${project.title}`);
    }

    console.log(`\n✅ Successfully synced ${projects.length} projects to local database!`);
    console.log('\n🎉 Sync completed successfully!');

  } catch (error) {
    console.error('\n❌ Error during sync:', error.message);
    console.error(error);
    process.exit(1);
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed');
  }
}

syncFromProduction();
