import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import {
  ClipboardList,
  FileText,
  BarChart3,
  ArrowRight,
  Shield,
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
  ChevronRight,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

function ScoreRing({ score, total }: { score: number; total: number }) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0
  const radius = 56
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  const color =
    percentage >= 80 ? '#4ade80' :
    percentage >= 50 ? '#fbbf24' :
    '#f87171'

  return (
    <div className="relative w-40 h-40 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div className="text-center z-10">
        <div className="text-3xl font-bold text-white">{score}</div>
        <div className="text-slate-400 text-xs">of {total}</div>
        <div className="text-sm font-semibold mt-0.5" style={{ color }}>{percentage}%</div>
      </div>
    </div>
  )
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const displayName = (user?.user_metadata?.full_name as string)?.split(' ')[0]
    || user?.email?.split('@')[0]
    || 'there'
  const companyName = (user?.user_metadata?.company_name as string) || 'Your Organization'

  // Fetch latest assessment
  const { data: latestAssessment } = await supabase
    .from('assessments')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  // Fetch document count
  const { count: docCount } = await supabase
    .from('documents')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user?.id)

  const score = latestAssessment?.score || 0
  const totalControls = 110
  const status = latestAssessment?.status || 'not_started'
  const completedAt = latestAssessment?.completed_at

  let statusLabel = 'Not Started'
  let statusStyle = { backgroundColor: 'rgba(148,163,184,0.15)', color: '#94a3b8' }

  if (status === 'completed') {
    statusLabel = 'Assessment Complete'
    statusStyle = { backgroundColor: 'rgba(74,222,128,0.15)', color: '#4ade80' }
  } else if (status === 'draft') {
    statusLabel = 'In Progress'
    statusStyle = { backgroundColor: 'rgba(251,191,36,0.15)', color: '#fbbf24' }
  }

  const gaps = latestAssessment?.answers
    ? Object.values(latestAssessment.answers as Record<string, { answer: string }>)
        .filter((a) => a.answer === 'no' || a.answer === 'partial').length
    : 0

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">
            Welcome back, {displayName}
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-sm">{companyName}</span>
            <span className="w-1 h-1 rounded-full bg-slate-600" />
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={statusStyle}
            >
              {statusLabel}
            </span>
          </div>
        </div>
        <Link
          href="/assessment"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 flex-shrink-0"
          style={{ backgroundColor: '#0066ff' }}
        >
          <ClipboardList className="h-4 w-4" />
          {status === 'not_started' ? 'Start Assessment' : status === 'completed' ? 'View Assessment' : 'Continue Assessment'}
        </Link>
      </div>

      {/* Compliance score card + quick actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Score card */}
        <div
          className="lg:col-span-1 rounded-xl border p-6 flex flex-col items-center text-center"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <h3 className="text-slate-400 text-sm font-medium mb-4">CMMC Compliance Score</h3>
          <ScoreRing score={score} total={totalControls} />
          <p className="text-slate-500 text-xs mt-4">
            {status === 'not_started'
              ? 'Complete your assessment to get your score'
              : status === 'draft'
              ? 'Assessment in progress...'
              : completedAt
              ? `Last updated ${new Date(completedAt).toLocaleDateString()}`
              : 'Assessment complete'}
          </p>
          {status === 'not_started' && (
            <Link
              href="/assessment"
              className="mt-4 w-full py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 text-center"
              style={{ backgroundColor: '#0066ff' }}
            >
              Start Your Assessment
            </Link>
          )}
        </div>

        {/* Quick action cards */}
        <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
          {[
            {
              href: '/assessment',
              icon: <ClipboardList className="h-6 w-6" style={{ color: '#0066ff' }} />,
              title: 'CMMC Assessment',
              sub: '14 control families · 110 controls',
              action: status === 'not_started' ? 'Start Now' : status === 'draft' ? 'Continue' : 'Review',
            },
            {
              href: '/documents',
              icon: <FileText className="h-6 w-6" style={{ color: '#0066ff' }} />,
              title: 'My Documents',
              sub: `${docCount || 0} document${docCount === 1 ? '' : 's'} generated`,
              action: 'View Docs',
            },
            {
              href: '/dashboard/gaps',
              icon: <BarChart3 className="h-6 w-6" style={{ color: '#0066ff' }} />,
              title: 'Gap Tracker',
              sub: `${gaps} open gap${gaps === 1 ? '' : 's'} to remediate`,
              action: 'Track Gaps',
            },
          ].map((card, i) => (
            <Link
              key={i}
              href={card.href}
              className="rounded-xl border p-5 flex flex-col justify-between transition-all group hover:border-blue-500/40"
              style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(0,102,255,0.1)' }}>
                  {card.icon}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{card.title}</h3>
                <p className="text-slate-500 text-xs">{card.sub}</p>
              </div>
              <div className="flex items-center gap-1 mt-4 text-sm font-medium group-hover:text-white transition-colors" style={{ color: '#0066ff' }}>
                {card.action}
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            icon: <CheckCircle className="h-5 w-5" style={{ color: '#4ade80' }} />,
            label: 'Controls Completed',
            value: `${score}/${totalControls}`,
            color: '#4ade80',
          },
          {
            icon: <FileText className="h-5 w-5" style={{ color: '#0066ff' }} />,
            label: 'Documents Generated',
            value: String(docCount || 0),
            color: '#0066ff',
          },
          {
            icon: <AlertTriangle className="h-5 w-5" style={{ color: '#fbbf24' }} />,
            label: 'Open Gaps',
            value: status === 'not_started' ? '—' : String(gaps),
            color: '#fbbf24',
          },
          {
            icon: <TrendingUp className="h-5 w-5" style={{ color: '#60a5fa' }} />,
            label: 'Compliance Level',
            value: status === 'not_started' ? 'Unknown' : score >= 88 ? 'Level 2 Ready' : 'In Progress',
            color: '#60a5fa',
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="rounded-xl border p-4"
            style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              {stat.icon}
              <span className="text-slate-400 text-xs font-medium">{stat.label}</span>
            </div>
            <div className="text-xl font-bold text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div
        className="rounded-xl border"
        style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div>
            <h3 className="text-white font-semibold">Recent Activity</h3>
            <p className="text-slate-400 text-xs mt-0.5">Your compliance journey so far</p>
          </div>
          <Link href="/assessment" className="text-xs font-medium hover:text-white transition-colors" style={{ color: '#0066ff' }}>
            View Assessment <ArrowRight className="inline h-3 w-3" />
          </Link>
        </div>

        {status === 'not_started' ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(0,102,255,0.1)' }}>
              <Shield className="h-7 w-7" style={{ color: '#0066ff' }} />
            </div>
            <h4 className="text-white font-semibold mb-2">No activity yet</h4>
            <p className="text-slate-400 text-sm mb-6 max-w-xs mx-auto">
              Complete your CMMC assessment to get your compliance score, identify gaps, and generate your SSP.
            </p>
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: '#0066ff' }}
            >
              <ClipboardList className="h-4 w-4" />
              Start Assessment Now
            </Link>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            {[
              {
                icon: <ClipboardList className="h-4 w-4" style={{ color: '#0066ff' }} />,
                text: status === 'completed' ? 'CMMC Assessment completed' : 'CMMC Assessment started',
                time: completedAt ? new Date(completedAt).toLocaleDateString() : 'Today',
                badge: status === 'completed' ? { label: 'Completed', style: { backgroundColor: 'rgba(74,222,128,0.15)', color: '#4ade80' } } : { label: 'In Progress', style: { backgroundColor: 'rgba(251,191,36,0.15)', color: '#fbbf24' } },
              },
              ...(score > 0 ? [{
                icon: <TrendingUp className="h-4 w-4" style={{ color: '#4ade80' }} />,
                text: `Compliance score: ${score}/110 controls passed`,
                time: 'Latest assessment',
                badge: { label: `${Math.round((score / 110) * 100)}%`, style: { backgroundColor: 'rgba(74,222,128,0.15)', color: '#4ade80' } },
              }] : []),
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-slate-300 text-sm">{item.text}</p>
                  <p className="text-slate-600 text-xs flex items-center gap-1 mt-0.5">
                    <Clock className="h-3 w-3" />
                    {item.time}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={item.badge.style}>
                  {item.badge.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
