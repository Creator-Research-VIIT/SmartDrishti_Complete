# Frontend-Backend Integration Guide

## ✅ Connection Status

**Backend:** ✅ Running on `http://localhost:5000`  
**Frontend:** Update required to connect  
**Database:** ✅ Connected to Neon PostgreSQL

---

## 🔧 What Was Updated

### 1. Backend Configuration
- **Port:** Changed from 3000 → 5000
- **Location:** `backend/.env`
- **Reason:** Frontend uses port 3000

### 2. Frontend API Configuration
- **File:** `Frontend/lib/api.ts`
- **Changes:**
  - ✅ Updated `API_BASE_URL` to `http://localhost:5000`
  - ✅ Added new authentication APIs
  - ✅ Added project management APIs
  - ✅ Added progress tracking APIs
  - ✅ Added user management APIs

### 3. Authentication Service
- **File:** `Frontend/lib/auth.ts`
- **Changes:**
  - ✅ Updated to use backend API
  - ✅ Token storage in localStorage
  - ✅ Async login support
  - ✅ Fallback to local auth for backward compatibility

### 4. Login Page
- **File:** `Frontend/app/auth/login/page.tsx`
- **Changes:**
  - ✅ Updated credentials display
  - ✅ Better error handling
  - ✅ Async/await pattern

---

## 🔐 Updated Login Credentials

### Backend Accounts (USE THESE)

**Admin Account:**
```
Email: admin@smartdrishti.com
Password: Admin@123
```

**Regular User Account:**
```
Email: user@smartdrishti.com
Password: User@123
```

### Old Local Accounts (Fallback)

**Admin:**
```
Email: admin@example.com
Password: Admin123!
```

**Student:**
```
Email: student@example.com
Password: Student123!
```

---

## 🧪 Testing the Connection

### Step 1: Verify Backend is Running

Open terminal and run:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "SmartDrishti API is running",
  "timestamp": "2025-11-09..."
}
```

### Step 2: Test Login API

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@smartdrishti.com\",\"password\":\"Admin@123\"}"
```

Expected response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-here",
    "name": "System Administrator",
    "email": "admin@smartdrishti.com",
    "role": "admin"
  }
}
```

### Step 3: Test Frontend Login

1. Start your frontend development server
2. Navigate to `/auth/login`
3. Use credentials: `admin@smartdrishti.com` / `Admin@123`
4. Should redirect to `/dashboard` on success
5. Check browser console for any errors
6. Check Network tab to see API calls

---

## 📊 API Endpoints Available

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register user (admin only)
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all projects (filtered by user access)
- `GET /api/projects?difficulty=easy` - Filter by difficulty
- `POST /api/projects` - Create project (admin only)
- `PUT /api/projects/:id` - Update project (admin only)
- `DELETE /api/projects/:id` - Delete project (admin only)

### Progress
- `GET /api/progress/me` - Get my progress
- `POST /api/progress/:project_id` - Mark project complete
- `GET /api/progress/:user_id` - Get user progress

### User Management (Admin)
- `GET /api/users` - Get all users
- `POST /api/users/:id/unlock` - Unlock difficulty
- `PUT /api/users/:id/role` - Update user role
- `DELETE /api/users/:id` - Delete user

---

## 🔍 How to Verify Connection

### Check 1: Browser Console
Open browser DevTools (F12) → Console tab  
Login and check for:
```
✅ No CORS errors
✅ Successful API calls
✅ Token stored in localStorage
```

### Check 2: Network Tab
Open DevTools → Network tab  
Login and check for:
```
✅ POST request to http://localhost:5000/api/auth/login
✅ Status: 200 OK
✅ Response contains token and user data
```

### Check 3: Backend Logs
Check backend terminal for:
```
✅ 2025-11-09T16:19:04.355Z - POST /api/auth/login
✅ No error messages
```

### Check 4: LocalStorage
Open DevTools → Application → Local Storage  
Check for:
```
✅ auth_token: "eyJhbGciOiJIUz..."
✅ smartdrishti_user: {...}
```

---

## 🐛 Common Issues & Solutions

### Issue 1: "Failed to fetch"

**Possible Causes:**
- Backend not running
- Wrong port
- CORS issues

**Solutions:**
1. Check backend is running: `curl http://localhost:5000/api/health`
2. Verify port in `Frontend/lib/api.ts` is 5000
3. Backend already has CORS enabled

