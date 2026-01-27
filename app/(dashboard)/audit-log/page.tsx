import { getAuditLogs, getAuditSummary, type AuditLogEntry } from '@/lib/dal/audit'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import { 
  Shield, 
  FileText, 
  Eye, 
  Trash2, 
  Download, 
  Settings, 
  Upload,
  Activity,
  Clock,
  User,
  Globe
} from 'lucide-react'

export const dynamic = 'force-dynamic'

const actionIcons: Record<string, React.ReactNode> = {
  upload: <Upload className="h-4 w-4" />,
  analyze: <Activity className="h-4 w-4" />,
  view: <Eye className="h-4 w-4" />,
  delete: <Trash2 className="h-4 w-4" />,
  download: <Download className="h-4 w-4" />,
  settings_change: <Settings className="h-4 w-4" />,
  login: <User className="h-4 w-4" />,
  logout: <User className="h-4 w-4" />,
}

const actionColors: Record<string, string> = {
  upload: 'bg-blue-100 text-blue-800',
  analyze: 'bg-purple-100 text-purple-800',
  view: 'bg-gray-100 text-gray-800',
  delete: 'bg-red-100 text-red-800',
  download: 'bg-green-100 text-green-800',
  settings_change: 'bg-yellow-100 text-yellow-800',
  login: 'bg-emerald-100 text-emerald-800',
  logout: 'bg-orange-100 text-orange-800',
}

export default async function AuditLogPage() {
  const [{ logs, total }, summary] = await Promise.all([
    getAuditLogs({ limit: 50 }),
    getAuditSummary(),
  ])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Security Audit Log</h1>
            <p className="text-muted-foreground mt-1">
              NIST 800-171 Family 3.3 - Audit & Accountability Compliance
            </p>
          </div>
        </div>
      </div>

      {/* Compliance Notice */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <Shield className="h-8 w-8 text-primary shrink-0" />
            <div>
              <h3 className="font-semibold text-primary mb-1">CMMC Level 2 Compliance</h3>
              <p className="text-sm text-slate-600">
                This audit log maintains a complete record of all user activities in accordance with 
                NIST SP 800-171 requirements for Audit and Accountability (Family 3.3). 
                Audit logs are immutable and cannot be modified or deleted.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalEvents}</div>
            <p className="text-xs text-muted-foreground">Logged activities</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documents Scanned</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(summary.eventsByAction['upload'] || 0) + (summary.eventsByAction['analyze'] || 0)}
            </div>
            <p className="text-xs text-muted-foreground">Upload + Analysis events</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Document Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.eventsByAction['view'] || 0}</div>
            <p className="text-xs text-muted-foreground">Document access events</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Downloads</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.eventsByAction['download'] || 0}</div>
            <p className="text-xs text-muted-foreground">File exports</p>
          </CardContent>
        </Card>
      </div>

      {/* Audit Log Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Activity History</CardTitle>
          <CardDescription>
            Complete audit trail of all actions performed in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          {logs.length > 0 ? (
            <div className="space-y-4">
              {/* Table Header */}
              <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 py-2 bg-slate-50 rounded-lg text-sm font-medium text-slate-600">
                <div className="col-span-2">Timestamp</div>
                <div className="col-span-2">Action</div>
                <div className="col-span-3">Resource</div>
                <div className="col-span-2">IP Address</div>
                <div className="col-span-3">Details</div>
              </div>

              {/* Audit Log Entries */}
              <div className="space-y-2">
                {logs.map((log) => (
                  <AuditLogRow key={log.id} log={log} />
                ))}
              </div>

              {/* Pagination info */}
              <div className="flex items-center justify-between pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Showing {logs.length} of {total} events
                </p>
                <p className="text-xs text-muted-foreground">
                  Audit logs are retained indefinitely per NIST 800-171 requirements
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Activity className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                No Activity Recorded
              </h3>
              <p className="text-muted-foreground">
                Audit events will appear here as you use the system.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function AuditLogRow({ log }: { log: AuditLogEntry }) {
  const actionColor = actionColors[log.action] || 'bg-gray-100 text-gray-800'
  const ActionIcon = actionIcons[log.action] || <Activity className="h-4 w-4" />

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 py-3 bg-white border rounded-lg hover:bg-slate-50 transition-colors">
      {/* Timestamp */}
      <div className="md:col-span-2 flex items-center gap-2">
        <Clock className="h-4 w-4 text-muted-foreground md:hidden" />
        <span className="text-sm text-slate-600">{formatDate(log.created_at)}</span>
      </div>

      {/* Action */}
      <div className="md:col-span-2 flex items-center gap-2">
        <Badge className={`${actionColor} flex items-center gap-1`}>
          {ActionIcon}
          <span className="capitalize">{log.action.replace('_', ' ')}</span>
        </Badge>
      </div>

      {/* Resource */}
      <div className="md:col-span-3 flex items-center gap-2">
        <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-900 truncate">
            {log.resource_name || log.resource_type}
          </p>
          <p className="text-xs text-muted-foreground capitalize">
            {log.resource_type}
          </p>
        </div>
      </div>

      {/* IP Address */}
      <div className="md:col-span-2 flex items-center gap-2">
        <Globe className="h-4 w-4 text-muted-foreground md:hidden" />
        <span className="text-sm text-slate-600 font-mono">
          {log.ip_address || 'N/A'}
        </span>
      </div>

      {/* Details/Metadata */}
      <div className="md:col-span-3">
        {log.metadata && Object.keys(log.metadata).length > 0 ? (
          <div className="text-xs text-muted-foreground">
            {Object.entries(log.metadata).map(([key, value]) => (
              <span key={key} className="inline-block mr-2">
                <span className="font-medium">{key}:</span>{' '}
                <span>{String(value)}</span>
              </span>
            ))}
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">-</span>
        )}
      </div>
    </div>
  )
}
