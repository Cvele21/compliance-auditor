# Veridat — CMMC Compliance Platform

**By Compliance Core**

Veridat automates CMMC Level 2 compliance for defense contractors. Answer plain-English questions about your security practices, and get an audit-ready System Security Plan (SSP) generated automatically.

## Tech Stack

- **Next.js 14** — App Router, React Server Components
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling with dark navy theme
- **Supabase** — Database, authentication, row-level security
- **Stripe** — Subscription billing (Starter $199/mo, Growth $399/mo, Agency $799/mo)
- **Resend** — Transactional emails
- **shadcn/ui** — UI component library
- **@react-pdf/renderer** — PDF generation for SSP documents

## Features

- **CMMC Assessment** — 14-step questionnaire covering all 110 NIST 800-171 controls
- **SSP Generator** — Auto-generated System Security Plan as downloadable PDF
- **POA&M Tracking** — Plan of Action & Milestones for compliance gaps
- **Subscription Billing** — Three-tier pricing with Stripe integration
- **Admin Panel** — User management, revenue tracking, assessment analytics
- **Email System** — Welcome, assessment complete, document ready, payment failed notifications

## Getting Started

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd veridat
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key (server-side only)
- `STRIPE_SECRET_KEY` — Stripe secret key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Stripe publishable key
- `STRIPE_WEBHOOK_SECRET` — Stripe webhook signing secret
- `RESEND_API_KEY` — Resend API key
- `NEXT_PUBLIC_APP_URL` — Your app URL (http://localhost:3000 for local dev)

### 3. Set up Supabase database

Go to your Supabase project → SQL Editor → paste and run `supabase/schema.sql`.

This creates:
- `profiles` — User profiles with company info
- `assessments` — CMMC assessment responses and scores
- `documents` — Generated SSP and POA&M records
- `subscriptions` — Stripe subscription data
- `email_logs` — Email delivery tracking
- Row-level security policies
- Automatic profile creation on signup

### 4. Set up Stripe (test mode)

Listen for webhooks locally:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Create products in Stripe Dashboard matching the three tiers (Starter, Growth, Agency).

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Make yourself admin

After your first signup, run this in Supabase SQL Editor:

```sql
UPDATE profiles SET role = 'admin' WHERE user_id = 'YOUR_USER_ID';
```

Then navigate to `/admin` to access the admin panel.

## Project Structure

```
/app
  /auth/login, /signup, /reset-password  — Authentication pages
  /dashboard                              — Main dashboard with compliance overview
  /assessment                             — CMMC Level 2 questionnaire
  /documents                              — SSP and POA&M generation/download
  /settings                               — Account and billing management
  /admin                                  — Admin panel (admin role only)
  /api/webhooks/stripe                    — Stripe webhook handler
  /api/assessment                         — Assessment CRUD API
  /api/documents                          — Document CRUD API
  /api/billing/checkout                   — Stripe checkout session API
/components
  /ui                                     — shadcn/ui base components
  /layout                                 — Navbar, auth provider, loading spinner
  /dashboard                              — Dashboard widgets
  /assessment                             — Questionnaire step, question card, review
  /documents                              — SSP generator, PDF document
  /admin                                  — Admin panel components
/lib
  /supabase                               — Client, server, and middleware configs
  /stripe                                 — Stripe config and helper functions
  /email                                  — Resend email templates and sender
  /assessment                             — Control families data and scoring logic
  /types                                  — TypeScript type definitions
```

## Deployment

Deploy to Vercel:

```bash
vercel
```

Add all environment variables in the Vercel dashboard under Settings → Environment Variables.

## License

Proprietary. All rights reserved by Compliance Core.
