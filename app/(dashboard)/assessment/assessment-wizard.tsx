'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/use-toast'
import {
  Shield,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Loader2,
  Save,
  ClipboardList,
  ArrowRight,
} from 'lucide-react'
import {
  CONTROL_FAMILIES,
  calculateScore,
  type AnswerValue,
  type AssessmentAnswer,
} from '@/lib/types/assessment'

interface Props {
  userId: string
  existingAssessment: {
    id: string
    answers: Record<string, AssessmentAnswer>
    status: string
  } | null
}

const ANSWER_OPTIONS: { value: AnswerValue; label: string; color: string; activeColor: string }[] = [
  { value: 'yes', label: 'Yes', color: 'border-white/10 text-slate-300', activeColor: 'border-green-600 bg-green-900/30 text-green-400' },
  { value: 'partial', label: 'Partial', color: 'border-white/10 text-slate-300', activeColor: 'border-yellow-600 bg-yellow-900/30 text-yellow-400' },
  { value: 'no', label: 'No', color: 'border-white/10 text-slate-300', activeColor: 'border-red-600 bg-red-900/30 text-red-400' },
  { value: 'na', label: 'N/A', color: 'border-white/10 text-slate-300', activeColor: 'border-slate-500 bg-slate-800/60 text-slate-400' },
]

