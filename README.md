# Veridat by Compliance Core

CMMC compliance document platform for defense contractors. Generate audit-ready SSP and POA&M documents in hours, not weeks.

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
  /dashboard
  /assessment
  /documents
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

## Design System

- **Dark theme**: background `#0a0f1e`, cards `#0d1526`
- **Primary accent**: electric blue `#0066ff`
- **Text**: white primary, `#94a3b8` secondary
- **Border radius**: 8px standard
- **Font**: Inter from Google Fonts

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase account
- Stripe account (test mode)
- Resend account
- Vercel account (for deployment)

### Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Copy environment variables**:
   ```bash
   cp .env.example .env.local
   ```

3. **Update `.env.local`** with your keys:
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

4. **Set up Supabase**:
   - Create a project at [supabase.com](https://supabase.com)
   - Run migrations in the SQL Editor (see Supabase docs in each phase)

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build Phases

Phase 1: Landing page + project setup ✓  
Phase 2: Authentication system  
Phase 3: User dashboard  
Phase 4: CMMC questionnaire engine  
Phase 5: SSP document generator  
Phase 6: Stripe billing  
Phase 7: Email notifications  
Phase 8: Admin panel  

## License

MIT
