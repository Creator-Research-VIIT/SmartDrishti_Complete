# Backend Troubleshooting Guide

## ✅ Issues Fixed

### 1. ❌ DATABASE_URL had quotes
**Problem:** `.env` file had single quotes around DATABASE_URL
```env
# Wrong
DATABASE_URL= 'postgresql://...'

# Correct ✅
DATABASE_URL=postgresql://...
```

### 2. ❌ Port 3000 already in use
**Problem:** Frontend was using port 3000
**Solution:** Changed backend to port 5000

### 3. ❌ Database tables not created
**Problem:** Schema wasn't run on Neon database
**Solution:** Created `npm run init-db` script

## 🚀 Backend Status: RUNNING ✅

```
🚀 Server running on port 5000
📡 Environment: development
🔗 API URL: http://localhost:5000
```

## 📝 Login Credentials

**Admin Account:**
- Email: `admin@smartdrishti.com`
- Password: `Admin@123`

**User Account:**
- Email: `user@smartdrishti.com`
- Password: `User@123`

## 🔧 Useful Commands

```bash
# Test database connection
npm run test-db

# Initialize database (create tables)
npm run init-db

# Seed sample data
npm run seed

# Start server
npm start

# Start with auto-reload
npm run dev
```

## 🌐 API Endpoints

### Test Connection
```bash
curl http://localhost:5000/api/health
```

### Login (Admin)
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@smartdrishti.com\",\"password\":\"Admin@123\"}"
```

### Get Projects (requires auth token)
```bash
curl http://localhost:5000/api/projects \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## ⚙️ Configuration

### Backend Port
- **Current:** `5000`
- **Location:** `backend/.env`
- **Variable:** `PORT=5000`

### Frontend API URL
- **Updated to:** `http://localhost:5000`
- **Location:** `Frontend/lib/api.ts`
- **Variable:** `API_BASE_URL`

## 🗄️ Database

**Provider:** Neon PostgreSQL
**Status:** ✅ Connected
**Tables Created:**
- ✅ users
- ✅ projects
- ✅ user_unlocks
- ✅ user_progress

**Sample Data:**
- ✅ 2 users (1 admin, 1 regular user)
- ✅ 16 IoT projects (6 easy, 5 intermediate, 5 advanced)

## 🔍 Common Issues

### "Port already in use"
```bash
# Solution: Change PORT in .env
PORT=5001
```

### "Cannot connect to database"
```bash
# Check DATABASE_URL has no quotes
# Run: npm run test-db
```

### "Tables don't exist"
```bash
# Run: npm run init-db
```

### "No data found"
```bash
# Run: npm run seed
```

## 📊 Project Statistics

**API Endpoints:** 19
**Controllers:** 4
**Routes:** 4
**Middleware:** 2
**Sample Projects:** 16

## 🎯 Next Steps

1. ✅ Backend is running on port 5000
2. ✅ Database connected and seeded
3. ✅ Frontend API URL updated
4. 🔄 Start your frontend
5. 🔄 Test login functionality
6. 🔄 Create new projects as admin

## 📱 Testing APIs

Use these tools to test:
- **Browser:** http://localhost:5000/api/health
- **Postman:** Import collection
- **Thunder Client:** VS Code extension
- **cURL:** Command line

## 🆘 Quick Fixes

**Server won't start:**
```bash
# Kill processes on port
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Database connection fails:**
```bash
# Verify .env DATABASE_URL
# Remove any quotes
# Check Neon dashboard
```

**Frontend can't connect:**
```bash
# Verify API_BASE_URL = http://localhost:5000
# Check CORS is enabled (it is)
# Verify backend is running
```

---

**Status:** All systems operational! ✅

Your backend is now fully functional and ready to use!
