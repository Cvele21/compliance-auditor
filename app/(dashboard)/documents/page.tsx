import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText } from 'lucide-react'

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Documents</h1>
        <p className="text-[#94a3b8]">
          Generate and download your System Security Plan (SSP) and Plan of Action & Milestones (POA&M).
        </p>
      </div>

      <Card className="bg-[#0d1526] border-[#0d1526]">
        <CardHeader>
          <FileText className="h-12 w-12 text-[#0066ff] mb-2" />
          <CardTitle className="text-white">Document Generator</CardTitle>
          <CardDescription className="text-[#94a3b8]">
            Complete your assessment first to generate audit-ready documents
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-[#94a3b8] mb-6">
            The SSP document generator will be built in Phase 5. For now, this page serves as a placeholder.
          </p>
          <Button className="bg-[#0066ff] hover:bg-[#0052cc]" disabled>
            Generate SSP (Complete assessment first)
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
