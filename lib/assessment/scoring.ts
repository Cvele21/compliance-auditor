import type { AssessmentAnswers, ControlAnswer } from '@/lib/types'
import { controlFamilies } from './control-families'

export interface ScoreResult {
  totalScore: number
  maxScore: number
  percentage: number
  familyScores: FamilyScore[]
  gaps: GapItem[]
}

export interface FamilyScore {
  key: string
  name: string
  score: number
  maxScore: number
  percentage: number
}

export interface GapItem {
  familyKey: string
  familyName: string
  questionIndex: number
  question: string
  answer: ControlAnswer
  notes: string
}

export function calculateScore(answers: AssessmentAnswers): ScoreResult {
  let totalScore = 0
  let maxScore = 0
  const familyScores: FamilyScore[] = []
  const gaps: GapItem[] = []

  for (const family of controlFamilies) {
    let familyScore = 0
    let familyMax = 0
    const familyAnswers = answers[family.key] || {}

    for (let i = 0; i < family.questions.length; i++) {
      const qa = familyAnswers[i]
      if (!qa) continue

      if (qa.answer === 'na') continue

      familyMax += 1

      if (qa.answer === 'yes') {
        familyScore += 1
      } else if (qa.answer === 'partial') {
        familyScore += 0.5
        gaps.push({
          familyKey: family.key,
          familyName: family.name,
          questionIndex: i,
          question: family.questions[i],
          answer: qa.answer,
          notes: qa.notes,
        })
      } else if (qa.answer === 'no') {
        gaps.push({
          familyKey: family.key,
          familyName: family.name,
          questionIndex: i,
          question: family.questions[i],
          answer: qa.answer,
          notes: qa.notes,
        })
      }
    }

    totalScore += familyScore
    maxScore += familyMax

    familyScores.push({
      key: family.key,
      name: family.name,
      score: familyScore,
      maxScore: familyMax,
      percentage: familyMax > 0 ? Math.round((familyScore / familyMax) * 100) : 0,
    })
  }

  return {
    totalScore: Math.round(totalScore * 10) / 10,
    maxScore,
    percentage: maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0,
    familyScores,
    gaps,
  }
}
