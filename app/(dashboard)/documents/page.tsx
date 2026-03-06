import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { DocumentsClient } from './documents-client'

export default async function DocumentsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, company_name')
    .eq('user_id', user.id)
    .single()

  const { data: assessment } = await supabase
    .from('assessments')
    .select('id, answers, status, score, completed_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  const { data: generatedDocs } = await supabase
    .from('documents_generated')
    .select('*')
    .eq('user_id', user.id)
    .order('generated_at', { ascending: false })

  return (
    <DocumentsClient
      userId={user.id}
      profile={profile}
      assessment={assessment}
      generatedDocs={generatedDocs || []}
    />
  )
}
