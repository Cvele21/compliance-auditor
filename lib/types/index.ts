export interface UserProfile {
  id: string
  user_id: string
  full_name: string
  company_name: string
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export interface Assessment {
  id: string
  user_id: string
  company_id: string
  status: 'draft' | 'completed'
  answers: AssessmentAnswers
  score: number | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface AssessmentAnswers {
  [controlFamily: string]: {
    [questionIndex: number]: {
      answer: 'yes' | 'no' | 'partial' | 'na'
      notes: string
    }
  }
}

export interface ControlFamily {
  id: string
  name: string
  abbreviation: string
  controlCount: number
  questions: string[]
}

export interface GeneratedDocument {
  id: string
  user_id: string
  type: 'SSP' | 'POAM'
  assessment_id: string
  generated_at: string
  download_count: number
  status: 'draft' | 'final'
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id: string
  stripe_subscription_id: string
  plan: 'free' | 'starter' | 'growth' | 'agency'
  status: 'active' | 'canceled' | 'past_due' | 'trialing'
  current_period_end: string
}

export interface EmailLog {
  id: string
  user_id: string
  template: string
  sent_at: string
  status: 'sent' | 'failed'
}

export interface ScoreResult {
  total: number
  applicable: number
  passed: number
  partial: number
  failed: number
  percentage: number
  gaps: GapItem[]
}

export interface GapItem {
  controlId: string
  controlName: string
  family: string
  status: 'not_implemented' | 'partially_implemented'
  notes: string
}

export type PlanTier = 'free' | 'starter' | 'growth' | 'agency'

export interface PlanDetails {
  name: string
  price: number
  features: string[]
  limits: {
    assessments: number
    downloads: number
    clients: number
  }
}
