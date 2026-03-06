'use client'

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  answeredCount: number
  totalQuestions: number
}

export function ProgressBar({ currentStep, totalSteps, answeredCount, totalQuestions }: ProgressBarProps) {
  const percentage = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-white">
          Step {currentStep + 1} of {totalSteps}
        </span>
        <span className="text-sm text-muted-foreground">
          {percentage}% Complete ({answeredCount}/{totalQuestions} questions)
        </span>
      </div>
      <div className="w-full h-2 bg-navy-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-electric-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex mt-2 gap-1">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i <= currentStep ? 'bg-electric-500' : 'bg-navy-700'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
