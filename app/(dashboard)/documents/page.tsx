import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { FileText, Download, Plus, AlertCircle, CheckCircle2, Clock } from 'lucide-react'
import { GenerateDocumentButton } from './generate-button'

export const dynamic = 'force-dynamic'

export default async function DocumentsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: documents } = await supabase
    .from('veridat_documents')
    .select('*')
    .eq('user_id', user?.id)
    .order('generated_at', { ascending: false })

  const { data: latestAssessment } = await supabase
    .from('assessments')
    .select('id, status, score, completed_at')
    .eq('user_id', user?.id)
    .eq('status', 'completed')
    .order('completed_at', { ascending: false })
    .limit(1)
    .single()

  const canGenerate = !!latestAssessment

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="h-6 w-6" style={{ color: '#0066ff' }} />
            Documents
          </h1>
          <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
            Your generated SSPs and POA&Ms
          </p>
        </div>

        <GenerateDocumentButton
          assessmentId={latestAssessment?.id}
          canGenerate={canGenerate}
          userId={user?.id ?? ''}
        />
      </div>

      {!canGenerate && (
        <div
          className="rounded-xl border p-5 flex items-start gap-3"
          style={{ backgroundColor: 'rgba(234,179,8,0.05)', borderColor: 'rgba(234,179,8,0.2)' }}
        >
          <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" style={{ color: '#eab308' }} />
          <div>
            <p className="text-sm font-medium" style={{ color: '#eab308' }}>
              Complete your assessment first
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>
              Document generation requires a completed CMMC assessment.{' '}
              <Link href="/assessment" style={{ color: '#0066ff' }} className="hover:underline">
                Start your assessment →
              </Link>
            </p>
          </div>
        </div>
      )}

      {latestAssessment && (
        <div
          className="rounded-xl border p-5 flex items-center gap-4"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(34,197,94,0.2)' }}
        >
          <CheckCircle2 className="h-6 w-6 shrink-0 text-green-400" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">Assessment Complete</p>
            <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>
              Score: {latestAssessment.score}% · Completed {new Date(latestAssessment.completed_at).toLocaleDateString()}
            </p>
          </div>
          <span className="text-2xl font-bold" style={{ color: latestAssessment.score >= 80 ? '#22c55e' : latestAssessment.score >= 50 ? '#eab308' : '#ef4444' }}>
            {latestAssessment.score}%
          </span>
        </div>
      )}

      {documents && documents.length > 0 ? (
        <div className="space-y-3">
          {documents.map((doc: {
            id: string
            type: string
            status: string
            generated_at: string
            download_count: number
            assessment_id: string
          }) => (
            <div
              key={doc.id}
              className="rounded-xl border p-5 flex items-center gap-4"
              style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'rgba(0,102,255,0.15)' }}
              >
                <FileText className="h-5 w-5" style={{ color: '#0066ff' }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-white">
                    {doc.type === 'SSP' ? 'System Security Plan (SSP)' : 'Plan of Action & Milestones (POA&M)'}
                  </p>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full border font-medium"
                    style={{
                      backgroundColor: doc.status === 'final' ? 'rgba(34,197,94,0.1)' : 'rgba(234,179,8,0.1)',
                      color: doc.status === 'final' ? '#22c55e' : '#eab308',
                      borderColor: doc.status === 'final' ? 'rgba(34,197,94,0.2)' : 'rgba(234,179,8,0.2)',
                    }}
                  >
                    {doc.status === 'final' ? 'Final' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>
                  Generated {new Date(doc.generated_at).toLocaleDateString()} · {doc.download_count || 0} downloads
                </p>
              </div>
              <Link href={`/documents/${doc.id}`}>
                <Button
                  size="sm"
                  variant="outline"
                  className="border gap-2 shrink-0"
                  style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#94a3b8' }}
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </Button>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl border p-12 text-center"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
          >
            <FileText className="h-7 w-7" style={{ color: '#475569' }} />
          </div>
          <p className="text-sm font-medium text-white mb-1">No documents yet</p>
          <p className="text-xs" style={{ color: '#64748b' }}>
            {canGenerate
              ? 'Generate your first SSP using the button above.'
              : 'Complete your CMMC assessment to generate documents.'}
          </p>
        </div>
      )}
    </div>
  )
}
