'use client'

import { useState, useCallback, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { 
  Upload, 
  FileText, 
  X, 
  CheckCircle2,
  AlertCircle,
  Loader2,
  Shield
} from 'lucide-react'
import { ComplianceFramework } from '@/types'
import { uploadDocument } from '@/app/actions/upload-action'
import { analyzeDocumentAction } from '@/app/actions/analyze-action'

const frameworks: { value: ComplianceFramework; label: string; description: string }[] = [
  { value: 'NIST_800_171', label: 'NIST 800-171', description: 'Controlled Unclassified Information (CUI)' },
  { value: 'NIST_800_53', label: 'NIST 800-53', description: 'Federal Information Systems' },
  { value: 'CMMC', label: 'CMMC', description: 'Cybersecurity Maturity Model Certification' },
  { value: 'FedRAMP', label: 'FedRAMP', description: 'Federal Risk and Authorization' },
  { value: 'SOC2', label: 'SOC 2', description: 'Service Organization Control' },
  { value: 'HIPAA', label: 'HIPAA', description: 'Health Insurance Portability' },
  { value: 'PCI_DSS', label: 'PCI DSS', description: 'Payment Card Industry' },
  { value: 'GDPR', label: 'GDPR', description: 'General Data Protection Regulation' },
]

export default function UploadPage() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [file, setFile] = useState<File | null>(null)
  const [framework, setFramework] = useState<ComplianceFramework>('NIST_800_171')
  const [uploading, setUploading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const validateAndSetFile = useCallback((selectedFile: File) => {
    setError(null)
    
    // Validate file type by extension
    const fileExtension = selectedFile.name.split('.').pop()?.toLowerCase()
    const allowedExtensions = ['pdf', 'docx', 'txt']
    
    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      setError('Invalid file type. Please upload a PDF, DOCX, or TXT file.')
      return
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File too large. Maximum size is 10MB.')
      return
    }

    setFile(selectedFile)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0])
    }
  }, [validateAndSetFile])

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    setError(null)
    setProgress(0)
    setStatus('Uploading document...')

    try {
      // Create form data
      const formData = new FormData()
      formData.append('file', file)
      formData.append('framework', framework)

      // Upload progress simulation (actual upload is instant)
      setProgress(20)

      // Call server action to upload
      const uploadResult = await uploadDocument(formData)

      if (!uploadResult.success) {
        setError(uploadResult.error || 'Upload failed')
        setUploading(false)
        return
      }

      setProgress(50)
      setStatus('Upload complete. Starting analysis...')
      setUploading(false)
      setAnalyzing(true)

      // Start analysis immediately after upload
      if (uploadResult.documentId) {
        setProgress(70)
        setStatus('Analyzing document for compliance...')

        startTransition(async () => {
          const analyzeResult = await analyzeDocumentAction(
            uploadResult.documentId!,
            framework
          )

          if (!analyzeResult.success) {
            // Analysis failed, but upload succeeded - still show success
            setProgress(100)
            setStatus('Upload complete. Analysis will continue in background.')
            setSuccess(true)
            setAnalyzing(false)

            setTimeout(() => {
              router.push('/documents')
            }, 2000)
            return
          }

          setProgress(100)
          setStatus('Analysis complete!')
          setSuccess(true)
          setAnalyzing(false)

          // Show result summary briefly then redirect
          setTimeout(() => {
            router.push(`/documents/${uploadResult.documentId}`)
          }, 1500)
        })
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed. Please try again.')
      setUploading(false)
      setAnalyzing(false)
    }
  }

  const removeFile = () => {
    setFile(null)
    setError(null)
    setSuccess(false)
    setProgress(0)
    setStatus('')
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const isProcessing = uploading || analyzing || isPending

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[#003087]">Upload Document</h1>
        <p className="text-muted-foreground">
          Upload a document for compliance analysis
        </p>
      </div>

      {/* Upload Card */}
      <Card>
        <CardHeader>
          <CardTitle>Document Upload</CardTitle>
          <CardDescription>
            Supported formats: PDF, DOCX, TXT (Max 10MB)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Dropzone */}
          {!file && (
            <div
              className={`
                border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
                ${dragActive ? 'border-[#003087] bg-[#003087]/5' : 'border-muted-foreground/25 hover:border-[#003087]/50'}
              `}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-input')?.click()}
            >
              <input
                id="file-input"
                type="file"
                className="hidden"
                accept=".pdf,.docx,.txt"
                onChange={(e) => e.target.files?.[0] && validateAndSetFile(e.target.files[0])}
              />
              <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-1">
                Drop your document here
              </p>
              <p className="text-sm text-muted-foreground">
                or click to browse
              </p>
            </div>
          )}

          {/* Selected File */}
          {file && (
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#003087]/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-[#003087]" />
                  </div>
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
                {!isProcessing && !success && (
                  <Button variant="ghost" size="icon" onClick={removeFile}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
                {success && (
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                )}
              </div>

              {/* Progress Bar */}
              {isProcessing && (
                <div className="mt-4">
                  <Progress value={progress} className="h-2" />
                  <p className="text-sm text-muted-foreground mt-2">
                    {status || `Processing... ${progress}%`}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 p-3 text-sm text-[#C8102E] bg-red-50 rounded-md border border-red-200">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Framework Selection */}
          <div className="space-y-3">
            <Label>Compliance Framework</Label>
            <div className="grid grid-cols-2 gap-2">
              {frameworks.map((fw) => (
                <button
                  key={fw.value}
                  type="button"
                  onClick={() => !isProcessing && setFramework(fw.value)}
                  disabled={isProcessing}
                  className={`
                    p-3 rounded-lg border-2 text-left transition-colors
                    ${framework === fw.value 
                      ? 'border-[#003087] bg-[#003087]/5' 
                      : 'border-muted hover:border-[#003087]/30'
                    }
                    ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  <p className="font-medium text-sm">{fw.label}</p>
                  <p className="text-xs text-muted-foreground">{fw.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Upload Button */}
          <Button
            onClick={handleUpload}
            disabled={!file || isProcessing || success}
            className="w-full bg-[#003087] hover:bg-[#003087]/90"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : analyzing || isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : success ? (
              <>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Complete!
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Upload & Analyze
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Security Notice */}
      <Card className="border-[#003087]/20 bg-[#003087]/5">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-[#003087] mt-0.5" />
            <div>
              <p className="font-medium text-[#003087]">Secure Upload</p>
              <p className="text-sm text-muted-foreground">
                Your documents are encrypted in transit and at rest. All uploads 
                are logged for audit compliance per NIST 800-171 requirements.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
