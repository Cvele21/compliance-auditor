import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react'

export function AdminRevenue() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="h-4 w-4 text-electric-500" />
            <span className="text-xs text-muted-foreground">Monthly Revenue</span>
          </div>
          <p className="text-3xl font-bold text-white">$0</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-4 w-4 text-green-400" />
            <span className="text-xs text-muted-foreground">New Subscriptions</span>
          </div>
          <p className="text-3xl font-bold text-white">0</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="h-4 w-4 text-red-400" />
            <span className="text-xs text-muted-foreground">Cancellations</span>
          </div>
          <p className="text-3xl font-bold text-white">0</p>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-semibold text-white mb-4">Revenue Chart (Last 12 Months)</h3>
        <div className="h-48 flex items-end gap-1 px-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full bg-secondary rounded-t" style={{ height: '4px' }} />
              <span className="text-xs text-muted-foreground">
                {new Date(2024, i).toLocaleString('en', { month: 'short' })}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-white">Churn Rate</h3>
          <span className="text-sm text-muted-foreground">0%</span>
        </div>
        <div className="h-2 bg-secondary rounded-full">
          <div className="h-full bg-green-400 rounded-full" style={{ width: '0%' }} />
        </div>
      </div>
    </div>
  )
}
