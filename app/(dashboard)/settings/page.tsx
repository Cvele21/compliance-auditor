'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Loader2, Save, ChevronRight, Shield, User, CreditCard } from 'lucide-react'
import Link from 'next/link'

export default function SettingsPage() {
  const { toast } = useToast()

  const [profile, setProfile] = useState({ full_name: '', company_name: '' })
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const load = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      setEmail(user.email ?? '')

      const { data } = await supabase
        .from('profiles')
        .select('full_name, company_name')
        .eq('user_id', user.id)
        .single()

      if (data) setProfile(data)
      setIsLoading(false)
    }
    load()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: profile.full_name,
          company_name: profile.company_name,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id)

      if (error) throw error

      await supabase.auth.updateUser({
        data: { full_name: profile.full_name, company_name: profile.company_name },
      })

      toast({ title: 'Settings saved', description: 'Your profile has been updated.' })
    } catch {
      toast({ title: 'Error', description: 'Could not save settings.', variant: 'destructive' })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 mt-1">Manage your account and subscription</p>
      </div>

      {/* Profile */}
      <div className="bg-[#0d1526] border border-white/8 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <User className="h-4 w-4 text-blue-400" />
          <h2 className="font-semibold text-white">Profile</h2>
        </div>
        {isLoading ? (
          <div className="flex justify-center py-4">
            <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Full name</Label>
              <Input
                value={profile.full_name}
                onChange={(e) => setProfile(p => ({ ...p, full_name: e.target.value }))}
                className="bg-white/5 border-white/10 text-white focus:border-blue-600"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Company name</Label>
              <Input
                value={profile.company_name}
                onChange={(e) => setProfile(p => ({ ...p, company_name: e.target.value }))}
                className="bg-white/5 border-white/10 text-white focus:border-blue-600"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Email address</Label>
              <Input
                value={email}
                disabled
                className="bg-white/3 border-white/8 text-slate-500 cursor-not-allowed"
              />
              <p className="text-xs text-slate-500">Contact support to change your email address.</p>
            </div>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-blue-600 hover:bg-blue-500 text-white"
            >
              {isSaving ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</>
              ) : (
                <><Save className="mr-2 h-4 w-4" />Save Changes</>
              )}
            </Button>
          </div>
        )}
      </div>

      {/* Billing */}
      <Link href="/settings/billing">
        <div className="bg-[#0d1526] border border-white/8 rounded-xl p-5 hover:border-blue-800/50 transition-colors cursor-pointer group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CreditCard className="h-4 w-4 text-blue-400" />
              <div>
                <div className="font-semibold text-white text-sm">Billing & Subscription</div>
                <div className="text-slate-400 text-xs mt-0.5">Manage your plan and payment method</div>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
          </div>
        </div>
      </Link>

      {/* Security */}
      <div className="bg-[#0d1526] border border-white/8 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-4 w-4 text-blue-400" />
          <h2 className="font-semibold text-white">Security</h2>
        </div>
        <Link href="/reset-password">
          <Button variant="outline" size="sm" className="border-white/10 text-slate-300 hover:text-white">
            Change Password
          </Button>
        </Link>
      </div>
    </div>
  )
}
