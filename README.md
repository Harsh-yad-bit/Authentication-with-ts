# Auth with TypeScript

A backend authentication service built with Node.js, Express 5, TypeScript, PostgreSQL, and Drizzle ORM. It handles user signup, login, profile lookup, token refresh, and logout using JWT access/refresh tokens stored in HTTP-only cookies.

I put this together to practice building a clean, type-safe auth flow from scratch without relying on third-party auth providers.

---

## Stack

- **Runtime & Language:** Node.js (ESM), TypeScript
- **Server:** Express 5, `cookie-parser`
- **Database:** PostgreSQL 17 (via Docker Compose)
- **ORM & Migrations:** Drizzle ORM + Drizzle Kit
- **Validation:** Zod
- **Auth & Hashing:** `jsonwebtoken` + Node's built-in `crypto` (per-user random salt + HMAC-SHA256)

---

## Project Structure

```text
.
├── docker-compose.yml          # Local PostgreSQL 17 setup
├── drizzle/                    # Generated SQL migrations & snapshots
├── drizzle.config.js           # Drizzle Kit configuration
├── env.example                 # Sample environment variables
├── package.json
├── tsconfig.json
└── src/
    ├── index.ts                # HTTP server entry point
    ├── env.ts                  # Zod environment variable validation
    ├── db/
    │   ├── index.ts            # Drizzle + pg connection
    │   └── schema.ts           # PostgreSQL `users` table schema
    └── app/
        ├── index.ts            # Express app & middleware wiring
        ├── middleware/
        │   └── authenticate.ts # Cookie JWT auth & route guard (`restrictAuth`)
        ├── modules/
        │   └── auth/
        │       ├── controller.ts
        │       ├── middleware.ts
        │       ├── model.ts    # Zod request schemas (`register`, `loginvalid`)
        │       └── routes.ts   # `/auth` endpoints
        └── utils/
            ├── ApiError.ts     # Custom error class with status helpers
            ├── Apiresponse.ts  # Consistent JSON response wrapper
            └── jwt.utils.ts    # Access & refresh token sign/verify helpers
```

---

## Getting Started

### 1. Clone and install dependencies

```bash
npm install
```

### 2. Start PostgreSQL

If you have Docker running, you can spin up the database with:

```bash
docker compose up -d
```

This starts a `postgres:17` container on port `5432` with:
- **User:** `postgres`
- **Password:** `postgres`
- **Database:** `harsh`

### 3. Configure environment variables

Copy `env.example` to `.env` and fill in your values:

```bash
cp env.example .env
```

```env
PORT=8000
DATABASE_URL=postgres://postgres:postgres@localhost:5432/harsh
ACCESS_TOKEN_SCERET=your_access_token_secret
ACCESS_TOKEN_EXPRIES_IN="15m"
REFRESH_TOKEN_SCERET=your_refresh_token_secret
REFRESH_TOKEN_EXPRIES_IN="7d"
```

> **Note:** Keep the exact key names (`ACCESS_TOKEN_SCERET`, `ACCESS_TOKEN_EXPRIES_IN`, `REFRESH_TOKEN_SCERET`, `REFRESH_TOKEN_EXPRIES_IN`) as shown above—`src/env.ts` validates against those exact names on startup.

### 4. Run database migrations

```bash
npm run db:migrate
```

### 5. Run the server

For development (watches TypeScript changes and restarts automatically):

```bash
npm run dev
```

To build manually and run the compiled output:

```bash
npm run build
node dist/index.js
```

---

## Available Scripts

| Script | Command | What it does |
| :--- | :--- | :--- |
| `dev` | `tsc-watch --onSuccess "node dist/index.js"` | Compiles TS on file changes and restarts the server |
| `build` | `tsc -p .` | Compiles TypeScript from `src/` into `dist/` |
| `start` | `tsc` | Runs the TypeScript compiler |
| `db:generate` | `drizzle-kit generate` | Generates SQL migrations from `src/db/schema.ts` |
| `db:migrate` | `drizzle-kit migrate` | Applies pending migrations to PostgreSQL |
| `studio` | `drizzle-kit studio` | Opens Drizzle Studio in the browser to inspect tables |

