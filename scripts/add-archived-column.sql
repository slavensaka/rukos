-- Add archived column to Project table
ALTER TABLE "Project"
ADD COLUMN IF NOT EXISTS "archived" BOOLEAN NOT NULL DEFAULT false;

-- Create index on archived column for faster queries
CREATE INDEX IF NOT EXISTS "Project_archived_idx" ON "Project"("archived");

-- Verify the column was added
SELECT column_name, data_type, column_default
FROM information_schema.columns
WHERE table_name = 'Project' AND column_name = 'archived';
