'use client'

import { useState, useEffect, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Download, Eye, Plus, CheckCircle, Clock } from 'lucide-react'
import { useAuth } from '@/components/layout/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { formatDate } from '@/lib/utils'
import dynamic from 'next/dynamic'

const PDFDownloadButton = dynamic(
  () => import('@/components/documents/pdf-download-button').then(mod => ({ default: mod.PDFDownloadButton })),
  { ssr: false, loading: () => <Button disabled>Preparing PDF...</Button> }
)

interface DocRecord {
  id: string
  type: string
  assessment_id: string
  generated_at: string
  download_count: number
  status: string
}

export default function DocumentsPage() {
  return (
    <Suspense fallback={<DashboardLayout><div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-2 border-electric border-t-transparent" /></div></DashboardLayout>}>
      <DocumentsPageInner />
    </Suspense>
  )
}

function DocumentsPageInner() {
  const { user, profile } = useAuth()
  const searchParams = useSearchParams()
  const [documents, setDocuments] = useState<DocRecord[]>([])
  const [latestAssessment, setLatestAssessment] = useState<{ id: string; answers: Record<string, Record<number, { answer: string; notes: string }>>; score: number } | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const assessmentId = searchParams.get('assessment')
  const scoreParam = searchParams.get('score')
  const totalParam = searchParams.get('total')
  const percentageParam = searchParams.get('percentage')

  const loadData = useCallback(async () => {
    if (!user) return

    const [docsRes, assessRes] = await Promise.all([
      supabase.from('documents').select('*').eq('user_id', user.id).order('generated_at', { ascending: false }),
      supabase.from('assessments').select('*').eq('user_id', user.id).eq('status', 'completed').order('completed_at', { ascending: false }).limit(1).single(),
    ])

    if (docsRes.data) setDocuments(docsRes.data)
    if (assessRes.data) {
      setLatestAssessment({
        id: assessRes.data.id,
        answers: assessRes.data.answers as Record<string, Record<number, { answer: string; notes: string }>>,
        score: assessRes.data.score || 0,
      })
    }
    setLoading(false)
  }, [user, supabase])

  useEffect(() => {
    loadData()
  }, [loadData])

  async function handleGenerateSSP() {
    if (!user || !latestAssessment) return

    const { data } = await supabase.from('documents').insert({
      user_id: user.id,
      type: 'SSP',
      assessment_id: latestAssessment.id,
      generated_at: new Date().toISOString(),
      download_count: 0,
      status: 'draft',
    }).select().single()

    if (data) {
      setDocuments(prev => [data, ...prev])
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Documents</h1>
            <p className="text-muted-foreground mt-1">Generated SSP and POA&M files</p>
          </div>
          <Button
            onClick={handleGenerateSSP}
            disabled={!latestAssessment}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Generate SSP
          </Button>
        </div>

        {assessmentId && scoreParam && (
          <Card className="bg-green-500/10 border-green-500/20">
            <CardContent className="p-4 flex items-center gap-4">
              <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
              <div>
                <p className="font-medium text-green-400">Assessment Complete!</p>
                <p className="text-sm text-muted-foreground">
                  Score: {scoreParam}/{totalParam} controls passing ({percentageParam}%).
                  You can now generate your SSP document.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {!latestAssessment && !loading && (
          <Card className="bg-card border-navy-border">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold mb-2">No Assessment Completed</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Complete your CMMC assessment first to generate compliance documents.
              </p>
              <Button variant="outline" asChild>
                <a href="/assessment">Start Assessment</a>
              </Button>
            </CardContent>
          </Card>
        )}

        {documents.length > 0 && (
          <div className="space-y-4">
            {documents.map((doc) => (
              <Card key={doc.id} className="bg-card border-navy-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-electric/10 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-electric" />
                      </div>
                      <div>
                        <p className="font-medium">{doc.type === 'SSP' ? 'System Security Plan' : 'Plan of Action & Milestones'}</p>
                        <p className="text-xs text-muted-foreground">
                          Generated {formatDate(doc.generated_at)} &bull; Downloads: {doc.download_count}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        doc.status === 'final'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {doc.status === 'final' ? (
                          <span className="flex items-center gap-1"><CheckCircle className="h-3 w-3" /> Final</span>
                        ) : (
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Draft</span>
                        )}
                      </span>
                      {latestAssessment && (
                        <PDFDownloadButton
                          companyName={profile?.company_name || 'Company'}
                          ownerName={profile?.full_name || 'Owner'}
                          answers={latestAssessment.answers}
                          score={latestAssessment.score}
                        />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {latestAssessment && documents.length === 0 && (
          <Card className="bg-card border-navy-border">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-electric/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-electric" />
              </div>
              <h3 className="font-semibold mb-2">Ready to Generate</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Your assessment is complete. Generate your System Security Plan now.
              </p>
              <Button onClick={handleGenerateSSP} className="gap-2">
                <Plus className="h-4 w-4" />
                Generate SSP
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
