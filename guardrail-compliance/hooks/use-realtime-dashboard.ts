'use client'

/**
 * Real-time Dashboard Hook
 * 
 * Uses Supabase Realtime to subscribe to INSERT and UPDATE events
 * on the analyses, documents, and audit_logs tables.
 * 
 * Provides instant UI updates when:
 * - Document status changes (Pending → Processing → Completed)
 * - New analysis results are available
 * - New audit log entries are created
 */

import { useEffect, useState, useCallback, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { RealtimeChannel, RealtimePostgresChangesPayload } from '@supabase/supabase-js'

// ============================================================================
// Types
// ============================================================================

export interface RealtimeDocument {
  id: string
  file_name: string
  status: 'pending' | 'processing' | 'analyzed' | 'failed'
  updated_at: string
}

export interface RealtimeAnalysis {
  id: string
  document_id: string
  risk_level: string
  compliance_score: number
  created_at: string
}

export interface RealtimeAuditLog {
  id: string
  action: string
  resource_type: string
  resource_id: string | null
  details: Record<string, unknown>
  created_at: string
}

export interface DashboardUpdate {
  type: 'document' | 'analysis' | 'audit_log'
  event: 'INSERT' | 'UPDATE' | 'DELETE'
  data: RealtimeDocument | RealtimeAnalysis | RealtimeAuditLog
  timestamp: string
}

interface UseRealtimeDashboardOptions {
  onDocumentUpdate?: (doc: RealtimeDocument, event: 'INSERT' | 'UPDATE') => void
  onAnalysisComplete?: (analysis: RealtimeAnalysis) => void
  onAuditLogInsert?: (log: RealtimeAuditLog) => void
  onError?: (error: Error) => void
}

interface UseRealtimeDashboardReturn {
  isConnected: boolean
  lastUpdate: DashboardUpdate | null
  recentUpdates: DashboardUpdate[]
  documents: RealtimeDocument[]
  reconnect: () => void
}

// ============================================================================
// Hook Implementation
// ============================================================================

export function useRealtimeDashboard(
  options: UseRealtimeDashboardOptions = {}
): UseRealtimeDashboardReturn {
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<DashboardUpdate | null>(null)
  const [recentUpdates, setRecentUpdates] = useState<DashboardUpdate[]>([])
  const [documents, setDocuments] = useState<RealtimeDocument[]>([])
  
  const channelRef = useRef<RealtimeChannel | null>(null)
  const supabaseRef = useRef(createClient())

  const {
    onDocumentUpdate,
    onAnalysisComplete,
    onAuditLogInsert,
    onError
  } = options

  // Add update to recent updates list (keep last 20)
  const addUpdate = useCallback((update: DashboardUpdate) => {
    setLastUpdate(update)
    setRecentUpdates(prev => [update, ...prev].slice(0, 20))
  }, [])

  // Handle document changes
  const handleDocumentChange = useCallback((
    payload: RealtimePostgresChangesPayload<RealtimeDocument>
  ) => {
    const doc = payload.new as RealtimeDocument
    const eventType = payload.eventType as 'INSERT' | 'UPDATE'
    
    console.log(`[Realtime] Document ${eventType}:`, doc.id, doc.status)

    // Update documents list
    setDocuments(prev => {
      const index = prev.findIndex(d => d.id === doc.id)
      if (index >= 0) {
        const updated = [...prev]
        updated[index] = doc
        return updated
      }
      return [doc, ...prev]
    })

    // Create update record
    const update: DashboardUpdate = {
      type: 'document',
      event: eventType,
      data: doc,
      timestamp: new Date().toISOString()
    }
    addUpdate(update)

    // Call callback
    onDocumentUpdate?.(doc, eventType)
  }, [addUpdate, onDocumentUpdate])

  // Handle analysis changes
  const handleAnalysisChange = useCallback((
    payload: RealtimePostgresChangesPayload<RealtimeAnalysis>
  ) => {
    const analysis = payload.new as RealtimeAnalysis
    
    console.log(`[Realtime] Analysis INSERT:`, analysis.id, analysis.risk_level)

    const update: DashboardUpdate = {
      type: 'analysis',
      event: 'INSERT',
      data: analysis,
      timestamp: new Date().toISOString()
    }
    addUpdate(update)

    onAnalysisComplete?.(analysis)
  }, [addUpdate, onAnalysisComplete])

  // Handle audit log changes
  const handleAuditLogChange = useCallback((
    payload: RealtimePostgresChangesPayload<RealtimeAuditLog>
  ) => {
    const log = payload.new as RealtimeAuditLog
    
    console.log(`[Realtime] Audit Log INSERT:`, log.action)

    const update: DashboardUpdate = {
      type: 'audit_log',
      event: 'INSERT',
      data: log,
      timestamp: new Date().toISOString()
    }
    addUpdate(update)

    onAuditLogInsert?.(log)
  }, [addUpdate, onAuditLogInsert])

  // Setup realtime subscriptions
  const setupSubscriptions = useCallback(() => {
    const supabase = supabaseRef.current

    // Create a single channel for all subscriptions
    const channel = supabase
      .channel('dashboard-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'documents'
        },
        handleDocumentChange
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'analyses'
        },
        handleAnalysisChange
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'audit_logs'
        },
        handleAuditLogChange
      )
      .subscribe((status) => {
        console.log(`[Realtime] Subscription status: ${status}`)
        setIsConnected(status === 'SUBSCRIBED')
        
        if (status === 'CHANNEL_ERROR') {
          onError?.(new Error('Failed to connect to realtime channel'))
        }
      })

    channelRef.current = channel
    return channel
  }, [handleDocumentChange, handleAnalysisChange, handleAuditLogChange, onError])

  // Cleanup function
  const cleanup = useCallback(() => {
    if (channelRef.current) {
      console.log('[Realtime] Cleaning up subscription')
      supabaseRef.current.removeChannel(channelRef.current)
      channelRef.current = null
    }
  }, [])

  // Reconnect function
  const reconnect = useCallback(() => {
    cleanup()
    setupSubscriptions()
  }, [cleanup, setupSubscriptions])

  // Setup on mount, cleanup on unmount
  useEffect(() => {
    setupSubscriptions()
    return cleanup
  }, [setupSubscriptions, cleanup])

  return {
    isConnected,
    lastUpdate,
    recentUpdates,
    documents,
    reconnect
  }
}

