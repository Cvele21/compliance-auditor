'use client'

/**
 * Analysis Failed Card Component
 * 
 * Displays a "Safe Fail" state when document analysis fails.
 * - Error is logged to audit_logs (NIST 800-171 compliant)
 * - Retry button in Coast Guard Red (#C8102E)
 * - Shows failure details for debugging
 */

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  AlertOctagon,
  RefreshCw,
  Loader2,
  FileWarning,
  Clock,
  Shield,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ComplianceFramework } from '@/types'
import { reanalyzeDocumentAction } from '@/app/actions/analyze-action'

interface AnalysisFailedCardProps {
  documentId: string
  documentName: string
  errorMessage?: string
  failedAt?: string
  framework?: ComplianceFramework
  onRetrySuccess?: () => void
  className?: string
}

export function AnalysisFailedCard({
  documentId,
  documentName,
  errorMessage = 'An unknown error occurred during analysis.',
  failedAt,
  framework = 'NIST_800_171',
  onRetrySuccess,
  className
}: AnalysisFailedCardProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [showDetails, setShowDetails] = useState(false)
  const [retryError, setRetryError] = useState<string | null>(null)

  const handleRetry = () => {
    setRetryError(null)
    
    startTransition(async () => {
      const result = await reanalyzeDocumentAction(documentId, framework)
      
      if (result.success) {
        onRetrySuccess?.()
        router.refresh()
      } else {
        setRetryError(result.error || 'Retry failed. Please try again.')
      }
    })
  }

  return (
    <Card className={cn(
      // Critical alert styling - Coast Guard Red accent
      'border-2 border-[#C8102E]/30 bg-[#C8102E]/5',
      'shadow-lg shadow-[#C8102E]/10',
      className
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          {/* Error Icon with pulse animation */}
          <div className="relative">
            <div className="h-12 w-12 rounded-xl bg-[#C8102E]/20 flex items-center justify-center">
              <AlertOctagon className="h-6 w-6 text-[#C8102E]" />
            </div>
            {/* Pulse ring */}
            <div className="absolute -inset-1 rounded-xl border-2 border-[#C8102E]/50 animate-ping opacity-30" />
          </div>
          
          <div className="flex-1">
            <CardTitle className="text-lg text-[#C8102E] flex items-center gap-2">
              <FileWarning className="h-5 w-5" />
              Analysis Failed
            </CardTitle>
            <CardDescription className="mt-1">
              {documentName}
            </CardDescription>
          </div>

          {/* Risk Badge */}
          <Badge className="bg-[#C8102E] text-white border-0">
            Critical
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Error Message */}
        <div className="rounded-lg bg-white/50 dark:bg-slate-800/50 p-4 border border-[#C8102E]/20">
          <p className="text-sm text-[#C8102E] font-medium mb-1">Error Details</p>
          <p className="text-sm text-muted-foreground">{errorMessage}</p>
          
          {failedAt && (
            <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              Failed at {new Date(failedAt).toLocaleString()}
            </div>
          )}
        </div>

        {/* Retry Error (if any) */}
        {retryError && (
          <div className="rounded-lg bg-[#C8102E]/10 p-3 border border-[#C8102E]/30">
            <p className="text-sm text-[#C8102E]">{retryError}</p>
          </div>
        )}

        {/* Technical Details (collapsible) */}
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {showDetails ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )}
          Technical Details
        </button>

        {showDetails && (
          <div className="rounded-lg bg-muted/50 p-3 font-mono text-xs space-y-1">
            <p><span className="text-muted-foreground">Document ID:</span> {documentId}</p>
            <p><span className="text-muted-foreground">Framework:</span> {framework}</p>
            <p><span className="text-muted-foreground">Status:</span> failed</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          {/* RETRY BUTTON - Coast Guard Red */}
          <Button
            onClick={handleRetry}
            disabled={isPending}
            className={cn(
              'bg-[#C8102E] hover:bg-[#C8102E]/90 text-white',
              'shadow-md shadow-[#C8102E]/20',
              'transition-all hover:shadow-lg hover:shadow-[#C8102E]/30'
            )}
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Retrying...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry Analysis
              </>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={() => router.push('/documents')}
            disabled={isPending}
          >
            Back to Documents
          </Button>
        </div>

        {/* Audit Notice */}
        <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground border-t">
          <Shield className="h-3 w-3" />
          <span>This failure has been logged to the audit trail (NIST 800-171 AU.2.042)</span>
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Compact version for dashboard lists
 */
export function AnalysisFailedBadge({
  onRetry,
  isRetrying = false
}: {
  onRetry?: () => void
  isRetrying?: boolean
}) {
  return (
    <div className="flex items-center gap-2">
      <Badge className="bg-[#C8102E]/10 text-[#C8102E] border-[#C8102E]/30">
        <AlertOctagon className="h-3 w-3 mr-1" />
        Failed
      </Badge>
      
      <Button
        size="sm"
        variant="ghost"
        onClick={onRetry}
        disabled={isRetrying}
        className="h-6 px-2 text-[#C8102E] hover:text-[#C8102E] hover:bg-[#C8102E]/10"
      >
        {isRetrying ? (
          <Loader2 className="h-3 w-3 animate-spin" />
        ) : (
          <>
            <RefreshCw className="h-3 w-3 mr-1" />
            Retry
          </>
        )}
      </Button>
    </div>
  )
}
