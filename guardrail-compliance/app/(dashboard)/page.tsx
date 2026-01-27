import { Suspense } from 'react'
import Link from 'next/link'
import { 
  getComplianceHealthMetrics, 
  getRecentAuditActivity, 
  getDocuments
} from '@/lib/dal'
import { formatAuditAction } from '@/lib/dal/audit'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { RiskBadge, getRiskLevelFromScore } from '@/components/risk-badge'
import { UploadDropzone } from '@/components/upload/dropzone'
import { cn } from '@/lib/utils'
import { 
  Shield, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Activity,
  Loader2,
  AlertOctagon,
  FileCheck,
  ArrowRight,
  RefreshCw,
  Sparkles
} from 'lucide-react'
import { DocumentStatus } from '@/types'

// Glassmorphism card styles
const glassCard = cn(
  'bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl',
  'border border-white/20 dark:border-slate-700/50',
  'shadow-xl shadow-black/5'
)

function LoadingCard() {
  return (
    <Card className={glassCard}>
      <CardContent className="flex items-center justify-center h-32">
        <Loader2 className="h-6 w-6 animate-spin text-[#003087]" />
      </CardContent>
    </Card>
  )
}

function StatusBadge({ status }: { status: DocumentStatus }) {
  const config: Record<DocumentStatus, { label: string; className: string; icon: typeof Clock }> = {
    pending: { 
      label: 'Pending', 
      className: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400',
      icon: Clock
    },
    processing: { 
      label: 'Analyzing', 
      className: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400',
      icon: RefreshCw
    },
    analyzed: { 
      label: 'Complete', 
      className: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400',
      icon: CheckCircle2
    },
    failed: { 
      label: 'Failed', 
      className: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400',
      icon: AlertTriangle
    },
  }

  const { label, className, icon: Icon } = config[status]

  return (
    <Badge variant="outline" className={cn('font-medium', className)}>
      <Icon className={cn('h-3 w-3 mr-1', status === 'processing' && 'animate-spin')} />
      {label}
    </Badge>
  )
}

// ============================================================================
// Active Scans Section
// ============================================================================