export function AssessmentWizard({ userId, existingAssessment }: Props) {
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, AssessmentAnswer>>(
    existingAssessment?.answers ?? {}
  )
  const [assessmentId, setAssessmentId] = useState<string | null>(
    existingAssessment?.id ?? null
  )
  const [isSaving, setIsSaving] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalSteps = CONTROL_FAMILIES.length
  const currentFamily = CONTROL_FAMILIES[currentStep]
  const progress = Math.round(((currentStep) / totalSteps) * 100)

  const isReviewStep = currentStep === totalSteps

  const setAnswer = useCallback((questionId: string, value: AnswerValue) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: {
        questionId,
        value,
        notes: prev[questionId]?.notes ?? '',
      },
    }))
  }, [])

  const setNotes = useCallback((questionId: string, notes: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: {
        questionId,
        value: prev[questionId]?.value ?? null,
        notes,
      },
    }))
  }, [])

  const countAnsweredInFamily = (family: typeof CONTROL_FAMILIES[0]) => {
    return family.questions.filter(q => answers[q.id]?.value !== null && answers[q.id]?.value !== undefined).length
  }

  const saveDraft = async () => {
    setIsSaving(true)
    try {
      if (assessmentId) {
        await supabase
          .from('assessments')
          .update({ answers, updated_at: new Date().toISOString() })
          .eq('id', assessmentId)
      } else {
        const { data } = await supabase
          .from('assessments')
          .insert({ user_id: userId, answers, status: 'draft' })
          .select('id')
          .single()
        if (data) setAssessmentId(data.id)
      }
      toast({ title: 'Progress saved', description: 'Your assessment has been saved.' })
    } catch {
      toast({ title: 'Save failed', description: 'Could not save progress.', variant: 'destructive' })
    } finally {
      setIsSaving(false)
    }
  }

  const submitAssessment = async () => {
    setIsSubmitting(true)
    try {
      const score = calculateScore(answers)
      const payload = {
        user_id: userId,
        answers,
        status: 'completed',
        score,
        completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      if (assessmentId) {
        await supabase.from('assessments').update(payload).eq('id', assessmentId)
      } else {
        await supabase.from('assessments').insert(payload)
      }

        toast({
        title: 'Assessment complete!',
        description: `Your CMMC score is ${score}%. Redirecting to documents...`,
      })

      router.push('/documents')
      router.refresh()
    } catch {
      toast({ title: 'Submission failed', description: 'Could not submit assessment.', variant: 'destructive' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Dashboard
          </Button>
        </Link>
        <div className="flex items-center gap-2 ml-auto">
          <Shield className="h-5 w-5 text-blue-500" />
          <span className="text-sm font-medium text-white">CMMC Level 2 Assessment</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span>
            {isReviewStep
              ? 'Review & Submit'
              : `Step ${currentStep + 1} of ${totalSteps} — ${currentFamily.name}`}
          </span>
          <span>{isReviewStep ? '100%' : `${progress}%`} complete</span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${isReviewStep ? 100 : progress}%` }}
          />
        </div>
      </div>

      {/* Step indicators */}
      <div className="flex gap-1 mb-8 overflow-x-auto pb-1">
        {CONTROL_FAMILIES.map((family, idx) => {
          const answered = countAnsweredInFamily(family)
          const total = family.questions.length
          const isComplete = answered === total
          const isCurrent = idx === currentStep
          return (
            <button
              key={family.id}
              onClick={() => setCurrentStep(idx)}
              title={family.name}
              className={`flex-shrink-0 w-8 h-8 rounded text-xs font-medium transition-colors ${
                isCurrent
                  ? 'bg-blue-600 text-white'
                  : isComplete
                  ? 'bg-green-900/40 text-green-400 border border-green-800'
                  : answered > 0
                  ? 'bg-yellow-900/40 text-yellow-400 border border-yellow-800'
                  : 'bg-white/5 text-slate-500 border border-white/10'
              }`}
            >
              {family.shortName}
            </button>
          )
        })}
        <button
          onClick={() => setCurrentStep(totalSteps)}
          title="Review & Submit"
          className={`flex-shrink-0 w-8 h-8 rounded text-xs font-medium transition-colors ${
            isReviewStep
              ? 'bg-blue-600 text-white'
              : 'bg-white/5 text-slate-500 border border-white/10'
          }`}
        >
          ✓
        </button>
      </div>

      {/* Question panel */}
      {!isReviewStep ? (
        <div className="bg-[#0d1526] border border-white/8 rounded-xl overflow-hidden">
          <div className="border-b border-white/8 px-6 py-4">
            <div className="flex items-center gap-2 text-xs text-blue-400 font-medium mb-1">
              <ClipboardList className="h-3.5 w-3.5" />
              {currentFamily.id} — {currentFamily.name}
              <span className="text-slate-500 ml-auto">
                {countAnsweredInFamily(currentFamily)}/{currentFamily.questions.length} answered
              </span>
            </div>
            <p className="text-slate-400 text-xs">
              {currentFamily.controlCount} NIST 800-171 controls · Answer each question as accurately as possible.
            </p>
          </div>

          <div className="divide-y divide-white/5">
            {currentFamily.questions.map((question, qIdx) => {
              const answer = answers[question.id]
              return (
                <div key={question.id} className="px-6 py-5">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-xs text-slate-500 font-mono mt-0.5 flex-shrink-0">{question.controlId}</span>
                    <p className="text-white text-sm leading-relaxed">{question.text}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-0 mb-3">
                    {ANSWER_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setAnswer(question.id, opt.value)}
                        className={`px-4 py-1.5 rounded-md text-xs font-medium border transition-all ${
                          answer?.value === opt.value ? opt.activeColor : opt.color + ' hover:border-white/20'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {answer?.value && answer.value !== 'na' && (
                    <Textarea
                      placeholder="Add notes or evidence links (optional)..."
                      value={answer.notes}
                      onChange={(e) => setNotes(question.id, e.target.value)}
                      className="text-xs bg-white/3 border-white/8 text-slate-300 placeholder:text-slate-600 resize-none h-16 focus:border-blue-600/50"
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        /* Review step */
        <div className="space-y-4">
          <div className="bg-[#0d1526] border border-white/8 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-1">Assessment Review</h2>
            <p className="text-slate-400 text-sm">Review your answers before submitting. You can go back to any section to make changes.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CONTROL_FAMILIES.map((family) => {
              const answered = countAnsweredInFamily(family)
              const total = family.questions.length
              const yesCount = family.questions.filter(q => answers[q.id]?.value === 'yes').length
              const partialCount = family.questions.filter(q => answers[q.id]?.value === 'partial').length
              const noCount = family.questions.filter(q => answers[q.id]?.value === 'no').length

              return (
                <div key={family.id} className="bg-[#0d1526] border border-white/8 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-blue-400">{family.id}</span>
                    <span className="text-xs text-slate-500">{answered}/{total}</span>
                  </div>
                  <p className="text-xs text-slate-300 mb-2 leading-tight">{family.name}</p>
                  <div className="flex gap-1.5 text-xs">
                    <span className="text-green-400">{yesCount}✓</span>
                    <span className="text-yellow-400">{partialCount}~</span>
                    <span className="text-red-400">{noCount}✗</span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="bg-blue-950/30 border border-blue-900/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">Estimated Score</h3>
                <p className="text-slate-400 text-sm mt-1">Based on your current answers</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-blue-400">{calculateScore(answers)}%</div>
                <div className="text-slate-400 text-xs">out of 110 controls</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6 gap-3">
        <div className="flex gap-2">
          {currentStep > 0 && (
            <Button
              variant="outline"
              onClick={() => setCurrentStep(s => s - 1)}
              className="border-white/10 text-slate-300 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
          )}
        </div>

        <div className="flex gap-2 ml-auto">
          <Button
            variant="outline"
            onClick={saveDraft}
            disabled={isSaving}
            className="border-white/10 text-slate-300 hover:text-white"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-1" />
            )}
            Save
          </Button>

          {!isReviewStep ? (
            <Button
              onClick={() => setCurrentStep(s => s + 1)}
              className="bg-blue-600 hover:bg-blue-500 text-white"
            >
              {currentStep === totalSteps - 1 ? (
                <>Review <CheckCircle2 className="ml-1.5 h-4 w-4" /></>
              ) : (
                <>Next <ChevronRight className="ml-1 h-4 w-4" /></>
              )}
            </Button>
          ) : (
            <Button
              onClick={submitAssessment}
              disabled={isSubmitting}
              className="bg-green-700 hover:bg-green-600 text-white"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Assessment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
