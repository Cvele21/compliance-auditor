import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const { answers, status, score } = body

    const { data: existing } = await supabase
      .from('assessments')
      .select('id')
      .eq('user_id', user.id)
      .eq('status', 'draft')
      .single()

    const payload = {
      user_id: user.id,
      answers,
      status,
      score: score ?? null,
      updated_at: new Date().toISOString(),
      ...(status === 'completed' ? { completed_at: new Date().toISOString() } : {}),
    }

    let result
    if (existing) {
      result = await supabase
        .from('assessments')
        .update(payload)
        .eq('id', existing.id)
        .select()
        .single()
    } else {
      result = await supabase
        .from('assessments')
        .insert({ ...payload, created_at: new Date().toISOString() })
        .select()
        .single()
    }

    if (result.error) throw result.error

    return NextResponse.json({ success: true, assessment: result.data })
  } catch (error) {
    console.error('Assessment API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data, error } = await supabase
      .from('assessments')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) throw error
    return NextResponse.json({ assessments: data })
  } catch (error) {
    console.error('Assessment GET error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
