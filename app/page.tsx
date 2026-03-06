import Link from 'next/link'
import { Shield, FileText, CheckCircle, ArrowRight, Zap, Lock, BarChart3 } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-electric-500" />
              <span className="text-xl font-bold text-white">Veridat</span>
              <span className="text-xs text-muted-foreground ml-1">by Compliance Core</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/auth/login" className="text-muted-foreground hover:text-white transition-colors">
                Sign In
              </Link>
              <Link href="/auth/signup" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/20 text-electric-400 text-sm mb-6">
            <Shield className="h-4 w-4" />
            CMMC Level 2 Compliance Platform
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Get CMMC Compliant<br />
            <span className="text-gradient">Without the Consultants</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Answer plain-English questions about your security practices. 
            Get an audit-ready System Security Plan generated automatically. 
            Built for defense contractors who need compliance now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup" className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2">
              Start Free Assessment <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="#features" className="btn-secondary text-lg px-8 py-3">
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Everything You Need for CMMC Compliance
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            From assessment to audit-ready documents, Veridat handles the entire compliance journey.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-6">
              <div className="h-12 w-12 rounded-lg bg-electric-500/10 flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-electric-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Plain-English Assessment</h3>
              <p className="text-muted-foreground">
                Answer simple Yes/No questions about your security practices. 
                No NIST jargon. We map your answers to all 110 controls automatically.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="h-12 w-12 rounded-lg bg-electric-500/10 flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-electric-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Auto-Generated SSP</h3>
              <p className="text-muted-foreground">
                Get a professionally formatted System Security Plan as a downloadable PDF. 
                Audit-ready. NIST 800-171 Rev 2 compliant.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="h-12 w-12 rounded-lg bg-electric-500/10 flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-electric-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Gap Tracking</h3>
              <p className="text-muted-foreground">
                See exactly which controls you&apos;re missing and get a POA&M 
                with remediation steps and target dates.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="h-12 w-12 rounded-lg bg-electric-500/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-electric-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Done in Hours, Not Months</h3>
              <p className="text-muted-foreground">
                Traditional compliance takes 6-12 months and $50K+ in consulting fees. 
                Veridat gets you there in a fraction of the time and cost.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="h-12 w-12 rounded-lg bg-electric-500/10 flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-electric-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Secure by Design</h3>
              <p className="text-muted-foreground">
                Your data is encrypted at rest and in transit. 
                We practice what we preach &mdash; our own infrastructure meets CMMC standards.
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="h-12 w-12 rounded-lg bg-electric-500/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-electric-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Continuous Monitoring</h3>
              <p className="text-muted-foreground">
                Compliance isn&apos;t one-and-done. Get monthly reminders, 
                score updates, and alerts when standards change.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground mb-12">
            Start free. Upgrade when you&apos;re ready to generate documents.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8">
              <h3 className="text-lg font-semibold text-white mb-1">Starter</h3>
              <div className="text-3xl font-bold text-white mb-1">$199<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <p className="text-muted-foreground text-sm mb-6">For small contractors</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> 1 active assessment
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> 1 SSP download/month
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> Email support
                </li>
              </ul>
              <Link href="/auth/signup" className="btn-secondary w-full block text-center">Get Started</Link>
            </div>

            <div className="glass-card p-8 border-electric-500/50 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-electric-500 text-white text-xs font-semibold rounded-full">
                Most Popular
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Growth</h3>
              <div className="text-3xl font-bold text-white mb-1">$399<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <p className="text-muted-foreground text-sm mb-6">For growing teams</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> Unlimited assessments
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> Unlimited downloads
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> Gap tracker access
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> Priority support
                </li>
              </ul>
              <Link href="/auth/signup" className="btn-primary w-full block text-center">Get Started</Link>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-lg font-semibold text-white mb-1">Agency</h3>
              <div className="text-3xl font-bold text-white mb-1">$799<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <p className="text-muted-foreground text-sm mb-6">For consultancies</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> Up to 10 client orgs
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> White-label PDFs
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> Priority support badge
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" /> Everything in Growth
                </li>
              </ul>
              <Link href="/auth/signup" className="btn-secondary w-full block text-center">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-electric-500" />
            <span className="font-semibold text-white">Veridat</span>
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
