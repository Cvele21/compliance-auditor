import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { AnalysisPanel } from '@/components/analysis-panel'
import { formatDate, formatFileSize } from '@/lib/utils'
import { 
  ArrowLeft, 
  FileText, 
  Calendar, 
  HardDrive,
  Download,
  Trash2,
  RefreshCw
} from 'lucide-react'
import { DeleteDocumentButton } from './delete-button'
import { ReanalyzeButton } from './reanalyze-button'

interface DocumentDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function DocumentDetailPage({ params }: DocumentDetailPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch document with analysis and risk flags
  const { data: document, error } = await supabase
    .from('documents')
    .select(`
      *,
      analyses (
        *,
        risk_flags (*)
      )
    `)
    .eq('id', id)
    .eq('user_id', user?.id)
    .single()

  if (error || !document) {
    notFound()
  }

  const latestAnalysis = document.analyses?.[0]

  const getFileTypeLabel = () => {
    switch (document.file_type) {
      case 'application/pdf':
        return 'PDF Document'
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        return 'Word Document'
      case 'text/plain':
        return 'Text File'
      default:
        return 'Document'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/documents">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-slate-900 truncate">
            {document.filename}
          </h1>
          <p className="text-muted-foreground">
            Document analysis and compliance report
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ReanalyzeButton documentId={document.id} />
          <DeleteDocumentButton documentId={document.id} />
        </div>
      </div>

      {/* Document Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Document Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">File Type</p>
                <p className="font-medium">{getFileTypeLabel()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <HardDrive className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">File Size</p>
                <p className="font-medium">{formatFileSize(document.file_size)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Uploaded</p>
                <p className="font-medium">{formatDate(document.created_at)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <RefreshCw className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge 
                  variant={document.status === 'completed' ? 'default' : 'secondary'}
                  className="mt-1"
                >
                  {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {latestAnalysis ? (
        <AnalysisPanel analysis={latestAnalysis} />
      ) : document.status === 'analyzing' ? (
        <Card>
          <CardContent className="text-center py-12">
            <RefreshCw className="h-12 w-12 text-primary mx-auto mb-4 animate-spin" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Analysis in Progress
            </h3>
            <p className="text-muted-foreground">
              Your document is being analyzed. This usually takes a few moments.
            </p>
          </CardContent>
        </Card>
      ) : document.status === 'failed' ? (
        <Card>
          <CardContent className="text-center py-12">
            <div className="p-3 bg-red-100 rounded-full w-fit mx-auto mb-4">
              <FileText className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Analysis Failed
            </h3>
            <p className="text-muted-foreground mb-4">
              We encountered an error while analyzing this document.
            </p>
            <ReanalyzeButton documentId={document.id} />
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              No Analysis Available
            </h3>
            <p className="text-muted-foreground">
              This document has not been analyzed yet.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
