-- ============================================================================
-- CMMC Level 2 / NIST 800-171 Compliant Security Policies
-- Compliance Auditor - Security Migration
-- ============================================================================
-- This migration enforces strict Row Level Security (RLS) for multi-tenancy
-- and CMMC Level 2 compliance requirements.
-- ============================================================================

-- ============================================================================
-- SECTION 1: ENABLE ROW LEVEL SECURITY ON ALL TABLES
-- Requirement: NIST 800-171 3.1.1 - Limit system access to authorized users
-- ============================================================================

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE risk_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- SECTION 2: AUDIT LOG TABLE FOR NIST 800-171 FAMILY 3.3 (AUDIT & ACCOUNTABILITY)
-- Requirement: Track all user actions for compliance auditing
-- ============================================================================

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  action TEXT NOT NULL,                    -- 'upload', 'analyze', 'view', 'delete', 'download', 'settings_change'
  resource_type TEXT NOT NULL,             -- 'document', 'analysis', 'settings'
  resource_id UUID,                        -- ID of the affected resource
  resource_name TEXT,                      -- Human-readable name (e.g., filename)
  ip_address INET,                         -- Client IP for security tracking
  user_agent TEXT,                         -- Browser/client info
  metadata JSONB DEFAULT '{}',             -- Additional context
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS on audit_logs
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Create indexes for audit log performance
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_resource_type ON audit_logs(resource_type);

-- ============================================================================
-- SECTION 3: DROP EXISTING POLICIES (Clean Slate)
-- ============================================================================

-- Drop old-style policy names
DROP POLICY IF EXISTS "Users can view their own documents" ON documents;
DROP POLICY IF EXISTS "Users can insert their own documents" ON documents;
DROP POLICY IF EXISTS "Users can update their own documents" ON documents;
DROP POLICY IF EXISTS "Users can delete their own documents" ON documents;

DROP POLICY IF EXISTS "Users can view analyses for their documents" ON analyses;
DROP POLICY IF EXISTS "Users can insert analyses for their documents" ON analyses;

DROP POLICY IF EXISTS "Users can view risk flags for their documents" ON risk_flags;
DROP POLICY IF EXISTS "Users can insert risk flags for their documents" ON risk_flags;

DROP POLICY IF EXISTS "Users can view their own settings" ON user_settings;
DROP POLICY IF EXISTS "Users can insert their own settings" ON user_settings;
DROP POLICY IF EXISTS "Users can update their own settings" ON user_settings;

-- Drop new-style policy names (in case migration is re-run)
DROP POLICY IF EXISTS "documents_select_own" ON documents;
DROP POLICY IF EXISTS "documents_insert_own" ON documents;
DROP POLICY IF EXISTS "documents_update_own" ON documents;
DROP POLICY IF EXISTS "documents_delete_own" ON documents;

DROP POLICY IF EXISTS "analyses_select_own" ON analyses;
DROP POLICY IF EXISTS "analyses_insert_own" ON analyses;
DROP POLICY IF EXISTS "analyses_update_own" ON analyses;
DROP POLICY IF EXISTS "analyses_delete_own" ON analyses;

DROP POLICY IF EXISTS "risk_flags_select_own" ON risk_flags;
DROP POLICY IF EXISTS "risk_flags_insert_own" ON risk_flags;
DROP POLICY IF EXISTS "risk_flags_delete_own" ON risk_flags;

DROP POLICY IF EXISTS "user_settings_select_own" ON user_settings;
DROP POLICY IF EXISTS "user_settings_insert_own" ON user_settings;
DROP POLICY IF EXISTS "user_settings_update_own" ON user_settings;

DROP POLICY IF EXISTS "audit_logs_select_own" ON audit_logs;
DROP POLICY IF EXISTS "audit_logs_insert_own" ON audit_logs;

DROP POLICY IF EXISTS "storage_upload_own" ON storage.objects;
DROP POLICY IF EXISTS "storage_select_own" ON storage.objects;
DROP POLICY IF EXISTS "storage_update_own" ON storage.objects;
DROP POLICY IF EXISTS "storage_delete_own" ON storage.objects;

