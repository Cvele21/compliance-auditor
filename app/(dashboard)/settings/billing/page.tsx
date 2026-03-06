import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard } from 'lucide-react'

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Billing</h1>
        <p className="text-[#94a3b8]">
          Manage your subscription and payment methods
        </p>
      </div>

      <Card className="bg-[#0d1526] border-[#0d1526]">
        <CardHeader>
          <CreditCard className="h-10 w-10 text-[#0066ff] mb-2" />
          <CardTitle className="text-white">Subscription</CardTitle>
          <CardDescription className="text-[#94a3b8]">
            Stripe billing integration — Phase 6
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-[#94a3b8] mb-6">
            Current plan: Free tier. Upgrade options coming in Phase 6.
          </p>
          <Button className="bg-[#0066ff] hover:bg-[#0052cc]" disabled>
            Upgrade Plan (Coming in Phase 6)
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
