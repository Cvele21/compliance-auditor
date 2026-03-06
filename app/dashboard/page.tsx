'use client'

import { useAuth } from '@/components/providers/auth-provider'
import { ComplianceScore } from '@/components/dashboard/compliance-score'
import { StatCard } from '@/components/dashboard/stat-card'
import { QuickAction } from '@/components/dashboard/quick-action'
import {
  ClipboardCheck,
  FileText,
  AlertTriangle,
  CheckCircle,
  FileDown,
  Calendar,
  Clock,
} from 'lucide-react'

export default function DashboardPage() {
  const { profile } = useAuth()
  const firstName = profile?.full_name?.split(' ')[0] || 'there'

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="glass-card p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, {firstName}</h1>
            <p className="text-muted-foreground mt-1">{profile?.company_name || 'Your Company'}</p>
          </div>
          <div className="compliance-badge compliance-badge-na">
            Not Started
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Compliance Score */}
        <div className="glass-card p-6 flex flex-col items-center justify-center">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Compliance Score
          </h2>
          <ComplianceScore score={0} total={110} />
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
          <QuickAction
            title="Start CMMC Assessment"
            description="Answer plain-English questions about your security practices"
            href="/assessment"
            icon={ClipboardCheck}
          />
          <QuickAction
            title="View My Documents"
            description="Download SSP and POA&M files for your organization"
            href="/documents"
            icon={FileText}
          />
          <QuickAction
            title="Track Remediation"
            description="Monitor and close compliance gaps identified in your assessment"
            href="/dashboard/gaps"
            icon={AlertTriangle}
          />
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Controls Completed"
          value="0 / 110"
          icon={CheckCircle}
          subtitle="Complete your assessment"
        />
        <StatCard
          title="Documents Generated"
          value="0"
          icon={FileDown}
          subtitle="Generate after assessment"
        />
        <StatCard
          title="Open Gaps"
          value="--"
          icon={AlertTriangle}
          subtitle="Pending assessment"
        />
        <StatCard
          title="Days Until Deadline"
          value="--"
          icon={Calendar}
          subtitle="Set your target date"
        />
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
          Recent Activity
        </h2>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Clock className="w-10 h-10 text-muted-foreground/50 mb-3" />
          <p className="text-muted-foreground text-sm">
            No activity yet — complete your assessment to get started
          </p>
          <a
            href="/assessment"
            className="mt-4 text-sm font-medium text-electric-500 hover:text-electric-400 transition-colors"
          >
            Start Assessment →
          </a>
        </div>
      </div>
    </div>
  )
}
