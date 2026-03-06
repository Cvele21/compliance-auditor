'use client'

import Link from 'next/link'
import { useAuth } from '@/components/layout/auth-provider'
import { ComplianceScoreCard } from '@/components/dashboard/compliance-score'
import { QuickActions } from '@/components/dashboard/quick-actions'
import { StatsRow } from '@/components/dashboard/stats-row'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { Shield } from 'lucide-react'

export default function DashboardPage() {
  const { profile } = useAuth()
  const firstName = profile?.full_name?.split(' ')[0] ?? 'there'

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, {firstName}</h1>
            <p className="text-muted-foreground mt-1">{profile?.company_name}</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border">
            <Shield className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Not Started</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ComplianceScoreCard score={0} total={110} />
        </div>
        <div className="lg:col-span-2">
          <QuickActions />
        </div>
      </div>

      <StatsRow
        controlsCompleted={0}
        totalControls={110}
        documentsGenerated={0}
        openGaps={null}
      />

      <ActivityFeed activities={[]} />
    </div>
  )
}
