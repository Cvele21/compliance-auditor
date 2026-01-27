import { Suspense } from 'react'
import { getComplianceHealthMetrics, getRecentAuditActivity, getDocumentStats } from '@/lib/dal'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { RiskBadge, getRiskLevelFromScore } from '@/components/risk-badge'
import { formatAuditAction } from '@/lib/dal/audit'
import { 
  Shield, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Activity,
  TrendingUp,
  Loader2
} from 'lucide-react'

function LoadingCard() {
  return (
    <Card>
      <CardContent className="flex items-center justify-center h-32">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </CardContent>
    </Card>
  )
}

async function ComplianceScoreCard() {
  const result = await getComplianceHealthMetrics()
  
  if (!result.success || !result.data) {
    return (
      <Card className="col-span-2 lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Compliance Score</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No data available</p>
        </CardContent>
      </Card>
    )
  }

  const { overallScore, documentsAnalyzed } = result.data
  const riskLevel = getRiskLevelFromScore(overallScore)

  return (
    <Card className="col-span-2 lg:col-span-1 border-l-4 border-l-[#003087]">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Compliance Score</CardTitle>
          <Shield className="h-5 w-5 text-[#003087]" />
        </div>
        <CardDescription>Overall compliance health</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-2 mb-4">
          <span className="text-4xl font-bold text-[#003087]">{overallScore}</span>
          <span className="text-muted-foreground mb-1">/100</span>
        </div>
        <Progress value={overallScore} className="h-2 mb-3" />
        <div className="flex items-center justify-between">
          <RiskBadge level={riskLevel} size="sm" />
          <span className="text-sm text-muted-foreground">
            {documentsAnalyzed} documents analyzed
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

async function FindingsSummaryCard() {
  const result = await getComplianceHealthMetrics()
  
  if (!result.success || !result.data) {
    return (
      <Card className="col-span-2 lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Findings Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No data available</p>
        </CardContent>
      </Card>
    )
  }

  const { criticalFindings, highFindings, mediumFindings, lowFindings } = result.data
  const totalFindings = criticalFindings + highFindings + mediumFindings + lowFindings

  return (
    <Card className="col-span-2 lg:col-span-1">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Findings Summary</CardTitle>
          <AlertTriangle className="h-5 w-5 text-yellow-500" />
        </div>
        <CardDescription>{totalFindings} total findings</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#C8102E]" />
            <span className="text-sm">Critical</span>
            <span className="ml-auto font-semibold">{criticalFindings}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-orange-500" />
            <span className="text-sm">High</span>
            <span className="ml-auto font-semibold">{highFindings}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="text-sm">Medium</span>
            <span className="ml-auto font-semibold">{mediumFindings}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-blue-500" />
            <span className="text-sm">Low</span>
            <span className="ml-auto font-semibold">{lowFindings}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

async function DocumentStatsCard() {
  const result = await getDocumentStats()
  
  if (!result.success || !result.data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No data available</p>
        </CardContent>
      </Card>
    )
  }

  const { total, pending, processing, analyzed, failed } = result.data

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Documents</CardTitle>
          <FileText className="h-5 w-5 text-[#003087]" />
        </div>
        <CardDescription>Document processing status</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-[#003087] mb-4">{total}</div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <span>Analyzed</span>
            </div>
            <span className="font-medium">{analyzed}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-yellow-500" />
              <span>Pending</span>
            </div>
            <span className="font-medium">{pending + processing}</span>
          </div>
          {failed > 0 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-[#C8102E]" />
                <span>Failed</span>
              </div>
              <span className="font-medium text-[#C8102E]">{failed}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

async function ComplianceRateCard() {
  const result = await getComplianceHealthMetrics()
  
  if (!result.success || !result.data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Compliance Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No data available</p>
        </CardContent>
      </Card>
    )
  }

  const { complianceRate, lastScanDate } = result.data

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Compliance Rate</CardTitle>
          <TrendingUp className="h-5 w-5 text-green-600" />
        </div>
        <CardDescription>Documents meeting threshold</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-green-600 mb-2">{complianceRate}%</div>
        <Progress value={complianceRate} className="h-2 mb-3" />
        {lastScanDate && (
          <p className="text-xs text-muted-foreground">
            Last scan: {new Date(lastScanDate).toLocaleDateString()}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

async function AuditLogFeed() {
  const result = await getRecentAuditActivity(10)
  
  if (!result.success || !result.data || result.data.length === 0) {
    return (
      <Card className="col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Audit Log</CardTitle>
              <CardDescription>Recent activity feed</CardDescription>
            </div>
            <Activity className="h-5 w-5 text-[#003087]" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            No activity recorded yet. Upload a document to get started.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">Audit Log</CardTitle>
            <CardDescription>Real-time activity feed (NIST 800-171 compliant)</CardDescription>
          </div>
          <Activity className="h-5 w-5 text-[#003087]" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {result.data.map((log, index) => (
            <div key={log.id}>
              <div className="flex items-start gap-4 py-3">
                <div className="h-2 w-2 rounded-full bg-[#003087] mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">
                      {formatAuditAction(log.action)}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {log.resource_type}
                    </Badge>
                  </div>
                  {log.details && Object.keys(log.details).length > 0 && (
                    <p className="text-xs text-muted-foreground truncate">
                      {JSON.stringify(log.details).slice(0, 100)}
                    </p>
                  )}
                </div>
                <time className="text-xs text-muted-foreground whitespace-nowrap">
                  {new Date(log.created_at).toLocaleTimeString()}
                </time>
              </div>
              {index < result.data!.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#003087]">Compliance Health Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your organization&apos;s compliance posture
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Suspense fallback={<LoadingCard />}>
          <ComplianceScoreCard />
        </Suspense>
        <Suspense fallback={<LoadingCard />}>
          <FindingsSummaryCard />
        </Suspense>
        <Suspense fallback={<LoadingCard />}>
          <DocumentStatsCard />
        </Suspense>
        <Suspense fallback={<LoadingCard />}>
          <ComplianceRateCard />
        </Suspense>
      </div>

      {/* Audit Log Feed */}
      <div className="grid grid-cols-2 gap-4">
        <Suspense fallback={<LoadingCard />}>
          <AuditLogFeed />
        </Suspense>
      </div>
    </div>
  )
}
