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
*Models needed: `User` (Admin auth), `Product` (Inventory & Sizes), `Order` & `OrderItem` (Checkout), `Coupon` (Sales), `Newsletter` (Leads), and `AnalyticsEvent` (Footfall).*

### 2. Universal Shopping Cart (Zustand)
- Utilize `zustand` combined with the `persist` middleware to save the cart array in HTML5 `localStorage`.
- Construct a global `<CartDrawer />` component and inject it into `src/app/layout.tsx` so it overlays smoothly across all routes.

### 3. Secure Order & Payment Flow (Paystack)
1. **Cart Construction:** The user builds their local cart via Zustand.
2. **Database Capture:** On the checkout page, the UI posts the cart to an `/api/orders` route to create a database entry with a `PENDING` status.
3. **Payment Initialization:** The UI then posts to `/api/payment` with the total amount, customer email, and the generated Database Order ID.
4. **Paystack Auth:** The Next.js server handles the secure request to `api.paystack.co/transaction/initialize`, passing the `PAYSTACK_SECRET_KEY` and embedding the Order ID into the metadata.
5. **Redirection:** The server passes the resulting `authorization_url` back to the frontend, redirecting the customer to Paystack.
6. **Fulfillment (Webhook):** Setup a `/api/webhooks/paystack` endpoint to listen for `charge.success` events to flip the order status from `PENDING` to `PAID`. **Crucial:** Automate secondary side-effects here, such as decrementing `Product.stock`.
7. **Promotion logic:** Store coupons in a `Coupon` model. Validate via a dedicated `/api/coupons/validate` route during the checkout phase before initializing payment.

### 4. Advanced Operational Patterns
- **Inventory Alerts:** Implement `stock` and `lowStockThreshold` in the `Product` model. Display high-visibility (e.g., flashing) alerts in the Admin Dashboard when thresholds are breached.
- **Visitor Footfall:** Execute a small `fetch` request in a client component in your root layout to capture `path` and `type` for every visitor, persisting it to `AnalyticsEvent`.
- **Network Growth:** Integrate a global `<NewsletterSignup />` in the footer. Use a simple POST route to collect emails into the `Newsletter` model for marketing lead extraction.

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

### 6. Vercel Deployment via CLI (MCP Workaround)
**Problem:** The Vercel MCP server exposes 100+ tools which, combined with GitHub MCP (~26 tools), exceeds Cursor's hard **100-tool global limit**. The `disabledTools` config approach is unreliable because tool names must match exactly and the count is difficult to control.

**Solution:** Disable the Vercel MCP server entirely and use the **Vercel CLI** for deployments and log access. This is set up via workflow files in `.agents/workflows/`.

**Setup (one-time per machine):**
```bash
npm install -g vercel
```

**Setup (one-time per project):**
```bash
vercel link   # Links the local project to the Vercel project
```

**Deploy to production:**
```bash
vercel --prod --yes --token="<VERCEL_TOKEN>"
```

**Deploy a preview:**
```bash
vercel --yes --token="<VERCEL_TOKEN>"
```

**List recent deployments:**
```bash
vercel list --token="<VERCEL_TOKEN>"
```

**View deployment logs:**
```bash
vercel logs <DEPLOYMENT_URL> --token="<VERCEL_TOKEN>"
```

### 7. Next.js 15+ Routing Robustness
- **Async Params:** In Next.js 15, `params` and `searchParams` are Promises. Always `await params` in Server Components/API routes and use the `use(params)` hook in Client Components.
- **Eliminating 404s:** For dynamic roots like `/admin/products/[id]`, create a `page.tsx` that uses `redirect()` to a default action (e.g., `/admin/products/[id]/edit`) to prevent accidental 404s if the base dynamic path is accessed.
- **Interactive Admin Catalog:** Wrap catalog items in a standard `<Link />`. This is more intuitive than discrete "Edit" buttons and prevents fragmented navigation.
- **Multipart Edit parity:** Ensure the Edit logic supports `multipart/form-data` (FormData) just like the Create logic. This allows for seamless image updates and complex field management (like size toggling) without JSON parsing errors.
