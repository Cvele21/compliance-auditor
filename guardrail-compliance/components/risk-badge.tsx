import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { 
  AlertTriangle, 
  AlertCircle, 
  AlertOctagon, 
  Info, 
  CheckCircle2 
} from 'lucide-react'
import { RiskLevel } from '@/types'

interface RiskBadgeProps {
  level: RiskLevel
  showIcon?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const riskConfig: Record<RiskLevel, {
  label: string
  className: string
  icon: typeof AlertTriangle
}> = {
  critical: {
    label: 'Critical',
    className: 'bg-[#C8102E] hover:bg-[#C8102E]/90 text-white border-transparent',
    icon: AlertOctagon
  },
  high: {
    label: 'High',
    className: 'bg-orange-500 hover:bg-orange-500/90 text-white border-transparent',
    icon: AlertTriangle
  },
  medium: {
    label: 'Medium',
    className: 'bg-yellow-500 hover:bg-yellow-500/90 text-white border-transparent',
    icon: AlertCircle
  },
  low: {
    label: 'Low',
    className: 'bg-blue-500 hover:bg-blue-500/90 text-white border-transparent',
    icon: Info
  },
  compliant: {
    label: 'Compliant',
    className: 'bg-green-600 hover:bg-green-600/90 text-white border-transparent',
    icon: CheckCircle2
  }
}

const sizeConfig = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-0.5',
  lg: 'text-base px-3 py-1'
}

const iconSizeConfig = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
  lg: 'h-5 w-5'
}

export function RiskBadge({ 
  level, 
  showIcon = true, 
  size = 'md',
  className 
}: RiskBadgeProps) {
  const config = riskConfig[level]
  const Icon = config.icon

  return (
    <Badge 
      className={cn(
        'font-semibold',
        config.className,
        sizeConfig[size],
        className
      )}
    >
      {showIcon && (
        <Icon className={cn('mr-1', iconSizeConfig[size])} />
      )}
      {config.label}
    </Badge>
  )
}

/**
 * Get risk level from compliance score
 */
export function getRiskLevelFromScore(score: number): RiskLevel {
  if (score >= 90) return 'compliant'
  if (score >= 70) return 'low'
  if (score >= 50) return 'medium'
  if (score >= 30) return 'high'
  return 'critical'
}

/**
 * Get risk level color for charts
 */
export function getRiskLevelColor(level: RiskLevel): string {
  const colors: Record<RiskLevel, string> = {
    critical: '#C8102E',
    high: '#f97316',
    medium: '#eab308',
    low: '#3b82f6',
    compliant: '#16a34a'
  }
  return colors[level]
}
