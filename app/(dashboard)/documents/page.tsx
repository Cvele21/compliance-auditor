'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Assessment } from '@/lib/types'
import {
  FileText,
  Download,
  Shield,
  CheckCircle,
  AlertTriangle,
  Loader2,
  ChevronRight,
  Clock,
  Plus,
} from 'lucide-react'
import Link from 'next/link'
import { Suspense } from 'react'

interface Document {
  id: string
  type: string
  status: string
  generated_at: string
  download_count: number
  assessment_id: string | null
}

function DocumentsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  const [assessment, setAssessment] = useState<Assessment | null>(null)
  const [documents, setDocuments] = useState<Document[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showSuccess, setShowSuccess] = useState(searchParams.get('from') === 'assessment')

  useEffect(() => {
    loadData()
    if (showSuccess) {
      setTimeout(() => setShowSuccess(false), 5000)
    }
  }, [])

  const loadData = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const [{ data: assessmentData }, { data: docsData }] = await Promise.all([
      supabase
        .from('assessments')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('completed_at', { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('generated_at', { ascending: false }),
    ])

    setAssessment(assessmentData)
    setDocuments(docsData || [])
    setIsLoading(false)
  }

  const handleGenerateDocument = async (type: 'SSP' | 'POAM') => {
    if (!assessment) return
    setIsGenerating(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('documents')
      .insert({
        user_id: user.id,
        type,
        assessment_id: assessment.id,
        status: 'draft',
        generated_at: new Date().toISOString(),
        download_count: 0,
      })
      .select()
      .single()

    if (!error && data) {
      setDocuments((prev) => [data, ...prev])
    }

    setIsGenerating(false)
  }

  const scorePercent = assessment ? Math.round((assessment.score / 110) * 100) : 0

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" style={{ color: '#0066ff' }} />
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Assessment complete banner */}
      {showSuccess && assessment && (
        <div
          className="rounded-xl border p-5 flex items-center gap-4"
          style={{ backgroundColor: 'rgba(74,222,128,0.08)', borderColor: 'rgba(74,222,128,0.3)' }}
        >
          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(74,222,128,0.2)' }}>
            <CheckCircle className="h-5 w-5" style={{ color: '#4ade80' }} />
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold">Assessment Complete!</p>
            <p className="text-slate-400 text-sm">Your score: <span className="font-semibold" style={{ color: '#4ade80' }}>{assessment.score}/110 controls</span> ({scorePercent}% compliant). Generate your SSP to get audit-ready.</p>
          </div>
          <button onClick={() => setShowSuccess(false)} className="text-slate-500 hover:text-white text-lg leading-none">×</button>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Documents</h1>
        <p className="text-slate-400 text-sm">Generate and download your CMMC compliance documents</p>
      </div>

      {/* Score summary if assessment exists */}
      {assessment && (
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="rounded-xl border p-4 flex items-center gap-3" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(74,222,128,0.15)' }}>
              <CheckCircle className="h-4 w-4" style={{ color: '#4ade80' }} />
            </div>
            <div>
              <div className="text-white font-bold text-lg">{assessment.score}/110</div>
              <div className="text-slate-400 text-xs">Controls Passed</div>
            </div>
          </div>
          <div className="rounded-xl border p-4 flex items-center gap-3" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(251,191,36,0.15)' }}>
              <AlertTriangle className="h-4 w-4" style={{ color: '#fbbf24' }} />
            </div>
            <div>
              <div className="text-white font-bold text-lg">{110 - assessment.score}</div>
              <div className="text-slate-400 text-xs">Gaps Identified</div>
            </div>
          </div>
          <div className="rounded-xl border p-4 flex items-center gap-3" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(0,102,255,0.15)' }}>
              <Shield className="h-4 w-4" style={{ color: '#0066ff' }} />
            </div>
            <div>
              <div className="text-white font-bold text-lg">{scorePercent}%</div>
              <div className="text-slate-400 text-xs">CMMC Compliant</div>
            </div>
          </div>
        </div>
      )}

      {/* Document generation cards */}
      <div className="grid sm:grid-cols-2 gap-6">
        {/* SSP Card */}
        <div
          className="rounded-xl border p-6"
          style={{ backgroundColor: '#0d1526', borderColor: assessment ? 'rgba(0,102,255,0.3)' : 'rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(0,102,255,0.15)' }}>
              <FileText className="h-6 w-6" style={{ color: '#0066ff' }} />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">System Security Plan</h3>
              <p className="text-slate-400 text-sm">SSP — NIST SP 800-171 Format</p>
            </div>
          </div>

          <p className="text-slate-400 text-sm mb-5 leading-relaxed">
            Auto-generated SSP covering all 110 NIST 800-171 controls. Includes system overview, control implementation status, and POA&M summary. CMMC assessor-ready format.
          </p>

          <ul className="space-y-1.5 mb-6">
            {[
              'Cover page with classification',
              'System overview and environment',
              'All 110 controls with implementation status',
              'POA&M gap summary',
              'Signature page',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle className="h-3.5 w-3.5 flex-shrink-0" style={{ color: '#4ade80' }} />
                {item}
              </li>
            ))}
          </ul>

          {!assessment ? (
            <div>
              <div
                className="text-center py-3 rounded-lg text-sm text-slate-500 mb-3"
                style={{ backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                Complete your assessment first
              </div>
              <Link
                href="/assessment"
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-white font-medium text-sm transition-all hover:opacity-90"
                style={{ backgroundColor: '#0066ff' }}
              >
                Start Assessment <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <button
              onClick={() => handleGenerateDocument('SSP')}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: '#0066ff' }}
            >
              {isGenerating ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</>
              ) : (
                <><Plus className="h-4 w-4" /> Generate SSP</>
              )}
            </button>
          )}
        </div>

        {/* POA&M Card */}
        <div
          className="rounded-xl border p-6"
          style={{ backgroundColor: '#0d1526', borderColor: assessment ? 'rgba(251,191,36,0.3)' : 'rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(251,191,36,0.1)' }}>
              <AlertTriangle className="h-6 w-6" style={{ color: '#fbbf24' }} />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">Plan of Action & Milestones</h3>
              <p className="text-slate-400 text-sm">POA&M — Gap Remediation Plan</p>
            </div>
          </div>

          <p className="text-slate-400 text-sm mb-5 leading-relaxed">
            Every gap in your assessment becomes a tracked remediation item. Assign owners, set target dates, and show auditors your path to full compliance.
          </p>

          <ul className="space-y-1.5 mb-6">
            {[
              'All gaps from your assessment',
              'Control ID and gap description',
              'Planned remediation steps',
              'Responsible party fields',
              'Target completion dates',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle className="h-3.5 w-3.5 flex-shrink-0" style={{ color: '#fbbf24' }} />
                {item}
              </li>
            ))}
          </ul>

          {!assessment ? (
            <div>
              <div
                className="text-center py-3 rounded-lg text-sm text-slate-500 mb-3"
                style={{ backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                Complete your assessment first
              </div>
              <Link
                href="/assessment"
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-white font-medium text-sm transition-all hover:opacity-90"
                style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                Start Assessment <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <button
              onClick={() => handleGenerateDocument('POAM')}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.3)' }}
            >
              {isGenerating ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</>
              ) : (
                <><Plus className="h-4 w-4" /> Generate POA&M</>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Generated documents list */}
      <div className="rounded-xl border" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="p-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <h3 className="text-white font-semibold">Generated Documents</h3>
          <p className="text-slate-400 text-xs mt-0.5">{documents.length} document{documents.length !== 1 ? 's' : ''}</p>
        </div>

        {documents.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="h-10 w-10 mx-auto mb-3" style={{ color: 'rgba(255,255,255,0.1)' }} />
            <p className="text-slate-400 text-sm">No documents generated yet</p>
            <p className="text-slate-600 text-xs mt-1">Complete your assessment to generate your SSP and POA&M</p>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center gap-4 px-5 py-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: doc.type === 'SSP' ? 'rgba(0,102,255,0.15)' : 'rgba(251,191,36,0.1)' }}
                >
                  {doc.type === 'SSP'
                    ? <FileText className="h-4 w-4" style={{ color: '#0066ff' }} />
                    : <AlertTriangle className="h-4 w-4" style={{ color: '#fbbf24' }} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-white text-sm font-medium">{doc.type === 'SSP' ? 'System Security Plan' : 'Plan of Action & Milestones'}</p>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full"
                      style={{ backgroundColor: 'rgba(74,222,128,0.15)', color: '#4ade80' }}
                    >
                      {doc.status}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs flex items-center gap-1 mt-0.5">
                    <Clock className="h-3 w-3" />
                    Generated {new Date(doc.generated_at).toLocaleDateString()}
                    {doc.download_count > 0 && ` · ${doc.download_count} download${doc.download_count > 1 ? 's' : ''}`}
                  </p>
                </div>
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:opacity-90"
                  style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#60a5fa', border: '1px solid rgba(0,102,255,0.2)' }}
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function DocumentsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" style={{ color: '#0066ff' }} />
      </div>
    }>
      <DocumentsContent />
    </Suspense>
  )
}
