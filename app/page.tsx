import Link from 'next/link'
import { Shield, FileCheck, BarChart3, Zap, ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-navy-border bg-navy/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-electric rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Veridat</span>
            <span className="text-xs text-muted-foreground ml-1">by Compliance Core</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-electric/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-20 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric/10 border border-electric/20 text-electric text-sm mb-8">
            <Shield className="h-4 w-4" />
            CMMC Level 2 Compliance Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
            Get CMMC Ready<br />In Weeks, Not Months
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Veridat automates your CMMC Level 2 compliance assessment, generates audit-ready
            SSP and POA&M documents, and tracks your gaps — all in one platform built for defense contractors.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/signup">
              <Button size="lg" className="gap-2 text-base px-8 py-6">
                Start Free Assessment <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="gap-2 text-base px-8 py-6">
                See How It Works
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need for CMMC Compliance</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From assessment to certification-ready documentation, Veridat handles the heavy lifting.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: FileCheck,
              title: 'Plain English Assessment',
              description: 'Answer simple yes/no questions instead of deciphering NIST jargon. Our questionnaire maps directly to all 110 NIST 800-171 controls.',
            },
            {
              icon: BarChart3,
              title: 'Compliance Scoring',
              description: 'Get an instant compliance score across all 14 control families. See exactly where you stand and what needs fixing.',
            },
            {
              icon: Shield,
              title: 'SSP Generation',
              description: 'Automatically generate a professionally formatted System Security Plan ready for your CMMC assessor.',
            },
            {
              icon: Zap,
              title: 'Gap Tracking',
              description: 'Every "No" answer becomes a tracked gap with remediation guidance, responsible parties, and target dates.',
            },
            {
              icon: FileCheck,
              title: 'POA&M Documents',
              description: 'Plan of Action & Milestones generated automatically from your assessment gaps with actionable remediation steps.',
            },
            {
              icon: BarChart3,
              title: 'Progress Dashboard',
              description: 'Track your compliance journey with real-time dashboards showing scores, completed controls, and open gaps.',
            },
          ].map((feature, i) => (
            <div key={i} className="glass-card p-6 hover:border-electric/30 transition-colors">
              <div className="w-10 h-10 bg-electric/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-5 w-5 text-electric" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground text-lg">Choose the plan that fits your organization.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              name: 'Starter',
              price: '$199',
              description: 'For individual contractors',
              features: ['1 active assessment', '1 SSP download/month', 'Email support', 'Basic gap tracking'],
            },
            {
              name: 'Growth',
              price: '$399',
              description: 'For growing defense companies',
              features: ['Unlimited assessments', 'Unlimited downloads', 'Gap tracker access', 'Priority support', 'Monthly compliance reports'],
              popular: true,
            },
            {
              name: 'Agency',
              price: '$799',
              description: 'For compliance consultants',
              features: ['Up to 10 clients', 'White-label PDFs', 'Priority support badge', 'Unlimited everything', 'Custom branding', 'Dedicated account manager'],
            },
          ].map((plan, i) => (
            <div key={i} className={`glass-card p-8 relative ${plan.popular ? 'border-electric ring-1 ring-electric' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-electric text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mt-1">{plan.description}</p>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-electric flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup">
                <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                  Get Started
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-navy-border bg-navy-light">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-electric rounded flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold">Veridat</span>
              <span className="text-xs text-muted-foreground">by Compliance Core</span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Compliance Core. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
