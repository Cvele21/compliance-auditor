/**
 * Data Access Layer - Users
 * 
 * SECURITY: All user operations must go through this layer.
 * User data contains PII and must be protected with React Taint API.
 */

import { createClient } from '@/lib/supabase/server'
import { User, ApiResponse } from '@/types'
import { logAuditEvent } from './audit'

/**
 * Get the current authenticated user's profile
 */
export async function getCurrentUser(): Promise<ApiResponse<User>> {
  const supabase = await createClient()
  
  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', authUser.id)
    .single()

  if (error) {
    // User might not exist in users table yet, create profile
    if (error.code === 'PGRST116') {
      return createUserProfile(authUser.id, authUser.email || '')
    }
    return { success: false, error: error.message }
  }

  return { success: true, data: data as User }
}

/**
 * Create user profile (called after first auth)
 */
async function createUserProfile(
  userId: string,
  email: string
): Promise<ApiResponse<User>> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('users')
    .insert({
      id: userId,
      email: email,
      role: 'user'
    })
    .select()
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  // Log user creation
  await logAuditEvent({
    action: 'USER_CREATE',
    resourceType: 'user',
    resourceId: userId,
    details: { email }
  })

  return { success: true, data: data as User }
}

/**
 * Update user profile
 */
export async function updateUserProfile(
  updates: Partial<Pick<User, 'full_name' | 'avatar_url'>>
): Promise<ApiResponse<User>> {
  const supabase = await createClient()
  
  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('users')
    .update({
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq('id', authUser.id)
    .select()
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  // Log profile update
  await logAuditEvent({
    action: 'USER_UPDATE',
    resourceType: 'user',
    resourceId: authUser.id,
    details: { updatedFields: Object.keys(updates) }
  })

  return { success: true, data: data as User }
}

/**
 * Get user by ID (admin only)
 */
export async function getUserById(userId: string): Promise<ApiResponse<User>> {
  const supabase = await createClient()
  
  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) {
    return { success: false, error: 'Unauthorized' }
  }

  // Check if requesting user is admin
  const { data: currentUser } = await supabase
    .from('users')
    .select('role')
    .eq('id', authUser.id)
    .single()

  if (!currentUser || currentUser.role !== 'admin') {
    return { success: false, error: 'Forbidden: Admin access required' }
  }

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: data as User }
}

/**
 * Check if user has specific role
 */
export async function hasRole(
  requiredRole: User['role']
): Promise<boolean> {
  const supabase = await createClient()
  
  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) {
    return false
  }

  const { data } = await supabase
    .from('users')
    .select('role')
    .eq('id', authUser.id)
    .single()

  if (!data) {
    return false
  }

  // Admin has access to everything
  if (data.role === 'admin') {
    return true
  }

  // Auditor has access to user and auditor roles
  if (data.role === 'auditor' && requiredRole === 'user') {
    return true
  }

  return data.role === requiredRole
}

/**
 * Log user login event
 */
export async function logUserLogin(): Promise<void> {
  await logAuditEvent({
    action: 'LOGIN',
    resourceType: 'user',
    details: { timestamp: new Date().toISOString() }
  })
}

/**
 * Log user logout event
 */
export async function logUserLogout(): Promise<void> {
  await logAuditEvent({
    action: 'LOGOUT',
    resourceType: 'user',
    details: { timestamp: new Date().toISOString() }
  })
}
