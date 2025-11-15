-- Add clientHr column to Project table in Supabase
ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "clientHr" TEXT;