-- ============================================================================
-- SECTION 4: STRICT RLS POLICIES - DOCUMENTS TABLE
-- Requirement: NIST 800-171 3.1.2 - Limit access to authorized transactions
-- ============================================================================

-- SELECT: Users can only view their own documents
CREATE POLICY "documents_select_own"
  ON documents FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- INSERT: Users can only create documents for themselves
CREATE POLICY "documents_insert_own"
  ON documents FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- UPDATE: Users can only update their own documents
CREATE POLICY "documents_update_own"
  ON documents FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- DELETE: Users can only delete their own documents
CREATE POLICY "documents_delete_own"
  ON documents FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================================================
-- SECTION 5: STRICT RLS POLICIES - ANALYSES TABLE
-- ============================================================================

-- SELECT: Users can only view analyses for their own documents
CREATE POLICY "analyses_select_own"
  ON analyses FOR SELECT
  TO authenticated
  USING (
    document_id IN (
      SELECT id FROM documents WHERE user_id = auth.uid()
    )
  );

-- INSERT: Users can only create analyses for their own documents
CREATE POLICY "analyses_insert_own"
  ON analyses FOR INSERT
  TO authenticated
  WITH CHECK (
    document_id IN (
      SELECT id FROM documents WHERE user_id = auth.uid()
    )
  );

-- UPDATE: Users can only update analyses for their own documents
CREATE POLICY "analyses_update_own"
  ON analyses FOR UPDATE
  TO authenticated
  USING (
    document_id IN (
      SELECT id FROM documents WHERE user_id = auth.uid()
    )
  )
  WITH CHECK (
    document_id IN (
      SELECT id FROM documents WHERE user_id = auth.uid()
    )
  );

-- DELETE: Users can only delete analyses for their own documents
CREATE POLICY "analyses_delete_own"
  ON analyses FOR DELETE
  TO authenticated
  USING (
    document_id IN (
      SELECT id FROM documents WHERE user_id = auth.uid()
    )
  );

-- ============================================================================
-- SECTION 6: STRICT RLS POLICIES - RISK_FLAGS TABLE
-- ============================================================================

-- SELECT: Users can only view risk flags for their own documents
CREATE POLICY "risk_flags_select_own"
  ON risk_flags FOR SELECT
  TO authenticated
  USING (
    analysis_id IN (
      SELECT a.id FROM analyses a
      JOIN documents d ON a.document_id = d.id
      WHERE d.user_id = auth.uid()
    )
  );

-- INSERT: Users can only create risk flags for their own documents
CREATE POLICY "risk_flags_insert_own"
  ON risk_flags FOR INSERT
  TO authenticated
  WITH CHECK (
    analysis_id IN (
      SELECT a.id FROM analyses a
      JOIN documents d ON a.document_id = d.id
      WHERE d.user_id = auth.uid()
    )
  );

-- DELETE: Users can only delete risk flags for their own documents
CREATE POLICY "risk_flags_delete_own"
  ON risk_flags FOR DELETE
  TO authenticated
  USING (
    analysis_id IN (
      SELECT a.id FROM analyses a
      JOIN documents d ON a.document_id = d.id
      WHERE d.user_id = auth.uid()
    )
  );

-- ============================================================================
-- SECTION 7: STRICT RLS POLICIES - USER_SETTINGS TABLE
-- ============================================================================

-- SELECT: Users can only view their own settings
CREATE POLICY "user_settings_select_own"
  ON user_settings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- INSERT: Users can only create their own settings
CREATE POLICY "user_settings_insert_own"
  ON user_settings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- UPDATE: Users can only update their own settings
CREATE POLICY "user_settings_update_own"
  ON user_settings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- SECTION 8: STRICT RLS POLICIES - AUDIT_LOGS TABLE
-- Requirement: NIST 800-171 3.3.1 - Create and retain audit logs
-- ============================================================================

