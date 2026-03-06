'use client'

import { Navbar } from '@/components/layout/navbar'
import { LoadingSpinner } from '@/components/layout/loading-spinner'
import { useAuth } from '@/lib/supabase/auth-provider'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { loading, profile } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && (!profile || profile.role !== 'admin')) {
      router.push('/dashboard')
    }
  }, [loading, profile, router])

  if (loading) return <LoadingSpinner />
  if (!profile || profile.role !== 'admin') return <LoadingSpinner />

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  )
}
