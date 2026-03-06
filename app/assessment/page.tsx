'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { CONTROL_FAMILIES, calculateScore } from '@/lib/assessment/control-families'
import { ControlAnswer, QuestionAnswer } from '@/lib/types'
import { ProgressBar } from '@/components/assessment/progress-bar'
import { QuestionCard } from '@/components/assessment/question-card'
import { ReviewSummary } from '@/components/assessment/review-summary'
import { useAuth } from '@/components/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { ArrowLeft, ArrowRight, CheckCircle, Save } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'

const totalQuestions = CONTROL_FAMILIES.reduce((sum, f) => sum + f.questions.length, 0)

export default function AssessmentPage() {
  const router = useRouter()
  const { user, profile } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, QuestionAnswer>>({})
  const [saving, setSaving] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const isReview = currentStep === CONTROL_FAMILIES.length
  const currentFamily = !isReview ? CONTROL_FAMILIES[currentStep] : null

  const answeredCount = Object.keys(answers).length

  const handleAnswer = useCallback((questionId: string, answer: ControlAnswer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        question_id: questionId,
        control_family: CONTROL_FAMILIES.find(f => f.questions.some(q => q.id === questionId))?.abbreviation || '',
        control_id: CONTROL_FAMILIES.flatMap(f => f.questions).find(q => q.id === questionId)?.controlId || '',
        answer,
        notes: prev[questionId]?.notes || '',
      },
    }))
  }, [])

  const handleNotes = useCallback((questionId: string, notes: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        notes,
      },
    }))
  }, [])

  const saveProgress = async () => {
    if (!user) return
    setSaving(true)
    const supabase = createClient()
    const answerArray = Object.values(answers)
    const { score } = calculateScore(answerArray)

    await supabase.from('assessments').upsert({
      user_id: user.id,
      company_id: profile?.company_name || '',
      status: 'draft',
      answers: answerArray,
      score,
    }, { onConflict: 'user_id' })

    setSaving(false)
  }

  const handleSubmit = async () => {
    if (!user) return
    setSubmitting(true)
    const supabase = createClient()
    const answerArray = Object.values(answers)
    const { score } = calculateScore(answerArray)

    await supabase.from('assessments').upsert({
      user_id: user.id,
      company_id: profile?.company_name || '',
      status: 'completed',
      answers: answerArray,
      score,
      completed_at: new Date().toISOString(),
    }, { onConflict: 'user_id' })

    try {
      await fetch('/api/assessment/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score }),
      })
    } catch {}

    router.push(`/documents?score=${score}`)
  }

  return (
    <div>
      <ProgressBar
        currentStep={currentStep}
        totalSteps={CONTROL_FAMILIES.length + 1}
        answeredCount={answeredCount}
        totalQuestions={totalQuestions}
      />

      {isReview ? (
        <div>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">Review Your Assessment</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Review your answers before submitting. You can go back to make changes.
            </p>
          </div>

          <ReviewSummary answers={answers} />

          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => setCurrentStep(CONTROL_FAMILIES.length - 1)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-white hover:bg-white/5 transition-colors text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-medium transition-colors text-sm"
            >
              {submitting ? <Spinner className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
              Submit Assessment
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">
                {currentFamily!.abbreviation} — {currentFamily!.name}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {currentFamily!.controlCount} controls in this family
              </p>
            </div>
            <button
              onClick={saveProgress}
              disabled={saving}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-white transition-colors"
            >
              {saving ? <Spinner className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
              Save Progress
            </button>
          </div>

          <div className="space-y-4">
            {currentFamily!.questions.map(question => (
              <QuestionCard
                key={question.id}
                questionId={question.id}
                controlId={question.controlId}
                text={question.text}
                answer={answers[question.id]?.answer}
                notes={answers[question.id]?.notes}
                onAnswer={handleAnswer}
                onNotes={handleNotes}
              />
            ))}
          </div>

          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
              disabled={currentStep === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-white hover:bg-white/5 transition-colors text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>

            <span className="text-sm text-muted-foreground">
              {currentFamily!.questions.filter(q => answers[q.id]).length} / {currentFamily!.questions.length} answered
            </span>

            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="flex items-center gap-2 bg-electric-500 hover:bg-electric-600 text-white px-4 py-2.5 rounded-lg font-medium transition-colors text-sm"
            >
              {currentStep === CONTROL_FAMILIES.length - 1 ? 'Review' : 'Next'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
