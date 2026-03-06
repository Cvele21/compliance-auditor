'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Shield, LogOut, Settings, User, Bell } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface NavbarProps {
  user: {
    email?: string
    user_metadata?: {
      full_name?: string
      company_name?: string
    }
  } | null
}

export function Navbar({ user }: NavbarProps) {
  const router = useRouter()
  const supabase = createClient()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const companyName = user?.user_metadata?.company_name || 'Your Organization'
  const initials = displayName
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{ backgroundColor: 'rgba(10,15,30,0.95)', borderColor: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}
    >
      <div className="flex h-16 items-center px-6 gap-4">
        <Link href="/dashboard" className="flex items-center gap-2 mr-4 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0066ff' }}>
            <Shield className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-white hidden sm:inline">Veridat</span>
        </Link>

        {/* Center nav links */}
        <nav className="hidden lg:flex items-center gap-1 flex-1">
          {[
            { href: '/dashboard', label: 'Dashboard' },
            { href: '/assessment', label: 'Assessment' },
            { href: '/documents', label: 'Documents' },
            { href: '/settings', label: 'Settings' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-sm transition-colors hover:text-white"
              style={{ color: '#94a3b8' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1 lg:flex-none" />

        <div className="flex items-center gap-3">
          {/* Notification bell — placeholder */}
          <button
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:text-white"
            style={{ color: '#94a3b8', backgroundColor: 'rgba(255,255,255,0.04)' }}
          >
            <Bell className="h-4 w-4" />
          </button>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg transition-colors"
              style={{ backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ backgroundColor: '#0066ff' }}
              >
                {initials}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-white text-xs font-medium leading-tight">{displayName}</div>
                <div className="text-slate-500 text-xs leading-tight truncate max-w-[140px]">{companyName}</div>
              </div>
            </button>

            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div
                  className="absolute right-0 top-full mt-1 w-56 rounded-xl border z-20 overflow-hidden py-1"
                  style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.1)' }}
                >
                  <div className="px-4 py-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <p className="text-white text-sm font-medium">{displayName}</p>
                    <p className="text-slate-400 text-xs truncate">{user?.email}</p>
                  </div>

                  <Link
                    href="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    Dashboard
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Settings className="h-4 w-4" />
                    Settings & Billing
                  </Link>

                  <div className="border-t my-1" style={{ borderColor: 'rgba(255,255,255,0.08)' }} />

                  <button
                    onClick={() => { setMenuOpen(false); handleSignOut() }}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm w-full text-left transition-colors"
                    style={{ color: '#f87171' }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.08)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
