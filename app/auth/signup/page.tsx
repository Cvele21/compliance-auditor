'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Shield, Loader2, Mail, Lock, User, Building2 } from 'lucide-react'

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    companyName: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }))
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      toast({ title: 'Passwords do not match', variant: 'destructive' })
      return
    }
    if (formData.password.length < 8) {
      toast({ title: 'Password too short', description: 'Must be at least 8 characters.', variant: 'destructive' })
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: formData.fullName,
            company_name: formData.companyName,
          },
        },
      })

      if (error) {
        toast({ title: 'Sign Up Failed', description: error.message, variant: 'destructive' })
        return
      }

      if (data.user) {
        await supabase.from('profiles').upsert({
          user_id: data.user.id,
          full_name: formData.fullName,
          company_name: formData.companyName,
        })
      }

      toast({
        title: 'Account created!',
        description: 'Check your email to verify your account, then sign in.',
      })

      router.push('/auth/login')
    } catch {
      toast({ title: 'Error', description: 'An unexpected error occurred.', variant: 'destructive' })
    } finally {
      setIsLoading(false)
    }
  }

  const inputClass = "border text-white placeholder:text-slate-600"
  const inputStyle = { backgroundColor: '#0a0f1e', borderColor: 'rgba(255,255,255,0.1)' }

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
        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
          Start your CMMC compliance journey today
        </p>
      </div>

      <form onSubmit={handleSignUp} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#64748b' }} />
              <Input
                type="text"
                placeholder="Jane Smith"
                value={formData.fullName}
                onChange={handleChange('fullName')}
                required
                disabled={isLoading}
                className={`pl-9 ${inputClass}`}
                style={inputStyle}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Company Name</Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#64748b' }} />
              <Input
                type="text"
                placeholder="Acme Defense LLC"
                value={formData.companyName}
                onChange={handleChange('companyName')}
                required
                disabled={isLoading}
                className={`pl-9 ${inputClass}`}
                style={inputStyle}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Email address</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#64748b' }} />
            <Input
              type="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange('email')}
              required
              disabled={isLoading}
              className={`pl-10 ${inputClass}`}
              style={inputStyle}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#64748b' }} />
            <Input
              type="password"
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={handleChange('password')}
              required
              disabled={isLoading}
              className={`pl-10 ${inputClass}`}
              style={inputStyle}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Confirm Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#64748b' }} />
            <Input
              type="password"
              placeholder="Repeat your password"
              value={formData.confirmPassword}
              onChange={handleChange('confirmPassword')}
              required
              disabled={isLoading}
              className={`pl-10 ${inputClass}`}
              style={inputStyle}
            />
          </div>
        </div>

        <Button
          type="submit"
          className="w-full font-semibold h-11 mt-2"
          style={{ backgroundColor: '#0066ff' }}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            'Create Account'
          )}
        </Button>
      </form>

      <p className="text-center text-sm mt-6" style={{ color: '#64748b' }}>
        Already have an account?{' '}
        <Link href="/auth/login" className="font-medium hover:underline" style={{ color: '#0066ff' }}>
          Sign in
        </Link>
      </p>

      <div className="mt-6 pt-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-xs" style={{ color: '#475569' }}>
          By creating an account, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  )
}
