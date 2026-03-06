import Link from 'next/link'
import { Shield } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-electric-500/10 rounded-2xl flex items-center justify-center">
            <Shield className="w-8 h-8 text-electric-500" />
          </div>
        </div>
        <h1 className="text-6xl font-bold text-white mb-2">404</h1>
        <p className="text-muted-foreground text-lg mb-8">Page not found</p>
        <Link
          href="/dashboard"
          className="bg-electric-500 hover:bg-electric-600 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}
