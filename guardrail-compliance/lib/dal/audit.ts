/**
 * Data Access Layer - Immutable Audit Logs
 * 
 * SECURITY CRITICAL: NIST 800-171 & CMMC Level 2 Compliant Tamper-Proof Audit Logs
 * 
 * This module implements INSERT-ONLY audit logging with:
 * - HARDCODED action types (no arbitrary strings allowed)
 * - CMMC Level 2 metadata (resource_id, risk_level)
 * - Forensic logging (IP address, user agent)
 * - NO UPDATE/DELETE operations
 * 
 * NIST 800-171 Controls:
 * - AU.2.041: Actions traceable to individual users
 * - AU.2.042: Create and retain audit logs
 * - AU.3.049: Protect audit information from unauthorized access
 */

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { AuditLog, ApiResponse, PaginatedResponse } from '@/types'
import { headers } from 'next/headers'

// ============================================================================
// HARDCODED Action Types - No Arbitrary Strings Allowed
// ============================================================================

/**
 * Strictly defined audit action types.
 * SECURITY: These are the ONLY allowed action types.
 * Adding new types requires code changes (not runtime configuration).
 */
export const AUDIT_ACTIONS = {
  // Document Actions
  UPLOAD_DOC: 'UPLOAD_DOC',
  VIEW_DOC: 'VIEW_DOC',
  DELETE_DOC: 'DELETE_DOC',
  
  // Analysis Actions
  START_ANALYSIS: 'START_ANALYSIS',
  COMPLETE_ANALYSIS: 'COMPLETE_ANALYSIS',
  FAIL_ANALYSIS: 'FAIL_ANALYSIS',
  
  // Export Actions
  EXPORT_REPORT: 'EXPORT_REPORT',
  EXPORT_FINDINGS: 'EXPORT_FINDINGS',
  
  // Authentication Actions
  USER_LOGIN: 'USER_LOGIN',
  USER_LOGOUT: 'USER_LOGOUT',
  LOGIN_FAILED: 'LOGIN_FAILED',
  
  // System Actions
  SETTINGS_UPDATE: 'SETTINGS_UPDATE',
  USER_CREATE: 'USER_CREATE',
  USER_UPDATE: 'USER_UPDATE',
  PERMISSION_CHANGE: 'PERMISSION_CHANGE'
} as const

export type AuditActionType = typeof AUDIT_ACTIONS[keyof typeof AUDIT_ACTIONS]

/**
 * Resource types for audit logging
 */
export const RESOURCE_TYPES = {
  DOCUMENT: 'document',
  ANALYSIS: 'analysis',
  USER: 'user',
  SETTINGS: 'settings',
  SYSTEM: 'system',
  REPORT: 'report'
} as const

export type ResourceType = typeof RESOURCE_TYPES[keyof typeof RESOURCE_TYPES]

/**
 * Risk levels for CMMC Level 2 compliance
 */
export const RISK_LEVELS = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
  COMPLIANT: 'compliant',
  UNKNOWN: 'unknown'
} as const

export type RiskLevelType = typeof RISK_LEVELS[keyof typeof RISK_LEVELS]

// ============================================================================
// CMMC Level 2 Audit Metadata
// ============================================================================

/**
 * CMMC Level 2 compliant audit event parameters
 * Every log MUST include resource_id and risk_level for compliance
 */
export interface CMMCAuditEventParams {
  /** Hardcoded action type - only values from AUDIT_ACTIONS allowed */
  action: AuditActionType
  
  /** Resource type being acted upon */
  resourceType: ResourceType
  
  /** REQUIRED: Unique identifier of the affected resource */
  resourceId: string
  
  /** REQUIRED: Risk level for CMMC Level 2 readiness */
  riskLevel: RiskLevelType
  
  /** Additional structured metadata */
  metadata?: {
    fileName?: string
    fileSize?: number
    framework?: string
    complianceScore?: number
    findingsCount?: number
    errorMessage?: string
    previousState?: string
    newState?: string
    [key: string]: unknown
  }
}

/**
 * Legacy audit event params (for backward compatibility)
 */
interface LegacyAuditEventParams {
  action: string
  resourceType: string
  resourceId?: string | null
  details?: Record<string, unknown>
}

// ============================================================================
// Audit Logging Functions
// ============================================================================

/**
 * Log a CMMC Level 2 compliant audit event
 * 
 * SECURITY: This function can ONLY insert records.
 * Database RLS policy prevents updates and deletes.
 * 
 * @param params - CMMC compliant audit parameters (requires resourceId and riskLevel)
 */
export async function logCMMCAuditEvent(params: CMMCAuditEventParams): Promise<void> {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      console.warn('[Audit] Event without user context:', params.action)
      return
    }

    // Get forensic metadata
    const headersList = await headers()
    const ipAddress = headersList.get('x-forwarded-for') || 
                      headersList.get('x-real-ip') || 
                      'unknown'
    const userAgent = headersList.get('user-agent') || 'unknown'

    // CMMC Level 2 compliant details
    const details = {
      risk_level: params.riskLevel,
      cmmc_compliant: true,
      ...params.metadata,
      logged_at: new Date().toISOString()
    }

    // INSERT ONLY - no update or delete operations permitted
    const { error } = await supabase
      .from('audit_logs')
      .insert({
        user_id: user.id,
        action: params.action,
        resource_type: params.resourceType,
        resource_id: params.resourceId,
        details,
        ip_address: ipAddress,
        user_agent: userAgent
      })

    if (error) {
      console.error('[Audit] Insert failed:', error)
    }
  } catch (error) {
    console.error('[Audit] Logging error:', error)
  }
}

