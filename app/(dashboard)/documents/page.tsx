import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  FileText,
  Download,
  Plus,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronRight,
} from 'lucide-react'
import { GenerateDocumentButton } from './generate-document-button'

export const dynamic = 'force-dynamic'

export default async function DocumentsPage() {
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
    .select('id, status, score, completed_at, answers')
    .eq('user_id', user.id)
    .eq('status', 'completed')
    .order('completed_at', { ascending: false })
    .limit(1)
    .single()

  const { data: documents } = await supabase
    .from('ssp_documents')
    .select('*')
    .eq('user_id', user.id)
    .order('generated_at', { ascending: false })

  const hasCompletedAssessment = !!latestAssessment
  const score = latestAssessment?.score ?? null

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Compliance Documents</h1>
          <p className="text-slate-400 mt-1">
            Generate your audit-ready SSP and POA&amp;M from your completed assessment.
          </p>
        </div>
        {hasCompletedAssessment && (
          <GenerateDocumentButton
            userId={user.id}
            assessmentId={latestAssessment.id}
            companyName={profile?.company_name ?? ''}
            ownerName={profile?.full_name ?? ''}
            answers={latestAssessment.answers}
            score={score ?? 0}
          />
        )}
      </div>

      {/* Assessment status banner */}
      {!hasCompletedAssessment ? (
        <div className="bg-[#0d1526] border border-blue-900/50 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-950/60 p-3 rounded-lg flex-shrink-0">
              <AlertCircle className="h-6 w-6 text-blue-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-white mb-1">Complete Your Assessment First</h3>
              <p className="text-slate-400 text-sm">
                You need to complete the CMMC Level 2 assessment before generating documents.
                The assessment takes about 30–45 minutes.
              </p>
            </div>
            <Link href="/assessment" className="flex-shrink-0">
              <Button className="bg-blue-600 hover:bg-blue-500 text-white">
                Start Assessment
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-green-950/20 border border-green-900/50 rounded-xl p-4 flex items-center gap-4">
          <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
          <div className="text-sm">
            <span className="text-white font-medium">Assessment complete</span>
            <span className="text-slate-400"> — Score: </span>
            <span className={`font-semibold ${score && score >= 80 ? 'text-green-400' : score && score >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
              {score}%
            </span>
            <span className="text-slate-400">
              {' '}· Completed {new Date(latestAssessment.completed_at!).toLocaleDateString()}
            </span>
          </div>
        </div>
      )}

      {/* Document types explainer */}
      <div className="grid md:grid-cols-2 gap-4">
        <DocumentTypeCard
          title="System Security Plan (SSP)"
          description="Complete documentation of your security controls implementation across all 110 NIST 800-171 requirements. The primary document your C3PAO auditor will review."
          badge="Required for CMMC"
        />
        <DocumentTypeCard
          title="Plan of Action & Milestones (POA&M)"
          description="Documents all security gaps with planned remediation steps, responsible parties, and target completion dates. Required to document known weaknesses."
          badge="Required for CMMC"
        />
      </div>

      {/* Generated documents */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Generated Documents</h2>
        {documents && documents.length > 0 ? (
          <div className="space-y-2">
            {documents.map((doc) => (
              <DocumentRow key={doc.id} document={doc} />
            ))}
          </div>
        ) : (
          <div className="bg-[#0d1526] border border-white/8 rounded-xl p-12 text-center">
            <FileText className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-white font-medium mb-2">No documents yet</h3>
            <p className="text-slate-400 text-sm mb-6 max-w-sm mx-auto">
              {hasCompletedAssessment
                ? 'Click "Generate Documents" above to create your SSP and POA&M.'
                : 'Complete your CMMC assessment first, then generate your compliance documents here.'}
            </p>
            {!hasCompletedAssessment && (
              <Link href="/assessment">
                <Button className="bg-blue-600 hover:bg-blue-500 text-white">
                  <Plus className="mr-2 h-4 w-4" />
                  Start Assessment
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function DocumentTypeCard({
  title,
  description,
  badge,
}: {
  title: string
  description: string
  badge: string
}) {
  return (
    <div className="bg-[#0d1526] border border-white/8 rounded-xl p-5">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-semibold text-white text-sm">{title}</h3>
        <span className="text-xs px-2 py-0.5 rounded-full border text-blue-400 bg-blue-900/30 border-blue-800 flex-shrink-0">
          {badge}
        </span>
      </div>
      <p className="text-slate-400 text-xs leading-relaxed">{description}</p>
    </div>
  )
}

function DocumentRow({
  document,
}: {
  document: {
    id: string
    type: string
    generated_at: string
    status: string
    download_count: number
  }
}) {
  const typeName = document.type === 'SSP'
    ? 'System Security Plan (SSP)'
    : 'Plan of Action & Milestones (POA&M)'

  return (
    <div className="bg-[#0d1526] border border-white/8 rounded-lg px-4 py-3 flex items-center gap-4">
      <div className="bg-blue-950/50 p-2 rounded-md flex-shrink-0">
        <FileText className="h-4 w-4 text-blue-400" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-white truncate">{typeName}</div>
        <div className="flex items-center gap-3 mt-0.5">
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {new Date(document.generated_at).toLocaleDateString('en-US', {
              year: 'numeric', month: 'short', day: 'numeric',
            })}
          </span>
          <span className="text-xs text-slate-500">
            {document.download_count} download{document.download_count !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
      <span className={`text-xs px-2 py-0.5 rounded-full border ${
        document.status === 'final'
          ? 'bg-green-900/30 text-green-400 border-green-800'
          : 'bg-slate-800 text-slate-400 border-slate-700'
      }`}>
        {document.status === 'final' ? 'Final' : 'Draft'}
      </span>
      <Link href={`/api/documents/${document.id}/download`}>
        <Button variant="outline" size="sm" className="border-white/10 text-slate-300 hover:text-white flex-shrink-0">
          <Download className="h-3.5 w-3.5 mr-1.5" />
          Download
        </Button>
      </Link>
    </div>
  )
}
