import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AlertTriangle, CheckCircle2, Clock3, ShieldCheck } from 'lucide-react'

const pricingTiers = [
  { name: 'Starter', price: '$199/mo', detail: '1 SSP + POA&M per month' },
  { name: 'Growth', price: '$399/mo', detail: 'Unlimited docs + gap tracking' },
  { name: 'Agency', price: '$799/mo', detail: 'Multi-client + white-label reports' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1e]/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-[#0066ff]" />
            <div>
              <p className="text-sm font-semibold tracking-tight">Veridat</p>
              <p className="text-xs text-slate-400">by Compliance Core</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-slate-200 hover:text-white">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-[#0066ff] hover:bg-[#0058de]">Join Waitlist</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center">
          <p className="mb-4 rounded-full border border-[#0066ff]/40 bg-[#0066ff]/15 px-4 py-1 text-sm text-blue-100">
            CMMC Level 2 Readiness Platform
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Stop Paying Consultants $30,000 to Write Your SSP
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-300">
            Veridat helps defense contractors generate audit-ready SSP and POA&amp;M documents in
            hours, not months.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/signup">
              <Button size="lg" className="bg-[#0066ff] hover:bg-[#0058de]">
                Claim Founding Member Pricing
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                See How It Works
              </Button>
            </Link>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 pb-16 md:grid-cols-3">
          <ProblemCard
            icon={<Clock3 className="h-5 w-5 text-[#7eb0ff]" />}
            title="3–6 month documentation cycles"
            description="Manual compliance documentation is slow and error-prone."
          />
          <ProblemCard
            icon={<AlertTriangle className="h-5 w-5 text-[#7eb0ff]" />}
            title="One missing control can cost contracts"
            description="A single gap can block CMMC eligibility for DoD work."
          />
          <ProblemCard
            icon={<ShieldCheck className="h-5 w-5 text-[#7eb0ff]" />}
            title="Veridat maps all 110 controls"
            description="AI-guided workflows align your evidence to NIST 800-171."
          />
        </section>

        <section id="how-it-works" className="border-y border-white/10 bg-[#0d1526] py-16">
          <div className="mx-auto w-full max-w-6xl px-4">
            <h2 className="text-center text-3xl font-semibold tracking-tight">
              How Veridat Works
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <StepCard step="1" title="Answer plain-English questions" />
              <StepCard step="2" title="AI maps responses to CMMC controls" />
              <StepCard step="3" title="Download SSP + POA&amp;M instantly" />
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-semibold tracking-tight">
            Founding Member Pricing
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pricingTiers.map((tier) => (
              <article key={tier.name} className="rounded-lg border border-white/10 bg-[#0d1526] p-6">
                <p className="text-lg font-semibold">{tier.name}</p>
                <p className="mt-2 text-3xl font-bold text-[#7eb0ff]">{tier.price}</p>
                <p className="mt-3 text-sm text-slate-300">{tier.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-4xl px-4 pb-20 text-center">
          <div className="rounded-xl border border-[#0066ff]/40 bg-[#0d1526] p-8">
            <h3 className="text-2xl font-semibold">Get early access to Veridat</h3>
            <p className="mt-3 text-slate-300">
              Join the waitlist and get launch updates plus onboarding priority.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-slate-300">
              <span className="rounded-full border border-white/15 px-3 py-1">No credit card</span>
              <span className="rounded-full border border-white/15 px-3 py-1">Cancel anytime</span>
              <span className="rounded-full border border-white/15 px-3 py-1">CMMC-focused</span>
            </div>
            <Link href="/signup" className="mt-6 inline-block">
              <Button className="bg-[#0066ff] hover:bg-[#0058de]">Join Waitlist</Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-400 md:flex-row">
          <p>© {new Date().getFullYear()} Compliance Core LLC</p>
          <p className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#7eb0ff]" />
            Built for defense contractor compliance teams
          </p>
        </div>
      </footer>
    </div>
  )
}

function ProblemCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <article className="rounded-lg border border-white/10 bg-[#0d1526] p-5">
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md border border-[#0066ff]/45 bg-[#0066ff]/15">
        {icon}
      </div>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-300">{description}</p>
    </article>
  )
}

function StepCard({ step, title }: { step: string; title: string }) {
  return (
    <article className="rounded-lg border border-white/10 bg-[#0a0f1e] p-5">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0066ff] text-sm font-semibold">
        {step}
      </span>
      <p className="mt-4 text-base font-medium">{title}</p>
    </article>
  )
}
