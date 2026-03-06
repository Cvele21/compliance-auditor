'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/supabase/auth-provider'
import { createClient } from '@/lib/supabase/client'
import {
  ClipboardCheck,
  FileText,
  AlertTriangle,
  CalendarClock,
  ArrowRight,
  Target,
  TrendingUp,
} from 'lucide-react'

interface DashboardStats {
  controlsCompleted: number
  totalControls: number
  documentsGenerated: number
  openGaps: number | null
  assessmentStatus: string
  recentActivity: Array<{ id: string; text: string; date: string }>
}

export default function DashboardPage() {
  const { profile } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    controlsCompleted: 0,
    totalControls: 110,
    documentsGenerated: 0,
    openGaps: null,
    assessmentStatus: 'Not Started',
    recentActivity: [],
  })

  useEffect(() => {
    async function loadStats() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: assessments } = await supabase
        .from('assessments')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)

      const { data: documents } = await supabase
        .from('documents')
        .select('id')
        .eq('user_id', user.id)

      if (assessments && assessments.length > 0) {
        const latest = assessments[0]
        setStats(prev => ({
          ...prev,
          controlsCompleted: latest.score || 0,
          assessmentStatus: latest.status === 'completed' ? 'Completed' : 'In Progress',
          openGaps: latest.status === 'completed' ? (110 - (latest.score || 0)) : null,
          documentsGenerated: documents?.length || 0,
        }))
      }
    }

    loadStats()
  }, [])

  const scorePercent = (stats.controlsCompleted / stats.totalControls) * 100
  const scoreColor = scorePercent < 50 ? 'text-score-red' : scorePercent < 80 ? 'text-score-yellow' : 'text-score-green'
  const scoreRingColor = scorePercent < 50 ? '#ef4444' : scorePercent < 80 ? '#eab308' : '#22c55e'

  const firstName = profile?.full_name?.split(' ')[0] || 'there'

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Welcome Card */}
      <div className="rounded-lg border border-navy-border bg-card p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, {firstName}</h1>
            <p className="text-muted-foreground mt-1">{profile?.company_name}</p>
          </div>
          <div className={`rounded-full px-4 py-1.5 text-sm font-medium border ${
            stats.assessmentStatus === 'Completed'
              ? 'border-score-green/30 bg-score-green/10 text-score-green'
              : stats.assessmentStatus === 'In Progress'
              ? 'border-score-yellow/30 bg-score-yellow/10 text-score-yellow'
              : 'border-navy-border bg-navy-light text-muted-foreground'
          }`}>
            CMMC Status: {stats.assessmentStatus}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Compliance Score */}
        <div className="rounded-lg border border-navy-border bg-card p-6 flex flex-col items-center justify-center">
          <h2 className="text-sm font-medium text-muted-foreground mb-4">Compliance Score</h2>
          <div className="relative h-40 w-40">
            <svg className="h-40 w-40 -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#1e293b" strokeWidth="8" />
              <circle
                cx="60" cy="60" r="50" fill="none"
                stroke={scoreRingColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${scorePercent * 3.14} ${314 - scorePercent * 3.14}`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-3xl font-bold ${scoreColor}`}>{stats.controlsCompleted}</span>
              <span className="text-sm text-muted-foreground">/ {stats.totalControls}</span>
            </div>
          </div>
          {stats.assessmentStatus === 'Not Started' && (
            <Link
              href="/assessment"
              className="mt-4 text-sm text-electric hover:text-electric-light font-medium flex items-center gap-1"
            >
              Start Your Assessment <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
          {[
            {
              icon: ClipboardCheck,
              title: 'Start CMMC Assessment',
              desc: 'Answer plain English questions covering all 110 controls',
              href: '/assessment',
              color: 'text-electric',
            },
            {
              icon: FileText,
              title: 'View My Documents',
              desc: 'Access your generated SSP and POA&M files',
              href: '/documents',
              color: 'text-score-green',
            },
            {
              icon: Target,
              title: 'Track Remediation',
              desc: 'Monitor and close your compliance gaps',
              href: '/dashboard',
              color: 'text-score-yellow',
            },
          ].map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className="rounded-lg border border-navy-border bg-card p-5 hover:border-electric/30 transition-colors group"
            >
              <action.icon className={`h-8 w-8 ${action.color} mb-3`} />
              <h3 className="text-sm font-semibold text-white group-hover:text-electric transition-colors">{action.title}</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{action.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Controls Completed', value: `${stats.controlsCompleted}/${stats.totalControls}`, icon: ClipboardCheck },
          { label: 'Documents Generated', value: String(stats.documentsGenerated), icon: FileText },
          { label: 'Open Gaps', value: stats.openGaps !== null ? String(stats.openGaps) : '--', icon: AlertTriangle },
          { label: 'Days Until Deadline', value: '--', icon: CalendarClock },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-navy-border bg-card p-4">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className="h-4 w-4 text-muted-foreground" />
              <TrendingUp className="h-3 w-3 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg border border-navy-border bg-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
        {stats.recentActivity.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground text-sm">No activity yet — complete your assessment to get started</p>
            <Link
              href="/assessment"
              className="mt-3 inline-flex items-center gap-2 text-sm text-electric hover:text-electric-light font-medium"
            >
              Start Assessment <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {stats.recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-2 border-b border-navy-border last:border-0">
                <p className="text-sm text-white">{activity.text}</p>
                <span className="text-xs text-muted-foreground">{activity.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
