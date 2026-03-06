# Veridat by Compliance Core

CMMC compliance document platform for defense contractors. Plain-English assessments, auto-generated SSPs, and audit-ready documentation.

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript**
- **Tailwind CSS** for styling
- **Supabase** for database and authentication
- **Stripe** for subscription billing
- **Resend** for transactional emails
- **shadcn/ui** for UI components

## Project Structure

```
/app
  /dashboard          # Protected route — logged in users only
  /auth
    /login
    /signup
    /reset-password
  /assessment         # CMMC questionnaire
  /documents          # Generated SSP and POA&M files
  /settings           # Billing and account management
  /api
    /webhooks/stripe
    /assessment
    /documents
    /auth
/components
  /ui                 # shadcn components
  /layout
/lib
  /supabase           # Client and server configs
  /stripe             # Stripe config and helpers
  /utils              # Shared utility functions
  /types              # TypeScript type definitions
/public
  /images
  /icons
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm
- Accounts: GitHub, Supabase, Stripe, Vercel, Resend

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.local` and fill in your keys:

```env
# Supabase (supabase.com)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe (stripe.com)
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret

# Resend (resend.com)
RESEND_API_KEY=your_resend_api_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the schema from `supabase/schema.sql` in the SQL Editor
3. Enable Email auth in Authentication > Providers

### 4. Start Development Server

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Note:** `.env.local` includes placeholder Supabase URLs for build compatibility. Replace with your actual Supabase project URL (`https://your-project.supabase.co`) before running the app.

## Design System

- **Background**: `#0a0f1e` (dark navy)
- **Cards**: `#0d1526`
- **Primary accent**: `#0066ff` (electric blue)
- **Text**: White primary, `#94a3b8` secondary
- **Border radius**: 8px
- **Font**: Inter (Google Fonts)

## Build Phases

This project follows a phased build plan:

1. **Phase 1** — Project setup (complete)
2. **Phase 2** — Authentication system
3. **Phase 3** — User dashboard
4. **Phase 4** — CMMC questionnaire engine
5. **Phase 5** — SSP document generator
6. **Phase 6** — Stripe billing
7. **Phase 7** — Email notifications
8. **Phase 8** — Admin panel

## License

MIT
