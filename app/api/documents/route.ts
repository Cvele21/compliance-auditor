import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const { type, assessmentId } = body

    const { data: document, error } = await supabase
      .from('documents_generated')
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

    if (error) throw error

    return NextResponse.json({ success: true, document })
  } catch (error) {
    console.error('Documents POST error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { documentId } = await req.json()

    const { data: doc } = await supabase
      .from('documents_generated')
      .select('download_count')
      .eq('id', documentId)
      .single()

    await supabase
      .from('documents_generated')
      .update({ download_count: (doc?.download_count ?? 0) + 1 })
      .eq('id', documentId)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Documents PATCH error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
