import Link from 'next/link'
import { Shield, CheckCircle, FileText, BarChart3, ArrowRight, Lock, Zap, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-50 nav-blur bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-white">Veridat</span>
              <span className="text-xs text-muted-foreground ml-1 hidden sm:inline">by Compliance Core</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-white transition-colors">Pricing</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-white transition-colors">How It Works</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-primary hover:bg-primary/90">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" style={{ backgroundPosition: '50% 0%', backgroundSize: '800px 600px' }} />
        <div className="relative container mx-auto px-4 pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-primary font-medium">CMMC Level 2 Compliance Platform</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            CMMC Compliance,<br />
            <span className="text-gradient">Simplified.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Purpose-built for defense contractors. Complete your CMMC Level 2 assessment, 
            auto-generate your System Security Plan, and track all 110 controls — in one platform.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/signup">
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 gap-2">
                Start Free Assessment <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-border text-white hover:bg-muted px-8">
                Sign In
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-6">No credit card required · Free assessment · Cancel anytime</p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y border-border bg-card/30 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            {[
              { value: '110', label: 'NIST 800-171 Controls' },
              { value: '14', label: 'Control Families' },
              { value: '< 2hrs', label: 'Average Assessment Time' },
              { value: '100%', label: 'CMMC Level 2 Coverage' },
            ].map((stat) => (
              <div key={stat.label} className="px-6">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">From Confusion to Compliant in 3 Steps</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">No compliance expertise required. We guide you through plain-English questions and do the heavy lifting.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              icon: <FileText className="h-6 w-6 text-primary" />,
              title: 'Answer Plain-English Questions',
              desc: 'Our guided assessment walks you through all 14 CMMC control families using simple yes/no questions — no compliance jargon.',
            },
            {
              step: '02',
              icon: <BarChart3 className="h-6 w-6 text-primary" />,
              title: 'Get Your Compliance Score',
              desc: 'Instantly see your score out of 110 controls, identify your gaps, and understand exactly what needs to be fixed.',
            },
            {
              step: '03',
              icon: <Shield className="h-6 w-6 text-primary" />,
              title: 'Download Your SSP',
              desc: 'Auto-generate a professionally formatted System Security Plan ready for your CMMC assessor — in minutes, not months.',
            },
          ].map((item) => (
            <div key={item.step} className="relative bg-card border border-border rounded-lg p-6 hover:card-glow transition-all">
              <div className="text-6xl font-black text-primary/10 absolute top-4 right-4">{item.step}</div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-card/20 border-y border-border py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Everything You Need for CMMC Level 2</h2>
            <p className="text-muted-foreground">Built specifically for defense contractors pursuing CMMC certification.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <CheckCircle className="h-5 w-5 text-primary" />, title: 'Guided Assessment', desc: '110 controls across 14 families, mapped to NIST SP 800-171 Rev 2.' },
              { icon: <FileText className="h-5 w-5 text-primary" />, title: 'Auto-Generated SSP', desc: 'Professional System Security Plan generated from your assessment answers.' },
              { icon: <BarChart3 className="h-5 w-5 text-primary" />, title: 'POA&M Tracking', desc: 'Automatically identify gaps and create your Plan of Action & Milestones.' },
              { icon: <Lock className="h-5 w-5 text-primary" />, title: 'Secure & Private', desc: 'Your CUI data never leaves your control. SOC 2 compliant infrastructure.' },
              { icon: <Zap className="h-5 w-5 text-primary" />, title: 'Evidence Linking', desc: 'Attach evidence and policy documents to each control directly.' },
              { icon: <Users className="h-5 w-5 text-primary" />, title: 'Multi-User Teams', desc: 'Collaborate with your team and external consultants on assessments.' },
            ].map((feature) => (
              <div key={feature.title} className="flex gap-4 p-5 bg-card border border-border rounded-lg hover:border-primary/30 transition-colors">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground">Start free. Scale as you grow.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              name: 'Starter',
              price: '$199',
              period: '/month',
              desc: 'Perfect for small contractors getting started with CMMC.',
              features: ['1 active assessment', '1 SSP download/month', 'CMMC Level 2 questionnaire', 'Compliance score tracking', 'Email support'],
              cta: 'Get Started',
              popular: false,
            },
            {
              name: 'Growth',
              price: '$399',
              period: '/month',
              desc: 'For contractors actively pursuing CMMC certification.',
              features: ['Unlimited assessments', 'Unlimited SSP downloads', 'POA&M gap tracker', 'Evidence management', 'Priority support'],
              cta: 'Most Popular',
              popular: true,
            },
            {
              name: 'Agency',
              price: '$799',
              period: '/month',
              desc: 'For consultants managing multiple client organizations.',
              features: ['Up to 10 client organizations', 'White-label PDF reports', 'Client portal access', 'Dedicated account manager', '24/7 priority support'],
              cta: 'Contact Sales',
              popular: false,
            },
          ].map((plan) => (
            <div key={plan.name} className={`relative bg-card border rounded-lg p-6 flex flex-col ${plan.popular ? 'border-primary card-glow' : 'border-border'}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-muted-foreground mb-1">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.desc}</p>
              </div>
              <ul className="space-y-3 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup">
                <Button className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : 'variant-outline border-border'}`} variant={plan.popular ? 'default' : 'outline'}>
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary/10 border-y border-primary/20 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get CMMC Compliant?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Start your free assessment today. No compliance expertise required — just answer our plain-English questions.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-10 gap-2">
              Start Free Assessment <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-white">Veridat</span>
              <span className="text-muted-foreground text-sm">by Compliance Core</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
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
