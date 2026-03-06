import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendDocumentReadyEmail } from '@/lib/email/send'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { assessmentId, type = 'SSP' } = await request.json()

    const { data: doc, error } = await supabase
      .from('documents')
      .insert({
        user_id: user.id,
        type,
        assessment_id: assessmentId,
        generated_at: new Date().toISOString(),
        download_count: 0,
        status: 'draft',
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('user_id', user.id)
      .single()

    if (user.email && profile?.full_name) {
      try {
        await sendDocumentReadyEmail(user.email, profile.full_name, type)
      } catch {}
    }

    return NextResponse.json({ document: doc })
  } catch (error) {
    console.error('Document generation error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
