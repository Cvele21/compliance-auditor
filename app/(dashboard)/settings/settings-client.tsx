'use client'

import { useState } from 'react'
import { User, Building, Mail, CreditCard, Save, Loader2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'

interface SettingsClientProps {
  userId: string
  email: string
  profile?: { full_name?: string; company_name?: string } | null
}

export function SettingsClient({ userId, email, profile }: SettingsClientProps) {
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [companyName, setCompanyName] = useState(profile?.company_name || '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, companyName }),
      })
      if (res.ok) setSaved(true)
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
      setTimeout(() => setSaved(false), 3000)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Account Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your profile and preferences.</p>
      </div>

      {/* Profile */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <User className="h-4 w-4 text-primary" />
          <h2 className="font-semibold text-white">Profile Information</h2>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm text-muted-foreground">Full Name</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="bg-background border-border text-white"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-sm text-muted-foreground">Company Name</Label>
            <Input
              id="companyName"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="bg-background border-border text-white"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Email Address</Label>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{email}</span>
            </div>
          </div>
          <Button type="submit" disabled={saving} className="bg-primary hover:bg-primary/90 gap-2">
            {saving ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
            ) : saved ? (
              <><CheckCircle className="h-4 w-4" /> Saved!</>
            ) : (
              <><Save className="h-4 w-4" /> Save Changes</>
            )}
          </Button>
        </form>
      </div>

      {/* Company */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Building className="h-4 w-4 text-primary" />
          <h2 className="font-semibold text-white">Company Details</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-3">
          Your company name appears on all generated SSP documents and compliance reports.
        </p>
        <div className="bg-background border border-border rounded-lg p-3">
          <p className="text-sm text-white">{companyName || 'No company name set'}</p>
        </div>
      </div>

      {/* Billing Link */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" />
            <h2 className="font-semibold text-white">Billing & Subscription</h2>
          </div>
          <Link href="/settings/billing">
            <Button variant="outline" size="sm" className="border-border text-white">
              Manage Billing
            </Button>
          </Link>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          Manage your subscription, view invoices, and update payment methods.
        </p>
      </div>
    </div>
  )
}
