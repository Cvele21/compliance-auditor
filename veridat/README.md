# Veridat by Compliance Core

Next.js 14 SaaS boilerplate for a CMMC compliance document platform.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (dark design system)
- Supabase (Auth + DB scaffolding)
- Stripe (billing scaffolding + webhook route)
- Resend (email dependency installed)
- shadcn-style UI foundations

## Project Structure

```txt
/app
  /dashboard
  /auth
    /login
    /signup
    /reset-password
  /assessment
  /documents
  /settings
  /api
    /webhooks
      /stripe
    /assessment
    /documents
    /auth
/components
  /ui
  /dashboard
  /assessment
  /documents
  /layout
/lib
  /supabase
  /stripe
  /utils
  /types
/public
  /images
  /icons
```

## Environment Variables

1. Copy placeholders:

```bash
cp .env.example .env.local
```

2. Fill in real values for:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Notes

- `middleware.ts` protects all `/dashboard/*` routes and redirects unauthenticated users to `/auth/login`.
- This is a scaffold intended for phased implementation (auth, assessment engine, document generation, billing, and admin).
