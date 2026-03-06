'use client'

interface ComplianceScoreProps {
  score: number
  total: number
}

export function ComplianceScore({ score, total }: ComplianceScoreProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0
  const circumference = 2 * Math.PI * 60
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  const getColor = () => {
    if (percentage >= 80) return '#22c55e'
    if (percentage >= 50) return '#eab308'
    return '#ef4444'
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke="#1e293b"
            strokeWidth="8"
          />
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke={getColor()}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-white">{score}</span>
          <span className="text-sm text-muted-foreground">/ {total}</span>
        </div>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {total === 0
          ? 'Start Your Assessment'
          : percentage >= 80
          ? 'Strong Compliance'
          : percentage >= 50
          ? 'Needs Improvement'
          : 'Critical Gaps Found'}
      </p>
    </div>
  )
}
