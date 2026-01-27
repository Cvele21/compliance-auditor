import 'server-only'
import { createClient } from '@/lib/supabase/server'
import { logAuditEvent } from './audit'
import type { Document, DocumentWithAnalysis } from '@/types'

/**
 * Server-side document data access functions
 * All functions verify authentication before executing queries
 */

export async function getAuthenticatedUser() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    throw new Error('Unauthorized: User not authenticated')
  }
  
  return { supabase, user }
}

export async function getDocuments(): Promise<DocumentWithAnalysis[]> {
  const { supabase, user } = await getAuthenticatedUser()
  
  const { data, error } = await supabase
    .from('documents')
    .select(`
      *,
      analyses (
        id,
        overall_risk_level,
        summary,
        ai_provider,
        created_at
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[DAL] getDocuments error:', error)
    throw new Error('Failed to fetch documents')
  }

  return data || []
}

export async function getDocumentById(documentId: string): Promise<DocumentWithAnalysis | null> {
  const { supabase, user } = await getAuthenticatedUser()
  
  const { data, error } = await supabase
    .from('documents')
    .select(`
      *,
      analyses (
        *,
        risk_flags (*)
      )
    `)
    .eq('id', documentId)
    .eq('user_id', user.id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') {
      return null // Not found
    }
    console.error('[DAL] getDocumentById error:', error)
    throw new Error('Failed to fetch document')
  }

  // Log document view for audit trail
  await logAuditEvent({
    action: 'view',
    resourceType: 'document',
    resourceId: documentId,
    resourceName: data?.filename,
  })

  return data
}

export async function getRecentDocuments(limit: number = 5): Promise<DocumentWithAnalysis[]> {
  const { supabase, user } = await getAuthenticatedUser()
  
  const { data, error } = await supabase
    .from('documents')
    .select(`
      *,
      analyses (
        id,
        overall_risk_level,
        summary,
        created_at
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('[DAL] getRecentDocuments error:', error)
    throw new Error('Failed to fetch recent documents')
  }

  return data || []
}

export async function createDocument(params: {
  filename: string
  fileType: string
  filePath: string
  fileSize: number
}): Promise<Document> {
  const { supabase, user } = await getAuthenticatedUser()
  
  const { data, error } = await supabase
    .from('documents')
    .insert({
      user_id: user.id,
      filename: params.filename,
      file_type: params.fileType,
      file_path: params.filePath,
      file_size: params.fileSize,
      status: 'analyzing',
    })
    .select()
    .single()

  if (error) {
    console.error('[DAL] createDocument error:', error)
    throw new Error('Failed to create document record')
  }

  return data
}

export async function updateDocumentStatus(
  documentId: string, 
  status: 'pending' | 'analyzing' | 'completed' | 'failed'
): Promise<void> {
  const { supabase, user } = await getAuthenticatedUser()
  
  const { error } = await supabase
    .from('documents')
    .update({ status })
    .eq('id', documentId)
    .eq('user_id', user.id)

  if (error) {
    console.error('[DAL] updateDocumentStatus error:', error)
    throw new Error('Failed to update document status')
  }
}

export async function deleteDocument(documentId: string): Promise<{ filePath: string }> {
  const { supabase, user } = await getAuthenticatedUser()
  
  // First get the document to verify ownership and get file path
  const { data: document, error: fetchError } = await supabase
    .from('documents')
    .select('id, file_path, filename, user_id')
    .eq('id', documentId)
    .eq('user_id', user.id)
    .single()

  if (fetchError || !document) {
    throw new Error('Document not found or access denied')
  }

  // Delete file from storage
  const { error: storageError } = await supabase.storage
    .from('documents')
    .remove([document.file_path])

  if (storageError) {
    console.error('[DAL] Storage delete error:', storageError)
    // Continue with database deletion even if storage fails
  }

  // Delete document record (cascades to analyses and risk_flags)
  const { error: deleteError } = await supabase
    .from('documents')
    .delete()
    .eq('id', documentId)

  if (deleteError) {
    console.error('[DAL] deleteDocument error:', deleteError)
    throw new Error('Failed to delete document')
  }

  return { filePath: document.file_path }
}

export async function uploadFileToStorage(
  file: Buffer,
  fileName: string,
  contentType: string
): Promise<string> {
  const { supabase, user } = await getAuthenticatedUser()
  
  const filePath = `${user.id}/${Date.now()}-${fileName}`
  
  const { error } = await supabase.storage
    .from('documents')
    .upload(filePath, file, { contentType })

  if (error) {
    console.error('[DAL] uploadFileToStorage error:', error)
    throw new Error('Failed to upload file')
  }

  return filePath
}

export async function downloadFileFromStorage(filePath: string): Promise<Blob> {
  const { supabase, user } = await getAuthenticatedUser()
  
  // Verify file belongs to user by checking path prefix
  if (!filePath.startsWith(`${user.id}/`)) {
    throw new Error('Access denied: File does not belong to user')
  }
  
  const { data, error } = await supabase.storage
    .from('documents')
    .download(filePath)

  if (error) {
    console.error('[DAL] downloadFileFromStorage error:', error)
    throw new Error('Failed to download file')
  }

  // Log download for audit
  await logAuditEvent({
    action: 'download',
    resourceType: 'document',
    resourceName: filePath.split('/').pop(),
    metadata: { filePath },
  })

  return data
}
