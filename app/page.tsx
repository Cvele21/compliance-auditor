import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, FileSearch, AlertTriangle, Zap } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-primary">Compliance Auditor</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            AI-Powered Compliance
            <span className="text-primary"> Risk Detection</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Upload your documents and let our AI analyze them for compliance risks, 
            PII exposure, and regulatory issues. Get actionable insights in seconds.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="px-8">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="px-8">
                Sign In
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Why Choose Compliance Auditor?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FileSearch className="h-10 w-10 text-primary" />}
              title="Smart Document Analysis"
              description="Support for PDF, Word documents, and text files. Our AI extracts and analyzes content with high accuracy."
            />
            <FeatureCard
              icon={<AlertTriangle className="h-10 w-10 text-orange-500" />}
              title="Risk Detection"
              description="Automatically detect PII, financial data exposure, GDPR/CCPA issues, and potential security vulnerabilities."
            />
            <FeatureCard
              icon={<Zap className="h-10 w-10 text-yellow-500" />}
              title="Instant Results"
              description="Get detailed compliance reports with severity ratings and actionable recommendations in seconds."
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Ensure Compliance?
            </h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              Join thousands of organizations using Compliance Auditor to protect their data 
              and meet regulatory requirements.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="px-8 bg-white text-primary hover:bg-blue-50">
                Get Started Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-6 w-6" />
            <span className="font-semibold text-white">Compliance Auditor</span>
          </div>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Compliance Auditor. All rights reserved.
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
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  )
}
