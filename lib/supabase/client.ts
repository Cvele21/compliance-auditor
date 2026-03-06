import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  let supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  let supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

  // Use placeholder for build when env vars are not configured
  if (!supabaseUrl.startsWith('http') || supabaseUrl.includes('your_')) {
    supabaseUrl = 'https://placeholder.supabase.co'
    supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder'
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
