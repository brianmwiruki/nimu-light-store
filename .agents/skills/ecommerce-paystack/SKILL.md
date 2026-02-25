---
name: Next.js E-Commerce Blueprint (Vercel + Supabase)
description: A complete architectural blueprint for bootstrapping a production-ready Next.js App Router e-commerce store with Prisma, NextAuth, Zustand, and Paystack.
---

# End-to-End Next.js E-Commerce & Deployment Blueprint

This skill encapsulates the architectural patterns, optimal flows, and production deployment gotchas used to construct a fully functional e-commerce storefront from scratch. Use this blueprint to reliably bootstrap and deploy similar projects.

## Core Tech Stack
- **Framework:** Next.js (App Router, Server & Client Components)
- **Styling:** Tailwind CSS 
- **Database:** Prisma ORM with Supabase PostgreSQL (via Vercel Integrations)
- **Auth:** NextAuth.js (Credentials Provider) for the `/admin` portal
- **Global State:** Zustand (Persistent Shopping Cart via `localStorage`)
- **Payments:** Paystack API

---

## Architecture Overview

### 1. Database Schema
Your Prisma schema requires three main pillars. Crucially, when deploying on Vercel/Supabase, bind your connections to standard Vercel environment keys:
```prisma
datasource db {
  provider  = "postgresql"
  url       = env("POSTGRES_PRISMA_URL")
  directUrl = env("POSTGRES_URL_NON_POOLING")
}
```
*Models needed: `User` (Admin auth), `Product` (Storefront catalog), `Order` & `OrderItem` (Checkout tracking).*

### 2. Universal Shopping Cart (Zustand)
- Utilize `zustand` combined with the `persist` middleware to save the cart array in HTML5 `localStorage`.
- Construct a global `<CartDrawer />` component and inject it into `src/app/layout.tsx` so it overlays smoothly across all routes.

### 3. Secure Order & Payment Flow (Paystack)
1. **Cart Construction:** The user builds their local cart via Zustand.
2. **Database Capture:** On the checkout page, the UI posts the cart to an `/api/orders` route to create a database entry with a `PENDING` status.
3. **Payment Initialization:** The UI then posts to `/api/payment` with the total amount, customer email, and the generated Database Order ID.
4. **Paystack Auth:** The Next.js server handles the secure request to `api.paystack.co/transaction/initialize`, passing the `PAYSTACK_SECRET_KEY` and embedding the Order ID into the metadata.
5. **Redirection:** The server passes the resulting `authorization_url` back to the frontend, redirecting the customer to Paystack.
6. **Fulfillment (Webhook):** Setup a `/api/webhooks/paystack` endpoint to listen for `charge.success` events to flip the order status from `PENDING` to `PAID`.

---

## Production Deployment Rules & Gotchas (Vercel)

Deploying a dynamic Next.js + Prisma app to a serverless environment like Vercel requires strict adherence to the following rules:

### 1. Prisma Client Caching
Vercel aggressively caches `node_modules`. If you do not explicitly generate the Prisma client during the build, dynamic Server Components will crash with `PrismaClientInitializationError`.
**Fix:** Update your `package.json` build script:
```json
"scripts": {
  "build": "npx prisma generate && next build"
}
```

### 2. NextAuth Static vs. Dynamic
If `next build` attempts to statically evaluate the `NextAuth` Catch-all API route (`/api/auth/[...nextauth]`), it will crash because the database is required at runtime.
**Fix:** Explicitly mark the auth route as dynamic:
```typescript
// src/app/api/auth/[...nextauth]/route.ts
export const dynamic = "force-dynamic";
import NextAuth from "next-auth";
```

### 3. App Router API Configs
Next.js 15+ App Router strictly forbids legacy API route configurations (e.g., `export const config = { api: { bodyParser: false } }`). Standard API Routes (`route.ts`) parse web standard `Request` objects directly (`await request.formData()`). Remove all legacy `config` blocks to prevent build failures.

### 4. Edge Middleware Rate Limiting
When implementing rate-limiting in a Next.js `middleware.ts` or edge proxy, `request.ip` is often undefined or restricted in production.
**Fix:** Always rely on standard proxy headers:
```typescript
const ip = request.headers.get('x-forwarded-for') || 'unknown';
```

### 5. Seamless Database Provisioning
To avoid dealing with connection string formatting issues, password URL encoding, and pooler routing:
1. Push the code to GitHub and link it to a Vercel Project.
2. Go to the Vercel Project **Storage** tab.
3. Create a **Postgres** integration.
4. Vercel will automatically inject the perfect `POSTGRES_PRISMA_URL` strings into the environment layer. No manual `.env` assembly needed.
