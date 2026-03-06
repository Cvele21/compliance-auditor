import Link from 'next/link'
import { Shield, CheckCircle2, ArrowRight, Zap, FileText, BarChart3, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0f1e', color: '#f1f5f9' }}>
      {/* Nav */}
      <nav className="border-b px-6 py-4 flex items-center justify-between max-w-7xl mx-auto"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0066ff' }}>
            <Shield className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-white text-lg">Veridat</span>
          <span className="text-xs px-2 py-0.5 rounded-full ml-1" style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#0066ff' }}>
            by Compliance Core
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth/login">
            <Button variant="ghost" style={{ color: '#94a3b8' }}>Sign In</Button>
          </Link>
          <Link href="/auth/signup">
            <Button style={{ backgroundColor: '#0066ff' }} className="font-semibold">Get Started Free</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,102,255,0.15) 0%, transparent 70%)' }}
        />
        <div className="relative">
          <div
            className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border mb-6"
            style={{ backgroundColor: 'rgba(0,102,255,0.1)', borderColor: 'rgba(0,102,255,0.3)', color: '#60a5fa' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            CMMC Level 2 · NIST 800-171 Rev 2 Compliant
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight mb-6">
            CMMC Compliance<br />
            <span style={{ color: '#0066ff' }}>Without the Complexity</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-10" style={{ color: '#94a3b8' }}>
            Veridat guides defense contractors through CMMC Level 2 compliance with a plain-English
            questionnaire, automated SSP generation, and audit-ready documentation — in hours, not months.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button
                size="lg"
                className="font-semibold h-12 px-8 text-base"
                style={{ backgroundColor: '#0066ff' }}
              >
                Start Free Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base border"
                style={{ borderColor: 'rgba(255,255,255,0.15)', color: '#94a3b8' }}
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: ClipboardListIcon,
              title: 'Plain English Assessment',
              desc: '14-domain CMMC questionnaire in plain English. No acronym confusion, no compliance jargon.',
              color: '#0066ff',
            },
            {
              icon: FileText,
              title: 'Auto-Generated SSP',
              desc: 'Your answers instantly produce an audit-ready System Security Plan mapped to all 110 controls.',
              color: '#22c55e',
            },
            {
              icon: BarChart3,
              title: 'Gap Tracking',
              desc: 'See exactly which controls are failing and get prioritized remediation guidance.',
              color: '#eab308',
            },
            {
              icon: Lock,
              title: 'POA&M Generation',
              desc: 'Automatically generate your Plan of Action & Milestones for every identified gap.',
              color: '#a855f7',
            },
            {
              icon: Zap,
              title: 'Instant Scoring',
              desc: 'Real-time compliance score against all 110 NIST 800-171 Rev 2 requirements.',
              color: '#0066ff',
            },
            {
              icon: Shield,
              title: 'Audit Ready',
              desc: 'Documents formatted for C3PAO assessors and DoD contracting officer review.',
              color: '#22c55e',
            },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="rounded-xl border p-6"
              style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: `${color}18` }}
              >
                <Icon className="h-5 w-5" style={{ color }} />
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm" style={{ color: '#94a3b8' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-4">Simple, Transparent Pricing</h2>
        <p className="text-center mb-12" style={{ color: '#94a3b8' }}>
          Start free, upgrade when you need more
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { name: 'Starter', price: 199, features: ['1 active assessment', '1 SSP/month', 'Email support'], color: '#94a3b8' },
            { name: 'Growth', price: 399, features: ['Unlimited assessments', 'Unlimited downloads', 'Gap tracker', 'POA&M generation'], color: '#0066ff', popular: true },
            { name: 'Agency', price: 799, features: ['10 client orgs', 'White-label PDFs', 'Priority support', 'All Growth features'], color: '#a855f7' },
          ].map(plan => (
            <div
              key={plan.name}
              className="rounded-xl border p-6 flex flex-col relative"
              style={{ backgroundColor: '#0d1526', borderColor: plan.popular ? 'rgba(0,102,255,0.3)' : 'rgba(255,255,255,0.08)' }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full"
                  style={{ backgroundColor: '#0066ff', color: '#fff' }}>
                  Most Popular
                </div>
              )}
              <p className="font-bold text-white text-lg mb-1">{plan.name}</p>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-bold text-white">${plan.price}</span>
                <span className="text-sm" style={{ color: '#64748b' }}>/mo</span>
              </div>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: '#94a3b8' }}>
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: plan.color }} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup">
                <Button className="w-full font-semibold" style={{ backgroundColor: plan.popular ? '#0066ff' : 'rgba(255,255,255,0.06)', color: plan.popular ? '#fff' : '#94a3b8' }}>
                  Get Started
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-8" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundColor: '#0066ff' }}>
              <Shield className="h-3 w-3 text-white" />
            </div>
            <span className="text-sm font-medium text-white">Veridat</span>
            <span className="text-xs" style={{ color: '#475569' }}>by Compliance Core</span>
          </div>
          <p className="text-xs" style={{ color: '#475569' }}>
            © 2024 Compliance Core LLC. CMMC Level 2 · NIST SP 800-171 Rev 2
          </p>
        </div>
      </footer>
    </div>
  )
}

function ClipboardListIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  )
}
