import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { getGaps } from '@/lib/assessment/cmmc-questions'
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react'
import type { AnswerValue } from '@/lib/assessment/cmmc-questions'

export const dynamic = 'force-dynamic'

export default async function GapsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: assessment } = await supabase
    .from('assessments')
    .select('answers, score, completed_at')
    .eq('user_id', user?.id)
    .eq('status', 'completed')
    .order('completed_at', { ascending: false })
    .limit(1)
    .single()

  const gaps = assessment?.answers
    ? getGaps(assessment.answers as Record<string, { value: AnswerValue; notes: string }>)
    : []

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-yellow-400" />
            Gap Tracker
          </h1>
          <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
            Controls requiring remediation
          </p>
        </div>
        <Link href="/assessment">
          <Button variant="outline" size="sm" className="border" style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#94a3b8' }}>
            Retake Assessment <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        </Link>
      </div>

      {!assessment ? (
        <div
          className="rounded-xl border p-12 text-center"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <AlertTriangle className="h-10 w-10 mx-auto mb-3 text-yellow-400" />
          <p className="text-sm font-medium text-white mb-1">No assessment found</p>
          <p className="text-xs mb-4" style={{ color: '#64748b' }}>Complete your CMMC assessment to see gaps.</p>
          <Link href="/assessment">
            <Button style={{ backgroundColor: '#0066ff' }} className="font-semibold">
              Start Assessment
            </Button>
          </Link>
        </div>
      ) : gaps.length === 0 ? (
        <div
          className="rounded-xl border p-12 text-center"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(34,197,94,0.2)' }}
        >
          <CheckCircle2 className="h-10 w-10 mx-auto mb-3 text-green-400" />
          <p className="text-sm font-medium text-white mb-1">No gaps found!</p>
          <p className="text-xs" style={{ color: '#64748b' }}>All assessed controls are implemented.</p>
        </div>
      ) : (
        <>
          <div
            className="rounded-xl border p-4 flex items-center gap-3"
            style={{ backgroundColor: 'rgba(239,68,68,0.05)', borderColor: 'rgba(239,68,68,0.2)' }}
          >
            <AlertTriangle className="h-5 w-5 shrink-0 text-red-400" />
            <p className="text-sm" style={{ color: '#fca5a5' }}>
              <span className="font-bold">{gaps.length} control gaps</span> identified. Address these to improve your compliance score.
            </p>
          </div>

          <div className="space-y-3">
            {gaps.map((gap, i) => (
              <div
                key={gap.questionId}
                className="rounded-xl border p-5"
                style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xs font-bold px-2 py-1 rounded shrink-0 mt-0.5"
                    style={{ backgroundColor: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>
                    {gap.controlId}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">{gap.text}</p>
                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{gap.family}</p>
                  </div>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full border shrink-0"
                    style={{ backgroundColor: 'rgba(239,68,68,0.08)', color: '#f87171', borderColor: 'rgba(239,68,68,0.2)' }}
                  >
                    Gap
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
