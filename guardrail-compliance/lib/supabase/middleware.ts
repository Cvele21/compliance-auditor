/**
 * Supabase Middleware Client
 * 
 * SECURITY: Handles session refresh, cookie management, and inactivity timeout.
 * 
 * NIST 800-171 Controls:
 * - Control 3.1.1:  Limit system access to authorized users
 * - Control 3.1.11: Terminate session after defined inactivity period
 * 
 * Session Timeout: 15 minutes of inactivity (NIST recommendation)
 */

import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// ============================================================================
// Session Configuration - NIST 800-171 Control 3.1.11
// ============================================================================

/**
 * Session inactivity timeout in milliseconds
 * 15 minutes = 900,000 ms (NIST 800-171 recommended)
 */
const SESSION_TIMEOUT_MS = 15 * 60 * 1000 // 15 minutes

/**
 * Cookie name for tracking last activity
 */
const LAST_ACTIVITY_COOKIE = 'gc_last_activity'

/**
 * Routes that don't require activity tracking
 */
const EXEMPT_FROM_TIMEOUT = [
  '/_next',
  '/api',
  '/favicon.ico',
  '/login',
  '/signup',
  '/auth'
]

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Check if route is exempt from session timeout
 */
function isExemptRoute(pathname: string): boolean {
  return EXEMPT_FROM_TIMEOUT.some(route => pathname.startsWith(route))
}

/**
 * Get last activity timestamp from cookie
 */
function getLastActivity(request: NextRequest): number | null {
  const cookie = request.cookies.get(LAST_ACTIVITY_COOKIE)
  if (!cookie?.value) return null
  
  const timestamp = parseInt(cookie.value, 10)
  return isNaN(timestamp) ? null : timestamp
}

/**
 * Check if session has timed out due to inactivity
 */
function isSessionTimedOut(lastActivity: number | null): boolean {
  if (!lastActivity) return false
  
  const now = Date.now()
  const elapsed = now - lastActivity
  
  return elapsed > SESSION_TIMEOUT_MS
}

// ============================================================================
// Main Middleware Function
// ============================================================================

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Get current user
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Define protected routes
  const protectedRoutes = ['/dashboard', '/upload', '/documents', '/settings', '/audit-log']
  const authRoutes = ['/login', '/signup']
  
  const pathname = request.nextUrl.pathname
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route))

  // ============================================================================
  // Session Timeout Check - NIST 800-171 Control 3.1.11
  // ============================================================================
  
  if (user && isProtectedRoute && !isExemptRoute(pathname)) {
    const lastActivity = getLastActivity(request)
    
    if (isSessionTimedOut(lastActivity)) {
      // Session has timed out - sign out user
      await supabase.auth.signOut()
      
      // Redirect to login with timeout message
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('reason', 'timeout')
      url.searchParams.set('message', 'Your session expired due to inactivity')
      
      // Clear the activity cookie
      const response = NextResponse.redirect(url)
      response.cookies.delete(LAST_ACTIVITY_COOKIE)
      
      console.log(`[Session] Timeout - User session terminated after ${SESSION_TIMEOUT_MS / 60000} minutes of inactivity`)
      
      return response
    }
    
    // Update last activity timestamp
    const now = Date.now()
    supabaseResponse.cookies.set(LAST_ACTIVITY_COOKIE, now.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours (cookie expiry, not session)
      path: '/'
    })
  }

  // ============================================================================
  // Route Protection - NIST 800-171 Control 3.1.1
  // ============================================================================

  // Redirect unauthenticated users away from protected routes
  if (!user && isProtectedRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('redirect', request.nextUrl.pathname)
    return NextResponse.redirect(url)
  }

  // Redirect authenticated users away from auth routes
  if (user && isAuthRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  // Initialize activity tracking for authenticated users on first protected route visit
  if (user && isProtectedRoute && !getLastActivity(request)) {
    supabaseResponse.cookies.set(LAST_ACTIVITY_COOKIE, Date.now().toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,
      path: '/'
    })
  }

  return supabaseResponse
}

// ============================================================================
// Utility Exports
// ============================================================================

/**
 * Get session timeout configuration
 */
export function getSessionConfig() {
  return {
    timeoutMs: SESSION_TIMEOUT_MS,
    timeoutMinutes: SESSION_TIMEOUT_MS / 60000,
    cookieName: LAST_ACTIVITY_COOKIE
  }
}
