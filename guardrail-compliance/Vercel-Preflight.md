# Vercel Deployment Cheat Sheet

## Guardrail Compliance Platform

**Last Updated:** January 2026  
**Ready for:** Production Deployment

---

## Quick Reference

| Setting | Value |
|---------|-------|
| **Root Directory** | `guardrail-compliance` |
| **Framework Preset** | Next.js |
| **Build Command** | `npm run build` (default) |
| **Output Directory** | `.next` (default) |
| **Install Command** | `npm install` (default) |
| **Node.js Version** | 18.x or 20.x |

---

## Vercel Project Settings

### Step 1: Import Repository

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. **IMPORTANT:** Set Root Directory (see below)

### Step 2: Configure Root Directory

```
┌─────────────────────────────────────────┐
│  Root Directory                         │
│  ┌───────────────────────────────────┐  │
│  │ guardrail-compliance              │  │
│  └───────────────────────────────────┘  │
│  ☑ Include source files outside of     │
│    the Root Directory in the Build     │
└─────────────────────────────────────────┘
```

**Root Directory Path:**
```
guardrail-compliance
```

> ⚠️ This is critical! The project is inside the `guardrail-compliance` folder, not at the repository root.

---

## Environment Variables

Copy each variable name and paste into Vercel's Environment Variables section.

### Required Variables (4)

| Variable Name | Type | Where to Get It |
|--------------|------|-----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase Dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret | Supabase Dashboard → Settings → API |
| `OPENAI_API_KEY` | Secret | platform.openai.com/api-keys |

### Optional Variables (2)

| Variable Name | Type | Default | Purpose |
|--------------|------|---------|---------|
| `NEXT_PUBLIC_APP_URL` | Public | Auto-detected | OAuth callback URL |
| `NODE_ENV` | System | `production` | Environment mode |

---

## Copy-Paste Environment Variables

### 1. NEXT_PUBLIC_SUPABASE_URL
```
Name:  NEXT_PUBLIC_SUPABASE_URL
Value: https://YOUR_PROJECT_ID.supabase.co
```
**Where to find:**
1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your project
3. Settings → API → Project URL

---

### 2. NEXT_PUBLIC_SUPABASE_ANON_KEY
```
Name:  NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
**Where to find:**
1. Supabase Dashboard → Settings → API
2. Copy "anon public" key under "Project API keys"

> ✅ Safe to expose - this key respects Row Level Security

---

### 3. SUPABASE_SERVICE_ROLE_KEY
```
Name:  SUPABASE_SERVICE_ROLE_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
**Where to find:**
1. Supabase Dashboard → Settings → API
2. Copy "service_role" key under "Project API keys"

> ⚠️ **SECRET** - Never expose client-side. Bypasses RLS.

---

### 4. OPENAI_API_KEY
```
Name:  OPENAI_API_KEY
Value: sk-proj-...
```
**Where to find:**
1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create a new API key or copy existing

> ⚠️ **SECRET** - Protected by React Taint API. Server-side only.

---

### 5. NEXT_PUBLIC_APP_URL (Optional)
```
Name:  NEXT_PUBLIC_APP_URL
Value: https://your-app.vercel.app
```
**Purpose:** OAuth callback URLs. Vercel usually auto-detects this.

> 💡 Set this after first deployment when you know your Vercel URL

---

## Vercel Dashboard Quick Entry

Copy this table directly into Vercel:

| Name | Value | Environment |
|------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxxx.supabase.co` | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | Production, Preview, Development |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJ...` | Production, Preview, Development |
| `OPENAI_API_KEY` | `sk-...` | Production, Preview, Development |

---

## Pre-Deployment Checklist

### Supabase Setup
- [ ] Created Supabase project
- [ ] Ran database migrations (`supabase/schema.sql`)
- [ ] Ran security policies (`supabase/migrations/001_security_policies.sql`)
- [ ] Enabled Row Level Security on all tables
- [ ] Configured Auth providers (Email at minimum)
- [ ] Set Site URL in Auth settings to Vercel URL

### Environment Variables
- [ ] `NEXT_PUBLIC_SUPABASE_URL` added
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` added
- [ ] `SUPABASE_SERVICE_ROLE_KEY` added (marked as secret)
- [ ] `OPENAI_API_KEY` added (marked as secret)

### Vercel Settings
- [ ] Root Directory set to `guardrail-compliance`
- [ ] Framework Preset is Next.js
- [ ] Node.js version 18.x or 20.x selected

---

## Post-Deployment Checklist

After successful deployment:

- [ ] Update Supabase Auth → URL Configuration → Site URL to your Vercel URL
- [ ] Update Supabase Auth → URL Configuration → Redirect URLs
- [ ] Test signup flow
- [ ] Test login flow
- [ ] Test document upload
- [ ] Verify audit logs are recording
- [ ] Run security check: `./scripts/lockdown-check.sh`

---

## Supabase Auth URL Configuration

After deploying to Vercel, update these in Supabase:

**Authentication → URL Configuration:**

| Setting | Value |
|---------|-------|
| Site URL | `https://your-app.vercel.app` |
| Redirect URLs | `https://your-app.vercel.app/auth/callback` |

---

## Troubleshooting

### Build Fails: "Cannot find module"
- Verify Root Directory is set to `guardrail-compliance`

### Auth Redirect Fails
- Update Supabase Site URL to match Vercel URL
- Add callback URL to Redirect URLs list

### 500 Error on API Routes
- Check environment variables are set correctly
- Verify SUPABASE_SERVICE_ROLE_KEY has no extra spaces

### OpenAI Analysis Fails
- Verify OPENAI_API_KEY is valid
- Check API key has sufficient credits
- Ensure key has GPT-4 access

---

## Security Notes

| Variable | Visibility | Why |
|----------|-----------|-----|
| `NEXT_PUBLIC_*` | Public | Prefixed vars are bundled into client JS |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Bypasses all RLS policies |
| `OPENAI_API_KEY` | Server only | Protected by React Taint API |

> 🔒 Vercel encrypts all environment variables at rest. Variables without `NEXT_PUBLIC_` prefix are never exposed to the browser.

---

## Quick Links

| Resource | URL |
|----------|-----|
| Vercel Dashboard | [vercel.com/dashboard](https://vercel.com/dashboard) |
| Supabase Dashboard | [supabase.com/dashboard](https://supabase.com/dashboard) |
| OpenAI API Keys | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |
| Next.js Docs | [nextjs.org/docs](https://nextjs.org/docs) |

---

## Summary

```
┌────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT SUMMARY                       │
├────────────────────────────────────────────────────────────┤
│  Root Directory:     guardrail-compliance                  │
│  Framework:          Next.js (auto-detected)               │
│  Required Env Vars:  4                                     │
│  Optional Env Vars:  2                                     │
├────────────────────────────────────────────────────────────┤
│  REQUIRED:                                                 │
│    ✓ NEXT_PUBLIC_SUPABASE_URL                             │
│    ✓ NEXT_PUBLIC_SUPABASE_ANON_KEY                        │
│    ✓ SUPABASE_SERVICE_ROLE_KEY                            │
│    ✓ OPENAI_API_KEY                                       │
├────────────────────────────────────────────────────────────┤
│  POST-DEPLOY:                                              │
│    → Update Supabase Site URL                              │
│    → Add Redirect URL for /auth/callback                   │
└────────────────────────────────────────────────────────────┘
```

---

*Generated for Guardrail Compliance Platform - NIST 800-171 Compliant*
