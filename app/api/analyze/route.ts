import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { analyzeDocument } from '@/lib/ai/analyze-document'
import type { AIProvider } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Check authentication
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { documentId, content } = await request.json()

    if (!documentId || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Verify document belongs to user
    const { data: document, error: docError } = await supabase
      .from('documents')
      .select('id, user_id')
      .eq('id', documentId)
      .single()

    if (docError || !document || document.user_id !== user.id) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 })
    }

    // Get user's preferred AI provider
    const { data: settings } = await supabase
      .from('user_settings')
      .select('preferred_ai_provider')
      .eq('user_id', user.id)
      .single()

    const provider: AIProvider = settings?.preferred_ai_provider || 'openai'

    // Perform AI analysis
    let analysisResult
    try {
      analysisResult = await analyzeDocument(content, provider)
    } catch (aiError) {
      console.error('AI analysis failed:', aiError)
      
      // Update document status to failed
      await supabase
        .from('documents')
        .update({ status: 'failed' })
        .eq('id', documentId)

      return NextResponse.json({ error: 'AI analysis failed' }, { status: 500 })
    }

    // Create analysis record
    const { data: analysis, error: analysisError } = await supabase
      .from('analyses')
      .insert({
        document_id: documentId,
        ai_provider: provider,
        overall_risk_level: analysisResult.overall_risk_level,
        summary: analysisResult.summary,
        raw_response: analysisResult,
      })
      .select()
      .single()

    if (analysisError) {
      console.error('Failed to save analysis:', analysisError)
      return NextResponse.json({ error: 'Failed to save analysis' }, { status: 500 })
    }

    // Create risk flag records
    if (analysisResult.risk_flags && analysisResult.risk_flags.length > 0) {
      const riskFlagsToInsert = analysisResult.risk_flags.map((flag) => ({
        analysis_id: analysis.id,
        category: flag.category,
        severity: flag.severity,
        title: flag.title,
        description: flag.description,
        location: flag.location,
        recommendation: flag.recommendation,
      }))

      const { error: flagsError } = await supabase
        .from('risk_flags')
        .insert(riskFlagsToInsert)

      if (flagsError) {
        console.error('Failed to save risk flags:', flagsError)
      }
    }

    // Update document status to completed
    await supabase
      .from('documents')
      .update({ status: 'completed' })
      .eq('id', documentId)

    return NextResponse.json({
      success: true,
      analysis: {
        id: analysis.id,
        overall_risk_level: analysis.overall_risk_level,
        summary: analysis.summary,
        risk_count: analysisResult.risk_flags?.length || 0,
      },
    })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
