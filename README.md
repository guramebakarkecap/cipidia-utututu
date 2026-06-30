# SEAPEDIA

A multi-role e-commerce marketplace built for the **Software Engineering Academy COMPFEST 18** technical challenge.

> **Submission level: Level 1** — Public Marketplace, Authentication, and Reviews.
> Levels 2–7 (seller stores, checkout, discounts, delivery, admin, security hardening) are not implemented in this submission.

## Tech Stack

- **Framework:** Next.js (App Router) — used for both the frontend pages and the backend API (Route Handlers)
- **Language:** TypeScript
- **Database:** SQLite
- **ORM:** Prisma (with the `@prisma/adapter-libsql` driver adapter)
- **Auth:** JWT-based sessions (`jose`), stored in an httpOnly cookie
- **Password hashing:** bcryptjs
- **Styling:** Tailwind CSS

## What's implemented (Level 1)

- Public landing page, product listing page, and read-only product detail page (dummy product data)
- User registration and login, with secure password hashing (bcrypt)
- JWT-based session authentication stored in an httpOnly cookie
- Multi-role account support: a single username can own multiple non-admin roles (Buyer, Seller, Driver). If a user owns more than one role, they must choose an **active role** after logging in before accessing any role-specific dashboard.
- Authorization is enforced server-side based on the **active role**, not just the list of roles a user owns (see `middleware.ts`)
- Profile page showing all roles owned and the currently active role
- Placeholder dashboards for all four roles (Admin, Seller, Buyer, Driver), each with placeholder sections for future wallet/income/earnings features
- Public application reviews: anyone (including guests) can submit a rating + comment about the SEAPEDIA app itself, without needing an account or a transaction. Reviews are displayed on the landing page.
- Reusable UI components: `Button`, `Input`, `Navbar`, `Footer`, `ProductCard`

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root with the following:

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="<a long random string>"
```

You can generate a random value for `JWT_SECRET` by running:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Set up the database

```bash
npx prisma migrate dev
```

This creates the SQLite database file and applies all migrations (User, UserRole, Review tables).

### 4. Run the development server

```bash
npm run dev
```

Visit `http://localhost:3000`.

## How to test the app

There is no seed data yet (this is a Level 1 submission, before Admin seed data is required). To try it out:

1. Go to `/register` and create an account. You can select one or more roles (Buyer / Seller / Driver) during registration.
2. Go to `/login` and log in.
   - If your account owns only **one** role, you'll be logged straight in with that role active.
   - If your account owns **multiple** roles, you'll be asked to pick which role to use for this session.
3. Visit `/profile` to see all roles you own and your current active role, with links to each dashboard you have access to.
4. Try visiting a dashboard URL directly for a role you don't currently have active (e.g. `/dashboard/seller` while your active role is Buyer) — you'll be redirected, since authorization is enforced server-side via Middleware based on the active role.
5. Browse `/products` and click into a product for its detail page — no login required.
6. Submit a review from the landing page (`/`) — no login required either.

## Project Structure Notes

- `app/api/*/route.ts` — backend API endpoints (Route Handlers)
- `app/lib/prisma.ts` — shared Prisma Client instance
- `app/lib/auth.ts` — JWT signing/verification helpers
- `middleware.ts` (project root) — protects `/dashboard/*` routes based on the active role in the session cookie
- `prisma/schema.prisma` — database schema
- `prisma/migrations/` — migration history

## Security Notes (partial — full hardening is Level 7, not in scope here)

- Passwords are hashed with bcrypt before storage; plaintext passwords are never stored.
- Session tokens are JWTs signed with a server-side secret, stored in an httpOnly cookie (not accessible to client-side JavaScript).
- All Prisma queries use the Prisma Client's query API (no raw SQL), which protects against SQL Injection by design.
- Review comments are rendered through React's default JSX text interpolation, which automatically escapes HTML/script content — tested manually with a `<script>` payload.
- Role-based authorization for dashboard routes is enforced in `middleware.ts` on the server, based on the signed session token's active role — not on any value sent by the client.

## Known Limitations

This submission stops at Level 1. There is no real product backend (products are static/dummy data), no checkout, no Seller/Driver/Admin functionality beyond placeholder dashboard pages, and no automated test suite.