import { UploadDropzone } from '@/components/upload/dropzone'
import { Card, CardContent } from '@/components/ui/card'
import { Shield, Sparkles, CheckCircle2 } from 'lucide-react'

export default function UploadPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-[#003087]">Upload Document</h1>
        <p className="text-muted-foreground">
          Upload a document for AI-powered compliance analysis
        </p>
      </div>

      {/* Upload Dropzone */}
      <UploadDropzone className="max-w-2xl mx-auto" />

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
        <Card className="bg-white/70 backdrop-blur-xl border-white/20">
          <CardContent className="pt-6 text-center">
            <div className="h-12 w-12 rounded-xl bg-[#003087]/10 flex items-center justify-center mx-auto mb-3">
              <Sparkles className="h-6 w-6 text-[#003087]" />
            </div>
            <h3 className="font-semibold mb-1">AI Analysis</h3>
            <p className="text-sm text-muted-foreground">
              GPT-4 powered compliance scanning
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-xl border-white/20">
          <CardContent className="pt-6 text-center">
            <div className="h-12 w-12 rounded-xl bg-[#003087]/10 flex items-center justify-center mx-auto mb-3">
              <Shield className="h-6 w-6 text-[#003087]" />
            </div>
            <h3 className="font-semibold mb-1">Multi-Framework</h3>
            <p className="text-sm text-muted-foreground">
              NIST, CMMC, FedRAMP, SOC 2
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-xl border-white/20">
          <CardContent className="pt-6 text-center">
            <div className="h-12 w-12 rounded-xl bg-[#003087]/10 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="h-6 w-6 text-[#003087]" />
            </div>
            <h3 className="font-semibold mb-1">Audit Trail</h3>
            <p className="text-sm text-muted-foreground">
              NIST 800-171 compliant logging
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Security Notice */}
      <div className="max-w-2xl mx-auto">
        <Card className="border-[#003087]/20 bg-[#003087]/5">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-[#003087] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-[#003087]">Enterprise Security</p>
                <p className="text-sm text-muted-foreground">
                  Documents are encrypted in transit and at rest. All uploads trigger 
                  tamper-proof audit log entries. Your data never leaves our secure infrastructure.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
