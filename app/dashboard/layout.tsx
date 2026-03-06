'use client'

import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { LoadingSpinner } from '@/components/layout/loading-spinner'
import { useAuth } from '@/lib/supabase/auth-provider'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth()

  if (loading) return <LoadingSpinner />

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
