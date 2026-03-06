'use client'

import { useAuth } from '@/components/layout/auth-provider'
import { DashboardNav } from '@/components/layout/dashboard-nav'
import { FullPageLoader } from '@/components/layout/loading-spinner'

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth()

  if (loading) return <FullPageLoader />

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
    </div>
  )
}
