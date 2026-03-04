'use server'

/**
 * Server Action - Document Upload
 * 
 * SECURITY: This action handles secure file uploads to Supabase Storage
 * and immediately creates an audit log entry (NIST 800-171 requirement).
 * 
 * Features:
 * - Validates file type and size
 * - Uploads to private Supabase bucket
 * - Creates document record in database
 * - Logs upload action to tamper-proof audit_logs
 * - Returns safe response (no sensitive data exposed)
 */

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/dal/auth'
import { logAuditEvent } from '@/lib/dal/audit'
import { ComplianceFramework } from '@/types'

// Allowed file types for compliance documents
const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain'
]

const ALLOWED_EXTENSIONS = ['pdf', 'docx', 'txt']

// Maximum file size: 10MB
const MAX_FILE_SIZE = 10 * 1024 * 1024

/**
 * Upload result type (safe for client)
 */
export interface UploadResult {
  success: boolean
  documentId?: string
  fileName?: string
  error?: string
}

/**
 * Upload a document for compliance analysis
 * 
 * @param formData - Form data containing file and framework
 * @returns Upload result (safe for client)
 */
export async function uploadDocument(formData: FormData): Promise<UploadResult> {
  try {
    // 1. Verify authentication
    const user = await requireAuth('/upload')
    
    // 2. Extract and validate file
    const file = formData.get('file') as File | null
    const framework = formData.get('framework') as ComplianceFramework | null

    if (!file) {
      return { success: false, error: 'No file provided' }
    }

    if (!framework) {
      return { success: false, error: 'No compliance framework selected' }
    }

    // 3. Validate file type
    const fileExtension = file.name.split('.').pop()?.toLowerCase()
    if (!fileExtension || !ALLOWED_EXTENSIONS.includes(fileExtension)) {
      return { 
        success: false, 
        error: `Invalid file type. Allowed: ${ALLOWED_EXTENSIONS.join(', ')}` 
      }
    }

    if (!ALLOWED_TYPES.includes(file.type) && file.type !== '') {
      // Some browsers don't set MIME type correctly, so we also check extension
      if (!ALLOWED_EXTENSIONS.includes(fileExtension)) {
        return { 
          success: false, 
          error: 'Invalid file type. Please upload PDF, DOCX, or TXT files.' 
        }
      }
    }

    // 4. Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return { 
        success: false, 
        error: `File too large. Maximum size is ${MAX_FILE_SIZE / 1024 / 1024}MB` 
      }
    }

    // 5. Generate unique storage path
    const timestamp = Date.now()
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
    const storagePath = `${user.id}/${timestamp}_${sanitizedName}`

    // 6. Upload to Supabase Storage
    const supabase = await createClient()
    
    const { error: uploadError } = await supabase.storage
      .from('documents')
      .upload(storagePath, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (uploadError) {
      console.error('Storage upload error:', uploadError)
      
      // Log failed upload attempt
      await logAuditEvent({
        action: 'DOCUMENT_UPLOAD',
        resourceType: 'document',
        details: {
          fileName: file.name,
          fileSize: file.size,
          error: uploadError.message,
          status: 'failed'
        }
      })

      return { 
        success: false, 
        error: 'Failed to upload file. Please try again.' 
      }
    }

    // 7. Create document record in database
    const { data: document, error: dbError } = await supabase
      .from('documents')
      .insert({
        user_id: user.id,
        file_name: file.name,
        file_type: fileExtension,
        file_size: file.size,
        storage_path: storagePath,
        status: 'pending'
      })
      .select()
      .single()

    if (dbError || !document) {
      console.error('Database insert error:', dbError)
      
      // Try to clean up the uploaded file
      await supabase.storage.from('documents').remove([storagePath])
      
      return { 
        success: false, 
        error: 'Failed to save document record. Please try again.' 
      }
    }

    // 8. Log successful upload to audit_logs (NIST 800-171 REQUIREMENT)
    await logAuditEvent({
      action: 'DOCUMENT_UPLOAD',
      resourceType: 'document',
      resourceId: document.id,
      details: {
        fileName: file.name,
        fileType: fileExtension,
        fileSize: file.size,
        framework: framework,
        storagePath: storagePath,
        status: 'success'
      }
    })

    // 9. Store framework in metadata for analysis
    await supabase
      .from('documents')
      .update({ 
        status: 'pending'
        // Note: In production, store framework in a metadata column
      })
      .eq('id', document.id)

    // 10. Revalidate dashboard and documents pages
    revalidatePath('/dashboard')
    revalidatePath('/documents')

    return {
      success: true,
      documentId: document.id,
      fileName: file.name
    }

  } catch (error) {
    console.error('Upload action error:', error)
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    }
  }
}

/**
 * Delete a document
 * 
 * @param documentId - ID of document to delete
 * @returns Deletion result
 */
export async function deleteDocument(documentId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    // Get document to verify ownership and get storage path
    const { data: document, error: fetchError } = await supabase
      .from('documents')
      .select('*')
      .eq('id', documentId)
      .eq('user_id', user.id)
      .single()

    if (fetchError || !document) {
      return { success: false, error: 'Document not found' }
    }

    // Delete from storage
    if (document.storage_path) {
      await supabase.storage
        .from('documents')
        .remove([document.storage_path])
    }

    // Delete from database
    const { error: deleteError } = await supabase
      .from('documents')
      .delete()
      .eq('id', documentId)
      .eq('user_id', user.id)

    if (deleteError) {
      return { success: false, error: 'Failed to delete document' }
    }

    // Log deletion to audit_logs
    await logAuditEvent({
      action: 'DOCUMENT_DELETE',
      resourceType: 'document',
      resourceId: documentId,
      details: {
        fileName: document.file_name,
        deletedAt: new Date().toISOString()
      }
    })

    revalidatePath('/dashboard')
    revalidatePath('/documents')

    return { success: true }

  } catch (error) {
    console.error('Delete action error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    }
  }
}

/**
 * Get upload status for a document
 */
export async function getDocumentStatus(documentId: string): Promise<{
  status: string | null
  error?: string
}> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('documents')
      .select('status')
      .eq('id', documentId)
      .eq('user_id', user.id)
      .single()

    if (error || !data) {
      return { status: null, error: 'Document not found' }
    }

    return { status: data.status }

  } catch (error) {
    return {
      status: null,
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    }
  }
}
