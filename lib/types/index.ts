export type AnswerValue = 'yes' | 'no' | 'partial' | 'na'

export interface AssessmentAnswer {
  answer: AnswerValue
  notes?: string
}

export interface AssessmentAnswers {
  [questionId: string]: AssessmentAnswer
}

export interface Assessment {
  id: string
  user_id: string
  status: 'draft' | 'completed'
  answers: AssessmentAnswers
  score: number
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  user_id: string
  full_name: string
  company_name: string
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export interface Document {
  id: string
  user_id: string
  type: 'SSP' | 'POAM'
  assessment_id: string | null
  status: 'draft' | 'final'
  generated_at: string
  download_count: number
  created_at: string
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  plan: 'free' | 'starter' | 'growth' | 'agency'
  status: 'active' | 'canceled' | 'past_due' | 'trialing'
  current_period_end: string | null
  created_at: string
  updated_at: string
}

export interface ControlFamily {
  id: string
  name: string
  shortName: string
  controlCount: number
  description: string
  questions: Question[]
}

export interface Question {
  id: string
  text: string
  controlRef?: string
}

export type SubscriptionPlan = 'free' | 'starter' | 'growth' | 'agency'

export interface PlanFeatures {
  assessments: number | 'unlimited'
  downloads: number | 'unlimited'
  clients: number
  whiteLabel: boolean
  gapTracker: boolean
  prioritySupport: boolean
}
