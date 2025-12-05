// Test Neon connection
const { neon } = require('@neondatabase/serverless');
require('dotenv').config({ path: '.env.local' });

async function testConnection() {
  console.log('🔍 Testing Neon connection...\n');
  
  const dbUrl = process.env.DATABASE_URL;
  
  if (!dbUrl || dbUrl === 'PASTE_YOUR_NEON_CONNECTION_STRING_HERE') {
    console.log('❌ DATABASE_URL not set in .env.local');
    console.log('\nPlease update .env.local with your Neon connection string.');
    console.log('Get it from: https://console.neon.tech → Project → Connection Details\n');
    process.exit(1);
  }
  
  console.log('📋 Connection string format check:');
  console.log('   URL starts with postgresql://', dbUrl.startsWith('postgresql://') ? '✅' : '❌');
  console.log('   Contains -pooler:', dbUrl.includes('-pooler') ? '✅' : '❌');
  console.log('   Contains sslmode=require:', dbUrl.includes('sslmode=require') ? '✅' : '❌');
  console.log('');
  
  try {
    console.log('🔄 Attempting to connect...');
    const sql = neon(dbUrl);
    
    const result = await sql`SELECT version()`;
    
    console.log('✅ Connection successful!\n');
    console.log('📊 PostgreSQL version:', result[0].version);
    console.log('\n🎉 Database connection is working!\n');
    console.log('Next step: Run "npm run setup-db" to create tables');
    
  } catch (error) {
    console.log('❌ Connection failed!\n');
    console.log('Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check if connection string is correct');
    console.log('2. Get new connection string from Neon Console:');
    console.log('   https://console.neon.tech → Project → Connection Details');
    console.log('3. Make sure "Pooled connection" is enabled');
    console.log('4. Copy the connection string and update .env.local');
    console.log('\n📖 Read: SETUP_DATABASE_MANUAL.md for manual setup\n');
    process.exit(1);
  }
}

testConnection();
