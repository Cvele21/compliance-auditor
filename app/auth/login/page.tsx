import Link from 'next/link'
import { Shield } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-white/12 bg-[#0d1526] p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-500/50 flex items-center justify-center">
              <Shield className="h-5 w-5 text-blue-400" />
            </span>
            <div>
              <h1 className="font-bold text-xl">Veridat</h1>
              <p className="text-[#94a3b8] text-sm">by Compliance Core</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-2">Sign In</h2>
          <p className="text-[#94a3b8] mb-6">Enter your credentials to access your dashboard</p>
          <form className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#d4deff] mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@company.com"
                className="w-full px-4 py-3 rounded-lg border border-white/20 bg-[#0a0f1e] text-white placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#0066ff] focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#d4deff] mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-white/20 bg-[#0a0f1e] text-white placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#0066ff] focus:border-transparent"
              />
            </div>
            <Link
              href="/auth/reset-password"
              className="block text-sm text-[#0066ff] hover:underline mb-4"
            >
              Forgot password?
            </Link>
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold bg-[#0066ff] text-white hover:bg-[#1a7aff] transition-colors"
            >
              Sign In
            </button>
          </form>
          <p className="mt-6 text-center text-[#94a3b8] text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/auth/signup" className="text-[#0066ff] hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
