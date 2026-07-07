# PCPartsHub

A production-ready inventory management system for PC hardware retailers and system builders — track stock, pricing, and categories for CPUs, GPUs, RAM, storage, motherboards, PSUs, cases, and cooling gear.

---

## Overview

PCPartsHub is a full-stack CRUD dashboard for managing computer parts inventory: add, edit, delete, search, and filter products by category, with live stats for total value and low-stock alerts. It's authenticated end-to-end, backed by a real relational database, and styled for production use rather than as a demo.

## Features

- 🔐 **Authenticated by default** — every page and API route is protected via Clerk; signed-out users are redirected to sign in.
- 📦 **Full product CRUD** — create, read, update, and delete parts with category, brand, price, quantity, and description.
- 🔍 **Search & filter** — instant name search plus one-click category filtering.
- 📊 **Live dashboard stats** — total products, total inventory value, low-stock count, and active categories, computed from live data.
- ⚠️ **Low-stock indicators** — items at ≤5 units are flagged in the table and reflected in the stats bar.
- 🎨 **Purpose-built UI** — a dark, blueprint-inspired design system (not a default template) with a monospace type scale for all numeric data.
- 🗄️ **Serverless Postgres** — Neon as the database, accessed through Prisma ORM 7 with the `pg` driver adapter (no cold-start connection issues).

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 |
| Database | [Neon](https://neon.tech) — serverless Postgres |
| ORM | [Prisma 7](https://www.prisma.io) with `prisma.config.ts` + `@prisma/adapter-pg` |
| Auth | [Clerk](https://clerk.com) |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |

## Project Structure

```
app/
  api/products/          # REST API — GET/POST /api/products, GET/PUT/DELETE /api/products/[id]
  sign-in/, sign-up/      # Clerk auth pages
  page.tsx                # Dashboard: search, filters, table, modals
  layout.tsx               # Root layout, fonts, ClerkProvider
components/                # Navbar, StatsBar, ProductTable, ProductForm, DeleteModal, Panel
lib/
  prisma.ts                # PrismaClient singleton (pg driver adapter)
prisma/
  schema.prisma            # Product model + Category enum
  seed.ts                  # Sample data
middleware.ts               # Clerk route protection
prisma.config.ts            # Prisma 7 CLI configuration
```

## Getting Started

### 1. Prerequisites

- Node.js 20+
- A free [Neon](https://neon.tech) account
- A free [Clerk](https://clerk.com) account

### 2. Clone & install

```bash
git clone https://github.com/boythedream/Pc-Inventory.git
cd Pc-Inventory
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env` with:

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | Neon dashboard → Connect → **Pooled connection** |
| `DIRECT_URL` | Neon dashboard → Connect → **Direct connection** |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk dashboard → API Keys |
| `CLERK_SECRET_KEY` | Clerk dashboard → API Keys |

### 4. Set up the database

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed          # optional — adds 22 sample products
```

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local dev server |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run db:migrate` | Create/apply a development migration |
| `npm run db:deploy` | Apply migrations in production |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:seed` | Seed sample products |

## Deployment

This app deploys cleanly to [Vercel](https://vercel.com):

1. Push this repo to GitHub.
2. Import it into Vercel.
3. Add the same environment variables from `.env` to the Vercel project settings.
4. Deploy — `npm run build` will run `prisma generate` automatically.

Make sure to run `npx prisma migrate deploy` against your production database before or during your first deploy so the `Product` table exists.

## License

MIT