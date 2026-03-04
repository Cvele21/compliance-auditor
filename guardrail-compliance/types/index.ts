/**
 * Guardrail Compliance - Type Definitions
 * 
 * Central type definitions for the compliance platform.
 * Aligned with database schema and RLS policies.
 */

// ============================================================================
// Database Types
// ============================================================================

export interface User {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: 'user' | 'admin' | 'auditor'
  created_at: string
  updated_at: string
}

export interface Document {
  id: string
  user_id: string
  file_name: string
  file_type: string
  file_size: number
  storage_path: string
  status: DocumentStatus
  created_at: string
  updated_at: string
}

export type DocumentStatus = 
  | 'pending' 
  | 'processing' 
  | 'analyzed' 
  | 'failed'

export interface Analysis {
  id: string
  document_id: string
  user_id: string
  risk_level: RiskLevel
  compliance_score: number
  findings: Finding[]
  recommendations: string[]
  framework: ComplianceFramework
  analyzed_at: string
  created_at: string
}

export type RiskLevel = 
  | 'critical' 
  | 'high' 
  | 'medium' 
  | 'low' 
  | 'compliant'

export type ComplianceFramework = 
  | 'NIST_800_171' 
  | 'NIST_800_53' 
  | 'SOC2' 
  | 'HIPAA' 
  | 'PCI_DSS' 
  | 'GDPR'
  | 'FedRAMP'
  | 'CMMC'

export interface Finding {
  id: string
  title: string
  description: string
  severity: RiskLevel
  category: string
  control_id: string | null
  remediation: string
}

// ============================================================================
// Audit Log Types (NIST 800-171 Compliant - Immutable)
// ============================================================================

export interface AuditLog {
  id: string
  user_id: string
  action: AuditAction
  resource_type: ResourceType
  resource_id: string | null
  details: Record<string, unknown>
  ip_address: string | null
  user_agent: string | null
  created_at: string
}

export type AuditAction = 
  | 'LOGIN'
  | 'LOGOUT'
  | 'LOGIN_FAILED'
  | 'DOCUMENT_UPLOAD'
  | 'DOCUMENT_VIEW'
  | 'DOCUMENT_DELETE'
  | 'ANALYSIS_START'
  | 'ANALYSIS_COMPLETE'
  | 'ANALYSIS_FAILED'
  | 'SETTINGS_CHANGE'
  | 'EXPORT_DATA'
  | 'USER_CREATE'
  | 'USER_UPDATE'
  | 'PERMISSION_CHANGE'

export type ResourceType = 
  | 'document'
  | 'analysis'
  | 'user'
  | 'settings'
  | 'system'

// ============================================================================
// API Types
// ============================================================================

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// ============================================================================
// Dashboard Types
// ============================================================================

export interface ComplianceHealthMetrics {
  overallScore: number
  documentsAnalyzed: number
  criticalFindings: number
  highFindings: number
  mediumFindings: number
  lowFindings: number
  complianceRate: number
  lastScanDate: string | null
}

export interface DashboardStats {
  totalDocuments: number
  pendingAnalysis: number
  completedAnalysis: number
  failedAnalysis: number
  averageRiskScore: number
}

export interface RecentActivity {
  id: string
  action: AuditAction
  description: string
  timestamp: string
  user?: {
    id: string
    email: string
    full_name: string | null
  }
}

// ============================================================================
// Form Types
// ============================================================================

export interface LoginFormData {
  email: string
  password: string
}

export interface SignupFormData {
  email: string
  password: string
  confirmPassword: string
  fullName: string
}

export interface UploadFormData {
  file: File
  framework: ComplianceFramework
  notes?: string
}
