require('dotenv').config();
const pool = require('../config/database');

/**
 * Test database connection
 */
const testConnection = async() => {
    try {
        console.log('🔄 Testing database connection...');
        console.log(`📡 Connecting to: ${process.env.DATABASE_URL?.split('@')[1]?.split('?')[0] || 'database'}`);

        const result = await pool.query('SELECT NOW() as current_time, version() as db_version');

        console.log('✅ Database connection successful!');
        console.log(`⏰ Database time: ${result.rows[0].current_time}`);
        console.log(`📊 PostgreSQL version: ${result.rows[0].db_version.split(' ')[1]}`);

        // Check if tables exist
        const tables = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

        if (tables.rows.length > 0) {
            console.log('\n📋 Existing tables:');
            tables.rows.forEach(row => {
                console.log(`   - ${row.table_name}`);
            });
        } else {
            console.log('\n⚠️  No tables found. Please run the schema.sql file.');
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        console.error('\n💡 Troubleshooting:');
        console.error('   1. Check if DATABASE_URL is set in .env file');
        console.error('   2. Verify your Neon database is active');
        console.error('   3. Ensure connection string includes ?sslmode=require');
        console.error('   4. Check network connectivity');
        process.exit(1);
    }
};

testConnection();