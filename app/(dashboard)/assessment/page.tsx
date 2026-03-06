'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { CONTROL_FAMILIES, calculateScore, type AnswerValue } from '@/lib/assessment/cmmc-questions'
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Circle,
  Save,
  Loader2,
  ClipboardList,
} from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

const ANSWER_OPTIONS: { value: AnswerValue; label: string; color: string; bg: string }[] = [
  { value: 'yes', label: 'Yes', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
  { value: 'partial', label: 'Partial', color: '#eab308', bg: 'rgba(234,179,8,0.1)' },
  { value: 'no', label: 'No', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  { value: 'na', label: 'N/A', color: '#94a3b8', bg: 'rgba(148,163,184,0.1)' },
]

type AnswerMap = Record<string, { value: AnswerValue; notes: string }>

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [isSaving, setIsSaving] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [assessmentId, setAssessmentId] = useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  const family = CONTROL_FAMILIES[currentStep]
  const totalSteps = CONTROL_FAMILIES.length
  const progress = (currentStep / totalSteps) * 100

  const answeredInFamily = family.questions.filter(q => answers[q.id]?.value !== null && answers[q.id]?.value !== undefined).length
  const totalAnswered = Object.values(answers).filter(a => a.value !== null).length

  useEffect(() => {
    loadExistingAssessment()
  }, [])

  async function loadExistingAssessment() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data } = await supabase
      .from('assessments')
      .select('id, answers')
      .eq('user_id', user.id)
      .eq('status', 'draft')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (data) {
      setAssessmentId(data.id)
      if (data.answers) {
        setAnswers(data.answers as AnswerMap)
      }
    }
  }

  function setAnswer(questionId: string, value: AnswerValue) {
    setAnswers(prev => ({
      ...prev,
      [questionId]: { value, notes: prev[questionId]?.notes || '' },
    }))
  }

  function setNotes(questionId: string, notes: string) {
    setAnswers(prev => ({
      ...prev,
      [questionId]: { value: prev[questionId]?.value || null, notes },
    }))
  }

  async function saveProgress() {
    setIsSaving(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      if (assessmentId) {
        await supabase
          .from('assessments')
          .update({ answers, updated_at: new Date().toISOString() })
          .eq('id', assessmentId)
      } else {
        const { data } = await supabase
          .from('assessments')
          .insert({ user_id: user.id, status: 'draft', answers })
          .select('id')
          .single()
        if (data) setAssessmentId(data.id)
      }

      toast({ title: 'Progress saved', description: 'Your answers have been saved.' })
    } catch {
      toast({ title: 'Save failed', variant: 'destructive' })
    } finally {
      setIsSaving(false)
    }
  }

  async function submitAssessment() {
    setIsSubmitting(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const score = calculateScore(answers)

      if (assessmentId) {
        await supabase
          .from('assessments')
          .update({ answers, status: 'completed', score, completed_at: new Date().toISOString() })
          .eq('id', assessmentId)
      } else {
        await supabase
          .from('assessments')
          .insert({ user_id: user.id, status: 'completed', answers, score, completed_at: new Date().toISOString() })
      }

      toast({ title: `Assessment Complete! Score: ${score}/100`, description: 'Redirecting to documents...' })
      router.push('/documents')
    } catch {
      toast({ title: 'Submit failed', variant: 'destructive' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const isLastStep = currentStep === totalSteps - 1
  const allAnswered = CONTROL_FAMILIES.every(f =>
    f.questions.every(q => answers[q.id]?.value !== null && answers[q.id]?.value !== undefined)
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ClipboardList className="h-6 w-6" style={{ color: '#0066ff' }} />
            CMMC Level 2 Assessment
          </h1>
          <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
            {totalAnswered} of {CONTROL_FAMILIES.reduce((a, f) => a + f.questions.length, 0)} questions answered
          </p>
        </div>
        <Button
          variant="outline"
          onClick={saveProgress}
          disabled={isSaving}
          className="border gap-2"
          style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#94a3b8' }}
        >
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Progress
        </Button>
      </div>

      {/* Progress Bar */}
      <div
        className="rounded-xl border p-4"
        style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="flex items-center justify-between text-xs mb-2" style={{ color: '#64748b' }}>
          <span>Step {currentStep + 1} of {totalSteps}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="w-full rounded-full h-2" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, backgroundColor: '#0066ff' }}
          />
        </div>

        {/* Domain Steps */}
        <div className="flex gap-1 mt-4 flex-wrap">
          {CONTROL_FAMILIES.map((f, i) => {
            const familyAnswered = f.questions.every(q => answers[q.id]?.value)
            const isCurrent = i === currentStep
            return (
              <button
                key={f.id}
                onClick={() => setCurrentStep(i)}
                className="flex-1 min-w-[2rem] h-1.5 rounded-full transition-all"
                style={{
                  backgroundColor: isCurrent ? '#0066ff' : familyAnswered ? '#22c55e' : 'rgba(255,255,255,0.08)',
                }}
                title={f.name}
              />
            )
          })}
        </div>
      </div>

      {/* Current Family Card */}
      <div
        className="rounded-xl border p-6"
        style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span
              className="text-xs font-bold px-2 py-1 rounded"
              style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#0066ff' }}
            >
              {family.code}
            </span>
            <span className="text-xs" style={{ color: '#64748b' }}>
              {family.controlCount} controls
            </span>
            <span className="text-xs ml-auto" style={{ color: '#64748b' }}>
              {answeredInFamily}/{family.questions.length} answered
            </span>
          </div>
          <h2 className="text-xl font-bold text-white">{family.name}</h2>
          <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>{family.description}</p>
        </div>

        <div className="space-y-6">
          {family.questions.map((question, qi) => {
            const answer = answers[question.id]
            return (
              <div
                key={question.id}
                className="rounded-lg border p-4"
                style={{ borderColor: answer?.value ? 'rgba(0,102,255,0.2)' : 'rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="mt-0.5 shrink-0">
                    {answer?.value ? (
                      <CheckCircle2 className="h-5 w-5 text-blue-400" />
                    ) : (
                      <Circle className="h-5 w-5" style={{ color: '#475569' }} />
                    )}
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-mono" style={{ color: '#475569' }}>{question.controlId}</span>
                    <p className="text-sm font-medium text-white mt-0.5">{question.text}</p>
                  </div>
                </div>

                <div className="flex gap-2 flex-wrap ml-8">
                  {ANSWER_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setAnswer(question.id, opt.value)}
                      className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all border"
                      style={{
                        backgroundColor: answer?.value === opt.value ? opt.bg : 'transparent',
                        color: answer?.value === opt.value ? opt.color : '#64748b',
                        borderColor: answer?.value === opt.value ? opt.color : 'rgba(255,255,255,0.08)',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {answer?.value && answer.value !== 'na' && (
                  <div className="mt-3 ml-8">
                    <textarea
                      placeholder="Add notes or evidence links (optional)..."
                      value={answer.notes || ''}
                      onChange={(e) => setNotes(question.id, e.target.value)}
                      rows={2}
                      className="w-full text-sm rounded-lg border px-3 py-2 resize-none focus:outline-none focus:ring-1"
                      style={{
                        backgroundColor: '#0a0f1e',
                        borderColor: 'rgba(255,255,255,0.08)',
                        color: '#94a3b8',
                      }}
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
        <Button
          variant="outline"
          onClick={() => setCurrentStep(s => s - 1)}
          disabled={currentStep === 0}
          className="border gap-2"
          style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#94a3b8' }}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        {isLastStep ? (
          <Button
            onClick={submitAssessment}
            disabled={isSubmitting || !allAnswered}
            className="font-semibold gap-2"
            style={{ backgroundColor: '#0066ff' }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Submit Assessment
              </>
            )}
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentStep(s => s + 1)}
            className="font-semibold gap-2"
            style={{ backgroundColor: '#0066ff' }}
          >
            Next Domain
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      {isLastStep && !allAnswered && (
        <p className="text-center text-sm" style={{ color: '#94a3b8' }}>
          Please answer all questions before submitting. Return to previous steps to complete unanswered questions.
        </p>
      )}
    </div>
  )
}
