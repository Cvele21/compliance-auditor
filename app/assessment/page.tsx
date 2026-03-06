'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { QuestionnaireWizard } from '@/components/assessment/questionnaire-wizard'

export default function AssessmentPage() {
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">CMMC Level 2 Assessment</h1>
          <p className="text-muted-foreground mt-1">
            Answer plain English questions mapped to all 110 NIST 800-171 controls across 14 control families.
          </p>
        </div>
        <QuestionnaireWizard />
      </div>
    </DashboardLayout>
  )
}
