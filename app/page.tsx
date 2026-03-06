import Link from 'next/link'
import { Shield, CheckCircle, DollarSign, Clock, AlertTriangle } from 'lucide-react'

export default function VeridatLandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-[#f5f8ff]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0f1e]/90 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between max-w-[1160px]">
          <Link href="/" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/45 to-blue-500/15 border border-blue-500/50 flex items-center justify-center text-[#dcebff]">
              <Shield className="h-4 w-4" />
            </span>
            <div>
              <span className="font-extrabold text-lg tracking-tight block">Veridat</span>
              <span className="text-[#94a3b8] text-sm">by Compliance Core</span>
            </div>
          </Link>
          <nav className="flex items-center gap-5">
            <Link href="#features" className="text-[#d4deff] font-medium hover:text-white transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-[#d4deff] font-medium hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="#about" className="text-[#d4deff] font-medium hover:text-white transition-colors">
              About
            </Link>
          </nav>
          <Link
            href="/auth/signup"
            className="rounded-full px-5 py-2.5 font-semibold bg-gradient-to-br from-[#0066ff] to-[#1a7aff] text-white shadow-[0_14px_26px_rgba(0,102,255,0.3)] hover:-translate-y-0.5 transition-all"
          >
            Join Waitlist
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="pt-24 pb-16 px-4 relative overflow-hidden">
          <div className="absolute top-5 -right-20 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl opacity-40" />
          <div className="absolute bottom-6 -left-20 w-52 h-52 rounded-full bg-blue-500/15 blur-2xl opacity-40" />
          <div className="container mx-auto max-w-[900px] text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/55 bg-blue-500/15 text-[#dceaff] text-sm font-semibold mb-4">
              <CheckCircle className="h-4 w-4" /> CMMC Level 2 Ready
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4">
              Stop Paying Consultants $30,000 to Write Your SSP
            </h1>
            <p className="text-lg md:text-xl text-[#94a3b8] max-w-3xl mx-auto mb-8">
              Veridat generates your complete System Security Plan and POA&M documents automatically
              — audit-ready in hours, not months.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <Link
                href="/auth/signup"
                className="rounded-full px-6 py-3 font-semibold bg-gradient-to-br from-[#0066ff] to-[#1a7aff] text-white shadow-[0_14px_26px_rgba(0,102,255,0.3)] hover:-translate-y-0.5 transition-all"
              >
                Join the Waitlist
              </Link>
              <Link
                href="#solution"
                className="rounded-full px-6 py-3 font-semibold border border-white/30 text-[#dce6ff] hover:border-white/60 hover:bg-white/5 transition-all"
              >
                See How It Works
              </Link>
            </div>
            <div className="inline-flex px-4 py-2 rounded-full border border-white/12 bg-white/5 text-[#c5d4ff] text-sm">
              Built for NIST 800-171 · CMMC Level 2 · DoD Contractors
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-[1160px]">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              The CMMC Compliance Nightmare Is Real
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <article className="rounded-2xl border border-white/12 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 shadow-xl min-h-[170px]">
                <DollarSign className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/40 flex items-center justify-center text-[#d3e4ff] mb-4 p-2" />
                <p className="text-[#d5def7]">Consultants charge $15K–$50K just to write your SSP</p>
              </article>
              <article className="rounded-2xl border border-white/12 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 shadow-xl min-h-[170px]">
                <Clock className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/40 flex items-center justify-center text-[#d3e4ff] mb-4 p-2" />
                <p className="text-[#d5def7]">Documentation takes 3–6 months with manual processes</p>
              </article>
              <article className="rounded-2xl border border-white/12 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 shadow-xl min-h-[170px]">
                <AlertTriangle className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/40 flex items-center justify-center text-[#d3e4ff] mb-4 p-2" />
                <p className="text-[#d5def7]">One missing control can disqualify you from DoD contracts</p>
              </article>
            </div>
          </div>
        </section>

        {/* Solution */}
        <section id="solution" className="py-20 px-4 bg-gradient-to-b from-blue-500/10 to-transparent border-y border-white/5">
          <div className="container mx-auto max-w-[1160px]">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              Veridat Does It Differently
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <article className="rounded-2xl border border-white/12 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 shadow-xl">
                <div className="w-9 h-9 rounded-full bg-[#0066ff] text-white font-bold flex items-center justify-center mb-4 shadow-[0_8px_18px_rgba(0,102,255,0.35)]">
                  1
                </div>
                <h3 className="font-semibold mb-2">Answer Simple Questions</h3>
                <p className="text-[#94a3b8] text-sm">Plain-English interview, no compliance jargon.</p>
              </article>
              <article className="rounded-2xl border border-white/12 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 shadow-xl">
                <div className="w-9 h-9 rounded-full bg-[#0066ff] text-white font-bold flex items-center justify-center mb-4 shadow-[0_8px_18px_rgba(0,102,255,0.35)]">
                  2
                </div>
                <h3 className="font-semibold mb-2">AI Maps Your Controls</h3>
                <p className="text-[#94a3b8] text-sm">Automatically maps answers to all 110 NIST 800-171 requirements.</p>
              </article>
              <article className="rounded-2xl border border-white/12 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 shadow-xl">
                <div className="w-9 h-9 rounded-full bg-[#0066ff] text-white font-bold flex items-center justify-center mb-4 shadow-[0_8px_18px_rgba(0,102,255,0.35)]">
                  3
                </div>
                <h3 className="font-semibold mb-2">Download Audit-Ready Docs</h3>
                <p className="text-[#94a3b8] text-sm">Professional SSP and POA&M generated instantly.</p>
              </article>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4">
          <div className="container mx-auto max-w-[900px] text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Early Access — Founding Member Pricing Available
            </h2>
            <p className="text-[#c6d6ff] mb-6">
              Join 100+ defense contractors already on the waitlist. Lock in 50% off your first year.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/auth/signup"
                className="rounded-full px-8 py-4 font-semibold bg-gradient-to-br from-[#0066ff] to-[#1a7aff] text-white shadow-[0_14px_26px_rgba(0,102,255,0.3)] hover:-translate-y-0.5 transition-all"
              >
                Claim My Spot
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-4 text-sm text-[#d2deff]">
              <span className="px-3 py-1.5 rounded-full border border-white/12 bg-white/5">No credit card required</span>
              <span className="px-3 py-1.5 rounded-full border border-white/12 bg-white/5">Cancel anytime</span>
              <span className="px-3 py-1.5 rounded-full border border-white/12 bg-white/5">SOC 2 in progress</span>
            </div>
          </div>
        </section>
      </main>

      <footer id="about" className="border-t border-white/10 bg-[#080d1a]/90 py-8 px-4">
        <div className="container mx-auto max-w-[1160px]">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-[#dcebff]" />
              <div>
                <span className="font-extrabold block">Veridat</span>
                <span className="text-[#94a3b8] text-sm">by Compliance Core</span>
              </div>
            </div>
            <p className="text-[#94a3b8] text-sm">
              Making CMMC compliance accessible for every defense contractor
            </p>
          </div>
          <div className="pt-4 border-t border-white/10 text-[#8ea2d1] text-sm">
            © 2026 Compliance Core LLC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
