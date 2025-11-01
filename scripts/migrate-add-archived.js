const { Client } = require('pg');
require('dotenv/config');

// Parse DATABASE_URL or use DIRECT_URL
const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!connectionString) {
  console.error('❌ No database connection string found in .env');
  process.exit(1);
}

async function addArchivedColumn() {
  const client = new Client({
    connectionString: connectionString,
  });

  try {
    console.log('🔄 Connecting to database...');
    await client.connect();
    console.log('✅ Connected to database');

    console.log('🔄 Adding "archived" column...');

    // Add archived column
    await client.query(`
      ALTER TABLE "Project"
      ADD COLUMN IF NOT EXISTS "archived" BOOLEAN NOT NULL DEFAULT false;
    `);

    console.log('✅ Column "archived" added successfully');

    // Create index
    console.log('🔄 Creating index...');
    await client.query(`
      CREATE INDEX IF NOT EXISTS "Project_archived_idx" ON "Project"("archived");
    `);

    console.log('✅ Index created successfully');

    // Verify the column exists
    const result = await client.query(`
      SELECT column_name, data_type, column_default
      FROM information_schema.columns
      WHERE table_name = 'Project' AND column_name = 'archived';
    `);

    if (result.rows.length > 0) {
      console.log('✅ Verification successful:');
      console.log(result.rows[0]);
    } else {
      console.log('⚠️  Column not found in verification check');
    }

    console.log('\n🎉 Migration completed successfully!');
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n⚠️  If the error persists, run this SQL manually in Supabase:');
    console.log('---------------------------------------------------');
    console.log(`ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "archived" BOOLEAN NOT NULL DEFAULT false;`);
    console.log(`CREATE INDEX IF NOT EXISTS "Project_archived_idx" ON "Project"("archived");`);
    console.log('---------------------------------------------------');
  } finally {
    await client.end();
    console.log('🔌 Database connection closed');
  }
}

addArchivedColumn();
