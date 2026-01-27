'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  LayoutDashboard, 
  FileText, 
  Upload, 
  Settings,
  FolderOpen,
  Shield
} from 'lucide-react'

const sidebarLinks = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Documents',
    href: '/documents',
    icon: FolderOpen,
  },
  {
    title: 'Upload',
    href: '/upload',
    icon: Upload,
  },
  {
    title: 'Audit Log',
    href: '/audit-log',
    icon: Shield,
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-slate-50/50">
      <nav className="flex-1 space-y-1 p-4">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`)
          const Icon = link.icon
          
          return (
            <Link key={link.href} href={link.href}>
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className={cn(
                  'w-full justify-start gap-3',
                  isActive && 'bg-primary/10 text-primary hover:bg-primary/15'
                )}
              >
                <Icon className="h-5 w-5" />
                {link.title}
              </Button>
            </Link>
          )
        })}
      </nav>
      
      <div className="p-4 border-t">
        <div className="rounded-lg bg-primary/5 p-4">
          <h4 className="text-sm font-medium text-primary mb-1">
            Need Help?
          </h4>
          <p className="text-xs text-muted-foreground mb-3">
            Check our documentation for guides and best practices.
          </p>
          <Button size="sm" variant="outline" className="w-full text-xs">
            View Documentation
          </Button>
        </div>
      </div>
    </aside>
  )
}
