import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { ArrowLeft, FileText, Download, Calendar, CheckCircle2 } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface DocumentPageProps {
  params: Promise<{ id: string }>
}

export default async function DocumentDetailPage({ params }: DocumentPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: doc, error } = await supabase
    .from('veridat_documents')
    .select('*, assessments(score, completed_at, answers)')
    .eq('id', id)
    .eq('user_id', user?.id)
    .single()

  if (error || !doc) notFound()

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, company_name')
    .eq('user_id', user?.id)
    .single()

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Link href="/documents">
          <Button variant="ghost" size="icon" style={{ color: '#94a3b8' }}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">
            {doc.type === 'SSP' ? 'System Security Plan' : 'Plan of Action & Milestones'}
          </h1>
          <p className="text-sm" style={{ color: '#94a3b8' }}>
            Generated {new Date(doc.generated_at).toLocaleDateString()}
          </p>
        </div>
        <Button
          className="ml-auto font-semibold gap-2"
          style={{ backgroundColor: '#0066ff' }}
        >
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
      </div>

      {/* Document Preview */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        {/* Cover Page */}
        <div
          className="p-8 text-center border-b"
          style={{ background: 'linear-gradient(135deg, #0d1526 0%, #0a1020 100%)', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4"
            style={{ backgroundColor: 'rgba(0,102,255,0.15)', border: '1px solid rgba(0,102,255,0.3)' }}>
            <FileText className="h-7 w-7" style={{ color: '#0066ff' }} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">System Security Plan</h2>
          <p className="text-sm mb-4" style={{ color: '#94a3b8' }}>
            NIST SP 800-171 Rev 2 — CUI Protection
          </p>
          <div className="inline-flex flex-col items-center gap-1">
            <p className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(0,102,255,0.1)', color: '#60a5fa' }}>
              CUI — Controlled Unclassified Information
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 max-w-sm mx-auto text-left">
            <div>
              <p className="text-xs font-medium" style={{ color: '#64748b' }}>System Owner</p>
              <p className="text-sm text-white">{profile?.full_name || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: '#64748b' }}>Organization</p>
              <p className="text-sm text-white">{profile?.company_name || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: '#64748b' }}>Date Prepared</p>
              <p className="text-sm text-white">{new Date(doc.generated_at).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: '#64748b' }}>Compliance Score</p>
              <p className="text-sm font-bold" style={{ color: '#22c55e' }}>
                {doc.assessments?.score ?? '--'}%
              </p>
            </div>
          </div>
        </div>

        {/* Table of Contents Preview */}
        <div className="p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#64748b' }}>
            Document Sections
          </h3>
          <div className="space-y-2">
            {[
              'Section 1 — System Overview',
              'Section 2 — System Environment & Network Description',
              'Section 3 — Control Implementation (110 Controls)',
              'Section 4 — Plan of Action & Milestones (POA&M)',
              'Section 5 — Signature Page',
            ].map((section, i) => (
              <div
                key={section}
                className="flex items-center gap-3 py-3 border-b"
                style={{ borderColor: 'rgba(255,255,255,0.04)' }}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: '#0066ff' }} />
                <span className="text-sm text-white">{section}</span>
                <span className="ml-auto text-xs" style={{ color: '#475569' }}>Auto-generated</span>
              </div>
            ))}
          </div>

          <div
            className="mt-6 rounded-lg p-4 flex items-center gap-3"
            style={{ backgroundColor: 'rgba(0,102,255,0.05)', border: '1px solid rgba(0,102,255,0.15)' }}
          >
            <Calendar className="h-4 w-4 shrink-0" style={{ color: '#0066ff' }} />
            <p className="text-sm" style={{ color: '#94a3b8' }}>
              This document was generated using your assessment responses and is ready for submission to your C3PAO assessor.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs" style={{ color: '#475569' }}>
          Generated by Veridat · compliancecore.io · NIST SP 800-171 Rev 2
        </p>
      </div>
    </div>
  )
}
