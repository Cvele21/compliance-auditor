# Veridat — CMMC Compliance Platform

**by Compliance Core**

Purpose-built CMMC Level 2 compliance for defense contractors. Complete your assessment, auto-generate your System Security Plan, and track all 110 NIST 800-171 controls.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Database & Auth | Supabase |
| Payments | Stripe |
| Email | Resend |
| Hosting | Vercel |

---

## Quick Start

### 1. Clone and install

```bash
git clone <repo-url>
cd veridat
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

Required variables:
```
NEXT_PUBLIC_SUPABASE_URL=         # From Supabase project settings
NEXT_PUBLIC_SUPABASE_ANON_KEY=    # From Supabase project settings  
SUPABASE_SERVICE_ROLE_KEY=        # From Supabase project settings (secret)
STRIPE_SECRET_KEY=                # From Stripe dashboard
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY= # From Stripe dashboard
STRIPE_WEBHOOK_SECRET=            # From Stripe webhook settings
RESEND_API_KEY=                   # From Resend dashboard
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set up Supabase database

Run the SQL in `supabase/veridat_schema.sql` in your Supabase SQL Editor.

This creates:
- `profiles` — user profile with company name and role
- `assessments` — CMMC assessment answers and scores
- `documents_generated` — SSP and POA&M document records
- `subscriptions` — Stripe subscription data
- `email_logs` — transactional email tracking

### 4. Set up Stripe products

Create three products in your Stripe dashboard:

| Plan | Price | ENV Variable |
|---|---|---|
| Starter | $199/month | `STRIPE_STARTER_PRICE_ID` |
| Growth | $399/month | `STRIPE_GROWTH_PRICE_ID` |
| Agency | $799/month | `STRIPE_AGENCY_PRICE_ID` |

Add these price IDs to your `.env.local`.

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Set up Stripe webhooks (local testing)

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Log in
stripe login

# Forward webhooks to local dev server
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

The CLI will output your webhook signing secret — add it to `STRIPE_WEBHOOK_SECRET`.

---

## Project Structure

```
/app
  /                    → Landing page (public)
  /(auth)
    /login             → Sign in page
    /signup            → Create account (with company name)
    /reset-password    → Password reset
  /(dashboard)
    /dashboard         → Main dashboard with compliance score
    /assessment        → CMMC Level 2 questionnaire (14 families)
    /documents         → SSP generator and document list
    /settings          → Account settings
    /settings/billing  → Stripe subscription management
    /admin             → Internal admin panel (admin role only)
  /api
    /assessment        → Save/retrieve assessments
    /documents         → Generate/track documents
    /billing/checkout  → Stripe checkout session
    /billing/portal    → Stripe customer portal
    /profile           → Update user profile
    /webhooks/stripe   → Stripe webhook handler
/components
  /ui                  → shadcn/ui components
  /layout              → Shared nav and layout components
/lib
  /supabase            → Client, server, and middleware config
  /stripe              → Stripe config and session helpers
  /email               → Resend email templates and sender
  /pdf                 → SSP document generator
  /cmmc                → CMMC questionnaire data (14 families, 110 controls)
/supabase
  /veridat_schema.sql  → Complete database schema with RLS policies
/types
  /veridat.ts          → TypeScript types for all entities
```

---

## Make Yourself Admin

After signing up, run this SQL in Supabase:

```sql
UPDATE profiles SET role = 'admin' 
WHERE user_id = (SELECT id FROM auth.users WHERE email = 'your@email.com');
```

Then visit `/admin` for the internal dashboard.

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
# Set NEXT_PUBLIC_APP_URL to your production URL
```

---

## Subscription Plans

| Plan | Price | Features |
|---|---|---|
| **Starter** | $199/month | 1 assessment, 1 SSP/month |
| **Growth** | $399/month | Unlimited assessments + downloads, gap tracker |
| **Agency** | $799/month | 10 client orgs, white-label PDFs |

---

*Veridat by Compliance Core — compliancecore.io*
