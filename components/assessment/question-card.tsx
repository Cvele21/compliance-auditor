'use client'

import { ControlAnswer } from '@/lib/types'

interface QuestionCardProps {
  questionId: string
  controlId: string
  text: string
  answer?: ControlAnswer
  notes?: string
  onAnswer: (questionId: string, answer: ControlAnswer) => void
  onNotes: (questionId: string, notes: string) => void
}

const answerOptions: { value: ControlAnswer; label: string; color: string }[] = [
  { value: 'yes', label: 'Yes', color: 'bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30' },
  { value: 'no', label: 'No', color: 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30' },
  { value: 'partial', label: 'Partial', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30' },
  { value: 'na', label: 'N/A', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30 hover:bg-gray-500/30' },
]

export function QuestionCard({ questionId, controlId, text, answer, notes, onAnswer, onNotes }: QuestionCardProps) {
  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex items-start gap-3">
        <span className="text-xs font-mono text-electric-500 bg-electric-500/10 px-2 py-0.5 rounded shrink-0 mt-0.5">
          {controlId}
        </span>
        <p className="text-sm text-white leading-relaxed">{text}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {answerOptions.map(option => (
          <button
            key={option.value}
            onClick={() => onAnswer(questionId, option.value)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-all ${
              answer === option.value
                ? option.color + ' ring-1 ring-offset-1 ring-offset-navy-900'
                : 'border-border text-muted-foreground hover:text-white hover:border-white/20'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {answer && (
        <div>
          <textarea
            value={notes || ''}
            onChange={e => onNotes(questionId, e.target.value)}
            placeholder="Add notes or evidence links (optional)"
            rows={2}
            className="w-full bg-navy-800 border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-electric-500 resize-none"
          />
        </div>
      )}
    </div>
  )
}
