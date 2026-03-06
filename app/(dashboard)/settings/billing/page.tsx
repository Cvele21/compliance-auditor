import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { BillingClient } from './billing-client'

export default async function BillingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const { data: assessments } = await supabase
    .from('assessments')
    .select('id')
    .eq('user_id', user.id)

  const { data: documents } = await supabase
    .from('documents_generated')
    .select('id')
    .eq('user_id', user.id)

  return (
    <BillingClient
      subscription={subscription}
      assessmentCount={assessments?.length ?? 0}
      documentCount={documents?.length ?? 0}
    />
  )
}
