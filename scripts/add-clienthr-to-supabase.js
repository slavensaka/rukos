const { supabaseAdmin } = require('../lib/supabase.ts');

async function addClientHrColumn() {
  try {
    console.log('Adding clientHr column to Supabase...\n');

    // Execute raw SQL to add column
    const { data, error } = await supabaseAdmin.rpc('exec_sql', {
      sql: 'ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "clientHr" TEXT;'
    });

    if (error) {
      console.error('❌ Error executing SQL:', error);
      console.log('\nTrying alternative method...');

      // Alternative: Just try to update a record with the new field
      // If the column doesn't exist, Supabase will handle it
      console.log('Please add the column manually in Supabase dashboard:');
      console.log('1. Go to Supabase dashboard');
      console.log('2. Open Table Editor -> Project');
      console.log('3. Add new column: clientHr (type: text, nullable: true)');
      return;
    }

    console.log('✅ Column added successfully!');

  } catch (err) {
    console.error('❌ Error:', err.message);
    console.log('\n⚠️  Manual action required:');
    console.log('Please add the clientHr column manually in Supabase dashboard:');
    console.log('1. Go to https://supabase.com/dashboard');
    console.log('2. Open your project');
    console.log('3. Go to Table Editor -> Project table');
    console.log('4. Click "+" to add new column');
    console.log('5. Name: clientHr, Type: text, Nullable: true');
  }
}

addClientHrColumn();
