'use client'

import { PDFDownloadLink } from '@react-pdf/renderer'
import { SSPDocument } from './ssp-pdf-document'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

interface PDFDownloadButtonProps {
  companyName: string
  ownerName: string
  answers: Record<string, Record<number, { answer: string; notes: string }>>
  score: number
}

export function PDFDownloadButton({ companyName, ownerName, answers, score }: PDFDownloadButtonProps) {
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const doc = (
    <SSPDocument
      companyName={companyName}
      ownerName={ownerName}
      answers={answers}
      score={score}
      date={date}
    />
  )

  const fileName = `${companyName.replace(/\s+/g, '_')}_SSP_${new Date().toISOString().split('T')[0]}.pdf`

  return (
    <PDFDownloadLink document={doc} fileName={fileName}>
      {((params: { loading: boolean }) => (
        <Button variant="outline" size="sm" disabled={params.loading} className="gap-2">
          <Download className="h-4 w-4" />
          {params.loading ? 'Generating...' : 'Download PDF'}
        </Button>
      )) as any}
    </PDFDownloadLink>
  )
}
