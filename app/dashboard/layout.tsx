'use client'

import { useAuth } from '@/components/layout/auth-provider'
import { Navbar } from '@/components/layout/navbar'
import { LoadingSpinner } from '@/components/layout/loading-spinner'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}
