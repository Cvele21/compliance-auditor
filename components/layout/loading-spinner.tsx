import { Shield } from 'lucide-react'

export function LoadingSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Shield className="h-12 w-12 text-electric animate-pulse" />
        <p className="text-sm text-muted-foreground">Loading Veridat...</p>
      </div>
    </div>
  )
}