async function ActiveScansSection() {
  const result = await getDocuments(1, 5)
  
  if (!result.success || !result.data || result.data.length === 0) {
    return (
      <Card className={glassCard}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-[#003087]/10 flex items-center justify-center">
                <FileText className="h-4 w-4 text-[#003087]" />
              </div>
              <CardTitle className="text-lg">Active Scans</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No documents uploaded yet</p>
            <p className="text-sm">Upload a document to start scanning</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={glassCard}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[#003087]/10 flex items-center justify-center">
              <FileText className="h-4 w-4 text-[#003087]" />
            </div>
            <div>
              <CardTitle className="text-lg">Active Scans</CardTitle>
              <CardDescription>{result.data.length} documents</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/documents">
              View All
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {result.data.map((doc) => (
            <Link 
              key={doc.id} 
              href={`/documents/${doc.id}`}
              className="flex items-center gap-3 p-3 rounded-lg bg-white/50 dark:bg-slate-800/50 hover:bg-white/80 dark:hover:bg-slate-800/80 transition-colors"
            >
              <div className="h-10 w-10 rounded-lg bg-[#003087]/10 flex items-center justify-center flex-shrink-0">
                {doc.status === 'analyzed' ? (
                  <FileCheck className="h-5 w-5 text-green-600" />
                ) : doc.status === 'processing' ? (
                  <Sparkles className="h-5 w-5 text-[#003087] animate-pulse" />
                ) : (
                  <FileText className="h-5 w-5 text-[#003087]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{doc.file_name}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(doc.created_at).toLocaleString()}
                </p>
              </div>
              <StatusBadge status={doc.status} />
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Risk Summary Section
// ============================================================================

async function RiskSummarySection() {
  const metricsResult = await getComplianceHealthMetrics()
  
  if (!metricsResult.success || !metricsResult.data) {
    return (
      <Card className={glassCard}>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[#003087]/10 flex items-center justify-center">
              <Shield className="h-4 w-4 text-[#003087]" />
            </div>
            <CardTitle className="text-lg">Risk Summary</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No analysis data available</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const { 
    overallScore, 
    criticalFindings, 
    highFindings, 
    mediumFindings, 
    lowFindings,
    documentsAnalyzed,
    complianceRate 
  } = metricsResult.data

  const totalFindings = criticalFindings + highFindings + mediumFindings + lowFindings
  const riskLevel = getRiskLevelFromScore(overallScore)

  return (
    <Card className={glassCard}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[#003087]/10 flex items-center justify-center">
              <Shield className="h-4 w-4 text-[#003087]" />
            </div>
            <CardTitle className="text-lg">Risk Summary</CardTitle>
          </div>
          <RiskBadge level={riskLevel} size="sm" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Compliance Score */}
        <div className="text-center">
          <div className="inline-flex items-baseline gap-1">
            <span className="text-5xl font-bold text-[#003087]">{overallScore}</span>
            <span className="text-xl text-muted-foreground">/100</span>
          </div>
          <Progress value={overallScore} className="h-3 mt-3" />
          <p className="text-sm text-muted-foreground mt-2">
            Overall Compliance Score
          </p>
        </div>

        <Separator />

        {/* Critical vs Compliant */}
        <div className="grid grid-cols-2 gap-4">
          <div className={cn(
            'rounded-xl p-4 text-center',
            criticalFindings > 0 
              ? 'bg-[#C8102E]/10 border-2 border-[#C8102E]/30' 
              : 'bg-muted/50'
          )}>
            <AlertOctagon className={cn(
              'h-8 w-8 mx-auto mb-2',
              criticalFindings > 0 ? 'text-[#C8102E]' : 'text-muted-foreground'
            )} />
            <p className={cn(
              'text-3xl font-bold',
              criticalFindings > 0 ? 'text-[#C8102E]' : 'text-muted-foreground'
            )}>
              {criticalFindings}
            </p>
            <p className="text-xs text-muted-foreground font-medium">Critical</p>
          </div>
          
          <div className={cn(
            'rounded-xl p-4 text-center',
            complianceRate >= 80 
              ? 'bg-green-500/10 border-2 border-green-500/30' 
              : 'bg-muted/50'
          )}>
            <CheckCircle2 className={cn(
              'h-8 w-8 mx-auto mb-2',
              complianceRate >= 80 ? 'text-green-600' : 'text-muted-foreground'
            )} />
            <p className={cn(
              'text-3xl font-bold',
              complianceRate >= 80 ? 'text-green-600' : 'text-muted-foreground'
            )}>
              {complianceRate}%
            </p>
            <p className="text-xs text-muted-foreground font-medium">Compliant</p>
          </div>
        </div>

        {/* Findings Breakdown */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Findings Breakdown ({totalFindings} total)</p>
          <div className="grid grid-cols-4 gap-2">
            <div className="flex flex-col items-center p-2 rounded-lg bg-[#C8102E]/10">
              <span className="text-lg font-bold text-[#C8102E]">{criticalFindings}</span>
              <span className="text-xs text-muted-foreground">Critical</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-lg bg-orange-500/10">
              <span className="text-lg font-bold text-orange-500">{highFindings}</span>
              <span className="text-xs text-muted-foreground">High</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-lg bg-yellow-500/10">
              <span className="text-lg font-bold text-yellow-600">{mediumFindings}</span>
              <span className="text-xs text-muted-foreground">Medium</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-lg bg-blue-500/10">
              <span className="text-lg font-bold text-blue-500">{lowFindings}</span>
              <span className="text-xs text-muted-foreground">Low</span>
            </div>
          </div>
        </div>

        {/* Documents Analyzed */}
        <div className="flex items-center justify-between text-sm p-3 rounded-lg bg-muted/50">
          <span className="text-muted-foreground">Documents Analyzed</span>
          <span className="font-semibold">{documentsAnalyzed}</span>
        </div>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Real-time Audit Feed Section
// ============================================================================

async function AuditFeedSection() {
  const result = await getRecentAuditActivity(8)
  
  if (!result.success || !result.data || result.data.length === 0) {
    return (
      <Card className={cn(glassCard, 'col-span-full')}>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[#003087]/10 flex items-center justify-center">
              <Activity className="h-4 w-4 text-[#003087]" />
            </div>
            <div>
              <CardTitle className="text-lg">Real-time Audit Feed</CardTitle>
              <CardDescription>NIST 800-171 compliant activity log</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Activity className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No activity recorded yet</p>
            <p className="text-sm">Upload a document to start logging</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getActionColor = (action: string): string => {
    if (action.includes('FAILED') || action.includes('DELETE')) return 'text-[#C8102E]'
    if (action.includes('COMPLETE') || action.includes('LOGIN')) return 'text-green-600'
    if (action.includes('START') || action.includes('UPLOAD')) return 'text-[#003087]'
    return 'text-muted-foreground'
  }

  const getActionIcon = (action: string) => {
    if (action.includes('UPLOAD')) return <FileText className="h-4 w-4" />
    if (action.includes('ANALYSIS')) return <Sparkles className="h-4 w-4" />
    if (action.includes('LOGIN') || action.includes('LOGOUT')) return <Shield className="h-4 w-4" />
    if (action.includes('DELETE')) return <AlertTriangle className="h-4 w-4" />
    return <Activity className="h-4 w-4" />
  }

  return (
    <Card className={cn(glassCard, 'col-span-full')}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[#003087]/10 flex items-center justify-center">
              <Activity className="h-4 w-4 text-[#003087]" />
            </div>
            <div>
              <CardTitle className="text-lg">Real-time Audit Feed</CardTitle>
              <CardDescription>NIST 800-171 compliant • Tamper-proof logging</CardDescription>
            </div>
          </div>
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <div className="h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse" />
            Live
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm text-muted-foreground">
                <th className="text-left font-medium py-2 px-3">Action</th>
                <th className="text-left font-medium py-2 px-3">Resource</th>
                <th className="text-left font-medium py-2 px-3 hidden sm:table-cell">Details</th>
                <th className="text-right font-medium py-2 px-3">Time</th>
              </tr>
            </thead>
            <tbody>
              {result.data.map((log, index) => (
                <tr 
                  key={log.id} 
                  className={cn(
                    'text-sm hover:bg-white/50 dark:hover:bg-slate-800/50 transition-colors',
                    index !== result.data!.length - 1 && 'border-b border-muted/50'
                  )}
                >
                  <td className="py-3 px-3">
                    <div className={cn('flex items-center gap-2 font-medium', getActionColor(log.action))}>
                      {getActionIcon(log.action)}
                      <span className="hidden md:inline">{formatAuditAction(log.action)}</span>
                      <span className="md:hidden">{log.action.split('_').pop()}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <Badge variant="outline" className="font-normal">
                      {log.resource_type}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 hidden sm:table-cell">
                    <span className="text-muted-foreground text-xs truncate max-w-[200px] block">
                      {log.details && typeof log.details === 'object' && 'fileName' in log.details
                        ? (log.details as { fileName: string }).fileName
                        : log.resource_id?.slice(0, 8) + '...' || '-'
                      }
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(log.created_at).toLocaleTimeString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 pt-4 border-t flex items-center justify-between">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Shield className="h-3 w-3" />
            Insert-only protected • Cannot be modified or deleted
          </span>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/audit-log">
              View Full Log
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Quick Stats
// ============================================================================

async function QuickStats() {
  const [metricsResult, docsResult] = await Promise.all([
    getComplianceHealthMetrics(),
    getDocuments(1, 100)
  ])

  const metrics = metricsResult.data
  const docs = docsResult.data || []
  
  const pendingCount = docs.filter(d => d.status === 'pending' || d.status === 'processing').length
  const analyzedCount = docs.filter(d => d.status === 'analyzed').length

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className={glassCard}>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-[#003087]/10 flex items-center justify-center">
              <FileText className="h-5 w-5 text-[#003087]" />
            </div>
            <div>
              <p className="text-2xl font-bold">{docs.length}</p>
              <p className="text-xs text-muted-foreground">Total Documents</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className={glassCard}>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{pendingCount}</p>
              <p className="text-xs text-muted-foreground">Pending Scans</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className={glassCard}>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{analyzedCount}</p>
              <p className="text-xs text-muted-foreground">Analyzed</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className={glassCard}>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className={cn(
              'h-10 w-10 rounded-lg flex items-center justify-center',
              (metrics?.criticalFindings || 0) > 0 ? 'bg-[#C8102E]/10' : 'bg-muted'
            )}>
              <AlertOctagon className={cn(
                'h-5 w-5',
                (metrics?.criticalFindings || 0) > 0 ? 'text-[#C8102E]' : 'text-muted-foreground'
              )} />
            </div>
            <div>
              <p className={cn(
                'text-2xl font-bold',
                (metrics?.criticalFindings || 0) > 0 ? 'text-[#C8102E]' : ''
              )}>
                {metrics?.criticalFindings || 0}
              </p>
              <p className="text-xs text-muted-foreground">Critical Findings</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// ============================================================================
// Main Dashboard Page
// ============================================================================

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#003087]">Compliance Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor your organization&apos;s security posture in real-time
          </p>
        </div>
        <Badge variant="outline" className="w-fit bg-[#003087]/5 text-[#003087] border-[#003087]/20">
          <Shield className="h-3 w-3 mr-1" />
          NIST 800-171 Mode
        </Badge>
      </div>

      {/* Quick Stats */}
      <Suspense fallback={
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <LoadingCard key={i} />)}
        </div>
      }>
        <QuickStats />
      </Suspense>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Upload + Active Scans */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upload Dropzone */}
          <UploadDropzone />

          {/* Active Scans */}
          <Suspense fallback={<LoadingCard />}>
            <ActiveScansSection />
          </Suspense>
        </div>

        {/* Right Column - Risk Summary */}
        <div>
          <Suspense fallback={<LoadingCard />}>
            <RiskSummarySection />
          </Suspense>
        </div>
      </div>

      {/* Audit Feed - Full Width */}
      <Suspense fallback={<LoadingCard />}>
        <AuditFeedSection />
      </Suspense>
    </div>
  )
}
