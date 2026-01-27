/**
 * Data Access Layer (DAL) - Main Export
 * 
 * SECURITY ARCHITECTURE:
 * All database operations MUST go through this layer.
 * Direct Supabase calls from UI components are prohibited.
 * 
 * This ensures:
 * 1. Consistent security enforcement
 * 2. Automatic audit logging
 * 3. PII protection via React Taint API
 * 4. RLS policy compliance
 * 
 * @see /lib/dal/taint.ts for sensitive data protection
 */

// Document operations
export {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocumentStatus,
  deleteDocument,
  getDocumentStats
} from './documents'

// Analysis operations
export {
  getAnalysisByDocumentId,
  getAnalyses,
  createAnalysis,
  getComplianceHealthMetrics,
  getRecentAnalyses,
  getFindingsByCategory
} from './analyses'

// Audit log operations (INSERT-ONLY for NIST 800-171 & CMMC Level 2 compliance)
export {
  // Core logging functions
  logCMMCAuditEvent,
  logAuditEvent,
  logSystemAuditEvent,
  
  // Convenience functions
  logDocumentUpload,
  logAnalysisStart,
  logAnalysisComplete,
  logAnalysisFailure,
  logReportExport,
  
  // Query functions
  getAuditLogs,
  getRecentAuditActivity,
  getAuditStats,
  
  // Display helpers
  formatAuditAction,
  getRiskLevelColor,
  isFailureAction,
  
  // Constants
  AUDIT_ACTIONS,
  RESOURCE_TYPES,
  RISK_LEVELS
} from './audit'
export type { AuditActionType, RiskLevelType, CMMCAuditEventParams } from './audit'

// User operations
export {
  getCurrentUser,
  updateUserProfile,
  getUserById,
  hasRole,
  logUserLogin,
  logUserLogout
} from './users'

// Authentication operations
export {
  getSession,
  getAuthenticatedUser,
  requireAuth,
  getCurrentUserId,
  verifyRole,
  requireRole,
  signOut,
  refreshSession
} from './auth'

// AI Document Scanner
export {
  analyzeDocument,
  sanitizeForClient,
  extractTextFromFile,
  estimateAnalysisTime
} from './scanner'
export type { AnalysisRequest, AnalysisResponse, SafeAnalysisResult } from './scanner'

// React Taint API - Sensitive Data Protection
export {
  taintServerConfig,
  taintApiKey,
  taintUserPII,
  taintAIResponse,
  taintCredentials,
  sanitizeUserForClient,
  sanitizeAnalysisForClient,
  maskEmail,
  maskSensitiveValue,
  redactPII,
  initializeEnvironmentProtection
} from './taint'
