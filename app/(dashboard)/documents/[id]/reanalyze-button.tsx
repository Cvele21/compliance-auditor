'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { RefreshCw, Loader2 } from 'lucide-react'

interface ReanalyzeButtonProps {
  documentId: string
}

export function ReanalyzeButton({ documentId }: ReanalyzeButtonProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleReanalyze = async () => {
    setIsAnalyzing(true)

    try {
      const response = await fetch('/api/reanalyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ documentId }),
      })

      if (!response.ok) {
        throw new Error('Failed to start reanalysis')
      }

      toast({
        title: 'Reanalysis started',
        description: 'The document is being reanalyzed. This may take a moment.',
      })

      router.refresh()
    } catch (error) {
      toast({
        title: 'Reanalysis failed',
        description: 'Failed to start reanalysis. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleReanalyze}
      disabled={isAnalyzing}
    >
      {isAnalyzing ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <>
          <RefreshCw className="h-4 w-4 mr-2" />
          Reanalyze
        </>
      )}
    </Button>
  )
}
