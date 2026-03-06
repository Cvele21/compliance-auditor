'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  Settings,
  ShieldCheck,
  HelpCircle,
  BarChart3,
} from 'lucide-react'

const sidebarLinks = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Assessment',
    href: '/assessment',
    icon: ClipboardList,
    badge: '110 Controls',
  },
  {
    title: 'Documents',
    href: '/documents',
    icon: FileText,
  },
  {
    title: 'Gap Tracker',
    href: '/dashboard/gaps',
    icon: BarChart3,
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
    <aside
      className="hidden md:flex w-60 flex-col border-r flex-shrink-0"
      style={{ backgroundColor: '#0a0f1e', borderColor: 'rgba(255,255,255,0.06)' }}
    >
      <nav className="flex-1 p-3 pt-4 space-y-0.5">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`)
          const Icon = link.icon

          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group"
              style={{
                backgroundColor: isActive ? 'rgba(0,102,255,0.12)' : 'transparent',
                color: isActive ? '#60a5fa' : '#94a3b8',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'
                  e.currentTarget.style.color = '#e2e8f0'
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = '#94a3b8'
                }
              }}
            >
              <Icon
                className="h-4 w-4 flex-shrink-0"
                style={{ color: isActive ? '#0066ff' : 'currentColor' }}
              />
              <span className="font-medium">{link.title}</span>
              {link.badge && (
                <span
                  className="ml-auto text-xs px-1.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isActive ? 'rgba(0,102,255,0.2)' : 'rgba(255,255,255,0.06)',
                    color: isActive ? '#60a5fa' : '#64748b',
                  }}
                >
                  {link.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* CMMC info footer */}
      <div className="p-3 pb-4">
        <div
          className="rounded-lg p-4 border"
          style={{ backgroundColor: 'rgba(0,102,255,0.06)', borderColor: 'rgba(0,102,255,0.2)' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="h-4 w-4" style={{ color: '#0066ff' }} />
            <span className="text-xs font-semibold" style={{ color: '#60a5fa' }}>CMMC Level 2</span>
          </div>
          <p className="text-xs text-slate-500 mb-3 leading-relaxed">
            NIST SP 800-171 Rev 2 — 110 controls across 14 families
          </p>
          <Link
            href="/assessment"
            className="flex items-center gap-1.5 text-xs font-medium transition-colors"
            style={{ color: '#0066ff' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#60a5fa')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#0066ff')}
          >
            <HelpCircle className="h-3 w-3" />
            Start / Continue Assessment
          </Link>
        </div>
      </div>
    </aside>
  )
}
