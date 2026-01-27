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
 * @see /lib/security/taint.ts for sensitive data protection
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

// Audit log operations (INSERT-ONLY for NIST 800-171 compliance)
export {
  logAuditEvent,
  logSystemAuditEvent,
  getAuditLogs,
  getRecentAuditActivity,
  getAuditStats,
  formatAuditAction
} from './audit'

// User operations
export {
  getCurrentUser,
  updateUserProfile,
  getUserById,
  hasRole,
  logUserLogin,
  logUserLogout
} from './users'
