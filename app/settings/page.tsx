'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/components/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { User, Building2, CreditCard, Mail, Save } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'
import { useToast } from '@/components/ui/use-toast'

export default function SettingsPage() {
  const { user, profile, refreshProfile } = useAuth()
  const { toast } = useToast()
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [companyName, setCompanyName] = useState(profile?.company_name || '')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    const supabase = createClient()
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName, company_name: companyName, updated_at: new Date().toISOString() })
      .eq('user_id', user.id)

    if (error) {
      toast({ title: 'Error', description: 'Failed to save settings.', variant: 'destructive' })
    } else {
      toast({ title: 'Saved', description: 'Your profile has been updated.' })
      await refreshProfile()
    }
    setSaving(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your account and billing</p>
      </div>

      {/* Profile Settings */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-electric-500" />
          Profile
        </h2>
        <div className="space-y-4 max-w-md">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">Email</label>
            <input
              id="email"
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-3 py-2.5 bg-navy-800/50 border border-border rounded-lg text-muted-foreground text-sm cursor-not-allowed"
            />
          </div>
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-white mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-navy-800 border border-border rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-electric-500"
              />
            </div>
          </div>
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-white mb-1">Company Name</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                id="companyName"
                type="text"
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-navy-800 border border-border rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-electric-500"
              />
            </div>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-electric-500 hover:bg-electric-600 disabled:opacity-50 text-white px-4 py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            {saving ? <Spinner className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            Save Changes
          </button>
        </div>
      </div>

      {/* Billing Link */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-electric-500" />
          Billing & Subscription
        </h2>
        <p className="text-muted-foreground text-sm mb-4">
          Manage your subscription plan, view invoices, and update payment methods.
        </p>
        <Link
          href="/settings/billing"
          className="inline-flex items-center gap-2 bg-electric-500/10 hover:bg-electric-500/20 text-electric-500 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors"
        >
          <CreditCard className="w-4 h-4" />
          Manage Billing
        </Link>
      </div>
    </div>
  )
}
