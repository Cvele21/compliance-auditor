'use client'

import { useAuth } from '@/components/layout/auth-provider'
import { Navbar } from '@/components/layout/navbar'
import { LoadingSpinner } from '@/components/layout/loading-spinner'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { loading, profile } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && profile?.role !== 'admin') {
      router.push('/dashboard')
    }
  }, [loading, profile, router])

  if (loading) {
    return <LoadingSpinner />
  }

  if (profile?.role !== 'admin') {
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
