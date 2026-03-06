import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  let companyName = ''
  let userInitials = 'U'

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_name, full_name')
    .eq('user_id', user.id)
    .single()

  if (profile) {
    companyName = profile.company_name || ''
    const nameParts = (profile.full_name || '').split(' ')
    userInitials = nameParts.length >= 2
      ? `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase()
      : (profile.full_name || 'U')[0].toUpperCase()
  } else {
    userInitials = (user.email || 'U')[0].toUpperCase()
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0f1e]">
      <Navbar companyName={companyName} userInitials={userInitials} />
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  )
}
