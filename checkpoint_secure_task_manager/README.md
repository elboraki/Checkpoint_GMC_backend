# Secure Task Manager API

A REST API that lets users authenticate (JWT or Google OAuth) and manage their personal tasks securely.

## Features

- JWT-based signup & login (password hashed with bcrypt)
- Google OAuth login via Passport.js
- JWT stored in an **HTTP-only, secure** cookie
- Protected routes via `verifyToken` middleware
- Per-user task CRUD with ownership enforcement
- Security: `helmet`, `xss-clean`, `express-mongo-sanitize`, rate limiting
- Centralized error handling with reusable `AppError` + `catchAsync()`

## Tech Stack

Node.js · Express · MongoDB / Mongoose · Passport.js · JWT

## Project Structure

```
checkpoint_secure_task_manager/
├── config/
│   ├── db.js              # MongoDB connection
│   └── passport.js        # Google OAuth strategy
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middlewares/
│   ├── verifyToken.js     # JWT auth middleware
│   └── errorHandler.js    # Centralized error handler
├── models/
│   ├── User.js
│   └── Task.js
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
├── utils/
│   ├── AppError.js
│   └── catchAsync.js
├── app.js                 # Express app + middleware wiring
├── server.js              # Entry point
├── .env.example
└── package.json
```

## Getting Started

```bash
# 1) Install dependencies
npm install

# 2) Copy env file and fill in your secrets
cp .env.example .env

# 3) Run in dev mode
npm run dev
```

## Environment Variables

See `.env.example`. Required:

- `MONGO_URI`
- `JWT_SECRET`, `JWT_EXPIRES_IN`, `JWT_COOKIE_EXPIRES_IN`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`

## API Endpoints

### Auth

| Method | Endpoint                    | Description                       |
| ------ | --------------------------- | --------------------------------- |
| POST   | `/api/auth/signup`          | Create account                    |
| POST   | `/api/auth/login`           | Login (rate-limited)              |
| GET    | `/api/auth/logout`          | Clear auth cookie                 |
| GET    | `/api/auth/google`          | Start Google OAuth flow           |
| GET    | `/api/auth/google/callback` | OAuth callback                    |
| GET    | `/api/auth/me`              | Get current user (protected)      |

### Tasks (all protected)

| Method | Endpoint          | Description                  |
| ------ | ----------------- | ---------------------------- |
| POST   | `/api/tasks`      | Create a task                |
| GET    | `/api/tasks`      | List the current user's tasks |
| DELETE | `/api/tasks/:id`  | Delete own task              |

### Example

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","password":"secret123"}' \
  -c cookies.txt

# Create a task using the cookie set above
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"title":"Write report","description":"Q4 numbers"}'
```

## Security Notes

- Passwords are hashed with bcrypt (cost factor 12) and never returned.
- JWT is delivered as `httpOnly`, `sameSite=strict`, and `secure` in production.
- Inputs sanitized against NoSQL operator injection and XSS.
- Login endpoint limited to 10 attempts / 15 min per IP.
- `helmet` sets secure defaults for HTTP response headers.
