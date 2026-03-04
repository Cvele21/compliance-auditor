'use client'

/**
 * Real-time Dashboard Components
 * 
 * These components use Supabase Realtime to provide instant updates
 * when documents, analyses, or audit logs change.
 */

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  useRealtimeDashboard, 
  useAuditLogFeed,
  RealtimeDocument,
  RealtimeAnalysis
} from '@/hooks/use-realtime-dashboard'
import { formatAuditAction, isFailureAction } from '@/lib/dal/audit'
import { cn } from '@/lib/utils'
import {
  Activity,
  Wifi,
  WifiOff,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  FileText,
  Shield
} from 'lucide-react'

// ============================================================================
// Connection Status Indicator
// ============================================================================

export function RealtimeConnectionStatus() {
  const { isConnected, reconnect } = useRealtimeDashboard()

  return (
    <div className="flex items-center gap-2">
      {isConnected ? (
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          <div className="h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse" />
          <Wifi className="h-3 w-3 mr-1" />
          Live
        </Badge>
      ) : (
        <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
          <WifiOff className="h-3 w-3 mr-1" />
          Connecting...
          <Button
            variant="ghost"
            size="sm"
            onClick={reconnect}
            className="h-4 ml-2 px-1"
          >
            <RefreshCw className="h-3 w-3" />
          </Button>
        </Badge>
      )}
    </div>
  )
}

// ============================================================================
// Real-time Document Status Updates
// ============================================================================

interface RealtimeDocumentListProps {
  initialDocuments?: RealtimeDocument[]
  onDocumentClick?: (id: string) => void
}

