import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Shield,
  FileText,
  CheckCircle,
  ArrowRight,
  Star,
  Lock,
  Zap,
  BarChart3,
  Users,
  ChevronRight,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      {/* Navigation */}
      <header className="border-b border-white/10 sticky top-0 z-50 bg-[#0a0f1e]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-blue-500" />
            <span className="text-xl font-bold">
              Veri<span className="text-blue-500">dat</span>
            </span>
            <span className="text-xs text-slate-400 ml-1 hidden sm:block">by Compliance Core</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-800/50 rounded-full px-4 py-1.5 text-sm text-blue-300 mb-8">
          <Zap className="h-3.5 w-3.5" />
          CMMC Level 2 Compliance Made Simple
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
          CMMC Compliance Documents
          <br />
          <span className="text-blue-500">in Hours, Not Weeks</span>
        </h1>
        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Veridat guides defense contractors through a plain-English CMMC Level 2 assessment
          and automatically generates your System Security Plan (SSP) and POA&amp;M — audit-ready.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/signup">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-8 h-12 text-base">
              Start Your Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="border-white/20 text-slate-300 hover:text-white hover:border-white/40 px-8 h-12 text-base">
              Sign In
            </Button>
          </Link>
        </div>
        <p className="mt-5 text-sm text-slate-500">
          No credit card required &nbsp;·&nbsp; Free 14-day trial &nbsp;·&nbsp; Cancel anytime
        </p>
      </section>

      {/* Social proof strip */}
      <section className="border-y border-white/8 bg-white/3 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-8 text-slate-400 text-sm">
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> NIST SP 800-171 Rev 2</span>
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> All 110 Controls Covered</span>
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Audit-Ready PDFs</span>
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> DoD Contractor Ready</span>
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Secure & Encrypted</span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to Achieve CMMC Compliance
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Built specifically for defense contractors who need to get CMMC certified
            without hiring a full-time compliance team.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<FileText className="h-6 w-6 text-blue-400" />}
            title="Plain English Assessment"
            description="Answer 60+ plain-language questions across all 14 CMMC control families. No compliance jargon — just clear questions you can actually answer."
          />
          <FeatureCard
            icon={<Zap className="h-6 w-6 text-blue-400" />}
            title="Instant SSP Generation"
            description="Your answers automatically populate a complete System Security Plan with all 110 NIST 800-171 controls documented and ready for auditors."
          />
          <FeatureCard
            icon={<BarChart3 className="h-6 w-6 text-blue-400" />}
            title="Compliance Score & Gap Analysis"
            description="See your CMMC score out of 110 controls in real time. Identify gaps and get a prioritized plan of action to reach compliance."
          />
          <FeatureCard
            icon={<FileText className="h-6 w-6 text-blue-400" />}
            title="POA&M Generator"
            description="Automatically generate a Plan of Action & Milestones for every control gap — the exact format your auditor expects."
          />
          <FeatureCard
            icon={<Lock className="h-6 w-6 text-blue-400" />}
            title="Secure & Encrypted"
            description="Your compliance data is encrypted at rest and in transit. We never share your assessment data with third parties."
          />
          <FeatureCard
            icon={<Users className="h-6 w-6 text-blue-400" />}
            title="Multi-Organization Support"
            description="Agency plan supports up to 10 client organizations. Perfect for MSPs and compliance consultants serving multiple defense contractors."
          />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white/3 border-y border-white/8 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How Veridat Works</h2>
            <p className="text-slate-400 text-lg">Get from zero to audit-ready in three simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              step="01"
              title="Complete the Assessment"
              description="Answer our plain-English questionnaire covering all 14 CMMC control families. Save your progress and return anytime."
            />
            <StepCard
              step="02"
              title="Review Your Score"
              description="See your CMMC compliance score out of 110 controls. Identify exactly which gaps need remediation before your audit."
            />
            <StepCard
              step="03"
              title="Download Your Documents"
              description="Generate a professionally formatted SSP and POA&M as downloadable PDFs — ready to hand to your CMMC Third Party Assessor."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-slate-400 text-lg">A fraction of the cost of hiring a compliance consultant</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <PricingCard
            name="Starter"
            price="$199"
            description="Perfect for single-organization compliance"
            features={[
              "1 active assessment",
              "1 SSP download per month",
              "Compliance score tracking",
              "Email support",
            ]}
          />
          <PricingCard
            name="Growth"
            price="$399"
            description="Unlimited assessments and documents"
            features={[
              "Unlimited assessments",
              "Unlimited SSP & POA&M downloads",
              "Gap tracker dashboard",
              "Priority email support",
              "Assessment history",
            ]}
            featured
          />
          <PricingCard
            name="Agency"
            price="$799"
            description="For MSPs and compliance consultants"
            features={[
              "Up to 10 client organizations",
              "White-label PDFs",
              "All Growth features",
              "Priority support",
              "Dedicated onboarding",
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-950/40 border-y border-blue-900/50 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start Your CMMC Assessment Today
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Join defense contractors who are getting CMMC-ready with Veridat.
            Start your free trial — no credit card required.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-10 h-12 text-base">
              Create Free Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-500" />
              <span className="font-semibold">Veridat</span>
              <span className="text-slate-500 text-sm">by Compliance Core</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="mailto:support@compliancecore.io" className="hover:text-white transition-colors">Support</a>
            </div>
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Compliance Core. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-[#0d1526] border border-white/8 rounded-xl p-6 hover:border-blue-800/50 transition-colors">
      <div className="bg-blue-950/60 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

function StepCard({
  step,
  title,
  description,
}: {
  step: string
  title: string
  description: string
}) {
  return (
    <div className="text-center">
      <div className="text-5xl font-bold text-blue-900/60 mb-4">{step}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  )
}

function PricingCard({
  name,
  price,
  description,
  features,
  featured = false,
}: {
  name: string
  price: string
  description: string
  features: string[]
  featured?: boolean
}) {
  return (
    <div
      className={`rounded-xl border p-6 flex flex-col ${
        featured
          ? 'bg-blue-950/40 border-blue-700/60 ring-1 ring-blue-600/30'
          : 'bg-[#0d1526] border-white/8'
      }`}
    >
      {featured && (
        <div className="flex items-center gap-1 text-blue-400 text-xs font-semibold mb-3">
          <Star className="h-3.5 w-3.5 fill-current" />
          MOST POPULAR
        </div>
      )}
      <div className="mb-4">
        <h3 className="text-xl font-bold mb-1">{name}</h3>
        <p className="text-slate-400 text-sm">{description}</p>
      </div>
      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-slate-400">/month</span>
      </div>
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      <Link href="/signup">
        <Button
          className={`w-full ${
            featured
              ? 'bg-blue-600 hover:bg-blue-500 text-white'
              : 'bg-white/8 hover:bg-white/12 text-white border border-white/15'
          }`}
        >
          Get Started
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </Link>
    </div>
  )
}
