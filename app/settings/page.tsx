'use client'

import Link from 'next/link'
import { useAuth } from '@/components/layout/auth-provider'
import { User, CreditCard, Shield } from 'lucide-react'

export default function SettingsPage() {
  const { profile } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and billing</p>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <User className="h-5 w-5 text-electric-500" />
          <h2 className="font-semibold text-white">Account Information</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground">Full Name</label>
            <p className="text-sm text-white mt-1">{profile?.full_name || '—'}</p>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Company</label>
            <p className="text-sm text-white mt-1">{profile?.company_name || '—'}</p>
          </div>
        </div>
      </div>

      <Link href="/settings/billing" className="glass-card p-6 flex items-center justify-between group hover:border-electric-500/30 transition-colors block">
        <div className="flex items-center gap-3">
          <CreditCard className="h-5 w-5 text-electric-500" />
          <div>
            <h2 className="font-semibold text-white">Billing & Subscription</h2>
            <p className="text-sm text-muted-foreground">Manage your plan, payment method, and invoices</p>
          </div>
        </div>
        <Shield className="h-5 w-5 text-muted-foreground group-hover:text-electric-500 transition-colors" />
      </Link>
    </div>
  )
}
