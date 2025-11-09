require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pool = require('../config/database');

/**
 * Initialize database by running schema.sql
 */
const initDatabase = async () => {
  try {
    console.log('🔄 Initializing database...');

    // Read schema file
    const schemaPath = path.join(__dirname, '../config/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    // Execute schema
    await pool.query(schema);

    console.log('✅ Database schema created successfully!');
    console.log('');
    console.log('📋 Tables created:');
    console.log('   - users');
    console.log('   - projects');
    console.log('   - user_unlocks');
    console.log('   - user_progress');
    console.log('');
    console.log('🎯 Next step: Run "npm run seed" to add sample data');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    process.exit(1);
  }
};

initDatabase();
