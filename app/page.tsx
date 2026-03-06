import Link from 'next/link'
import { ShieldCheck, ClipboardList, FileText, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    title: 'Plain-English Assessment',
    description: 'Guide teams through CMMC controls with clear Yes/No/Partial workflows.',
    icon: ClipboardList,
  },
  {
    title: 'Automated SSP + POA&M',
    description: 'Generate audit-ready documents without spending months on manual templates.',
    icon: FileText,
  },
  {
    title: 'AI-Powered Gap Insights',
    description: 'See high-priority control gaps and next remediation actions in one place.',
    icon: Sparkles,
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1e]/90 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-[#0066ff]" />
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-wide">Veridat</p>
              <p className="text-xs text-[#94a3b8]">by Compliance Core</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" className="text-slate-200 hover:bg-white/10 hover:text-white">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-[#0066ff] text-white hover:bg-[#1a7aff]">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="container py-20 text-center md:py-28">
          <p className="mb-4 inline-flex rounded-full border border-[#0066ff]/50 bg-[#0066ff]/15 px-3 py-1 text-xs font-semibold text-blue-100">
            CMMC Level 2 Platform
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Stop Paying Consultants $30,000 to Build Your SSP
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-[#94a3b8] md:text-lg">
            Veridat helps defense contractors complete CMMC assessments and generate audit-ready
            compliance documents in hours, not months.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/signup">
              <Button size="lg" className="bg-[#0066ff] text-white hover:bg-[#1a7aff]">
                Join Early Access
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 bg-transparent text-white hover:bg-white/10"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </section>

        <section className="container pb-20 md:pb-28">
          <h2 className="mb-8 text-center text-2xl font-semibold md:text-3xl">
            Built for NIST 800-171 Workflows
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <article
                  key={feature.title}
                  className="rounded-lg border border-white/10 bg-[#0d1526] p-6 shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
                >
                  <Icon className="mb-4 h-8 w-8 text-[#0066ff]" />
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-[#94a3b8]">{feature.description}</p>
                </article>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
