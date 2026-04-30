# San Jose Cursillo — Website

Roman Catholic Diocese of San Jose | "Make a Friend ◦ Be a Friend ◦ Bring a Friend to Christ"

---

## Project Structure

```
san-jose-cursillo-webpage/
├── client/                  # React + Vite + TailwindCSS frontend
│   ├── src/
│   │   ├── App.jsx          # Root component with React Router routes
│   │   └── index.css        # Global styles (Tailwind entry point)
│   └── vite.config.js       # Vite config — proxies /api to :5000
│
├── server/                  # Node.js + Express backend
│   ├── index.js             # Entry point — security middleware + server startup
│   ├── routes/
│   │   └── auth.js          # POST /api/auth/register, /login; GET /api/auth/me
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT protect() guard
│   │   ├── validate.js        # express-validator error formatter
│   │   └── errorHandler.js    # Central error handler
│   └── db/
│       └── schema.prisma      # PostgreSQL schema (Admin, CursilloWeekend, ContactSubmission)
│
├── .env.example             # Required environment variables (copy → .env)
└── README.md
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v20+
- [PostgreSQL](https://www.postgresql.org/) v15+
- npm v10+

---

## Local Setup

### 1. Clone the repository

```bash
git clone <repo-url>
cd san-jose-cursillo-webpage
```

### 2. Set up the backend

```bash
cd server
cp .env.example .env
```

Open `server/.env` and fill in:

| Variable        | Description                                    |
|-----------------|------------------------------------------------|
| `DATABASE_URL`  | PostgreSQL connection string                   |
| `JWT_SECRET`    | Random 64-char string (see command below)      |
| `CLIENT_ORIGIN` | React dev server URL (`http://localhost:5173`) |

Generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Install dependencies:
```bash
npm install
```

### 3. Set up the database

Make sure PostgreSQL is running, then run:
```bash
# Generate the Prisma client
npm run db:generate

# Apply the schema to your database
npm run db:migrate
```

### 4. Start the backend server

```bash
npm run dev        # development (nodemon — auto-restarts on changes)
npm start          # production
```

The API will be available at `http://localhost:5000`.

Health check: `GET http://localhost:5000/api/health`

### 5. Set up the frontend

```bash
cd ../client
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.
All `/api/*` requests are automatically proxied to `http://localhost:5000`.

---

## API Reference

### Auth

| Method | Endpoint              | Auth required | Description                    |
|--------|-----------------------|---------------|--------------------------------|
| POST   | `/api/auth/register`  | No            | Create an admin account        |
| POST   | `/api/auth/login`     | No            | Login and receive a JWT        |
| GET    | `/api/auth/me`        | Bearer JWT    | Return current admin info      |
| GET    | `/api/health`         | No            | Server health check            |

**Register / Login body:**
```json
{ "name": "Admin Name", "email": "admin@example.com", "password": "SecurePass1!" }
```

**Protected routes** — include the token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Security Features

| Layer                   | Implementation                                           |
|-------------------------|----------------------------------------------------------|
| HTTP headers            | `helmet` (XSS, HSTS, content-type sniffing, etc.)       |
| CORS                    | Locked to `CLIENT_ORIGIN` env variable                   |
| Rate limiting (global)  | 100 req / 15 min per IP                                  |
| Rate limiting (auth)    | 10 req / 15 min per IP on `/api/auth/*`                  |
| Password hashing        | `bcryptjs` with 12 salt rounds                           |
| JWT                     | 8-hour expiry, signed with `JWT_SECRET`                  |
| Input validation        | `express-validator` on all POST endpoints                |
| Body size limit         | 10 KB cap on JSON payloads                               |
| Timing attack protection| Constant-time bcrypt compare even for unknown users      |
| Error leakage           | Stack traces only visible in `NODE_ENV=development`      |

---

## Database Schema

Three models are defined in `server/db/schema.prisma`:

- **Admin** — website administrators (login/content management)
- **CursilloWeekend** — upcoming retreat weekends
- **ContactSubmission** — contact form messages

---

## Production Checklist

- [ ] Set `NODE_ENV=production` in environment
- [ ] Use a strong, unique `JWT_SECRET`
- [ ] Run `npm run db:migrate` in production environment
- [ ] Place the server behind a reverse proxy (nginx/Caddy) with HTTPS
- [ ] Disable or protect the `/api/auth/register` endpoint after initial admin setup
- [ ] Set `CLIENT_ORIGIN` to your production domain