// ============================================================================
// Specialized Hooks
// ============================================================================

/**
 * Hook for document status updates only
 */
export function useDocumentStatus(documentId: string) {
  const [status, setStatus] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    
    // Initial fetch
    const fetchStatus = async () => {
      const { data } = await supabase
        .from('documents')
        .select('status')
        .eq('id', documentId)
        .single()
      
      if (data) {
        setStatus(data.status)
      }
      setIsLoading(false)
    }

    fetchStatus()

    // Subscribe to changes
    const channel = supabase
      .channel(`document-${documentId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'documents',
          filter: `id=eq.${documentId}`
        },
        (payload) => {
          const doc = payload.new as { status: string }
          setStatus(doc.status)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [documentId])

  return { status, isLoading }
}

/**
 * Hook for real-time audit log feed
 */
export function useAuditLogFeed(limit: number = 10) {
  const [logs, setLogs] = useState<RealtimeAuditLog[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()

    // Initial fetch
    const fetchLogs = async () => {
      const { data } = await supabase
        .from('audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit)
      
      if (data) {
        setLogs(data as RealtimeAuditLog[])
      }
      setIsLoading(false)
    }

    fetchLogs()

    // Subscribe to new logs
    const channel = supabase
      .channel('audit-log-feed')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'audit_logs'
        },
        (payload) => {
          const newLog = payload.new as RealtimeAuditLog
          setLogs(prev => [newLog, ...prev].slice(0, limit))
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [limit])

  return { logs, isLoading }
}

/**
 * Hook for analysis completion notifications
 */
export function useAnalysisNotifications(
  onComplete?: (analysis: RealtimeAnalysis) => void
) {
  const [latestAnalysis, setLatestAnalysis] = useState<RealtimeAnalysis | null>(null)

  useEffect(() => {
    const supabase = createClient()

    const channel = supabase
      .channel('analysis-notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'analyses'
        },
        (payload) => {
          const analysis = payload.new as RealtimeAnalysis
          setLatestAnalysis(analysis)
          onComplete?.(analysis)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [onComplete])

  return { latestAnalysis }
}
