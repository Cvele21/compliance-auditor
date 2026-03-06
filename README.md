# Veridat by Compliance Core

CMMC compliance document platform for defense contractors. Built with Next.js 14, Supabase, Stripe, and Resend.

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
  /dashboard          # Protected — logged in users only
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
/components
  /ui                 # shadcn components
  /layout             # Navbar, footer
/lib
  /supabase           # Client and server configs
  /stripe             # Stripe config and helpers
  /utils              # Shared utility functions
  /types              # TypeScript type definitions
```

## Design System

- **Background**: #0a0f1e (dark navy)
- **Cards**: #0d1526
- **Primary accent**: #0066ff (electric blue)
- **Text**: white primary, #94a3b8 secondary
- **Border radius**: 8px standard
- **Font**: Inter from Google Fonts

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase account
- Stripe account (test mode)
- Resend account

### Setup

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Copy environment variables:**
   ```bash
   cp .env.example .env.local
   ```

3. **Update `.env.local` with your keys:**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_WEBHOOK_SECRET=your_webhook_secret
   RESEND_API_KEY=your_resend_api_key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run Supabase migrations:**
   - Open your Supabase project → SQL Editor
   - Run `supabase/schema.sql` (base schema)
   - Run `supabase/migrations/001_security_policies.sql`
   - Run `supabase/migrations/002_veridat_schema.sql`

5. **Configure Supabase Auth:**
   - In Supabase Dashboard → Authentication → URL Configuration
   - Add `http://localhost:3000/auth/callback` to Redirect URLs

6. **Start the development server:**
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build Phases

| Phase | Status | Description |
|-------|--------|-------------|
| 1 | ✅ Done | Project setup, landing page, auth structure |
| 2 | Pending | Full authentication system |
| 3 | Pending | User dashboard |
| 4 | Pending | CMMC questionnaire engine |
| 5 | Pending | SSP document generator |
| 6 | Pending | Stripe billing |
| 7 | Pending | Email notifications |
| 8 | Pending | Admin panel |

## Terminal Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run lint
npm run lint
```

## License

MIT
