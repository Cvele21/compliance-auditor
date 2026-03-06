import Link from 'next/link'
import { Shield, CheckCircle, FileText, BarChart3, ArrowRight, Lock, Zap, Users, ClipboardCheck } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b border-navy-border bg-navy/90 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-electric" />
            <span className="text-lg font-bold text-white">Veridat</span>
            <span className="text-xs text-muted-foreground ml-1">by Compliance Core</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-white transition-colors">
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="rounded-lg bg-electric px-4 py-2 text-sm font-medium text-white hover:bg-electric-hover transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-electric/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-4 py-1.5 text-sm text-electric mb-8">
            <Lock className="h-3.5 w-3.5" />
            CMMC Level 2 Compliance Platform
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto">
            Get CMMC Compliant
            <span className="text-electric"> in Days,</span>
            <br />Not Months
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Veridat walks defense contractors through every NIST 800-171 control with plain English questions,
            then generates your audit-ready System Security Plan automatically.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/signup"
              className="flex items-center gap-2 rounded-lg bg-electric px-6 py-3 text-base font-semibold text-white hover:bg-electric-hover transition-colors"
            >
              Start Free Assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#features"
              className="rounded-lg border border-navy-border px-6 py-3 text-base font-medium text-muted-foreground hover:bg-navy-light hover:text-white transition-colors"
            >
              See How It Works
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            No credit card required &middot; 110 NIST 800-171 controls covered
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 border-t border-navy-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">The Problem with CMMC Compliance</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Defense contractors spend months and tens of thousands of dollars on consultants,
              only to end up with incomplete documentation and uncertain audit readiness.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: '$50K+ Consulting Fees', desc: 'Traditional CMMC consultants charge $50,000-$200,000 for compliance assessments and documentation.' },
              { title: '6-12 Month Timelines', desc: 'Manual assessment and SSP creation takes months, putting your DoD contracts at risk.' },
              { title: 'Complex NIST Language', desc: '110 technical controls written in jargon that most business owners cannot interpret without help.' },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-navy-border bg-card p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 border-t border-navy-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">How Veridat Works</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Three steps from zero to audit-ready. No NIST expertise required.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ClipboardCheck,
                step: '01',
                title: 'Answer Plain English Questions',
                desc: 'Our questionnaire translates all 110 NIST 800-171 controls into simple yes/no questions anyone can answer.',
              },
              {
                icon: BarChart3,
                step: '02',
                title: 'Get Your Compliance Score',
                desc: 'See exactly where you stand across all 14 control families with actionable gap analysis.',
              },
              {
                icon: FileText,
                step: '03',
                title: 'Download Your SSP',
                desc: 'Generate a professionally formatted, audit-ready System Security Plan document in one click.',
              },
            ].map((item) => (
              <div key={item.step} className="rounded-lg border border-navy-border bg-card p-8 hover:border-electric/30 transition-colors group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric/10 text-electric group-hover:bg-electric/20 transition-colors">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-mono text-electric">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 border-t border-navy-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-muted-foreground">A fraction of what consultants charge. Cancel anytime.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '$199',
                desc: 'For individual contractors',
                features: ['1 active assessment', '1 SSP download/month', 'Compliance dashboard', 'Email support'],
                cta: 'Start with Starter',
                popular: false,
              },
              {
                name: 'Growth',
                price: '$399',
                desc: 'For growing defense businesses',
                features: ['Unlimited assessments', 'Unlimited SSP downloads', 'Gap tracker & remediation', 'POA&M generation', 'Priority support'],
                cta: 'Start with Growth',
                popular: true,
              },
              {
                name: 'Agency',
                price: '$799',
                desc: 'For MSPs & compliance consultants',
                features: ['Up to 10 client orgs', 'White-label PDF exports', 'Unlimited everything', 'Priority support badge', 'Dedicated account manager'],
                cta: 'Start with Agency',
                popular: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-lg border p-8 ${plan.popular ? 'border-electric bg-electric/5 relative' : 'border-navy-border bg-card'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-electric px-3 py-0.5 text-xs font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.desc}</p>
                <div className="mt-6 mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-electric flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/signup"
                  className={`block text-center rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    plan.popular
                      ? 'bg-electric text-white hover:bg-electric-hover'
                      : 'border border-navy-border text-white hover:bg-navy-light'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-navy-border">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-lg border border-electric/30 bg-electric/5 p-12">
            <Zap className="h-10 w-10 text-electric mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-3">Ready to Get CMMC Compliant?</h2>
            <p className="text-muted-foreground mb-8">
              Join defense contractors who have streamlined their compliance process with Veridat.
            </p>
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 rounded-lg bg-electric px-6 py-3 text-base font-semibold text-white hover:bg-electric-hover transition-colors"
            >
              Start Your Free Assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-border py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-electric" />
              <span className="text-sm font-semibold text-white">Veridat</span>
              <span className="text-xs text-muted-foreground">by Compliance Core</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-white transition-colors">Contact</Link>
            </div>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Compliance Core Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
