'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/supabase/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { User, Building, Loader2, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function SettingsPage() {
  const { profile, user, refreshProfile } = useAuth()
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [companyName, setCompanyName] = useState(profile?.company_name || '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    const supabase = createClient()

    await supabase
      .from('profiles')
      .update({
        full_name: fullName,
        company_name: companyName,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id)

    await refreshProfile()
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account and billing</p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-1 border-b border-navy-border pb-0">
        <Link
          href="/settings"
          className="px-4 py-2.5 text-sm font-medium text-electric border-b-2 border-electric"
        >
          Account
        </Link>
        <Link
          href="/settings/billing"
          className="px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-white"
        >
          Billing
        </Link>
      </div>

      {/* Account Settings */}
      <div className="rounded-lg border border-navy-border bg-card p-6 space-y-6">
        <h2 className="text-lg font-semibold text-white">Account Information</h2>

        <div>
          <label className="block text-sm font-medium text-white mb-1.5">
            <User className="h-3.5 w-3.5 inline mr-1" />
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-navy-border bg-navy px-3 py-2.5 text-sm text-white focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-1.5">
            <Building className="h-3.5 w-3.5 inline mr-1" />
            Company Name
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full rounded-lg border border-navy-border bg-navy px-3 py-2.5 text-sm text-white focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-1.5">Email</label>
          <input
            type="email"
            value={user?.email || ''}
            disabled
            className="w-full rounded-lg border border-navy-border bg-navy/50 px-3 py-2.5 text-sm text-muted-foreground cursor-not-allowed"
          />
          <p className="text-xs text-muted-foreground mt-1">Contact support to change your email address.</p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-medium text-white hover:bg-electric-hover disabled:opacity-50 transition-colors"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : saved ? (
            <CheckCircle className="h-4 w-4" />
          ) : null}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>
    </div>
  )
}
