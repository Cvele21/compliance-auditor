import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-blue-100">
          <ShieldCheck className="h-4 w-4 text-primary" />
          CMMC SaaS Boilerplate Ready
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          Veridat by Compliance Core
        </h1>
        <p className="max-w-3xl text-muted">
          Next.js 14 starter with App Router, Supabase, Stripe, Resend, and shadcn-style components.
          Continue with Phase 2 to implement full authentication and profile onboarding.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/auth/signup">
            <Button>
              Create account <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline">Go to dashboard</Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Authentication</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted">
            Routes scaffolded at /auth/login, /auth/signup, and /auth/reset-password.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Assessment Engine</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted">
            Starter page and API route in place for multi-step CMMC questionnaires.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Billing + Emails</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted">
            Stripe webhook endpoint and Resend dependency installed for future phases.
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
