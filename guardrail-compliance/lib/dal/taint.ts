/**
 * Data Access Layer - React Taint API
 * 
 * SECURITY CRITICAL: This module implements React's experimental taint API
 * to prevent sensitive data from being accidentally exposed to client components.
 * 
 * PROTECTED DATA TYPES:
 * - API keys (OPENAI_API_KEY, SUPABASE_SERVICE_ROLE_KEY)
 * - Raw PII (emails, full names, addresses, phone numbers)
 * - AI analysis responses with sensitive findings
 * - User credentials and session tokens
 * - Internal system configuration
 * 
 * @see https://react.dev/reference/react/experimental_taintObjectReference
 * @see https://react.dev/reference/react/experimental_taintUniqueValue
 */

import { experimental_taintObjectReference, experimental_taintUniqueValue } from 'react'

// ============================================================================
// Protected Types
// ============================================================================

/**
 * Server configuration containing sensitive API keys
 */
export interface ProtectedServerConfig {
  openaiApiKey: string
  supabaseServiceKey: string
  databaseUrl?: string
}

/**
 * User PII that must be protected
 */
export interface UserPII {
  id: string
  email: string
  fullName?: string | null
  phone?: string | null
  address?: string | null
  ipAddress?: string | null
}

/**
 * AI response containing sensitive analysis
 */
export interface TaintedAIResponse {
  rawContent: string
  findings: unknown[]
  recommendations: string[]
  riskAssessment: unknown
}

/**
 * User credentials (never expose to client)
 */
export interface UserCredentials {
  accessToken: string
  refreshToken: string
  userId: string
}

// ============================================================================
// Taint Functions
// ============================================================================

/**
 * Taint server configuration object
 * 
 * SECURITY: Prevents server config from being serialized to client.
 * Call this when loading server-only configuration.
 */
export function taintServerConfig(config: ProtectedServerConfig): void {
  experimental_taintObjectReference(
    'Server configuration contains API keys (OPENAI_API_KEY, SUPABASE_SERVICE_ROLE_KEY) ' +
    'and MUST NOT be sent to the client. Access these values only in Server Components, ' +
    'Server Actions, or API Routes.',
    config
  )
}

/**
 * Taint a specific API key value
 * 
 * SECURITY: Prevents individual API key strings from crossing
 * the server/client boundary.
 */
export function taintApiKey(key: string, keyName: string): void {
  if (!key) return
  
  experimental_taintUniqueValue(
    `The ${keyName} API key is server-only and MUST NOT be sent to the client. ` +
    'Use Server Actions for operations requiring this key.',
    globalThis,
    key
  )
}

/**
 * Taint user PII data
 * 
 * SECURITY: Prevents raw PII from being exposed in client components.
 * Always use sanitizeUserForClient() instead.
 */
export function taintUserPII(user: UserPII): void {
  experimental_taintObjectReference(
    'User PII (Personally Identifiable Information) MUST NOT be sent to the client ' +
    'without proper sanitization. Use sanitizeUserForClient() to create a safe version.',
    user
  )
}

/**
 * Taint AI response data
 * 
 * SECURITY: AI responses may contain sensitive compliance findings,
 * internal system details, or PII extracted from documents.
 */
export function taintAIResponse(response: TaintedAIResponse): void {
  experimental_taintObjectReference(
    'AI analysis response contains sensitive compliance findings that may include PII ' +
    'or internal system details. Use sanitizeAnalysisForClient() before sending to UI.',
    response
  )
}

/**
 * Taint user credentials
 * 
 * SECURITY: Access tokens and refresh tokens should never reach the client
 * through Server Components or Server Actions.
 */
export function taintCredentials(credentials: UserCredentials): void {
  experimental_taintObjectReference(
    'User credentials (access tokens, refresh tokens) MUST NOT be sent to the client. ' +
    'The browser-side Supabase client handles auth tokens automatically.',
    credentials
  )
  
  // Also taint the individual tokens
  experimental_taintUniqueValue(
    'Access token must not be exposed to client components.',
    globalThis,
    credentials.accessToken
  )
  
  experimental_taintUniqueValue(
    'Refresh token must not be exposed to client components.',
    globalThis,
    credentials.refreshToken
  )
}

