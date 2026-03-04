/**
 * Data Access Layer - Authentication
 * 
 * SECURITY: Server-side authentication wrappers for secure session management.
 * All authentication checks MUST go through this layer.
 * 
 * Features:
 * - Secure session retrieval
 * - User verification
 * - Role-based access control helpers
 * - Audit logging for auth events
 */

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { User } from '@supabase/supabase-js'
import { redirect } from 'next/navigation'
import { cache } from 'react'
import { logAuditEvent } from './audit'

/**
 * Server-side user session type
 */
export interface SecureSession {
  user: User
  accessToken: string
  isAuthenticated: true
}

export interface NoSession {
  user: null
  accessToken: null
  isAuthenticated: false
}

export type SessionResult = SecureSession | NoSession

/**
 * Get the current authenticated session (cached per request)
 * 
 * SECURITY: This is cached using React's cache() to prevent
 * multiple database calls in a single request while maintaining security.
 * 
 * @returns Session with user data or null
 */
export const getSession = cache(async (): Promise<SessionResult> => {
  const supabase = await createClient()
  
  const { data: { session }, error } = await supabase.auth.getSession()
  
  if (error || !session) {
    return {
      user: null,
      accessToken: null,
      isAuthenticated: false
    }
  }

  return {
    user: session.user,
    accessToken: session.access_token,
    isAuthenticated: true
  }
})

/**
 * Get the current authenticated user (cached per request)
 * 
 * SECURITY: Uses getUser() instead of getSession() for server-side
 * verification. This validates the JWT with Supabase Auth servers.
 * 
 * @returns Verified user or null
 */
export const getAuthenticatedUser = cache(async (): Promise<User | null> => {
  const supabase = await createClient()
  
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return null
  }

  return user
})

/**
 * Require authentication or redirect to login
 * 
 * SECURITY: Use this in Server Components and Server Actions
 * that require authentication.
 * 
 * @param redirectTo - Where to redirect after login (optional)
 * @returns Authenticated user (or redirects)
 */
export async function requireAuth(redirectTo?: string): Promise<User> {
  const user = await getAuthenticatedUser()
  
  if (!user) {
    const loginUrl = redirectTo 
      ? `/login?redirect=${encodeURIComponent(redirectTo)}`
      : '/login'
    redirect(loginUrl)
  }

  return user
}

/**
 * Get user ID for database queries
 * 
 * SECURITY: Always use this to get user_id for RLS-protected queries.
 * Never pass user IDs from client components.
 * 
 * @returns User ID or null
 */
export async function getCurrentUserId(): Promise<string | null> {
  const user = await getAuthenticatedUser()
  return user?.id ?? null
}

/**
 * Verify user has required role
 * 
 * @param requiredRole - Role required for access
 * @returns True if user has the required role
 */
export async function verifyRole(requiredRole: 'user' | 'admin' | 'auditor'): Promise<boolean> {
  const user = await getAuthenticatedUser()
  if (!user) return false

  const supabase = await createClient()
  
  const { data } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!data) return false

  // Admin has all permissions
  if (data.role === 'admin') return true
  
  // Auditor has auditor and user permissions
  if (data.role === 'auditor' && (requiredRole === 'auditor' || requiredRole === 'user')) {
    return true
  }
  
  return data.role === requiredRole
}

/**
 * Require specific role or redirect to unauthorized page
 * 
 * @param requiredRole - Role required for access
 */
export async function requireRole(requiredRole: 'user' | 'admin' | 'auditor'): Promise<void> {
  const hasAccess = await verifyRole(requiredRole)
  
  if (!hasAccess) {
    redirect('/unauthorized')
  }
}

/**
 * Sign out the current user
 * 
 * SECURITY: Logs the logout event before signing out.
 */
export async function signOut(): Promise<void> {
  const user = await getAuthenticatedUser()
  
  if (user) {
    // Log logout event before signing out
    await logAuditEvent({
      action: 'LOGOUT',
      resourceType: 'user',
      resourceId: user.id,
      details: { timestamp: new Date().toISOString() }
    })
  }

  const supabase = await createClient()
  await supabase.auth.signOut()
}

/**
 * Refresh the current session
 * 
 * SECURITY: Use this to refresh tokens before they expire
 * during long-running operations.
 */
export async function refreshSession(): Promise<SessionResult> {
  const supabase = await createClient()
  
  const { data: { session }, error } = await supabase.auth.refreshSession()
  
  if (error || !session) {
    return {
      user: null,
      accessToken: null,
      isAuthenticated: false
    }
  }

  return {
    user: session.user,
    accessToken: session.access_token,
    isAuthenticated: true
  }
}

/**
 * Get user metadata securely (for admin operations)
 * 
 * SECURITY: Uses admin client - only call from trusted server code.
 */
export async function getSecureUserMetadata(userId: string): Promise<{
  email: string | undefined
  createdAt: string | undefined
  lastSignIn: string | undefined
} | null> {
  // First verify the requesting user is an admin
  const isAdmin = await verifyRole('admin')
  if (!isAdmin) return null

  const supabase = await createAdminClient()
  
  const { data, error } = await supabase.auth.admin.getUserById(userId)
  
  if (error || !data.user) return null

  return {
    email: data.user.email,
    createdAt: data.user.created_at,
    lastSignIn: data.user.last_sign_in_at
  }
}