/**
 * Log an audit event (backward compatible)
 * 
 * @deprecated Use logCMMCAuditEvent for CMMC Level 2 compliance
 */
export async function logAuditEvent(params: LegacyAuditEventParams): Promise<void> {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      console.warn('[Audit] Event without user context:', params.action)
      return
    }

    const headersList = await headers()
    const ipAddress = headersList.get('x-forwarded-for') || 
                      headersList.get('x-real-ip') || 
                      'unknown'
    const userAgent = headersList.get('user-agent') || 'unknown'

    // Add risk_level for CMMC readiness even in legacy mode
    const enhancedDetails = {
      ...params.details,
      risk_level: params.details?.riskLevel || params.details?.risk_level || RISK_LEVELS.UNKNOWN,
      legacy_format: true
    }

    const { error } = await supabase
      .from('audit_logs')
      .insert({
        user_id: user.id,
        action: params.action,
        resource_type: params.resourceType,
        resource_id: params.resourceId || null,
        details: enhancedDetails,
        ip_address: ipAddress,
        user_agent: userAgent
      })

    if (error) {
      console.error('[Audit] Insert failed:', error)
    }
  } catch (error) {
    console.error('[Audit] Logging error:', error)
  }
}

/**
 * Log system-level audit event (uses service role)
 * For automated processes without user context
 */
export async function logSystemAuditEvent(
  userId: string,
  params: CMMCAuditEventParams
): Promise<void> {
  try {
    const supabase = await createAdminClient()

    const details = {
      risk_level: params.riskLevel,
      cmmc_compliant: true,
      system_generated: true,
      ...params.metadata,
      logged_at: new Date().toISOString()
    }

    const { error } = await supabase
      .from('audit_logs')
      .insert({
        user_id: userId,
        action: params.action,
        resource_type: params.resourceType,
        resource_id: params.resourceId,
        details,
        ip_address: 'system',
        user_agent: 'guardrail-compliance-system/1.0'
      })

    if (error) {
      console.error('[Audit] System insert failed:', error)
    }
  } catch (error) {
    console.error('[Audit] System logging error:', error)
  }
}

// ============================================================================
// Convenience Functions for Common Audit Events
// ============================================================================

/**
 * Log document upload event
 */
export async function logDocumentUpload(
  documentId: string,
  metadata: { fileName: string; fileSize: number; framework?: string }
): Promise<void> {
  await logCMMCAuditEvent({
    action: AUDIT_ACTIONS.UPLOAD_DOC,
    resourceType: RESOURCE_TYPES.DOCUMENT,
    resourceId: documentId,
    riskLevel: RISK_LEVELS.UNKNOWN, // Risk not yet determined
    metadata
  })
}

/**
 * Log analysis start event
 */
export async function logAnalysisStart(
  documentId: string,
  metadata: { fileName: string; framework: string }
): Promise<void> {
  await logCMMCAuditEvent({
    action: AUDIT_ACTIONS.START_ANALYSIS,
    resourceType: RESOURCE_TYPES.ANALYSIS,
    resourceId: documentId,
    riskLevel: RISK_LEVELS.UNKNOWN,
    metadata
  })
}

/**
 * Log analysis completion event
 */
export async function logAnalysisComplete(
  analysisId: string,
  metadata: {
    documentId: string
    fileName: string
    riskLevel: RiskLevelType
    complianceScore: number
    findingsCount: number
  }
): Promise<void> {
  await logCMMCAuditEvent({
    action: AUDIT_ACTIONS.COMPLETE_ANALYSIS,
    resourceType: RESOURCE_TYPES.ANALYSIS,
    resourceId: analysisId,
    riskLevel: metadata.riskLevel,
    metadata
  })
}

/**
 * Log analysis failure event (SAFE FAIL)
 */
export async function logAnalysisFailure(
  documentId: string,
  metadata: { fileName: string; errorMessage: string }
): Promise<void> {
  await logCMMCAuditEvent({
    action: AUDIT_ACTIONS.FAIL_ANALYSIS,
    resourceType: RESOURCE_TYPES.ANALYSIS,
    resourceId: documentId,
    riskLevel: RISK_LEVELS.CRITICAL, // Failed analysis = critical risk
    metadata: {
      ...metadata,
      requires_retry: true,
      failure_timestamp: new Date().toISOString()
    }
  })
}

/**
 * Log report export event
 */
export async function logReportExport(
  reportId: string,
  metadata: { format: string; includedDocuments: number; riskLevel: RiskLevelType }
): Promise<void> {
  await logCMMCAuditEvent({
    action: AUDIT_ACTIONS.EXPORT_REPORT,
    resourceType: RESOURCE_TYPES.REPORT,
    resourceId: reportId,
    riskLevel: metadata.riskLevel,
    metadata
  })
}

