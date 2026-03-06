import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, FileCheck, ClipboardList, Lock } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* Header */}
      <header className="border-b border-[#1e293b] bg-[#0d1526]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-[#0066ff]" />
            <span className="text-xl font-bold text-white">Veridat</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-[#94a3b8] hover:text-white">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-[#0066ff] hover:bg-[#0052cc]">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            CMMC Compliance
            <span className="text-[#0066ff]"> Made Simple</span>
          </h1>
          <p className="text-xl text-[#94a3b8] mb-8 max-w-2xl mx-auto">
            Veridat by Compliance Core helps defense contractors achieve CMMC Level 2 
            compliance with plain-English assessments, auto-generated SSPs, and 
            audit-ready documentation.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/auth/signup">
              <Button size="lg" className="px-8 bg-[#0066ff] hover:bg-[#0052cc]">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline" className="px-8 border-[#1e293b] text-[#94a3b8]">
                Sign In
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Why Veridat?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<ClipboardList className="h-10 w-10 text-[#0066ff]" />}
              title="Plain English Assessment"
              description="110 NIST 800-171 controls translated into simple questions. No jargon — just answer honestly and get your compliance score."
            />
            <FeatureCard
              icon={<FileCheck className="h-10 w-10 text-[#0066ff]" />}
              title="Auto-Generated SSP"
              description="Complete your assessment and get an audit-ready System Security Plan (SSP) and POA&M — professionally formatted PDFs."
            />
            <FeatureCard
              icon={<Lock className="h-10 w-10 text-[#0066ff]" />}
              title="Defense Contractor Focus"
              description="Built specifically for DoD supply chain. CMMC Level 2, NIST SP 800-171 Rev 2 — everything you need for contract readiness."
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-[#1e293b] py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready for CMMC Compliance?
            </h2>
            <p className="text-[#94a3b8] mb-8 max-w-xl mx-auto">
              Join defense contractors using Veridat to streamline their path to 
              CMMC Level 2 certification.
            </p>
            <Link href="/auth/signup">
              <Button size="lg" className="px-8 bg-[#0066ff] hover:bg-[#0052cc]">
                Get Started Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1e293b] bg-[#0d1526] text-[#94a3b8] py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-6 w-6 text-[#0066ff]" />
            <span className="font-semibold text-white">Veridat</span>
            <span className="text-[#94a3b8]">by Compliance Core</span>
          </div>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Compliance Core. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode
  title: string
  description: string 
}) {
  return (
    <div className="bg-[#0d1526] rounded-lg p-6 border border-[#1e293b] hover:border-[#0066ff]/30 transition-colors">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-[#94a3b8]">{description}</p>
    </div>
  )
}
