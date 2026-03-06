export interface UserProfile {
  id: string
  user_id: string
  full_name: string
  company_name: string
  created_at: string
  updated_at: string
}

export interface Assessment {
  id: string
  user_id: string
  company_id: string
  status: 'draft' | 'completed'
  answers: Record<string, unknown>
  score: number
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface Document {
  id: string
  user_id: string
  type: 'SSP' | 'POAM'
  assessment_id: string
  generated_at: string
  download_count: number
  status: 'draft' | 'final'
}
