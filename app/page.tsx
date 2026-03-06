import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import {
  ArrowRight,
  CheckCircle2,
  FileBadge2,
  FileSearch,
  Shield,
  ShieldAlert,
  Sparkles,
} from "lucide-react"

import { WaitlistForm } from "@/components/waitlist-form"
import { Button } from "@/components/ui/button"

const problems = [
  {
    icon: FileBadge2,
    text: "Consultants charge $15K-$50K just to write your SSP.",
  },
  {
    icon: ShieldAlert,
    text: "Manual documentation can drag on for 3-6 months before you are assessment-ready.",
  },
  {
    icon: FileSearch,
    text: "One missing control can put critical DoD contract revenue at risk.",
  },
]

const steps = [
  {
    title: "Answer simple questions",
    description:
      "A plain-English interview captures the operational details you already know about your systems.",
  },
  {
    title: "Map every control",
    description:
      "Veridat organizes your responses against all 110 NIST 800-171 controls automatically.",
  },
  {
    title: "Download audit-ready documents",
    description:
      "Generate SSP and POA&M outputs in hours instead of waiting on a consulting engagement.",
  },
]

const features = [
  "AI-powered SSP generation",
  "Automated POA&M creation",
  "NIST 800-171 control mapping",
  "Compliance gap dashboard",
  "One-click PDF export",
  "Ongoing readiness tracking",
]

