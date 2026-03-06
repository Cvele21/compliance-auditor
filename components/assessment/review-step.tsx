'use client'

import type { AssessmentAnswers } from '@/lib/types'
import { controlFamilies } from '@/lib/assessment/control-families'
import { calculateScore } from '@/lib/assessment/scoring'
import { CheckCircle, XCircle, AlertTriangle, MinusCircle } from 'lucide-react'

interface ReviewStepProps {
  answers: AssessmentAnswers
}

export function ReviewStep({ answers }: ReviewStepProps) {
  const scoreResult = calculateScore(answers)

  return (
    <div className="space-y-4">
      <div className="glass-card p-6 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Review Your Assessment</h2>
        <p className="text-muted-foreground text-sm mb-4">
          Please review your answers before submitting. You can go back to any step to make changes.
        </p>

        <div className="inline-flex items-center gap-4 px-6 py-3 bg-secondary rounded-lg">
          <div>
            <p className="text-3xl font-bold text-white">{scoreResult.totalScore}</p>
            <p className="text-xs text-muted-foreground">of {scoreResult.maxScore} applicable</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div>
            <p className={`text-3xl font-bold ${
              scoreResult.percentage >= 80 ? 'text-green-400' :
              scoreResult.percentage >= 50 ? 'text-yellow-400' : 'text-red-400'
            }`}>
              {scoreResult.percentage}%
            </p>
            <p className="text-xs text-muted-foreground">compliance</p>
          </div>
        </div>
      </div>

      {controlFamilies.map(family => {
        const familyAnswers = answers[family.key] || {}
        const familyScore = scoreResult.familyScores.find(f => f.key === family.key)

        return (
          <div key={family.key} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-electric-500/10 border border-electric-500/20 text-electric-400 text-xs font-mono rounded">
                  {family.abbreviation}
                </span>
                <h3 className="font-semibold text-white text-sm">{family.name}</h3>
              </div>
              {familyScore && (
                <span className={`text-xs font-medium ${
                  familyScore.percentage >= 80 ? 'text-green-400' :
                  familyScore.percentage >= 50 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {familyScore.percentage}%
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              {family.questions.map((question, i) => {
                const qa = familyAnswers[i]
                return (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    {!qa ? (
                      <MinusCircle className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                    ) : qa.answer === 'yes' ? (
                      <CheckCircle className="h-3.5 w-3.5 text-green-400 flex-shrink-0" />
                    ) : qa.answer === 'no' ? (
                      <XCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0" />
                    ) : qa.answer === 'partial' ? (
                      <AlertTriangle className="h-3.5 w-3.5 text-yellow-400 flex-shrink-0" />
                    ) : (
                      <MinusCircle className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                    )}
                    <span className="text-muted-foreground truncate">{question}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}

      {scoreResult.gaps.length > 0 && (
        <div className="glass-card p-6 border-yellow-500/20">
          <h3 className="font-semibold text-white mb-3">
            Identified Gaps ({scoreResult.gaps.length})
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            These gaps will be included in your POA&M document after submission.
          </p>
          <div className="space-y-2">
            {scoreResult.gaps.map((gap, i) => (
              <div key={i} className="flex items-start gap-2 text-xs">
                {gap.answer === 'no' ? (
                  <XCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="text-muted-foreground font-mono">{gap.familyKey}.{gap.questionIndex + 1}</span>
                  <span className="text-muted-foreground ml-2">{gap.question}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
