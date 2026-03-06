export type AssessmentStatus = 'draft' | 'completed'
export type DocumentType = 'SSP' | 'POAM'
export type DocumentStatus = 'draft' | 'final'
export type SubscriptionPlan = 'free' | 'starter' | 'growth' | 'agency'
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing'
export type UserRole = 'user' | 'admin'
export type ControlAnswer = 'yes' | 'no' | 'partial' | 'na'

export interface Profile {
  id: string
  user_id: string
  full_name: string
  company_name: string
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Assessment {
  id: string
  user_id: string
  company_id: string
  status: AssessmentStatus
  answers: AssessmentAnswers
  score: number | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface AssessmentAnswers {
  [familyKey: string]: {
    [questionIndex: number]: {
      answer: ControlAnswer
      notes: string
    }
  }
}

export interface GeneratedDocument {
  id: string
  user_id: string
  type: DocumentType
  assessment_id: string
  generated_at: string
  download_count: number
  status: DocumentStatus
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id: string
  stripe_subscription_id: string
  plan: SubscriptionPlan
  status: SubscriptionStatus
  current_period_end: string
}

export interface EmailLog {
  id: string
  user_id: string
  template: string
  sent_at: string
  status: string
}

export interface ControlFamily {
  key: string
  name: string
  abbreviation: string
  controlCount: number
  questions: string[]
}

export interface DashboardStats {
  controlsCompleted: number
  totalControls: number
  documentsGenerated: number
  openGaps: number | null
  complianceScore: number | null
}
