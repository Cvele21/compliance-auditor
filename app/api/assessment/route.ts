import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { calculateScore } from '@/lib/assessment/cmmc-questions'

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { answers, assessmentId } = await req.json()
    const score = calculateScore(answers)

    if (assessmentId) {
      const { data, error } = await supabase
        .from('assessments')
        .update({ answers, score, status: 'completed', completed_at: new Date().toISOString() })
        .eq('id', assessmentId)
        .eq('user_id', user.id)
        .select()
        .single()

      if (error) throw error
      return NextResponse.json({ assessment: data, score })
    }

    const { data, error } = await supabase
      .from('assessments')
      .insert({ user_id: user.id, answers, score, status: 'completed', completed_at: new Date().toISOString() })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ assessment: data, score })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to save assessment' }, { status: 500 })
  }
}

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from('assessments')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ assessments: data })
}
