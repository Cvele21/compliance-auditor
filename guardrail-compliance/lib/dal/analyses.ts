/**
 * Data Access Layer - Analyses
 * 
 * SECURITY: All analysis operations must go through this layer.
 * Direct database calls from UI components are prohibited.
 * 
 * RLS Policy: Users can only access analyses for their own documents
 */

import { createClient } from '@/lib/supabase/server'
import { Analysis, RiskLevel, Finding, ApiResponse, ComplianceHealthMetrics } from '@/types'
import { logAuditEvent } from './audit'

/**
 * Get analysis for a specific document
 */
export async function getAnalysisByDocumentId(
  documentId: string
): Promise<ApiResponse<Analysis>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('analyses')
    .select('*')
    .eq('document_id', documentId)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: data as Analysis }
}

/**
 * Get all analyses for the authenticated user
 */
export async function getAnalyses(
  page: number = 1,
  limit: number = 10,
  riskLevel?: RiskLevel
): Promise<ApiResponse<Analysis[]>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  let query = supabase
    .from('analyses')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (riskLevel) {
    query = query.eq('risk_level', riskLevel)
  }

  const from = (page - 1) * limit
  const to = from + limit - 1
  query = query.range(from, to)

  const { data, error } = await query

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: data as Analysis[] }
}

/**
 * Create a new analysis record
 */
export async function createAnalysis(
  analysis: Omit<Analysis, 'id' | 'user_id' | 'created_at'>
): Promise<ApiResponse<Analysis>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('analyses')
    .insert({
      ...analysis,
      user_id: user.id,
      findings: analysis.findings as unknown as Record<string, unknown>[],
    })
    .select()
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  // Log analysis completion for audit trail
  await logAuditEvent({
    action: 'ANALYSIS_COMPLETE',
    resourceType: 'analysis',
    resourceId: data.id,
    details: {
      documentId: analysis.document_id,
      riskLevel: analysis.risk_level,
      complianceScore: analysis.compliance_score,
      framework: analysis.framework,
      findingsCount: analysis.findings.length
    }
  })

  return { success: true, data: data as Analysis }
}

/**
 * Get compliance health metrics for dashboard
 */
export async function getComplianceHealthMetrics(): Promise<ApiResponse<ComplianceHealthMetrics>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data: analyses, error } = await supabase
    .from('analyses')
    .select('*')
    .eq('user_id', user.id)

  if (error) {
    return { success: false, error: error.message }
  }

  if (!analyses || analyses.length === 0) {
    return {
      success: true,
      data: {
        overallScore: 0,
        documentsAnalyzed: 0,
        criticalFindings: 0,
        highFindings: 0,
        mediumFindings: 0,
        lowFindings: 0,
        complianceRate: 0,
        lastScanDate: null
      }
    }
  }

  // Calculate metrics
  const overallScore = Math.round(
    analyses.reduce((sum, a) => sum + (a.compliance_score || 0), 0) / analyses.length
  )

  // Count findings by severity
  let criticalFindings = 0
  let highFindings = 0
  let mediumFindings = 0
  let lowFindings = 0

  analyses.forEach(analysis => {
    const findings = (analysis.findings as Finding[]) || []
    findings.forEach(finding => {
      switch (finding.severity) {
        case 'critical':
          criticalFindings++
          break
        case 'high':
          highFindings++
          break
        case 'medium':
          mediumFindings++
          break
        case 'low':
          lowFindings++
          break
      }
    })
  })

  // Calculate compliance rate (documents with score >= 70)
  const compliantCount = analyses.filter(a => (a.compliance_score || 0) >= 70).length
  const complianceRate = Math.round((compliantCount / analyses.length) * 100)

  // Get last scan date
  const sortedAnalyses = [...analyses].sort(
    (a, b) => new Date(b.analyzed_at).getTime() - new Date(a.analyzed_at).getTime()
  )
  const lastScanDate = sortedAnalyses[0]?.analyzed_at || null

  return {
    success: true,
    data: {
      overallScore,
      documentsAnalyzed: analyses.length,
      criticalFindings,
      highFindings,
      mediumFindings,
      lowFindings,
      complianceRate,
      lastScanDate
    }
  }
}

/**
 * Get recent analyses for dashboard feed
 */
export async function getRecentAnalyses(limit: number = 5): Promise<ApiResponse<Analysis[]>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('analyses')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: data as Analysis[] }
}

/**
 * Get findings summary by category
 */
export async function getFindingsByCategory(): Promise<ApiResponse<Record<string, number>>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data: analyses, error } = await supabase
    .from('analyses')
    .select('findings')
    .eq('user_id', user.id)

  if (error) {
    return { success: false, error: error.message }
  }

  const categoryCount: Record<string, number> = {}

  analyses?.forEach(analysis => {
    const findings = (analysis.findings as Finding[]) || []
    findings.forEach(finding => {
      const category = finding.category || 'Uncategorized'
      categoryCount[category] = (categoryCount[category] || 0) + 1
    })
  })

  return { success: true, data: categoryCount }
}
