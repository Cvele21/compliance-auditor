'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { Plus, Loader2 } from 'lucide-react'

interface GenerateDocumentButtonProps {
  assessmentId?: string
  canGenerate: boolean
  userId: string
}

export function GenerateDocumentButton({ assessmentId, canGenerate, userId }: GenerateDocumentButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  async function handleGenerate() {
    if (!assessmentId || !userId) return
    setIsGenerating(true)

    try {
      const { data, error } = await supabase
        .from('veridat_documents')
        .insert({
          user_id: userId,
          type: 'SSP',
          assessment_id: assessmentId,
          status: 'draft',
          generated_at: new Date().toISOString(),
          download_count: 0,
        })
        .select('id')
        .single()

      if (error) throw error

      toast({ title: 'SSP Generated!', description: 'Your System Security Plan is ready.' })
      router.refresh()
    } catch (err) {
      toast({ title: 'Generation failed', description: 'Please try again.', variant: 'destructive' })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Button
      onClick={handleGenerate}
      disabled={!canGenerate || isGenerating}
      className="font-semibold gap-2 shrink-0"
      style={{ backgroundColor: canGenerate ? '#0066ff' : undefined }}
    >
      {isGenerating ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Plus className="h-4 w-4" />
          Generate SSP
        </>
      )}
    </Button>
  )
}
