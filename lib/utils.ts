import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getScoreColor(percentage: number): string {
  if (percentage < 50) return 'text-score-red'
  if (percentage < 80) return 'text-score-yellow'
  return 'text-score-green'
}

export function getScoreRingColor(percentage: number): string {
  if (percentage < 50) return '#ef4444'
  if (percentage < 80) return '#eab308'
  return '#22c55e'
}

export function calculateAssessmentScore(answers: Record<string, Record<number, { answer: string; notes: string }>>): {
  total: number
  applicable: number
  passed: number
  partial: number
  failed: number
  percentage: number
} {
  let total = 0
  let applicable = 0
  let passed = 0
  let partial = 0
  let failed = 0

  for (const family of Object.values(answers)) {
    for (const question of Object.values(family)) {
      total++
      if (question.answer === 'na') continue
      applicable++
      if (question.answer === 'yes') passed++
      else if (question.answer === 'partial') partial++
      else failed++
    }
  }

  const score = applicable > 0 ? ((passed + partial * 0.5) / applicable) * 100 : 0

  return { total, applicable, passed, partial, failed, percentage: Math.round(score) }
}
