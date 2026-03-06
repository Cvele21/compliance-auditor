'use client'

import { useState } from 'react'
import { FileText, Download, Shield, AlertCircle, CheckCircle, Loader2, Clock, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { generateSSPMarkdown } from '@/lib/pdf/ssp-generator'
import type { AnswerValue } from '@/lib/cmmc/questions'

interface GeneratedDoc {
  id: string
  type: string
  generated_at: string
  download_count: number
  status: string
  assessment_id: string
}

interface DocumentsClientProps {
  userId: string
  profile?: { full_name?: string; company_name?: string } | null
  assessment?: {
    id: string
    answers: Record<string, { value: AnswerValue; notes: string }>
    status: string
    score: number
    completed_at?: string
  } | null
  generatedDocs: GeneratedDoc[]
}

export function DocumentsClient({ userId, profile, assessment, generatedDocs }: DocumentsClientProps) {
  const [generating, setGenerating] = useState(false)
  const [previewing, setPreviewing] = useState(false)
  const [previewContent, setPreviewContent] = useState('')
  const [docs, setDocs] = useState(generatedDocs)

  const isCompleted = assessment?.status === 'completed'
  const score = assessment?.score ?? 0
  const companyName = profile?.company_name || 'Your Company'
  const systemOwner = profile?.full_name || 'System Owner'

  const handleGenerateSSP = async () => {
    if (!assessment) return
    setGenerating(true)

    try {
      const res = await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'SSP',
          assessmentId: assessment.id,
          companyName,
          systemOwner,
          score,
          answers: assessment.answers,
        }),
      })

      if (!res.ok) throw new Error('Generation failed')
      const data = await res.json()
      setDocs((prev) => [data.document, ...prev])
    } catch (err) {
      console.error(err)
    } finally {
      setGenerating(false)
    }
  }

  const handlePreview = () => {
    if (!assessment) return
    const markdown = generateSSPMarkdown({
      companyName,
      systemOwner,
      dateGenerated: new Date().toISOString(),
      score,
      answers: assessment.answers,
    })
    setPreviewContent(markdown)
    setPreviewing(true)
  }

  const handleDownload = async (doc: GeneratedDoc) => {
    if (!assessment) return
    const markdown = generateSSPMarkdown({
      companyName,
      systemOwner,
      dateGenerated: doc.generated_at,
      score,
      answers: assessment.answers,
    })

    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${companyName.replace(/\s+/g, '-')}-SSP-${new Date(doc.generated_at).toISOString().split('T')[0]}.md`
    a.click()
    URL.revokeObjectURL(url)

    await fetch('/api/documents', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ documentId: doc.id }),
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Documents</h1>
        <p className="text-muted-foreground mt-1">Generate and download your compliance documents.</p>
      </div>

      {/* SSP Generation Card */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">System Security Plan (SSP)</h2>
              <p className="text-sm text-muted-foreground">NIST SP 800-171 Rev 2 — Full Documentation</p>
            </div>
          </div>
          {isCompleted && (
            <div className="bg-green-500/10 text-green-400 border border-green-500/20 text-xs font-medium px-2.5 py-1 rounded-full">
              Assessment Complete
            </div>
          )}
        </div>

        <div className="space-y-3 mb-6">
          <p className="text-sm text-muted-foreground">
            Your SSP is automatically generated from your assessment answers. It includes:
          </p>
          <ul className="space-y-1.5">
            {[
              'Cover page with company and system information',
              'Implementation status for all 110 NIST 800-171 controls',
              'Auto-generated Plan of Action & Milestones (POA&M)',
              'Signature blocks for System Owner and ISSO',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {!isCompleted && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 flex items-start gap-3 mb-4">
            <AlertCircle className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-yellow-400">Assessment required</p>
              <p className="text-xs text-muted-foreground mt-1">
                Complete your CMMC assessment to generate your SSP.
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          <Button
            onClick={handleGenerateSSP}
            disabled={!isCompleted || generating}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            {generating ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</>
            ) : (
              <><FileText className="h-4 w-4" /> Generate SSP</>
            )}
          </Button>
          {isCompleted && (
            <Button
              variant="outline"
              onClick={handlePreview}
              className="border-border text-white gap-2"
            >
              <Eye className="h-4 w-4" /> Preview
            </Button>
          )}
        </div>
      </div>

      {/* Document List */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">Generated Documents</h2>
        {docs.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-white font-medium">No documents yet</p>
            <p className="text-sm text-muted-foreground mt-1">Complete your assessment and generate your first SSP.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {docs.map((doc) => (
              <div key={doc.id} className="bg-card border border-border rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{doc.type} — {companyName}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">
                        {new Date(doc.generated_at).toLocaleDateString()}
                      </p>
                      <span className="text-muted-foreground">·</span>
                      <p className="text-xs text-muted-foreground">{doc.download_count} downloads</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    doc.status === 'final'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {doc.status === 'final' ? 'Final' : 'Draft'}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownload(doc)}
                    className="border-border text-white gap-1"
                  >
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewing && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-lg w-full max-w-4xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-semibold text-white">SSP Preview — {companyName}</h3>
              <Button variant="ghost" size="sm" onClick={() => setPreviewing(false)} className="text-muted-foreground">
                ✕
              </Button>
            </div>
            <div className="overflow-y-auto p-6 flex-1">
              <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono leading-relaxed">
                {previewContent}
              </pre>
            </div>
            <div className="p-4 border-t border-border flex justify-end">
              <Button
                onClick={() => {
                  const blob = new Blob([previewContent], { type: 'text/markdown' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = `${companyName.replace(/\s+/g, '-')}-SSP-preview.md`
                  a.click()
                  URL.revokeObjectURL(url)
                }}
                className="bg-primary hover:bg-primary/90 gap-2"
              >
                <Download className="h-4 w-4" /> Download Preview
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
