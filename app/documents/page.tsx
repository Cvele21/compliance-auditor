'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { useAuth } from '@/components/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { FileText, Download, Plus, CheckCircle, Clock, Eye, AlertTriangle } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'
import { QuestionAnswer } from '@/lib/types'

const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then(mod => mod.PDFDownloadLink),
  { ssr: false }
)

const SSPDocument = dynamic(
  () => import('@/components/documents/ssp-pdf').then(mod => mod.SSPDocument),
  { ssr: false }
)

interface AssessmentData {
  id: string
  answers: QuestionAnswer[]
  score: number
  status: string
  completed_at: string
}

interface DocumentRecord {
  id: string
  type: string
  status: string
  generated_at: string
  download_count: number
}

export default function DocumentsPage() {
  const { user, profile } = useAuth()
  const searchParams = useSearchParams()
  const scoreParam = searchParams.get('score')

  const [assessment, setAssessment] = useState<AssessmentData | null>(null)
  const [documents, setDocuments] = useState<DocumentRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return
      const supabase = createClient()

      const { data: assessmentData } = await supabase
        .from('assessments')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (assessmentData) setAssessment(assessmentData as AssessmentData)

      const { data: docsData } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('generated_at', { ascending: false })

      if (docsData) setDocuments(docsData as DocumentRecord[])

      setLoading(false)
    }

    fetchData()
  }, [user])

  const handleGenerate = async () => {
    if (!user || !assessment) return
    setGenerating(true)
    const supabase = createClient()

    const { data } = await supabase
      .from('documents')
      .insert({
        user_id: user.id,
        type: 'SSP',
        assessment_id: assessment.id,
        generated_at: new Date().toISOString(),
        download_count: 0,
        status: 'draft',
      })
      .select()
      .single()

    if (data) {
      setDocuments(prev => [data as DocumentRecord, ...prev])
    }

    setGenerating(false)
  }

  const answersMap = assessment?.answers?.reduce((acc, a) => {
    acc[a.question_id] = a
    return acc
  }, {} as Record<string, QuestionAnswer>) || {}

  const canGenerate = assessment?.status === 'completed'

  if (loading) return <div className="py-20"><Spinner className="mx-auto" /></div>

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Documents</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Generate and download your compliance documents
          </p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={!canGenerate || generating}
          className="flex items-center gap-2 bg-electric-500 hover:bg-electric-600 disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-lg font-medium text-sm transition-colors"
        >
          {generating ? <Spinner className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          Generate SSP
        </button>
      </div>

      {/* Score Banner */}
      {(scoreParam || assessment?.score) && (
        <div className="glass-card p-4 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
          <div>
            <p className="text-sm font-medium text-white">
              Assessment Complete — Score: {scoreParam || assessment?.score}/110
            </p>
            <p className="text-xs text-muted-foreground">
              You can now generate your System Security Plan document.
            </p>
          </div>
        </div>
      )}

      {!canGenerate && !scoreParam && (
        <div className="glass-card p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0" />
          <div>
            <p className="text-sm font-medium text-white">Assessment Required</p>
            <p className="text-xs text-muted-foreground">
              Complete your CMMC assessment before generating documents.{' '}
              <a href="/assessment" className="text-electric-500 hover:text-electric-400">Start now →</a>
            </p>
          </div>
        </div>
      )}

      {/* Documents List */}
      {documents.length > 0 ? (
        <div className="space-y-3">
          {documents.map(doc => (
            <div key={doc.id} className="glass-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-electric-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-electric-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    System Security Plan ({doc.type})
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Generated {new Date(doc.generated_at).toLocaleDateString()} • Downloads: {doc.download_count}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`compliance-badge ${doc.status === 'final' ? 'compliance-badge-pass' : 'compliance-badge-warn'}`}>
                  {doc.status === 'final' ? 'Final' : 'Draft'}
                </span>
                {typeof window !== 'undefined' && assessment && SSPDocument && (
                  <PDFDownloadLink
                    document={
                      <SSPDocument
                        companyName={profile?.company_name || 'Company'}
                        ownerName={profile?.full_name || 'Owner'}
                        answers={answersMap}
                        score={assessment.score || 0}
                        date={new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      />
                    }
                    fileName={`SSP_${profile?.company_name?.replace(/\s+/g, '_') || 'Company'}_${new Date().toISOString().split('T')[0]}.pdf`}
                    className="flex items-center gap-1.5 bg-electric-500 hover:bg-electric-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                  >
                    {((params: any) =>
                      params.loading ? (
                        <span className="flex items-center gap-1.5"><Spinner className="w-3 h-3" /> Preparing...</span>
                      ) : (
                        <span className="flex items-center gap-1.5"><Download className="w-3.5 h-3.5" /> Download PDF</span>
                      )
                    ) as any}
                  </PDFDownloadLink>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-6">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="w-12 h-12 text-muted-foreground/50 mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">No Documents Yet</h2>
            <p className="text-muted-foreground text-sm max-w-md">
              Complete your assessment and click &ldquo;Generate SSP&rdquo; to create your first
              System Security Plan document.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
