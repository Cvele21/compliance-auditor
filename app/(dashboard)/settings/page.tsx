import { createClient } from '@/lib/supabase/server'
import { AccountSettingsForm } from './account-form'
import { Settings } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user?.id)
    .single()

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Settings className="h-6 w-6" style={{ color: '#0066ff' }} />
          Account Settings
        </h1>
        <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
          Manage your profile and account preferences
        </p>
      </div>

      <AccountSettingsForm user={user} profile={profile} />
    </div>
  )
}
