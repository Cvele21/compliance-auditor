# Veridat — CMMC Compliance Platform

Veridat by Compliance Core is a SaaS platform that helps defense contractors achieve CMMC Level 2 compliance through guided assessments and automated document generation.

## Features

- **Plain-English CMMC Assessment** — Answer simple yes/no questions mapped to all 110 NIST 800-171 controls across 14 control families
- **Auto-Generated SSP** — Professionally formatted System Security Plan PDF documents, audit-ready
- **POA&M Generation** — Automatic Plan of Action & Milestones from identified gaps
- **Compliance Dashboard** — Track compliance score, gaps, and remediation progress
- **Stripe Billing** — Three subscription tiers (Starter, Growth, Agency)
- **Email Notifications** — Transactional emails via Resend for key lifecycle events
- **Admin Panel** — Internal dashboard with user metrics, revenue, and assessment analytics

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database & Auth:** Supabase
- **Payments:** Stripe
- **Email:** Resend
- **PDF Generation:** @react-pdf/renderer
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase project (free tier)
- Stripe account (test mode)
- Resend account (free tier)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

Required environment variables:

| Variable | Source |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard > Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard > Settings > API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard > Settings > API |
| `STRIPE_SECRET_KEY` | Stripe Dashboard > Developers > API keys |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard > Developers > API keys |
| `STRIPE_WEBHOOK_SECRET` | Stripe CLI or Dashboard > Webhooks |
| `RESEND_API_KEY` | Resend Dashboard > API Keys |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` for development |

### 3. Set Up Database

Run the SQL in `supabase/schema.sql` in your Supabase SQL Editor. This creates:

- `profiles` — User profiles with company info and role
- `assessments` — CMMC questionnaire responses (JSONB)
- `documents` — Generated SSP/POA&M metadata
- `subscriptions` — Stripe billing state
- `email_logs` — Email send history
- Row Level Security policies for all tables
- Auto-profile creation trigger on signup

### 4. Set Up Stripe (Test Mode)

Create three products in Stripe Dashboard:

| Product | Price |
|---|---|
| Starter | $199/month |
| Growth | $399/month |
| Agency | $799/month |

For local webhook testing:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Make Yourself Admin

After signing up, run in Supabase SQL Editor:

```sql
UPDATE public.profiles SET role = 'admin' WHERE user_id = 'YOUR_USER_ID';
```

## Project Structure

```
/app
  /admin                  — Admin dashboard (admin-only)
  /assessment             — CMMC questionnaire engine
  /auth
    /login                — Sign in page
    /signup               — Create account page
    /reset-password       — Password reset
    /callback             — OAuth callback handler
  /dashboard              — Main dashboard + gap tracker
  /documents              — SSP/POA&M generator + downloads
  /settings
    /billing              — Stripe subscription management
  /api
    /auth/welcome         — Welcome email endpoint
    /assessment/complete  — Assessment completion handler
    /checkout             — Stripe checkout session creation
    /documents/generate   — Document generation endpoint
    /webhooks/stripe      — Stripe webhook handler
/components
  /assessment             — Questionnaire UI components
  /dashboard              — Dashboard widgets
  /documents              — PDF document components
  /layout                 — Navbar, footer, logo
  /providers              — Auth context provider
  /ui                     — shadcn/ui components
/lib
  /assessment             — Control families data + scoring
  /email                  — Resend email templates + helpers
  /stripe                 — Stripe config + helpers
  /supabase               — Client, server, middleware configs
  /types                  — TypeScript type definitions
  /utils.ts               — Shared utility functions
/supabase
  /schema.sql             — Complete database schema
```

## Design System

- **Background:** #0a0f1e (dark navy)
- **Cards:** #0d1526
- **Primary accent:** #0066ff (electric blue)
- **Text:** white primary, #94a3b8 secondary
- **Border radius:** 8px
- **Font:** Inter (Google Fonts)
