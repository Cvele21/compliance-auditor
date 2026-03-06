'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield } from 'lucide-react'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, company_name: companyName },
      },
    })

    if (signUpError) {
      setError(signUpError.message)
      setLoading(false)
      return
    }

    if (data.user) {
      const { error: profileError } = await supabase.from('profiles').upsert({
        user_id: data.user.id,
        full_name: fullName,
        company_name: companyName,
        updated_at: new Date().toISOString(),
      })

      if (profileError) {
        console.error('Profile creation error:', profileError)
      }
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f1e] px-4 py-12">
      <Card className="w-full max-w-md bg-[#0d1526] border-[#0d1526]">
        <CardHeader className="text-center">
          <Link href="/" className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-10 w-10 text-[#0066ff]" />
            <span className="text-2xl font-bold text-white">Veridat</span>
          </Link>
          <CardTitle className="text-white">Create Account</CardTitle>
          <CardDescription className="text-[#94a3b8]">
            Get started with CMMC compliance
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-[#94a3b8]">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="John Smith"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="bg-[#0a0f1e] border-[#0d1526] text-white placeholder:text-[#94a3b8]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-[#94a3b8]">Company Name</Label>
              <Input
                id="companyName"
                type="text"
                placeholder="Acme Defense Corp"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                className="bg-[#0a0f1e] border-[#0d1526] text-white placeholder:text-[#94a3b8]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#94a3b8]">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-[#0a0f1e] border-[#0d1526] text-white placeholder:text-[#94a3b8]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#94a3b8]">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="bg-[#0a0f1e] border-[#0d1526] text-white placeholder:text-[#94a3b8]"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button
              type="submit"
              className="w-full bg-[#0066ff] hover:bg-[#0052cc]"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
            <p className="text-sm text-[#94a3b8] text-center">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-[#0066ff] hover:underline">
                Sign in
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
