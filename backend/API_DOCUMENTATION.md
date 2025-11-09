# SmartDrishti API Documentation

Complete API reference for SmartDrishti IoT Learning Platform backend.

## Base URL

```
http://localhost:3000/api
```

## Authentication

Most endpoints require a JWT token. Include it in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🔐 Authentication Endpoints

### 1. Register User (Admin Only)

**POST** `/auth/register`

Creates a new user account. Only admins can create users.

**Headers:**
```
Content-Type: application/json
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "role": "user"  // optional: "user" or "admin", defaults to "user"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "created_at": "2025-11-09T10:30:00.000Z"
  }
}
```

---

### 2. Login

**POST** `/auth/login`

Authenticate user and receive JWT token.

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "admin@smartdrishti.com",
  "password": "Admin@123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-here",
    "name": "System Administrator",
    "email": "admin@smartdrishti.com",
    "role": "admin",
    "created_at": "2025-11-09T10:00:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. Get Current User

**GET** `/auth/me`

Get details of currently logged-in user.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "uuid-here",
    "name": "System Administrator",
    "email": "admin@smartdrishti.com",
    "role": "admin",
    "created_at": "2025-11-09T10:00:00.000Z"
  }
}
```

---

## 📦 Project Endpoints

### 1. Get All Projects

**GET** `/projects`

Get all projects filtered by user's unlocked difficulties.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Query Parameters:**
- `difficulty` (optional): Filter by difficulty - "easy", "intermediate", or "advanced"

**Examples:**
```
GET /api/projects
GET /api/projects?difficulty=easy
GET /api/projects?difficulty=intermediate
```

**Response (200):**
```json
{
  "success": true,
  "count": 15,
  "projects": [
    {
      "id": "uuid-here",
      "name": "Temperature Sensor Reading",
      "description": "Learn to read temperature data from DHT22 sensor",
      "difficulty": "easy",
      "section": 1,
      "device_id": "DHT22_01",
      "objectives": [
        "Connect DHT22 sensor",
        "Read temperature values",
        "Display data"
      ],
      "hidden": false,
      "created_by": "admin-uuid",
      "created_by_name": "System Administrator",
      "created_at": "2025-11-09T10:00:00.000Z",
      "updated_at": "2025-11-09T10:00:00.000Z"
    }
  ]
}
```

---

### 2. Get Single Project

**GET** `/projects/:id`

Get details of a specific project.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "project": {
    "id": "uuid-here",
    "name": "Temperature Sensor Reading",
    "description": "Learn to read temperature data from DHT22 sensor",
    "difficulty": "easy",
    "section": 1,
    "device_id": "DHT22_01",
    "objectives": ["Connect DHT22 sensor", "Read temperature values"],
    "hidden": false,
    "created_by": "admin-uuid",
    "created_by_name": "System Administrator",
    "created_at": "2025-11-09T10:00:00.000Z",
    "updated_at": "2025-11-09T10:00:00.000Z"
  }
}
```

---

### 3. Create Project (Admin Only)

**POST** `/projects`

Create a new project.

**Headers:**
```
Content-Type: application/json
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:**
```json
{
  "name": "Smart LED Control",
  "description": "Learn to control LED using web interface",
  "difficulty": "easy",
  "section": 1,
  "device_id": "LED_02",
  "objectives": [
    "Setup web server",
    "Create control interface",
    "Connect to LED"
  ],
  "hidden": false
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Project created successfully",
  "project": {
    "id": "new-uuid",
    "name": "Smart LED Control",
    "description": "Learn to control LED using web interface",
    "difficulty": "easy",
    "section": 1,
    "device_id": "LED_02",
    "objectives": ["Setup web server", "Create control interface"],
    "hidden": false,
    "created_by": "admin-uuid",
    "created_at": "2025-11-09T10:00:00.000Z",
    "updated_at": "2025-11-09T10:00:00.000Z"
  }
}
```

---

### 4. Update Project (Admin Only)

**PUT** `/projects/:id`

Update existing project.

**Headers:**
```
Content-Type: application/json
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:** (all fields optional)
```json
{
  "name": "Updated Project Name",
  "description": "Updated description",
  "difficulty": "intermediate",
  "section": 2,
  "device_id": "NEW_DEVICE_ID",
  "objectives": ["New objective 1", "New objective 2"],
  "hidden": true
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Project updated successfully",
  "project": {
    "id": "uuid-here",
    "name": "Updated Project Name",
    // ... updated fields
  }
}
```

---

### 5. Delete Project (Admin Only)

**DELETE** `/projects/:id`

Delete a project.

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "message": "Project deleted successfully",
  "project": {
    "id": "deleted-uuid",
    "name": "Deleted Project Name"
  }
}
```

---

## 📊 Progress Endpoints

### 1. Get My Progress

**GET** `/progress/me`

Get current user's progress summary.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "progress": {
    "accessible_projects": 6,
    "completed_projects": 3,
    "progress_percent": 50,
    "completed_list": [
      {
        "id": "progress-uuid",
        "user_id": "user-uuid",
        "project_id": "project-uuid",
        "is_completed": true,
        "completed_at": "2025-11-09T12:00:00.000Z",
        "name": "Temperature Sensor Reading",
        "difficulty": "easy",
        "section": 1
      }
    ]
  }
}
```

