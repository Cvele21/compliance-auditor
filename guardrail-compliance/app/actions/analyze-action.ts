'use server'

/**
 * Server Action - Document Analysis
 * 
 * SECURITY: This action invokes the AI scanner and saves results.
 * All AI responses are TAINTED to prevent client exposure.
 * 
 * Features:
 * - Retrieves document from Supabase Storage
 * - Extracts text content
 * - Runs AI compliance analysis (NIST 800-171, CMMC 2.0, etc.)
 * - Saves analysis results to database
 * - Logs all analysis events to audit_logs
 * - Returns sanitized results safe for client
 */

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/dal/auth'
import { logAuditEvent } from '@/lib/dal/audit'
import { 
  analyzeDocument as runAIAnalysis, 
  extractTextFromFile,
  sanitizeForClient,
  type SafeAnalysisResult 
} from '@/lib/dal/scanner'
import { ComplianceFramework, Finding } from '@/types'

/**
 * Analysis result type (safe for client)
 */
export interface AnalyzeResult {
  success: boolean
  analysisId?: string
  result?: SafeAnalysisResult
  error?: string
}

/**
 * Start document analysis
 * 
 * @param documentId - ID of document to analyze
 * @param framework - Compliance framework to check against
 * @returns Analysis result (sanitized for client)
 */
export async function analyzeDocumentAction(
  documentId: string,
  framework: ComplianceFramework
): Promise<AnalyzeResult> {
  try {
    // 1. Verify authentication
    const user = await requireAuth()
    const supabase = await createClient()

    // 2. Get document record
    const { data: document, error: docError } = await supabase
      .from('documents')
      .select('*')
      .eq('id', documentId)
      .eq('user_id', user.id)
      .single()

    if (docError || !document) {
      return { success: false, error: 'Document not found' }
    }

    // 3. Update status to processing
    await supabase
      .from('documents')
      .update({ status: 'processing' })
      .eq('id', documentId)

    // 4. Log analysis start
    await logAuditEvent({
      action: 'ANALYSIS_START',
      resourceType: 'document',
      resourceId: documentId,
      details: {
        fileName: document.file_name,
        framework: framework,
        startedAt: new Date().toISOString()
      }
    })

    // 5. Download file from storage
    const { data: fileData, error: downloadError } = await supabase.storage
      .from('documents')
      .download(document.storage_path)

    if (downloadError || !fileData) {
      await updateDocumentStatus(supabase, documentId, 'failed')
      await logAnalysisFailure(documentId, document.file_name, 'Failed to download file')
      return { success: false, error: 'Failed to retrieve document from storage' }
    }

    // 6. Extract text content
    let textContent: string
    try {
      const arrayBuffer = await fileData.arrayBuffer()
      textContent = await extractTextFromFile(arrayBuffer, document.file_name)
    } catch {
      await updateDocumentStatus(supabase, documentId, 'failed')
      await logAnalysisFailure(documentId, document.file_name, 'Failed to extract text content')
      return { 
        success: false, 
        error: 'Failed to extract text from document. Please ensure the file is not corrupted.' 
      }
    }

    if (!textContent || textContent.length < 50) {
      await updateDocumentStatus(supabase, documentId, 'failed')
      await logAnalysisFailure(documentId, document.file_name, 'Document content too short or empty')
      return { 
        success: false, 
        error: 'Document appears to be empty or contains insufficient text for analysis.' 
      }
    }

    // 7. Run AI analysis (response is TAINTED)
    const analysisResponse = await runAIAnalysis({
      documentContent: textContent,
      documentName: document.file_name,
      framework: framework,
      userId: user.id
    })

    // 8. Save analysis to database
    const { data: analysis, error: saveError } = await supabase
      .from('analyses')
      .insert({
        document_id: documentId,
        user_id: user.id,
        risk_level: analysisResponse.riskLevel,
        compliance_score: analysisResponse.complianceScore,
        findings: analysisResponse.findings as unknown as Record<string, unknown>[],
        recommendations: analysisResponse.recommendations,
        framework: framework,
        analyzed_at: analysisResponse.analyzedAt
      })
      .select()
      .single()

    if (saveError || !analysis) {
      await updateDocumentStatus(supabase, documentId, 'failed')
      await logAnalysisFailure(documentId, document.file_name, 'Failed to save analysis results')
      return { success: false, error: 'Failed to save analysis results' }
    }

    // 9. Update document status to analyzed
    await supabase
      .from('documents')
      .update({ status: 'analyzed' })
      .eq('id', documentId)

    // 10. Log successful analysis completion
    await logAuditEvent({
      action: 'ANALYSIS_COMPLETE',
      resourceType: 'analysis',
      resourceId: analysis.id,
      details: {
        documentId: documentId,
        fileName: document.file_name,
        framework: framework,
        riskLevel: analysisResponse.riskLevel,
        complianceScore: analysisResponse.complianceScore,
        findingsCount: analysisResponse.findings.length,
        completedAt: new Date().toISOString()
      }
    })

    // 11. Revalidate pages
    revalidatePath('/dashboard')
    revalidatePath('/documents')
    revalidatePath(`/documents/${documentId}`)

    // 12. Return SANITIZED result (safe for client)
    return {
      success: true,
      analysisId: analysis.id,
      result: sanitizeForClient(analysisResponse)
    }

  } catch (error) {
    console.error('Analysis action error:', error)
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred during analysis'
    }
  }
}

/**
 * Re-analyze a document with potentially different framework
 */
export async function reanalyzeDocumentAction(
  documentId: string,
  framework: ComplianceFramework
): Promise<AnalyzeResult> {
  // Re-analyzing is the same as analyzing
  return analyzeDocumentAction(documentId, framework)
}

/**
 * Get analysis results for a document (sanitized)
 */
export async function getAnalysisResults(documentId: string): Promise<{
  success: boolean
  analysis?: {
    id: string
    riskLevel: string
    complianceScore: number
    findingsCount: number
    framework: string
    analyzedAt: string
    findings: Finding[]
    recommendations: string[]
  }
  error?: string
}> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('analyses')
      .select('*')
      .eq('document_id', documentId)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (error || !data) {
      return { success: false, error: 'Analysis not found' }
    }

    // Log that analysis was viewed
    await logAuditEvent({
      action: 'DOCUMENT_VIEW',
      resourceType: 'analysis',
      resourceId: data.id,
      details: {
        documentId: documentId,
        viewedAt: new Date().toISOString()
      }
    })

    return {
      success: true,
      analysis: {
        id: data.id,
        riskLevel: data.risk_level,
        complianceScore: data.compliance_score,
        findingsCount: (data.findings as Finding[])?.length || 0,
        framework: data.framework,
        analyzedAt: data.analyzed_at,
        findings: data.findings as Finding[],
        recommendations: data.recommendations
      }
    }

  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to retrieve analysis'
    }
  }
}

// ============================================================================
// Helper Functions
// ============================================================================

async function updateDocumentStatus(
  supabase: Awaited<ReturnType<typeof createClient>>,
  documentId: string,
  status: 'pending' | 'processing' | 'analyzed' | 'failed'
): Promise<void> {
  await supabase
    .from('documents')
    .update({ status })
    .eq('id', documentId)
}

async function logAnalysisFailure(
  documentId: string,
  fileName: string,
  reason: string
): Promise<void> {
  await logAuditEvent({
    action: 'ANALYSIS_FAILED',
    resourceType: 'document',
    resourceId: documentId,
    details: {
      fileName: fileName,
      reason: reason,
      failedAt: new Date().toISOString()
    }
  })
}
