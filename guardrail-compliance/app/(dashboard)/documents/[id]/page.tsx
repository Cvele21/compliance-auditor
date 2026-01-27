import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getDocumentById, getAnalysisByDocumentId } from '@/lib/dal'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { RiskBadge } from '@/components/risk-badge'
import { AnalysisFailedCard } from '@/components/analysis-failed-card'
import { 
  FileText, 
  ArrowLeft, 
  Loader2,
  Calendar,
  HardDrive,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Clock
} from 'lucide-react'
import { Finding, RiskLevel } from '@/types'
import { ReanalyzeButton } from './reanalyze-button'
import { DeleteButton } from './delete-button'

interface DocumentPageProps {
  params: Promise<{ id: string }>
}

function LoadingState() {
  return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  )
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function FindingCard({ finding }: { finding: Finding }) {
  const severityColors: Record<RiskLevel, string> = {
    critical: 'border-l-[#C8102E]',
    high: 'border-l-orange-500',
    medium: 'border-l-yellow-500',
    low: 'border-l-blue-500',
    compliant: 'border-l-green-500'
  }

  return (
    <Card className={`border-l-4 ${severityColors[finding.severity]}`}>
      <CardContent className="pt-4">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h4 className="font-semibold">{finding.title}</h4>
          <RiskBadge level={finding.severity} size="sm" />
        </div>
        <p className="text-sm text-muted-foreground mb-3">{finding.description}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {finding.category && (
            <Badge variant="outline" className="text-xs">
              {finding.category}
            </Badge>
          )}
          {finding.control_id && (
            <Badge variant="outline" className="text-xs font-mono">
              {finding.control_id}
            </Badge>
          )}
        </div>
        <div className="bg-muted p-3 rounded-md">
          <p className="text-xs font-medium text-muted-foreground mb-1">Remediation</p>
          <p className="text-sm">{finding.remediation}</p>
        </div>
      </CardContent>
    </Card>
  )
}

async function DocumentDetail({ documentId }: { documentId: string }) {
  const docResult = await getDocumentById(documentId)
  
  if (!docResult.success || !docResult.data) {
    notFound()
  }

  const document = docResult.data
  const analysisResult = await getAnalysisByDocumentId(documentId)
  const analysis = analysisResult.success ? analysisResult.data : null

  return (
    <div className="space-y-6">
      {/* Document Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-lg bg-[#003087]/10 flex items-center justify-center flex-shrink-0">
                <FileText className="h-7 w-7 text-[#003087]" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-1">{document.file_name}</h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <HardDrive className="h-4 w-4" />
                    {formatFileSize(document.file_size)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(document.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {document.status === 'analyzed' && (
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Analyzed
                </Badge>
              )}
              {document.status === 'pending' && (
                <Badge className="bg-yellow-100 text-yellow-800">
                  <Clock className="h-3 w-3 mr-1" />
                  Pending
                </Badge>
              )}
              {document.status === 'processing' && (
                <Badge className="bg-blue-100 text-blue-800">
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  Processing
                </Badge>
              )}
              {document.status === 'failed' && (
                <Badge className="bg-red-100 text-red-800">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Failed
                </Badge>
              )}
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex items-center gap-2">
            <ReanalyzeButton documentId={documentId} />
            <DeleteButton documentId={documentId} fileName={document.file_name} />
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysis ? (
        <>
          {/* Compliance Score Card */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-l-4 border-l-[#003087]">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-[#003087] mb-2">
                  {analysis.compliance_score}/100
                </div>
                <Progress value={analysis.compliance_score} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Risk Level</CardTitle>
              </CardHeader>
              <CardContent>
                <RiskBadge level={analysis.risk_level as RiskLevel} size="lg" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Framework</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="outline" className="text-sm">
                  <Shield className="h-3 w-3 mr-1" />
                  {analysis.framework.replace(/_/g, ' ')}
                </Badge>
                <p className="text-xs text-muted-foreground mt-2">
                  Analyzed {new Date(analysis.analyzed_at).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Findings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                Findings ({(analysis.findings as Finding[])?.length || 0})
              </CardTitle>
              <CardDescription>
                Compliance gaps and security issues identified
              </CardDescription>
            </CardHeader>
            <CardContent>
              {(analysis.findings as Finding[])?.length > 0 ? (
                <div className="space-y-4">
                  {(analysis.findings as Finding[]).map((finding, index) => (
                    <FindingCard key={finding.id || index} finding={finding} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-green-500" />
                  <p>No compliance issues found!</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recommendations */}
          {analysis.recommendations && analysis.recommendations.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
                <CardDescription>
                  High-level guidance for improving compliance posture
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#003087] mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{rec}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            {document.status === 'pending' && (
              <>
                <Clock className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
                <h3 className="text-lg font-semibold mb-2">Awaiting Analysis</h3>
                <p className="text-muted-foreground mb-4">
                  This document is queued for compliance analysis.
                </p>
                <ReanalyzeButton documentId={documentId} label="Start Analysis" />
              </>
            )}
            {document.status === 'processing' && (
              <>
                <Loader2 className="h-12 w-12 mx-auto mb-4 text-[#003087] animate-spin" />
                <h3 className="text-lg font-semibold mb-2">Analysis in Progress</h3>
                <p className="text-muted-foreground">
                  Please wait while we analyze your document...
                </p>
              </>
            )}
            {document.status === 'failed' && (
              <div className="text-left max-w-2xl mx-auto">
                <AnalysisFailedCard
                  documentId={documentId}
                  documentName={document.file_name}
                  errorMessage="There was an error analyzing this document. This may be due to an API issue or an unsupported file format."
                  framework="NIST_800_171"
                />
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default async function DocumentPage({ params }: DocumentPageProps) {
  const { id } = await params

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" asChild className="gap-2">
        <Link href="/documents">
          <ArrowLeft className="h-4 w-4" />
          Back to Documents
        </Link>
      </Button>

      <Suspense fallback={<LoadingState />}>
        <DocumentDetail documentId={id} />
      </Suspense>
    </div>
  )
}