const pricing = [
  {
    name: "Starter",
    price: "$199",
    detail: "1 active assessment and 1 SSP download per month.",
  },
  {
    name: "Growth",
    price: "$399",
    detail: "Unlimited assessments, unlimited downloads, and gap tracking.",
    featured: true,
  },
  {
    name: "Agency",
    price: "$799",
    detail: "Up to 10 client organizations, white-label PDFs, and priority support.",
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="bg-[radial-gradient(circle_at_10%_-10%,rgba(0,102,255,0.18),transparent_35%),radial-gradient(circle_at_100%_10%,rgba(0,102,255,0.12),transparent_26%),#0a0f1e]">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1e]/85 backdrop-blur">
          <div className="mx-auto flex min-h-[78px] max-w-6xl items-center justify-between gap-4 px-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0066ff]/50 bg-[#0066ff]/20 text-[#dcebff]">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight">Veridat</p>
                <p className="text-xs text-[#94a3b8]">by Compliance Core</p>
              </div>
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-[#d4deff] md:flex">
              <a href="#features" className="transition hover:text-white">
                Features
              </a>
              <a href="#pricing" className="transition hover:text-white">
                Pricing
              </a>
              <a href="#about" className="transition hover:text-white">
                About
              </a>
            </nav>
            <div className="flex items-center gap-3">
              <Button
                asChild
                variant="ghost"
                className="hidden rounded-full text-[#d4deff] hover:bg-white/5 hover:text-white sm:inline-flex"
              >
                <Link href="/login">Sign In</Link>
              </Button>
              <Button
                asChild
                className="rounded-full bg-[#0066ff] text-white shadow-[0_14px_26px_rgba(0,102,255,0.3)] hover:bg-[#1a7aff]"
              >
                <a href="#waitlist">Join Waitlist</a>
              </Button>
            </div>
          </div>
        </header>

        <main>
          <section className="px-4 pb-16 pt-24 sm:pb-20 sm:pt-28">
            <div className="mx-auto max-w-5xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0066ff]/50 bg-[#0066ff]/15 px-4 py-1.5 text-sm font-semibold text-[#dceaff]">
                <CheckCircle2 className="h-4 w-4" />
                CMMC Level 2 Ready
              </div>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Stop paying consultants $30,000 to write your SSP.
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-lg text-[#94a3b8] sm:text-xl">
                Veridat generates complete System Security Plan and POA&amp;M documents for
                defense contractors so you can move from questionnaire to audit-ready output in
                hours, not months.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-full bg-[#0066ff] px-8 text-white shadow-[0_14px_26px_rgba(0,102,255,0.3)] hover:bg-[#1a7aff] sm:w-auto"
                >
                  <a href="#waitlist">
                    Join the Waitlist
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full rounded-full border-white/25 bg-transparent px-8 text-[#dce6ff] hover:border-white/60 hover:bg-white/5 hover:text-white sm:w-auto"
                >
                  <a href="#solution">See How It Works</a>
                </Button>
              </div>
              <div className="mx-auto mt-8 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#c5d4ff]">
                Built for NIST 800-171, CMMC Level 2, and DoD contractors.
              </div>
            </div>
          </section>

          <section className="px-4 py-16">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
                The CMMC compliance nightmare is real.
              </h2>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {problems.map((problem) => (
                  <IconCard key={problem.text} icon={problem.icon}>
                    {problem.text}
                  </IconCard>
                ))}
              </div>
            </div>
          </section>

          <section
            id="solution"
            className="border-y border-white/5 bg-[linear-gradient(180deg,rgba(0,102,255,0.08),transparent_75%)] px-4 py-16"
          >
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
                Veridat does it differently.
              </h2>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.32)]"
                  >
                    <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0066ff] text-sm font-bold shadow-[0_8px_18px_rgba(0,102,255,0.35)]">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#94a3b8]">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="features" className="px-4 py-16">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to pass your C3PAO assessment.
              </h2>
              <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex min-h-24 items-center gap-4 rounded-xl border border-white/10 bg-[#0d1526] p-5"
                  >
                    <div className="rounded-lg border border-[#0066ff]/40 bg-[#0066ff]/15 p-2 text-[#9ec0ff]">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <p className="font-semibold text-[#dce7ff]">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="pricing" className="px-4 py-16">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
                Simple, transparent pricing.
              </h2>
              <div className="mt-10 grid gap-4 lg:grid-cols-3">
                {pricing.map((plan) => (
                  <div
                    key={plan.name}
                    className={`flex flex-col gap-4 rounded-2xl border bg-[#0d1526] p-6 ${
                      plan.featured
                        ? "border-[#0066ff]/55 shadow-[0_24px_40px_rgba(0,102,255,0.2)]"
                        : "border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xl font-semibold">{plan.name}</h3>
                      {plan.featured ? (
                        <span className="rounded-full border border-[#0066ff]/65 bg-[#0066ff]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#d8e6ff]">
                          Most Popular
                        </span>
                      ) : null}
                    </div>
                    <p className="text-4xl font-extrabold tracking-tight">
                      {plan.price}
                      <span className="ml-1 text-base font-medium text-[#94a3b8]">/month</span>
                    </p>
                    <p className="min-h-14 text-sm leading-6 text-[#cbd5e1]">{plan.detail}</p>
                    <Button
                      asChild
                      className="mt-auto rounded-full bg-[#0066ff] text-white hover:bg-[#1a7aff]"
                    >
                      <a href="#waitlist">Join Waitlist</a>
                    </Button>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-sm text-[#bdd2ff]">
                Founding member pricing available for early teams getting CMMC-ready.
              </p>
            </div>
          </section>

          <section id="waitlist" className="px-4 py-16">
            <div className="mx-auto max-w-5xl rounded-[18px] border border-[#0066ff]/30 bg-[linear-gradient(180deg,rgba(0,102,255,0.12),rgba(16,24,49,0.9))] px-6 py-10 text-center shadow-[0_26px_48px_rgba(0,0,0,0.35)] sm:px-10">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Get early access and lock in founding-member pricing.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-[#c6d6ff]">
                Join defense contractors using Veridat to replace consultant-heavy compliance
                workflows with a faster, repeatable platform.
              </p>
              <div className="mt-8">
                <WaitlistForm />
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-[#d2deff]">
                <TrustBadge>No credit card required</TrustBadge>
                <TrustBadge>Cancel anytime</TrustBadge>
                <TrustBadge>SOC 2 in progress</TrustBadge>
              </div>
            </div>
          </section>
        </main>

        <footer id="about" className="border-t border-white/10 bg-[#080d1a]/90 px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0066ff]/50 bg-[#0066ff]/20 text-[#dcebff]">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-lg font-extrabold tracking-tight">Veridat</p>
                    <p className="text-xs text-[#94a3b8]">by Compliance Core</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#94a3b8]">
                  Making CMMC compliance accessible for every defense contractor.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-[#d6e3ff]">
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
                <a href="#" className="hover:underline">
                  Terms of Service
                </a>
                <a href="#" className="hover:underline">
                  Contact
                </a>
              </div>
            </div>
            <p className="mt-8 border-t border-white/10 pt-4 text-xs text-[#8ea2d1]">
              &copy; {new Date().getFullYear()} Compliance Core LLC. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}

function IconCard({
  icon: Icon,
  children,
}: {
  icon: LucideIcon
  children: string
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.32)]">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#0066ff]/45 bg-[#0066ff]/15 text-[#d3e4ff]">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-base text-[#d5def7]">{children}</p>
    </article>
  )
}

function TrustBadge({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
      {children}
    </span>
  )
}
