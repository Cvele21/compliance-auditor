import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ClipboardCheck } from 'lucide-react'

export default function AssessmentPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">CMMC Assessment</h1>
        <p className="text-[#94a3b8]">
          Complete the plain English questionnaire to assess your compliance with all 110 NIST 800-171 controls.
        </p>
      </div>

      <Card className="bg-[#0d1526] border-[#0d1526]">
        <CardHeader>
          <ClipboardCheck className="h-12 w-12 text-[#0066ff] mb-2" />
          <CardTitle className="text-white">Assessment Questionnaire</CardTitle>
          <CardDescription className="text-[#94a3b8]">
            14 control families • 110 controls • Plain English questions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-[#94a3b8] mb-6">
            The full questionnaire engine will be built in Phase 4. For now, this page serves as a placeholder.
          </p>
          <Button className="bg-[#0066ff] hover:bg-[#0052cc]" disabled>
            Coming in Phase 4
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
