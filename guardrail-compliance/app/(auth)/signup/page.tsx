'use client'

/**
 * Sign Up Page
 * 
 * NIST 800-171 Controls:
 * - Control 3.5.7: Enforce minimum password complexity
 * - Control 3.5.8: Prohibit password reuse (handled by Supabase)
 * 
 * Uses lib/auth/password-policy.ts for NIST-compliant validation
 */

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  Shield, 
  AlertCircle, 
  Loader2, 
  CheckCircle2, 
  XCircle,
  Eye,
  EyeOff,
  Info
} from 'lucide-react'
import { 
  validatePassword, 
  getStrengthColor, 
  getStrengthLabel,
  MIN_PASSWORD_LENGTH,
  type PasswordValidationResult 
} from '@/lib/auth/password-policy'

export default function SignupPage() {
  const router = useRouter()
  
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState(false)

  // Real-time password validation
  const passwordValidation: PasswordValidationResult = useMemo(() => {
    if (!password) {
      return {
        isValid: false,
        score: 0,
        entropy: 0,
        errors: [],
        warnings: [],
        strength: 'very_weak' as const
      }
    }
    return validatePassword(password, email)
  }, [password, email])

  // Check if passwords match
  const passwordsMatch = password === confirmPassword && confirmPassword.length > 0

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    // Validate password using NIST-compliant policy
    if (!passwordValidation.isValid) {
      const firstError = passwordValidation.errors[0]
      setError(firstError?.message || 'Password does not meet security requirements')
      setLoading(false)
      return
    }

    try {
      const supabase = createClient()
      
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) {
        setError(error.message)
        return
      }

      setSuccess(true)
    } catch {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  // Mark password as touched when user starts typing
  useEffect(() => {
    if (password.length > 0 && !touched) {
      setTouched(true)
    }
  }, [password, touched])

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#003087]/5 to-background p-4">
        <Card className="w-full max-w-md border-2">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-green-600 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-green-600">
              Check Your Email
            </CardTitle>
            <CardDescription className="text-base">
              We&apos;ve sent a confirmation link to <strong>{email}</strong>.
              Please check your email and click the link to verify your account.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button 
              onClick={() => router.push('/login')}
              className="w-full bg-[#003087] hover:bg-[#003087]/90"
            >
              Return to Sign In
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#003087]/5 to-background p-4">
      <Card className="w-full max-w-md border-2">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-[#003087] flex items-center justify-center">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-[#003087]">
            Create Account
          </CardTitle>
          <CardDescription>
            Register for access to Guardrail Compliance
          </CardDescription>
        </CardHeader>
        
        <form onSubmit={handleSignup}>
          <CardContent className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 text-sm text-[#C8102E] bg-red-50 rounded-md border border-red-200">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                disabled={loading}
                className="border-2 focus:border-[#003087]"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@organization.gov"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="border-2 focus:border-[#003087]"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="border-2 focus:border-[#003087] pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              {touched && password.length > 0 && (
                <div className="space-y-2 mt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Password Strength:</span>
                    <span 
                      className="font-medium"
                      style={{ color: getStrengthColor(passwordValidation.strength) }}
                    >
                      {getStrengthLabel(passwordValidation.strength)}
                    </span>
                  </div>
                  <Progress 
                    value={passwordValidation.score} 
                    className="h-2"
                    style={{ 
                      ['--progress-color' as string]: getStrengthColor(passwordValidation.strength) 
                    }}
                  />
                  <div className="text-xs text-muted-foreground">
                    Entropy: {passwordValidation.entropy} bits
                  </div>
                </div>
              )}
              
              {/* Password Requirements */}
              <div className="space-y-1 mt-2">
                <PasswordRequirement 
                  met={password.length >= MIN_PASSWORD_LENGTH} 
                  text={`At least ${MIN_PASSWORD_LENGTH} characters`}
                  touched={touched}
                />
                <PasswordRequirement 
                  met={/[a-z]/.test(password)} 
                  text="One lowercase letter"
                  touched={touched}
                />
                <PasswordRequirement 
                  met={/[A-Z]/.test(password)} 
                  text="One uppercase letter"
                  touched={touched}
                />
                <PasswordRequirement 
                  met={/[0-9]/.test(password)} 
                  text="One number"
                  touched={touched}
                />
                <PasswordRequirement 
                  met={/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(password)} 
                  text="One special character"
                  touched={touched}
                />
              </div>
              
              {/* Warnings */}
              {touched && passwordValidation.warnings.length > 0 && (
                <div className="mt-2 space-y-1">
                  {passwordValidation.warnings.map((warning, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-yellow-600">
                      <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
                      <span>{warning.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={loading}
                  className={`border-2 focus:border-[#003087] pr-10 ${
                    confirmPassword.length > 0 
                      ? passwordsMatch 
                        ? 'border-green-500' 
                        : 'border-red-500'
                      : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {confirmPassword.length > 0 && (
                <div className={`flex items-center gap-1 text-xs ${passwordsMatch ? 'text-green-600' : 'text-red-500'}`}>
                  {passwordsMatch ? (
                    <>
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Passwords match</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3 w-3" />
                      <span>Passwords do not match</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </CardContent>
          
          <CardFooter className="flex flex-col space-y-4">
            <Button 
              type="submit" 
              className="w-full bg-[#003087] hover:bg-[#003087]/90"
              disabled={loading || !passwordValidation.isValid || !passwordsMatch}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
            
            <p className="text-sm text-muted-foreground text-center">
              Already have an account?{' '}
              <Link 
                href="/login" 
                className="text-[#003087] hover:underline font-medium"
              >
                Sign in
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
      
      {/* Security Notice */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 text-xs text-muted-foreground text-center max-w-md px-4">
        <p>
          <Shield className="h-3 w-3 inline mr-1" />
          NIST 800-171 compliant password policy enforced. All activities are logged.
        </p>
      </div>
    </div>
  )
}

// Password requirement indicator component
function PasswordRequirement({ 
  met, 
  text, 
  touched 
}: { 
  met: boolean
  text: string
  touched: boolean 
}) {
  if (!touched) {
    return (
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <div className="h-3 w-3 rounded-full border border-muted-foreground/50" />
        <span>{text}</span>
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-2 text-xs ${met ? 'text-green-600' : 'text-red-500'}`}>
      {met ? (
        <CheckCircle2 className="h-3 w-3" />
      ) : (
        <XCircle className="h-3 w-3" />
      )}
      <span>{text}</span>
    </div>
  )
}
