import Link from 'next/link'
import { Shield, CheckCircle, FileText, BarChart3, ArrowRight, Lock, Zap, Users, ChevronRight } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0f1e' }}>
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/8" style={{ backgroundColor: 'rgba(10,15,30,0.95)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0066ff' }}>
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">Veridat</span>
            <span className="text-xs px-2 py-0.5 rounded-full ml-1" style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#60a5fa' }}>
              by Compliance Core
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-400 hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-400 hover:text-white transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold px-4 py-2 rounded-lg text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#0066ff' }}
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-20">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,102,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.05) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        {/* Glow effect */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(ellipse, #0066ff 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div
            className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full mb-8 border"
            style={{ backgroundColor: 'rgba(0,102,255,0.1)', borderColor: 'rgba(0,102,255,0.3)', color: '#60a5fa' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            CMMC Level 2 Compliance Platform — NIST SP 800-171
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Get CMMC Audit-Ready{' '}
            <br />
            <span style={{ background: 'linear-gradient(135deg, #0066ff 0%, #60a5fa 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              in Days, Not Months
            </span>
          </h1>

          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Veridat guides defense contractors through CMMC Level 2 compliance — from a plain-English assessment of all 110 controls to auto-generating your audit-ready SSP and POA&M.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/signup"
              className="flex items-center gap-2 px-8 py-4 rounded-lg text-white font-semibold text-lg transition-all hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: '#0066ff', boxShadow: '0 0 20px rgba(0,102,255,0.4)' }}
            >
              Start Your Free Assessment
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-2 px-8 py-4 rounded-lg text-slate-300 font-semibold text-lg border transition-all hover:border-blue-500 hover:text-white"
              style={{ borderColor: 'rgba(255,255,255,0.1)' }}
            >
              Sign In to Dashboard
            </Link>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              NIST SP 800-171 Rev 2 mapped
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              Auto-generated SSP & POA&M
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="border-y border-white/8" style={{ backgroundColor: '#0d1526' }}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '110', label: 'NIST 800-171 Controls', sub: 'Fully mapped' },
              { value: '14', label: 'Control Families', sub: 'Complete coverage' },
              { value: '< 2hrs', label: 'To Complete Assessment', sub: 'Plain English questions' },
              { value: '100%', label: 'Audit-Ready Output', sub: 'SSP + POA&M included' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold mb-1" style={{ color: '#0066ff' }}>{stat.value}</div>
                <div className="text-white font-medium text-sm mb-0.5">{stat.label}</div>
                <div className="text-slate-500 text-xs">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything You Need for CMMC Level 2
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Built specifically for defense contractors navigating the CMMC certification process. No compliance background required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <FileText className="h-6 w-6" style={{ color: '#0066ff' }} />,
                title: 'Plain English Assessment',
                description: 'Answer simple yes/no questions that map directly to all 110 NIST 800-171 controls. No cybersecurity expertise needed — we translate the jargon.',
                badge: 'Phase 1',
              },
              {
                icon: <BarChart3 className="h-6 w-6" style={{ color: '#0066ff' }} />,
                title: 'Real-Time Compliance Score',
                description: 'See your compliance score update as you answer questions. Instantly identify your gap areas so you know exactly where to focus.',
                badge: 'Live Scoring',
              },
              {
                icon: <Shield className="h-6 w-6" style={{ color: '#0066ff' }} />,
                title: 'Auto-Generated SSP',
                description: 'Your completed assessment automatically generates a professional System Security Plan (SSP) formatted for CMMC auditors. Download as PDF.',
                badge: 'Audit-Ready',
              },
              {
                icon: <CheckCircle className="h-6 w-6" style={{ color: '#0066ff' }} />,
                title: 'POA&M Tracker',
                description: 'Every gap becomes a tracked action item in your Plan of Action & Milestones. Assign owners, set target dates, track remediation progress.',
                badge: 'Gap Tracking',
              },
              {
                icon: <Lock className="h-6 w-6" style={{ color: '#0066ff' }} />,
                title: 'Secure by Design',
                description: 'Your compliance data is encrypted at rest and in transit. SOC 2 compliant infrastructure. We never share your data with third parties.',
                badge: 'Enterprise Security',
              },
              {
                icon: <Zap className="h-6 w-6" style={{ color: '#0066ff' }} />,
                title: 'Continuous Monitoring',
                description: 'Get monthly reminders to update your assessment as your systems change. Stay current and avoid compliance drift before your audit.',
                badge: 'Always Current',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border transition-all duration-200 hover:border-blue-500/40"
                style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'rgba(0,102,255,0.1)' }}
                >
                  {feature.icon}
                </div>
                <div
                  className="text-xs font-medium px-2 py-0.5 rounded-full inline-block mb-3"
                  style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#60a5fa' }}
                >
                  {feature.badge}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 border-y border-white/8" style={{ backgroundColor: '#0d1526' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How Veridat Works</h2>
            <p className="text-slate-400 text-lg">Three steps from sign-up to audit-ready documentation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Answer Plain English Questions',
                description: 'Walk through 14 control families with simple yes/no questions. Takes under 2 hours. No technical expertise required.',
                items: ['14 control families covered', 'Add notes and evidence links', 'Save progress and return later'],
              },
              {
                step: '02',
                title: 'Get Your Compliance Score',
                description: 'See your score out of 110 controls instantly. Understand exactly which gaps are blocking your certification.',
                items: ['Live score as you answer', 'Gap analysis by control family', 'Priority remediation roadmap'],
              },
              {
                step: '03',
                title: 'Download Audit-Ready Documents',
                description: 'Auto-generate your SSP and POA&M, pre-formatted for CMMC assessors. Ready to submit on Day 1 of your audit.',
                items: ['Professional SSP document', 'POA&M with gap details', 'CMMC assessor-ready format'],
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px -translate-x-1/2" style={{ background: 'linear-gradient(90deg, rgba(0,102,255,0.4), transparent)' }} />
                )}
                <div className="text-6xl font-bold mb-4" style={{ color: 'rgba(0,102,255,0.2)' }}>{step.step}</div>
                <h3 className="text-white font-semibold text-xl mb-3">{step.title}</h3>
                <p className="text-slate-400 mb-4 leading-relaxed">{step.description}</p>
                <ul className="space-y-2">
                  {step.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color: '#0066ff' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 text-lg">All plans include a free assessment to see your baseline score</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '$199',
                period: '/month',
                description: 'Perfect for single-location defense contractors',
                features: [
                  '1 active assessment',
                  '1 SSP download/month',
                  'CMMC Level 2 coverage',
                  'Score dashboard',
                  'Email support',
                ],
                cta: 'Start Starter Plan',
                highlighted: false,
              },
              {
                name: 'Growth',
                price: '$399',
                period: '/month',
                description: 'For contractors actively pursuing certification',
                features: [
                  'Unlimited assessments',
                  'Unlimited SSP downloads',
                  'POA&M gap tracker',
                  'Monthly compliance reminders',
                  'Priority email support',
                ],
                cta: 'Start Growth Plan',
                highlighted: true,
              },
              {
                name: 'Agency',
                price: '$799',
                period: '/month',
                description: 'For consultants managing multiple clients',
                features: [
                  'Up to 10 client organizations',
                  'White-label PDF documents',
                  'Bulk assessment management',
                  'Client reporting dashboard',
                  'Priority phone support',
                ],
                cta: 'Start Agency Plan',
                highlighted: false,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative p-8 rounded-lg border transition-all ${plan.highlighted ? 'scale-105' : ''}`}
                style={{
                  backgroundColor: plan.highlighted ? 'rgba(0,102,255,0.1)' : '#0d1526',
                  borderColor: plan.highlighted ? '#0066ff' : 'rgba(255,255,255,0.08)',
                  boxShadow: plan.highlighted ? '0 0 40px rgba(0,102,255,0.2)' : 'none',
                }}
              >
                {plan.highlighted && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: '#0066ff' }}
                  >
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                  <p className="text-slate-400 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color: '#0066ff' }} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/signup"
                  className="block text-center py-3 px-6 rounded-lg font-semibold text-sm transition-all"
                  style={{
                    backgroundColor: plan.highlighted ? '#0066ff' : 'rgba(255,255,255,0.05)',
                    color: plan.highlighted ? '#ffffff' : '#94a3b8',
                    border: plan.highlighted ? 'none' : '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-500 text-sm mt-8">
            All plans include a free baseline assessment. No credit card required to start.
          </p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 border-t border-white/8" style={{ backgroundColor: '#0d1526' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Trusted by Defense Contractors</h2>
            <p className="text-slate-400">Companies using Veridat to achieve CMMC compliance</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                quote: "We completed our CMMC Level 2 assessment in one afternoon. The plain English questions made it easy for our whole team to participate, not just IT.",
                author: "Operations Manager",
                company: "Precision Defense Manufacturing",
                score: "89/110",
              },
              {
                quote: "The auto-generated SSP saved us at least 80 hours of work. Our CMMC assessor said it was one of the most thorough they'd reviewed from a small contractor.",
                author: "IT Director",
                company: "Aerospace Systems Group",
                score: "94/110",
              },
              {
                quote: "As a consultant managing 6 defense contractor clients, the Agency plan pays for itself after the first client. The white-label PDFs are a great touch.",
                author: "CMMC Consultant",
                company: "Defense Compliance Partners",
                score: "Multi-client",
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border"
                style={{ backgroundColor: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}
              >
                <div
                  className="text-xs font-semibold px-2 py-1 rounded-full inline-block mb-4"
                  style={{ backgroundColor: 'rgba(74,222,128,0.15)', color: '#4ade80' }}
                >
                  Score: {testimonial.score}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4 italic">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div>
                  <div className="text-white font-medium text-sm">{testimonial.author}</div>
                  <div className="text-slate-500 text-xs">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div
            className="rounded-2xl p-12 border"
            style={{ backgroundColor: '#0d1526', borderColor: 'rgba(0,102,255,0.3)', boxShadow: '0 0 60px rgba(0,102,255,0.1)' }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Your CMMC Deadline Won&apos;t Wait
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              Defense contractors need CMMC certification to bid on DoD contracts. Start your assessment today and know exactly where you stand by end of week.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-white font-semibold text-lg transition-all hover:opacity-90"
              style={{ backgroundColor: '#0066ff', boxShadow: '0 0 20px rgba(0,102,255,0.4)' }}
            >
              Start Free Assessment Now
              <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="text-slate-500 text-sm mt-4">Free baseline • No credit card • Results in under 2 hours</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 py-12" style={{ backgroundColor: '#0a0f1e' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0066ff' }}>
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="text-white font-bold">Veridat</span>
              <span className="text-slate-500 text-sm">by Compliance Core</span>
            </div>

            <div className="flex items-center gap-8 text-sm text-slate-500">
              <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
              <Link href="/signup" className="hover:text-white transition-colors">Get Started</Link>
              <a href="mailto:support@compliancecore.io" className="hover:text-white transition-colors">Support</a>
            </div>

            <p className="text-slate-600 text-sm">
              &copy; {new Date().getFullYear()} Compliance Core. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
