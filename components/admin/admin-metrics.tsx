import { Users, CreditCard, ClipboardCheck, FileText, DollarSign } from 'lucide-react'

const metrics = [
  { label: 'Total Users', value: '0', icon: Users, change: null },
  { label: 'Active Subscriptions', value: '0', icon: CreditCard, subtext: 'Starter: 0 | Growth: 0 | Agency: 0' },
  { label: 'Monthly Recurring Revenue', value: '$0', icon: DollarSign, change: null },
  { label: 'Assessments This Month', value: '0', icon: ClipboardCheck, change: null },
  { label: 'Documents Generated', value: '0', icon: FileText, change: null },
]

export function AdminMetrics() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {metrics.map(metric => {
          const Icon = metric.icon
          return (
            <div key={metric.label} className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="h-4 w-4 text-electric-500" />
                <span className="text-xs text-muted-foreground">{metric.label}</span>
              </div>
              <p className="text-2xl font-bold text-white">{metric.value}</p>
              {metric.subtext && (
                <p className="text-xs text-muted-foreground mt-1">{metric.subtext}</p>
              )}
            </div>
          )
        })}
      </div>

      <div className="glass-card p-6">
        <h3 className="font-semibold text-white mb-4">Quick Stats</h3>
        <div className="text-center py-8 text-muted-foreground text-sm">
          Connect your Supabase database to see real-time metrics. 
          Metrics will populate automatically as users sign up and use the platform.
        </div>
      </div>
    </div>
  )
}
