import 'server-only'
import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser } from './documents'
import type { Analysis, AnalysisWithFlags, RiskFlag, AIProvider, RiskLevel } from '@/types'

/**
 * Server-side analysis data access functions
 * All functions verify authentication and document ownership before executing
 */

export async function createAnalysis(params: {
  documentId: string
  aiProvider: AIProvider
  overallRiskLevel: RiskLevel
  summary: string
  rawResponse: Record<string, unknown>
}): Promise<Analysis> {
  const { supabase, user } = await getAuthenticatedUser()
  
  // Verify document belongs to user
  const { data: document, error: docError } = await supabase
    .from('documents')
    .select('id')
    .eq('id', params.documentId)
    .eq('user_id', user.id)
    .single()

  if (docError || !document) {
    throw new Error('Document not found or access denied')
  }

  const { data, error } = await supabase
    .from('analyses')
    .insert({
      document_id: params.documentId,
      ai_provider: params.aiProvider,
      overall_risk_level: params.overallRiskLevel,
      summary: params.summary,
      raw_response: params.rawResponse,
    })
    .select()
    .single()

  if (error) {
    console.error('[DAL] createAnalysis error:', error)
    throw new Error('Failed to create analysis')
  }

  return data
}

export async function createRiskFlags(
  analysisId: string,
  flags: Array<{
    category: string
    severity: RiskLevel
    title: string
    description: string
    location: string
    recommendation: string
  }>
): Promise<void> {
  const { supabase, user } = await getAuthenticatedUser()
  
  // Verify analysis belongs to user's document
  const { data: analysis, error: analysisError } = await supabase
    .from('analyses')
    .select(`
      id,
      documents!inner(user_id)
    `)
    .eq('id', analysisId)
    .single()

  if (analysisError || !analysis) {
    throw new Error('Analysis not found')
  }

  // Type assertion for the nested query result
  const doc = analysis.documents as unknown as { user_id: string }
  if (doc.user_id !== user.id) {
    throw new Error('Access denied')
  }

  if (flags.length === 0) return

  const riskFlagsToInsert = flags.map((flag) => ({
    analysis_id: analysisId,
    category: flag.category,
    severity: flag.severity,
    title: flag.title,
    description: flag.description,
    location: flag.location,
    recommendation: flag.recommendation,
  }))

  const { error } = await supabase
    .from('risk_flags')
    .insert(riskFlagsToInsert)

  if (error) {
    console.error('[DAL] createRiskFlags error:', error)
    throw new Error('Failed to save risk flags')
  }
}

export async function getAnalysisForDocument(documentId: string): Promise<AnalysisWithFlags | null> {
  const { supabase, user } = await getAuthenticatedUser()
  
  // First verify document belongs to user
  const { data: document, error: docError } = await supabase
    .from('documents')
    .select('id')
    .eq('id', documentId)
    .eq('user_id', user.id)
    .single()

  if (docError || !document) {
    throw new Error('Document not found or access denied')
  }

  const { data, error } = await supabase
    .from('analyses')
    .select(`
      *,
      risk_flags (*)
    `)
    .eq('document_id', documentId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  if (error) {
    if (error.code === 'PGRST116') {
      return null // No analysis found
    }
    console.error('[DAL] getAnalysisForDocument error:', error)
    throw new Error('Failed to fetch analysis')
  }

  return data
}

export async function deleteAnalysesForDocument(documentId: string): Promise<void> {
  const { supabase, user } = await getAuthenticatedUser()
  
  // Verify document belongs to user
  const { data: document, error: docError } = await supabase
    .from('documents')
    .select('id')
    .eq('id', documentId)
    .eq('user_id', user.id)
    .single()

  if (docError || !document) {
    throw new Error('Document not found or access denied')
  }

  // Delete analyses (will cascade to risk_flags)
  const { error } = await supabase
    .from('analyses')
    .delete()
    .eq('document_id', documentId)

  if (error) {
    console.error('[DAL] deleteAnalysesForDocument error:', error)
    throw new Error('Failed to delete analyses')
  }
}

export async function getAnalysisStatistics(): Promise<{
  totalDocuments: number
  completedAnalyses: number
  riskCounts: Record<RiskLevel, number>
}> {
  const { supabase, user } = await getAuthenticatedUser()
  
  const { data: documents, error } = await supabase
    .from('documents')
    .select(`
      id,
      status,
      analyses (
        overall_risk_level
      )
    `)
    .eq('user_id', user.id)

  if (error) {
    console.error('[DAL] getAnalysisStatistics error:', error)
    throw new Error('Failed to fetch statistics')
  }

  const totalDocuments = documents?.length || 0
  const completedAnalyses = documents?.filter(d => d.status === 'completed').length || 0
  
  const riskCounts: Record<RiskLevel, number> = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  }

  documents?.forEach(doc => {
    const analysis = doc.analyses?.[0]
    if (analysis?.overall_risk_level) {
      const level = analysis.overall_risk_level as RiskLevel
      if (level in riskCounts) {
        riskCounts[level]++
      }
    }
  })

  return { totalDocuments, completedAnalyses, riskCounts }
}
