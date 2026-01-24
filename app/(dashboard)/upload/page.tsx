'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { UploadDropzone } from '@/components/upload-dropzone'
import { useToast } from '@/components/ui/use-toast'
import { FileSearch, Shield, Zap } from 'lucide-react'

export default function UploadPage() {
  const [isUploading, setIsUploading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleUpload = async (files: File[]) => {
    setIsUploading(true)

    try {
      for (const file of files) {
        const formData = new FormData()
        formData.append('file', file)

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.error || 'Upload failed')
        }

        toast({
          title: 'Document uploaded!',
          description: `${file.name} has been uploaded and is being analyzed.`,
        })
      }

      // Redirect to documents page after successful upload
      router.push('/documents')
      router.refresh()
    } catch (error) {
      toast({
        title: 'Upload failed',
        description: error instanceof Error ? error.message : 'An error occurred during upload.',
        variant: 'destructive',
      })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Upload Documents</h1>
        <p className="text-muted-foreground mt-1">
          Upload your documents for AI-powered compliance analysis
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Document Upload</CardTitle>
          <CardDescription>
            Drag and drop your files or click to browse. We support PDF, Word documents, and text files.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UploadDropzone onUpload={handleUpload} isUploading={isUploading} />
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-blue-50/50 border-blue-100">
          <CardContent className="pt-6">
            <FileSearch className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold text-slate-900 mb-1">Smart Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Our AI analyzes your documents for compliance risks and PII exposure.
            </p>
          </CardContent>
        </Card>
        <Card className="bg-blue-50/50 border-blue-100">
          <CardContent className="pt-6">
            <Shield className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold text-slate-900 mb-1">Secure Storage</h3>
            <p className="text-sm text-muted-foreground">
              Your documents are encrypted and stored securely in the cloud.
            </p>
          </CardContent>
        </Card>
        <Card className="bg-blue-50/50 border-blue-100">
          <CardContent className="pt-6">
            <Zap className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold text-slate-900 mb-1">Instant Results</h3>
            <p className="text-sm text-muted-foreground">
              Get detailed risk assessments and recommendations in seconds.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
