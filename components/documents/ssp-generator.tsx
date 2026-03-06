'use client'

import { useState } from 'react'
import { Download, FileText, CheckCircle } from 'lucide-react'
import { SSPDocument } from './ssp-document'
import dynamic from 'next/dynamic'

const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then(mod => {
    const { PDFDownloadLink } = mod
    return function PDFLink({ children, ...props }: any) {
      return <PDFDownloadLink {...props}>{children}</PDFDownloadLink>
    }
  }),
  { ssr: false, loading: () => <span className="text-muted-foreground text-sm">Preparing PDF...</span> }
)

export function SSPGenerator() {
  const [companyName] = useState('Your Company')
  const [systemOwner] = useState('System Owner')

  const documentProps = {
    companyName,
    systemOwner,
    preparedDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    controlStatuses: [],
    gaps: [],
  }

  const sections = [
    { title: 'Cover Page', description: 'System Security Plan title, company info, classification' },
    { title: 'Section 1 — System Overview', description: 'System name, description, owner, environment' },
    { title: 'Section 2 — System Environment', description: 'Network description, hardware/software inventory' },
    { title: 'Section 3 — Control Implementation', description: 'All 110 NIST 800-171 controls with status' },
    { title: 'Section 4 — POA&M Summary', description: 'Gaps, remediation plan, target dates' },
    { title: 'Section 5 — Signature Page', description: 'System Owner and ISSO signature blocks' },
  ]

  return (
    <div className="space-y-4">
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-white">System Security Plan (SSP)</h3>
            <p className="text-xs text-muted-foreground mt-1">NIST SP 800-171 Rev 2 Compliant</p>
          </div>
          <PDFDownloadLink
            document={<SSPDocument {...documentProps} />}
            fileName={`SSP-${companyName.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`}
          >
            {({ loading }: { loading: boolean }) => (
              <button
                disabled={loading}
                className="btn-primary flex items-center gap-2 text-sm disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                {loading ? 'Generating...' : 'Download PDF'}
              </button>
            )}
          </PDFDownloadLink>
        </div>

        <div className="space-y-2">
          {sections.map((section, i) => (
            <div key={i} className="flex items-center gap-3 py-2 px-3 bg-secondary/50 rounded-lg">
              <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-white">{section.title}</p>
                <p className="text-xs text-muted-foreground">{section.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
