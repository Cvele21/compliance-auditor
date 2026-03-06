import Link from 'next/link'
import { FileCheck, FileText, AlertCircle } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-white/12 bg-[#0d1526] p-6">
        <h1 className="text-2xl font-bold mb-1">Welcome back</h1>
        <p className="text-[#94a3b8]">Company Name</p>
        <span className="inline-block mt-3 px-3 py-1 rounded-full bg-[#64748b]/30 text-[#94a3b8] text-sm font-medium">
          Not Started
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Link
          href="/assessment"
          className="rounded-xl border border-white/12 bg-[#0d1526] p-6 hover:border-[#0066ff]/50 transition-colors group"
        >
          <FileCheck className="h-10 w-10 text-[#0066ff] mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold mb-2">Start CMMC Assessment</h3>
          <p className="text-[#94a3b8] text-sm">Complete the questionnaire to map your controls</p>
        </Link>
        <Link
          href="/documents"
          className="rounded-xl border border-white/12 bg-[#0d1526] p-6 hover:border-[#0066ff]/50 transition-colors group"
        >
          <FileText className="h-10 w-10 text-[#0066ff] mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold mb-2">View My Documents</h3>
          <p className="text-[#94a3b8] text-sm">Download your SSP and POA&M</p>
        </Link>
        <Link
          href="/dashboard/gaps"
          className="rounded-xl border border-white/12 bg-[#0d1526] p-6 hover:border-[#0066ff]/50 transition-colors group"
        >
          <AlertCircle className="h-10 w-10 text-[#0066ff] mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold mb-2">Track Remediation</h3>
          <p className="text-[#94a3b8] text-sm">Manage your compliance gaps</p>
        </Link>
      </div>

      <div className="rounded-xl border border-white/12 bg-[#0d1526] p-6">
        <h2 className="font-semibold mb-4">Recent Activity</h2>
        <p className="text-[#94a3b8]">No activity yet — complete your assessment to get started</p>
      </div>
    </div>
  )
}
