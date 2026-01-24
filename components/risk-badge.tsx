import { Badge } from '@/components/ui/badge'
import type { RiskLevel } from '@/types'

interface RiskBadgeProps {
  level: RiskLevel | string
  size?: 'sm' | 'default'
}

export function RiskBadge({ level, size = 'default' }: RiskBadgeProps) {
  const variant = level.toLowerCase() as 'low' | 'medium' | 'high' | 'critical'
  
  return (
    <Badge 
      variant={variant}
      className={size === 'sm' ? 'text-xs px-2 py-0' : ''}
    >
      {level.charAt(0).toUpperCase() + level.slice(1)}
    </Badge>
  )
}
