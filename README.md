# Compound Awesome Co. — E-Commerce & 3D Printing Operations Platform

**Tagline:** Awesomeness Formulated.  
**Stack:** Next.js 15 (App Router) + TypeScript + Tailwind CSS + Supabase (PostgreSQL, Auth, Storage, RLS) + WhatsApp orders + Vercel.

## What Is Included

- `supabase/migrations/0001_initial_schema.sql`: Complete relational schema, `is_admin()` security-definer helper, one-time `bootstrap_initial_owner()` RPC, and strict RLS policies isolating `product_cost_recipes`, `order_notes`, `suppliers`, `materials`, `expenses`, and `audit_logs` to admins only.
- `src/lib/auth/admin-guard.ts` & `src/app/admin/layout.tsx`: Server-verified `/admin` route guard validating session, `user_roles`, and MFA (`aal2`).
- `src/lib/whatsapp.ts`: Builds prefilled WhatsApp order messages with product links, SKU, selected option, quantity, and prices.
- `public/images/`: 25 web-optimized real product & customer review photos extracted from the founder's archive.
- `tests/core.test.mjs`: Automated unit tests for server-side pricing and shipping calculations.

## Quick Start

1. Copy `.env.example` to `.env.local` and set your Supabase values plus `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only; defaults to the workshop number shown on the site).
2. Run `npm install`.
3. Push schema to Supabase: `supabase db push` (or run `supabase/migrations/0001_initial_schema.sql` in Supabase SQL Editor).
4. Create your founder account via Sign Up, verify email, and run `select public.bootstrap_initial_owner('your-email@domain.com');` once in Supabase SQL Editor.
5. Run tests: `npm test`.
6. Start dev server: `npm run dev`.

Product pages and the cart open WhatsApp with a prepared order message. Customers confirm availability, shipping, and payment directly with the workshop; the website does not collect online payments.
