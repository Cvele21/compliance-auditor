import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#003087]/5 to-background p-4">
      <div className="text-center">
        <div className="flex justify-center mb-8">
          <div className="h-20 w-20 rounded-full bg-[#003087]/10 flex items-center justify-center">
            <Shield className="h-10 w-10 text-[#003087]" />
          </div>
        </div>
        
        <h1 className="text-6xl font-bold text-[#003087] mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          This incident has been logged.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild className="bg-[#003087] hover:bg-[#003087]/90">
            <Link href="/dashboard">
              <Home className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
