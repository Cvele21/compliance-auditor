'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { RiskBadge } from '@/components/risk-badge'
import { formatDate, formatFileSize } from '@/lib/utils'
import { FileText, Clock, CheckCircle, Loader2, XCircle } from 'lucide-react'
import type { DocumentWithAnalysis } from '@/types'

interface DocumentCardProps {
  document: DocumentWithAnalysis
}

export function DocumentCard({ document }: DocumentCardProps) {
  const latestAnalysis = document.analyses?.[0]
  
  const getStatusIcon = () => {
    switch (document.status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-slate-400" />
      case 'analyzing':
        return <Loader2 className="h-4 w-4 text-primary animate-spin" />
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusText = () => {
    switch (document.status) {
      case 'pending':
        return 'Pending'
      case 'analyzing':
        return 'Analyzing...'
      case 'completed':
        return 'Completed'
      case 'failed':
        return 'Failed'
      default:
        return document.status
    }
  }

  const getFileTypeLabel = () => {
    switch (document.file_type) {
      case 'application/pdf':
        return 'PDF'
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        return 'DOCX'
      case 'text/plain':
        return 'TXT'
      default:
        return 'File'
    }
  }

  return (
    <Link href={`/documents/${document.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer border-slate-200 hover:border-primary/30">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 bg-primary/10 rounded-lg">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-900 truncate">
                  {document.filename}
                </h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Badge variant="outline" className="text-xs">
                    {getFileTypeLabel()}
                  </Badge>
                  <span>{formatFileSize(document.file_size)}</span>
                </div>
              </div>
            </div>
            {latestAnalysis && (
              <RiskBadge level={latestAnalysis.overall_risk_level} />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              {getStatusIcon()}
              <span>{getStatusText()}</span>
            </div>
            <span className="text-muted-foreground">
              {formatDate(document.created_at)}
            </span>
          </div>
          {latestAnalysis?.summary && (
            <p className="mt-3 text-sm text-slate-600 line-clamp-2">
              {latestAnalysis.summary}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
