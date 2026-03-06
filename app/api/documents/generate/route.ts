import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { CONTROL_FAMILIES, type AssessmentAnswer } from '@/lib/types/assessment'

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { assessmentId, companyName, ownerName, answers, score } = await req.json()

    // Generate SSP document record
    const { data: sspDoc, error: sspError } = await supabase
      .from('ssp_documents')
      .insert({
        user_id: user.id,
        assessment_id: assessmentId,
        type: 'SSP',
        status: 'final',
        generated_at: new Date().toISOString(),
        download_count: 0,
        metadata: {
          company_name: companyName,
          owner_name: ownerName,
          score,
          generated_by: 'Veridat',
        },
      })
      .select('id')
      .single()

    if (sspError) throw sspError

    // Generate POA&M document record
    const gaps = getGapControls(answers)
    const { error: poamError } = await supabase
      .from('ssp_documents')
      .insert({
        user_id: user.id,
        assessment_id: assessmentId,
        type: 'POAM',
        status: 'final',
        generated_at: new Date().toISOString(),
        download_count: 0,
        metadata: {
          company_name: companyName,
          owner_name: ownerName,
          score,
          gap_count: gaps.length,
          generated_by: 'Veridat',
        },
      })

    if (poamError) throw poamError

    return NextResponse.json({ success: true, sspDocId: sspDoc.id })
  } catch (err) {
    console.error('Document generation error:', err)
    return NextResponse.json(
      { error: 'Failed to generate documents' },
      { status: 500 }
    )
  }
}

function getGapControls(answers: Record<string, AssessmentAnswer>) {
  const gaps: { controlId: string; questionText: string; familyName: string }[] = []

  CONTROL_FAMILIES.forEach(family => {
    family.questions.forEach(question => {
      const answer = answers[question.id]
      if (answer?.value === 'no' || answer?.value === 'partial') {
        gaps.push({
          controlId: question.controlId,
          questionText: question.text,
          familyName: family.name,
        })
      }
    })
  })

  return gaps
}
