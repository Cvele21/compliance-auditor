export type PlanKey = 'starter' | 'growth' | 'agency'
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing'
export type AssessmentStatus = 'draft' | 'completed'
export type DocumentType = 'SSP' | 'POAM'
export type UserRole = 'user' | 'admin'

export interface Profile {
  id: string
  user_id: string
  full_name?: string
  company_name?: string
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
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface GeneratedDocument {
  id: string
  user_id: string
  type: DocumentType
  assessment_id?: string
  generated_at: string
  download_count: number
  status: 'draft' | 'final'
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id?: string
  stripe_subscription_id?: string
  plan: PlanKey
  status: SubscriptionStatus
  current_period_end?: string
  created_at: string
  updated_at: string
}
