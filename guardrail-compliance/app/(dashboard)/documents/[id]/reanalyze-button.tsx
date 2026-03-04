'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { RefreshCw, ChevronDown, Loader2 } from 'lucide-react'
import { ComplianceFramework } from '@/types'
import { reanalyzeDocumentAction } from '@/app/actions/analyze-action'

const frameworks: { value: ComplianceFramework; label: string }[] = [
  { value: 'NIST_800_171', label: 'NIST 800-171' },
  { value: 'NIST_800_53', label: 'NIST 800-53' },
  { value: 'CMMC', label: 'CMMC 2.0' },
  { value: 'FedRAMP', label: 'FedRAMP' },
  { value: 'SOC2', label: 'SOC 2' },
  { value: 'HIPAA', label: 'HIPAA' },
  { value: 'PCI_DSS', label: 'PCI DSS' },
  { value: 'GDPR', label: 'GDPR' },
]

interface ReanalyzeButtonProps {
  documentId: string
  label?: string
}

export function ReanalyzeButton({ documentId, label = 'Re-analyze' }: ReanalyzeButtonProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [selectedFramework, setSelectedFramework] = useState<ComplianceFramework | null>(null)

  const handleReanalyze = (framework: ComplianceFramework) => {
    setSelectedFramework(framework)
    
    startTransition(async () => {
      const result = await reanalyzeDocumentAction(documentId, framework)
      
      if (result.success) {
        router.refresh()
      } else {
        // Handle error - could show a toast
        console.error('Reanalysis failed:', result.error)
      }
      
      setSelectedFramework(null)
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          disabled={isPending}
          className="gap-2"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <RefreshCw className="h-4 w-4" />
              {label}
              <ChevronDown className="h-3 w-3" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Select Framework</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {frameworks.map((fw) => (
          <DropdownMenuItem
            key={fw.value}
            onClick={() => handleReanalyze(fw.value)}
            disabled={isPending}
          >
            {selectedFramework === fw.value && isPending ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : null}
            {fw.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
