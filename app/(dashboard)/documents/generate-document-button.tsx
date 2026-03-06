'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { FileText, Loader2 } from 'lucide-react'

interface Props {
  userId: string
  assessmentId: string
  companyName: string
  ownerName: string
  answers: Record<string, unknown>
  score: number
}

export function GenerateDocumentButton({ userId, assessmentId, companyName, ownerName, answers, score }: Props) {
  const [isGenerating, setIsGenerating] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleGenerate = async () => {
    setIsGenerating(true)
    try {
      const res = await fetch('/api/documents/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, assessmentId, companyName, ownerName, answers, score }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Generation failed')
      }

      toast({
        title: 'Documents generated!',
        description: 'Your SSP and POA&M are ready to download.',
      })

      router.refresh()
    } catch (err) {
      toast({
        title: 'Generation failed',
        description: err instanceof Error ? err.message : 'Could not generate documents.',
        variant: 'destructive',
      })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Button
      onClick={handleGenerate}
      disabled={isGenerating}
      className="bg-blue-600 hover:bg-blue-500 text-white flex-shrink-0"
    >
      {isGenerating ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <FileText className="mr-2 h-4 w-4" />
          Generate Documents
        </>
      )}
    </Button>
  )
}
