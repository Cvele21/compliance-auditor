# Veridat by Compliance Core

**CMMC Level 2 Compliance Documentation Platform for Defense Contractors**

Veridat guides defense contractors through CMMC Level 2 compliance with a plain-English questionnaire, automated SSP/POA&M generation, and audit-ready documentation.

---

## Tech Stack

| Technology | Role |
|---|---|
| **Next.js 14** (App Router) | Full-stack framework |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Styling (dark navy theme) |
| **Supabase** | Database, authentication, storage |
| **Stripe** | Subscription billing |
| **Resend** | Transactional emails |
| **shadcn/ui** | UI component library |

---

## Setup Instructions

### 1. Clone & Install

```bash
git clone <your-repo>
cd veridat
npm install
```

### 2. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the migration:
   ```sql
   -- Copy and paste: supabase/migrations/001_veridat_schema.sql
   ```
3. Copy your project URL and API keys from **Project Settings → API**

### 3. Set Up Stripe

1. Create an account at [stripe.com](https://stripe.com)
2. Create three products in test mode:
   - **Starter**: $199/month
   - **Growth**: $399/month
   - **Agency**: $799/month
3. Note the Price IDs for each product
4. Set up webhook endpoint: `https://your-domain.com/api/webhooks/stripe`
   - Listen for: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`

**Test webhooks locally:**
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### 4. Set Up Resend

1. Create an account at [resend.com](https://resend.com)
2. Verify your sending domain
3. Create an API key

### 5. Configure Environment Variables

Copy `.env.local` and fill in your values:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_STARTER_PRICE_ID=price_...
STRIPE_GROWTH_PRICE_ID=price_...
STRIPE_AGENCY_PRICE_ID=price_...

RESEND_API_KEY=re_...

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
/app
  /                     Landing page
  /auth
    /login              Sign in page
    /signup             Create account (with company name)
    /reset-password     Password reset
  /dashboard            Main dashboard (protected)
  /assessment           CMMC Level 2 questionnaire (14 domains)
  /documents            SSP and POA&M management
  /settings             Account + billing settings
  /admin                Admin panel (role=admin only)
  /api
    /assessment         Assessment CRUD
    /billing/cancel     Cancel subscription
    /webhooks/stripe    Stripe webhook handler

/components
  /layout               AppNav (top navigation)
  /ui                   shadcn/ui components

/lib
  /assessment           CMMC questions + scoring logic
  /email                Resend email templates
  /stripe               Stripe configuration
  /supabase             Client and server Supabase clients
  /types                TypeScript type definitions

/supabase
  /migrations           SQL schema (run in Supabase SQL Editor)
```

---

## Database Schema

The migration in `supabase/migrations/001_veridat_schema.sql` creates:

| Table | Purpose |
|---|---|
| `profiles` | User profiles with company info and role |
| `assessments` | CMMC questionnaire answers and scores |
| `veridat_documents` | Generated SSP and POA&M metadata |
| `subscriptions` | Stripe subscription tracking |
| `email_logs` | Transactional email audit log |

### Make Yourself Admin

After signing up, run this in the Supabase SQL Editor:

```sql
UPDATE profiles SET role = 'admin'
WHERE user_id = (SELECT id FROM auth.users WHERE email = 'your@email.com');
```

---

## Subscription Plans

| Plan | Price | Features |
|---|---|---|
| **Starter** | $199/mo | 1 assessment, 1 SSP/month |
| **Growth** | $399/mo | Unlimited assessments + downloads, gap tracker |
| **Agency** | $799/mo | 10 client orgs, white-label PDFs, priority support |

---

## Deployment (Vercel)

1. Push to GitHub
2. Connect repo to [vercel.com](https://vercel.com)
3. Add all environment variables in Vercel dashboard
4. Deploy — it's automatic from your main branch

---

## CMMC Coverage

The assessment covers all **14 NIST 800-171 control families** (110 controls total):

- AC — Access Control (22)
- AT — Awareness and Training (3)
- AU — Audit and Accountability (9)
- CM — Configuration Management (9)
- IA — Identification and Authentication (11)
- IR — Incident Response (3)
- MA — Maintenance (6)
- MP — Media Protection (9)
- PS — Personnel Security (2)
- PE — Physical Protection (6)
- RA — Risk Assessment (3)
- CA — Security Assessment (4)
- SC — System and Communications Protection (16)
- SI — System and Information Integrity (7)

---

Built by **Compliance Core** · [compliancecore.io](https://compliancecore.io)
