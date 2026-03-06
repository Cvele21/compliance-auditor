import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendAssessmentCompleteEmail } from '@/lib/email/send'

export async function POST(request: Request) {
  try {
    const { score } = await request.json()
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('user_id', user.id)
      .single()

    if (user.email && profile?.full_name) {
      await sendAssessmentCompleteEmail(user.email, profile.full_name, score)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Assessment complete handler error:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