// ============================================================================
// Safe Data Extraction Functions
// ============================================================================

/**
 * Create a safe user object for client components
 * 
 * Removes all PII except what's needed for UI display.
 */
export function sanitizeUserForClient(user: UserPII): {
  id: string
  displayName: string
  avatarInitials: string
} {
  return {
    id: user.id,
    displayName: user.fullName || maskEmail(user.email),
    avatarInitials: getInitials(user.fullName || user.email)
  }
}

/**
 * Create safe analysis data for client components
 */
export function sanitizeAnalysisForClient(analysis: {
  riskLevel: string
  complianceScore: number
  findings: Array<{ severity: string }>
  framework: string
  analyzedAt: string
}): {
  riskLevel: string
  complianceScore: number
  findingsCount: number
  criticalCount: number
  highCount: number
  framework: string
  analyzedAt: string
} {
  return {
    riskLevel: analysis.riskLevel,
    complianceScore: analysis.complianceScore,
    findingsCount: analysis.findings.length,
    criticalCount: analysis.findings.filter(f => f.severity === 'critical').length,
    highCount: analysis.findings.filter(f => f.severity === 'high').length,
    framework: analysis.framework,
    analyzedAt: analysis.analyzedAt
  }
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Mask an email address for display
 * 
 * Example: john.doe@example.com -> j***e@e***e.com
 */
export function maskEmail(email: string): string {
  if (!email || !email.includes('@')) return '***'
  
  const [localPart, domain] = email.split('@')
  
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
 * Get initials from name or email
 */
export function getInitials(value: string): string {
  if (!value) return 'U'
  
  // If it's an email, use first two characters
  if (value.includes('@')) {
    return value.substring(0, 2).toUpperCase()
  }
  
  // Otherwise, get initials from name
  const parts = value.split(' ').filter(Boolean)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return value.substring(0, 2).toUpperCase()
}

/**
 * Mask any sensitive string value
 * 
 * Shows only first and last 4 characters
 */
export function maskSensitiveValue(value: string): string {
  if (!value || value.length <= 8) {
    return '********'
  }
  return `${value.slice(0, 4)}${'*'.repeat(Math.min(value.length - 8, 20))}${value.slice(-4)}`
}

/**
 * Redact all potential PII from a string
 * 
 * Useful for logging and error messages
 */
export function redactPII(text: string): string {
  return text
    // Email addresses
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[EMAIL REDACTED]')
    // Phone numbers (various formats)
    .replace(/(\+?1[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/g, '[PHONE REDACTED]')
    // Social Security Numbers
    .replace(/\d{3}[-.\s]?\d{2}[-.\s]?\d{4}/g, '[SSN REDACTED]')
    // Credit card numbers (basic pattern)
    .replace(/\d{4}[-.\s]?\d{4}[-.\s]?\d{4}[-.\s]?\d{4}/g, '[CARD REDACTED]')
    // IP addresses
    .replace(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/g, '[IP REDACTED]')
}

// ============================================================================
// Environment Protection
// ============================================================================

/**
 * Initialize taint protection for environment variables
 * 
 * Call this early in server initialization to protect all sensitive env vars.
 */
export function initializeEnvironmentProtection(): void {
  // Protect OpenAI API key
  if (process.env.OPENAI_API_KEY) {
    taintApiKey(process.env.OPENAI_API_KEY, 'OPENAI_API_KEY')
  }
  
  // Protect Supabase service role key
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    taintApiKey(process.env.SUPABASE_SERVICE_ROLE_KEY, 'SUPABASE_SERVICE_ROLE_KEY')
  }
  
  // Protect any database URL
  if (process.env.DATABASE_URL) {
    taintApiKey(process.env.DATABASE_URL, 'DATABASE_URL')
  }
}

// Auto-initialize protection when module is imported on server
if (typeof window === 'undefined') {
  initializeEnvironmentProtection()
}