-- SELECT: Users can only view their own audit logs
CREATE POLICY "audit_logs_select_own"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- INSERT: Users can only create audit logs for themselves
-- (Typically done via service role, but this allows authenticated inserts)
CREATE POLICY "audit_logs_insert_own"
  ON audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- IMPORTANT: No UPDATE or DELETE policies for audit logs
-- Audit logs are immutable per NIST 800-171 3.3.2 requirements

-- ============================================================================
-- SECTION 9: STORAGE BUCKET POLICIES
-- Requirement: NIST 800-171 3.1.3 - Control CUI flow
-- ============================================================================

-- Ensure documents bucket exists and is private
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'documents',
  'documents',
  false,
  10485760,  -- 10MB limit
  ARRAY['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];

-- Drop existing storage policies
DROP POLICY IF EXISTS "Users can upload their own documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can view their own documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own documents" ON storage.objects;

-- Storage: Users can only upload to their own folder
CREATE POLICY "storage_upload_own"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Storage: Users can only view their own files
CREATE POLICY "storage_select_own"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Storage: Users can only update their own files
CREATE POLICY "storage_update_own"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Storage: Users can only delete their own files
CREATE POLICY "storage_delete_own"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- ============================================================================
-- SECTION 10: AUDIT TRIGGER FUNCTION
-- Automatically log document operations for compliance
-- ============================================================================

CREATE OR REPLACE FUNCTION log_document_action()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO audit_logs (user_id, action, resource_type, resource_id, resource_name, metadata)
    VALUES (
      NEW.user_id,
      'upload',
      'document',
      NEW.id,
      NEW.filename,
      jsonb_build_object('file_type', NEW.file_type, 'file_size', NEW.file_size)
    );
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    INSERT INTO audit_logs (user_id, action, resource_type, resource_id, resource_name, metadata)
    VALUES (
      OLD.user_id,
      'delete',
      'document',
      OLD.id,
      OLD.filename,
      jsonb_build_object('file_type', OLD.file_type)
    );
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for document audit logging
DROP TRIGGER IF EXISTS trigger_log_document_action ON documents;
CREATE TRIGGER trigger_log_document_action
  AFTER INSERT OR DELETE ON documents
  FOR EACH ROW
  EXECUTE FUNCTION log_document_action();

-- ============================================================================
-- SECTION 11: AUDIT TRIGGER FOR ANALYSIS COMPLETION
-- ============================================================================

CREATE OR REPLACE FUNCTION log_analysis_action()
RETURNS TRIGGER AS $$
DECLARE
  v_user_id UUID;
  v_filename TEXT;
BEGIN
  -- Get user_id and filename from documents table
  SELECT d.user_id, d.filename INTO v_user_id, v_filename
  FROM documents d
  WHERE d.id = NEW.document_id;

  INSERT INTO audit_logs (user_id, action, resource_type, resource_id, resource_name, metadata)
  VALUES (
    v_user_id,
    'analyze',
    'analysis',
    NEW.id,
    v_filename,
    jsonb_build_object(
      'document_id', NEW.document_id,
      'ai_provider', NEW.ai_provider,
      'risk_level', NEW.overall_risk_level
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for analysis audit logging
DROP TRIGGER IF EXISTS trigger_log_analysis_action ON analyses;
CREATE TRIGGER trigger_log_analysis_action
  AFTER INSERT ON analyses
  FOR EACH ROW
  EXECUTE FUNCTION log_analysis_action();

-- ============================================================================
-- SECTION 12: VERIFICATION QUERIES (Run to verify RLS is enabled)
-- ============================================================================

-- Verify RLS is enabled on all tables
-- SELECT schemaname, tablename, rowsecurity 
-- FROM pg_tables 
-- WHERE schemaname = 'public' 
-- AND tablename IN ('documents', 'analyses', 'risk_flags', 'user_settings', 'audit_logs');

-- ============================================================================
-- END OF MIGRATION
-- ============================================================================
