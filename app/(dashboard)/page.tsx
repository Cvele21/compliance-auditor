import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import {
  ClipboardList,
  FileText,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  TrendingUp,
  Target,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

function StatCard({
  label,
  value,
  sub,
  color,
}: {
  label: string
  value: string | number
  sub?: string
  color?: string
}) {
  return (
    <div
      className="rounded-xl border p-5"
      style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
    >
      <p className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: '#64748b' }}>
        {label}
      </p>
      <p className="text-3xl font-bold" style={{ color: color || '#fff' }}>
        {value}
      </p>
      {sub && <p className="text-xs mt-1" style={{ color: '#64748b' }}>{sub}</p>}
    </div>
  )
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, company_name')
    .eq('user_id', user?.id)
    .single()

  const { data: latestAssessment } = await supabase
    .from('assessments')
    .select('id, status, score, completed_at, created_at')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  const { data: documents } = await supabase
    .from('veridat_documents')
    .select('id, type, generated_at')
    .eq('user_id', user?.id)
    .order('generated_at', { ascending: false })
    .limit(5)

  const firstName = profile?.full_name?.split(' ')[0] || 'there'
  const companyName = profile?.company_name || 'Your Company'
  const score = latestAssessment?.score ?? null
  const docCount = documents?.length ?? 0

  let scoreColor = '#94a3b8'
  let scoreBadge = { label: 'Not Started', bg: 'rgba(148,163,184,0.1)', color: '#94a3b8', border: 'rgba(148,163,184,0.2)' }

  if (score !== null) {
    if (score >= 80) {
      scoreColor = '#22c55e'
      scoreBadge = { label: 'Strong', bg: 'rgba(34,197,94,0.1)', color: '#22c55e', border: 'rgba(34,197,94,0.2)' }
    } else if (score >= 50) {
      scoreColor = '#eab308'
      scoreBadge = { label: 'In Progress', bg: 'rgba(234,179,8,0.1)', color: '#eab308', border: 'rgba(234,179,8,0.2)' }
    } else {
      scoreColor = '#ef4444'
      scoreBadge = { label: 'Needs Work', bg: 'rgba(239,68,68,0.1)', color: '#ef4444', border: 'rgba(239,68,68,0.2)' }
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div
        className="rounded-xl border p-6 relative overflow-hidden"
        style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 80% at 100% 50%, rgba(0,102,255,0.08) 0%, transparent 70%)' }}
        />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, {firstName}</h1>
            <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>{companyName}</p>
            <div className="mt-3 inline-flex">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border"
                style={{ backgroundColor: scoreBadge.bg, color: scoreBadge.color, borderColor: scoreBadge.border }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: scoreBadge.color }} />
                CMMC Status: {scoreBadge.label}
              </span>
            </div>
          </div>
          {!latestAssessment && (
            <Link href="/assessment">
              <Button style={{ backgroundColor: '#0066ff' }} className="font-semibold shrink-0">
                <ClipboardList className="mr-2 h-4 w-4" />
                Start Assessment
              </Button>
            </Link>
          )}
          {latestAssessment?.status === 'completed' && (
            <Link href="/documents">
              <Button style={{ backgroundColor: '#0066ff' }} className="font-semibold shrink-0">
                <FileText className="mr-2 h-4 w-4" />
                Generate SSP
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Controls Completed"
          value={score !== null ? `${Math.round((score / 100) * 110)}/110` : '0/110'}
          sub="NIST 800-171 controls"
          color={scoreColor}
        />
        <StatCard
          label="Compliance Score"
          value={score !== null ? `${score}%` : '--'}
          sub={score !== null ? 'of applicable controls' : 'Start assessment'}
        />
        <StatCard
          label="Documents Generated"
          value={docCount}
          sub="SSPs and POA&Ms"
        />
        <StatCard
          label="Open Gaps"
          value={latestAssessment?.status === 'completed' ? Math.round((1 - (score ?? 0) / 100) * 110) : '--'}
          sub="Controls to remediate"
          color={score !== null && score < 80 ? '#ef4444' : undefined}
        />
      </div>

      {/* Compliance Score Card */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div
          className="lg:col-span-1 rounded-xl border p-6 flex flex-col items-center justify-center"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <p className="text-xs font-medium uppercase tracking-wider mb-4" style={{ color: '#64748b' }}>
            Compliance Score
          </p>
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 144 144">
              <circle cx="72" cy="72" r="60" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
              <circle
                cx="72" cy="72" r="60"
                fill="none"
                stroke={scoreColor}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 60}`}
                strokeDashoffset={`${2 * Math.PI * 60 * (1 - (score ?? 0) / 100)}`}
                style={{ transition: 'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div className="text-center z-10">
              <p className="text-3xl font-bold" style={{ color: scoreColor }}>{score ?? 0}%</p>
              <p className="text-xs" style={{ color: '#64748b' }}>of 110</p>
            </div>
          </div>
          {score === null && (
            <p className="text-sm mt-4 text-center" style={{ color: '#94a3b8' }}>
              Complete your assessment to see your score
            </p>
          )}
        </div>

        {/* Quick Actions */}
        <div
          className="lg:col-span-2 rounded-xl border p-6"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#64748b' }}>
            Quick Actions
          </h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              {
                href: '/assessment',
                icon: ClipboardList,
                label: 'Start CMMC Assessment',
                desc: '14-domain questionnaire',
                color: '#0066ff',
              },
              {
                href: '/documents',
                icon: FileText,
                label: 'View My Documents',
                desc: 'SSPs and POA&Ms',
                color: '#22c55e',
              },
              {
                href: '/dashboard/gaps',
                icon: AlertTriangle,
                label: 'Track Remediation',
                desc: 'Close compliance gaps',
                color: '#eab308',
              },
            ].map(({ href, icon: Icon, label, desc, color }) => (
              <Link key={href} href={href}>
                <div
                  className="rounded-lg border p-4 hover:border-opacity-50 transition-all group cursor-pointer h-full"
                  style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${color}18` }}
                  >
                    <Icon className="h-4.5 w-4.5" style={{ color }} />
                  </div>
                  <p className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">{label}</p>
                  <p className="text-xs mt-1" style={{ color: '#64748b' }}>{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div
        className="rounded-xl border p-6"
        style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: '#64748b' }}>
            Recent Activity
          </h2>
          {documents && documents.length > 0 && (
            <Link href="/documents">
              <Button variant="ghost" size="sm" className="text-xs" style={{ color: '#0066ff' }}>
                View all <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          )}
        </div>

        {documents && documents.length > 0 ? (
          <div className="space-y-3">
            {latestAssessment && (
              <div className="flex items-center gap-3 py-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(0,102,255,0.15)' }}>
                  <ClipboardList className="h-4 w-4" style={{ color: '#0066ff' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white">Assessment {latestAssessment.status}</p>
                  <p className="text-xs" style={{ color: '#64748b' }}>
                    {latestAssessment.completed_at
                      ? new Date(latestAssessment.completed_at).toLocaleDateString()
                      : new Date(latestAssessment.created_at).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-xs font-medium" style={{ color: latestAssessment.score !== null ? '#22c55e' : '#94a3b8' }}>
                  {latestAssessment.score !== null ? `${latestAssessment.score}%` : 'In Progress'}
                </span>
              </div>
            )}
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center gap-3 py-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(34,197,94,0.15)' }}>
                  <FileText className="h-4 w-4 text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white">{doc.type === 'SSP' ? 'System Security Plan generated' : 'POA&M generated'}</p>
                  <p className="text-xs" style={{ color: '#64748b' }}>
                    {new Date(doc.generated_at).toLocaleDateString()}
                  </p>
                </div>
                <Link href="/documents">
                  <Button variant="ghost" size="sm" className="text-xs h-7" style={{ color: '#0066ff' }}>
                    Download
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
              style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
              <TrendingUp className="h-6 w-6" style={{ color: '#475569' }} />
            </div>
            <p className="text-sm font-medium" style={{ color: '#94a3b8' }}>No activity yet</p>
            <p className="text-xs mt-1" style={{ color: '#475569' }}>
              Complete your assessment to get started
            </p>
            <Link href="/assessment" className="mt-4 inline-block">
              <Button size="sm" style={{ backgroundColor: '#0066ff' }} className="font-semibold">
                Start Assessment
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
