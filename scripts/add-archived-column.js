require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing environment variables!');
  console.error('Make sure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function addArchivedColumn() {
  console.log('🔄 Adding "archived" column to Project table...');

  try {
    // Execute SQL to add the column
    const { data, error } = await supabase.rpc('exec_sql', {
      sql: `
        -- Add archived column if it doesn't exist
        DO $$
        BEGIN
          IF NOT EXISTS (
            SELECT 1 FROM information_schema.columns
            WHERE table_name = 'Project' AND column_name = 'archived'
          ) THEN
            ALTER TABLE "Project" ADD COLUMN "archived" BOOLEAN NOT NULL DEFAULT false;
            RAISE NOTICE 'Column "archived" added successfully';
          ELSE
            RAISE NOTICE 'Column "archived" already exists';
          END IF;
        END $$;

        -- Create index if it doesn't exist
        CREATE INDEX IF NOT EXISTS "Project_archived_idx" ON "Project"("archived");
      `
    });

    if (error) {
      console.error('❌ Error:', error.message);

      // Try alternative method using direct SQL
      console.log('🔄 Trying alternative method...');
      const { error: altError } = await supabase
        .from('Project')
        .select('archived')
        .limit(1);

      if (altError && altError.message.includes('column')) {
        console.log('⚠️  Column does not exist. You need to run the SQL manually in Supabase dashboard.');
        console.log('\n📋 Copy this SQL and run it in Supabase SQL Editor:');
        console.log('---------------------------------------------------');
        console.log(`ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "archived" BOOLEAN NOT NULL DEFAULT false;`);
        console.log(`CREATE INDEX IF NOT EXISTS "Project_archived_idx" ON "Project"("archived");`);
        console.log('---------------------------------------------------\n');
        console.log('📍 Go to: https://app.supabase.com/project/_/sql/new');
      } else {
        console.log('✅ Column "archived" already exists!');
      }
    } else {
      console.log('✅ Successfully added "archived" column!');
      console.log(data);
    }
  } catch (err) {
    console.error('❌ Unexpected error:', err);
    console.log('\n⚠️  Manual SQL needed. Run this in Supabase SQL Editor:');
    console.log('---------------------------------------------------');
    console.log(`ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "archived" BOOLEAN NOT NULL DEFAULT false;`);
    console.log(`CREATE INDEX IF NOT EXISTS "Project_archived_idx" ON "Project"("archived");`);
    console.log('---------------------------------------------------\n');
  }
}

addArchivedColumn();
