'use client'

import { useState } from 'react'
import type { ControlAnswer } from '@/lib/types'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface QuestionCardProps {
  familyKey: string
  questionIndex: number
  question: string
  currentAnswer?: ControlAnswer
  currentNotes: string
  onAnswer: (familyKey: string, questionIndex: number, answer: ControlAnswer, notes: string) => void
}

const answerOptions: { value: ControlAnswer; label: string; color: string }[] = [
  { value: 'yes', label: 'Yes', color: 'bg-green-500/10 border-green-500/30 text-green-400 hover:bg-green-500/20' },
  { value: 'no', label: 'No', color: 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20' },
  { value: 'partial', label: 'Partial', color: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/20' },
  { value: 'na', label: 'N/A', color: 'bg-secondary border-border text-muted-foreground hover:bg-secondary/80' },
]

export function QuestionCard({
  familyKey,
  questionIndex,
  question,
  currentAnswer,
  currentNotes,
  onAnswer,
}: QuestionCardProps) {
  const [showNotes, setShowNotes] = useState(false)
  const [notes, setNotes] = useState(currentNotes)

  const handleAnswerClick = (answer: ControlAnswer) => {
    onAnswer(familyKey, questionIndex, answer, notes)
  }

  const handleNotesChange = (value: string) => {
    setNotes(value)
    if (currentAnswer) {
      onAnswer(familyKey, questionIndex, currentAnswer, value)
    }
  }

  return (
    <div className="glass-card p-5">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-start gap-3">
          <span className="text-xs text-muted-foreground font-mono mt-0.5 flex-shrink-0">
            {familyKey}.{questionIndex + 1}
          </span>
          <p className="text-sm text-white">{question}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {answerOptions.map(opt => (
          <button
            key={opt.value}
            onClick={() => handleAnswerClick(opt.value)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
              currentAnswer === opt.value
                ? opt.color + ' ring-1 ring-offset-1 ring-offset-background'
                : 'bg-secondary border-border text-muted-foreground hover:text-white'
            } ${currentAnswer === opt.value ? 'ring-' + opt.value : ''}`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <button
        onClick={() => setShowNotes(!showNotes)}
        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-white transition-colors"
      >
        {showNotes ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        Add notes or evidence links
      </button>

      {showNotes && (
        <textarea
          value={notes}
          onChange={e => handleNotesChange(e.target.value)}
          placeholder="Add any supporting notes, evidence links, or explanations..."
          className="mt-2 w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-electric-500 focus:border-transparent resize-none h-20"
        />
      )}
    </div>
  )
}
