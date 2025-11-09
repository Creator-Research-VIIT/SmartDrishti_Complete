# SmartDrishti Backend - Quick Setup Guide

Step-by-step guide to get your backend up and running.

## 📋 Prerequisites Checklist

- [ ] Node.js v14+ installed ([Download](https://nodejs.org/))
- [ ] Neon account created ([Sign up](https://neon.tech/))
- [ ] Code editor (VS Code recommended)

## 🚀 Setup Steps

### Step 1: Get Neon Database

1. **Create Neon Account**
   - Go to [console.neon.tech](https://console.neon.tech/)
   - Sign up with GitHub, Google, or Email

2. **Create New Project**
   - Click "Create Project"
   - Choose a name (e.g., "SmartDrishti")
   - Select region (closest to you)
   - Click "Create"

3. **Get Connection String**
   - In project dashboard, click "Connection Details"
   - Copy the connection string
   - It looks like: `postgresql://user:pass@host/db?sslmode=require`

### Step 2: Install Dependencies

Open terminal in backend folder:

```bash
cd backend
npm install
```

Expected output:
```
added 150+ packages in 30s
```

### Step 3: Configure Environment

1. **Copy environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit .env file:**
   - Open `.env` in your editor
   - Replace `DATABASE_URL` with your Neon connection string
   - Change `JWT_SECRET` to a random secure string
   - Optionally change admin credentials

Example `.env`:
```env
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://your_user:your_pass@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=my_super_secret_random_key_12345
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@smartdrishti.com
ADMIN_PASSWORD=Admin@123
ADMIN_NAME=System Administrator
```

### Step 4: Setup Database

1. **Run Schema in Neon:**

   **Option A - Using Neon SQL Editor:**
   - Go to Neon Console
   - Click "SQL Editor"
   - Open `config/schema.sql`
   - Copy all content
   - Paste in SQL Editor
   - Click "Run"

   **Option B - Using psql:**
   ```bash
   psql "YOUR_NEON_CONNECTION_STRING" -f config/schema.sql
   ```

2. **Verify Tables Created:**
   ```bash
   node scripts/test-connection.js
   ```

   Expected output:
   ```
   ✅ Database connection successful!
   📋 Existing tables:
      - users
      - projects
      - user_unlocks
      - user_progress
   ```

### Step 5: Seed Database

Create admin user and sample projects:

```bash
npm run seed
```

Expected output:
```
🌱 Starting database seed...
✅ Admin user created:
   Email: admin@smartdrishti.com
   Password: Admin@123
✅ Sample user created:
   Email: user@smartdrishti.com
   Password: User@123
✅ Created project: Temperature Sensor Reading
...
🎉 Database seeding completed successfully!
```

### Step 6: Start Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Expected output:
```
✅ Database connection established
🚀 Server running on port 3000
📡 Environment: development
🔗 API URL: http://localhost:3000
```

### Step 7: Test API

Open browser or use curl:

```bash
# Health check
curl http://localhost:3000/api/health

# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@smartdrishti.com","password":"Admin@123"}'
```

You should see JSON responses!

## ✅ Verification Checklist

- [ ] Dependencies installed successfully
- [ ] .env file configured with Neon URL
- [ ] Database schema created (4 tables)
- [ ] Seed data loaded successfully
- [ ] Server starts without errors
- [ ] Can login as admin
- [ ] Can login as user

## 🔧 Common Issues & Solutions

### Issue: "Cannot find module"

**Solution:**
```bash
npm install
```

### Issue: "Database connection failed"

**Solutions:**
1. Check DATABASE_URL in `.env`
2. Ensure Neon project is active (not suspended)
3. Verify SSL mode: `?sslmode=require`
4. Test connection: `node scripts/test-connection.js`

### Issue: "relation does not exist"

**Solution:** Run schema.sql in Neon SQL Editor

### Issue: "Port 3000 already in use"

**Solutions:**
1. Change PORT in `.env` to 3001
2. Or kill process using port 3000:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F

   # Mac/Linux
   lsof -ti:3000 | xargs kill -9
   ```

### Issue: "JWT secret not defined"

**Solution:** Set JWT_SECRET in `.env` file

## 📱 Testing with Frontend

1. Make sure backend is running on port 3000
2. Update frontend API URL if needed
3. Start frontend development server
4. Test login and features

## 🎯 Next Steps

1. ✅ Backend is running
2. Test all API endpoints (see API_DOCUMENTATION.md)
3. Connect frontend to backend
4. Create some projects as admin
5. Test user flow

## 📚 Additional Resources

- [Full API Documentation](./API_DOCUMENTATION.md)
- [README](./README.md)
- [Neon Documentation](https://neon.tech/docs)
- [Express.js Guide](https://expressjs.com/)

## 🆘 Getting Help

If you encounter issues:

1. Check terminal for error messages
2. Review logs in console
3. Test database connection
4. Verify environment variables
5. Check Neon dashboard for database status

## 🎉 Success!

If you see:
```
🚀 Server running on port 3000
```

Your backend is ready! 🎊

You can now:
- Login as admin: `admin@smartdrishti.com / Admin@123`
- Login as user: `user@smartdrishti.com / User@123`
- Create projects (admin only)
- Track progress (all users)

---

**Happy Coding!** 🚀

Built with ❤️ for SmartDrishti
