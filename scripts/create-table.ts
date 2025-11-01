import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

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
    const { data, error } = await supabase.rpc('exec_sql', { sql: createTableSQL });

    if (error) {
      console.error('Error creating table:', error);
      // Try alternative method - direct SQL execution
      console.log('\nPlease run this SQL manually in Supabase SQL Editor:');
      console.log('\n' + createTableSQL);
    } else {
      console.log('✅ Table created successfully!');
    }
  } catch (err) {
    console.error('Error:', err);
    console.log('\n📋 Please run this SQL manually in Supabase SQL Editor:');
    console.log('Go to: https://supabase.com/dashboard/project/ooddtraurvxvsxpqectb/sql/new');
    console.log('\n' + createTableSQL);
  }
}

createTable();
