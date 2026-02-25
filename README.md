# Nimu Apparels E-Commerce Platform

A production-ready, dark avant-garde minimal e-commerce storefront built with Next.js 14+ (App Router), Tailwind CSS, Prisma, Supabase PostgreSQL, and Paystack.

## Overview

This project is a high-performance, SEO-optimized streetwear e-commerce platform featuring an integrated Admin CMS for product management and a secure, session-based checkout flow.

### Key Features
- **Frontend**: Next.js 14+ App Router with React Server Components.
- **Styling**: Tailwind CSS tailored for a dark, typography-first, minimalist aesthetic.
- **Database**: Supabase PostgreSQL (via Vercel Integrations) managed with Prisma ORM.
- **State Management**: Zustand with persistent `localStorage` for a universal shopping cart.
- **Authentication**: NextAuth.js (Credentials Provider) for secure Admin Dashboard access.
- **Payments**: Paystack API integration for automated, secure checkout sessions.
- **Security**: Strict HTTP headers, rate limiting middleware, and edge proxy configurations to prevent abuse.

## Quick Start (Local Development)

### 1. Prerequisites
- Node.js 18.17+
- npm, yarn, pnpm or bun
- A local SQLite or remote PostgreSQL database
- Paystack Test/Live Keys

### 2. Environment Setup
Create a `.env.local` file in the root directory and populate it with your keys:
```env
# Authentication
NEXTAUTH_SECRET="your_secure_random_string"
NEXTAUTH_URL="http://localhost:3000"

# Payments (Paystack)
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY="pk_test_..."
PAYSTACK_SECRET_KEY="sk_test_..."

# Database (Prisma Postgres via Supabase/Vercel)
POSTGRES_PRISMA_URL="postgres://..."
POSTGRES_URL_NON_POOLING="postgres://..."
```

### 3. Installation & Database Seeding
```bash
# Install dependencies
npm install

# Generate Prisma Client & Push Schema
npx prisma generate
npx prisma db push

# (Optional) Run your admin seed script to create the initial admin user
# npx ts-node prisma/seed-admin.ts
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the storefront, or navigate to `/admin/login` to access the CMS dashboard.

---

## Production Deployment (Vercel)

This project is optimized for a zero-config deployment on Vercel.

1. **Connect Repository**: Link your GitHub repository to a new Vercel project.
2. **Provision Database**: Go to the Vercel project's **Storage** tab and create a **Postgres** (Supabase) database. Vercel will auto-inject the `POSTGRES_PRISMA_URL` into your environment variables.
3. **Set Secrets**: Manually add your `PAYSTACK_SECRET_KEY`, `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`, and `NEXTAUTH_SECRET` to the Vercel Environment Variables.
4. **Deploy**: Vercel will automatically run `npm run build` (which includes `prisma generate`) and deploy the application to their global edge network.

## License
Private & Proprietary - Nimu Apparels.