### Issue 2: "Invalid credentials"

**Possible Causes:**
- Using wrong email/password
- Database not seeded

**Solutions:**
1. Use backend credentials: `admin@smartdrishti.com` / `Admin@123`
2. Re-run seed: `cd backend && npm run seed`

### Issue 3: "Token is not valid"

**Possible Causes:**
- Token expired
- Wrong JWT_SECRET
- Token not sent in header

**Solutions:**
1. Re-login to get new token
2. Check backend `.env` has `JWT_SECRET`
3. Verify Authorization header includes "Bearer " prefix

### Issue 4: Port 5000 already in use

**Solutions:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Change port in backend/.env if needed
PORT=5001
```

---

## 📱 Frontend Usage Examples

### Login
```typescript
import { login } from "@/lib/api"

const handleLogin = async (email: string, password: string) => {
  try {
    const response = await login(email, password)
    localStorage.setItem("auth_token", response.token)
    // Redirect to dashboard
  } catch (error) {
    console.error("Login failed:", error)
  }
}
```

### Get Projects
```typescript
import { getProjects } from "@/lib/api"
import { authUtils } from "@/lib/auth"

const fetchProjects = async () => {
  const token = authUtils.getToken()
  if (!token) return
  
  try {
    const response = await getProjects(token)
    console.log(response.projects)
  } catch (error) {
    console.error("Failed to fetch projects:", error)
  }
}
```

### Mark Project Complete
```typescript
import { markProjectComplete } from "@/lib/api"
import { authUtils } from "@/lib/auth"

const markComplete = async (projectId: string) => {
  const token = authUtils.getToken()
  if (!token) return
  
  try {
    const response = await markProjectComplete(token, projectId)
    console.log("Project marked complete:", response)
  } catch (error) {
    console.error("Failed to mark complete:", error)
  }
}
```

---

## 🎯 Integration Checklist

- [x] Backend running on port 5000
- [x] Database connected and seeded
- [x] Frontend API URLs updated
- [x] Authentication service updated
- [x] Login page updated with new credentials
- [x] Token storage implemented
- [ ] Start frontend development server
- [ ] Test login functionality
- [ ] Test project fetching
- [ ] Test progress tracking
- [ ] Test admin features

---

## 🚀 Next Steps

### For Users:
1. Start frontend: `npm run dev` in Frontend folder
2. Navigate to login page
3. Login with: `admin@smartdrishti.com` / `Admin@123`
4. Test all features

### For Admins:
1. Login as admin
2. Test creating projects
3. Test user management
4. Test unlocking difficulties

### For Developers:
1. Review API documentation: `backend/API_DOCUMENTATION.md`
2. Check backend logs for requests
3. Monitor network tab in browser
4. Update other frontend components to use new APIs

---

## 📚 Additional Resources

- **Backend README:** `backend/README.md`
- **API Docs:** `backend/API_DOCUMENTATION.md`
- **Setup Guide:** `backend/SETUP_GUIDE.md`
- **Troubleshooting:** `backend/TROUBLESHOOTING.md`

---

## ✅ Connection Summary

**Status:** Ready to connect ✅

**Backend:**
- Running on: http://localhost:5000
- Database: Connected
- Sample Data: Loaded
- API: Fully functional

**Frontend:**
- API URL: Updated to port 5000
- Auth Service: Updated for backend
- Login: Ready for testing
- Token Management: Implemented

**What to do now:**
1. Start your frontend dev server
2. Open login page
3. Use: `admin@smartdrishti.com` / `Admin@123`
4. Enjoy! 🎉

---

**Need Help?**  
Check backend terminal logs and browser console for detailed error messages.