---

### 2. Get User Progress

**GET** `/progress/:user_id`

Get progress for a specific user (Admin can view any user, users can only view their own).

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "progress": {
    "total_projects": 15,
    "accessible_projects": 6,
    "completed_projects": 3,
    "progress_percent": 50,
    "completed_list": [...]
  }
}
```

---

### 3. Mark Project as Completed

**POST** `/progress/:project_id`

Mark a project as completed (mark as read).

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "message": "Project marked as completed",
  "progress": {
    "id": "progress-uuid",
    "user_id": "user-uuid",
    "project_id": "project-uuid",
    "is_completed": true,
    "completed_at": "2025-11-09T12:00:00.000Z",
    "created_at": "2025-11-09T12:00:00.000Z",
    "updated_at": "2025-11-09T12:00:00.000Z"
  }
}
```

---

### 4. Mark Project as Incomplete

**POST** `/progress/:project_id/incomplete`

Unmark a completed project.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "message": "Project marked as incomplete",
  "progress": {
    "id": "progress-uuid",
    "user_id": "user-uuid",
    "project_id": "project-uuid",
    "is_completed": false,
    "completed_at": null,
    "created_at": "2025-11-09T12:00:00.000Z",
    "updated_at": "2025-11-09T12:00:00.000Z"
  }
}
```

---

## 👥 User Management Endpoints (Admin Only)

### 1. Get All Users

**GET** `/users`

Get list of all users.

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "count": 10,
  "users": [
    {
      "id": "uuid-here",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "created_at": "2025-11-09T10:00:00.000Z"
    }
  ]
}
```

---

### 2. Get User by ID

**GET** `/users/:id`

Get user details including unlocked difficulties.

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "created_at": "2025-11-09T10:00:00.000Z",
    "unlocked_difficulties": [
      {
        "difficulty": "easy",
        "unlocked_at": "2025-11-09T10:00:00.000Z"
      },
      {
        "difficulty": "intermediate",
        "unlocked_at": "2025-11-09T12:00:00.000Z"
      }
    ]
  }
}
```

---

### 3. Update User Details

**PUT** `/users/:id`

Update user name, email, or password.

**Headers:**
```
Content-Type: application/json
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:** (all fields optional)
```json
{
  "name": "Updated Name",
  "email": "newemail@example.com",
  "password": "NewPassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "user": {
    "id": "uuid-here",
    "name": "Updated Name",
    "email": "newemail@example.com",
    "role": "user"
  }
}
```

---

### 4. Update User Role

**PUT** `/users/:id/role`

Change user role between "user" and "admin".

**Headers:**
```
Content-Type: application/json
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:**
```json
{
  "role": "admin"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User role updated successfully",
  "user": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin"
  }
}
```

---

### 5. Unlock Difficulty for User

**POST** `/users/:id/unlock`

Unlock a difficulty level for a user.

**Headers:**
```
Content-Type: application/json
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:**
```json
{
  "difficulty": "intermediate"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "intermediate difficulty unlocked for user",
  "unlock": {
    "id": "unlock-uuid",
    "user_id": "user-uuid",
    "difficulty": "intermediate",
    "unlocked_at": "2025-11-09T12:00:00.000Z"
  }
}
```

---

### 6. Lock Difficulty for User

**DELETE** `/users/:id/unlock`

Remove access to a difficulty level.

**Headers:**
```
Content-Type: application/json
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Request Body:**
```json
{
  "difficulty": "intermediate"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "intermediate difficulty locked for user",
  "unlock": {
    "id": "unlock-uuid",
    "user_id": "user-uuid",
    "difficulty": "intermediate"
  }
}
```

---

### 7. Delete User

**DELETE** `/users/:id`

Delete a user account (cannot delete own account).

**Headers:**
```
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "user": {
    "id": "deleted-uuid",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## 🔍 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide name, email, and password"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No authentication token, access denied"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Admin privileges required."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server error"
}
```

---

## 🎯 Common Workflows

### User Registration Flow (Admin)

1. Admin logs in → receives token
2. Admin creates user via `/auth/register`
3. User automatically gets "easy" difficulty unlocked
4. Admin can unlock more difficulties via `/users/:id/unlock`

### User Learning Flow

1. User logs in → receives token
2. User views projects → only sees unlocked difficulties
3. User marks project complete → `/progress/:project_id`
4. User checks progress → `/progress/me`

### Admin Project Management Flow

1. Admin logs in
2. Create project → `/projects`
3. Edit project → `/projects/:id`
4. View all users → `/users`
5. Unlock difficulties for users → `/users/:id/unlock`

---

## 📝 Notes

- All timestamps are in ISO 8601 format (UTC)
- UUIDs are generated automatically
- Passwords are hashed with bcrypt (10 rounds)
- JWT tokens expire after 7 days (configurable)
- Users can only mark their own progress
- Admins can view and manage all data
- Easy difficulty is auto-unlocked for new users

---

Built with ❤️ for SmartDrishti IoT Learning Platform
