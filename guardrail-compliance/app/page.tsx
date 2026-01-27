import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Shield, 
  FileSearch, 
  Lock, 
  ScrollText,
  ChevronRight,
  CheckCircle2,
  ArrowRight
} from 'lucide-react'

const features = [
  {
    icon: FileSearch,
    title: 'AI-Powered Analysis',
    description: 'Automatically scan documents for compliance gaps against NIST, FedRAMP, CMMC, and more.'
  },
  {
    icon: Lock,
    title: 'Military-Grade Security',
    description: 'End-to-end encryption, Row Level Security (RLS), and React Taint API for data protection.'
  },
  {
    icon: ScrollText,
    title: 'Tamper-Proof Audit Logs',
    description: 'NIST 800-171 compliant append-only audit trail. Every action is permanently recorded.'
  },
  {
    icon: Shield,
    title: 'Multi-Framework Support',
    description: 'Support for NIST 800-171, NIST 800-53, CMMC, FedRAMP, SOC 2, HIPAA, and PCI DSS.'
  }
]

const frameworks = [
  'NIST 800-171',
  'NIST 800-53',
  'CMMC 2.0',
  'FedRAMP',
  'SOC 2',
  'HIPAA',
  'PCI DSS',
  'GDPR'
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#003087]/5 to-background">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-[#003087] flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-[#003087]">Guardrail</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild className="bg-[#003087] hover:bg-[#003087]/90">
                <Link href="/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#003087]/10 text-[#003087] text-sm font-medium mb-8">
            <Shield className="h-4 w-4" />
            NIST 800-171 Compliant Platform
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#003087] mb-6">
            Compliance Made
            <br />
            <span className="text-[#C8102E]">Mission-Critical</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Military-grade security meets intelligent compliance. Automatically analyze 
            documents, track findings, and maintain tamper-proof audit logs.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="bg-[#003087] hover:bg-[#003087]/90">
              <Link href="/signup">
                Start Free Trial
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">
                View Demo Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Frameworks Banner */}
      <section className="py-8 border-y bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground mb-4">
            Supporting Industry-Leading Compliance Frameworks
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {frameworks.map((framework) => (
              <span 
                key={framework}
                className="px-4 py-2 bg-muted rounded-lg text-sm font-medium text-muted-foreground"
              >
                {framework}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#003087] mb-4">
              Enterprise-Grade Security Architecture
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built from the ground up with security-first principles. Every component 
              designed to meet the most stringent federal compliance requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-2 hover:border-[#003087]/30 transition-colors">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-[#003087]/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-[#003087]" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#003087]">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-8">Security Is Not Optional</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div>
              <CheckCircle2 className="h-8 w-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Data Access Layer</h3>
              <p className="text-white/70 text-sm">
                All database queries go through a secure DAL. No direct DB access from UI.
              </p>
            </div>
            <div>
              <CheckCircle2 className="h-8 w-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">React Taint API</h3>
              <p className="text-white/70 text-sm">
                API keys and PII are protected from accidental client exposure.
              </p>
            </div>
            <div>
              <CheckCircle2 className="h-8 w-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Row Level Security</h3>
              <p className="text-white/70 text-sm">
                Users can only access their own data. Enforced at the database level.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#003087] mb-4">
            Ready to Secure Your Compliance?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join organizations that trust Guardrail for their compliance needs.
            Start your free trial today.
          </p>
          <Button size="lg" asChild className="bg-[#003087] hover:bg-[#003087]/90">
            <Link href="/signup">
              Get Started Now
              <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#003087]" />
            <span className="font-semibold text-[#003087]">Guardrail Compliance</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Guardrail Compliance. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
