import { Suspense } from 'react'
import { getAuditLogs, formatAuditAction } from '@/lib/dal'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  ScrollText, 
  Shield, 
  Loader2,
  Calendar,
  Monitor,
  Globe
} from 'lucide-react'

function LoadingState() {
  return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  )
}

async function AuditLogTable() {
  const result = await getAuditLogs(1, 50)

  if (!result.success || !result.data || result.data.length === 0) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <ScrollText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Audit Logs Yet</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Your activity will be recorded here. All actions are logged for NIST 800-171 compliance.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Activity Log</CardTitle>
            <CardDescription>
              Showing {result.data.length} of {result.pagination.total} entries
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {result.data.map((log, index) => (
            <div key={log.id}>
              <div className="py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold">
                        {formatAuditAction(log.action)}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {log.resource_type}
                      </Badge>
                    </div>
                    
                    {/* Details */}
                    {log.details && Object.keys(log.details).length > 0 && (
                      <div className="text-sm text-muted-foreground mb-2">
                        <pre className="whitespace-pre-wrap font-mono text-xs bg-muted p-2 rounded">
                          {JSON.stringify(log.details, null, 2)}
                        </pre>
                      </div>
                    )}

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(log.created_at).toLocaleString()}
                      </div>
                      {log.ip_address && (
                        <div className="flex items-center gap-1">
                          <Globe className="h-3 w-3" />
                          {log.ip_address}
                        </div>
                      )}
                      {log.resource_id && (
                        <div className="flex items-center gap-1">
                          <Monitor className="h-3 w-3" />
                          {log.resource_id.slice(0, 8)}...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              {index < result.data!.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function AuditLogPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#003087]">Audit Log</h1>
          <p className="text-muted-foreground">
            Tamper-proof activity log (NIST 800-171 Compliant)
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm bg-green-50 text-green-700 px-3 py-1.5 rounded-full border border-green-200">
          <Shield className="h-4 w-4" />
          <span>Insert-Only Protected</span>
        </div>
      </div>

      {/* Security Notice */}
      <Card className="border-[#003087]/20 bg-[#003087]/5">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-[#003087] mt-0.5" />
            <div>
              <p className="font-medium text-[#003087]">Tamper-Proof Logging</p>
              <p className="text-sm text-muted-foreground">
                This audit log is append-only and cannot be modified or deleted. 
                All user activities are automatically recorded to meet NIST 800-171 
                and federal compliance requirements.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Log Table */}
      <Suspense fallback={<LoadingState />}>
        <AuditLogTable />
      </Suspense>
    </div>
  )
}
