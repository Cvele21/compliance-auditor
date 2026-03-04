'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Trash2, Loader2 } from 'lucide-react'
import { deleteDocument } from '@/app/actions/upload-action'

interface DeleteButtonProps {
  documentId: string
  fileName: string
}

export function DeleteButton({ documentId, fileName }: DeleteButtonProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [showConfirm, setShowConfirm] = useState(false)

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteDocument(documentId)
      
      if (result.success) {
        router.push('/documents')
      } else {
        // Handle error - could show a toast
        console.error('Delete failed:', result.error)
        setShowConfirm(false)
      }
    })
  }

  if (showConfirm) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Delete {fileName}?</span>
        <Button 
          variant="destructive" 
          size="sm"
          onClick={handleDelete}
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            'Confirm'
          )}
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setShowConfirm(false)}
          disabled={isPending}
        >
          Cancel
        </Button>
      </div>
    )
  }

  return (
    <Button 
      variant="outline" 
      className="gap-2 text-[#C8102E] hover:text-[#C8102E] hover:bg-red-50"
      onClick={() => setShowConfirm(true)}
    >
      <Trash2 className="h-4 w-4" />
      Delete
    </Button>
  )
}
