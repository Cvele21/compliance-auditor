import Link from 'next/link'
import { ClipboardCheck, FileText, AlertTriangle, ArrowRight } from 'lucide-react'

const actions = [
  {
    title: 'Start CMMC Assessment',
    description: 'Answer plain-English questions about your security practices',
    href: '/assessment',
    icon: ClipboardCheck,
  },
  {
    title: 'View My Documents',
    description: 'Download your SSP and POA&M documents',
    href: '/documents',
    icon: FileText,
  },
  {
    title: 'Track Remediation',
    description: 'View and manage your compliance gaps',
    href: '/dashboard/gaps',
    icon: AlertTriangle,
  },
]

export function QuickActions() {
  return (
    <div className="grid sm:grid-cols-3 gap-4 h-full">
      {actions.map(action => {
        const Icon = action.icon
        return (
          <Link
            key={action.href}
            href={action.href}
            className="glass-card p-5 hover:border-electric-500/30 transition-colors group flex flex-col"
          >
            <div className="h-10 w-10 rounded-lg bg-electric-500/10 flex items-center justify-center mb-3">
              <Icon className="h-5 w-5 text-electric-500" />
            </div>
            <h3 className="font-semibold text-white text-sm mb-1">{action.title}</h3>
            <p className="text-xs text-muted-foreground mb-3 flex-1">{action.description}</p>
            <div className="flex items-center gap-1 text-xs text-electric-400 group-hover:text-electric-300 transition-colors">
              Get started <ArrowRight className="h-3 w-3" />
            </div>
          </Link>
        )
      })}
    </div>
  )
}
