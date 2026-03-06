'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Shield, Loader2, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const { toast } = useToast()

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const supabase = createClient()

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/update-password`,
      })

      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' })
        return
      }

      setSent(true)
    } catch {
      toast({ title: 'Error', description: 'An unexpected error occurred.', variant: 'destructive' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className="rounded-xl border p-8"
      style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4"
          style={{ backgroundColor: 'rgba(0,102,255,0.15)', border: '1px solid rgba(0,102,255,0.3)' }}>
          {sent ? (
            <CheckCircle2 className="h-7 w-7 text-green-400" />
          ) : (
            <Shield className="h-7 w-7" style={{ color: '#0066ff' }} />
          )}
        </div>
        <h1 className="text-2xl font-bold text-white">
          {sent ? 'Check your email' : 'Reset your password'}
        </h1>
        <p className="text-sm mt-2" style={{ color: '#94a3b8' }}>
          {sent
            ? `We sent a password reset link to ${email}`
            : 'Enter your email and we\'ll send you a reset link'}
        </p>
      </div>

      {!sent ? (
        <form onSubmit={handleReset} className="space-y-5">
          <div className="space-y-2">
            <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Email address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#64748b' }} />
              <Input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="pl-10 border text-white placeholder:text-slate-600"
                style={{ backgroundColor: '#0a0f1e', borderColor: 'rgba(255,255,255,0.1)' }}
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full font-semibold h-11"
            style={{ backgroundColor: '#0066ff' }}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending reset link...
              </>
            ) : (
              'Send Reset Link'
            )}
          </Button>
        </form>
      ) : (
        <div className="space-y-4">
          <div
            className="rounded-lg p-4 text-sm text-center"
            style={{ backgroundColor: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', color: '#86efac' }}
          >
            Reset link sent! Check your inbox and spam folder.
          </div>
          <Button
            onClick={() => setSent(false)}
            variant="outline"
            className="w-full"
            style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#94a3b8' }}
          >
            Try a different email
          </Button>
        </div>
      )}

      <div className="mt-6 text-center">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-2 text-sm hover:underline"
          style={{ color: '#0066ff' }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
      </div>
    </div>
  )
}
