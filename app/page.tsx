'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ComponentType } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Lock,
  Rocket,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

type IconCard = {
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
}

type PricingTier = {
  name: string
  price: string
  description: string
  highlight?: boolean
}

const painPoints: IconCard[] = [
  {
    title: 'Consultants are expensive',
    description: 'Traditional SSP engagements regularly cost $15K-$50K before remediation work even starts.',
    icon: AlertTriangle,
  },
  {
    title: 'Documentation takes months',
    description: 'Manual interviews, spreadsheets, and revisions drag most teams into a 3-6 month cycle.',
    icon: FileText,
  },
  {
    title: 'One missed control can stall contracts',
    description: 'Defense contractors need clear evidence and traceability before a C3PAO review.',
    icon: ShieldCheck,
  },
]

const featureCards: IconCard[] = [
  {
    title: 'Plain-English assessments',
    description: 'Guide teams through CMMC Level 2 questions without forcing them to translate technical jargon.',
    icon: ClipboardCheck,
  },
  {
    title: 'AI-assisted control mapping',
    description: 'Translate responses into structured evidence across all 110 NIST 800-171 requirements.',
    icon: Sparkles,
  },
  {
    title: 'Audit-ready documentation',
    description: 'Generate polished SSP and POA&M outputs with consistent formatting and clear ownership.',
    icon: FileCheck2,
  },
  {
    title: 'Gap visibility',
    description: 'Highlight partial and missing controls before they become assessment blockers.',
    icon: BadgeCheck,
  },
  {
    title: 'Secure-by-design workflow',
    description: 'Built for controlled information workflows with a clear path to protected user areas.',
    icon: Lock,
  },
  {
    title: 'Faster launch path',
    description: 'Start with a landing page now, then layer in auth, billing, and document generation by phase.',
    icon: Rocket,
  },
]

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: '$199/mo',
    description: '1 active assessment, 1 SSP download each month, ideal for a single internal team.',
  },
  {
    name: 'Growth',
    price: '$399/mo',
    description: 'Unlimited assessments and downloads plus remediation tracking for scaling contractors.',
    highlight: true,
  },
  {
    name: 'Agency',
    price: '$799/mo',
    description: 'Up to 10 client organizations, white-label outputs, and priority support workflows.',
  },
]

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState<{ tone: 'idle' | 'error' | 'success'; text: string }>({
    tone: 'idle',
    text: '',
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedEmail = email.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(trimmedEmail)) {
      setMessage({
        tone: 'error',
        text: 'Please enter a valid work email address.',
      })
      return
    }

    setMessage({
      tone: 'success',
      text: "You're on the list. We will reach out before launch with early access details.",
    })
    setEmail('')
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-[540px] bg-[radial-gradient(circle_at_top_left,_rgba(0,102,255,0.25),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(0,102,255,0.18),_transparent_30%)]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1e]/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0066ff]/60 bg-[#0066ff]/15 text-[#cfe1ff]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-bold tracking-tight">Veridat</div>
              <div className="text-xs text-slate-400">by Compliance Core</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#how-it-works" className="transition hover:text-white">
              How it works
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
          </nav>

          <a
            href="#waitlist"
            className="inline-flex items-center justify-center rounded-full bg-[#0066ff] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(0,102,255,0.28)] transition hover:-translate-y-0.5 hover:bg-[#1a75ff]"
          >
            Join waitlist
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0066ff]/40 bg-[#0066ff]/10 px-4 py-2 text-sm font-medium text-[#d4e5ff]">
              <BadgeCheck className="h-4 w-4" />
              CMMC Level 2 workflow for defense contractors
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Stop paying consultants to manually build your SSP.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              Veridat helps compliance teams answer plain-English questions, map responses to NIST 800-171,
              and generate audit-ready SSP and POA&M documents in hours instead of months.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#waitlist"
                className="inline-flex min-w-[220px] items-center justify-center gap-2 rounded-full bg-[#0066ff] px-6 py-3 text-base font-semibold text-white shadow-[0_18px_30px_rgba(0,102,255,0.35)] transition hover:-translate-y-0.5 hover:bg-[#1a75ff]"
              >
                Claim founding access
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-slate-100 transition hover:border-white/40 hover:bg-white/5"
              >
                View pricing
              </a>
            </div>

            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300">
              <span>NIST 800-171 aligned</span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-500 sm:inline-block" />
              <span>CMMC-focused workflow</span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-500 sm:inline-block" />
              <span>Built for secure document generation</span>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="grid gap-5 md:grid-cols-3">
            {painPoints.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.2)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0066ff]/40 bg-[#0066ff]/10 text-[#cfe1ff]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-semibold text-white">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="border-y border-white/8 bg-white/[0.02] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7fb0ff]">How it works</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                A simpler path to CMMC documentation
              </h2>
              <p className="mt-4 text-lg text-slate-300">
                Start with a guided interview, turn answers into mapped controls, and export polished documents when
                you are ready for review.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Answer plain-English questions',
                  description: 'Walk through control families with prompts your team can actually understand.',
                },
                {
                  step: '02',
                  title: 'See gaps and implementation status',
                  description: 'Track what is implemented, partial, or missing before an assessor finds it.',
                },
                {
                  step: '03',
                  title: 'Generate SSP and POA&M outputs',
                  description: 'Produce audit-ready documents with a consistent structure and cleaner evidence trails.',
                },
              ].map((step) => (
                <article key={step.step} className="rounded-2xl border border-white/10 bg-[#0d1526] p-6">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#0066ff] text-sm font-bold text-white">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7fb0ff]">Features</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Landing page now, product foundation next
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              This first phase gives you a credible front door while the rest of the platform is built out in the order
              you outlined: auth, dashboard, assessments, documents, billing, email, and admin.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-white/10 bg-[#0d1526] p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#0066ff]/40 bg-[#0066ff]/10 text-[#cfe1ff]">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-6xl px-6 pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7fb0ff]">Pricing</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Pricing aligned with the roadmap
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              These plans mirror the tiers defined in your build brief so the messaging already matches where the product
              is heading.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-2xl border p-6 ${
                  tier.highlight
                    ? 'border-[#0066ff]/60 bg-[#101a32] shadow-[0_24px_48px_rgba(0,102,255,0.18)]'
                    : 'border-white/10 bg-[#0d1526]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
                  {tier.highlight ? (
                    <span className="rounded-full border border-[#0066ff]/50 bg-[#0066ff]/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#d7e7ff]">
                      Popular
                    </span>
                  ) : null}
                </div>
                <div className="mt-5 text-4xl font-extrabold tracking-tight text-white">{tier.price}</div>
                <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-300">{tier.description}</p>
                <a
                  href="#waitlist"
                  className={`mt-6 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                    tier.highlight
                      ? 'bg-[#0066ff] text-white hover:bg-[#1a75ff]'
                      : 'border border-white/15 text-slate-100 hover:border-white/40 hover:bg-white/5'
                  }`}
                >
                  Join waitlist
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="waitlist" className="px-6 pb-24">
          <div className="mx-auto max-w-4xl rounded-[28px] border border-[#0066ff]/30 bg-[linear-gradient(180deg,rgba(0,102,255,0.14),rgba(13,21,38,0.96))] p-8 shadow-[0_28px_60px_rgba(0,0,0,0.35)] sm:p-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7fb0ff]">Early access</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Get founding-member pricing before launch
              </h2>
              <p className="mt-4 text-lg text-slate-300">
                Join the list to validate the landing page today and keep momentum going into the actual SaaS build.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-2xl flex-col gap-4 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                aria-label="Email address"
                className="h-12 flex-1 rounded-full border border-white/15 bg-[#08101f] px-5 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#0066ff] focus:ring-4 focus:ring-[#0066ff]/20"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#0066ff] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a75ff]"
              >
                Claim my spot
              </button>
            </form>

            <p
              className={`mt-4 text-center text-sm font-medium ${
                message.tone === 'error'
                  ? 'text-red-300'
                  : message.tone === 'success'
                    ? 'text-emerald-300'
                    : 'text-slate-400'
              }`}
              aria-live="polite"
            >
              {message.text || 'No credit card required. Built for secure CMMC readiness workflows.'}
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#08101c]">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0066ff]/60 bg-[#0066ff]/15 text-[#cfe1ff]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <div className="font-semibold text-white">Veridat</div>
                <div>by Compliance Core</div>
              </div>
            </div>
            <p className="mt-4 max-w-md leading-6">
              A practical CMMC compliance platform for generating SSP and POA&M documentation with less consultant
              overhead.
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <a href="#waitlist" className="transition hover:text-white">
              Waitlist
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
