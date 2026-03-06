import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, FileCheck, ClipboardCheck, Lock } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* Header */}
      <header className="border-b border-[#0d1526] bg-[#0a0f1e]/95 backdrop-blur-sm sticky top-0 z-50">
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
              <Button className="bg-[#0066ff] hover:bg-[#0052cc] text-white">
                Get Started
              </Button>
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
            The complete CMMC document platform for defense contractors. 
            Plain English assessments, audit-ready SSPs, and gap tracking — 
            all in one place.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/auth/signup">
              <Button size="lg" className="px-8 bg-[#0066ff] hover:bg-[#0052cc] text-white">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline" className="px-8 border-[#0d1526] text-[#94a3b8] hover:bg-[#0d1526]">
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
              icon={<ClipboardCheck className="h-10 w-10 text-[#0066ff]" />}
              title="Plain English Assessment"
              description="Answer simple questions that map to all 110 NIST 800-171 controls. No compliance jargon required."
            />
            <FeatureCard
              icon={<FileCheck className="h-10 w-10 text-[#0066ff]" />}
              title="Audit-Ready SSPs"
              description="Generate professionally formatted System Security Plans and POA&Ms with one click."
            />
            <FeatureCard
              icon={<Lock className="h-10 w-10 text-[#0066ff]" />}
              title="Defense Contractor Focus"
              description="Built specifically for DoD contractors pursuing CMMC Level 2 certification."
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#0d1526] py-16 border-y border-[#0d1526]">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get CMMC Ready?
            </h2>
            <p className="text-[#94a3b8] mb-8 max-w-xl mx-auto">
              Join defense contractors using Veridat to streamline their 
              CMMC compliance journey.
            </p>
            <Link href="/auth/signup">
              <Button size="lg" className="px-8 bg-[#0066ff] hover:bg-[#0052cc] text-white">
                Get Started Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0f1e] border-t border-[#0d1526] text-[#94a3b8] py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-6 w-6" />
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
    <div className="bg-[#0d1526] rounded-lg p-6 border border-[#0d1526] hover:border-[#0066ff]/30 transition-colors">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-[#94a3b8]">{description}</p>
    </div>
  )
}
