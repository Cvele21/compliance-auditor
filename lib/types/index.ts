export interface UserProfile {
  id: string
  user_id: string
  full_name: string
  company_name: string
  role?: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export interface Assessment {
  id: string
  user_id: string
  company_id?: string
  status: 'draft' | 'completed'
  answers: Record<string, string | { value: string; notes?: string }>
  score: number
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface Document {
  id: string
  user_id: string
  type: 'SSP' | 'POAM'
  assessment_id?: string
  generated_at: string
  download_count: number
  status: 'draft' | 'final'
}

export interface Subscription {
  user_id: string
  stripe_customer_id?: string
  stripe_subscription_id?: string
  plan: 'free' | 'starter' | 'growth' | 'agency'
  status: string
  current_period_end?: string
}
