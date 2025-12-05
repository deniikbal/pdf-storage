// Script untuk setup database Neon
// Run: node scripts/setup-db.js

const { neon } = require('@neondatabase/serverless');
require('dotenv').config({ path: '.env.local' });

const sql = neon(process.env.DATABASE_URL);

async function setupDatabase() {
  try {
    console.log('🔄 Creating table pdfs...');
    
    await sql`
      CREATE TABLE IF NOT EXISTS pdfs (
        id SERIAL PRIMARY KEY,
        filename VARCHAR(255) NOT NULL,
        original_name VARCHAR(255) NOT NULL,
        file_size INTEGER NOT NULL,
        uploaded_at TIMESTAMP DEFAULT NOW(),
        r2_key VARCHAR(255) UNIQUE NOT NULL
      )
    `;
    
    console.log('✅ Table pdfs created');
    
    console.log('🔄 Creating indexes...');
    
    await sql`CREATE INDEX IF NOT EXISTS idx_original_name ON pdfs(original_name)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_uploaded_at ON pdfs(uploaded_at DESC)`;
    
    console.log('✅ Indexes created');
    
    console.log('🔄 Verifying table...');
    
    const result = await sql`SELECT COUNT(*) FROM pdfs`;
    console.log(`✅ Table verified. Current rows: ${result[0].count}`);
    
    console.log('\n🎉 Database setup complete!');
    
  } catch (error) {
    console.error('❌ Error setting up database:', error);
    process.exit(1);
  }
}

setupDatabase();
