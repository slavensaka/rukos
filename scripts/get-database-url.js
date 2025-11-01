// Supabase database connection strings za projekt: ooddtraurvxvsxpqectb

const projectRef = 'ooddtraurvxvsxpqectb';
const region = 'aws-0-eu-central-1';
const password = '123456'; // tvoj database password

console.log('📊 Supabase Database Connection Strings\n');
console.log('=' .repeat(70));

// Transaction mode (za Vercel/Production - koristi connection pooling)
const transactionUrl = `postgresql://postgres.${projectRef}:${password}@${region}.pooler.supabase.com:6543/postgres?pgbouncer=true`;
console.log('\n🔵 Transaction Mode (za Vercel deployment):');
console.log('DATABASE_URL=' + transactionUrl);

// Session mode (direktna konekcija - za migracije i local development)
const sessionUrl = `postgresql://postgres.${projectRef}:${password}@${region}.pooler.supabase.com:5432/postgres`;
console.log('\n🟢 Session Mode (za Prisma migracije):');
console.log('DIRECT_URL=' + sessionUrl);

// Direct connection (bez poolera - alternativa)
const directUrl = `postgresql://postgres:${password}@db.${projectRef}.supabase.co:5432/postgres`;
console.log('\n🟡 Direct Connection (alternativa):');
console.log(directUrl);

console.log('\n' + '='.repeat(70));
console.log('\n💡 Kopiraj ove vrijednosti u .env.local:');
console.log('\nDATABASE_URL="' + transactionUrl + '"');
console.log('DIRECT_URL="' + sessionUrl + '"');

console.log('\n📝 Za Vercel deployment, dodaj obje varijable u:');
console.log('Vercel Dashboard → Settings → Environment Variables');
console.log('\n✅ Gotovo!');
