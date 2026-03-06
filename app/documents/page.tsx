'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/supabase/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { CONTROL_FAMILIES } from '@/lib/assessment/control-families'
import type { GeneratedDocument, Assessment } from '@/lib/types'
import {
  FileText,
  Download,
  Plus,
  Loader2,
  CheckCircle,
  AlertTriangle,
  Eye,
} from 'lucide-react'
import { formatDate, getScoreColor } from '@/lib/utils'

export default function DocumentsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8"><div className="h-96 rounded-lg border border-navy-border bg-card animate-pulse" /></div>}>
      <DocumentsContent />
    </Suspense>
  )
}

function DocumentsContent() {
  const { user, profile } = useAuth()
  const searchParams = useSearchParams()
  const scoreParam = searchParams.get('score')
  const totalParam = searchParams.get('total')

  const [documents, setDocuments] = useState<GeneratedDocument[]>([])
  const [latestAssessment, setLatestAssessment] = useState<Assessment | null>(null)
  const [generating, setGenerating] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (!user) return
      const supabase = createClient()

      const { data: docs } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('generated_at', { ascending: false })

      const { data: assessments } = await supabase
        .from('assessments')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('completed_at', { ascending: false })
        .limit(1)

      if (docs) setDocuments(docs)
      if (assessments && assessments.length > 0) setLatestAssessment(assessments[0])
      setLoading(false)
    }
    load()
  }, [user])

  const generateDocument = async (type: 'SSP' | 'POAM') => {
    if (!user || !latestAssessment) return
    setGenerating(true)

    const supabase = createClient()
    const { data, error } = await supabase
      .from('documents')
      .insert({
        user_id: user.id,
        type,
        assessment_id: latestAssessment.id,
        generated_at: new Date().toISOString(),
        download_count: 0,
        status: 'draft',
      })
      .select()
      .single()

    if (data) {
      setDocuments(prev => [data, ...prev])
    }
    setGenerating(false)
  }

  const downloadDocument = async (doc: GeneratedDocument) => {
    if (!latestAssessment || !profile) return

    const supabase = createClient()
    await supabase
      .from('documents')
      .update({ download_count: doc.download_count + 1 })
      .eq('id', doc.id)

    const content = generateSSPContent(
      profile.company_name,
      profile.full_name,
      latestAssessment,
      doc.type
    )

    const blob = new Blob([content], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${profile.company_name.replace(/\s+/g, '_')}_${doc.type}_${new Date().toISOString().split('T')[0]}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  const hasCompletedAssessment = !!latestAssessment

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Score Summary (shown after assessment) */}
      {scoreParam && totalParam && (
        <div className="rounded-lg border border-score-green/30 bg-score-green/5 p-6">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-6 w-6 text-score-green" />
            <div>
              <h2 className="text-lg font-semibold text-white">Assessment Complete!</h2>
              <p className="text-sm text-muted-foreground">
                Your compliance score: <span className={getScoreColor(Number(scoreParam), Number(totalParam))}>{scoreParam}/{totalParam}</span>.
                You can now generate your SSP document.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Documents</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Generate and download your compliance documents
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => generateDocument('SSP')}
            disabled={!hasCompletedAssessment || generating}
            className="flex items-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-medium text-white hover:bg-electric-hover disabled:opacity-50 transition-colors"
          >
            {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Generate SSP
          </button>
          <button
            onClick={() => generateDocument('POAM')}
            disabled={!hasCompletedAssessment || generating}
            className="flex items-center gap-2 rounded-lg border border-navy-border px-4 py-2.5 text-sm font-medium text-muted-foreground hover:bg-navy-light hover:text-white disabled:opacity-50 transition-colors"
          >
            {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Generate POA&M
          </button>
        </div>
      </div>

      {!hasCompletedAssessment && !loading && (
        <div className="rounded-lg border border-navy-border bg-card p-8 text-center">
          <AlertTriangle className="h-10 w-10 text-score-yellow mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-white mb-2">Complete Your Assessment First</h3>
          <p className="text-sm text-muted-foreground mb-4">
            You need to complete the CMMC assessment before generating documents.
          </p>
          <a
            href="/assessment"
            className="inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-medium text-white hover:bg-electric-hover transition-colors"
          >
            Start Assessment
          </a>
        </div>
      )}

      {/* Documents List */}
      {documents.length > 0 ? (
        <div className="space-y-3">
          {documents.map((doc) => (
            <div key={doc.id} className="rounded-lg border border-navy-border bg-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric/10">
                  <FileText className="h-5 w-5 text-electric" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    {doc.type === 'SSP' ? 'System Security Plan' : 'Plan of Action & Milestones'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Generated {formatDate(doc.generated_at)} &middot; {doc.download_count} downloads
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  doc.status === 'final'
                    ? 'bg-score-green/10 text-score-green'
                    : 'bg-score-yellow/10 text-score-yellow'
                }`}>
                  {doc.status === 'final' ? 'Final' : 'Draft'}
                </span>
                <button
                  onClick={() => downloadDocument(doc)}
                  className="flex items-center gap-2 rounded-lg border border-navy-border px-3 py-1.5 text-sm text-muted-foreground hover:bg-navy-light hover:text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        !loading && hasCompletedAssessment && (
          <div className="rounded-lg border border-navy-border bg-card p-8 text-center">
            <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">No Documents Yet</h3>
            <p className="text-sm text-muted-foreground">
              Click &ldquo;Generate SSP&rdquo; to create your first System Security Plan document.
            </p>
          </div>
        )
      )}
    </div>
  )
}

function generateSSPContent(
  companyName: string,
  ownerName: string,
  assessment: Assessment,
  docType: 'SSP' | 'POAM'
): string {
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const answers = assessment.answers || {}

  let controlRows = ''
  let poamRows = ''
  let poamCount = 0

  CONTROL_FAMILIES.forEach(family => {
    family.questions.forEach(q => {
      const response = answers[family.id]?.[q.id]
      const answer = response?.answer || 'no'
      const notes = response?.notes || ''

      let status = 'Not Implemented'
      let statusColor = '#ef4444'
      if (answer === 'yes') { status = 'Implemented'; statusColor = '#22c55e' }
      else if (answer === 'partial') { status = 'Partially Implemented'; statusColor = '#eab308' }
      else if (answer === 'na') { status = 'Not Applicable'; statusColor = '#64748b' }

      controlRows += `<tr>
        <td style="padding:8px 12px;border:1px solid #1e293b;font-family:monospace;font-size:12px;color:#94a3b8;">${q.controlId}</td>
        <td style="padding:8px 12px;border:1px solid #1e293b;font-size:13px;color:#e2e8f0;">${q.text}</td>
        <td style="padding:8px 12px;border:1px solid #1e293b;text-align:center;"><span style="color:${statusColor};font-weight:600;font-size:12px;">${status}</span></td>
        <td style="padding:8px 12px;border:1px solid #1e293b;font-size:12px;color:#94a3b8;">${notes || (answer === 'yes' ? 'Control implemented per organizational policy.' : 'Remediation required.')}</td>
      </tr>`

      if (answer === 'no' || answer === 'partial') {
        poamCount++
        poamRows += `<tr>
          <td style="padding:8px 12px;border:1px solid #1e293b;font-family:monospace;font-size:12px;color:#94a3b8;">${q.controlId}</td>
          <td style="padding:8px 12px;border:1px solid #1e293b;font-size:13px;color:#e2e8f0;">${q.text}</td>
          <td style="padding:8px 12px;border:1px solid #1e293b;font-size:12px;color:#94a3b8;">${notes || 'Planned remediation pending'}</td>
          <td style="padding:8px 12px;border:1px solid #1e293b;font-size:12px;color:#94a3b8;">TBD</td>
          <td style="padding:8px 12px;border:1px solid #1e293b;font-size:12px;color:#94a3b8;">TBD</td>
          <td style="padding:8px 12px;border:1px solid #1e293b;text-align:center;"><span style="color:#eab308;font-size:12px;">Open</span></td>
        </tr>`
      }
    })
  })

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${docType === 'SSP' ? 'System Security Plan' : 'Plan of Action & Milestones'} — ${companyName}</title>
<style>
  body{margin:0;padding:40px;background:#0a0f1e;color:#e2e8f0;font-family:'Inter',Arial,sans-serif;font-size:14px;line-height:1.6;}
  .page{max-width:900px;margin:0 auto;background:#0d1526;border:1px solid #1e293b;border-radius:8px;padding:60px;}
  h1{color:#fff;font-size:28px;margin:0 0 8px;}
  h2{color:#0066ff;font-size:20px;margin:32px 0 16px;padding-bottom:8px;border-bottom:1px solid #1e293b;}
  h3{color:#fff;font-size:16px;margin:24px 0 8px;}
  table{width:100%;border-collapse:collapse;margin:16px 0;}
  th{background:#0a0f1e;color:#94a3b8;font-size:11px;text-transform:uppercase;letter-spacing:0.05em;padding:10px 12px;border:1px solid #1e293b;text-align:left;}
  .cover{text-align:center;padding:80px 0;border-bottom:1px solid #1e293b;margin-bottom:40px;}
  .cover h1{font-size:36px;margin-bottom:16px;}
  .meta{color:#94a3b8;font-size:13px;}
  .classification{display:inline-block;border:2px solid #ef4444;color:#ef4444;padding:6px 16px;border-radius:4px;font-weight:700;font-size:12px;letter-spacing:0.1em;margin:20px 0;}
  .signature-block{border:1px solid #1e293b;padding:24px;margin:16px 0;border-radius:8px;}
  .signature-line{border-bottom:1px solid #64748b;margin-top:40px;margin-bottom:4px;width:300px;}
  .footer{text-align:center;margin-top:40px;padding-top:20px;border-top:1px solid #1e293b;color:#64748b;font-size:11px;}
  @media print{body{background:#fff;color:#000;padding:20px;}.page{border:none;background:#fff;}h2{color:#003087;}th{background:#f0f0f0;color:#333;}td{color:#333;}}
</style></head><body>
<div class="page">
  <div class="cover">
    <div class="classification">CUI — CONTROLLED UNCLASSIFIED INFORMATION</div>
    <h1>${docType === 'SSP' ? 'System Security Plan' : 'Plan of Action &amp; Milestones'}</h1>
    <p class="meta" style="font-size:16px;color:#e2e8f0;margin:8px 0;">${companyName}</p>
    <p class="meta">Date Prepared: ${date}</p>
    <p class="meta">NIST SP 800-171 Rev 2 Compliance</p>
    <p class="meta" style="margin-top:20px;">Compliance Score: <strong style="color:#0066ff;font-size:18px;">${assessment.score || 0}</strong> / 110</p>
  </div>

  ${docType === 'SSP' ? `
  <h2>Section 1 — System Overview</h2>
  <h3>1.1 System Name and Identifier</h3>
  <p>${companyName} Information System</p>
  <h3>1.2 System Description</h3>
  <p>This system security plan describes the security controls in place for the ${companyName} information system environment that processes, stores, and transmits Controlled Unclassified Information (CUI) in accordance with NIST SP 800-171 Rev 2 requirements for CMMC Level 2 certification.</p>
  <h3>1.3 System Owner</h3>
  <p>${ownerName}, ${companyName}</p>
  <h3>1.4 System Environment</h3>
  <p>The system environment includes all IT infrastructure, workstations, servers, network devices, and cloud services used by ${companyName} to process defense-related information.</p>

  <h2>Section 2 — System Environment</h2>
  <h3>2.1 Network Description</h3>
  <p>The network architecture is designed with segmentation to separate CUI processing systems from general business operations.</p>
  <h3>2.2 Hardware Inventory</h3>
  <table><tr><th>Asset Type</th><th>Quantity</th><th>Location</th><th>Owner</th></tr>
  <tr><td style="padding:8px 12px;border:1px solid #1e293b;color:#94a3b8;">[To be completed]</td><td style="padding:8px 12px;border:1px solid #1e293b;color:#94a3b8;"></td><td style="padding:8px 12px;border:1px solid #1e293b;color:#94a3b8;"></td><td style="padding:8px 12px;border:1px solid #1e293b;color:#94a3b8;"></td></tr></table>
  <h3>2.3 Software Inventory</h3>
  <table><tr><th>Software</th><th>Version</th><th>Purpose</th><th>License</th></tr>
  <tr><td style="padding:8px 12px;border:1px solid #1e293b;color:#94a3b8;">[To be completed]</td><td style="padding:8px 12px;border:1px solid #1e293b;color:#94a3b8;"></td><td style="padding:8px 12px;border:1px solid #1e293b;color:#94a3b8;"></td><td style="padding:8px 12px;border:1px solid #1e293b;color:#94a3b8;"></td></tr></table>

  <h2>Section 3 — Control Implementation</h2>
  <p>The following table documents the implementation status of each NIST SP 800-171 control assessed.</p>
  <table>
    <tr><th>Control ID</th><th>Control Description</th><th>Status</th><th>Implementation Notes</th></tr>
    ${controlRows}
  </table>
  ` : ''}

  <h2>${docType === 'SSP' ? 'Section 4' : 'Section 1'} — Plan of Action &amp; Milestones (POA&amp;M)</h2>
  <p>${poamCount} controls require remediation.</p>
  <table>
    <tr><th>Control ID</th><th>Gap Description</th><th>Planned Remediation</th><th>Responsible Party</th><th>Target Date</th><th>Status</th></tr>
    ${poamRows || '<tr><td colspan="6" style="padding:16px;border:1px solid #1e293b;text-align:center;color:#22c55e;">No gaps identified — all assessed controls are implemented.</td></tr>'}
  </table>

  ${docType === 'SSP' ? `
  <h2>Section 5 — Signatures</h2>
  <div class="signature-block">
    <h3 style="margin-top:0;">System Owner</h3>
    <div class="signature-line"></div>
    <p class="meta">${ownerName}<br>Date: _______________</p>
  </div>
  <div class="signature-block">
    <h3 style="margin-top:0;">Information System Security Officer (ISSO)</h3>
    <div class="signature-line"></div>
    <p class="meta">Name: _______________<br>Date: _______________</p>
  </div>
  ` : ''}

  <div class="footer">
    Generated by Veridat | compliancecore.io<br>
    This document was auto-generated based on assessment responses and should be reviewed for accuracy.
  </div>
</div></body></html>`
}
