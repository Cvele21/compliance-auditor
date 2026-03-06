# Veridat by Compliance Core

**AI-powered CMMC Level 2 compliance document platform for defense contractors.**

Generate your System Security Plan (SSP) and Plan of Action & Milestones (POA&M) in hours, not weeks.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** (App Router) | Full-stack React framework |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Styling (dark theme) |
| **Supabase** | Database + Authentication |
| **Stripe** | Subscription billing |
| **Resend** | Transactional emails |
| **shadcn/ui** | UI component library |

---

## Quick Start

### 1. Clone and Install

```bash
git clone <repo-url>
cd veridat
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Fill in your keys in `.env.local`:

| Variable | Where to Get It |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API keys |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard → Developers → API keys |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard → Developers → Webhooks |
| `STRIPE_STARTER_PRICE_ID` | Create product in Stripe Dashboard |
| `STRIPE_GROWTH_PRICE_ID` | Create product in Stripe Dashboard |
| `STRIPE_AGENCY_PRICE_ID` | Create product in Stripe Dashboard |
| `RESEND_API_KEY` | resend.com → API Keys |

### 3. Set Up Supabase Database

1. Go to your Supabase project → SQL Editor
2. Copy the contents of `supabase/veridat-schema.sql`
3. Paste and run it in the SQL Editor

This creates all required tables:
- `profiles` — user profile data
- `assessments` — CMMC assessment responses and scores
- `ssp_documents` — generated SSP/POA&M document metadata
- `subscriptions` — Stripe subscription data
- `email_logs` — email send history

### 4. Set Up Stripe Products

In the Stripe Dashboard, create 3 products:
- **Veridat Starter** — $199/month → copy the Price ID to `STRIPE_STARTER_PRICE_ID`
- **Veridat Growth** — $399/month → copy to `STRIPE_GROWTH_PRICE_ID`
- **Veridat Agency** — $799/month → copy to `STRIPE_AGENCY_PRICE_ID`

### 5. Set Up Stripe Webhooks (Local Dev)

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Listen for webhooks
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`.

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
/app
  /(auth)              → Login, signup, reset-password pages
  /(dashboard)         → Protected routes (require auth)
    /page.tsx          → Main dashboard
    /assessment        → CMMC questionnaire (14 steps, 110 controls)
    /documents         → SSP + POA&M generator
    /settings          → Account settings
    /settings/billing  → Stripe billing
    /admin             → Admin panel (role=admin only)
  /api
    /stripe/checkout   → Create Stripe checkout session
    /webhooks/stripe   → Stripe webhook handler
    /documents/generate → Generate SSP/POA&M records
  /page.tsx            → Public landing page
/components
  /ui                  → shadcn/ui components
  /navbar.tsx          → Navigation bar
/lib
  /supabase            → Supabase client, server, middleware, service
  /stripe              → Stripe config and price IDs
  /email               → Resend email helpers and templates
  /types               → TypeScript types (assessment, etc.)
/supabase
  /veridat-schema.sql  → Complete database schema
```

---

## Grant Admin Access

To access the admin panel at `/admin`, run this in Supabase SQL Editor:

```sql
UPDATE profiles SET role = 'admin' WHERE user_id = 'YOUR_USER_UUID';
```

Find your user UUID in Supabase → Authentication → Users.

---

## Build Phases

| Phase | Feature | Status |
|---|---|---|
| 1 | Landing page | ✅ Complete |
| 2 | Authentication (login, signup, reset) | ✅ Complete |
| 3 | User dashboard | ✅ Complete |
| 4 | CMMC Assessment (14 domains, 110 controls) | ✅ Complete |
| 5 | SSP + POA&M document generator | ✅ Complete |
| 6 | Stripe billing (3 tiers) | ✅ Complete |
| 7 | Email notifications (Resend) | ✅ Complete |
| 8 | Admin panel | ✅ Complete |

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
# Set NEXT_PUBLIC_APP_URL to your production URL
# Update Stripe webhook to production URL
```

---

## Support

Questions? Email support@compliancecore.io
