'use client'

import { AlertTriangle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function GapsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="text-muted-foreground hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Gap Tracker</h1>
          <p className="text-muted-foreground text-sm">Monitor and remediate compliance gaps</p>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <AlertTriangle className="w-12 h-12 text-muted-foreground/50 mb-4" />
          <h2 className="text-lg font-semibold text-white mb-2">No Gaps Found Yet</h2>
          <p className="text-muted-foreground text-sm max-w-md">
            Complete your CMMC assessment first. Any controls marked as &ldquo;No&rdquo; or &ldquo;Partial&rdquo;
            will appear here as gaps that need remediation.
          </p>
          <Link
            href="/assessment"
            className="mt-6 bg-electric-500 hover:bg-electric-600 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            Start Assessment
          </Link>
        </div>
      </div>
    </div>
  )
}
