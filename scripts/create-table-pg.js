require('dotenv/config');
const { Client } = require('pg');

const connectionString = process.env.DIRECT_URL || 'postgresql://postgres.ooddtraurvxvsxpqectb:123456@aws-0-eu-central-1.pooler.supabase.com:5432/postgres';

const client = new Client({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

const createTableSQL = `
CREATE TABLE IF NOT EXISTS "Project" (
  "id" TEXT NOT NULL PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "title" TEXT NOT NULL,
  "titleHr" TEXT,
  "slug" TEXT NOT NULL UNIQUE,
  "description" TEXT,
  "descriptionHr" TEXT,
  "coverImage" TEXT NOT NULL,
  "media" JSONB,
  "category" TEXT,
  "year" TEXT,
  "client" TEXT,
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "order" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "Project_slug_idx" ON "Project"("slug");
CREATE INDEX IF NOT EXISTS "Project_featured_idx" ON "Project"("featured");
CREATE INDEX IF NOT EXISTS "Project_order_idx" ON "Project"("order");
`;

async function createTable() {
  try {
    console.log('🔌 Connecting to Supabase PostgreSQL...');
    await client.connect();
    console.log('✅ Connected successfully!');

    console.log('📊 Creating Project table...');
    await client.query(createTableSQL);
    console.log('✅ Table "Project" created successfully!');

    // Verify table exists
    const result = await client.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_name = 'Project'
    `);

    if (result.rows.length > 0) {
      console.log('✅ Verified: Table exists in database');

      // Show table structure
      const columns = await client.query(`
        SELECT column_name, data_type
        FROM information_schema.columns
        WHERE table_name = 'Project'
        ORDER BY ordinal_position
      `);

      console.log('\n📋 Table structure:');
      columns.rows.forEach(col => {
        console.log(`  - ${col.column_name}: ${col.data_type}`);
      });
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('\nFull error:', error);
  } finally {
    await client.end();
    console.log('\n🔌 Connection closed');
  }
}

createTable();
