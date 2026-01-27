# Guardrail Compliance

A professional cybersecurity compliance platform built with military-grade security architecture. Automatically analyze documents against major compliance frameworks including NIST 800-171, FedRAMP, CMMC, SOC 2, and more.

## Features

- **AI-Powered Document Analysis**: Automatically scan documents for compliance gaps
- **Multi-Framework Support**: NIST 800-171, NIST 800-53, CMMC, FedRAMP, SOC 2, HIPAA, PCI DSS, GDPR
- **Military-Grade Security Architecture**:
  - Data Access Layer (DAL) - No direct database calls from UI
  - React Taint API for sensitive data protection
  - Row Level Security (RLS) on all database tables
  - Tamper-proof audit logs (NIST 800-171 compliant)
- **Real-time Compliance Dashboard**: Track your organization's compliance health
- **Immutable Audit Trail**: Every action is permanently logged

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Database & Auth**: Supabase (PostgreSQL + Auth)
- **Deployment**: Vercel

## Security Architecture

### Data Access Layer (DAL)

All database operations go through the DAL (`/lib/dal/`). This ensures:
- Consistent security enforcement
- Automatic audit logging
- PII protection via React Taint API
- RLS policy compliance

```
lib/dal/
├── index.ts      # Main exports
├── documents.ts  # Document operations
├── analyses.ts   # Analysis operations
├── audit.ts      # Audit log operations (INSERT-ONLY)
└── users.ts      # User operations
```

### React Taint API

Sensitive data is protected using React's experimental Taint API (`/lib/security/taint.ts`):
- API keys (OPENAI_API_KEY, etc.)
- Raw PII (emails, names, addresses)
- Database connection strings

### Row Level Security (RLS)

All tables have RLS policies enforcing user isolation:

```sql
-- Users can only access their own data
CREATE POLICY "Users can read own documents"
  ON public.documents FOR SELECT
  USING (auth.uid() = user_id);
```

### Tamper-Proof Audit Logs

The `audit_logs` table is **INSERT-ONLY**:
- No UPDATE policy exists
- No DELETE policy exists
- DELETE RESTRICT prevents user deletion if logs exist

This ensures an immutable audit trail for NIST 800-171 compliance.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd guardrail-compliance
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
OPENAI_API_KEY=your_openai_api_key
```

4. Set up the database:

Run the migration file in your Supabase SQL editor:
```bash
# Located at: supabase/migrations/001_initial_schema.sql
```

5. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
guardrail-compliance/
├── app/
│   ├── (auth)/           # Authentication pages
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/      # Protected dashboard routes
│   │   ├── audit-log/
│   │   ├── documents/
│   │   ├── settings/
│   │   └── upload/
│   ├── auth/             # Auth callback
│   └── page.tsx          # Landing page
├── components/
│   ├── ui/               # Shadcn UI components
│   ├── navbar.tsx
│   ├── sidebar.tsx
│   └── risk-badge.tsx
├── lib/
│   ├── dal/              # Data Access Layer
│   ├── security/         # Security utilities
│   ├── supabase/         # Supabase clients
│   └── utils.ts
├── supabase/
│   ├── migrations/       # SQL migrations
│   └── schema.sql        # Full schema
└── types/
    └── index.ts          # TypeScript definitions
```

## Branding

The platform uses U.S. Coast Guard professional colors:
- **Primary (CG Blue)**: `#003087`
- **Critical Risk (CG Red)**: `#C8102E`

## Compliance Frameworks

| Framework | Description |
|-----------|-------------|
| NIST 800-171 | Controlled Unclassified Information (CUI) |
| NIST 800-53 | Federal Information Systems |
| CMMC | Cybersecurity Maturity Model Certification |
| FedRAMP | Federal Risk and Authorization |
| SOC 2 | Service Organization Control |
| HIPAA | Health Insurance Portability |
| PCI DSS | Payment Card Industry |
| GDPR | General Data Protection Regulation |

## License

Proprietary - All rights reserved.

## Support

For support, please contact the development team.
