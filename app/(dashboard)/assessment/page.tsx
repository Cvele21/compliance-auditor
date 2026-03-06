'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CONTROL_FAMILIES, TOTAL_QUESTIONS } from '@/lib/cmmc/control-families'
import type { AssessmentAnswers, AnswerValue } from '@/lib/types'
import {
  ChevronLeft,
  ChevronRight,
  Shield,
  CheckCircle,
  Save,
  Loader2,
  AlertTriangle,
} from 'lucide-react'

const ANSWER_OPTIONS: { value: AnswerValue; label: string; color: string; bg: string }[] = [
  { value: 'yes', label: 'Yes', color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
  { value: 'partial', label: 'Partial', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  { value: 'no', label: 'No', color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  { value: 'na', label: 'N/A', color: '#94a3b8', bg: 'rgba(148,163,184,0.1)' },
]

export default function AssessmentPage() {
  const router = useRouter()
  const supabase = createClient()

  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<AssessmentAnswers>({})
  const [assessmentId, setAssessmentId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const family = CONTROL_FAMILIES[currentStep]
  const isLastStep = currentStep === CONTROL_FAMILIES.length - 1
  const isReviewStep = currentStep === CONTROL_FAMILIES.length

  // Count answered questions
  const answeredCount = Object.keys(answers).length
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100)

  // Count current family answered
  const familyAnswered = family
    ? family.questions.filter((q) => answers[q.id]).length
    : 0

  useEffect(() => {
    loadDraftAssessment()
  }, [])

  const loadDraftAssessment = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { data } = await supabase
      .from('assessments')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'draft')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (data) {
      setAssessmentId(data.id)
      setAnswers(data.answers || {})
    }
    setIsLoading(false)
  }

  const saveProgress = useCallback(async (newAnswers: AssessmentAnswers) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    setIsSaving(true)
    setSaveStatus('idle')

    try {
      if (assessmentId) {
        await supabase
          .from('assessments')
          .update({ answers: newAnswers, updated_at: new Date().toISOString() })
          .eq('id', assessmentId)
      } else {
        const { data } = await supabase
          .from('assessments')
          .insert({ user_id: user.id, status: 'draft', answers: newAnswers, score: 0 })
          .select('id')
          .single()
        if (data) setAssessmentId(data.id)
      }
      setSaveStatus('saved')
      setTimeout(() => setSaveStatus('idle'), 2000)
    } catch {
      setSaveStatus('error')
    } finally {
      setIsSaving(false)
    }
  }, [assessmentId, supabase])

  const handleAnswer = (questionId: string, value: AnswerValue) => {
    const newAnswers = { ...answers, [questionId]: { ...answers[questionId], answer: value } }
    setAnswers(newAnswers)
    saveProgress(newAnswers)
  }

  const handleNotes = (questionId: string, notes: string) => {
    const newAnswers = { ...answers, [questionId]: { ...answers[questionId], notes } }
    setAnswers(newAnswers)
  }

  const handleNotesBlur = () => {
    saveProgress(answers)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // Calculate score
    let score = 0
    for (const { answer } of Object.values(answers)) {
      if (answer === 'yes') score += 1
      else if (answer === 'partial') score += 0.5
    }
    const finalScore = Math.round(score)

    if (assessmentId) {
      await supabase
        .from('assessments')
        .update({
          status: 'completed',
          score: finalScore,
          completed_at: new Date().toISOString(),
          answers,
          updated_at: new Date().toISOString(),
        })
        .eq('id', assessmentId)
    } else {
      await supabase
        .from('assessments')
        .insert({
          user_id: user.id,
          status: 'completed',
          answers,
          score: finalScore,
          completed_at: new Date().toISOString(),
        })
    }

    router.push('/documents?from=assessment')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0a0f1e' }}>
        <Loader2 className="h-8 w-8 animate-spin" style={{ color: '#0066ff' }} />
      </div>
    )
  }

  // Review screen
  if (isReviewStep) {
    const scoreCalc = Object.values(answers).reduce((acc, { answer }) => {
      if (answer === 'yes') return acc + 1
      if (answer === 'partial') return acc + 0.5
      return acc
    }, 0)
    const finalScore = Math.round(scoreCalc)
    const scorePercent = Math.round((finalScore / TOTAL_QUESTIONS) * 100)

    return (
      <div className="min-h-screen p-6 lg:p-8" style={{ backgroundColor: '#0a0f1e' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(0,102,255,0.15)' }}>
              <Shield className="h-8 w-8" style={{ color: '#0066ff' }} />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Assessment Review</h1>
            <p className="text-slate-400">Review your answers before submitting</p>
          </div>

          {/* Score preview */}
          <div className="rounded-xl border p-6 mb-6 text-center" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(0,102,255,0.3)' }}>
            <p className="text-slate-400 text-sm mb-2">Estimated Compliance Score</p>
            <div className="text-5xl font-bold mb-1" style={{ color: scorePercent >= 80 ? '#4ade80' : scorePercent >= 50 ? '#fbbf24' : '#f87171' }}>
              {finalScore}/{TOTAL_QUESTIONS}
            </div>
            <p className="text-slate-400 text-sm">{scorePercent}% compliant</p>
          </div>

          {/* Family summary */}
          <div className="rounded-xl border mb-6 overflow-hidden" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="p-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <h3 className="text-white font-semibold">Control Family Summary</h3>
            </div>
            <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              {CONTROL_FAMILIES.map((fam) => {
                const famAnswered = fam.questions.filter((q) => answers[q.id]).length
                const famYes = fam.questions.filter((q) => answers[q.id]?.answer === 'yes').length
                const famPartial = fam.questions.filter((q) => answers[q.id]?.answer === 'partial').length
                const famNo = fam.questions.filter((q) => answers[q.id]?.answer === 'no').length

                return (
                  <div key={fam.id} className="flex items-center gap-4 px-4 py-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ backgroundColor: 'rgba(0,102,255,0.1)', color: '#0066ff' }}>
                      {fam.shortName}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">{fam.name}</p>
                      <p className="text-slate-500 text-xs">{famAnswered}/{fam.questions.length} answered</p>
                    </div>
                    <div className="flex gap-2 text-xs">
                      <span style={{ color: '#4ade80' }}>{famYes}✓</span>
                      <span style={{ color: '#fbbf24' }}>{famPartial}~</span>
                      <span style={{ color: '#f87171' }}>{famNo}✗</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setCurrentStep(CONTROL_FAMILIES.length - 1)}
              className="flex-1 py-3 rounded-lg border text-slate-300 font-semibold text-sm transition-all hover:border-white/20"
              style={{ backgroundColor: 'transparent', borderColor: 'rgba(255,255,255,0.1)' }}
            >
              Back to Edit
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 py-3 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ backgroundColor: '#0066ff' }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4" />
                  Submit Assessment
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 lg:p-8" style={{ backgroundColor: '#0a0f1e' }}>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-white">CMMC Level 2 Assessment</h1>
            <p className="text-slate-400 text-sm">{answeredCount} of {TOTAL_QUESTIONS} questions answered</p>
          </div>

          <div className="flex items-center gap-2">
            {isSaving && <Loader2 className="h-4 w-4 animate-spin text-slate-400" />}
            {saveStatus === 'saved' && (
              <span className="text-xs text-green-400 flex items-center gap-1">
                <Save className="h-3 w-3" /> Saved
              </span>
            )}
          </div>
        </div>

        {/* Overall progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span>Overall progress</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%`, backgroundColor: '#0066ff' }}
            />
          </div>
        </div>

        {/* Step tabs */}
        <div className="flex gap-1 mb-8 overflow-x-auto pb-2">
          {CONTROL_FAMILIES.map((fam, i) => {
            const isCompleted = fam.questions.every((q) => answers[q.id])
            const isCurrent = i === currentStep
            return (
              <button
                key={fam.id}
                onClick={() => setCurrentStep(i)}
                className="flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{
                  backgroundColor: isCurrent ? 'rgba(0,102,255,0.2)' : isCompleted ? 'rgba(74,222,128,0.1)' : 'rgba(255,255,255,0.04)',
                  color: isCurrent ? '#60a5fa' : isCompleted ? '#4ade80' : '#64748b',
                  border: isCurrent ? '1px solid rgba(0,102,255,0.4)' : '1px solid transparent',
                }}
              >
                {fam.shortName}
              </button>
            )
          })}
        </div>

        {/* Current family card */}
        <div className="rounded-xl border mb-6" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="p-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold"
                style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#0066ff' }}
              >
                {family.shortName}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-white">{family.name}</h2>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: '#64748b' }}>
                    Step {currentStep + 1} of {CONTROL_FAMILIES.length}
                  </span>
                </div>
                <p className="text-slate-400 text-xs">{family.controlCount} NIST controls · {familyAnswered}/{family.questions.length} answered</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm">{family.description}</p>
          </div>

          <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
            {family.questions.map((question, qi) => {
              const currentAnswer = answers[question.id]

              return (
                <div key={question.id} className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="text-slate-600 text-xs font-mono mt-0.5 flex-shrink-0 w-6">{qi + 1}.</span>
                    <div className="flex-1">
                      <p className="text-white text-sm leading-relaxed mb-1">{question.text}</p>
                      {question.controlRef && (
                        <span className="text-xs text-slate-600">{question.controlRef}</span>
                      )}
                    </div>
                  </div>

                  {/* Answer buttons */}
                  <div className="flex flex-wrap gap-2 mb-3 pl-9">
                    {ANSWER_OPTIONS.map((option) => {
                      const isSelected = currentAnswer?.answer === option.value
                      return (
                        <button
                          key={option.value}
                          onClick={() => handleAnswer(question.id, option.value)}
                          className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                          style={{
                            backgroundColor: isSelected ? option.bg : 'rgba(255,255,255,0.04)',
                            color: isSelected ? option.color : '#64748b',
                            border: isSelected ? `1px solid ${option.color}40` : '1px solid rgba(255,255,255,0.06)',
                          }}
                        >
                          {option.label}
                        </button>
                      )
                    })}
                  </div>

                  {/* Notes field */}
                  {currentAnswer?.answer && (
                    <div className="pl-9">
                      <textarea
                        value={currentAnswer.notes || ''}
                        onChange={(e) => handleNotes(question.id, e.target.value)}
                        onBlur={handleNotesBlur}
                        placeholder="Optional: Add notes or evidence links..."
                        rows={2}
                        className="w-full px-3 py-2 rounded-lg text-xs text-slate-300 placeholder-slate-600 outline-none transition-all resize-none"
                        style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                        onFocus={(e) => (e.target.style.borderColor = 'rgba(0,102,255,0.4)')}
                        onBlurCapture={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.06)')}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all disabled:opacity-30"
            style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: '#94a3b8' }}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <span className="text-slate-500 text-sm">{currentStep + 1} / {CONTROL_FAMILIES.length}</span>

          {isLastStep ? (
            <button
              onClick={() => setCurrentStep(CONTROL_FAMILIES.length)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: '#0066ff' }}
            >
              Review & Submit
              <CheckCircle className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => setCurrentStep(Math.min(CONTROL_FAMILIES.length - 1, currentStep + 1))}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: '#0066ff' }}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
