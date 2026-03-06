'use client'

import Link from 'next/link'
import { type ComponentType, type FormEvent, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  LockKeyhole,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'

const problemCards = [
  {
    title: 'Consultants charge $15K-$50K for one SSP',
    description: 'Most defense contractors overpay just to get baseline documentation in place.',
    icon: Wallet,
  },
  {
    title: 'Manual documentation drags on for months',
    description: 'Teams burn 3-6 months collecting evidence, chasing spreadsheets, and rewriting the same content.',
    icon: Clock3,
  },
  {
    title: 'One missed control can cost real revenue',
    description: 'A single gap in your controls or documentation can delay certification and jeopardize DoD work.',
    icon: ShieldAlert,
  },
]

const workflowSteps = [
  {
    title: 'Answer plain-English questions',
    description: 'Your team completes a guided compliance interview without needing to decode auditor jargon.',
  },
  {
    title: 'Map answers to all 110 controls',
    description: 'Veridat organizes responses against NIST 800-171 and highlights missing implementation details.',
  },
  {
    title: 'Generate audit-ready documentation',
    description: 'Export a polished SSP and POA&M faster, with clearer remediation work for your team.',
  },
]

const features = [
  'AI-assisted SSP generation',
  'Automated POA&M creation',
  'NIST 800-171 control mapping',
  'Gap visibility across teams',
  'Downloadable audit-ready exports',
  'Secure, role-aware workflow',
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$199',
    description: '1 active assessment and 1 SSP download each month.',
    highlighted: false,
  },
  {
    name: 'Growth',
    price: '$399',
    description: 'Unlimited assessments, unlimited downloads, and remediation tracking.',
    highlighted: true,
  },
  {
    name: 'Agency',
    price: '$799',
    description: 'Up to 10 client organizations, white-label PDFs, and priority support.',
    highlighted: false,
  },
]

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [messageTone, setMessageTone] = useState<'success' | 'error' | ''>('')

  const handleWaitlistSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const value = email.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(value)) {
      setMessage('Please enter a valid work email address.')
      setMessageTone('error')
      return
    }

    setMessage("You're on the list! We will follow up with early access details.")
    setMessageTone('success')
    setEmail('')
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_top_left,_rgba(0,102,255,0.22),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(0,102,255,0.16),_transparent_28%)]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1e]/85 backdrop-blur">
        <div className="mx-auto flex min-h-[76px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0066ff]/50 bg-[#0066ff]/20">
              <ShieldCheck className="h-5 w-5 text-[#dceaff]" />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight">Veridat</p>
              <p className="text-xs text-slate-400">by Compliance Core</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
            <a href="#waitlist" className="transition hover:text-white">Waitlist</a>
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" className="hidden text-slate-200 hover:bg-white/5 hover:text-white sm:inline-flex">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild className="rounded-full bg-[#0066ff] px-5 text-white hover:bg-[#1a7aff]">
              <a href="#waitlist">Join Waitlist</a>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden py-24 sm:py-28">
          <div className="mx-auto flex max-w-7xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0066ff]/45 bg-[#0066ff]/12 px-4 py-2 text-sm font-medium text-[#dceaff]">
              <Sparkles className="h-4 w-4" />
              Built for CMMC Level 2 and NIST 800-171
            </div>
            <h1 className="max-w-5xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Stop paying consultants to manually build your SSP.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              Veridat helps defense contractors turn compliance interviews into audit-ready
              System Security Plans and POA&Ms in hours, not months.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-full bg-[#0066ff] px-8 text-white hover:bg-[#1a7aff]">
                <a href="#waitlist">
                  Join the Waitlist
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/20 bg-white/5 px-8 text-slate-100 hover:bg-white/10 hover:text-white"
              >
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </div>
            <div className="mt-8 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-300">
              Trusted workflow for defense contractors handling CUI, assessments, and remediation planning.
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                The CMMC documentation problem is bigger than paperwork.
              </h2>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {problemCards.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-white/10 bg-[#0d1526] p-6 shadow-[0_20px_45px_rgba(0,0,0,0.28)]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0066ff]/40 bg-[#0066ff]/14">
                    <Icon className="h-5 w-5 text-[#dceaff]" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-y border-white/5 bg-[#0c1425] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How Veridat works</h2>
              <p className="mt-4 text-slate-300">
                A guided workflow that turns messy compliance prep into a repeatable system.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {workflowSteps.map((step, index) => (
                <article
                  key={step.title}
                  className="rounded-2xl border border-white/10 bg-[#0d1526] p-6 shadow-[0_20px_45px_rgba(0,0,0,0.28)]"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#0066ff] text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything needed to prep for a serious assessment
              </h2>
              <p className="mt-4 text-slate-300">
                Start with the landing page today, then grow into the full product workflow on this branch.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0d1526] p-5"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#6aa0ff]" />
                  <span className="text-sm font-medium text-slate-100">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <FeaturePanel
                icon={ClipboardCheck}
                title="Guided assessment workflow"
                description="Collect answers in plain English and keep evidence notes attached to the right control family."
              />
              <FeaturePanel
                icon={FileCheck2}
                title="Document generation that saves time"
                description="Produce cleaner drafts of your SSP and POA&M faster, with less consultant overhead."
              />
              <FeaturePanel
                icon={LockKeyhole}
                title="Built for sensitive compliance work"
                description="Use a role-aware platform designed around secure access, audit trails, and defense-contractor realities."
              />
            </div>
          </div>
        </section>

        <section id="pricing" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple pricing for launch</h2>
              <p className="mt-4 text-slate-300">
                Founding-member pricing for teams that want to get audit-ready before the scramble starts.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <article
                  key={plan.name}
                  className={`flex h-full flex-col rounded-2xl border p-6 shadow-[0_20px_45px_rgba(0,0,0,0.28)] ${
                    plan.highlighted
                      ? 'border-[#0066ff]/50 bg-[#101b34]'
                      : 'border-white/10 bg-[#0d1526]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-semibold">{plan.name}</h3>
                    {plan.highlighted ? (
                      <span className="rounded-full border border-[#0066ff]/50 bg-[#0066ff]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#dceaff]">
                        Popular
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-6 text-4xl font-extrabold">
                    {plan.price}
                    <span className="ml-1 text-base font-medium text-slate-400">/month</span>
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{plan.description}</p>
                  <Button asChild className="mt-8 rounded-full bg-[#0066ff] text-white hover:bg-[#1a7aff]">
                    <a href="#waitlist">Join Waitlist</a>
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="waitlist" className="pb-20 pt-8 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl rounded-[28px] border border-[#0066ff]/25 bg-[linear-gradient(180deg,rgba(0,102,255,0.16),rgba(13,21,38,0.96))] p-8 text-center shadow-[0_26px_55px_rgba(0,0,0,0.32)] sm:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#b9d1ff]">
                Early access
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Get launch updates and founding-member pricing.
              </h2>
              <p className="mt-4 text-slate-300">
                This waitlist form is a lightweight Step 1 placeholder so you can confirm the page renders cleanly today.
              </p>

              <form
                onSubmit={handleWaitlistSubmit}
                className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="min-h-12 flex-1 rounded-full border border-white/15 bg-[#0a0f1e] px-5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#0066ff]"
                />
                <Button type="submit" className="rounded-full bg-[#0066ff] px-7 text-white hover:bg-[#1a7aff]">
                  Claim My Spot
                </Button>
              </form>

              <p
                className={`mt-4 min-h-6 text-sm ${
                  messageTone === 'success'
                    ? 'text-emerald-400'
                    : messageTone === 'error'
                      ? 'text-rose-400'
                      : 'text-slate-400'
                }`}
                aria-live="polite"
              >
                {message}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">No credit card required</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Built for CUI workflows</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Perfect first Cursor test</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#08101e]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0066ff]/50 bg-[#0066ff]/20">
                  <ShieldCheck className="h-5 w-5 text-[#dceaff]" />
                </div>
                <div>
                  <p className="font-bold">Veridat</p>
                  <p className="text-sm text-slate-400">by Compliance Core</p>
                </div>
              </div>
              <p className="mt-3 max-w-xl text-sm text-slate-400">
                Making CMMC compliance documentation more accessible for defense contractors.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <a href="#features" className="transition hover:text-white">Features</a>
              <a href="#pricing" className="transition hover:text-white">Pricing</a>
              <a href="#waitlist" className="transition hover:text-white">Waitlist</a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 text-sm text-slate-500">
            &copy; 2026 Compliance Core LLC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeaturePanel({
  icon: Icon,
  title,
  description,
}: {
  icon: ComponentType<{ className?: string }>
  title: string
  description: string
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#0d1526] p-6">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0066ff]/40 bg-[#0066ff]/14">
        <Icon className="h-5 w-5 text-[#dceaff]" />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
    </article>
  )
}