export function RealtimeDocumentList({ 
  initialDocuments = [],
  onDocumentClick 
}: RealtimeDocumentListProps) {
  const router = useRouter()
  const [documents, setDocuments] = useState<RealtimeDocument[]>(initialDocuments)
  const [flashingId, setFlashingId] = useState<string | null>(null)

  const handleDocumentUpdate = useCallback((doc: RealtimeDocument) => {
    setDocuments(prev => {
      const index = prev.findIndex(d => d.id === doc.id)
      if (index >= 0) {
        const updated = [...prev]
        updated[index] = doc
        return updated
      }
      return [doc, ...prev]
    })

    // Flash animation for updates
    setFlashingId(doc.id)
    setTimeout(() => setFlashingId(null), 2000)

    // Refresh page data when document completes
    if (doc.status === 'analyzed' || doc.status === 'failed') {
      router.refresh()
    }
  }, [router])

  const handleAnalysisComplete = useCallback((analysis: RealtimeAnalysis) => {
    // Update document status when analysis completes
    setDocuments(prev => prev.map(doc => 
      doc.id === analysis.document_id 
        ? { ...doc, status: 'analyzed' as const }
        : doc
    ))
    router.refresh()
  }, [router])

  useRealtimeDashboard({
    onDocumentUpdate: handleDocumentUpdate,
    onAnalysisComplete: handleAnalysisComplete
  })

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'analyzed':
        return {
          icon: CheckCircle2,
          className: 'bg-green-100 text-green-800 border-green-200',
          label: 'Complete'
        }
      case 'processing':
        return {
          icon: Sparkles,
          className: 'bg-blue-100 text-blue-800 border-blue-200',
          label: 'Analyzing',
          animate: true
        }
      case 'failed':
        return {
          icon: AlertTriangle,
          className: 'bg-red-100 text-red-800 border-red-200',
          label: 'Failed'
        }
      default:
        return {
          icon: Clock,
          className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          label: 'Pending'
        }
    }
  }

  if (documents.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
        <p>No documents yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {documents.map(doc => {
        const config = getStatusConfig(doc.status)
        const StatusIcon = config.icon
        const isFlashing = flashingId === doc.id

        return (
          <div
            key={doc.id}
            onClick={() => onDocumentClick?.(doc.id)}
            className={cn(
              'flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all',
              'bg-white/50 dark:bg-slate-800/50',
              'hover:bg-white/80 dark:hover:bg-slate-800/80',
              isFlashing && 'ring-2 ring-[#003087] ring-offset-2 animate-pulse'
            )}
          >
            <div className={cn(
              'h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0',
              doc.status === 'failed' ? 'bg-[#C8102E]/10' : 'bg-[#003087]/10'
            )}>
              {doc.status === 'processing' ? (
                <Sparkles className="h-5 w-5 text-[#003087] animate-pulse" />
              ) : doc.status === 'failed' ? (
                <AlertTriangle className="h-5 w-5 text-[#C8102E]" />
              ) : (
                <FileText className="h-5 w-5 text-[#003087]" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{doc.file_name}</p>
              <p className="text-xs text-muted-foreground">
                Updated {new Date(doc.updated_at).toLocaleTimeString()}
              </p>
            </div>

            <Badge variant="outline" className={cn('font-medium', config.className)}>
              <StatusIcon className={cn(
                'h-3 w-3 mr-1',
                config.animate && 'animate-spin'
              )} />
              {config.label}
            </Badge>
          </div>
        )
      })}
    </div>
  )
}

// ============================================================================
// Real-time Audit Log Feed
// ============================================================================

interface RealtimeAuditFeedProps {
  limit?: number
  className?: string
}

export function RealtimeAuditFeed({ limit = 10, className }: RealtimeAuditFeedProps) {
  const { logs, isLoading } = useAuditLogFeed(limit)

  const getActionIcon = (action: string) => {
    if (action.includes('UPLOAD') || action.includes('DOC')) return <FileText className="h-4 w-4" />
    if (action.includes('ANALYSIS')) return <Sparkles className="h-4 w-4" />
    if (action.includes('LOGIN') || action.includes('LOGOUT')) return <Shield className="h-4 w-4" />
    if (action.includes('FAIL') || action.includes('DELETE')) return <AlertTriangle className="h-4 w-4" />
    return <Activity className="h-4 w-4" />
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <RefreshCw className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (logs.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Activity className="h-12 w-12 mx-auto mb-3 opacity-50" />
        <p>No activity recorded yet</p>
      </div>
    )
  }

  return (
    <div className={cn('space-y-1', className)}>
      {logs.map((log, index) => {
        const isFailed = isFailureAction(log.action)
        const isNewest = index === 0

        return (
          <div
            key={log.id}
            className={cn(
              'flex items-center gap-3 p-2 rounded-lg transition-all',
              isNewest && 'bg-[#003087]/10 ring-1 ring-[#003087] animate-pulse',
              isFailed && !isNewest && 'bg-[#C8102E]/5'
            )}
          >
            <div className={cn(
              'flex-shrink-0',
              isFailed ? 'text-[#C8102E]' : 'text-[#003087]'
            )}>
              {getActionIcon(log.action)}
            </div>

            <div className="flex-1 min-w-0">
              <p className={cn(
                'text-sm font-medium',
                isFailed && 'text-[#C8102E]'
              )}>
                {formatAuditAction(log.action)}
              </p>
              {log.details && typeof log.details === 'object' && 'fileName' in log.details && (
                <p className="text-xs text-muted-foreground truncate">
                  {(log.details as { fileName: string }).fileName}
                </p>
              )}
            </div>

            <div className="text-xs text-muted-foreground whitespace-nowrap">
              {new Date(log.created_at).toLocaleTimeString()}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ============================================================================
// Real-time Dashboard Wrapper
// ============================================================================

interface RealtimeDashboardWrapperProps {
  children: React.ReactNode
}

export function RealtimeDashboardWrapper({ children }: RealtimeDashboardWrapperProps) {
  const router = useRouter()
  const { lastUpdate } = useRealtimeDashboard({
    onAnalysisComplete: () => {
      // Refresh page when any analysis completes
      router.refresh()
    }
  })

  // Show toast/notification on updates
  useEffect(() => {
    if (lastUpdate?.type === 'analysis' && lastUpdate.event === 'INSERT') {
      // Could show a toast notification here
      console.log('[Dashboard] Analysis completed:', lastUpdate.data)
    }
  }, [lastUpdate])

  return (
    <div className="relative">
      {/* Connection indicator */}
      <div className="absolute top-0 right-0 z-10">
        <RealtimeConnectionStatus />
      </div>

      {/* Dashboard content */}
      {children}

      {/* Update indicator */}
      {lastUpdate && (
        <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-2">
          <Card className="bg-[#003087] text-white shadow-lg">
            <CardContent className="py-2 px-4 flex items-center gap-2">
              <Activity className="h-4 w-4" />
              <span className="text-sm">Dashboard updated</span>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
