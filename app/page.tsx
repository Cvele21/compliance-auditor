import Link from 'next/link'
import { Shield, CheckCircle, FileText, BarChart3, ArrowRight, Zap, Lock, Users } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-navy-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-electric-500 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Veridat</span>
            <span className="hidden sm:inline text-xs text-muted-foreground ml-2">by Compliance Core</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-muted-foreground hover:text-white transition-colors px-4 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="text-sm font-medium bg-electric-500 hover:bg-electric-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-electric-500/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 text-electric-500 text-sm font-medium mb-8">
            <Zap className="w-4 h-4" />
            CMMC Level 2 Compliance Made Simple
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight">
            Generate Audit-Ready{' '}
            <span className="text-electric-500">SSP & POA&M</span>{' '}
            Documents in Minutes
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Veridat walks defense contractors through a plain-English CMMC assessment
            and automatically generates the compliance documents you need for certification.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/signup"
              className="flex items-center gap-2 bg-electric-500 hover:bg-electric-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors text-lg"
            >
              Start Free Assessment
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="#features"
              className="text-muted-foreground hover:text-white px-8 py-3 rounded-lg font-medium border border-border hover:border-white/20 transition-colors"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Everything You Need for CMMC Compliance
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              From assessment to documentation, Veridat handles the entire compliance workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: CheckCircle,
                title: 'Plain-English Assessment',
                description: 'Answer simple yes/no questions instead of decoding NIST jargon. We map your answers to all 110 controls.',
              },
              {
                icon: FileText,
                title: 'Auto-Generated SSP',
                description: 'Get a professionally formatted System Security Plan that assessors actually accept. PDF-ready.',
              },
              {
                icon: BarChart3,
                title: 'Gap Analysis & POA&M',
                description: 'Instantly identify compliance gaps with a prioritized Plan of Action & Milestones.',
              },
              {
                icon: Shield,
                title: 'NIST 800-171 Mapped',
                description: 'Every question maps directly to NIST SP 800-171 Rev 2 controls. Full traceability.',
              },
              {
                icon: Lock,
                title: 'Secure by Design',
                description: 'Your data is encrypted at rest and in transit. SOC 2 compliant infrastructure.',
              },
              {
                icon: Users,
                title: 'Agency Multi-Tenant',
                description: 'Manage multiple client organizations from a single dashboard with white-label exports.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="glass-card p-6 hover:border-electric-500/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-electric-500/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-electric-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-muted-foreground">Start with a free assessment. Upgrade when you&apos;re ready.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '$199',
                features: ['1 active assessment', '1 SSP download/month', 'Email support', 'Basic compliance dashboard'],
              },
              {
                name: 'Growth',
                price: '$399',
                popular: true,
                features: ['Unlimited assessments', 'Unlimited downloads', 'Gap tracker access', 'Priority email support', 'Assessment history'],
              },
              {
                name: 'Agency',
                price: '$799',
                features: ['Up to 10 client orgs', 'White-label PDFs', 'Priority support badge', 'Unlimited everything', 'Custom branding'],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`glass-card p-6 ${plan.popular ? 'border-electric-500 ring-1 ring-electric-500' : ''}`}
              >
                {plan.popular && (
                  <div className="text-xs font-semibold text-electric-500 uppercase tracking-wider mb-2">Most Popular</div>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-electric-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/signup"
                  className={`mt-6 block text-center py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    plan.popular
                      ? 'bg-electric-500 hover:bg-electric-600 text-white'
                      : 'border border-border hover:border-white/20 text-white'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to Get CMMC Certified?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join defense contractors who use Veridat to streamline their compliance documentation.
          </p>
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-2 mt-8 bg-electric-500 hover:bg-electric-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors text-lg"
          >
            Start Your Free Assessment
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-electric-500 rounded flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-white">Veridat</span>
            <span className="text-xs text-muted-foreground">by Compliance Core</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Compliance Core. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
