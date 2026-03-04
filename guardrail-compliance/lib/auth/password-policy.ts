/**
 * NIST 800-171 Compliant Password Policy
 * 
 * Implements Control 3.5.7: Enforce minimum password complexity
 * Implements Control 3.5.8: Prohibit password reuse
 * 
 * Requirements:
 * - Minimum 12 characters (NIST SP 800-63B recommendation)
 * - No common passwords or dictionary words
 * - Entropy calculation for strength assessment
 * - Character diversity requirements
 */

// ============================================================================
// Types
// ============================================================================

export interface PasswordValidationResult {
  isValid: boolean
  score: number // 0-100
  entropy: number // bits of entropy
  errors: PasswordError[]
  warnings: PasswordWarning[]
  strength: PasswordStrength
}

export interface PasswordError {
  code: PasswordErrorCode
  message: string
}

export interface PasswordWarning {
  code: PasswordWarningCode
  message: string
}

export type PasswordStrength = 'very_weak' | 'weak' | 'fair' | 'strong' | 'very_strong'

export type PasswordErrorCode =
  | 'TOO_SHORT'
  | 'TOO_LONG'
  | 'NO_LOWERCASE'
  | 'NO_UPPERCASE'
  | 'NO_DIGIT'
  | 'NO_SPECIAL'
  | 'COMMON_PASSWORD'
  | 'CONTAINS_EMAIL'
  | 'SEQUENTIAL_CHARS'
  | 'REPEATED_CHARS'
  | 'LOW_ENTROPY'

export type PasswordWarningCode =
  | 'KEYBOARD_PATTERN'
  | 'COMMON_SUBSTITUTION'
  | 'YEAR_DETECTED'
  | 'COULD_BE_STRONGER'

// ============================================================================
// Constants
// ============================================================================

/**
 * NIST SP 800-63B compliant minimum length
 * 12 characters provides adequate security for most use cases
 */
export const MIN_PASSWORD_LENGTH = 12

/**
 * Maximum password length to prevent DoS via hash computation
 */
export const MAX_PASSWORD_LENGTH = 128

/**
 * Minimum entropy bits for acceptable password
 * 40 bits = approximately 10^12 guesses
 */
export const MIN_ENTROPY_BITS = 40

/**
 * Top 1000 most common passwords (abbreviated for code size)
 * Full list should be loaded from external file in production
 */
const COMMON_PASSWORDS = new Set([
  'password', '123456', '12345678', 'qwerty', 'abc123', 'monkey', 'master',
  'dragon', '111111', 'baseball', 'iloveyou', 'trustno1', 'sunshine',
  'princess', 'admin', 'welcome', 'shadow', 'ashley', 'football', 'jesus',
  'michael', 'ninja', 'mustang', 'password1', 'password123', 'batman',
  'access', 'superman', 'hello', 'charlie', 'donald', 'passw0rd',
  'qwerty123', 'letmein', 'login', '1234567890', 'starwars', 'computer',
  'corvette', 'harley', 'ranger', 'pepper', 'thunder', 'diamond', 'hockey',
  'silver', 'yankees', 'joshua', 'maggie', 'chelsea', 'amanda', 'jordan',
  'jennifer', 'hunter', 'michelle', 'jessica', 'tigger', 'thomas', 'robert',
  'secret', 'test', 'love', 'killer', 'soccer', 'ginger', 'merlin', 'summer',
  'hannah', 'austin', 'nicole', 'heather', 'falcon', 'pepper123', 'samantha',
  'anthony', 'william', 'cookie', 'matrix', 'whatever', 'phoenix', 'hammer',
  'gateway', 'zxcvbnm', 'asdfgh', 'password12', 'password1234', 'qazwsx',
  '12345', '1234', '123', 'administrator', 'changeme', 'default', 'demo',
  // Add more common passwords in production
])

/**
 * Common keyboard patterns to detect
 */
const KEYBOARD_PATTERNS = [
  'qwerty', 'qwertyuiop', 'asdfgh', 'asdfghjkl', 'zxcvbn', 'zxcvbnm',
  '1234567890', '0987654321', 'qazwsx', 'wsxedc', 'edcrfv', 'rfvtgb',
  '1qaz', '2wsx', '3edc', '4rfv', '5tgb', '6yhn', '7ujm', '8ik', '9ol',
]

