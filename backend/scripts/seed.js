require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../config/database');

/**
 * Seed database with initial data
 * - Creates admin user if not exists
 * - Creates sample projects
 */
const seedDatabase = async() => {
    try {
        console.log('🌱 Starting database seed...');

        // 1. Create admin user
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@smartdrishti.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
        const adminName = process.env.ADMIN_NAME || 'System Administrator';

        const existingAdmin = await pool.query(
            'SELECT * FROM users WHERE email = $1', [adminEmail]
        );

        let adminId;

        if (existingAdmin.rows.length === 0) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(adminPassword, salt);

            const adminResult = await pool.query(
                `INSERT INTO users (name, email, password, role)
         VALUES ($1, $2, $3, 'admin')
         RETURNING id, name, email, role`, [adminName, adminEmail, hashedPassword]
            );

            adminId = adminResult.rows[0].id;
            console.log('✅ Admin user created:');
            console.log(`   Email: ${adminEmail}`);
            console.log(`   Password: ${adminPassword}`);
            console.log(`   ⚠️  CHANGE THIS PASSWORD IN PRODUCTION!`);
        } else {
            adminId = existingAdmin.rows[0].id;
            console.log('ℹ️  Admin user already exists');
        }

        // 2. Create sample user
        const userEmail = 'user@smartdrishti.com';
        const userPassword = 'User@123';

        const existingUser = await pool.query(
            'SELECT * FROM users WHERE email = $1', [userEmail]
        );

        let userId;

        if (existingUser.rows.length === 0) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(userPassword, salt);

            const userResult = await pool.query(
                `INSERT INTO users (name, email, password, role)
         VALUES ($1, $2, $3, 'user')
         RETURNING id, name, email, role`, ['Test Student', userEmail, hashedPassword]
            );

            userId = userResult.rows[0].id;

            // Auto-unlock easy difficulty for sample user
            await pool.query(
                'INSERT INTO user_unlocks (user_id, difficulty) VALUES ($1, $2)', [userId, 'easy']
            );

            console.log('✅ Sample user created:');
            console.log(`   Email: ${userEmail}`);
            console.log(`   Password: ${userPassword}`);
        } else {
            userId = existingUser.rows[0].id;
            console.log('ℹ️  Sample user already exists');
        }

        // 3. Create sample projects
        const sampleProjects = [
            // Easy Projects
            {
                name: 'Temperature Sensor Reading',
                description: 'Learn to read temperature data from DHT22 sensor',
                difficulty: 'easy',
                section: 1,
                device_id: 'DHT22_01',
                objectives: ['Connect DHT22 sensor', 'Read temperature values', 'Display data']
            },
            {
                name: 'LED Blink Control',
                description: 'Control LED blinking using digital output',
                difficulty: 'easy',
                section: 1,
                device_id: 'LED_01',
                objectives: ['Setup GPIO pins', 'Control LED state', 'Implement delays']
            },
            {
                name: 'Light Sensor Detection',
                description: 'Detect light intensity using LDR sensor',
                difficulty: 'easy',
                section: 1,
                device_id: 'LDR_01',
                objectives: ['Read analog values', 'Calculate light levels', 'Set thresholds']
            },
            {
                name: 'Button Input Reading',
                description: 'Read button state and handle user input',
                difficulty: 'easy',
                section: 1,
                device_id: 'BTN_01',
                objectives: ['Configure input pins', 'Read digital input', 'Debounce button']
            },
            {
                name: 'Buzzer Control',
                description: 'Control buzzer for sound alerts',
                difficulty: 'easy',
                section: 1,
                device_id: 'BZR_01',
                objectives: ['Control buzzer', 'Create sound patterns', 'Handle frequencies']
            },
            {
                name: 'Humidity Monitoring',
                description: 'Monitor humidity levels in environment',
                difficulty: 'easy',
                section: 1,
                device_id: 'DHT22_02',
                objectives: ['Read humidity sensor', 'Display percentage', 'Track changes']
            },

            // Intermediate Projects
            {
                name: 'Smart Home Automation',
                description: 'Build automated home control system with multiple sensors',
                difficulty: 'intermediate',
                section: 2,
                device_id: 'MULTI_01',
                objectives: ['Integrate multiple sensors', 'Create automation rules', 'Implement scheduling']
            },
            {
                name: 'Weather Station',
                description: 'Create complete weather monitoring station',
                difficulty: 'intermediate',
                section: 2,
                device_id: 'WEATHER_01',
                objectives: ['Combine temperature, humidity, pressure', 'Data logging', 'Web interface']
            },
            {
                name: 'Motion Detection System',
                description: 'Build PIR-based motion detection with alerts',
                difficulty: 'intermediate',
                section: 2,
                device_id: 'PIR_01',
                objectives: ['Setup PIR sensor', 'Implement alert system', 'Add notification']
            },
            {
                name: 'Soil Moisture Monitor',
                description: 'Monitor soil moisture for plant care',
                difficulty: 'intermediate',
                section: 2,
                device_id: 'SOIL_01',
                objectives: ['Read soil moisture', 'Auto-watering logic', 'Data visualization']
            },
            {
                name: 'RFID Access Control',
                description: 'Build RFID-based access control system',
                difficulty: 'intermediate',
                section: 2,
                device_id: 'RFID_01',
                objectives: ['RFID reader setup', 'User authentication', 'Access logs']
            },

            // Advanced Projects
            {
                name: 'AI-Powered Object Detection',
                description: 'Implement object detection using camera and AI',
                difficulty: 'advanced',
                section: 3,
                device_id: 'CAM_AI_01',
                objectives: ['Setup camera module', 'Integrate ML model', 'Real-time detection']
            },
            {
                name: 'Industrial IoT Gateway',
                description: 'Build industrial-grade IoT gateway with edge computing',
                difficulty: 'advanced',
                section: 3,
                device_id: 'GATEWAY_01',
                objectives: ['Multi-protocol support', 'Edge processing', 'Cloud integration']
            },
            {
                name: 'Predictive Maintenance System',
                description: 'Create predictive maintenance using sensor data and ML',
                difficulty: 'advanced',
                section: 3,
                device_id: 'PRED_01',
                objectives: ['Sensor data collection', 'ML model training', 'Anomaly detection']
            },
            {
                name: 'Smart Energy Management',
                description: 'Build comprehensive energy monitoring and optimization',
                difficulty: 'advanced',
                section: 3,
                device_id: 'ENERGY_01',
                objectives: ['Power monitoring', 'Load analysis', 'Optimization algorithms']
            },
            {
                name: 'Autonomous Robot Control',
                description: 'Develop autonomous navigation for mobile robot',
                difficulty: 'advanced',
                section: 3,
                device_id: 'ROBOT_01',
                objectives: ['Sensor fusion', 'Path planning', 'Obstacle avoidance']
            }
        ];

        for (const project of sampleProjects) {
            const existing = await pool.query(
                'SELECT * FROM projects WHERE name = $1', [project.name]
            );

            if (existing.rows.length === 0) {
                await pool.query(
                    `INSERT INTO projects (name, description, difficulty, section, device_id, objectives, created_by)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`, [
                        project.name,
                        project.description,
                        project.difficulty,
                        project.section,
                        project.device_id,
                        project.objectives,
                        adminId
                    ]
                );
                console.log(`✅ Created project: ${project.name}`);
            }
        }

        console.log('');
        console.log('🎉 Database seeding completed successfully!');
        console.log('');
        console.log('📝 Login credentials:');
        console.log('   Admin - Email: admin@smartdrishti.com | Password: Admin@123');
        console.log('   User  - Email: user@smartdrishti.com  | Password: User@123');
        console.log('');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();