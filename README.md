# Veridat — CMMC Compliance Platform

Veridat by Compliance Core is an automated CMMC Level 2 compliance platform for defense contractors. It walks users through all 110 NIST 800-171 controls with plain English questions and generates audit-ready System Security Plan (SSP) documents.

## Tech Stack

- **Next.js 14** — App Router, React Server Components
- **TypeScript** — Full type safety
- **Tailwind CSS** — Dark navy design system
- **Supabase** — Database, authentication, row-level security
- **Stripe** — Subscription billing (Starter/Growth/Agency tiers)
- **Resend** — Transactional email notifications
- **shadcn/ui** — UI component library (Radix primitives)

## Features

- **Landing Page** — Marketing page with pricing tiers
- **Authentication** — Email/password signup, login, password reset
- **Dashboard** — Compliance score, quick actions, activity feed
- **CMMC Assessment** — 14-step questionnaire covering all control families
- **Document Generator** — Auto-generated SSP and POA&M documents
- **Stripe Billing** — Three subscription tiers with Stripe Checkout
- **Email System** — Welcome, assessment complete, payment failed emails
- **Admin Panel** — User management, revenue metrics, assessment overview

## Getting Started

### 1. Clone and Install

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

You'll need:
- **Supabase**: Project URL + anon key + service role key (from supabase.com)
- **Stripe**: Secret key + publishable key + webhook secret (from stripe.com)
- **Resend**: API key (from resend.com)

### 3. Set Up Supabase Database

Run the SQL in `supabase/schema.sql` in your Supabase SQL Editor. This creates:
- `profiles` — User profiles with company info
- `assessments` — CMMC assessment responses and scores
- `documents` — Generated document metadata
- `subscriptions` — Stripe subscription data
- `email_logs` — Email delivery tracking

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Set Up Stripe Webhooks (Local Dev)

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### 6. Make Yourself Admin

After signing up, run this in Supabase SQL Editor:

```sql
UPDATE profiles SET role = 'admin' WHERE user_id = 'YOUR_USER_ID';
```

Then access the admin panel at `/admin`.

## Project Structure

```
app/
  page.tsx                    — Landing page
  dashboard/                  — Protected dashboard
  auth/login|signup|reset     — Authentication pages
  assessment/                 — CMMC questionnaire
  documents/                  — SSP/POA&M generation
  settings/                   — Account & billing
  admin/                      — Admin panel (owner only)
  api/
    webhooks/stripe/          — Stripe webhook handler
    billing/                  — Checkout, portal, cancel
    assessment/               — Assessment CRUD
    documents/                — Document CRUD
    auth/                     — Welcome email

components/
  ui/                         — shadcn/ui components
  layout/                     — Navbar, footer, loading
  dashboard/                  — Dashboard-specific components
  assessment/                 — Assessment components
  documents/                  — Document components

lib/
  supabase/                   — Client, server, middleware, auth provider
  stripe/                     — Stripe config and helpers
  email/                      — Resend email templates
  assessment/                 — Control families data
  types/                      — TypeScript type definitions
  utils.ts                    — Shared utilities
```

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import repo in Vercel
3. Add all environment variables
4. Deploy

### Stripe Webhook (Production)

Add your production webhook URL in Stripe Dashboard:
`https://your-domain.com/api/webhooks/stripe`

Events to listen for:
- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_failed`
