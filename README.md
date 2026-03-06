# Veridat — CMMC Compliance Platform

Automated CMMC Level 2 compliance assessments, SSP/POA&M document generation, and gap tracking for defense contractors.

Built by **Compliance Core** — [compliancecore.io](https://compliancecore.io)

## Tech Stack

- **Next.js 14** — App Router, TypeScript
- **Supabase** — Database, Authentication, Row Level Security
- **Stripe** — Subscription billing (Starter / Growth / Agency)
- **Resend** — Transactional email notifications
- **Tailwind CSS** — Dark navy design system
- **shadcn/ui** — UI component primitives
- **@react-pdf/renderer** — PDF document generation

## Features

- Plain English CMMC Level 2 assessment questionnaire (110 NIST 800-171 controls)
- Real-time compliance scoring across 14 control families
- Automated SSP (System Security Plan) PDF generation
- POA&M (Plan of Action & Milestones) tracking
- Stripe subscription billing with 3 tiers
- Email notifications via Resend
- Admin panel with platform metrics
- Dark navy theme with electric blue accents

## Getting Started

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd veridat
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

Required services:
- **Supabase** — [supabase.com](https://supabase.com) (free tier)
- **Stripe** — [stripe.com](https://stripe.com) (test mode)
- **Resend** — [resend.com](https://resend.com) (free tier)

### 3. Set Up Supabase Database

Run the SQL in `supabase/schema.sql` in your Supabase SQL Editor. This creates:
- `profiles` table (user info, company, role)
- `assessments` table (questionnaire responses, scores)
- `documents` table (generated SSP/POA&M metadata)
- `subscriptions` table (Stripe billing)
- `email_logs` table (email send history)
- Row Level Security policies
- Auto-profile creation trigger

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Make Yourself Admin

After signing up, run this SQL in Supabase replacing your user ID:

```sql
UPDATE public.profiles SET role = 'admin' WHERE user_id = 'YOUR_USER_ID_HERE';
```

### 6. Set Up Stripe Webhooks (Local)

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET` in `.env.local`.

## Project Structure

```
app/
  page.tsx              # Landing page
  dashboard/            # Main dashboard
  assessment/           # CMMC questionnaire wizard
  documents/            # SSP/POA&M generation
  settings/             # Account & billing
  admin/                # Admin panel (admin role only)
  auth/                 # Login, signup, reset password
  api/                  # API routes (Stripe, email, assessment)
components/
  ui/                   # shadcn/ui primitives
  layout/               # Navigation, auth provider
  dashboard/            # Dashboard widgets
  assessment/           # Questionnaire components
  documents/            # PDF generation components
lib/
  supabase/             # Client/server Supabase configs
  stripe/               # Stripe config and helpers
  email/                # Resend email templates
  assessment/           # Control families data
  types/                # TypeScript type definitions
  utils.ts              # Shared utilities
```

## Deployment

Deploy to Vercel:

```bash
npm run build
vercel deploy
```

Set all environment variables in your Vercel project settings.

## Subscription Tiers

| Plan | Price | Features |
|------|-------|----------|
| Starter | $199/mo | 1 assessment, 1 SSP download/month |
| Growth | $399/mo | Unlimited assessments & downloads, gap tracker |
| Agency | $799/mo | 10 clients, white-label PDFs, priority support |
