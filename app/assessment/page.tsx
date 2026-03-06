'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { controlFamilies } from '@/lib/assessment/control-families'
import { calculateScore } from '@/lib/assessment/scoring'
import type { AssessmentAnswers, ControlAnswer } from '@/lib/types'
import { QuestionnaireStep } from '@/components/assessment/questionnaire-step'
import { ReviewStep } from '@/components/assessment/review-step'
import { ProgressBar } from '@/components/assessment/progress-bar'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'

export default function AssessmentPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<AssessmentAnswers>({})
  const [submitting, setSubmitting] = useState(false)

  const totalSteps = controlFamilies.length + 1
  const isReview = currentStep === controlFamilies.length

  const answeredCount = Object.values(answers).reduce(
    (sum, family) => sum + Object.keys(family).length,
    0
  )
  const totalQuestions = controlFamilies.reduce((sum, f) => sum + f.questions.length, 0)
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100)

  const handleAnswer = useCallback(
    (familyKey: string, questionIndex: number, answer: ControlAnswer, notes: string) => {
      setAnswers(prev => ({
        ...prev,
        [familyKey]: {
          ...prev[familyKey],
          [questionIndex]: { answer, notes },
        },
      }))
    },
    []
  )

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const scoreResult = calculateScore(answers)
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers,
          score: scoreResult.totalScore,
          status: 'completed',
        }),
      })

      if (res.ok) {
        router.push('/documents?completed=true')
      }
    } catch {
      // Error handling
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">CMMC Level 2 Assessment</h1>
        <p className="text-muted-foreground mt-1">
          Answer plain-English questions about your security practices.
          Your answers map to all 110 NIST 800-171 controls.
        </p>
      </div>

      <ProgressBar percent={progressPercent} currentStep={currentStep + 1} totalSteps={totalSteps} />

      {isReview ? (
        <ReviewStep answers={answers} />
      ) : (
        <QuestionnaireStep
          family={controlFamilies[currentStep]}
          answers={answers[controlFamilies[currentStep].key] || {}}
          onAnswer={handleAnswer}
        />
      )}

      <div className="flex justify-between items-center">
        <button
          onClick={() => setCurrentStep(s => Math.max(0, s - 1))}
          disabled={currentStep === 0}
          className="btn-secondary flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4" /> Previous
        </button>

        {isReview ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Assessment'} <Send className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={() => setCurrentStep(s => Math.min(totalSteps - 1, s + 1))}
            className="btn-primary flex items-center gap-2"
          >
            {currentStep === controlFamilies.length - 1 ? 'Review' : 'Next'} <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
