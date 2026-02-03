# Backend Google Authentication Implementation

## Overview
Complete Google OAuth authentication system with JWT tokens, user management, and admin protection for blog mutation routes.

## Environment Variables Required
```
GOOGLE_CLIENT_ID=your_google_client_id_from_google_cloud_console
JWT_SECRET=your_random_jwt_secret_key
ADMIN_EMAIL=admin@example.com
MONGODB_URI=mongodb://localhost:27017/mern-oasis
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
PORT=5000
```

## Installation
Run the following command to install new dependencies:
```bash
npm install
```

## API Endpoints

### Authentication Routes (`/api/auth`)

#### POST `/api/auth/google`
Authenticate user with Google ID token.

**Request:**
```json
{
  "idToken": "google_id_token_from_frontend"
}
```

**Response:**
```json
{
  "user": {
    "email": "user@example.com",
    "name": "User Name",
    "picture": "https://...",
    "role": "user"
  }
}
```

Sets httpOnly cookie `token` with JWT (expires in 7 days).

---

#### GET `/api/auth/me`
Get current authenticated user's information.

**Authentication:** Required (httpOnly cookie token)

**Response:**
```json
{
  "user": {
    "userId": "mongo_id",
    "email": "user@example.com",
    "name": "User Name",
    "picture": "https://...",
    "role": "user"
  }
}
```

---

#### POST `/api/auth/logout`
Clear authentication cookie and logout user.

**Response:**
```json
{
  "message": "Logged out successfully"
}
```

---

### Blog Routes (`/api/blogs`)

#### GET `/api/blogs` - Public
Get all blogs

#### GET `/api/blogs/category/:category` - Public
Get blogs by category

#### GET `/api/blogs/:id` - Public
Get blog by ID

#### PUT `/api/blogs/:id/views` - Public
Increment blog views

#### POST `/api/blogs` - **Admin Only** ✓
Create a new blog (requires valid admin JWT token)

#### PUT `/api/blogs/:id` - **Admin Only** ✓
Update a blog (requires valid admin JWT token)

#### DELETE `/api/blogs/:id` - **Admin Only** ✓
Delete a blog (requires valid admin JWT token)

---

## Authentication Flow

1. **Frontend sends Google ID token** → `POST /api/auth/google`
2. **Backend verifies** token with Google's OAuth2Client
3. **User is upserted** in MongoDB (email-based)
4. **JWT is generated** and set as httpOnly cookie
5. **Subsequent requests** automatically include cookie (credentials: include)
6. **Middleware validates** JWT on protected routes

---

## Role-Based Authorization

### User Assignment
- Default role: `user`
- If user's email matches `ADMIN_EMAIL`, role is set to `admin`
- Admin status is determined at login time from env variable

### Protected Routes
- `POST /api/blogs` → requires `role: admin`
- `PUT /api/blogs/:id` → requires `role: admin`
- `DELETE /api/blogs/:id` → requires `role: admin`
- `GET /api/auth/me` → requires authentication

---

## CORS Configuration
- **Origin:** http://localhost:5173 (or FRONTEND_URL env var)
- **Credentials:** Enabled (allows cookies)
- **Methods:** GET, POST, PUT, DELETE
- **Headers:** Content-Type, Authorization

---

## Security Features
✓ httpOnly cookies (prevent XSS attacks)
✓ Secure flag (HTTPS in production)
✓ SameSite=lax (CSRF protection)
✓ JWT expiration (7 days)
✓ Google token verification
✓ Role-based access control
✓ Email-based admin assignment

---

## Files Created/Modified

### Created Files:
1. **models/User.js** - User schema with Google auth fields
2. **controllers/authController.js** - Auth logic (Google verify, JWT generation)
3. **middleware/auth.js** - requireAuth & requireAdmin middleware
4. **routes/authRoutes.js** - Auth endpoints
5. **.env.example** - Environment variables template

### Modified Files:
1. **package.json** - Added dependencies (google-auth-library, jsonwebtoken, cookie-parser)
2. **server.js** - Added cookie-parser, updated CORS, integrated auth routes
3. **routes/blogRoutes.js** - Added requireAdmin middleware to mutation routes

---

## Next Steps
1. Install dependencies: `npm install`
2. Set up Google OAuth Credentials (Google Cloud Console)
3. Create `.env` file based on `.env.example`
4. Update `ADMIN_EMAIL` in `.env` to your admin email
5. Update frontend to send idToken from Google Sign-In to `/api/auth/google`
6. Test authentication flow
