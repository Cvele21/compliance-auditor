'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { CONTROL_FAMILIES, TOTAL_QUESTIONS } from '@/lib/assessment/control-families'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ChevronLeft, ChevronRight, Save, CheckCircle, AlertCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/components/layout/auth-provider'
import { calculateAssessmentScore } from '@/lib/utils'

type Answer = 'yes' | 'no' | 'partial' | 'na'
type Answers = Record<string, Record<number, { answer: Answer; notes: string }>>

const answerOptions: { value: Answer; label: string; color: string }[] = [
  { value: 'yes', label: 'Yes', color: 'bg-green-500/20 border-green-500/50 text-green-400 hover:bg-green-500/30' },
  { value: 'no', label: 'No', color: 'bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500/30' },
  { value: 'partial', label: 'Partial', color: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/30' },
  { value: 'na', label: 'N/A', color: 'bg-gray-500/20 border-gray-500/50 text-gray-400 hover:bg-gray-500/30' },
]

export function QuestionnaireWizard() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [saving, setSaving] = useState(false)
  const [assessmentId, setAssessmentId] = useState<string | null>(null)
  const { user, profile } = useAuth()
  const router = useRouter()
  const supabase = createClient()

  const loadExistingAssessment = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('assessments')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'draft')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (data) {
      setAssessmentId(data.id)
      if (data.answers) setAnswers(data.answers as Answers)
    }
  }, [user, supabase])

  useEffect(() => {
    loadExistingAssessment()
  }, [loadExistingAssessment])

  const family = CONTROL_FAMILIES[currentStep]

  const answeredCount = Object.values(answers).reduce(
    (sum, family) => sum + Object.keys(family).length, 0
  )
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100)

  function setAnswer(questionIdx: number, answer: Answer) {
    setAnswers((prev) => ({
      ...prev,
      [family.id]: {
        ...prev[family.id],
        [questionIdx]: {
          answer,
          notes: prev[family.id]?.[questionIdx]?.notes || '',
        },
      },
    }))
  }

  function setNotes(questionIdx: number, notes: string) {
    setAnswers((prev) => ({
      ...prev,
      [family.id]: {
        ...prev[family.id],
        [questionIdx]: {
          answer: prev[family.id]?.[questionIdx]?.answer || 'no',
          notes,
        },
      },
    }))
  }

  async function saveProgress() {
    if (!user) return
    setSaving(true)

    const payload = {
      user_id: user.id,
      company_id: profile?.company_name || '',
      status: 'draft' as const,
      answers,
      score: null,
      updated_at: new Date().toISOString(),
    }

    if (assessmentId) {
      await supabase.from('assessments').update(payload).eq('id', assessmentId)
    } else {
      const { data } = await supabase.from('assessments').insert(payload).select().single()
      if (data) setAssessmentId(data.id)
    }

    setSaving(false)
  }

  async function handleComplete() {
    if (!user || !assessmentId) return
    setSaving(true)

    const scoreResult = calculateAssessmentScore(answers)

    await supabase.from('assessments').update({
      status: 'completed',
      answers,
      score: scoreResult.passed,
      completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }).eq('id', assessmentId)

    try {
      await fetch('/api/assessment/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assessmentId,
          score: scoreResult.passed,
          total: scoreResult.applicable,
        }),
      })
    } catch {}

    setSaving(false)
    router.push(`/documents?assessment=${assessmentId}&score=${scoreResult.passed}&total=${scoreResult.applicable}&percentage=${scoreResult.percentage}`)
  }

  const isReviewStep = currentStep === CONTROL_FAMILIES.length

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {isReviewStep ? 'Review' : `Step ${currentStep + 1} of ${CONTROL_FAMILIES.length}`}
          </span>
          <span className="text-electric font-medium">{progressPercent}% Complete</span>
        </div>
        <Progress value={progressPercent} className="h-2" />
      </div>

      {isReviewStep ? (
        <ReviewStep
          answers={answers}
          onBack={() => setCurrentStep(CONTROL_FAMILIES.length - 1)}
          onComplete={handleComplete}
          saving={saving}
        />
      ) : (
        <Card className="bg-card border-navy-border">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-electric/10 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-electric">{family.abbreviation}</span>
              </div>
              <div>
                <CardTitle className="text-xl">{family.name}</CardTitle>
                <CardDescription>{family.controlCount} NIST 800-171 controls</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            {family.questions.map((question, qIdx) => {
              const currentAnswer = answers[family.id]?.[qIdx]

              return (
                <div key={qIdx} className="space-y-3 pb-6 border-b border-navy-border last:border-0 last:pb-0">
                  <p className="font-medium text-sm leading-relaxed">
                    <span className="text-electric mr-2">Q{qIdx + 1}.</span>
                    {question}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {answerOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setAnswer(qIdx, opt.value)}
                        className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                          currentAnswer?.answer === opt.value
                            ? opt.color
                            : 'border-navy-border text-muted-foreground hover:border-electric/30'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <textarea
                    placeholder="Add notes or evidence links (optional)"
                    value={currentAnswer?.notes || ''}
                    onChange={(e) => setNotes(qIdx, e.target.value)}
                    className="w-full bg-muted border border-navy-border rounded-lg px-3 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-electric resize-none"
                    rows={2}
                  />
                </div>
              )
            })}
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="gap-2"
        >
          <ChevronLeft className="h-4 w-4" /> Previous
        </Button>

        <Button variant="outline" onClick={saveProgress} disabled={saving} className="gap-2">
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Progress'}
        </Button>

        {currentStep < CONTROL_FAMILIES.length ? (
          <Button
            onClick={() => {
              saveProgress()
              setCurrentStep(currentStep + 1)
            }}
            className="gap-2"
          >
            {currentStep === CONTROL_FAMILIES.length - 1 ? 'Review' : 'Next'} <ChevronRight className="h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </div>
  )
}

function ReviewStep({
  answers,
  onBack,
  onComplete,
  saving,
}: {
  answers: Answers
  onBack: () => void
  onComplete: () => void
  saving: boolean
}) {
  const score = calculateAssessmentScore(answers)

  return (
    <Card className="bg-card border-navy-border">
      <CardHeader>
        <CardTitle className="text-xl">Review Your Assessment</CardTitle>
        <CardDescription>Review your answers before final submission</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-muted rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-green-400">{score.passed}</p>
            <p className="text-xs text-muted-foreground mt-1">Controls Passing</p>
          </div>
          <div className="bg-muted rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-yellow-400">{score.partial}</p>
            <p className="text-xs text-muted-foreground mt-1">Partially Implemented</p>
          </div>
          <div className="bg-muted rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-red-400">{score.failed}</p>
            <p className="text-xs text-muted-foreground mt-1">Gaps Found</p>
          </div>
        </div>

        <div className="space-y-3">
          {CONTROL_FAMILIES.map((family) => {
            const familyAnswers = answers[family.id] || {}
            const answered = Object.keys(familyAnswers).length
            const yesCount = Object.values(familyAnswers).filter(a => a.answer === 'yes').length

            return (
              <div key={family.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-electric bg-electric/10 px-2 py-1 rounded">{family.abbreviation}</span>
                  <span className="text-sm">{family.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {answered === family.questions.length ? (
                    <CheckCircle className="h-4 w-4 text-green-400" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-yellow-400" />
                  )}
                  <span className="text-sm text-muted-foreground">
                    {yesCount}/{answered} passing
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack} className="flex-1">
            Go Back & Edit
          </Button>
          <Button onClick={onComplete} disabled={saving} className="flex-1">
            {saving ? 'Submitting...' : 'Submit Assessment'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
