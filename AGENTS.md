# Agents

## Cursor Cloud specific instructions

### Overview

Compliance Auditor is a Next.js 14 (App Router) application with Supabase backend (PostgreSQL + Auth + Storage) and AI providers (OpenAI/Anthropic). See `README.md` for full project structure and API routes.

### Running the app

- **Dev server**: `npm run dev` (port 3000)
- **Lint**: `npm run lint`
- **Build**: `npm run build` (requires valid Supabase URL in `.env.local`; see caveat below)

### Environment setup

The app requires `.env.local` with these variables (see `.env.example`):
- `NEXT_PUBLIC_SUPABASE_URL` — must be a valid HTTPS URL (the Supabase SDK validates URL format)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key (server-side)
- `OPENAI_API_KEY` — OpenAI API key (needed for GPT-4 analysis)
- `ANTHROPIC_API_KEY` — Anthropic API key (needed for Claude analysis)

### Key caveats

- **Middleware requires valid Supabase URL format**: The Next.js middleware (`middleware.ts`) creates a Supabase client on every request. If `NEXT_PUBLIC_SUPABASE_URL` is not a valid URL (e.g. the placeholder from `.env.example`), the dev server returns 500 on all routes. Use a real Supabase URL or at minimum a properly formatted dummy URL like `https://placeholder.supabase.co`.
- **`npm run build` fails without real Supabase**: Static page generation (SSG) for pages like `/signup` calls Supabase during build. The TypeScript compilation step succeeds, but the export step fails. This is expected without credentials; `npm run dev` works fine.
- **No Docker or local services needed**: This project is entirely cloud-service dependent (Supabase, OpenAI, Anthropic). There are no Docker containers or local databases to run.
- **Package manager**: npm (lockfile is `package-lock.json`).
