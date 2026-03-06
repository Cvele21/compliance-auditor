'use client'

import { CONTROL_FAMILIES, calculateScore } from '@/lib/assessment/control-families'
import { QuestionAnswer } from '@/lib/types'
import { CheckCircle, XCircle, AlertTriangle, MinusCircle } from 'lucide-react'

interface ReviewSummaryProps {
  answers: Record<string, QuestionAnswer>
}

export function ReviewSummary({ answers }: ReviewSummaryProps) {
  const allAnswers = Object.values(answers)
  const { score, total, percentage, gaps } = calculateScore(allAnswers)

  return (
    <div className="space-y-6">
      {/* Score Summary */}
      <div className="glass-card p-6 text-center">
        <h2 className="text-lg font-semibold text-white mb-4">Assessment Summary</h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-3xl font-bold text-white">{score}</p>
            <p className="text-sm text-muted-foreground">Score / {total}</p>
          </div>
          <div>
            <p className={`text-3xl font-bold ${percentage >= 80 ? 'text-green-400' : percentage >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
              {percentage}%
            </p>
            <p className="text-sm text-muted-foreground">Compliance</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-red-400">{gaps}</p>
            <p className="text-sm text-muted-foreground">Gaps Found</p>
          </div>
        </div>
      </div>

      {/* Family Breakdown */}
      {CONTROL_FAMILIES.map(family => {
        const familyAnswers = family.questions.map(q => answers[q.id]).filter(Boolean)
        const yesCount = familyAnswers.filter(a => a.answer === 'yes').length
        const noCount = familyAnswers.filter(a => a.answer === 'no').length
        const partialCount = familyAnswers.filter(a => a.answer === 'partial').length
        const naCount = familyAnswers.filter(a => a.answer === 'na').length

        return (
          <div key={family.id} className="glass-card p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  {family.abbreviation} — {family.name}
                </h3>
                <p className="text-xs text-muted-foreground">{family.controlCount} controls</p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 text-green-400">
                  <CheckCircle className="w-3 h-3" /> {yesCount}
                </span>
                <span className="flex items-center gap-1 text-yellow-400">
                  <AlertTriangle className="w-3 h-3" /> {partialCount}
                </span>
                <span className="flex items-center gap-1 text-red-400">
                  <XCircle className="w-3 h-3" /> {noCount}
                </span>
                <span className="flex items-center gap-1 text-gray-400">
                  <MinusCircle className="w-3 h-3" /> {naCount}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {family.questions.map(q => {
                const a = answers[q.id]
                return (
                  <div key={q.id} className="flex items-start gap-2 text-xs">
                    <span className={`shrink-0 mt-0.5 ${
                      a?.answer === 'yes' ? 'text-green-400' :
                      a?.answer === 'partial' ? 'text-yellow-400' :
                      a?.answer === 'no' ? 'text-red-400' :
                      'text-gray-400'
                    }`}>
                      {a?.answer === 'yes' ? <CheckCircle className="w-3.5 h-3.5" /> :
                       a?.answer === 'partial' ? <AlertTriangle className="w-3.5 h-3.5" /> :
                       a?.answer === 'no' ? <XCircle className="w-3.5 h-3.5" /> :
                       <MinusCircle className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-muted-foreground">
                      <span className="text-white font-mono mr-1">{q.controlId}</span>
                      {q.text}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
