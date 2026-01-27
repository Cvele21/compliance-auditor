/**
 * React Taint API - Sensitive Data Protection
 * 
 * SECURITY CRITICAL: This module implements React's experimental taint API
 * to prevent sensitive data from being accidentally exposed to the client.
 * 
 * Protected data types:
 * - API keys (OPENAI_API_KEY, etc.)
 * - Raw PII (emails, names, addresses)
 * - Internal system tokens
 * - Database connection strings
 * 
 * @see https://react.dev/reference/react/experimental_taintObjectReference
 * @see https://react.dev/reference/react/experimental_taintUniqueValue
 */

import { experimental_taintObjectReference, experimental_taintUniqueValue } from 'react'

// ============================================================================
// Type Definitions for Protected Data
// ============================================================================

interface ProtectedConfig {
  openaiApiKey: string
  supabaseServiceKey: string
  databaseUrl: string
}

interface UserPII {
  email: string
  fullName?: string
  ipAddress?: string
  phone?: string
  address?: string
}

interface SensitiveDocument {
  rawContent: string
  extractedPII: UserPII[]
  analysisResults: unknown
}

// ============================================================================
// Taint API Wrappers
// ============================================================================

/**
 * Protect configuration objects containing API keys
 * 
 * SECURITY: Prevents server-only config from being serialized to client
 */
export function taintServerConfig(config: ProtectedConfig): void {
  experimental_taintObjectReference(
    'Server configuration contains API keys and must not be sent to the client. ' +
    'Access these values only in Server Components or Server Actions.',
    config
  )
}

/**
 * Protect individual sensitive values (like API keys)
 * 
 * SECURITY: Prevents specific string values from crossing server/client boundary
 */
export function taintApiKey(key: string, keyName: string): void {
  experimental_taintUniqueValue(
    `The ${keyName} API key must not be sent to the client. ` +
    'Use Server Actions or API routes for operations requiring this key.',
    globalThis,
    key
  )
}

/**
 * Protect user PII data
 * 
 * SECURITY: Prevents raw PII from being exposed in client components
 */
export function taintUserPII(user: UserPII): void {
  experimental_taintObjectReference(
    'User PII (Personally Identifiable Information) must not be sent to the client ' +
    'without proper sanitization. Use the sanitizeUserForClient function.',
    user
  )
}

/**
 * Protect sensitive document data
 * 
 * SECURITY: Prevents raw document content and extracted PII from exposure
 */
export function taintSensitiveDocument(doc: SensitiveDocument): void {
  experimental_taintObjectReference(
    'Document contains sensitive content including raw PII. ' +
    'Use sanitized document views for client rendering.',
    doc
  )
}

// ============================================================================
// Safe Data Extraction Functions
// ============================================================================

/**
 * Sanitize user object for safe client transmission
 * 
 * Removes all PII except what's necessary for UI display
 */
export function sanitizeUserForClient(user: {
  id: string
  email: string
  full_name?: string | null
  avatar_url?: string | null
  role: string
}): {
  id: string
  displayName: string
  avatarUrl: string | null
  role: string
} {
  return {
    id: user.id,
    displayName: user.full_name || maskEmail(user.email),
    avatarUrl: user.avatar_url || null,
    role: user.role
  }
}

/**
 * Mask email address for display
 * 
 * Example: john.doe@example.com -> j***e@e***e.com
 */
export function maskEmail(email: string): string {
  const [localPart, domain] = email.split('@')
  if (!domain) return '***'
  
  const maskedLocal = localPart.length > 2
    ? `${localPart[0]}***${localPart[localPart.length - 1]}`
    : '***'
  
  const domainParts = domain.split('.')
  const maskedDomain = domainParts[0].length > 2
    ? `${domainParts[0][0]}***${domainParts[0][domainParts[0].length - 1]}`
    : '***'
  
  return `${maskedLocal}@${maskedDomain}.${domainParts.slice(1).join('.')}`
}

/**
 * Mask sensitive string values
 * 
 * Shows only first and last 4 characters
 */
export function maskSensitiveValue(value: string): string {
  if (value.length <= 8) {
    return '********'
  }
  return `${value.slice(0, 4)}${'*'.repeat(value.length - 8)}${value.slice(-4)}`
}

// ============================================================================
// Server-Only Configuration Loader
// ============================================================================

/**
 * Load server configuration with automatic tainting
 * 
 * SECURITY: This function should only be called in Server Components
 * or Server Actions. The returned object is automatically tainted.
 */
export function loadServerConfig(): ProtectedConfig {
  const config: ProtectedConfig = {
    openaiApiKey: process.env.OPENAI_API_KEY || '',
    supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
    databaseUrl: process.env.DATABASE_URL || ''
  }

  // Taint the entire config object
  taintServerConfig(config)

  // Taint individual API keys for extra protection
  if (config.openaiApiKey) {
    taintApiKey(config.openaiApiKey, 'OPENAI_API_KEY')
  }
  if (config.supabaseServiceKey) {
    taintApiKey(config.supabaseServiceKey, 'SUPABASE_SERVICE_ROLE_KEY')
  }

  return config
}

// ============================================================================
// Audit Trail for Sensitive Data Access
// ============================================================================

/**
 * Track when sensitive data is accessed
 * 
 * SECURITY: Call this whenever PII or sensitive config is accessed
 * This creates an audit trail for compliance reporting
 */
export function logSensitiveDataAccess(
  dataType: 'api_key' | 'pii' | 'document_content' | 'config',
  accessor: string,
  purpose: string
): void {
  // In production, this would log to the audit system
  if (process.env.NODE_ENV === 'development') {
    console.log(`[SENSITIVE DATA ACCESS] Type: ${dataType}, Accessor: ${accessor}, Purpose: ${purpose}`)
  }
}
