const fallbackSupabaseUrl = "https://placeholder.supabase.co"
const fallbackAnonKey = "placeholder-anon-key"
const fallbackServiceRoleKey = "placeholder-service-role-key"

export const hasSupabaseEnv =
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

export function getSupabaseBrowserConfig() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || fallbackSupabaseUrl,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || fallbackAnonKey,
  }
}

export function getSupabaseServiceConfig() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || fallbackSupabaseUrl,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || fallbackServiceRoleKey,
  }
}
