'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/supabase/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { CONTROL_FAMILIES, TOTAL_QUESTIONS } from '@/lib/assessment/control-families'
import { calculateAssessmentScore } from '@/lib/utils'
import {
  ChevronLeft,
  ChevronRight,
  Save,
  CheckCircle,
  Loader2,
  Shield,
} from 'lucide-react'

type AnswerValue = 'yes' | 'no' | 'partial' | 'na' | ''
interface Answers {
  [familyId: string]: {
    [questionId: string]: { answer: AnswerValue; notes: string }
  }
}

export default function AssessmentPage() {
  const { user, profile } = useAuth()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [assessmentId, setAssessmentId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [lastSaved, setLastSaved] = useState<string | null>(null)

  const isReviewStep = currentStep === CONTROL_FAMILIES.length
  const family = !isReviewStep ? CONTROL_FAMILIES[currentStep] : null

  useEffect(() => {
    async function loadExisting() {
      if (!user) return
      const supabase = createClient()
      const { data } = await supabase
        .from('assessments')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'draft')
        .order('created_at', { ascending: false })
        .limit(1)

      if (data && data.length > 0) {
        setAssessmentId(data[0].id)
        if (data[0].answers) setAnswers(data[0].answers)
      }
    }
    loadExisting()
  }, [user])

  const answeredCount = Object.values(answers).reduce(
    (sum, family) => sum + Object.values(family).filter(a => a.answer !== '').length,
    0
  )
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100)

  const setAnswer = useCallback((familyId: string, questionId: string, answer: AnswerValue) => {
    setAnswers(prev => ({
      ...prev,
      [familyId]: {
        ...prev[familyId],
        [questionId]: { answer, notes: prev[familyId]?.[questionId]?.notes || '' },
      },
    }))
  }, [])

  const setNotes = useCallback((familyId: string, questionId: string, notes: string) => {
    setAnswers(prev => ({
      ...prev,
      [familyId]: {
        ...prev[familyId],
        [questionId]: { answer: prev[familyId]?.[questionId]?.answer || '', notes },
      },
    }))
  }, [])

  const saveProgress = async () => {
    if (!user) return
    setSaving(true)
    const supabase = createClient()

    if (assessmentId) {
      await supabase
        .from('assessments')
        .update({ answers, updated_at: new Date().toISOString() })
        .eq('id', assessmentId)
    } else {
      const { data } = await supabase
        .from('assessments')
        .insert({
          user_id: user.id,
          company_id: profile?.company_name || '',
          status: 'draft',
          answers,
        })
        .select()
        .single()
      if (data) setAssessmentId(data.id)
    }

    setLastSaved(new Date().toLocaleTimeString())
    setSaving(false)
  }

  const submitAssessment = async () => {
    if (!user) return
    setSubmitting(true)
    const supabase = createClient()
    const { score } = calculateAssessmentScore(answers)

    const assessmentData = {
      user_id: user.id,
      company_id: profile?.company_name || '',
      status: 'completed' as const,
      answers,
      score,
      completed_at: new Date().toISOString(),
    }

    if (assessmentId) {
      await supabase.from('assessments').update(assessmentData).eq('id', assessmentId)
    } else {
      await supabase.from('assessments').insert(assessmentData)
    }

    router.push(`/documents?score=${score}&total=${TOTAL_QUESTIONS}`)
  }

  const answerOptions: { value: AnswerValue; label: string; color: string }[] = [
    { value: 'yes', label: 'Yes', color: 'border-score-green bg-score-green/10 text-score-green' },
    { value: 'partial', label: 'Partial', color: 'border-score-yellow bg-score-yellow/10 text-score-yellow' },
    { value: 'no', label: 'No', color: 'border-score-red bg-score-red/10 text-score-red' },
    { value: 'na', label: 'N/A', color: 'border-navy-border bg-navy-light text-muted-foreground' },
  ]

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-lg font-semibold text-white">CMMC Level 2 Assessment</h1>
          <span className="text-sm text-muted-foreground">{progressPercent}% complete</span>
        </div>
        <div className="h-2 rounded-full bg-navy-light overflow-hidden">
          <div
            className="h-full rounded-full bg-electric transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-muted-foreground">
            Step {Math.min(currentStep + 1, CONTROL_FAMILIES.length + 1)} of {CONTROL_FAMILIES.length + 1}
          </span>
          {lastSaved && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <CheckCircle className="h-3 w-3 text-score-green" />
              Saved at {lastSaved}
            </span>
          )}
        </div>
      </div>

      {/* Step Navigation Pills */}
      <div className="flex gap-1 mb-6 overflow-x-auto pb-2">
        {CONTROL_FAMILIES.map((f, idx) => {
          const familyAnswered = answers[f.id]
            ? Object.values(answers[f.id]).filter(a => a.answer !== '').length
            : 0
          const isComplete = familyAnswered === f.questions.length
          return (
            <button
              key={f.id}
              onClick={() => setCurrentStep(idx)}
              className={`flex-shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                currentStep === idx
                  ? 'bg-electric text-white'
                  : isComplete
                  ? 'bg-score-green/10 text-score-green border border-score-green/30'
                  : 'bg-navy-light text-muted-foreground hover:text-white'
              }`}
            >
              {f.abbreviation}
            </button>
          )
        })}
        <button
          onClick={() => setCurrentStep(CONTROL_FAMILIES.length)}
          className={`flex-shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            isReviewStep
              ? 'bg-electric text-white'
              : 'bg-navy-light text-muted-foreground hover:text-white'
          }`}
        >
          Review
        </button>
      </div>

      {/* Question Content */}
      {!isReviewStep && family ? (
        <div className="space-y-6">
          <div className="rounded-lg border border-navy-border bg-card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric/10 text-electric text-sm font-bold">
                {family.abbreviation}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{family.name}</h2>
                <p className="text-sm text-muted-foreground">{family.controlCount} controls &middot; {family.questions.length} questions</p>
              </div>
            </div>
          </div>

          {family.questions.map((q, qIdx) => {
            const currentAnswer = answers[family.id]?.[q.id]?.answer || ''
            const currentNotes = answers[family.id]?.[q.id]?.notes || ''
            return (
              <div key={q.id} className="rounded-lg border border-navy-border bg-card p-6">
                <div className="flex items-start gap-3 mb-4">
                  <span className="flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-navy-light text-xs text-muted-foreground font-mono">
                    {qIdx + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white leading-relaxed">{q.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">Control: {q.controlId}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3 ml-9">
                  {answerOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setAnswer(family.id, q.id, opt.value)}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                        currentAnswer === opt.value
                          ? opt.color
                          : 'border-navy-border text-muted-foreground hover:border-electric/30 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="ml-9">
                  <input
                    type="text"
                    value={currentNotes}
                    onChange={(e) => setNotes(family.id, q.id, e.target.value)}
                    placeholder="Add notes or evidence links (optional)"
                    className="w-full rounded-lg border border-navy-border bg-navy px-3 py-2 text-sm text-white placeholder:text-muted-foreground/50 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
                  />
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* Review Step */
        <div className="space-y-6">
          <div className="rounded-lg border border-navy-border bg-card p-6 text-center">
            <Shield className="h-12 w-12 text-electric mx-auto mb-3" />
            <h2 className="text-xl font-bold text-white mb-2">Review Your Assessment</h2>
            <p className="text-sm text-muted-foreground">
              You&apos;ve answered {answeredCount} of {TOTAL_QUESTIONS} questions.
              Review your answers below before submitting.
            </p>
          </div>

          {CONTROL_FAMILIES.map((f) => {
            const familyAnswers = answers[f.id] || {}
            const answered = Object.values(familyAnswers).filter(a => a.answer !== '').length
            const yesCount = Object.values(familyAnswers).filter(a => a.answer === 'yes').length
            const partialCount = Object.values(familyAnswers).filter(a => a.answer === 'partial').length
            const noCount = Object.values(familyAnswers).filter(a => a.answer === 'no').length

            return (
              <div key={f.id} className="rounded-lg border border-navy-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-electric">{f.abbreviation}</span>
                    <span className="text-sm font-medium text-white">{f.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-score-green">{yesCount} Yes</span>
                    <span className="text-score-yellow">{partialCount} Partial</span>
                    <span className="text-score-red">{noCount} No</span>
                    <span className="text-muted-foreground">{answered}/{f.questions.length}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-navy-border">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="flex items-center gap-2 rounded-lg border border-navy-border px-4 py-2.5 text-sm font-medium text-muted-foreground hover:bg-navy-light hover:text-white disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        <button
          onClick={saveProgress}
          disabled={saving}
          className="flex items-center gap-2 rounded-lg border border-navy-border px-4 py-2.5 text-sm font-medium text-muted-foreground hover:bg-navy-light hover:text-white transition-colors"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Progress
        </button>

        {isReviewStep ? (
          <button
            onClick={submitAssessment}
            disabled={submitting || answeredCount === 0}
            className="flex items-center gap-2 rounded-lg bg-electric px-6 py-2.5 text-sm font-semibold text-white hover:bg-electric-hover disabled:opacity-50 transition-colors"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
            Submit Assessment
          </button>
        ) : (
          <button
            onClick={() => {
              saveProgress()
              setCurrentStep(Math.min(CONTROL_FAMILIES.length, currentStep + 1))
            }}
            className="flex items-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-medium text-white hover:bg-electric-hover transition-colors"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
