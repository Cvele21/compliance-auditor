import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import {
  Shield, ClipboardList, FileText, TrendingUp, AlertTriangle,
  CheckCircle, Clock, ArrowRight, Target
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, company_name')
    .eq('user_id', user.id)
    .single()

  const { data: latestAssessment } = await supabase
    .from('assessments')
    .select('id, status, score, completed_at, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  const { data: documents } = await supabase
    .from('documents_generated')
    .select('id')
    .eq('user_id', user.id)

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('plan, status')
    .eq('user_id', user.id)
    .single()

  const firstName = profile?.full_name?.split(' ')[0] || user.email?.split('@')[0] || 'there'
  const companyName = profile?.company_name || 'Your Company'
  const score = latestAssessment?.score ?? 0
  const totalControls = 110
  const docCount = documents?.length ?? 0
  const hasAssessment = !!latestAssessment
  const isCompleted = latestAssessment?.status === 'completed'

  const getScoreColor = (s: number) => {
    if (s >= 80) return 'text-green-400'
    if (s >= 50) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBadge = (s: number) => {
    if (!hasAssessment) return { label: 'Not Started', color: 'bg-muted text-muted-foreground' }
    if (s >= 80) return { label: 'On Track', color: 'bg-green-500/10 text-green-400 border border-green-500/20' }
    if (s >= 50) return { label: 'Needs Work', color: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' }
    return { label: 'At Risk', color: 'bg-red-500/10 text-red-400 border border-red-500/20' }
  }

  const badge = getScoreBadge(score)

  const circumference = 2 * Math.PI * 40
  const progressOffset = isCompleted ? circumference - (score / totalControls) * circumference : circumference

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, {firstName}</h1>
            <p className="text-muted-foreground mt-1">{companyName}</p>
          </div>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${badge.color}`}>
            {badge.label}
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Controls Completed',
            value: isCompleted ? `${Math.round((score / 100) * totalControls)}/110` : '0/110',
            icon: <CheckCircle className="h-5 w-5 text-green-400" />,
            color: 'text-green-400',
          },
          {
            label: 'Documents Generated',
            value: String(docCount),
            icon: <FileText className="h-5 w-5 text-primary" />,
            color: 'text-primary',
          },
          {
            label: 'Open Gaps',
            value: isCompleted ? String(Math.round(totalControls - (score / 100) * totalControls)) : '—',
            icon: <AlertTriangle className="h-5 w-5 text-yellow-400" />,
            color: 'text-yellow-400',
          },
          {
            label: 'Current Plan',
            value: subscription?.plan ? subscription.plan.charAt(0).toUpperCase() + subscription.plan.slice(1) : 'Free',
            icon: <Shield className="h-5 w-5 text-primary" />,
            color: 'text-primary',
          },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{stat.label}</span>
              {stat.icon}
            </div>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Compliance Score Card */}
        <div className="lg:col-span-1 bg-card border border-border rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-sm font-medium text-muted-foreground mb-4 self-start">Compliance Score</h2>
          <div className="relative w-32 h-32 mb-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#1e2d4a" strokeWidth="10" />
              <circle
                cx="50" cy="50" r="40" fill="none"
                stroke={isCompleted ? (score >= 80 ? '#22c55e' : score >= 50 ? '#f59e0b' : '#ef4444') : '#1e2d4a'}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={progressOffset}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl font-black ${isCompleted ? getScoreColor(score) : 'text-muted-foreground'}`}>
                {isCompleted ? `${score}%` : '—'}
              </span>
              <span className="text-xs text-muted-foreground">of 110</span>
            </div>
          </div>
          {!hasAssessment ? (
            <p className="text-sm text-muted-foreground text-center mb-4">
              Complete your assessment to see your score
            </p>
          ) : (
            <p className="text-sm text-muted-foreground text-center mb-4">
              {isCompleted ? `${Math.round((score / 100) * totalControls)} controls passed` : 'Assessment in progress'}
            </p>
          )}
          <Link href="/assessment" className="w-full">
            <Button className="w-full bg-primary hover:bg-primary/90" size="sm">
              {hasAssessment ? 'Update Assessment' : 'Start Assessment'}
            </Button>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-medium text-muted-foreground">Quick Actions</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                href: '/assessment',
                icon: <ClipboardList className="h-6 w-6 text-primary" />,
                title: 'CMMC Assessment',
                desc: 'Answer guided questions across all 14 control families',
                color: 'primary',
              },
              {
                href: '/documents',
                icon: <FileText className="h-6 w-6 text-green-400" />,
                title: 'My Documents',
                desc: 'View and download your generated SSP and POA&M',
                color: 'green',
              },
              {
                href: '/dashboard/gaps',
                icon: <Target className="h-6 w-6 text-yellow-400" />,
                title: 'Track Gaps',
                desc: 'Review controls that need remediation',
                color: 'yellow',
              },
            ].map((action) => (
              <Link key={action.href} href={action.href}>
                <div className="bg-card border border-border rounded-lg p-4 hover:border-primary/30 hover:card-glow transition-all h-full cursor-pointer group">
                  <div className="mb-3">{action.icon}</div>
                  <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-primary transition-colors">{action.title}</h3>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white">Recent Activity</h3>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </div>
            {!hasAssessment ? (
              <div className="text-center py-6">
                <Clock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No activity yet</p>
                <p className="text-xs text-muted-foreground mt-1">Complete your assessment to get started</p>
              </div>
            ) : (
              <div className="space-y-2">
                {latestAssessment && (
                  <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                    <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <ClipboardList className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">
                        {isCompleted ? 'Assessment completed' : 'Assessment started'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(latestAssessment.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Upgrade Banner (if on free plan) */}
      {!subscription && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-white">Unlock Your Full SSP & More</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Upgrade to generate your System Security Plan and track remediation.
            </p>
          </div>
          <Link href="/settings/billing" className="flex-shrink-0">
            <Button className="bg-primary hover:bg-primary/90 gap-2" size="sm">
              View Plans <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
