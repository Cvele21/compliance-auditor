import Link from 'next/link'
import { LucideIcon, ArrowRight } from 'lucide-react'

interface QuickActionProps {
  title: string
  description: string
  href: string
  icon: LucideIcon
}

export function QuickAction({ title, description, href, icon: Icon }: QuickActionProps) {
  return (
    <Link href={href} className="glass-card p-5 hover:border-electric-500/30 transition-all group block">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-lg bg-electric-500/10 flex items-center justify-center mb-3">
          <Icon className="w-5 h-5 text-electric-500" />
        </div>
        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-electric-500 transition-colors" />
      </div>
      <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground">{description}</p>
    </Link>
  )
}
