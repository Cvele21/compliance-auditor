'use server'

import { z } from 'zod'
import { experimental_taintObjectReference } from 'react'
import { 
  createDocument, 
  updateDocumentStatus, 
  uploadFileToStorage,
  downloadFileFromStorage,
  getAuthenticatedUser 
} from '@/lib/dal/documents'
import { createAnalysis, createRiskFlags } from '@/lib/dal/analyses'
import { getPreferredAiProvider } from '@/lib/dal/users'
import { logAuditEvent } from '@/lib/dal/audit'
import { parseDocument } from '@/lib/parsers'
import { analyzeDocument } from '@/lib/ai/analyze-document'
import type { AIProvider } from '@/types'

// ============================================================================
// ZOD VALIDATION SCHEMAS
// CMMC Level 2 Requirement: Input validation for all external data
// ============================================================================

const FileUploadSchema = z.object({
  name: z.string()
    .min(1, 'Filename is required')
    .max(255, 'Filename too long')
    .regex(/^[^<>:"/\\|?*]+$/, 'Invalid filename characters'),
  type: z.enum([
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain'
  ], { errorMap: () => ({ message: 'Invalid file type. Only PDF, DOCX, and TXT are allowed.' }) }),
  size: z.number()
    .min(1, 'File is empty')
    .max(10 * 1024 * 1024, 'File exceeds 10MB limit'),
})

const DocumentIdSchema = z.object({
  documentId: z.string().uuid('Invalid document ID format'),
})

const AnalyzeRequestSchema = z.object({
  documentId: z.string().uuid('Invalid document ID'),
  content: z.string()
    .min(1, 'Document content is empty')
    .max(100000, 'Document content too large'), // ~100KB text limit
})

// ============================================================================
// TAINT PROTECTION
// Prevent sensitive data from leaking to client-side logs
// ============================================================================

interface SensitiveConfig {
  OPENAI_API_KEY: string
  ANTHROPIC_API_KEY: string
  SUPABASE_SERVICE_ROLE_KEY: string
}

// Taint sensitive configuration to prevent accidental exposure
const sensitiveConfig: SensitiveConfig = {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || '',
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
}

// Apply taint to prevent these values from being passed to client components
experimental_taintObjectReference(
  'Do not pass API keys to client components. This is a security violation.',
  sensitiveConfig
)

// ============================================================================
// SERVER ACTIONS
// ============================================================================

export interface ActionResult<T = void> {
  success: boolean
  data?: T
  error?: string
}

/**
 * Upload and process a document
 * Server action with full Zod validation
 */
export async function uploadDocumentAction(
  formData: FormData
): Promise<ActionResult<{ documentId: string }>> {
  try {
    // Extract file from form data
    const file = formData.get('file') as File | null
    
    if (!file) {
      return { success: false, error: 'No file provided' }
    }

    // Validate file metadata
    const validation = FileUploadSchema.safeParse({
      name: file.name,
      type: file.type,
      size: file.size,
    })

    if (!validation.success) {
      const errorMessage = validation.error.errors[0]?.message || 'Invalid file'
      return { success: false, error: errorMessage }
    }

    // Ensure user is authenticated
    await getAuthenticatedUser()

    // Upload file to storage
    const fileBuffer = Buffer.from(await file.arrayBuffer())
    const filePath = await uploadFileToStorage(fileBuffer, file.name, file.type)

    // Create document record
    const document = await createDocument({
      filename: file.name,
      fileType: file.type,
      filePath,
      fileSize: file.size,
    })

    // Parse document content
    let textContent: string
    try {
      textContent = await parseDocument(fileBuffer, file.type)
      
      // Taint the document content to prevent exposure
      const taintedContent = { text: textContent }
      experimental_taintObjectReference(
        'Raw document content should not be passed to client components.',
        taintedContent
      )
    } catch (parseError) {
      await updateDocumentStatus(document.id, 'failed')
      return { success: false, error: 'Failed to parse document' }
    }

    // Trigger analysis asynchronously
    // Using a separate function to not block the upload response
    triggerAnalysis(document.id, textContent).catch(console.error)

    return { 
      success: true, 
      data: { documentId: document.id } 
    }
  } catch (error) {
    console.error('[Action] uploadDocumentAction error:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Upload failed' 
    }
  }
}

/**
 * Trigger AI analysis for a document
 * Internal function - validates content before processing
 */
async function triggerAnalysis(documentId: string, content: string): Promise<void> {
  try {
    // Validate inputs
    const validation = AnalyzeRequestSchema.safeParse({ documentId, content })
    if (!validation.success) {
      console.error('[Action] Invalid analysis request:', validation.error)
      await updateDocumentStatus(documentId, 'failed')
      return
    }

    // Get user's preferred AI provider
    const provider = await getPreferredAiProvider()

    // Perform AI analysis
    const analysisResult = await analyzeDocument(content, provider)

    // Create analysis record
    const analysis = await createAnalysis({
      documentId,
      aiProvider: provider,
      overallRiskLevel: analysisResult.overall_risk_level,
      summary: analysisResult.summary,
      rawResponse: analysisResult as unknown as Record<string, unknown>,
    })

    // Create risk flags
    if (analysisResult.risk_flags && analysisResult.risk_flags.length > 0) {
      await createRiskFlags(analysis.id, analysisResult.risk_flags)
    }

    // Update document status
    await updateDocumentStatus(documentId, 'completed')

  } catch (error) {
    console.error('[Action] Analysis failed:', error)
    await updateDocumentStatus(documentId, 'failed')
  }
}

/**
 * Re-analyze an existing document
 * Server action with document ID validation
 */
export async function reanalyzeDocumentAction(
  documentId: string
): Promise<ActionResult> {
  try {
    // Validate document ID
    const validation = DocumentIdSchema.safeParse({ documentId })
    if (!validation.success) {
      return { success: false, error: 'Invalid document ID' }
    }

    // Get authenticated user
    const { supabase, user } = await getAuthenticatedUser()

    // Fetch document and verify ownership
    const { data: document, error: docError } = await supabase
      .from('documents')
      .select('*')
      .eq('id', documentId)
      .eq('user_id', user.id)
      .single()

    if (docError || !document) {
      return { success: false, error: 'Document not found' }
    }

    // Update status to analyzing
    await updateDocumentStatus(documentId, 'analyzing')

    // Download file from storage
    const fileBlob = await downloadFileFromStorage(document.file_path)
    const buffer = Buffer.from(await fileBlob.arrayBuffer())

    // Parse document content
    let textContent: string
    try {
      textContent = await parseDocument(buffer, document.file_type)
    } catch (parseError) {
      await updateDocumentStatus(documentId, 'failed')
      return { success: false, error: 'Failed to parse document' }
    }

    // Trigger analysis
    triggerAnalysis(documentId, textContent).catch(console.error)

    // Log reanalysis action
    await logAuditEvent({
      action: 'analyze',
      resourceType: 'document',
      resourceId: documentId,
      resourceName: document.filename,
      metadata: { type: 'reanalysis' },
    })

    return { success: true }
  } catch (error) {
    console.error('[Action] reanalyzeDocumentAction error:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Reanalysis failed' 
    }
  }
}

/**
 * Delete a document
 * Server action with document ID validation
 */
export async function deleteDocumentAction(
  documentId: string
): Promise<ActionResult> {
  try {
    // Validate document ID
    const validation = DocumentIdSchema.safeParse({ documentId })
    if (!validation.success) {
      return { success: false, error: 'Invalid document ID' }
    }

    // Import delete function
    const { deleteDocument } = await import('@/lib/dal/documents')
    await deleteDocument(documentId)

    return { success: true }
  } catch (error) {
    console.error('[Action] deleteDocumentAction error:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Delete failed' 
    }
  }
}

/**
 * Update user AI provider preference
 * Server action with validation
 */
export async function updateAiProviderAction(
  provider: AIProvider
): Promise<ActionResult> {
  try {
    // Validate provider
    const validProviders: AIProvider[] = ['openai', 'anthropic']
    if (!validProviders.includes(provider)) {
      return { success: false, error: 'Invalid AI provider' }
    }

    const { updateUserSettings } = await import('@/lib/dal/users')
    await updateUserSettings({ preferredAiProvider: provider })

    return { success: true }
  } catch (error) {
    console.error('[Action] updateAiProviderAction error:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Update failed' 
    }
  }
}
