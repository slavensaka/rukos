const { Client } = require('pg');

async function addClientHrColumn() {
  // Supabase connection string - you need to get this from Supabase dashboard
  // Go to: Project Settings -> Database -> Connection string (Direct connection)
  const connectionString = process.env.SUPABASE_DB_URL || 'postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres';

  const client = new Client({
    connectionString: connectionString,
  });

  try {
    console.log('Connecting to Supabase database...\n');
    await client.connect();

    console.log('Adding clientHr column...');
    await client.query('ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "clientHr" TEXT;');

    console.log('✅ Column clientHr added successfully!');

  } catch (err) {
    console.error('❌ Error:', err.message);
    console.log('\n⚠️  You need to add SUPABASE_DB_URL to your .env.local file');
    console.log('Get it from: Supabase Dashboard -> Project Settings -> Database -> Connection string');
  } finally {
    await client.end();
  }
}

addClientHrColumn();
