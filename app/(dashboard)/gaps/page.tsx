import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { CONTROL_FAMILIES } from '@/lib/cmmc/control-families'
import type { AssessmentAnswers } from '@/lib/types'
import { AlertTriangle, CheckCircle, MinusCircle, ArrowRight, ClipboardList } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function GapsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: assessment } = await supabase
    .from('assessments')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  const answers: AssessmentAnswers = assessment?.answers || {}

  // Collect all gaps (No or Partial answers)
  const gaps = CONTROL_FAMILIES.flatMap((family) =>
    family.questions
      .filter((q) => {
        const a = answers[q.id]
        return a && (a.answer === 'no' || a.answer === 'partial')
      })
      .map((q) => ({
        questionId: q.id,
        questionText: q.text,
        controlRef: q.controlRef,
        familyName: family.name,
        familyId: family.id,
        answer: answers[q.id].answer,
        notes: answers[q.id].notes,
      }))
  )

  const noCount = gaps.filter((g) => g.answer === 'no').length
  const partialCount = gaps.filter((g) => g.answer === 'partial').length

  if (!assessment) {
    return (
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gap Tracker</h1>
          <p className="text-slate-400 text-sm">Track and remediate your CMMC compliance gaps</p>
        </div>
        <div
          className="rounded-xl border p-12 text-center"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <ClipboardList className="h-12 w-12 mx-auto mb-4" style={{ color: 'rgba(255,255,255,0.1)' }} />
          <h3 className="text-white font-semibold mb-2">No assessment found</h3>
          <p className="text-slate-400 text-sm mb-6">Complete your CMMC assessment to see your gaps.</p>
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-sm"
            style={{ backgroundColor: '#0066ff' }}
          >
            Start Assessment <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gap Tracker</h1>
          <p className="text-slate-400 text-sm">Review and remediate your CMMC compliance gaps</p>
        </div>
        <Link
          href="/assessment"
          className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium text-sm transition-all hover:opacity-90"
          style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
        >
          Update Assessment <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-xl border p-4 flex items-center gap-3" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(239,68,68,0.2)' }}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(239,68,68,0.15)' }}>
            <AlertTriangle className="h-4 w-4" style={{ color: '#f87171' }} />
          </div>
          <div>
            <div className="text-white font-bold text-xl">{noCount}</div>
            <div className="text-slate-400 text-xs">Not Implemented</div>
          </div>
        </div>
        <div className="rounded-xl border p-4 flex items-center gap-3" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(251,191,36,0.2)' }}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(251,191,36,0.1)' }}>
            <MinusCircle className="h-4 w-4" style={{ color: '#fbbf24' }} />
          </div>
          <div>
            <div className="text-white font-bold text-xl">{partialCount}</div>
            <div className="text-slate-400 text-xs">Partially Implemented</div>
          </div>
        </div>
        <div className="rounded-xl border p-4 flex items-center gap-3" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(74,222,128,0.2)' }}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(74,222,128,0.15)' }}>
            <CheckCircle className="h-4 w-4" style={{ color: '#4ade80' }} />
          </div>
          <div>
            <div className="text-white font-bold text-xl">{assessment.score || 0}</div>
            <div className="text-slate-400 text-xs">Controls Passed</div>
          </div>
        </div>
      </div>

      {/* Gaps list */}
      {gaps.length === 0 ? (
        <div
          className="rounded-xl border p-12 text-center"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(74,222,128,0.3)' }}
        >
          <CheckCircle className="h-12 w-12 mx-auto mb-4" style={{ color: '#4ade80' }} />
          <h3 className="text-white font-semibold mb-2">No gaps found!</h3>
          <p className="text-slate-400 text-sm">All answered controls are fully implemented. Excellent work!</p>
        </div>
      ) : (
        <div className="rounded-xl border overflow-hidden" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="p-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <h3 className="text-white font-semibold">{gaps.length} Gap{gaps.length !== 1 ? 's' : ''} Requiring Attention</h3>
          </div>
          <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
            {gaps.map((gap, i) => (
              <div key={gap.questionId} className="p-5">
                <div className="flex items-start gap-4">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold"
                    style={{
                      backgroundColor: gap.answer === 'no' ? 'rgba(239,68,68,0.15)' : 'rgba(251,191,36,0.1)',
                      color: gap.answer === 'no' ? '#f87171' : '#fbbf24',
                    }}
                  >
                    {gap.familyId}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-slate-400 text-xs">{gap.familyName}</span>
                      {gap.controlRef && (
                        <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: 'rgba(255,255,255,0.04)', color: '#64748b' }}>
                          {gap.controlRef}
                        </span>
                      )}
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={
                          gap.answer === 'no'
                            ? { backgroundColor: 'rgba(239,68,68,0.15)', color: '#f87171' }
                            : { backgroundColor: 'rgba(251,191,36,0.15)', color: '#fbbf24' }
                        }
                      >
                        {gap.answer === 'no' ? 'Not Implemented' : 'Partial'}
                      </span>
                    </div>
                    <p className="text-white text-sm leading-relaxed mb-1">{gap.questionText}</p>
                    {gap.notes && (
                      <p className="text-slate-500 text-xs italic">Notes: {gap.notes}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Link
          href="/documents"
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90"
          style={{ backgroundColor: '#0066ff' }}
        >
          Generate POA&M Document <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
