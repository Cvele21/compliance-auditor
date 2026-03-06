'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Shield, LayoutDashboard, ClipboardList, FileText, Settings, LogOut, ChevronDown, User } from 'lucide-react'
import type { User as SupabaseUser } from '@supabase/supabase-js'

interface Profile {
  full_name: string | null
  company_name: string | null
  role: string | null
}

interface AppNavProps {
  user: SupabaseUser
  profile: Profile | null
}

const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assessment', label: 'Assessment', icon: ClipboardList },
  { href: '/documents', label: 'Documents', icon: FileText },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function AppNav({ user, profile }: AppNavProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/auth/login')
    router.refresh()
  }

  const displayName = profile?.full_name || user.email?.split('@')[0] || 'User'
  const companyName = profile?.company_name || 'My Company'
  const initials = displayName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{ backgroundColor: 'rgba(13,21,38,0.95)', borderColor: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#0066ff' }}
              >
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">Veridat</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
                return (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    style={{
                      color: isActive ? '#fff' : '#94a3b8',
                      backgroundColor: isActive ? 'rgba(0,102,255,0.15)' : 'transparent',
                    }}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                )
              })}
            </nav>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-3 px-3 py-2 h-auto hover:bg-white/5"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{ backgroundColor: '#0066ff' }}
                >
                  {initials}
                </div>
                <div className="hidden md:flex flex-col items-start">
                  <span className="text-sm font-medium text-white leading-tight">{displayName}</span>
                  <span className="text-xs leading-tight" style={{ color: '#64748b' }}>{companyName}</span>
                </div>
                <ChevronDown className="h-4 w-4" style={{ color: '#64748b' }} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-52 border"
              style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div className="px-3 py-2">
                <p className="text-sm font-medium text-white">{displayName}</p>
                <p className="text-xs" style={{ color: '#64748b' }}>{user.email}</p>
              </div>
              <DropdownMenuSeparator style={{ backgroundColor: 'rgba(255,255,255,0.06)' }} />
              <DropdownMenuItem asChild>
                <Link href="/settings" className="cursor-pointer" style={{ color: '#94a3b8' }}>
                  <User className="mr-2 h-4 w-4" />
                  Account Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings/billing" className="cursor-pointer" style={{ color: '#94a3b8' }}>
                  <Settings className="mr-2 h-4 w-4" />
                  Billing
                </Link>
              </DropdownMenuItem>
              {profile?.role === 'admin' && (
                <>
                  <DropdownMenuSeparator style={{ backgroundColor: 'rgba(255,255,255,0.06)' }} />
                  <DropdownMenuItem asChild>
                    <Link href="/admin" className="cursor-pointer" style={{ color: '#94a3b8' }}>
                      <Shield className="mr-2 h-4 w-4" />
                      Admin Panel
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuSeparator style={{ backgroundColor: 'rgba(255,255,255,0.06)' }} />
              <DropdownMenuItem
                onClick={handleSignOut}
                className="cursor-pointer text-red-400 focus:text-red-400 focus:bg-red-400/10"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
