'use client'

import type { ControlFamily, ControlAnswer } from '@/lib/types'
import { QuestionCard } from './question-card'

interface QuestionnaireStepProps {
  family: ControlFamily
  answers: Record<number, { answer: ControlAnswer; notes: string }>
  onAnswer: (familyKey: string, questionIndex: number, answer: ControlAnswer, notes: string) => void
}

export function QuestionnaireStep({ family, answers, onAnswer }: QuestionnaireStepProps) {
  return (
    <div className="space-y-4">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2 py-0.5 bg-electric-500/10 border border-electric-500/20 text-electric-400 text-xs font-mono rounded">
            {family.abbreviation}
          </span>
          <h2 className="text-xl font-bold text-white">{family.name}</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          {family.controlCount} NIST 800-171 controls &middot; {family.questions.length} questions
        </p>
      </div>

      {family.questions.map((question, index) => (
        <QuestionCard
          key={`${family.key}-${index}`}
          familyKey={family.key}
          questionIndex={index}
          question={question}
          currentAnswer={answers[index]?.answer}
          currentNotes={answers[index]?.notes || ''}
          onAnswer={onAnswer}
        />
      ))}
    </div>
  )
}
