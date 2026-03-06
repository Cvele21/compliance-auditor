import { ClipboardCheck, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface Activity {
  id: string
  description: string
  timestamp: string
}

interface ActivityFeedProps {
  activities: Activity[]
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="glass-card p-6">
      <h3 className="font-semibold text-white mb-4">Recent Activity</h3>

      {activities.length === 0 ? (
        <div className="text-center py-8">
          <ClipboardCheck className="h-10 w-10 text-muted-foreground/50 mx-auto mb-3" />
          <p className="text-muted-foreground text-sm mb-4">
            No activity yet &mdash; complete your assessment to get started
          </p>
          <Link href="/assessment" className="btn-primary text-sm px-4 py-2 inline-flex items-center gap-2">
            Start Assessment <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {activities.map(activity => (
            <div key={activity.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <p className="text-sm text-white">{activity.description}</p>
              <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
