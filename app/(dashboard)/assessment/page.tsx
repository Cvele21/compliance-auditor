import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AssessmentWizard } from './assessment-wizard'

export const dynamic = 'force-dynamic'

export default async function AssessmentPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: existingAssessment } = await supabase
    .from('assessments')
    .select('*')
    .eq('user_id', user.id)
    .eq('status', 'draft')
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  return (
    <AssessmentWizard
      userId={user.id}
      existingAssessment={existingAssessment}
    />
  )
}