---

## Database Schema

Defined in `src/db/schema.ts` (`users` table):

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary key, auto-generated |
| `first_name` | `varchar(45)` | Required |
| `last_name` | `varchar(45)` | Optional |
| `email` | `varchar(322)` | Required, unique |
| `password` | `varchar(66)` | HMAC-SHA256 hex digest |
| `salt` | `varchar` | 32-byte random hex salt per user |
| `refresh_token` | `varchar` | Stores the active refresh token |
| `created_at` | `timestamp` | Defaults to `now()` |
| `update_at` | `timestamp` | Updated automatically via Drizzle `$onUpdate` |

---

## API Reference

All auth routes are mounted under `/auth`.

### `POST /auth/signup`

Creates a new user account.

**Request Body:**

```json
{
  "firstName": "Harsh",
  "lastName": "Yadav",
  "email": "harsh@example.com",
  "password": "mysecretpassword"
}
```

- `firstName`: string (2–45 chars)
- `lastName`: string (2–45 chars) or `null`
- `email`: valid email (max 322 chars)
- `password`: string

**Response (`201 Created`):**

```json
{
  "succes": true,
  "message": "user is created",
  "data": null
}
```

---

### `POST /auth/login`

Verifies credentials, generates JWT access and refresh tokens, and sets both as `httpOnly` + `secure` cookies (`accessToken` and `refreshToken`).

**Request Body:**

```json
{
  "email": "harsh@example.com",
  "password": "mysecretpassword"
}
```

**Response (`203`):**

```json
{
  "succes": true,
  "message": "user login successfully",
  "data": null
}
```

---

### `GET /auth/getme`

Protected route (`restrictAuth`). Reads the `accessToken` cookie, verifies it, and returns the logged-in user's basic profile.

**Response (`200 OK`):**

```json
{
  "id": "b6d9f1a0-...",
  "firstName": "Harsh",
  "lastName": "Yadav",
  "email": "harsh@example.com"
}
```

---

### `GET /auth/refresh`

Reads the `refreshToken` cookie, verifies it, rotates both `accessToken` and `refreshToken`, updates the stored refresh token in PostgreSQL, and sets fresh cookies.

---

### `GET /auth/logout`

Protected route (`restrictAuth`). Clears `refreshToken` in the database and removes both `accessToken` and `refreshToken` cookies.

**Response (`200 OK`):**

```json
{
  "succes": true,
  "message": "user logout",
  "data": null
}
```

---

## Quick Test with `curl`

```bash
# 1. Sign up
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Harsh","lastName":"Yadav","email":"harsh@example.com","password":"password123"}'

# 2. Log in and save cookies
curl -i -c cookies.txt -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"harsh@example.com","password":"password123"}'

# 3. Fetch current user
curl -b cookies.txt http://localhost:8000/auth/getme

# 4. Log out
curl -b cookies.txt http://localhost:8000/auth/logout
```

---

## Notes / Things Still on My List

- **Global Express error handler:** Controllers and middleware throw `ApiError`, so adding an Express error-handling middleware in `src/app/index.ts` will format those errors cleanly as JSON instead of Express's default HTML error response.
- **Refresh response:** `GET /auth/refresh` currently updates the cookies and database record without sending a final JSON response body.
- **Local HTTP cookies:** Login and refresh set `secure: true` on cookies. Browsers treat `localhost` as a secure context in most cases, though tools like Postman or `curl` over plain HTTP may require adjusting `secure` based on `NODE_ENV` if testing outside HTTPS.
- **`loginhandle` DB update:** `db.update(...).set({ refreshToken })` in `src/app/modules/auth/controller.ts` isn't awaited yet.
