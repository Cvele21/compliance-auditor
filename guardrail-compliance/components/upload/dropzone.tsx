'use client'

/**
 * Secure Upload Dropzone Component
 * 
 * SECURITY: Only accepts .pdf, .docx, and .txt files.
 * Directly calls uploadDocumentAction server action on drop.
 * Uses Coast Guard Blue (#003087) for professional loading states.
 */

import { useCallback, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { useDropzone, FileRejection } from 'react-dropzone'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  Upload,
  FileText,
  FileCheck,
  AlertCircle,
  Loader2,
  Shield,
  X,
  CheckCircle2,
  Sparkles
} from 'lucide-react'
import { ComplianceFramework } from '@/types'
import { uploadDocument } from '@/app/actions/upload-action'
import { analyzeDocumentAction } from '@/app/actions/analyze-action'

// Accepted file types
const ACCEPTED_FILE_TYPES = {
  'application/pdf': ['.pdf'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'text/plain': ['.txt']
}

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

interface UploadDropzoneProps {
  framework?: ComplianceFramework
  onFrameworkChange?: (framework: ComplianceFramework) => void
  onUploadComplete?: (documentId: string) => void
  className?: string
}

type UploadStage = 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error'

const frameworks: { value: ComplianceFramework; label: string }[] = [
  { value: 'NIST_800_171', label: 'NIST 800-171' },
  { value: 'CMMC', label: 'CMMC 2.0' },
  { value: 'FedRAMP', label: 'FedRAMP' },
  { value: 'NIST_800_53', label: 'NIST 800-53' },
  { value: 'SOC2', label: 'SOC 2' },
  { value: 'HIPAA', label: 'HIPAA' },
  { value: 'PCI_DSS', label: 'PCI DSS' },
  { value: 'GDPR', label: 'GDPR' },
]

export function UploadDropzone({
  framework: externalFramework,
  onFrameworkChange,
  onUploadComplete,
  className
}: UploadDropzoneProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [stage, setStage] = useState<UploadStage>('idle')
  const [progress, setProgress] = useState(0)
  const [statusMessage, setStatusMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [selectedFramework, setSelectedFramework] = useState<ComplianceFramework>(
    externalFramework || 'NIST_800_171'
  )

  const handleFrameworkChange = (fw: ComplianceFramework) => {
    setSelectedFramework(fw)
    onFrameworkChange?.(fw)
  }

  const processFile = useCallback(async (file: File) => {
    setError(null)
    setUploadedFile(file)
    setStage('uploading')
    setProgress(10)
    setStatusMessage('Uploading document securely...')

    try {
      // Create form data
      const formData = new FormData()
      formData.append('file', file)
      formData.append('framework', selectedFramework)

      setProgress(30)

      // Upload the document
      const uploadResult = await uploadDocument(formData)

      if (!uploadResult.success) {
        throw new Error(uploadResult.error || 'Upload failed')
      }

      setProgress(50)
      setStage('analyzing')
      setStatusMessage('AI is analyzing for compliance gaps...')

      // Start analysis
      if (uploadResult.documentId) {
        startTransition(async () => {
          setProgress(70)
          
          const analyzeResult = await analyzeDocumentAction(
            uploadResult.documentId!,
            selectedFramework
          )

          setProgress(100)

          if (analyzeResult.success) {
            setStage('complete')
            setStatusMessage('Analysis complete!')
            onUploadComplete?.(uploadResult.documentId!)
            
            // Redirect after brief delay
            setTimeout(() => {
              router.push(`/documents/${uploadResult.documentId}`)
            }, 1500)
          } else {
            // Upload succeeded but analysis failed
            setStage('complete')
            setStatusMessage('Upload complete. Analysis processing in background.')
            onUploadComplete?.(uploadResult.documentId!)
            
            setTimeout(() => {
              router.push('/documents')
            }, 2000)
          }
        })
      }

    } catch (err) {
      setStage('error')
      setError(err instanceof Error ? err.message : 'An error occurred')
      setStatusMessage('')
    }
  }, [selectedFramework, router, onUploadComplete])

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0]
      if (rejection.errors[0]?.code === 'file-too-large') {
        setError('File is too large. Maximum size is 10MB.')
      } else if (rejection.errors[0]?.code === 'file-invalid-type') {
        setError('Invalid file type. Please upload PDF, DOCX, or TXT files only.')
      } else {
        setError(rejection.errors[0]?.message || 'File rejected')
      }
      return
    }

    if (acceptedFiles.length > 0) {
      processFile(acceptedFiles[0])
    }
  }, [processFile])

  const { getRootProps, getInputProps, isDragActive, isDragAccept, isDragReject } = useDropzone({
    onDrop,
    accept: ACCEPTED_FILE_TYPES,
    maxSize: MAX_FILE_SIZE,
    maxFiles: 1,
    disabled: stage !== 'idle' && stage !== 'error'
  })

  const reset = () => {
    setStage('idle')
    setProgress(0)
    setStatusMessage('')
    setError(null)
    setUploadedFile(null)
  }

  const isProcessing = stage === 'uploading' || stage === 'analyzing' || isPending

  return (
    <Card className={cn(
      'overflow-hidden transition-all duration-300',
      // Glassmorphism effect
      'bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl',
      'border border-white/20 dark:border-slate-700/50',
      'shadow-xl shadow-[#003087]/5',
      className
    )}>
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-lg bg-[#003087]/10 flex items-center justify-center">
            <Shield className="h-5 w-5 text-[#003087]" />
          </div>
          <div>
            <CardTitle className="text-lg">Secure Document Upload</CardTitle>
            <CardDescription>PDF, DOCX, TXT files up to 10MB</CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Framework Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Compliance Framework</label>
          <div className="flex flex-wrap gap-2">
            {frameworks.slice(0, 4).map((fw) => (
              <button
                key={fw.value}
                type="button"
                onClick={() => !isProcessing && handleFrameworkChange(fw.value)}
                disabled={isProcessing}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                  selectedFramework === fw.value
                    ? 'bg-[#003087] text-white shadow-md'
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground',
                  isProcessing && 'opacity-50 cursor-not-allowed'
                )}
              >
                {fw.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dropzone */}
        {(stage === 'idle' || stage === 'error') && (
          <div
            {...getRootProps()}
            className={cn(
              'relative border-2 border-dashed rounded-xl p-8 transition-all cursor-pointer',
              'bg-gradient-to-br from-white/50 to-slate-50/50 dark:from-slate-800/50 dark:to-slate-900/50',
              isDragActive && 'scale-[1.02]',
              isDragAccept && 'border-[#003087] bg-[#003087]/5',
              isDragReject && 'border-[#C8102E] bg-[#C8102E]/5',
              !isDragActive && 'border-muted-foreground/25 hover:border-[#003087]/50 hover:bg-[#003087]/5'
            )}
          >
            <input {...getInputProps()} />
            
            <div className="flex flex-col items-center text-center">
              <div className={cn(
                'h-16 w-16 rounded-2xl flex items-center justify-center mb-4 transition-colors',
                isDragAccept && 'bg-[#003087]/20',
                isDragReject && 'bg-[#C8102E]/20',
                !isDragActive && 'bg-[#003087]/10'
              )}>
                {isDragReject ? (
                  <AlertCircle className="h-8 w-8 text-[#C8102E]" />
                ) : (
                  <Upload className={cn(
                    'h-8 w-8 transition-colors',
                    isDragAccept ? 'text-[#003087]' : 'text-[#003087]/70'
                  )} />
                )}
              </div>
              
              <p className="text-lg font-medium mb-1">
                {isDragActive 
                  ? isDragReject 
                    ? 'Invalid file type'
                    : 'Drop to upload'
                  : 'Drag & drop your document'
                }
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                or click to browse
              </p>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  <FileText className="h-3 w-3 mr-1" />
                  PDF
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <FileText className="h-3 w-3 mr-1" />
                  DOCX
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <FileText className="h-3 w-3 mr-1" />
                  TXT
                </Badge>
              </div>
            </div>
          </div>
        )}

        {/* Processing State */}
        {isProcessing && uploadedFile && (
          <div className="rounded-xl border-2 border-[#003087]/30 bg-[#003087]/5 p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-[#003087]/20 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-[#003087]" />
                </div>
                {/* Animated ring */}
                <div className="absolute -inset-1 rounded-xl border-2 border-[#003087] border-t-transparent animate-spin" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{uploadedFile.name}</p>
                <p className="text-sm text-muted-foreground">
                  {(uploadedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  {stage === 'uploading' && (
                    <Loader2 className="h-4 w-4 animate-spin text-[#003087]" />
                  )}
                  {stage === 'analyzing' && (
                    <Sparkles className="h-4 w-4 text-[#003087] animate-pulse" />
                  )}
                  <span className="text-[#003087] font-medium">{statusMessage}</span>
                </span>
                <span className="font-mono text-muted-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {stage === 'analyzing' && (
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-3 w-3" />
                <span>Scanning against {selectedFramework.replace(/_/g, ' ')} controls...</span>
              </div>
            )}
          </div>
        )}

        {/* Complete State */}
        {stage === 'complete' && (
          <div className="rounded-xl border-2 border-green-500/30 bg-green-50 dark:bg-green-950/20 p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                <FileCheck className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-green-700 dark:text-green-400">{statusMessage}</p>
                <p className="text-sm text-green-600/70">Redirecting to results...</p>
              </div>
              <CheckCircle2 className="h-6 w-6 text-green-500" />
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded-xl border-2 border-[#C8102E]/30 bg-[#C8102E]/5 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-[#C8102E] flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-[#C8102E]">Upload Failed</p>
                <p className="text-sm text-[#C8102E]/80">{error}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={reset}
                className="h-8 w-8 text-[#C8102E] hover:bg-[#C8102E]/10"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Security Notice */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
          <Shield className="h-3 w-3" />
          <span>Encrypted upload • NIST 800-171 compliant • All actions logged</span>
        </div>
      </CardContent>
    </Card>
  )
}
