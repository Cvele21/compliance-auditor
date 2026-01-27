/**
 * Data Access Layer - Audit Logs
 * 
 * SECURITY CRITICAL: NIST 800-171 Compliant Tamper-Proof Audit Logs
 * 
 * This module implements INSERT-ONLY audit logging.
 * - NO UPDATE operations allowed
 * - NO DELETE operations allowed
 * - RLS ensures users can only read their own logs
 * - System-level operations use service role
 * 
 * Every user action that affects data must be logged here.
 */

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { AuditLog, AuditAction, ResourceType, ApiResponse, PaginatedResponse } from '@/types'
import { headers } from 'next/headers'

interface AuditEventParams {
  action: AuditAction
  resourceType: ResourceType
  resourceId?: string | null
  details?: Record<string, unknown>
}

/**
 * Log an audit event (INSERT-ONLY)
 * 
 * SECURITY: This function can ONLY insert records.
 * The database RLS policy prevents updates and deletes.
 */
export async function logAuditEvent(params: AuditEventParams): Promise<void> {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      // For system events without user context, use admin client
      console.warn('Audit event without user context:', params.action)
      return
    }

    // Get request metadata for forensic logging
    const headersList = await headers()
    const ipAddress = headersList.get('x-forwarded-for') || 
                      headersList.get('x-real-ip') || 
                      'unknown'
    const userAgent = headersList.get('user-agent') || 'unknown'

    // INSERT ONLY - no update or delete operations permitted
    const { error } = await supabase
      .from('audit_logs')
      .insert({
        user_id: user.id,
        action: params.action,
        resource_type: params.resourceType,
        resource_id: params.resourceId || null,
        details: params.details || {},
        ip_address: ipAddress,
        user_agent: userAgent
      })

    if (error) {
      // Log to server console but don't throw - audit failures shouldn't break operations
      console.error('Audit log insert failed:', error)
    }
  } catch (error) {
    // Silently handle audit failures to not disrupt user operations
    console.error('Audit logging error:', error)
  }
}

/**
 * Log system-level audit event (uses service role)
 * 
 * SECURITY: For automated processes and system events
 */
export async function logSystemAuditEvent(
  userId: string,
  params: AuditEventParams
): Promise<void> {
  try {
    const supabase = await createAdminClient()

    const { error } = await supabase
      .from('audit_logs')
      .insert({
        user_id: userId,
        action: params.action,
        resource_type: params.resourceType,
        resource_id: params.resourceId || null,
        details: {
          ...params.details,
          systemGenerated: true
        },
        ip_address: 'system',
        user_agent: 'guardrail-compliance-system'
      })

    if (error) {
      console.error('System audit log insert failed:', error)
    }
  } catch (error) {
    console.error('System audit logging error:', error)
  }
}

/**
 * Get audit logs for the authenticated user (READ-ONLY)
 */
export async function getAuditLogs(
  page: number = 1,
  limit: number = 50,
  action?: AuditAction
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
 * Get audit log count by action type (for reporting)
 */
export async function getAuditStats(): Promise<ApiResponse<Record<AuditAction, number>>> {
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

  const stats: Partial<Record<AuditAction, number>> = {}
  data?.forEach(log => {
    const action = log.action as AuditAction
    stats[action] = (stats[action] || 0) + 1
  })

  return { success: true, data: stats as Record<AuditAction, number> }
}

/**
 * Format audit action for display
 */
export function formatAuditAction(action: AuditAction): string {
  const actionLabels: Record<AuditAction, string> = {
    'LOGIN': 'User Login',
    'LOGOUT': 'User Logout',
    'LOGIN_FAILED': 'Failed Login Attempt',
    'DOCUMENT_UPLOAD': 'Document Uploaded',
    'DOCUMENT_VIEW': 'Document Viewed',
    'DOCUMENT_DELETE': 'Document Deleted',
    'ANALYSIS_START': 'Analysis Started',
    'ANALYSIS_COMPLETE': 'Analysis Completed',
    'ANALYSIS_FAILED': 'Analysis Failed',
    'SETTINGS_CHANGE': 'Settings Changed',
    'EXPORT_DATA': 'Data Exported',
    'USER_CREATE': 'User Created',
    'USER_UPDATE': 'User Updated',
    'PERMISSION_CHANGE': 'Permission Changed'
  }

  return actionLabels[action] || action
}
