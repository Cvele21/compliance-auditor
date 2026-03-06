export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'
export type DocumentStatus = 'pending' | 'analyzing' | 'completed' | 'failed'
export type AIProvider = 'openai' | 'anthropic'
export type AssessmentStatus = 'draft' | 'completed'
export type DocumentType = 'SSP' | 'POAM'
export type SubscriptionPlan = 'free' | 'starter' | 'growth' | 'agency'
export type SubscriptionStatus = 'active' | 'inactive' | 'cancelled' | 'past_due'
export type UserRole = 'user' | 'admin'

export interface Profile {
  id: string
  user_id: string
  full_name: string | null
  company_name: string | null
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Assessment {
  id: string
  user_id: string
  status: AssessmentStatus
  answers: Record<string, { value: string | null; notes: string }>
  score: number | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface VeridatDocument {
  id: string
  user_id: string
  type: DocumentType
  assessment_id: string | null
  status: 'draft' | 'final'
  generated_at: string
  download_count: number
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  plan: SubscriptionPlan
  status: SubscriptionStatus
  current_period_end: string | null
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
