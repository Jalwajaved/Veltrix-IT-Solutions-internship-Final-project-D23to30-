# Veltrix IT Solutions - Full Stack Web Application

## Project Overview
A complete full-stack web application built for Veltrix IT Solutions featuring:
- User Authentication (Register / Login / Logout) with JWT
- Protected Dashboard with live statistics
- Full CRUD operations on Records
- Responsive professional UI
- SQLite database (sql.js - no build tools needed)

## Tech Stack
| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | HTML5, CSS3, Vanilla JavaScript   |
| Backend  | Node.js, Express.js               |
| Database | SQLite via sql.js                 |
| Auth     | JWT (jsonwebtoken) + bcryptjs     |

## Project Structure
```
veltrix-app/
  server/
    db/
      database.js     - DB connection
      init.js         - Schema creation
    middleware/
      auth.js         - JWT middleware
    routes/
      auth.js         - Register, Login, Logout APIs
      records.js      - CRUD APIs
    index.js          - Express server
  public/
    css/style.css     - Professional stylesheet
    js/app.js         - Frontend JavaScript
    index.html        - Single page application
  package.json
```

## Database Schema
- **users** - id, name, email, password, role, avatar, created_at
- **records** - id, user_id, title, description, category, status, created_at
- **sessions** - id, user_id, token, expires_at

## API Endpoints
| Method | Endpoint              | Description         | Auth |
|--------|-----------------------|---------------------|------|
| POST   | /api/auth/register    | Create account      | No   |
| POST   | /api/auth/login       | Login               | No   |
| POST   | /api/auth/logout      | Logout              | Yes  |
| GET    | /api/auth/me          | Get current user    | Yes  |
| GET    | /api/records          | List all records    | Yes  |
| POST   | /api/records          | Create record       | Yes  |
| PUT    | /api/records/:id      | Update record       | Yes  |
| DELETE | /api/records/:id      | Delete record       | Yes  |

## How to Run

### Step 1 - Install dependencies
```bash
cd veltrix-app
npm install
```

### Step 2 - Start the server
```bash
npm start
```

### Step 3 - Open in browser
```
http://localhost:3000
```

## User Flow
Register -> Login -> Dashboard -> Create/Edit/Delete Records -> Logout

## Features
- JWT authentication with 24-hour sessions stored in DB
- Password hashing with bcrypt (12 rounds)
- Responsive design (mobile, tablet, desktop)
- Real-time search and filter on records
- Toast notifications for all actions
- Loading states on all buttons
- Password strength indicator
- Protected routes (redirect to login if not authenticated)

(c) 2024 Veltrix IT Solutions
