import 'server-only'
import { createClient } from '@/lib/supabase/server'
import { logAuditEvent } from './audit'
import type { AIProvider, UserSettings } from '@/types'

/**
 * Server-side user settings data access functions
 * All functions verify authentication before executing queries
 */

export async function getUserSettings(): Promise<UserSettings | null> {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    throw new Error('Unauthorized: User not authenticated')
  }

  const { data, error } = await supabase
    .from('user_settings')
    .select('preferred_ai_provider')
    .eq('user_id', user.id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') {
      // No settings found, return defaults
      return { preferred_ai_provider: 'openai' }
    }
    console.error('[DAL] getUserSettings error:', error)
    throw new Error('Failed to fetch user settings')
  }

  return data
}

export async function updateUserSettings(settings: {
  preferredAiProvider: AIProvider
}): Promise<void> {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    throw new Error('Unauthorized: User not authenticated')
  }

  const { error } = await supabase
    .from('user_settings')
    .upsert({
      user_id: user.id,
      preferred_ai_provider: settings.preferredAiProvider,
    }, {
      onConflict: 'user_id',
    })

  if (error) {
    console.error('[DAL] updateUserSettings error:', error)
    throw new Error('Failed to update user settings')
  }

  // Log settings change for audit
  await logAuditEvent({
    action: 'settings_change',
    resourceType: 'settings',
    metadata: { 
      changed_field: 'preferred_ai_provider',
      new_value: settings.preferredAiProvider 
    },
  })
}

export async function getPreferredAiProvider(): Promise<AIProvider> {
  const settings = await getUserSettings()
  return settings?.preferred_ai_provider || 'openai'
}

export async function getCurrentUser() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return null
  }
  
  return user
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized: Authentication required')
  }
  return user
}
