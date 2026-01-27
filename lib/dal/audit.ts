import 'server-only'
import { createClient } from '@/lib/supabase/server'
import { headers } from 'next/headers'

/**
 * Audit Log Data Access Layer
 * NIST 800-171 Family 3.3 - Audit and Accountability
 * 
 * These functions ensure all user actions are logged for compliance auditing.
 * Audit logs are IMMUTABLE - no update or delete operations are permitted.
 */

export interface AuditLogEntry {
  id: string
  user_id: string
  action: string
  resource_type: string
  resource_id: string | null
  resource_name: string | null
  ip_address: string | null
  user_agent: string | null
  metadata: Record<string, unknown>
  created_at: string
}

export interface LogAuditEventParams {
  action: 'upload' | 'analyze' | 'view' | 'delete' | 'download' | 'settings_change' | 'login' | 'logout'
  resourceType: 'document' | 'analysis' | 'settings' | 'auth'
  resourceId?: string
  resourceName?: string
  metadata?: Record<string, unknown>
}

/**
 * Log an audit event for compliance tracking
 * This function is designed to be fail-safe - it will not throw errors
 * to prevent disrupting the main application flow.
 */
export async function logAuditEvent(params: LogAuditEventParams): Promise<void> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      console.warn('[Audit] Cannot log event: User not authenticated')
      return
    }

    // Get request headers for IP and user agent
    const headersList = await headers()
    const forwardedFor = headersList.get('x-forwarded-for')
    const realIp = headersList.get('x-real-ip')
    const userAgent = headersList.get('user-agent')
    
    // Get IP address (prefer x-forwarded-for for proxied requests)
    const ipAddress = forwardedFor?.split(',')[0]?.trim() || realIp || null

    const { error } = await supabase
      .from('audit_logs')
      .insert({
        user_id: user.id,
        action: params.action,
        resource_type: params.resourceType,
        resource_id: params.resourceId || null,
        resource_name: params.resourceName || null,
        ip_address: ipAddress,
        user_agent: userAgent,
        metadata: params.metadata || {},
      })

    if (error) {
      // Log error but don't throw - audit logging should not break app
      console.error('[Audit] Failed to log event:', error)
    }
  } catch (error) {
    // Fail silently to not disrupt application flow
    console.error('[Audit] Error logging event:', error)
  }
}

/**
 * Get audit logs for the authenticated user
 * Users can only view their own audit logs (enforced by RLS)
 */
export async function getAuditLogs(params?: {
  limit?: number
  offset?: number
  action?: string
  resourceType?: string
  startDate?: Date
  endDate?: Date
}): Promise<{ logs: AuditLogEntry[]; total: number }> {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    throw new Error('Unauthorized: User not authenticated')
  }

  let query = supabase
    .from('audit_logs')
    .select('*', { count: 'exact' })
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (params?.action) {
    query = query.eq('action', params.action)
  }

  if (params?.resourceType) {
    query = query.eq('resource_type', params.resourceType)
  }

  if (params?.startDate) {
    query = query.gte('created_at', params.startDate.toISOString())
  }

  if (params?.endDate) {
    query = query.lte('created_at', params.endDate.toISOString())
  }

  if (params?.limit) {
    query = query.limit(params.limit)
  }

  if (params?.offset) {
    query = query.range(params.offset, params.offset + (params.limit || 50) - 1)
  }

  const { data, error, count } = await query

  if (error) {
    console.error('[DAL] getAuditLogs error:', error)
    throw new Error('Failed to fetch audit logs')
  }

  return {
    logs: data || [],
    total: count || 0,
  }
}

/**
 * Get recent audit activity for dashboard display
 */
export async function getRecentAuditActivity(limit: number = 10): Promise<AuditLogEntry[]> {
  const { logs } = await getAuditLogs({ limit })
  return logs
}

/**
 * Get audit summary statistics
 */
export async function getAuditSummary(): Promise<{
  totalEvents: number
  eventsByAction: Record<string, number>
  eventsByResourceType: Record<string, number>
  recentActivity: AuditLogEntry[]
}> {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    throw new Error('Unauthorized: User not authenticated')
  }

  // Get all logs for this user
  const { data: logs, error } = await supabase
    .from('audit_logs')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[DAL] getAuditSummary error:', error)
    throw new Error('Failed to fetch audit summary')
  }

  const eventsByAction: Record<string, number> = {}
  const eventsByResourceType: Record<string, number> = {}

  logs?.forEach(log => {
    eventsByAction[log.action] = (eventsByAction[log.action] || 0) + 1
    eventsByResourceType[log.resource_type] = (eventsByResourceType[log.resource_type] || 0) + 1
  })

  return {
    totalEvents: logs?.length || 0,
    eventsByAction,
    eventsByResourceType,
    recentActivity: logs?.slice(0, 10) || [],
  }
}
