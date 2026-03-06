# Veridat — CMMC Compliance Platform

**by Compliance Core** | [compliancecore.io](https://compliancecore.io)

Veridat is a full-stack SaaS platform that guides defense contractors through CMMC Level 2 compliance — from a plain-English assessment of all 110 NIST 800-171 controls to auto-generating audit-ready SSP and POA&M documents.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + custom design system |
| UI Components | shadcn/ui (Radix UI primitives) |
| Database & Auth | Supabase |
| Payments | Stripe |
| Email | Resend |
| Deployment | Vercel |

---

## Quick Start

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd veridat
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy `.env.local` and fill in your real keys:

```bash
cp .env.local .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` — from Supabase → Project Settings → API
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from Supabase → Project Settings → API
- `SUPABASE_SERVICE_ROLE_KEY` — from Supabase → Project Settings → API
- `STRIPE_SECRET_KEY` — from Stripe Dashboard → Developers → API Keys
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Stripe publishable key
- `STRIPE_WEBHOOK_SECRET` — from Stripe webhook setup
- `RESEND_API_KEY` — from Resend → API Keys

### 4. Set up the database

In Supabase → SQL Editor, run:

```sql
-- Run this file:
supabase/migrations/002_veridat_tables.sql
```

This creates:
- `profiles` — user profile data with company name and role
- `assessments` — CMMC assessment answers and scores (JSONB)
- `documents` — generated SSP and POA&M metadata
- `subscriptions` — Stripe subscription tracking
- `email_logs` — transactional email audit log

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
/app
  /                    → Landing page (marketing)
  /(auth)
    /login             → Sign in page
    /signup            → Create account (name, company, email)
  /auth
    /callback          → Supabase OAuth callback
    /reset-password    → Password reset
  /(dashboard)         → Protected dashboard layout
    /page.tsx          → Main dashboard with compliance score
  /assessment          → CMMC questionnaire (14 steps)
  /documents           → SSP/POA&M generation and download
  /settings            → Account and billing management
  /dashboard/gaps      → Gap tracker (POA&M items)
  /admin               → Internal admin panel (admin role only)
  /api
    /billing/checkout  → Stripe checkout session creation
    /billing/cancel    → Cancel subscription
    /webhooks/stripe   → Stripe webhook handler

/components
  /navbar.tsx          → Top navigation with user menu
  /sidebar.tsx         → Left sidebar with CMMC nav links
  /ui/                 → shadcn/ui components

/lib
  /supabase/           → Supabase client (browser, server, middleware)
  /stripe/             → Stripe config and plan definitions
  /email/              → Resend email templates and send helper
  /cmmc/               → CMMC control families data (all 14 families)
  /types/              → TypeScript type definitions

/supabase
  /migrations/         → SQL migration files
```

---

## Features Built

### Phase 1 — Foundation
- Dark navy design system (#0a0f1e, #0d1526, #0066ff)
- Full responsive landing page with pricing
- Supabase authentication (signup with company name, login, password reset)
- Route protection via middleware

### Phase 2 — Authentication
- Signup with full name + company name + email
- Login with show/hide password
- Password reset via email
- Auto-create user profile on signup (Supabase trigger)

### Phase 3 — Dashboard
- Welcome card with user's name and company
- Circular progress score ring (0/110 controls)
- Quick action cards (Assessment, Documents, Gaps)
- 4-stat row (controls completed, docs generated, open gaps, compliance level)
- Recent activity feed with empty states

### Phase 4 — CMMC Assessment Engine
- 14-step wizard with all 110 NIST 800-171 controls mapped to plain English
- Answer options: Yes / Partial / No / N/A
- Optional notes field per question
- Auto-save to Supabase on every answer
- Step progress tabs + overall progress bar
- Review screen with score preview before submission
- Scoring: Yes = 1pt, Partial = 0.5pt, No = 0pt

### Phase 5 — Document Generator
- SSP and POA&M generation UI
- Score summary cards
- Document history with download tracking
- Generates document record in Supabase

### Phase 6 — Stripe Billing
- 3 subscription tiers: Starter ($199), Growth ($399), Agency ($799)
- Stripe Checkout session creation
- Cancel at period end
- Webhook handler for: checkout.session.completed, subscription.updated, subscription.deleted, invoice.payment_failed

### Phase 7 — Email System
- 5 email templates (welcome, assessment complete, document ready, payment failed, monthly reminder)
- Professional HTML emails with Veridat dark branding
- Resend integration via `lib/email/send.ts`

### Phase 8 — Admin Panel
- Protected by `role = 'admin'` check in profiles table
- Key metrics: users, subscriptions, assessments, documents
- MRR estimate
- Recent users table
- Recent assessments table

---

## Stripe Setup

### Create products in Stripe Dashboard

1. Go to Stripe → Products → Add Product
2. Create three products:
   - **Veridat Starter** — $199/month recurring
   - **Veridat Growth** — $399/month recurring  
   - **Veridat Agency** — $799/month recurring
3. Copy the Price IDs into `.env.local`

### Webhook setup (local development)

```bash
# Install Stripe CLI
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

This gives you a webhook secret. Add it as `STRIPE_WEBHOOK_SECRET`.

### Webhook setup (production)

In Stripe Dashboard → Webhooks → Add endpoint:
- URL: `https://your-domain.com/api/webhooks/stripe`
- Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`

---

## Make Yourself Admin

In Supabase SQL Editor:

```sql
UPDATE profiles SET role = 'admin' WHERE user_id = 'your-user-uuid';
-- Or if logged in via Supabase:
UPDATE profiles SET role = 'admin' WHERE user_id = auth.uid();
```

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
# (repeat for all .env.local variables)
```

---

## Build Timeline

| Week | Phase | Status |
|---|---|---|
| Week 1 | Landing page + project setup | ✅ Complete |
| Week 2 | Authentication | ✅ Complete |
| Week 3 | Dashboard | ✅ Complete |
| Week 4-5 | Assessment engine | ✅ Complete |
| Week 6 | SSP Generator | ✅ Complete |
| Week 7 | Stripe billing | ✅ Complete |
| Week 8 | Emails + Admin | ✅ Complete |

---

*Veridat by Compliance Core — NIST SP 800-171 Rev 2 · CMMC Level 2*
