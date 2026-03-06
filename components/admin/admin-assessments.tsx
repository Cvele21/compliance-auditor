import { ClipboardCheck, BarChart3 } from 'lucide-react'

export function AdminAssessments() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass-card p-6">
          <h3 className="font-semibold text-white mb-4">Assessment Overview</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Completed</span>
              <span className="text-sm font-medium text-white">0</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Average Score</span>
              <span className="text-sm font-medium text-white">—</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">In Progress</span>
              <span className="text-sm font-medium text-white">0</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold text-white mb-4">Most Common Failing Controls</h3>
          <div className="text-center py-6">
            <BarChart3 className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              Data will populate as users complete assessments
            </p>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-semibold text-white mb-4">Recent Assessments</h3>
        <div className="text-center py-8">
          <ClipboardCheck className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No assessments completed yet</p>
        </div>
      </div>
    </div>
  )
}
