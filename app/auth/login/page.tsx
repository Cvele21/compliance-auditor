'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Shield, Loader2, Lock, Mail } from 'lucide-react'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()

  const redirectTo = searchParams.get('redirect') || '/dashboard'

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const supabase = createClient()

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password })

      if (error) {
        toast({
          title: 'Login Failed',
          description: error.message,
          variant: 'destructive',
        })
        return
      }

      router.push(redirectTo)
      router.refresh()
    } catch {
      toast({
        title: 'Error',
        description: 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      })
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
          <Shield className="h-7 w-7" style={{ color: '#0066ff' }} />
        </div>
        <h1 className="text-2xl font-bold text-white">Welcome back</h1>
        <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
          Sign in to your Veridat account
        </p>
      </div>

      <form onSubmit={handleLogin} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium" style={{ color: '#94a3b8' }}>
            Email address
          </Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#64748b' }} />
            <Input
              id="email"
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

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-sm font-medium" style={{ color: '#94a3b8' }}>
              Password
            </Label>
            <Link
              href="/auth/reset-password"
              className="text-xs hover:underline"
              style={{ color: '#0066ff' }}
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#64748b' }} />
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
              Signing in...
            </>
          ) : (
            'Sign In'
          )}
        </Button>
      </form>

      <p className="text-center text-sm mt-6" style={{ color: '#64748b' }}>
        Don&apos;t have an account?{' '}
        <Link href="/auth/signup" className="font-medium hover:underline" style={{ color: '#0066ff' }}>
          Create account
        </Link>
      </p>

      <div className="mt-6 pt-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-xs" style={{ color: '#475569' }}>
          Veridat by{' '}
          <span className="font-semibold" style={{ color: '#94a3b8' }}>Compliance Core</span>
          {' '}· CMMC Level 2 Platform
        </p>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="rounded-xl border p-8 flex items-center justify-center h-64"
        style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
        <Loader2 className="h-8 w-8 animate-spin" style={{ color: '#0066ff' }} />
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}
