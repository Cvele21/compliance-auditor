/**
 * Supabase Browser Client
 * 
 * SECURITY: This client is for browser-side operations only.
 * All sensitive operations should go through the DAL layer.
 */

import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
