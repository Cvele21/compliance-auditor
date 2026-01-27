export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'

export type DocumentStatus = 'pending' | 'analyzing' | 'completed' | 'failed'

export type AIProvider = 'openai' | 'anthropic'

export type AuditAction = 'upload' | 'analyze' | 'view' | 'delete' | 'download' | 'settings_change' | 'login' | 'logout'

export type AuditResourceType = 'document' | 'analysis' | 'settings' | 'auth'

export interface Document {
  id: string
  user_id: string
  filename: string
  file_type: string
  file_path: string
  file_size: number
  status: DocumentStatus
  created_at: string
  updated_at: string
}

export interface Analysis {
  id: string
  document_id: string
  ai_provider: AIProvider
  overall_risk_level: RiskLevel
  summary: string
  raw_response: Record<string, unknown>
  created_at: string
}

export interface RiskFlag {
  id: string
  analysis_id: string
  category: string
  severity: RiskLevel
  title: string
  description: string
  location: string
  recommendation: string
  created_at: string
}

export interface AuditLog {
  id: string
  user_id: string
  action: AuditAction
  resource_type: AuditResourceType
  resource_id: string | null
  resource_name: string | null
  ip_address: string | null
  user_agent: string | null
  metadata: Record<string, unknown>
  created_at: string
}

export interface DocumentWithAnalysis extends Document {
  analyses?: Analysis[]
}

export interface AnalysisWithFlags extends Analysis {
  risk_flags?: RiskFlag[]
}

export interface UploadResponse {
  success: boolean
  document?: Document
  error?: string
}

export interface AnalysisResponse {
  success: boolean
  analysis?: AnalysisWithFlags
  error?: string
}

export interface UserSettings {
  preferred_ai_provider: AIProvider
}

export interface AuditSummary {
  totalEvents: number
  eventsByAction: Record<string, number>
  eventsByResourceType: Record<string, number>
  recentActivity: AuditLog[]
}
