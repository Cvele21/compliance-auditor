import { CheckCircle, FileText, AlertTriangle, Calendar } from 'lucide-react'

interface StatsRowProps {
  controlsCompleted: number
  totalControls: number
  documentsGenerated: number
  openGaps: number | null
}

export function StatsRow({ controlsCompleted, totalControls, documentsGenerated, openGaps }: StatsRowProps) {
  const stats = [
    {
      label: 'Controls Completed',
      value: `${controlsCompleted}/${totalControls}`,
      icon: CheckCircle,
    },
    {
      label: 'Documents Generated',
      value: String(documentsGenerated),
      icon: FileText,
    },
    {
      label: 'Open Gaps',
      value: openGaps !== null ? String(openGaps) : '--',
      icon: AlertTriangle,
    },
    {
      label: 'Days Until Deadline',
      value: '--',
      icon: Calendar,
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(stat => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        )
      })}
    </div>
  )
}
