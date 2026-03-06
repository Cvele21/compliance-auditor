'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Loader2, User, Building2, Mail } from 'lucide-react'
import type { User as SupabaseUser } from '@supabase/supabase-js'

interface AccountSettingsFormProps {
  user: SupabaseUser | null
  profile: { full_name: string | null; company_name: string | null } | null
}

export function AccountSettingsForm({ user, profile }: AccountSettingsFormProps) {
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [companyName, setCompanyName] = useState(profile?.company_name || '')
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!user) return
    setIsSaving(true)

    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({ user_id: user.id, full_name: fullName, company_name: companyName, updated_at: new Date().toISOString() })

      if (error) throw error
      toast({ title: 'Profile updated', description: 'Your changes have been saved.' })
    } catch {
      toast({ title: 'Update failed', variant: 'destructive' })
    } finally {
      setIsSaving(false)
    }
  }

  const cardStyle = { backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }
  const inputStyle = { backgroundColor: '#0a0f1e', borderColor: 'rgba(255,255,255,0.1)' }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSave}>
        <div className="rounded-xl border p-6 space-y-5" style={cardStyle}>
          <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: '#64748b' }}>Profile</h2>

          <div className="space-y-2">
            <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#475569' }} />
              <Input
                type="email"
                value={user?.email || ''}
                disabled
                className="pl-10 border text-white/50"
                style={inputStyle}
              />
            </div>
            <p className="text-xs" style={{ color: '#475569' }}>Email cannot be changed here</p>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#475569' }} />
              <Input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Smith"
                className="pl-10 border text-white placeholder:text-slate-600"
                style={inputStyle}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Company Name</Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#475569' }} />
              <Input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Acme Defense LLC"
                className="pl-10 border text-white placeholder:text-slate-600"
                style={inputStyle}
              />
            </div>
          </div>

          <Button type="submit" style={{ backgroundColor: '#0066ff' }} disabled={isSaving} className="font-semibold">
            {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : 'Save Changes'}
          </Button>
        </div>
      </form>

      {/* Billing Link */}
      <div className="rounded-xl border p-6 flex items-center justify-between" style={cardStyle}>
        <div>
          <h2 className="text-sm font-semibold text-white">Subscription & Billing</h2>
          <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>Manage your plan and payment methods</p>
        </div>
        <a href="/settings/billing">
          <Button variant="outline" size="sm" className="border" style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#94a3b8' }}>
            Manage Billing →
          </Button>
        </a>
      </div>
    </div>
  )
}
