'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { controlFamilies, calculateScore, type AnswerValue } from '@/lib/cmmc/questions'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, CheckCircle, Save, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Answer {
  value: AnswerValue
  notes: string
}

interface AssessmentWizardProps {
  userId: string
  existingAssessment?: {
    id: string
    answers: Record<string, Answer>
    status: string
    score: number
  } | null
}

const answerOptions: { value: AnswerValue; label: string; color: string; bg: string }[] = [
  { value: 'yes', label: 'Yes', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30 hover:border-green-400' },
  { value: 'partial', label: 'Partial', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30 hover:border-yellow-400' },
  { value: 'no', label: 'No', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30 hover:border-red-400' },
  { value: 'na', label: 'N/A', color: 'text-muted-foreground', bg: 'bg-muted/50 border-border hover:border-muted-foreground' },
]

export function AssessmentWizard({ userId, existingAssessment }: AssessmentWizardProps) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const [answers, setAnswers] = useState<Record<string, Answer>>(
    existingAssessment?.answers || {}
  )

  const family = controlFamilies[currentStep]
  const totalSteps = controlFamilies.length
  const progress = Math.round(((currentStep + 1) / totalSteps) * 100)

  const totalAnswered = Object.keys(answers).length
  const totalQuestions = controlFamilies.reduce((sum, f) => sum + f.questions.length, 0)

  const setAnswer = useCallback((questionId: string, value: AnswerValue) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: { value, notes: prev[questionId]?.notes || '' },
    }))
  }, [])

  const setNotes = useCallback((questionId: string, notes: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: { value: prev[questionId]?.value || null, notes },
    }))
  }, [])

  const saveProgress = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, answers, status: 'draft' }),
      })
      if (!res.ok) throw new Error('Save failed')
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const submitAssessment = async () => {
    setSubmitting(true)
    const score = calculateScore(answers)
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, answers, status: 'completed', score }),
      })
      if (!res.ok) throw new Error('Submit failed')
      router.push('/documents?assessment=completed')
    } catch (err) {
      console.error(err)
      setSubmitting(false)
    }
  }

  const isStepComplete = (familyId: string) => {
    const fam = controlFamilies.find((f) => f.id === familyId)
    if (!fam) return false
    return fam.questions.every((q) => answers[q.id]?.value !== null && answers[q.id]?.value !== undefined)
  }

  const currentFamilyAnswered = family.questions.filter((q) => answers[q.id]?.value).length

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">CMMC Level 2 Assessment</h1>
        <p className="text-muted-foreground mt-1">
          {totalAnswered} of {totalQuestions} questions answered
        </p>
      </div>

      {/* Overall Progress */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Overall Progress</span>
          <span className="text-sm font-medium text-white">{Math.round((totalAnswered / totalQuestions) * 100)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(totalAnswered / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Step Navigator */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg p-3 space-y-1">
            <p className="text-xs text-muted-foreground px-2 py-1 font-medium uppercase tracking-wide">Control Families</p>
            {controlFamilies.map((fam, idx) => {
              const done = isStepComplete(fam.id)
              const active = idx === currentStep
              return (
                <button
                  key={fam.id}
                  onClick={() => setCurrentStep(idx)}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center gap-2',
                    active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-white hover:bg-muted'
                  )}
                >
                  <span className={cn(
                    'w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0',
                    done ? 'bg-green-500/20 text-green-400' : active ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                  )}>
                    {done ? <CheckCircle className="h-3 w-3" /> : idx + 1}
                  </span>
                  <span className="truncate">{fam.code}: {fam.name.split(' ').slice(0, 2).join(' ')}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Question Panel */}
        <div className="lg:col-span-3 space-y-4">
          {/* Family Header */}
          <div className="bg-card border border-border rounded-lg p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded">{family.code}</span>
                  <span className="text-xs text-muted-foreground">Step {currentStep + 1} of {totalSteps}</span>
                </div>
                <h2 className="text-xl font-bold text-white">{family.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">{family.description}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-2xl font-black text-white">{currentFamilyAnswered}/{family.questions.length}</div>
                <div className="text-xs text-muted-foreground">answered</div>
              </div>
            </div>
            <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${(currentFamilyAnswered / family.questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-4">
            {family.questions.map((q, qIdx) => {
              const current = answers[q.id]
              return (
                <div key={q.id} className="bg-card border border-border rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded flex-shrink-0 mt-0.5">{q.controlId}</span>
                    <p className="text-sm font-medium text-white leading-relaxed">{q.text}</p>
                  </div>

                  {/* Answer Buttons */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {answerOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setAnswer(q.id, opt.value)}
                        className={cn(
                          'px-4 py-2 rounded-md text-sm font-medium border transition-all',
                          opt.bg,
                          opt.color,
                          current?.value === opt.value
                            ? 'ring-2 ring-offset-1 ring-offset-card ring-current opacity-100'
                            : 'opacity-70 hover:opacity-100'
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Notes */}
                  <textarea
                    placeholder="Add notes or evidence links (optional)..."
                    value={current?.notes || ''}
                    onChange={(e) => setNotes(q.id, e.target.value)}
                    rows={2}
                    className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary resize-none"
                  />
                </div>
              )
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
                disabled={currentStep === 0}
                className="border-border text-white gap-1"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </Button>
              {currentStep < totalSteps - 1 && (
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep((s) => Math.min(totalSteps - 1, s + 1))}
                  className="border-border text-white gap-1"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={saveProgress}
                disabled={saving}
                className="border-border text-white gap-1"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Draft
              </Button>

              {currentStep === totalSteps - 1 && (
                <Button
                  onClick={submitAssessment}
                  disabled={submitting || totalAnswered < 10}
                  className="bg-primary hover:bg-primary/90 gap-1"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
                  Submit Assessment
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
