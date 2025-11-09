# SmartDrishti Backend API

Complete backend for SmartDrishti IoT Learning Platform with user authentication, role-based authorization, project management, and progress tracking.

## 🚀 Features

- **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (Admin & User)
  - Secure password hashing with bcrypt

- **User Management**
  - Admin can create and manage users
  - Update user roles
  - Unlock/lock difficulty levels for users
  - View user progress

- **Project Management**
  - Create, read, update, delete projects
  - Three difficulty levels: Easy, Intermediate, Advanced
  - Projects filtered by user's unlocked difficulties

- **Progress Tracking**
  - Users can mark projects as completed
  - Automatic progress calculation
  - Progress percentage based on unlocked projects

- **Database**
  - Neon PostgreSQL database
  - Optimized with indexes
  - Auto-updating timestamps

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database (Neon DB account)
- npm or yarn

## 🛠️ Installation

### 1. Clone and Setup

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create `.env` file from example:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration (Neon PostgreSQL)
DATABASE_URL=postgresql://username:password@host/database?sslmode=require

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Admin Default Credentials
ADMIN_EMAIL=admin@smartdrishti.com
ADMIN_PASSWORD=Admin@123
ADMIN_NAME=System Administrator
```

### 3. Database Setup

#### Get Neon Database URL:

1. Go to [Neon Console](https://console.neon.tech/)
2. Create a new project or select existing one
3. Copy the connection string from "Connection Details"
4. Format: `postgresql://username:password@host/database?sslmode=require`

#### Run Database Schema:

Connect to your Neon database and run the schema:

```bash
# Using psql
psql "your_neon_connection_string" -f config/schema.sql

# Or copy-paste the schema.sql content in Neon SQL Editor
```

### 4. Seed Database

Create admin user and sample projects:

```bash
npm run seed
```

This will create:
- Admin user (admin@smartdrishti.com / Admin@123)
- Sample user (user@smartdrishti.com / User@123)
- 15+ sample IoT projects across all difficulty levels

## 🚀 Running the Server

### Development Mode (with auto-reload):

```bash
npm run dev
```

### Production Mode:

```bash
npm start
```

Server will start on: `http://localhost:3000`

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Admin | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/me` | Private | Get current user |

### Project Routes (`/api/projects`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/projects` | Private | Get all projects (filtered) |
| GET | `/api/projects?difficulty=easy` | Private | Get projects by difficulty |
| GET | `/api/projects/:id` | Private | Get single project |
| POST | `/api/projects` | Admin | Create project |
| PUT | `/api/projects/:id` | Admin | Update project |
| DELETE | `/api/projects/:id` | Admin | Delete project |

### Progress Routes (`/api/progress`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/progress/me` | Private | Get current user progress |
| GET | `/api/progress/:user_id` | Private | Get user progress |
| POST | `/api/progress/:project_id` | Private | Mark project complete |
| POST | `/api/progress/:project_id/incomplete` | Private | Mark project incomplete |

### User Routes (`/api/users`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users` | Admin | Get all users |
| GET | `/api/users/:id` | Admin | Get user by ID |
| PUT | `/api/users/:id` | Admin | Update user details |
| PUT | `/api/users/:id/role` | Admin | Update user role |
| POST | `/api/users/:id/unlock` | Admin | Unlock difficulty for user |
| DELETE | `/api/users/:id/unlock` | Admin | Lock difficulty for user |
| DELETE | `/api/users/:id` | Admin | Delete user |

## 📝 API Usage Examples

### 1. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@smartdrishti.com",
    "password": "Admin@123"
  }'
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "name": "System Administrator",
    "email": "admin@smartdrishti.com",
    "role": "admin"
  }
}
```

### 2. Create Project (Admin Only)

```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Temperature Monitoring",
    "description": "Learn to monitor temperature using DHT22 sensor",
    "difficulty": "easy",
    "section": 1,
    "device_id": "DHT22_01",
    "objectives": ["Connect sensor", "Read data", "Display values"]
  }'
```

### 3. Get Projects

```bash
curl -X GET http://localhost:3000/api/projects \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 4. Mark Project as Complete

```bash
curl -X POST http://localhost:3000/api/progress/PROJECT_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Unlock Difficulty for User (Admin Only)

```bash
curl -X POST http://localhost:3000/api/users/USER_ID/unlock \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "difficulty": "intermediate"
  }'
```

## 🗄️ Database Schema

### Tables

1. **users** - User accounts (admin/user)
2. **projects** - IoT learning projects
3. **user_unlocks** - Unlocked difficulty levels per user
4. **user_progress** - Completed projects tracking

### Relationships

- Projects → Users (created_by)
- User Unlocks → Users (user_id)
- User Progress → Users (user_id)
- User Progress → Projects (project_id)

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt (10 rounds)
- Role-based access control
- SQL injection prevention (parameterized queries)
- CORS enabled
- Environment variables for sensitive data

## 🧪 Testing API

Use tools like:
- **Postman** - Import collection for easy testing
- **Thunder Client** (VS Code extension)
- **cURL** - Command line testing
- **Insomnia** - REST client

### Health Check:

```bash
curl http://localhost:3000/api/health
```

## 📂 Project Structure

```
backend/
├── config/
│   ├── database.js          # Database connection
│   └── schema.sql           # Database schema
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── projectController.js # Project CRUD
│   ├── progressController.js # Progress tracking
│   └── userController.js    # User management
├── middleware/
│   ├── auth.js              # JWT verification
│   └── isAdmin.js           # Admin check
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── projectRoutes.js     # Project endpoints
│   ├── progressRoutes.js    # Progress endpoints
│   └── userRoutes.js        # User endpoints
├── scripts/
│   └── seed.js              # Database seeding
├── .env.example             # Environment template
├── .gitignore
├── package.json
├── README.md
└── server.js                # Main server file
```

## 🔧 Development

### Adding New Features

1. Create controller in `controllers/`
2. Create routes in `routes/`
3. Add middleware if needed
4. Update this README

### Database Migrations

When changing schema:
1. Update `config/schema.sql`
2. Run migration on Neon database
3. Test with seed data

## 🐛 Troubleshooting

### Database Connection Issues

```
Error: Connection refused
```

**Solution:**
- Check DATABASE_URL in `.env`
- Ensure Neon database is active
- Verify SSL mode is set to `require`

### JWT Token Errors

```
Error: Token is not valid
```

**Solution:**
- Check JWT_SECRET is set in `.env`
- Ensure token is sent in Authorization header
- Verify token hasn't expired

### Permission Denied

```
Error: Access denied. Admin privileges required.
```

**Solution:**
- Check user role in database
- Login as admin user
- Verify middleware is applied correctly

## 📊 Default Accounts

| Role | Email | Password | Access |
|------|-------|----------|--------|
| Admin | admin@smartdrishti.com | Admin@123 | Full access |
| User | user@smartdrishti.com | User@123 | Limited access |

⚠️ **IMPORTANT:** Change these passwords in production!

## 🚀 Deployment

### Deploying to Production

1. Set `NODE_ENV=production` in `.env`
2. Use strong JWT_SECRET
3. Change default admin password
4. Enable rate limiting
5. Setup HTTPS
6. Configure CORS for your domain

### Recommended Platforms

- **Render** - Easy deployment with Neon DB
- **Railway** - Automatic deployments
- **Heroku** - Classic PaaS
- **DigitalOcean** - App Platform

## 📝 License

ISC

## 🤝 Support

For issues or questions, please contact the development team.

---

Built with ❤️ for SmartDrishti IoT Learning Platform
