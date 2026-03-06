import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Layers3,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const featureCards = [
  {
    icon: <ClipboardCheck className="h-6 w-6 text-[#0066ff]" />,
    title: 'Plain-English CMMC assessments',
    description:
      'Guide defense contractors through all 14 NIST 800-171 control families without forcing them to translate auditor language on their own.',
  },
  {
    icon: <FileText className="h-6 w-6 text-[#0066ff]" />,
    title: 'Generate audit-ready SSPs',
    description:
      'Turn completed answers into structured documentation your team can refine, export, and use as the foundation for an assessment package.',
  },
  {
    icon: <Layers3 className="h-6 w-6 text-[#0066ff]" />,
    title: 'Track gaps and remediation',
    description:
      'Highlight weak controls, organize follow-up work, and keep stakeholders aligned on what must be fixed before you face a prime or assessor.',
  },
]

const workflow = [
  'Invite your compliance lead and set up your organization profile.',
  'Complete the guided questionnaire across 110 controls.',
  'Review your score, gaps, and generated documentation in one place.',
]

const outcomes = [
  'CMMC Level 2 readiness workflow built for small and mid-sized contractors',
  'Centralized evidence, policy notes, and remediation tracking',
  'Secure collaboration for operations, IT, and compliance stakeholders',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1e]/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0066ff]/30 bg-[#0066ff]/10">
              <ShieldCheck className="h-5 w-5 text-[#6ea8ff]" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-[#94a3b8]">COMPLIANCE CORE</p>
              <p className="text-lg font-semibold">Veridat</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#94a3b8] md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#workflow" className="transition hover:text-white">
              Workflow
            </a>
            <a href="#outcomes" className="transition hover:text-white">
              Outcomes
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              className="hidden text-white hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild className="bg-[#0066ff] text-white hover:bg-[#0052cc]">
              <Link href="/signup">Request Access</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,102,255,0.22),_transparent_36%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.14),_transparent_24%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0066ff]/25 bg-[#0066ff]/10 px-4 py-2 text-sm text-[#c7dcff]">
                <Sparkles className="h-4 w-4" />
                Built for defense contractors pursuing CMMC Level 2
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Turn CMMC prep into a guided workflow instead of a spreadsheet fire drill.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#94a3b8]">
                Veridat helps teams collect answers, surface gaps, and generate the security
                documentation needed to move toward audit readiness with less confusion.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-[#0066ff] text-white hover:bg-[#0052cc]">
                  <Link href="/signup">
                    Start the platform
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/login">View existing workspace</Link>
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <StatCard value="110" label="Controls tracked" />
                <StatCard value="14" label="Control families" />
                <StatCard value="1" label="Shared compliance hub" />
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-10 top-10 hidden h-36 w-36 rounded-full bg-[#0066ff]/20 blur-3xl lg:block" />
              <div className="rounded-3xl border border-white/10 bg-[#0d1526] p-6 shadow-2xl shadow-[#020617]/40">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-sm font-medium text-[#94a3b8]">Assessment status</p>
                    <p className="mt-1 text-2xl font-semibold text-white">Draft in progress</p>
                  </div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                    Workspace secure
                  </div>
                </div>

                <div className="space-y-4 py-6">
                  <ProgressRow label="Access Control" progress="18 / 22 controls answered" />
                  <ProgressRow label="Incident Response" progress="2 / 3 controls answered" />
                  <ProgressRow label="System Integrity" progress="5 / 7 controls answered" />
                </div>

                <div className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                  <InsightCard
                    icon={<FileText className="h-5 w-5 text-[#6ea8ff]" />}
                    title="SSP draft"
                    description="Generate documentation after completing your assessment."
                  />
                  <InsightCard
                    icon={<Lock className="h-5 w-5 text-[#6ea8ff]" />}
                    title="Gap tracker"
                    description="Capture failed controls and turn them into remediation work."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-white/10 bg-[#0d1526]/60">
          <div className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#6ea8ff]">
                What Veridat handles
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                The first version of your compliance workspace should feel obvious.
              </h2>
              <p className="mt-4 text-lg text-[#94a3b8]">
                Start with a focused landing page and a believable product story before the
                larger app build. This page is designed to give you that immediate signal.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {featureCards.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition hover:border-[#0066ff]/40 hover:bg-[#111a2e]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0066ff]/10">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#94a3b8]">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-18 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#6ea8ff]">
                Simple workflow
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Move from unknown status to a documented action plan.
              </h2>
              <p className="mt-4 text-lg text-[#94a3b8]">
                Veridat is meant to reduce friction for small teams that need a clear sequence:
                answer questions, review gaps, generate documentation, and keep improving.
              </p>
            </div>

            <div className="space-y-4">
              {workflow.map((step, index) => (
                <div
                  key={step}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-[#0d1526] p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0066ff] text-sm font-semibold text-white">
                    0{index + 1}
                  </div>
                  <div>
                    <p className="text-base font-medium text-white">{step}</p>
                    <p className="mt-2 text-sm leading-7 text-[#94a3b8]">
                      Keep the early product flow understandable for founders, consultants, and
                      operations leaders who are building toward a repeatable process.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="outcomes" className="bg-[#0d1526]/60">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-18 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
            <div className="rounded-3xl border border-white/10 bg-[#0d1526] p-8">
              <div className="flex items-center gap-3">
                <Building2 className="h-6 w-6 text-[#6ea8ff]" />
                <h2 className="text-2xl font-semibold text-white">Why this landing page matters</h2>
              </div>
              <p className="mt-4 text-[#94a3b8]">
                Before investing in auth, billing, and document generation, you want proof that the
                app can render the right brand, message, and visual direction in the browser.
              </p>
              <div className="mt-6 space-y-4">
                {outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6ea8ff]" />
                    <p className="text-sm leading-7 text-[#dbe7ff]">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#0066ff]/20 bg-gradient-to-br from-[#0f1930] to-[#0d1526] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#6ea8ff]">
                Ready for the next build step
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-white">
                If this page renders correctly, the repo is ready for Phase 1 scaffolding.
              </h2>
              <p className="mt-4 text-[#94a3b8]">
                From here, the next logical move is to expand the existing Next.js app into the
                broader Veridat SaaS structure instead of starting from scratch.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Button asChild size="lg" className="bg-[#0066ff] text-white hover:bg-[#0052cc]">
                  <Link href="/signup">
                    Continue to signup
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="justify-start px-0 text-[#c7dcff] hover:bg-transparent hover:text-white"
                >
                  <Link href="/login">Open existing login flow</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 text-sm text-[#94a3b8] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0066ff]/30 bg-[#0066ff]/10">
              <ShieldCheck className="h-5 w-5 text-[#6ea8ff]" />
            </div>
            <div>
              <p className="font-medium text-white">Veridat by Compliance Core</p>
              <p>CMMC workflow software for defense contractors.</p>
            </div>
          </div>
          <p>&copy; {new Date().getFullYear()} Compliance Core. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-3xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-[#94a3b8]">{label}</p>
    </div>
  )
}

function ProgressRow({ label, progress }: { label: string; progress: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101a2e] p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-medium text-white">{label}</p>
          <p className="mt-1 text-sm text-[#94a3b8]">{progress}</p>
        </div>
        <div className="h-2 w-24 rounded-full bg-white/10">
          <div className="h-2 rounded-full bg-[#0066ff]" style={{ width: '65%' }} />
        </div>
      </div>
    </div>
  )
}

function InsightCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101a2e] p-4">
      <div className="mb-3">{icon}</div>
      <p className="font-medium text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-[#94a3b8]">{description}</p>
    </div>
  )
}