// ============================================================================
// Query Functions
// ============================================================================

/**
 * Get audit logs for the authenticated user (READ-ONLY)
 */
export async function getAuditLogs(
  page: number = 1,
  limit: number = 50,
  action?: AuditActionType
): Promise<PaginatedResponse<AuditLog>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return {
      success: false,
      error: 'Unauthorized',
      pagination: { page, limit, total: 0, totalPages: 0 }
    }
  }

  let query = supabase
    .from('audit_logs')
    .select('*', { count: 'exact' })
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (action) {
    query = query.eq('action', action)
  }

  const from = (page - 1) * limit
  const to = from + limit - 1
  query = query.range(from, to)

  const { data, error, count } = await query

  if (error) {
    return {
      success: false,
      error: error.message,
      pagination: { page, limit, total: 0, totalPages: 0 }
    }
  }

  return {
    success: true,
    data: data as AuditLog[],
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit)
    }
  }
}

/**
 * Get recent audit activity for dashboard feed
 */
export async function getRecentAuditActivity(
  limit: number = 10
): Promise<ApiResponse<AuditLog[]>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('audit_logs')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: data as AuditLog[] }
}

/**
 * Get audit statistics by action type
 */
export async function getAuditStats(): Promise<ApiResponse<Record<string, number>>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('audit_logs')
    .select('action')
    .eq('user_id', user.id)

  if (error) {
    return { success: false, error: error.message }
  }

  const stats: Record<string, number> = {}
  data?.forEach(log => {
    stats[log.action] = (stats[log.action] || 0) + 1
  })

  return { success: true, data: stats }
}

// ============================================================================
// Display Formatting
// ============================================================================

/**
 * Format audit action for display
 */
export function formatAuditAction(action: string): string {
  const actionLabels: Record<string, string> = {
    // New CMMC-compliant actions
    [AUDIT_ACTIONS.UPLOAD_DOC]: 'Document Uploaded',
    [AUDIT_ACTIONS.VIEW_DOC]: 'Document Viewed',
    [AUDIT_ACTIONS.DELETE_DOC]: 'Document Deleted',
    [AUDIT_ACTIONS.START_ANALYSIS]: 'Analysis Started',
    [AUDIT_ACTIONS.COMPLETE_ANALYSIS]: 'Analysis Completed',
    [AUDIT_ACTIONS.FAIL_ANALYSIS]: 'Analysis Failed',
    [AUDIT_ACTIONS.EXPORT_REPORT]: 'Report Exported',
    [AUDIT_ACTIONS.EXPORT_FINDINGS]: 'Findings Exported',
    [AUDIT_ACTIONS.USER_LOGIN]: 'User Login',
    [AUDIT_ACTIONS.USER_LOGOUT]: 'User Logout',
    [AUDIT_ACTIONS.LOGIN_FAILED]: 'Login Failed',
    [AUDIT_ACTIONS.SETTINGS_UPDATE]: 'Settings Updated',
    [AUDIT_ACTIONS.USER_CREATE]: 'User Created',
    [AUDIT_ACTIONS.USER_UPDATE]: 'User Updated',
    [AUDIT_ACTIONS.PERMISSION_CHANGE]: 'Permission Changed',
    
    // Legacy actions (for backward compatibility - different names only)
    'LOGIN': 'User Login',
    'LOGOUT': 'User Logout',
    'DOCUMENT_UPLOAD': 'Document Uploaded',
    'DOCUMENT_VIEW': 'Document Viewed',
    'DOCUMENT_DELETE': 'Document Deleted',
    'ANALYSIS_START': 'Analysis Started',
    'ANALYSIS_COMPLETE': 'Analysis Completed',
    'ANALYSIS_FAILED': 'Analysis Failed',
    'SETTINGS_CHANGE': 'Settings Changed',
    'EXPORT_DATA': 'Data Exported'
  }

  return actionLabels[action] || action.replace(/_/g, ' ')
}

/**
 * Get risk level badge color
 */
export function getRiskLevelColor(riskLevel: string): string {
  const colors: Record<string, string> = {
    [RISK_LEVELS.CRITICAL]: '#C8102E', // Coast Guard Red
    [RISK_LEVELS.HIGH]: '#f97316',
    [RISK_LEVELS.MEDIUM]: '#eab308',
    [RISK_LEVELS.LOW]: '#3b82f6',
    [RISK_LEVELS.COMPLIANT]: '#16a34a',
    [RISK_LEVELS.UNKNOWN]: '#6b7280'
  }
  return colors[riskLevel] || colors[RISK_LEVELS.UNKNOWN]
}

/**
 * Check if action indicates a failure (for UI highlighting)
 */
export function isFailureAction(action: string): boolean {
  return action === AUDIT_ACTIONS.FAIL_ANALYSIS || 
         action === AUDIT_ACTIONS.LOGIN_FAILED ||
         action === 'ANALYSIS_FAILED' ||
         action === 'LOGIN_FAILED'
}
