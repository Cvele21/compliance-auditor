import { Suspense } from 'react'
import Link from 'next/link'
import { getDocuments } from '@/lib/dal'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  Upload, 
  Loader2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight
} from 'lucide-react'
import { DocumentStatus } from '@/types'

function LoadingState() {
  return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  )
}

function StatusBadge({ status }: { status: DocumentStatus }) {
  const config: Record<DocumentStatus, { label: string; className: string; icon: typeof Clock }> = {
    pending: { 
      label: 'Pending', 
      className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      icon: Clock
    },
    processing: { 
      label: 'Processing', 
      className: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: Loader2
    },
    analyzed: { 
      label: 'Analyzed', 
      className: 'bg-green-100 text-green-800 border-green-200',
      icon: CheckCircle2
    },
    failed: { 
      label: 'Failed', 
      className: 'bg-red-100 text-red-800 border-red-200',
      icon: AlertTriangle
    },
  }

  const { label, className, icon: Icon } = config[status]

  return (
    <Badge variant="outline" className={className}>
      <Icon className={`h-3 w-3 mr-1 ${status === 'processing' ? 'animate-spin' : ''}`} />
      {label}
    </Badge>
  )
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

async function DocumentsList() {
  const result = await getDocuments(1, 20)

  if (!result.success || !result.data || result.data.length === 0) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Documents Yet</h3>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            Upload your first document to start compliance analysis. 
            Supported formats: PDF, DOCX, TXT
          </p>
          <Button asChild className="bg-[#003087] hover:bg-[#003087]/90">
            <Link href="/upload">
              <Upload className="h-4 w-4 mr-2" />
              Upload Document
            </Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {result.data.map((doc) => (
        <Card key={doc.id} className="hover:border-[#003087]/50 transition-colors">
          <CardContent className="py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="h-10 w-10 rounded-lg bg-[#003087]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="h-5 w-5 text-[#003087]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium truncate">{doc.file_name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{formatFileSize(doc.file_size)}</span>
                    <span>•</span>
                    <span>{new Date(doc.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge status={doc.status} />
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/documents/${doc.id}`}>
                    View
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {result.pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <p className="text-sm text-muted-foreground">
            Page {result.pagination.page} of {result.pagination.totalPages}
          </p>
        </div>
      )}
    </div>
  )
}

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#003087]">Documents</h1>
          <p className="text-muted-foreground">
            Manage and analyze your compliance documents
          </p>
        </div>
        <Button asChild className="bg-[#003087] hover:bg-[#003087]/90">
          <Link href="/upload">
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Link>
        </Button>
      </div>

      {/* Documents List */}
      <Suspense fallback={<LoadingState />}>
        <DocumentsList />
      </Suspense>
    </div>
  )
}
