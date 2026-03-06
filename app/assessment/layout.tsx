import Link from 'next/link'
import { Shield, LayoutDashboard, FileCheck, FileText, Settings } from 'lucide-react'

export default function AssessmentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      <header className="sticky top-0 z-50 bg-[#0a0f1e]/95 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-[#0066ff]" />
            <span className="font-bold text-lg">Veridat</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/dashboard" className="text-[#94a3b8] hover:text-white transition-colors flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </Link>
            <Link href="/assessment" className="text-white flex items-center gap-2">
              <FileCheck className="h-4 w-4" /> Assessment
            </Link>
            <Link href="/documents" className="text-[#94a3b8] hover:text-white transition-colors flex items-center gap-2">
              <FileText className="h-4 w-4" /> Documents
            </Link>
            <Link href="/settings" className="text-[#94a3b8] hover:text-white transition-colors flex items-center gap-2">
              <Settings className="h-4 w-4" /> Settings
            </Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 max-w-7xl">{children}</main>
    </div>
  )
}
