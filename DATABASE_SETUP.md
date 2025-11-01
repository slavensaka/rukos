# Database Setup Guide

## Local Development Setup

### 1. Create Local PostgreSQL Database

Using **pgAdmin** or **psql**:

```sql
CREATE DATABASE rukos;
```

Or using psql command line:
```bash
psql -U slav -d postgres
```
Then run:
```sql
CREATE DATABASE rukos;
\q
```

### 2. Environment Variables

The project uses different databases for local development and production:

- **`.env.local`** - Local development (PostgreSQL on localhost)
  - Database: `rukos`
  - User: `slav`
  - Password: `123456`
  - Port: `5432`

- **`.env`** - Production (Supabase)
  - Uses Supabase hosted PostgreSQL

### 3. Run Prisma Migrations

**IMPORTANT**: If you have shell environment variables set for DATABASE_URL, you need to unset them first:

```bash
unset DATABASE_URL
unset DIRECT_URL
npx prisma db push
```

After creating the database, run migrations to create tables:

```bash
npx prisma migrate dev
```

Or if you want to push the schema without creating a migration:

```bash
npx prisma db push
```

### 4. Sync Data from Production

After setting up the local database, sync data from Supabase:

```bash
unset DATABASE_URL
unset DIRECT_URL
node scripts/sync-from-production.js
```

This will copy all projects from production Supabase to your local database.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Verify Database Connection

Test the connection:

```bash
npx prisma studio
```

This will open Prisma Studio at http://localhost:5555 where you can view and edit your database.

## Production Setup (Vercel)

Production automatically uses Supabase PostgreSQL database configured in `.env` file.

### Environment Variables on Vercel

Make sure to add these environment variables in Vercel dashboard:

```
DATABASE_URL=<your_supabase_database_url>
DIRECT_URL=<your_supabase_direct_url>
NEXT_PUBLIC_SUPABASE_URL=<your_supabase_project_url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_supabase_anon_key>
SUPABASE_SERVICE_ROLE_KEY=<your_supabase_service_role_key>
ADMIN_PASSWORD=<your_admin_password>
```

## Troubleshooting

### Connection Failed
- Make sure PostgreSQL service is running
- Verify username and password in `.env.local`
- Check if database `rukos` exists

### Migration Issues
- Delete `prisma/migrations` folder and run `npx prisma migrate dev --name init` to start fresh
- Or use `npx prisma db push` to sync schema without migrations

### Switching Between Environments
- Local: Uses `.env.local` automatically
- Production: Uses `.env` or environment variables from hosting platform
