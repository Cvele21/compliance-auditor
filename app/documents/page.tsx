'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { FileText, Download, Eye, Loader2, CheckCircle, Plus } from 'lucide-react'
import { SSPGenerator } from '@/components/documents/ssp-generator'

interface DocumentRecord {
  id: string
  type: string
  status: string
  generated_at: string
  download_count: number
}

export default function DocumentsPage() {
  const searchParams = useSearchParams()
  const justCompleted = searchParams.get('completed') === 'true'
  const [documents] = useState<DocumentRecord[]>([])
  const [generating, setGenerating] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const handleGenerate = async () => {
    setGenerating(true)
    setTimeout(() => {
      setShowPreview(true)
      setGenerating(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Documents</h1>
          <p className="text-muted-foreground mt-1">Generate and download compliance documents</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="btn-primary flex items-center gap-2 disabled:opacity-50"
        >
          {generating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          Generate SSP
        </button>
      </div>

      {justCompleted && (
        <div className="glass-card p-4 border-green-500/20 flex items-center gap-3">
          <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-white">Assessment Complete</p>
            <p className="text-xs text-muted-foreground">
              Your CMMC assessment has been submitted. You can now generate your SSP document.
            </p>
          </div>
        </div>
      )}

      {showPreview && <SSPGenerator />}

      {documents.length === 0 && !showPreview ? (
        <div className="glass-card p-12 text-center">
          <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-white mb-2">No documents yet</h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
            Complete your CMMC assessment first, then generate your System Security Plan (SSP) 
            and Plan of Action &amp; Milestones (POA&amp;M).
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {documents.map(doc => (
            <div key={doc.id} className="glass-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-electric-500/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-electric-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{doc.type}</p>
                  <p className="text-xs text-muted-foreground">
                    Generated {new Date(doc.generated_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  doc.status === 'final'
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-yellow-500/10 text-yellow-400'
                }`}>
                  {doc.status}
                </span>
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-white">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-white">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
