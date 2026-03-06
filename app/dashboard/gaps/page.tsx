'use client'

import { AlertTriangle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function GapsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Gap Tracker</h1>
        <p className="text-muted-foreground mt-1">Track and remediate compliance gaps</p>
      </div>

      <div className="glass-card p-12 text-center">
        <AlertTriangle className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-white mb-2">No gaps to display</h2>
        <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
          Complete your CMMC assessment first. Any controls marked as &quot;No&quot; or 
          &quot;Partial&quot; will appear here as gaps with remediation guidance.
        </p>
        <Link href="/assessment" className="btn-primary inline-flex items-center gap-2">
          Start Assessment <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
