'use client'

import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { useAuth } from '@/components/providers/auth-provider'
import { FullPageSpinner } from '@/components/ui/spinner'

export default function AssessmentLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth()

  if (loading) return <FullPageSpinner />

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
      <Footer />
    </div>
  )
}
