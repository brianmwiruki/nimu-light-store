---
name: Next.js E-Commerce with Paystack
description: A complete blueprint for building a Next.js App Router e-commerce store with Prisma, NextAuth, Zustand, and Paystack integration.
---

# End-to-End Next.js E-Commerce Blueprint

This skill encapsulates the architectural patterns and optimal flow used to construct a fully functional e-commerce storefront from scratch. Use this to quickly bootstrap similar projects.

## Core Tech Stack
- **Framework:** Next.js (App Router, Server & Client Components)
- **Styling:** Tailwind CSS 
- **Database:** Prisma ORM (SQLite for local dev, Postgres for Production)
- **Auth:** NextAuth.js (Credentials Provider for Admin portal)
- **Global State:** Zustand (Persistent Shopping Cart)
- **Payments:** Paystack API

## Architecture Overview

### 1. Database Schema
At minimum, your Prisma schema requires three main pillars:
- `User` (for Admin authentication)
- `Product` (for the storefront catalog)
- `Order` & `OrderItem` (to capture customer checkouts)

### 2. Universal Shopping Cart (Zustand)
- Utilize `zustand` combined with `persist` middleware to save the cart array in HTML5 `localStorage`.
- Construct a global `<CartDrawer />` component.
- Inject the `CartDrawer` into `src/app/layout.tsx` so it overlays smoothly across all page navigations.

### 3. Secure Order & Payment Flow
This is the safest method to handle Paystack checkouts while preserving database integrity:
1. **Cart Construction:** The user builds their local cart via Zustand.
2. **Database Capture:** On the checkout page, the UI posts to `/api/orders` to create an order in the database with a `PENDING` status.
3. **Payment Initialization:** The UI then posts to `/api/payment` with the total amount, customer email, and the generated Database Order ID.
4. **Paystack Auth:** The server hits `https://api.paystack.co/transaction/initialize` via a secure backend request. It passes the `PAYSTACK_SECRET_KEY` as a Bearer token and embeds the Order ID into the `metadata` object.
5. **Redirection:** The server passes the resulting `authorization_url` back to the frontend, which redirects the customer to Paystack.
6. **Fulfillment (Webhook):** In the future, a webhook endpoint (`/api/webhooks/paystack`) listens for the `charge.success` event and flips the database order status from `PENDING` to `PAID`.

## Production Deployment Rules (Vercel)
If deploying to a Serverless environment like Vercel, you must adhere to these rules:
1. **Database Migration:** Local SQLite storage will be permanently wiped on every serverless cold boot. **You must migrate to a cloud-based PostgreSQL database (e.g., Supabase, Vercel Postgres, Neon) before deploying.**
2. **Environment Variables:** Provide `NEXTAUTH_SECRET`, `NEXTAUTH_URL` (the production URL), and the live `PAYSTACK` keys in the Vercel dashboard.
3. **Static Image Assets:** If your CMS allows image uploads, local filesystem writes (`fs.writeFile`) will fail in production. You must attach a Blob storage provider (like Vercel Blob or AWS S3) for admin product image uploads.
