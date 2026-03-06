'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { Loader2 } from 'lucide-react'

interface BillingActionsProps {
  userId: string
  subscription: {
    id: string
    status: string
    stripe_subscription_id?: string
  }
}

export function BillingActions({ userId, subscription }: BillingActionsProps) {
  const [isCancelling, setIsCancelling] = useState(false)
  const { toast } = useToast()

  async function handleCancel() {
    if (!confirm('Are you sure you want to cancel your subscription?')) return
    setIsCancelling(true)

    try {
      const res = await fetch('/api/billing/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscriptionId: subscription.stripe_subscription_id }),
      })

      if (!res.ok) throw new Error('Failed to cancel')

      toast({ title: 'Subscription cancelled', description: 'Your plan will remain active until the end of the billing period.' })
    } catch {
      toast({ title: 'Cancellation failed', description: 'Please try again or contact support.', variant: 'destructive' })
    } finally {
      setIsCancelling(false)
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCancel}
      disabled={isCancelling || subscription.status !== 'active'}
      className="border shrink-0"
      style={{ borderColor: 'rgba(239,68,68,0.3)', color: '#ef4444' }}
    >
      {isCancelling ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Cancel Plan'}
    </Button>
  )
}
