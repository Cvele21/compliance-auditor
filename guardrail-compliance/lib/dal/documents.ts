/**
 * Data Access Layer - Documents
 * 
 * SECURITY: All document operations must go through this layer.
 * Direct database calls from UI components are prohibited.
 * 
 * RLS Policy: Users can only access their own documents (auth.uid() = user_id)
 */

import { createClient } from '@/lib/supabase/server'
import { Document, DocumentStatus, ApiResponse, PaginatedResponse } from '@/types'
import { logAuditEvent } from './audit'

/**
 * Get all documents for the authenticated user
 */
export async function getDocuments(
  page: number = 1,
  limit: number = 10,
  status?: DocumentStatus
): Promise<PaginatedResponse<Document>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return {
      success: false,
      error: 'Unauthorized',
      pagination: { page, limit, total: 0, totalPages: 0 }
    }
  }

  let query = supabase
    .from('documents')
    .select('*', { count: 'exact' })
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (status) {
    query = query.eq('status', status)
  }

  const from = (page - 1) * limit
  const to = from + limit - 1
  query = query.range(from, to)

  const { data, error, count } = await query

  if (error) {
    return {
      success: false,
      error: error.message,
      pagination: { page, limit, total: 0, totalPages: 0 }
    }
  }

  return {
    success: true,
    data: data as Document[],
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit)
    }
  }
}

/**
 * Get a single document by ID
 */
export async function getDocumentById(
  documentId: string
): Promise<ApiResponse<Document>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('documents')
    .select('*')
    .eq('id', documentId)
    .eq('user_id', user.id)
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  // Log document view for audit trail
  await logAuditEvent({
    action: 'DOCUMENT_VIEW',
    resourceType: 'document',
    resourceId: documentId,
    details: { fileName: data.file_name }
  })

  return { success: true, data: data as Document }
}

/**
 * Create a new document record
 */
export async function createDocument(
  document: Omit<Document, 'id' | 'user_id' | 'created_at' | 'updated_at'>
): Promise<ApiResponse<Document>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('documents')
    .insert({
      ...document,
      user_id: user.id
    })
    .select()
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  // Log document upload for audit trail
  await logAuditEvent({
    action: 'DOCUMENT_UPLOAD',
    resourceType: 'document',
    resourceId: data.id,
    details: { 
      fileName: document.file_name,
      fileType: document.file_type,
      fileSize: document.file_size
    }
  })

  return { success: true, data: data as Document }
}

/**
 * Update document status
 */
export async function updateDocumentStatus(
  documentId: string,
  status: DocumentStatus
): Promise<ApiResponse<Document>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('documents')
    .update({ 
      status,
      updated_at: new Date().toISOString()
    })
    .eq('id', documentId)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: data as Document }
}

/**
 * Delete a document
 * SECURITY: Also removes from storage and logs deletion
 */
export async function deleteDocument(
  documentId: string
): Promise<ApiResponse<void>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  // Get document details before deletion for audit log
  const { data: document, error: fetchError } = await supabase
    .from('documents')
    .select('*')
    .eq('id', documentId)
    .eq('user_id', user.id)
    .single()

  if (fetchError || !document) {
    return { success: false, error: 'Document not found' }
  }

  // Delete from storage first
  if (document.storage_path) {
    await supabase.storage
      .from('documents')
      .remove([document.storage_path])
  }

  // Delete document record
  const { error } = await supabase
    .from('documents')
    .delete()
    .eq('id', documentId)
    .eq('user_id', user.id)

  if (error) {
    return { success: false, error: error.message }
  }

  // Log deletion for audit trail (NIST 800-171 requirement)
  await logAuditEvent({
    action: 'DOCUMENT_DELETE',
    resourceType: 'document',
    resourceId: documentId,
    details: { 
      fileName: document.file_name,
      fileType: document.file_type,
      deletedAt: new Date().toISOString()
    }
  })

  return { success: true }
}

/**
 * Get document count by status
 */
export async function getDocumentStats(): Promise<ApiResponse<{
  total: number
  pending: number
  processing: number
  analyzed: number
  failed: number
}>> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { success: false, error: 'Unauthorized' }
  }

  const { data, error } = await supabase
    .from('documents')
    .select('status')
    .eq('user_id', user.id)

  if (error) {
    return { success: false, error: error.message }
  }

  const stats = {
    total: data.length,
    pending: data.filter(d => d.status === 'pending').length,
    processing: data.filter(d => d.status === 'processing').length,
    analyzed: data.filter(d => d.status === 'analyzed').length,
    failed: data.filter(d => d.status === 'failed').length
  }

  return { success: true, data: stats }
}