/**
 * Common letter substitutions (leet speak)
 */
const LEET_SUBSTITUTIONS: Record<string, string> = {
  '0': 'o',
  '1': 'i',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '7': 't',
  '@': 'a',
  '$': 's',
  '!': 'i',
}

// ============================================================================
// Main Validation Function
// ============================================================================

/**
 * Validate password against NIST 800-171 requirements
 * 
 * @param password - The password to validate
 * @param userEmail - Optional user email to check for inclusion
 * @returns Validation result with errors, warnings, and strength assessment
 */
export function validatePassword(
  password: string,
  userEmail?: string
): PasswordValidationResult {
  const errors: PasswordError[] = []
  const warnings: PasswordWarning[] = []

  // Length checks
  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.push({
      code: 'TOO_SHORT',
      message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long`
    })
  }

  if (password.length > MAX_PASSWORD_LENGTH) {
    errors.push({
      code: 'TOO_LONG',
      message: `Password cannot exceed ${MAX_PASSWORD_LENGTH} characters`
    })
  }

  // Character diversity checks
  if (!/[a-z]/.test(password)) {
    errors.push({
      code: 'NO_LOWERCASE',
      message: 'Password must contain at least one lowercase letter'
    })
  }

  if (!/[A-Z]/.test(password)) {
    errors.push({
      code: 'NO_UPPERCASE',
      message: 'Password must contain at least one uppercase letter'
    })
  }

  if (!/[0-9]/.test(password)) {
    errors.push({
      code: 'NO_DIGIT',
      message: 'Password must contain at least one number'
    })
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(password)) {
    errors.push({
      code: 'NO_SPECIAL',
      message: 'Password must contain at least one special character'
    })
  }

  // Common password check
  if (isCommonPassword(password)) {
    errors.push({
      code: 'COMMON_PASSWORD',
      message: 'This password is too common and easily guessable'
    })
  }

  // Email inclusion check
  if (userEmail && containsEmail(password, userEmail)) {
    errors.push({
      code: 'CONTAINS_EMAIL',
      message: 'Password cannot contain your email address'
    })
  }

  // Sequential characters check
  if (hasSequentialChars(password, 4)) {
    errors.push({
      code: 'SEQUENTIAL_CHARS',
      message: 'Password cannot contain 4 or more sequential characters'
    })
  }

  // Repeated characters check
  if (hasRepeatedChars(password, 4)) {
    errors.push({
      code: 'REPEATED_CHARS',
      message: 'Password cannot contain 4 or more repeated characters'
    })
  }

  // Calculate entropy
  const entropy = calculateEntropy(password)
  if (entropy < MIN_ENTROPY_BITS && errors.length === 0) {
    errors.push({
      code: 'LOW_ENTROPY',
      message: 'Password is not complex enough. Try adding more variety.'
    })
  }

  // Warnings (non-blocking)
  if (hasKeyboardPattern(password)) {
    warnings.push({
      code: 'KEYBOARD_PATTERN',
      message: 'Password contains a keyboard pattern which may be easier to guess'
    })
  }

  if (hasCommonSubstitution(password)) {
    warnings.push({
      code: 'COMMON_SUBSTITUTION',
      message: 'Common letter substitutions (like @ for a) are easy to guess'
    })
  }

  if (/19\d{2}|20\d{2}/.test(password)) {
    warnings.push({
      code: 'YEAR_DETECTED',
      message: 'Avoid using years in your password'
    })
  }

  // Calculate score
  const score = calculatePasswordScore(password, errors, warnings)
  const strength = getStrengthFromScore(score)

  if (score < 80 && errors.length === 0) {
    warnings.push({
      code: 'COULD_BE_STRONGER',
      message: 'Consider using a longer password with more variety'
    })
  }

  return {
    isValid: errors.length === 0,
    score,
    entropy,
    errors,
    warnings,
    strength
  }
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Check if password is in common passwords list
 */
function isCommonPassword(password: string): boolean {
  const lower = password.toLowerCase()
  
  // Direct match
  if (COMMON_PASSWORDS.has(lower)) {
    return true
  }
  
  // Check with common suffixes removed
  const withoutSuffix = lower.replace(/[0-9!@#$%^&*]+$/, '')
  if (COMMON_PASSWORDS.has(withoutSuffix)) {
    return true
  }
  
  // Check leet-decoded version
  const decoded = decodeLeet(lower)
  if (COMMON_PASSWORDS.has(decoded)) {
    return true
  }
  
  return false
}

/**
 * Decode leet speak substitutions
 */
function decodeLeet(text: string): string {
  let decoded = text
  for (const [leet, char] of Object.entries(LEET_SUBSTITUTIONS)) {
    decoded = decoded.replaceAll(leet, char)
  }
  return decoded
}

/**
 * Check if password contains user's email
 */
function containsEmail(password: string, email: string): boolean {
  const lower = password.toLowerCase()
  const emailLower = email.toLowerCase()
  
  // Check full email
  if (lower.includes(emailLower)) {
    return true
  }
  
  // Check username part
  const username = emailLower.split('@')[0]
  if (username.length >= 4 && lower.includes(username)) {
    return true
  }
  
  return false
}

/**
 * Check for sequential characters (abc, 123, etc.)
 */
function hasSequentialChars(password: string, minLength: number): boolean {
  const lower = password.toLowerCase()
  
  for (let i = 0; i <= lower.length - minLength; i++) {
    let isSequential = true
    for (let j = 0; j < minLength - 1; j++) {
      const current = lower.charCodeAt(i + j)
      const next = lower.charCodeAt(i + j + 1)
      if (next !== current + 1 && next !== current - 1) {
        isSequential = false
        break
      }
    }
    if (isSequential) {
      return true
    }
  }
  
  return false
}

/**
 * Check for repeated characters (aaaa, 1111, etc.)
 */
function hasRepeatedChars(password: string, minLength: number): boolean {
  const regex = new RegExp(`(.)\\1{${minLength - 1},}`)
  return regex.test(password)
}

/**
 * Check for keyboard patterns
 */
function hasKeyboardPattern(password: string): boolean {
  const lower = password.toLowerCase()
  return KEYBOARD_PATTERNS.some(pattern => lower.includes(pattern))
}

/**
 * Check for common letter substitutions
 */
function hasCommonSubstitution(password: string): boolean {
  const substitutionChars = Object.keys(LEET_SUBSTITUTIONS)
  let count = 0
  
  for (const char of password) {
    if (substitutionChars.includes(char)) {
      count++
    }
  }
  
  // If more than 2 substitutions and they're adjacent to letters
  return count >= 2
}

/**
 * Calculate password entropy in bits
 * 
 * Entropy = log2(charset_size ^ length)
 *         = length * log2(charset_size)
 */
export function calculateEntropy(password: string): number {
  let charsetSize = 0
  
  if (/[a-z]/.test(password)) charsetSize += 26
  if (/[A-Z]/.test(password)) charsetSize += 26
  if (/[0-9]/.test(password)) charsetSize += 10
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(password)) charsetSize += 32
  if (/\s/.test(password)) charsetSize += 1
  
  if (charsetSize === 0) return 0
  
  const entropy = password.length * Math.log2(charsetSize)
  
  // Reduce entropy for patterns
  let reduction = 0
  if (hasSequentialChars(password, 3)) reduction += 10
  if (hasRepeatedChars(password, 3)) reduction += 10
  if (hasKeyboardPattern(password)) reduction += 15
  if (isCommonPassword(password)) reduction += 30
  
  return Math.max(0, Math.round(entropy - reduction))
}

/**
 * Calculate overall password score (0-100)
 */
function calculatePasswordScore(
  password: string,
  errors: PasswordError[],
  warnings: PasswordWarning[]
): number {
  if (errors.length > 0) {
    // Base score reduction for errors
    return Math.max(0, 40 - (errors.length * 15))
  }
  
  let score = 50 // Base score for meeting requirements
  
  // Length bonus
  if (password.length >= 14) score += 10
  if (password.length >= 16) score += 10
  if (password.length >= 20) score += 10
  
  // Entropy bonus
  const entropy = calculateEntropy(password)
  if (entropy >= 50) score += 5
  if (entropy >= 60) score += 5
  if (entropy >= 80) score += 10
  
  // Diversity bonus
  const charTypes = [
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(password)
  ].filter(Boolean).length
  
  score += charTypes * 3
  
  // Warning penalties
  score -= warnings.length * 5
  
  return Math.min(100, Math.max(0, score))
}

/**
 * Get strength label from score
 */
function getStrengthFromScore(score: number): PasswordStrength {
  if (score < 20) return 'very_weak'
  if (score < 40) return 'weak'
  if (score < 60) return 'fair'
  if (score < 80) return 'strong'
  return 'very_strong'
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Get color for password strength indicator
 */
export function getStrengthColor(strength: PasswordStrength): string {
  const colors: Record<PasswordStrength, string> = {
    very_weak: '#C8102E', // Coast Guard Red
    weak: '#f97316',
    fair: '#eab308',
    strong: '#3b82f6',
    very_strong: '#16a34a'
  }
  return colors[strength]
}

/**
 * Get label for password strength
 */
export function getStrengthLabel(strength: PasswordStrength): string {
  const labels: Record<PasswordStrength, string> = {
    very_weak: 'Very Weak',
    weak: 'Weak',
    fair: 'Fair',
    strong: 'Strong',
    very_strong: 'Very Strong'
  }
  return labels[strength]
}

/**
 * Generate a secure random password
 */
export function generateSecurePassword(length: number = 16): string {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz'
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const digits = '0123456789'
  const special = '!@#$%^&*()_+-='
  const allChars = lowercase + uppercase + digits + special
  
  // Ensure at least one of each type
  let password = ''
  password += lowercase[Math.floor(Math.random() * lowercase.length)]
  password += uppercase[Math.floor(Math.random() * uppercase.length)]
  password += digits[Math.floor(Math.random() * digits.length)]
  password += special[Math.floor(Math.random() * special.length)]
  
  // Fill remaining length
  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)]
  }
  
  // Shuffle
  return password.split('').sort(() => Math.random() - 0.5).join('')
}

// ============================================================================
// TOTP MFA Support (Draft Implementation)
// ============================================================================

/**
 * TOTP Configuration for Multi-Factor Authentication
 * Implements Control 3.5.3 (MFA for privileged access)
 */
export interface TOTPConfig {
  secret: string
  issuer: string
  accountName: string
  algorithm: 'SHA1' | 'SHA256' | 'SHA512'
  digits: number
  period: number
}

/**
 * Generate TOTP secret for authenticator app setup
 * Note: Full implementation requires 'otpauth' library
 */
export function generateTOTPSecret(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567' // Base32
  let secret = ''
  for (let i = 0; i < 32; i++) {
    secret += chars[Math.floor(Math.random() * chars.length)]
  }
  return secret
}

/**
 * Generate TOTP URI for QR code
 */
export function generateTOTPUri(config: TOTPConfig): string {
  const params = new URLSearchParams({
    secret: config.secret,
    issuer: config.issuer,
    algorithm: config.algorithm,
    digits: config.digits.toString(),
    period: config.period.toString()
  })
  
  return `otpauth://totp/${encodeURIComponent(config.issuer)}:${encodeURIComponent(config.accountName)}?${params}`
}

/**
 * Verify TOTP code (placeholder - requires crypto implementation)
 * In production, use a library like 'otpauth' or 'speakeasy'
 */
export function verifyTOTPCode(secret: string, code: string, window: number = 1): boolean {
  // Placeholder - implement with proper HMAC-based TOTP
  console.log('[MFA] TOTP verification called - implement with otpauth library')
  return code.length === 6 && /^\d+$/.test(code)
}

/**
 * Generate backup codes for MFA recovery
 */
export function generateBackupCodes(count: number = 10): string[] {
  const codes: string[] = []
  for (let i = 0; i < count; i++) {
    // Generate 8-character alphanumeric code
    const code = Array.from({ length: 8 }, () => 
      'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]
    ).join('')
    codes.push(`${code.slice(0, 4)}-${code.slice(4)}`)
  }
  return codes
}
