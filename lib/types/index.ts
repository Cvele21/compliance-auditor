export type UserRole = 'user' | 'admin'

export type SubscriptionPlan = 'free' | 'starter' | 'growth' | 'agency'
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing'

export type AssessmentStatus = 'draft' | 'completed'

export type ControlAnswer = 'yes' | 'no' | 'partial' | 'na'

export type DocumentType = 'SSP' | 'POAM'
export type DocumentStatus = 'draft' | 'final'

export interface Profile {
  id: string
  user_id: string
  full_name: string
  company_name: string
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id: string
  stripe_subscription_id: string
  plan: SubscriptionPlan
  status: SubscriptionStatus
  current_period_end: string
  created_at: string
  updated_at: string
}

export interface QuestionAnswer {
  question_id: string
  control_family: string
  control_id: string
  answer: ControlAnswer
  notes: string
}

export interface Assessment {
  id: string
  user_id: string
  company_id: string
  status: AssessmentStatus
  answers: QuestionAnswer[]
  score: number | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface GeneratedDocument {
  id: string
  user_id: string
  type: DocumentType
  assessment_id: string
  generated_at: string
  download_count: number
  status: DocumentStatus
  created_at: string
  updated_at: string
}

export interface EmailLog {
  id: string
  user_id: string
  template: string
  sent_at: string
  status: 'sent' | 'failed'
}

export interface ControlFamily {
  id: string
  name: string
  abbreviation: string
  controlCount: number
  questions: Question[]
}

export interface Question {
  id: string
  controlId: string
  text: string
  controlFamily: string
}

export interface DashboardStats {
  controlsCompleted: number
  totalControls: number
  documentsGenerated: number
  openGaps: number | null
  daysUntilDeadline: number | null
}
