import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import {
  ClipboardList,
  FileText,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  ChevronRight,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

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
    .from('ssp_documents')
    .select('id, type, generated_at, status')
    .eq('user_id', user?.id)
    .order('generated_at', { ascending: false })
    .limit(5)

  const firstName = profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there'
  const companyName = profile?.company_name || 'Your Organization'
  const score = latestAssessment?.score ?? null
  const assessmentStatus = latestAssessment?.status ?? 'not_started'
  const docCount = documents?.length ?? 0

  const getScoreColor = (s: number) => {
    if (s >= 80) return 'text-green-400'
    if (s >= 50) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBgColor = (s: number) => {
    if (s >= 80) return 'bg-green-900/30 border-green-800/50'
    if (s >= 50) return 'bg-yellow-900/30 border-yellow-800/50'
    return 'bg-red-900/30 border-red-800/50'
  }

  const getStatusBadge = () => {
    if (assessmentStatus === 'completed' && score !== null) {
      if (score >= 80) return { label: 'On Track', color: 'bg-green-900/40 text-green-400 border-green-800' }
      if (score >= 50) return { label: 'Needs Work', color: 'bg-yellow-900/40 text-yellow-400 border-yellow-800' }
      return { label: 'At Risk', color: 'bg-red-900/40 text-red-400 border-red-800' }
    }
    if (assessmentStatus === 'draft') {
      return { label: 'In Progress', color: 'bg-blue-900/40 text-blue-400 border-blue-800' }
    }
    return { label: 'Not Started', color: 'bg-slate-800/60 text-slate-400 border-slate-700' }
  }

  const statusBadge = getStatusBadge()

  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Welcome back, {firstName}</h1>
          <p className="text-slate-400 mt-0.5">{companyName}</p>
        </div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${statusBadge.color}`}>
          CMMC Status: {statusBadge.label}
        </span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Controls Completed"
          value={score !== null ? `${Math.round(score * 1.1)}/110` : '0/110'}
          icon={<CheckCircle2 className="h-4 w-4 text-blue-400" />}
        />
        <StatCard
          label="Compliance Score"
          value={score !== null ? `${score}%` : '--'}
          icon={<TrendingUp className="h-4 w-4 text-blue-400" />}
          valueClass={score !== null ? getScoreColor(score) : 'text-slate-400'}
        />
        <StatCard
          label="Documents Generated"
          value={String(docCount)}
          icon={<FileText className="h-4 w-4 text-blue-400" />}
        />
        <StatCard
          label="Open Gaps"
          value={score !== null ? `${Math.round((1 - score / 100) * 110)}` : '--'}
          icon={<AlertTriangle className="h-4 w-4 text-blue-400" />}
          valueClass={score !== null && score < 80 ? 'text-yellow-400' : 'text-slate-300'}
        />
      </div>

      {/* Compliance score card */}
      <div className={`rounded-xl border p-6 ${score !== null ? getScoreBgColor(score) : 'bg-[#0d1526] border-white/8'}`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white mb-1">
              {score !== null ? 'Your CMMC Compliance Score' : 'Start Your CMMC Assessment'}
            </h2>
            <p className="text-slate-400 text-sm">
              {score !== null
                ? `You have completed your CMMC Level 2 self-assessment covering all 14 control families.`
                : 'Answer 60+ plain-English questions to generate your compliance score and documents.'}
            </p>
          </div>
          {score !== null ? (
            <div className="text-center flex-shrink-0">
              <div className={`text-5xl font-bold ${getScoreColor(score)}`}>{score}%</div>
              <div className="text-slate-400 text-sm mt-1">out of 110 controls</div>
            </div>
          ) : null}
          <Link href={assessmentStatus === 'draft' ? '/assessment' : '/assessment'}>
            <Button className="bg-blue-600 hover:bg-blue-500 text-white flex-shrink-0">
              {assessmentStatus === 'completed'
                ? 'Re-Take Assessment'
                : assessmentStatus === 'draft'
                ? 'Continue Assessment'
                : 'Start Assessment'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick action cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <ActionCard
          href="/assessment"
          icon={<ClipboardList className="h-6 w-6 text-blue-400" />}
          title="CMMC Assessment"
          description="Complete your 14-domain self-assessment to identify compliance gaps."
          cta={assessmentStatus === 'draft' ? 'Continue' : assessmentStatus === 'completed' ? 'Review' : 'Start'}
        />
        <ActionCard
          href="/documents"
          icon={<FileText className="h-6 w-6 text-blue-400" />}
          title="Generate Documents"
          description="Create your System Security Plan (SSP) and POA&M from your assessment."
          cta="View Documents"
        />
        <ActionCard
          href="/settings"
          icon={<Clock className="h-6 w-6 text-blue-400" />}
          title="Account & Billing"
          description="Manage your subscription, download invoices, and update account details."
          cta="Manage"
        />
      </div>

      {/* Recent documents */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Recent Documents</h2>
          <Link href="/documents" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1">
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {documents && documents.length > 0 ? (
          <div className="space-y-2">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="bg-[#0d1526] border border-white/8 rounded-lg px-4 py-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-blue-400 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-white">
                      {doc.type === 'SSP' ? 'System Security Plan (SSP)' : 'Plan of Action & Milestones (POA&M)'}
                    </div>
                    <div className="text-xs text-slate-500">
                      {new Date(doc.generated_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${
                  doc.status === 'final'
                    ? 'bg-green-900/30 text-green-400 border-green-800'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}>
                  {doc.status === 'final' ? 'Final' : 'Draft'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#0d1526] border border-white/8 rounded-xl p-10 text-center">
            <FileText className="h-10 w-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 text-sm mb-4">
              No documents yet. Complete your assessment to generate your SSP and POA&amp;M.
            </p>
            <Link href="/assessment">
              <Button variant="outline" size="sm" className="border-white/10 text-slate-300 hover:text-white">
                Start Assessment
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon,
  valueClass = 'text-white',
}: {
  label: string
  value: string
  icon: React.ReactNode
  valueClass?: string
}) {
  return (
    <div className="bg-[#0d1526] border border-white/8 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-500 font-medium">{label}</span>
        {icon}
      </div>
      <div className={`text-2xl font-bold ${valueClass}`}>{value}</div>
    </div>
  )
}

function ActionCard({
  href,
  icon,
  title,
  description,
  cta,
}: {
  href: string
  icon: React.ReactNode
  title: string
  description: string
  cta: string
}) {
  return (
    <div className="bg-[#0d1526] border border-white/8 rounded-xl p-5 hover:border-blue-800/50 transition-colors group">
      <div className="bg-blue-950/50 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-white mb-1">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">{description}</p>
      <Link href={href}>
        <Button
          variant="outline"
          size="sm"
          className="border-white/10 text-slate-300 hover:text-white hover:border-blue-600/50 group-hover:border-blue-600/50 w-full"
        >
          {cta}
          <ChevronRight className="ml-auto h-4 w-4" />
        </Button>
      </Link>
    </div>
  )
}
