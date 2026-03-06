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

export function getScoreColor(score: number, total: number): string {
  const pct = (score / total) * 100
  if (pct < 50) return 'text-score-red'
  if (pct < 80) return 'text-score-yellow'
  return 'text-score-green'
}

export function getScoreBgColor(score: number, total: number): string {
  const pct = (score / total) * 100
  if (pct < 50) return 'bg-score-red'
  if (pct < 80) return 'bg-score-yellow'
  return 'bg-score-green'
}

export function calculateAssessmentScore(answers: Record<string, Record<string, { answer: string; notes: string }>>): {
  score: number
  total: number
  gaps: string[]
} {
  let score = 0
  let total = 0
  const gaps: string[] = []

  for (const family of Object.values(answers)) {
    for (const [questionId, response] of Object.entries(family)) {
      if (response.answer === 'na') continue
      total++
      if (response.answer === 'yes') {
        score++
      } else if (response.answer === 'partial') {
        score += 0.5
      } else {
        gaps.push(questionId)
      }
    }
  }

  return { score: Math.round(score), total, gaps }
}
